package com.abdbadwan.deutsch;

import android.app.Activity;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.util.Log;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Locale;
import org.json.JSONObject;

/**
 * In-App-Aktualisierung: version.json prüfen, APK laden, SHA-256 prüfen, System-Installer starten.
 * Schlägt ohne Netz leise fehl. Alt-APKs im Cache werden gelöscht.
 */
public final class Update {
    private static final String TAG = "DeutschUpdate";
    private static final long MAX_AGE_MS = 6L * 60 * 60 * 1000;
    private static final long MAX_APK = 80L * 1024 * 1024;
    private static volatile boolean busy;
    private static volatile boolean pendingInstall;
    private Update() {}

    public interface Listener {
        void onInfo(JSONObject info, boolean newer);
        void onProgress(int pct, String msg);
        void onNeedPermission();
        void onError(String msg);
    }

    public static File apkFile(Context c) { return new File(c.getCacheDir(), "updates/update.apk"); }

    public static int installedCode(Context c) {
        try {
            if (Build.VERSION.SDK_INT >= 28)
                return (int) c.getPackageManager().getPackageInfo(c.getPackageName(), 0).getLongVersionCode();
            return c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionCode;
        } catch (PackageManager.NameNotFoundException e) { return BuildConfig.VERSION_CODE; }
    }

    public static String installedName() { return BuildConfig.VERSION; }

    public static String manifestUrl() {
        return BuildConfig.UPDATE_URL != null && BuildConfig.UPDATE_URL.length() > 0
                ? BuildConfig.UPDATE_URL
                : "https://abdbadwan91-blip.github.io/deutsch-im-alltag/app/version.json";
    }

    public static JSONObject cached(Context c) {
        String s = prefs(c).getString("upd_json", "");
        if (s.length() == 0) return null;
        try { return sanitize(new JSONObject(s)); } catch (Exception e) { return null; }
    }

    public static boolean isNewer(Context c, JSONObject info) {
        return info != null && info.optInt("versionCode", 0) > installedCode(c);
    }

    public static boolean canInstall(Context c) {
        return Build.VERSION.SDK_INT < 26 || c.getPackageManager().canRequestPackageInstalls();
    }

