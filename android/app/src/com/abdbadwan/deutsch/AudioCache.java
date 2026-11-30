package com.abdbadwan.deutsch;

import android.content.Context;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Die Aufnahmen (≈100 MB) sind nicht im APK. Sie werden bei Bedarf von GitHub Pages geladen und lokal gespeichert,
 *  danach funktionieren sie auch offline. */
public final class AudioCache {
    public static final String BASE = "https://abdbadwan91-blip.github.io/deutsch-im-alltag/";
    private AudioCache() {}
    /** rel z. B. "assets/audio/med01/3.mp3" → lokale Datei oder null (offline und nicht im Speicher). Nicht im UI-Thread aufrufen. */
    public static File get(Context c, String rel) {
        if (rel.contains("..")) return null;
        File f = new File(c.getFilesDir(), "web/" + rel);
        if (f.exists() && f.length() > 0) return f;
        HttpURLConnection con = null;
        try {
            con = (HttpURLConnection) new URL(BASE + rel).openConnection();
            con.setConnectTimeout(6000); con.setReadTimeout(10000);
            if (con.getResponseCode() != 200) return null;
            File tmp = new File(f.getPath() + ".part"); f.getParentFile().mkdirs();
            try (InputStream in = con.getInputStream(); FileOutputStream out = new FileOutputStream(tmp)) {
                byte[] b = new byte[16384]; int n; while ((n = in.read(b)) > 0) out.write(b, 0, n);
            }
            return tmp.renameTo(f) ? f : null;
        } catch (Exception e) { return null; }
        finally { if (con != null) con.disconnect(); }
    }
}
