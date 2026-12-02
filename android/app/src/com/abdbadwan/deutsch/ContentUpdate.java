package com.abdbadwan.deutsch;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import android.util.Log;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Content-OTA: lädt content/manifest.json von GitHub Pages, prüft SHA-256 jeder Datei
 * und tauscht files/content/live atomar aus. Nur HTTPS-Pages-Origin, Rollback auf die
 * letzte gute Kopie (oder das APK) bei Fehler. Braucht ein APK, wenn minNativeVersion
 * größer als der installierte versionCode ist.
 */
public final class ContentUpdate {
    private ContentUpdate() {}
    static final String TAG = "DeutschContent";
    static final String PAGES = "https://abdbadwan91-blip.github.io/deutsch-im-alltag/";
    private static final long MAX_AGE_MS = 6L * 60 * 60 * 1000;
    private static final int MAX_FILE = 8 * 1024 * 1024;

    public interface Listener {
        void onApplied(int version, boolean reload);
        void onCurrent(int version);
        void onError(String msg);
    }

    static String manifestUrl() {
        try {
            String u = BuildConfig.CONTENT_URL;
            if (u != null && u.length() > 0) return u;
        } catch (Throwable ignored) {}
        return PAGES + "content/manifest.json";
    }

    static File root(Context c) { return new File(c.getFilesDir(), "content"); }
    static File live(Context c) { return new File(root(c), "live"); }
    static File staging(Context c) { return new File(root(c), "staging"); }
    static File prev(Context c) { return new File(root(c), "prev"); }
    static File stateFile(Context c) { return new File(root(c), "state.json"); }

    static SharedPreferences prefs(Context c) { return Prefs.p(c); }

    static int bundledVersion() {
        try { return BuildConfig.CONTENT_VERSION; } catch (Throwable e) { return 0; }
    }

    public static int liveVersion(Context c) {
        try {
            JSONObject s = state(c);
            return s != null ? s.optInt("contentVersion", 0) : 0;
        } catch (Exception e) { return 0; }
    }

    /** Ob die WebView Dateien aus files/content/live lesen soll (neuer als das APK). */
    public static boolean useLive(Context c) {
        int v = liveVersion(c);
        return v > bundledVersion() && live(c).isDirectory();
    }

    public static File liveFile(Context c, String path) {
        if (!useLive(c) || path == null || !allowed(path)) return null;
        File f = new File(live(c), path);
        if (!f.isFile()) return null;
        try {
            if (!f.getCanonicalPath().startsWith(live(c).getCanonicalPath() + File.separator)) return null;
        } catch (Exception e) { return null; }
        return f;
    }

    public static synchronized JSONObject state(Context c) {
        File f = stateFile(c);
        if (!f.isFile()) return null;
        try (FileInputStream in = new FileInputStream(f)) {
            byte[] b = readAll(in, (int) Math.min(f.length(), 200_000));
            return new JSONObject(new String(b, "UTF-8"));
        } catch (Exception e) { return null; }
    }

    public static boolean consumeToast(Context c) {
        SharedPreferences p = prefs(c);
        if (!p.getBoolean("content_toast", false)) return false;
        p.edit().putBoolean("content_toast", false).apply();
        return true;
    }

    public static String statusJson(Context c) {
        JSONObject o = new JSONObject();
        try {
            o.put("contentVersion", Math.max(liveVersion(c), bundledVersion()));
            o.put("bundled", bundledVersion());
            o.put("live", liveVersion(c));
            o.put("usingLive", useLive(c));
            o.put("toast", consumeToast(c));
        } catch (Exception ignored) {}
        return o.toString();
    }

    public static void check(final Context c, final boolean force, final Listener l) {
        long last = prefs(c).getLong("content_at", 0);
        if (!force && System.currentTimeMillis() - last < MAX_AGE_MS) {
            if (l != null) l.onCurrent(Math.max(liveVersion(c), bundledVersion()));
            return;
        }
        new Thread(() -> {
            try {
                applyFromNetwork(c, l);
            } catch (Exception e) {
                Log.i(TAG, "check failed: " + e.getMessage());
                if (l != null) l.onError(e.getMessage() != null ? e.getMessage() : "fail");
            }
        }, "content-upd").start();
    }