    public static void openUnknownSources(Activity a) {
        try {
            a.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + a.getPackageName())));
        } catch (Exception e) {
            try { a.startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + a.getPackageName()))); }
            catch (Exception ignored) {}
        }
    }

    public static void cleanOld(Context c) {
        File dir = new File(c.getCacheDir(), "updates");
        File[] list = dir.listFiles();
        if (list != null) for (File f : list) //noinspection ResultOfMethodCallIgnored
            f.delete();
        pendingInstall = false;
    }

    public static void tryPendingInstall(Activity a) {
        if (!pendingInstall) return;
        if (!canInstall(a)) return;
        File f = apkFile(a);
        if (f.isFile()) launchInstaller(a, f);
    }

    public static void check(final Context c, final boolean force, final Listener l) {
        final JSONObject have = cached(c);
        long last = prefs(c).getLong("upd_at", 0);
        boolean fresh = !force && have != null && System.currentTimeMillis() - last < MAX_AGE_MS;
        if (fresh) { if (l != null) l.onInfo(have, isNewer(c, have)); return; }
        new Thread(() -> {
            try {
                JSONObject info = fetch(manifestUrl());
                if (info == null) throw new Exception("empty");
                prefs(c).edit().putString("upd_json", info.toString()).putLong("upd_at", System.currentTimeMillis()).apply();
                if (l != null) l.onInfo(info, isNewer(c, info));
            } catch (Exception e) {
                Log.i(TAG, "check failed: " + e.getMessage());
                if (l != null) {
                    if (have != null) l.onInfo(have, isNewer(c, have));
                    else l.onError("offline");
                }
            }
        }, "upd-check").start();
    }

    public static void downloadAndInstall(final Activity a, final Listener l) {
        if (busy) return;
        final JSONObject info = cached(a);
        if (!isNewer(a, info)) { if (l != null) l.onError("current"); return; }
        if (!canInstall(a)) { pendingInstall = true; if (l != null) l.onNeedPermission(); return; }
        busy = true;
        new Thread(() -> {
            File out = apkFile(a);
            try {
                if (l != null) l.onProgress(0, "start");
                File dir = out.getParentFile(); if (dir != null && !dir.exists()) dir.mkdirs();
                cleanDirKeeping(dir, null);
                String want = info.getString("sha256").toLowerCase(Locale.US);
                long wantSize = info.optLong("size", 0);
                String apkUrl = info.getString("apkUrl");
                if (!allowedUrl(apkUrl)) throw new Exception("bad apk url");
                String got = download(apkUrl, out, wantSize, l);
                if (got == null || !got.equals(want)) {
                    if (out.exists()) out.delete();
                    throw new Exception("sha mismatch");
                }
                if (l != null) l.onProgress(100, "ok");
                pendingInstall = true;
                a.runOnUiThread(() -> {
                    busy = false;
                    if (!canInstall(a)) { if (l != null) l.onNeedPermission(); }
                    else launchInstaller(a, out);
                });
            } catch (Exception e) {
                Log.i(TAG, "download failed: " + e.getMessage());
                if (out.exists()) out.delete();
                busy = false;
                if (l != null) l.onError("fail");
            }
        }, "upd-dl").start();
    }

    static void launchInstaller(Activity a, File f) {
        try {
            Uri uri = ApkProvider.uri();
            Intent i = new Intent(Intent.ACTION_VIEW);
            i.setDataAndType(uri, "application/vnd.android.package-archive");
            i.setFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            i.setClipData(ClipData.newRawUri("", uri));
            a.startActivity(i);
        } catch (Exception e) {
            Log.i(TAG, "install intent: " + e.getMessage());
        }
    }

    private static JSONObject fetch(String src) throws Exception {
        if (!allowedUrl(src)) throw new Exception("bad manifest url");
        String url = src + (src.contains("?") ? "&" : "?") + "t=" + System.currentTimeMillis();
        HttpURLConnection c = open(url);
        try {
            int code = c.getResponseCode();
            if (code != 200) throw new Exception("http " + code);
            InputStream in = c.getInputStream();
            StringBuilder sb = new StringBuilder();
            byte[] buf = new byte[4096]; int n, total = 0;
            while ((n = in.read(buf)) > 0) {
                total += n; if (total > 32_000) throw new Exception("too big");
                sb.append(new String(buf, 0, n, "UTF-8"));
            }
            return sanitize(new JSONObject(sb.toString()));
        } finally { c.disconnect(); }
    }

    private static String download(String src, File dest, long wantSize, Listener l) throws Exception {
        HttpURLConnection c = open(src);
        try {
            int code = c.getResponseCode();
            int hops = 0;
            while ((code == 301 || code == 302 || code == 303 || code == 307 || code == 308) && hops++ < 5) {
                String loc = c.getHeaderField("Location");
                c.disconnect();
                if (loc == null || !allowedUrl(loc)) throw new Exception("bad redirect");
                c = open(loc);
                code = c.getResponseCode();
            }
            if (code != 200) throw new Exception("http " + code);
            long len = c.getContentLength();
            if (wantSize > 0 && len > 0 && Math.abs(len - wantSize) > 1024) throw new Exception("size");
            if (len > MAX_APK || wantSize > MAX_APK) throw new Exception("too large");
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            InputStream in = c.getInputStream();
            File tmp = new File(dest.getPath() + ".part");
            FileOutputStream out = new FileOutputStream(tmp);
            byte[] buf = new byte[16 * 1024];
            long got = 0; int n; int lastPct = -1;
            long cap = wantSize > 0 ? wantSize : (len > 0 ? len : MAX_APK);
            while ((n = in.read(buf)) > 0) {
                got += n;
                if (got > cap + 1024 || got > MAX_APK) { out.close(); tmp.delete(); throw new Exception("too large"); }
                out.write(buf, 0, n);
                md.update(buf, 0, n);
                int pct = cap > 0 ? (int) Math.min(99, (got * 100) / cap) : 0;
                if (pct != lastPct && l != null) { lastPct = pct; l.onProgress(pct, "dl"); }
            }
            out.close();
            if (wantSize > 0 && got != wantSize) { tmp.delete(); throw new Exception("size"); }
            if (dest.exists()) dest.delete();
            if (!tmp.renameTo(dest)) { copy(tmp, dest); tmp.delete(); }
            return hex(md.digest());
        } finally { c.disconnect(); }
    }

    private static void copy(File a, File b) throws Exception {
        FileInputStream in = new FileInputStream(a); FileOutputStream out = new FileOutputStream(b);
        byte[] buf = new byte[16 * 1024]; int n; while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        in.close(); out.close();
    }

    private static HttpURLConnection open(String src) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(src).openConnection();
        c.setConnectTimeout(15_000);
        c.setReadTimeout(60_000);
        c.setInstanceFollowRedirects(true);
        c.setRequestProperty("User-Agent", "DeutschImAlltag/" + BuildConfig.VERSION);
        c.setRequestProperty("Accept", "*/*");
        return c;
    }

    private static JSONObject sanitize(JSONObject o) throws Exception {
        int code = o.getInt("versionCode");
        String name = o.getString("versionName");
        String apk = o.getString("apkUrl");
        String sha = o.getString("sha256").trim().toLowerCase(Locale.US);
        if (sha.startsWith("sha256:")) sha = sha.substring(7);
        if (code < 1 || name.length() == 0 || name.length() > 32) throw new Exception("fields");
        if (!sha.matches("[0-9a-f]{64}")) throw new Exception("sha");
        if (!allowedUrl(apk)) throw new Exception("apk url");
        long size = o.optLong("size", 0);
        if (size < 0 || size > MAX_APK) throw new Exception("size");
        String notes = o.optString("notes", "");
        if (notes.length() > 2000) notes = notes.substring(0, 2000);
        JSONObject n = new JSONObject();
        n.put("versionCode", code);
        n.put("versionName", name);
        n.put("apkUrl", apk);
        n.put("sha256", sha);
        n.put("size", size);
        n.put("notes", notes);
        return n;
    }

    static boolean allowedUrl(String src) {
        if (src == null) return false;
        Uri u = Uri.parse(src);
        String scheme = u.getScheme(), host = u.getHost();
        if (scheme == null || host == null) return false;
        host = host.toLowerCase(Locale.US);
        if ("https".equals(scheme)) {
            return host.equals("abdbadwan91-blip.github.io")
                    || host.equals("github.com")
                    || host.endsWith(".github.com")
                    || host.equals("objects.githubusercontent.com")
                    || host.equals("github-releases.githubusercontent.com")
                    || host.equals("release-assets.githubusercontent.com");
        }
        if ("http".equals(scheme)) {
            return host.equals("10.0.2.2") || host.equals("127.0.0.1") || host.equals("localhost");
        }
        return false;
    }

    private static void cleanDirKeeping(File dir, File keep) {
        File[] list = dir == null ? null : dir.listFiles();
        if (list == null) return;
        for (File f : list) if (keep == null || !f.equals(keep)) //noinspection ResultOfMethodCallIgnored
            f.delete();
    }

    private static String hex(byte[] b) {
        StringBuilder sb = new StringBuilder(b.length * 2);
        for (byte x : b) sb.append(String.format(Locale.US, "%02x", x));
        return sb.toString();
    }

    private static SharedPreferences prefs(Context c) { return Prefs.p(c); }
}
