package com.abdbadwan.deutsch;

import android.content.Context;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;

/**
 * Persönliche Listen aus der Web-App (localStorage der WebView), über die JS-Brücke gespiegelt:
 * review.json (قائمة المراجعة) und favs.json (الجمل المفضلة). Aktionen auf der Sperrkarte werden sofort lokal
 * angewendet und zusätzlich in ops.json gesammelt; die Web-App übernimmt sie beim nächsten Öffnen.
 */
public final class UserLists {
    private UserLists() {}
    private static File f(Context c, String n) { return new File(c.getFilesDir(), n); }

    static synchronized String read(Context c, String name, String def) {
        File file = f(c, name); if (!file.exists()) return def;
        try (FileInputStream in = new FileInputStream(file)) { byte[] b = new byte[(int) file.length()]; int o = 0, n; while (o < b.length && (n = in.read(b, o, b.length - o)) > 0) o += n; return new String(b, 0, o, StandardCharsets.UTF_8); }
        catch (Exception e) { return def; }
    }
    static synchronized void write(Context c, String name, String data) {
        File tmp = f(c, name + ".tmp");
        try (FileOutputStream out = new FileOutputStream(tmp)) { out.write(data.getBytes(StandardCharsets.UTF_8)); } catch (Exception e) { return; }
        tmp.renameTo(f(c, name));
    }
    static JSONArray arr(Context c, String name) { try { return new JSONArray(read(c, name, "[]")); } catch (Exception e) { return new JSONArray(); } }

    public static JSONArray review(Context c) { return arr(c, "review.json"); }
    public static JSONArray favs(Context c) { return arr(c, "favs.json"); }
    /** noch nicht als „حفظتها“ markierte Einträge */
    public static int reviewOpen(Context c) { JSONArray a = review(c); int n = 0; for (int i = 0; i < a.length(); i++) if (!a.optJSONObject(i).optBoolean("ok")) n++; return n; }

    public static boolean isFav(Context c, String k) { JSONArray a = favs(c); for (int i = 0; i < a.length(); i++) if (k.equals(a.optJSONObject(i).optString("k"))) return true; return false; }

    static synchronized void addOp(Context c, JSONObject op) {
        JSONArray ops = arr(c, "ops.json"); ops.put(op); write(c, "ops.json", ops.toString());
    }
    /** Für die Web-App: Aktionen abholen und leeren. */
    public static synchronized String takeOps(Context c) { String s = read(c, "ops.json", "[]"); f(c, "ops.json").delete(); return s; }

    public static void reviewAction(Context c, String k, String op) {
        JSONArray a = review(c), out = new JSONArray();
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (k.equals(o.optString("k"))) { if (op.equals("del")) continue; try { o.put("ok", true); } catch (Exception ignored) {} }
            out.put(o);
        }
        write(c, "review.json", out.toString());
        try { addOp(c, new JSONObject().put("op", op).put("k", k)); } catch (Exception ignored) {}
    }

    /** Stern auf der Sperrkarte: k = "<quelle>/<zeile>" */
    public static boolean toggleFav(Context c, String k, String de, String ar, String title) {
        JSONArray a = favs(c), out = new JSONArray(); boolean had = false;
        for (int i = 0; i < a.length(); i++) { JSONObject o = a.optJSONObject(i); if (k.equals(o.optString("k"))) { had = true; continue; } out.put(o); }
        try {
            if (!had) {
                int sl = k.lastIndexOf('/');
                JSONObject n = new JSONObject().put("k", k).put("src", k.substring(0, sl)).put("li", Integer.parseInt(k.substring(sl + 1)))
                        .put("de", de).put("ar", ar).put("title", title).put("t", System.currentTimeMillis());
                JSONArray o2 = new JSONArray(); o2.put(n); for (int i = 0; i < out.length(); i++) o2.put(out.get(i)); out = o2;
            }
            write(c, "favs.json", out.toString());
            addOp(c, new JSONObject().put("op", had ? "unfav" : "fav").put("k", k));
        } catch (Exception ignored) {}
        return !had;
    }
}
