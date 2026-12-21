package com.abdbadwan.deutsch;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONObject;

/** Die bekannte Web-App, offline aus dem APK (assets/www). Nur die MP3-Dateien kommen bei Bedarf aus dem Netz (dann gespeichert). */
public class MainActivity extends Activity {
    static final String ORIGIN = "https://app.deutsch-im-alltag.local/";
    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        boolean dark = (getResources().getConfiguration().uiMode & android.content.res.Configuration.UI_MODE_NIGHT_MASK)
                == android.content.res.Configuration.UI_MODE_NIGHT_YES;
        final int topBg = dark ? 0xFF0B1A38 : 0xFF0F2A5F;
        final int botBg = dark ? 0xFF0F172A : 0xFFFFFFFF;
        Window w = getWindow();
        w.setStatusBarColor(topBg);
        w.setNavigationBarColor(botBg);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "AndroidApp");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return serve(r.getUrl()); }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (u.toString().startsWith(ORIGIN)) return false;
                if (u.getScheme() != null && u.getScheme().equalsIgnoreCase("mailto")) {
                    launchMailto(u);
                    return true;
                }
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true;
            }
        });
        web.setWebChromeClient(new android.webkit.WebChromeClient() {
            @Override public boolean onConsoleMessage(android.webkit.ConsoleMessage m) {
                android.util.Log.i("DeutschWeb", m.messageLevel() + " " + m.message() + " @" + m.sourceId() + ":" + m.lineNumber()); return true;
            }
            @Override public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> {
                    try {
                        if (android.Manifest.permission.RECORD_AUDIO.equals(micNeed(request))
                                && checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) == android.content.pm.PackageManager.PERMISSION_GRANTED) {
                            request.grant(request.getResources());
                        } else if (micNeed(request) != null) {
                            pendingWebPerm = request;
                            Voice.requestMic(MainActivity.this);
                        } else {
                            request.deny();
                        }
                    } catch (Exception e) { try { request.deny(); } catch (Exception ignored) {} }
                });
            }
        });
        android.widget.LinearLayout root = new android.widget.LinearLayout(this);
        root.setOrientation(android.widget.LinearLayout.VERTICAL);
        root.setBackgroundColor(topBg);
        final View topSpacer = new View(this);
        topSpacer.setBackgroundColor(topBg);
        final View bottomSpacer = new View(this);
        bottomSpacer.setBackgroundColor(botBg);
        root.addView(topSpacer, new android.widget.LinearLayout.LayoutParams(
                android.view.ViewGroup.LayoutParams.MATCH_PARENT, 0));
        root.addView(web, new android.widget.LinearLayout.LayoutParams(
                android.view.ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        root.addView(bottomSpacer, new android.widget.LinearLayout.LayoutParams(
                android.view.ViewGroup.LayoutParams.MATCH_PARENT, 0));
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int l, t, r, bot;
            if (android.os.Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = insets.getInsets(
                        android.view.WindowInsets.Type.systemBars() | android.view.WindowInsets.Type.displayCutout());
                android.graphics.Insets ime = insets.getInsets(android.view.WindowInsets.Type.ime());
                l = bars.left; t = bars.top; r = bars.right; bot = Math.max(bars.bottom, ime.bottom);
            } else {
                l = insets.getSystemWindowInsetLeft();
                t = insets.getSystemWindowInsetTop();
                r = insets.getSystemWindowInsetRight();
                bot = insets.getSystemWindowInsetBottom();
            }
            v.setPadding(l, 0, r, 0);
            android.view.ViewGroup.LayoutParams tp = topSpacer.getLayoutParams();
            if (tp.height != t) { tp.height = t; topSpacer.setLayoutParams(tp); }
            android.view.ViewGroup.LayoutParams bp = bottomSpacer.getLayoutParams();
            if (bp.height != bot) { bp.height = bot; bottomSpacer.setLayoutParams(bp); }
            return android.os.Build.VERSION.SDK_INT >= 30
                    ? android.view.WindowInsets.CONSUMED
                    : insets.consumeSystemWindowInsets();
        });
        setContentView(root);
        applySystemBarAppearance(w, dark);
        root.requestApplyInsets();
        String hash = getIntent().getStringExtra("hash");
        if (b != null) web.restoreState(b); else web.loadUrl(ORIGIN + "index.html" + (hash != null ? hash : ""));
    }


    private static void applySystemBarAppearance(Window w, boolean dark) {
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            android.view.WindowInsetsController ctrl = w.getInsetsController();
            if (ctrl != null) {
                // Status bar sits over dark navy header -> always light (white) icons
                ctrl.setSystemBarsAppearance(0, android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS);
                // Navigation bar matches bottom tab bar -> dark icons in light mode, light icons in dark mode
                ctrl.setSystemBarsAppearance(
                        dark ? 0 : android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
                        android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
            }
        } else {
            int flags = w.getDecorView().getSystemUiVisibility();
            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (dark) flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            else flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            w.getDecorView().setSystemUiVisibility(flags);
        }
    }

    private PermissionRequest pendingWebPerm;

    private static String micNeed(PermissionRequest r) {
        if (r == null || r.getResources() == null) return null;
        for (String x : r.getResources()) {
            if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(x)) return android.Manifest.permission.RECORD_AUDIO;
        }
        return null;
    }

    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        String hash = i.getStringExtra("hash");
        if (hash != null && web != null) {
            final String src = "void(location.hash=" + JSONObject.quote(hash) + ")";
            web.post(() -> { try { web.evaluateJavascript(src, null); } catch (Exception ignored) {} });
        }
    }

    @Override protected void onResume() {
        super.onResume();
        Update.tryPendingInstall(this);
        LockService.sync(this);
        ContentUpdate.check(this, false, contentListener());
        try { DayWidget.refreshAll(this, false); } catch (Exception ignored) {}
    }
    @Override protected void onDestroy() {
        Voice.release();
        Voice.shutdownSpeak();
        super.onDestroy();
    }
    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }

    @Override public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        boolean ok = res != null && res.length > 0 && res[0] == android.content.pm.PackageManager.PERMISSION_GRANTED;
        if (code == Voice.REQ_MIC) {
            if (ok && pendingWebPerm != null) {
                try { pendingWebPerm.grant(pendingWebPerm.getResources()); } catch (Exception ignored) {}
            } else if (pendingWebPerm != null) {
                try { pendingWebPerm.deny(); } catch (Exception ignored) {}
            }
            pendingWebPerm = null;
            jsEvent2("speech", "perm", "{\"granted\":" + (ok ? "true" : "false") + "}");
        }
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code == BackupIO.REQ_OPEN && result == RESULT_OK && data != null) {
            String json = BackupIO.readUri(this, data.getData());
            if (json != null && json.length() > 0) {
                final String src = "void(window.onAndroidBackup&&window.onAndroidBackup(\"import\"," + JSONObject.quote(json) + "))";
                if (web != null) web.post(() -> { try { web.evaluateJavascript(src, null); } catch (Exception ignored) {} });
            }
        }
    }

    private static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html"); MIME.put("js", "application/javascript"); MIME.put("css", "text/css"); MIME.put("svg", "image/svg+xml");
        MIME.put("png", "image/png"); MIME.put("json", "application/json"); MIME.put("mp3", "audio/mpeg"); MIME.put("woff2", "font/woff2"); MIME.put("ttf", "font/ttf");
    }
    private WebResourceResponse serve(Uri u) {
        String url = u.toString();
        if (!url.startsWith(ORIGIN)) return null;
        String path = u.getPath(); if (path == null || path.equals("/")) path = "/index.html";
        path = path.substring(1);
        if (path.contains("..")) return notFound();
        String ext = path.substring(path.lastIndexOf('.') + 1).toLowerCase();
        String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
        Map<String, String> h = new HashMap<>(); h.put("Access-Control-Allow-Origin", "*"); h.put("Cache-Control", "no-cache");
        try {
            if (path.startsWith("assets/audio/")) {
                File f = AudioCache.get(this, path);
                if (f == null) return notFound();
                return new WebResourceResponse(mime, null, 200, "OK", h, new FileInputStream(f));
            }
            File live = ContentUpdate.liveFile(this, path);
            if (live != null) return new WebResourceResponse(mime, ext.equals("html") || ext.equals("js") || ext.equals("css") ? "UTF-8" : null, 200, "OK", h, new FileInputStream(live));
            InputStream in = getAssets().open("www/" + path);
            return new WebResourceResponse(mime, ext.equals("html") || ext.equals("js") || ext.equals("css") ? "UTF-8" : null, 200, "OK", h, in);
        } catch (Exception e) { return notFound(); }
    }
    private static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", new HashMap<>(), new java.io.ByteArrayInputStream(new byte[0]));
    }

    private void jsEvent(String kind, String jsonArg) {
        if (web == null) return;
        final String src = "void(window.onAndroidUpdate&&window.onAndroidUpdate(" + JSONObject.quote(kind) + "," + (jsonArg == null || jsonArg.length() == 0 ? "null" : jsonArg) + "))";
        runOnUiThread(() -> { try { web.evaluateJavascript(src, null); } catch (Exception ignored) {} });
    }
    private void jsEvent2(String fn, String kind, String jsonArg) {
        if (web == null) return;
        String hook = "onAndroidUpdate";
        if ("speech".equals(fn)) hook = "onAndroidSpeech";
        else if ("backup".equals(fn)) hook = "onAndroidBackup";
        else if ("arend".equals(fn)) hook = "onAndroidArEnd";
        final String src = "void(window." + hook + "&&window." + hook + "(" + JSONObject.quote(kind) + "," + (jsonArg == null || jsonArg.length() == 0 ? "null" : jsonArg) + "))";
        runOnUiThread(() -> { try { web.evaluateJavascript(src, null); } catch (Exception ignored) {} });
    }
    private Voice.Sink speechSink() {
        return (kind, json) -> jsEvent2("speech", kind, json);
    }
    private Update.Listener webUpdate() {
        return new Update.Listener() {
            public void onInfo(JSONObject info, boolean newer) {
                try {
                    JSONObject o = new JSONObject(info.toString());
                    o.put("newer", newer);
                    o.put("currentName", Update.installedName());
                    o.put("currentCode", Update.installedCode(MainActivity.this));
                    o.put("canInstall", Update.canInstall(MainActivity.this));
                    jsEvent("info", o.toString());
                } catch (Exception ignored) {}
            }
            public void onProgress(int pct, String msg) {
                jsEvent("progress", "{\"pct\":" + pct + ",\"msg\":" + JSONObject.quote(msg) + "}");
            }
            public void onNeedPermission() { jsEvent("needPerm", "{}"); }
            public void onError(String msg) { jsEvent("error", JSONObject.quote(msg)); }
        };
    }

    private ContentUpdate.Listener contentListener() {
        return new ContentUpdate.Listener() {
            public void onApplied(int version, boolean reload) {
                runOnUiThread(() -> { if (reload && web != null) web.reload(); });
            }
            public void onCurrent(int version) {}
            public void onError(String msg) {}
        };
    }

    /** يفتح تطبيق البريد فقط (ACTION_SENDTO). يرجع false إذا لم يوجد تطبيق بريد. */
    boolean launchMailto(Uri u) {
        Intent send = new Intent(Intent.ACTION_SENDTO);
        send.setData(u);
        if (send.resolveActivity(getPackageManager()) == null) return false;
        try {
            startActivity(send);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private final java.util.concurrent.atomic.AtomicInteger arSeq = new java.util.concurrent.atomic.AtomicInteger();
    class Bridge {
        /** Für die Web-App: Knopf „إعدادات الهاتف“ öffnet die nativen Einstellungen. */
        @JavascriptInterface public void openSettings() { runOnUiThread(() -> startActivity(new Intent(MainActivity.this, SettingsActivity.class))); }
        @JavascriptInterface public String version() { return BuildConfig.VERSION; }
        @JavascriptInterface public boolean openMailto(String url) {
            if (url == null) return false;
            final Uri u;
            try { u = Uri.parse(url); } catch (Exception e) { return false; }
            if (u.getScheme() == null || !u.getScheme().equalsIgnoreCase("mailto")) return false;
            Intent send = new Intent(Intent.ACTION_SENDTO);
            send.setData(u);
            if (send.resolveActivity(getPackageManager()) == null) return false;
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    try { startActivity(send); } catch (Exception ignored) {}
                }
            });
            return true;
        }
        @JavascriptInterface public int versionCode() { return Update.installedCode(MainActivity.this); }
        @JavascriptInterface public String updateInfo() {
            JSONObject o = Update.cached(MainActivity.this);
            return o == null ? "" : o.toString();
        }
        @JavascriptInterface public void checkUpdate(String force) {
            boolean f = "1".equals(force) || "true".equalsIgnoreCase(force);
            Update.check(MainActivity.this, f, webUpdate());
        }
        @JavascriptInterface public void startUpdate() {
            runOnUiThread(() -> Update.downloadAndInstall(MainActivity.this, webUpdate()));
        }
        @JavascriptInterface public void openUnknownSources() {
            runOnUiThread(() -> Update.openUnknownSources(MainActivity.this));
        }
        @JavascriptInterface public boolean canInstallUpdates() { return Update.canInstall(MainActivity.this); }
        /** Review-Liste / Favoriten aus localStorage spiegeln, damit die Sperrkarte sie lesen kann */
        @JavascriptInterface public void saveReview(String json) { if (json != null && json.length() < 4_000_000) UserLists.write(MainActivity.this, "review.json", json); }
        @JavascriptInterface public void saveFavs(String json) { if (json != null && json.length() < 4_000_000) UserLists.write(MainActivity.this, "favs.json", json); }
        @JavascriptInterface public String takeReviewOps() { return UserLists.takeOps(MainActivity.this); }
        @JavascriptInterface public String contentStatus() { return ContentUpdate.statusJson(MainActivity.this); }
        @JavascriptInterface public void checkContent(String force) {
            boolean f = "1".equals(force) || "true".equalsIgnoreCase(force);
            ContentUpdate.check(MainActivity.this, f, contentListener());
        }

        @JavascriptInterface public String micState() { return Voice.micState(MainActivity.this); }
        @JavascriptInterface public void requestMic() { runOnUiThread(() -> Voice.requestMic(MainActivity.this)); }
        @JavascriptInterface public boolean canListen() { return Voice.canListen(MainActivity.this); }
        @JavascriptInterface public void startListen() { Voice.startListen(MainActivity.this, speechSink()); }
        @JavascriptInterface public void stopListen() { Voice.stopListen(); }
        @JavascriptInterface public void startRec() { Voice.startRec(MainActivity.this, speechSink()); }
        @JavascriptInterface public void stopRec() { Voice.stopRec(true, speechSink()); }
        @JavascriptInterface public void playRec() { Voice.playRec(speechSink()); }
        @JavascriptInterface public void stopPlay() { Voice.stopPlay(); }
        /** Arabische Übersetzung vorlesen (Android-TextToSpeech, Locale "ar"; nie mit einer anderen Sprache). Ende → window.onAndroidArEnd(). */
        @JavascriptInterface public void speakAr(String text) {
            final int my = arSeq.incrementAndGet();
            Voice.speakAr(MainActivity.this, text, () -> { if (my == arSeq.get()) jsEvent2("arend", "end", null); });
        }
        @JavascriptInterface public void stopSpeak() { Voice.stopSpeak(); }
        @JavascriptInterface public boolean isSpeakingAr() { return Voice.isSpeakingAr(); }

        @JavascriptInterface public void shareBackup(String json) {
            if (json == null || json.length() > 5_000_000) return;
            runOnUiThread(() -> BackupIO.share(MainActivity.this, json));
        }
        @JavascriptInterface public void openBackup() {
            runOnUiThread(() -> BackupIO.openPicker(MainActivity.this));
        }
        @JavascriptInterface public void refreshWidget() {
            runOnUiThread(() -> { try { DayWidget.refreshAll(MainActivity.this, false); } catch (Exception ignored) {} });
        }
        @JavascriptInterface public void printPage(final String title) {
            runOnUiThread(() -> {
                try {
                    android.print.PrintManager pm = (android.print.PrintManager) getSystemService(PRINT_SERVICE);
                    if (pm == null || web == null) return;
                    String raw = title == null ? "" : title.replaceAll("[\\r\\n\\t]+", " ").trim();
                    String job = raw.isEmpty() ? "Sprich einfach" : raw;
                    android.print.PrintDocumentAdapter adapter = web.createPrintDocumentAdapter(job);
                    pm.print(job, adapter, new android.print.PrintAttributes.Builder().build());
                } catch (Exception ignored) {}
            });
        }
    }
}