    private static void applyFromNetwork(Context c, Listener l) throws Exception {
        JSONObject man = fetchJson(manifestUrl());
        if (man == null) throw new Exception("empty manifest");
        prefs(c).edit().putLong("content_at", System.currentTimeMillis()).apply();
        int ver = man.optInt("contentVersion", 0);
        int minN = man.optInt("minNativeVersion", 0);
        int have = Math.max(liveVersion(c), bundledVersion());
        if (minN > Update.installedCode(c)) {
            if (l != null) l.onCurrent(have);
            return; // braucht ein APK
        }
        if (ver <= have) {
            if (l != null) l.onCurrent(have);
            return;
        }
        JSONArray files = man.optJSONArray("files");
        if (files == null || files.length() == 0) throw new Exception("no files");
        List<JSONObject> list = new ArrayList<>();
        for (int i = 0; i < files.length(); i++) {
            JSONObject f = files.optJSONObject(i);
            if (f == null) continue;
            String path = f.optString("path", "");
            String sha = f.optString("sha256", "");
            if (!allowed(path) || sha.length() != 64) throw new Exception("bad path " + path);
            list.add(f);
        }
        File st = staging(c);
        deleteTree(st);
        if (!st.mkdirs()) throw new Exception("staging");
        try {
            for (JSONObject f : list) {
                String path = f.getString("path");
                String sha = f.getString("sha256").toLowerCase();
                String url = baseUrl() + path;
                File dest = new File(st, path);
                File parent = dest.getParentFile();
                if (parent != null && !parent.exists() && !parent.mkdirs()) throw new Exception("mkdir " + path);
                download(url, dest);
                String got = sha256(dest);
                if (!sha.equals(got)) throw new Exception("sha " + path);
            }
            File liveDir = live(c), prevDir = prev(c);
            if (prevDir.exists()) deleteTree(prevDir);
            if (liveDir.exists() && !liveDir.renameTo(prevDir)) {
                deleteTree(prevDir);
                if (!liveDir.renameTo(prevDir)) throw new Exception("prev");
            }
            if (!st.renameTo(liveDir)) throw new Exception("swap");
            JSONObject stt = new JSONObject();
            stt.put("contentVersion", ver);
            stt.put("minNativeVersion", minN);
            stt.put("at", System.currentTimeMillis());
            write(stateFile(c), stt.toString());
            prefs(c).edit().putBoolean("content_toast", true).apply();
            if (l != null) l.onApplied(ver, true);
        } catch (Exception e) {
            deleteTree(st);
            throw e;
        }
    }


    static String baseUrl() {
        String man = manifestUrl();
        int i = man.lastIndexOf("content/manifest.json");
        if (i > 0) return man.substring(0, i);
        return PAGES;
    }
    static boolean allowedUrl(String url) {
        if (url == null) return false;
        if (url.startsWith(PAGES)) return true;
        String b = baseUrl();
        return b.length() > 0 && url.startsWith(b);
    }

    static boolean allowed(String path) {
        if (path == null || path.isEmpty() || path.startsWith("/") || path.contains("..") || path.contains("\\") || path.contains("://")) return false;
        if (path.equals("index.html")) return true;
        return path.startsWith("data/") || path.startsWith("js/") || path.startsWith("css/")
                || path.startsWith("assets/icons/") || path.equals("content/manifest.json");
    }

    private static JSONObject fetchJson(String url) throws Exception {
        byte[] b = fetch(url, 400_000);
        return new JSONObject(new String(b, "UTF-8"));
    }

    private static void download(String url, File dest) throws Exception {
        byte[] b = fetch(url, MAX_FILE);
        try (FileOutputStream out = new FileOutputStream(dest)) { out.write(b); }
    }

    private static byte[] fetch(String url, int max) throws Exception {
        if (!allowedUrl(url)) throw new Exception("origin");
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000); c.setReadTimeout(30000); c.setInstanceFollowRedirects(true);
        c.setRequestProperty("User-Agent", "DeutschImAlltag/" + BuildConfig.VERSION);
        int code = c.getResponseCode();
        if (code != 200) throw new Exception("http " + code);
        try (InputStream in = c.getInputStream()) { return readAll(in, max); }
        finally { c.disconnect(); }
    }

    private static byte[] readAll(InputStream in, int max) throws Exception {
        byte[] buf = new byte[8192], out = new byte[0];
        int n, total = 0;
        while ((n = in.read(buf)) > 0) {
            total += n;
            if (total > max) throw new Exception("too large");
            byte[] nout = new byte[total];
            System.arraycopy(out, 0, nout, 0, out.length);
            System.arraycopy(buf, 0, nout, out.length, n);
            out = nout;
        }
        return out;
    }

    static String sha256(File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (FileInputStream in = new FileInputStream(f)) {
            byte[] b = new byte[8192]; int n;
            while ((n = in.read(b)) > 0) md.update(b, 0, n);
        }
        byte[] d = md.digest();
        StringBuilder sb = new StringBuilder(64);
        for (byte x : d) sb.append(String.format("%02x", x));
        return sb.toString();
    }

    static void deleteTree(File dir) {
        if (dir == null || !dir.exists()) return;
        File[] list = dir.listFiles();
        if (list != null) for (File f : list) { if (f.isDirectory()) deleteTree(f); else f.delete(); }
        dir.delete();
    }

    static void write(File f, String s) throws Exception {
        File tmp = new File(f.getAbsolutePath() + ".tmp");
        try (FileOutputStream out = new FileOutputStream(tmp)) { out.write(s.getBytes("UTF-8")); }
        if (!tmp.renameTo(f)) throw new Exception("write state");
    }

    // für den Compiler, ungenutzt, API-Hinweis 31+
    @SuppressWarnings("unused")
    private static boolean api31() { return Build.VERSION.SDK_INT >= 31; }
}
