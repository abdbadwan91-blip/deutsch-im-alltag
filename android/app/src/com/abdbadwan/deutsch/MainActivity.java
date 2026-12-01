package com.abdbadwan.deutsch;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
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

/** Die bekannte Web-App, offline aus dem APK (assets/www). Nur die MP3-Dateien kommen bei Bedarf aus dem Netz (dann gespeichert). */
public class MainActivity extends Activity {
    static final String ORIGIN = "https://app.deutsch-im-alltag.local/";
    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        Window w = getWindow(); w.setStatusBarColor(0xFF0F2A5F); w.setNavigationBarColor(0xFFFFFFFF);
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
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true;
            }
        });
        web.setWebChromeClient(new android.webkit.WebChromeClient() {
            @Override public boolean onConsoleMessage(android.webkit.ConsoleMessage m) {
                android.util.Log.i("DeutschWeb", m.messageLevel() + " " + m.message() + " @" + m.sourceId() + ":" + m.lineNumber()); return true;
            }
        });
        setContentView(web);
        String hash = getIntent().getStringExtra("hash");
        if (b != null) web.restoreState(b); else web.loadUrl(ORIGIN + "index.html" + (hash != null ? hash : ""));
    }

    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }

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
            InputStream in = getAssets().open("www/" + path);
            return new WebResourceResponse(mime, ext.equals("html") || ext.equals("js") || ext.equals("css") ? "UTF-8" : null, 200, "OK", h, in);
        } catch (Exception e) { return notFound(); }
    }
    private static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", new HashMap<>(), new java.io.ByteArrayInputStream(new byte[0]));
    }

    /** Für die Web-App: Knopf „إعدادات الهاتف“ öffnet die nativen Einstellungen. */
    class Bridge {
        @JavascriptInterface public void openSettings() { runOnUiThread(() -> startActivity(new Intent(MainActivity.this, SettingsActivity.class))); }
        @JavascriptInterface public String version() { return BuildConfig.VERSION; }
        /** Review-Liste / Favoriten aus localStorage spiegeln, damit die Sperrkarte sie lesen kann */
        @JavascriptInterface public void saveReview(String json) { if (json != null && json.length() < 4_000_000) UserLists.write(MainActivity.this, "review.json", json); }
        @JavascriptInterface public void saveFavs(String json) { if (json != null && json.length() < 4_000_000) UserLists.write(MainActivity.this, "favs.json", json); }
        @JavascriptInterface public String takeReviewOps() { return UserLists.takeOps(MainActivity.this); }
    }
}
