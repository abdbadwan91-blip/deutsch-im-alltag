package com.abdbadwan.deutsch;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

/** Manuelles Backup: Teilen einer JSON-Datei und Einlesen über den Dokumentenwähler. */
public final class BackupIO {
    public static final int REQ_OPEN = 72;
    public static final String AUTH = "com.abdbadwan.deutsch.backup";

    private BackupIO() {}

    public static File file(android.content.Context c) { return new File(c.getCacheDir(), "deutsch-backup.json"); }

    public static void share(Activity a, String json) {
        if (json == null) json = "";
        try {
            File f = file(a);
            try (FileOutputStream out = new FileOutputStream(f)) {
                out.write(json.getBytes(StandardCharsets.UTF_8));
            }
            Uri uri = Uri.parse("content://" + AUTH + "/deutsch-backup.json");
            Intent i = new Intent(Intent.ACTION_SEND);
            i.setType("application/json");
            i.putExtra(Intent.EXTRA_STREAM, uri);
            i.putExtra(Intent.EXTRA_SUBJECT, "نسخة احتياطية – ألماني يومي");
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            a.startActivity(Intent.createChooser(i, "نسخ احتياطي / نقل"));
        } catch (Exception ignored) {}
    }

    public static void openPicker(Activity a) {
        Intent i = new Intent(Intent.ACTION_GET_CONTENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType("*/*");
        i.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"application/json", "text/plain", "*/*"});
        a.startActivityForResult(Intent.createChooser(i, "استورد نسخة احتياطية"), REQ_OPEN);
    }

    public static String readUri(Activity a, Uri uri) {
        if (uri == null) return null;
        try (InputStream in = a.getContentResolver().openInputStream(uri)) {
            if (in == null) return null;
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            byte[] b = new byte[16384]; int n;
            int total = 0;
            while ((n = in.read(b)) > 0) {
                total += n;
                if (total > 6_000_000) return null;
                bo.write(b, 0, n);
            }
            return bo.toString("UTF-8");
        } catch (Exception e) { return null; }
    }

    public static int piFlags() {
        int f = android.app.PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 31) f |= android.app.PendingIntent.FLAG_IMMUTABLE;
        return f;
    }
}
