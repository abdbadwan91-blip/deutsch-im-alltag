package com.abdbadwan.deutsch;

import android.content.Context;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;

/** Lädt assets/cards.json (aus den Daten der Web-App erzeugt) und wählt Karten nach den Einstellungen. */
public final class Cards {
    public static final class Card {
        public boolean question; public String src, topic, de, ar, audio, title;
        public String[] options; public int answer = -1; public String sample, explain;
        /** "rev" / "fav" für persönliche Listen; key = Eintragsschlüssel; sentence/sentenceAr = Kontext; wordAudio = Wortaufnahme */
        public String kind, key, sentence, sentenceAr, wordAudio, hint; public int count;
    }
    private static JSONObject root;
    public static final Map<String, String[]> SOURCES = new LinkedHashMap<>();
    public static final Map<String, String[]> TOPICS = new LinkedHashMap<>();
    private static final ArrayDeque<String> recent = new ArrayDeque<>();
    private static final Random rnd = new Random();

    public static synchronized void load(Context c) {
        if (root != null) return;
        try (InputStream in = c.getAssets().open("cards.json")) {
            ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] b = new byte[65536]; int n;
            while ((n = in.read(b)) > 0) bo.write(b, 0, n);
            root = new JSONObject(bo.toString("UTF-8"));
            JSONArray s = root.getJSONArray("sources");
            for (int i = 0; i < s.length(); i++) { JSONObject o = s.getJSONObject(i); SOURCES.put(o.getString("id"), new String[]{o.getString("ar"), o.optString("de")}); }
            JSONObject t = root.getJSONObject("topics");
            for (java.util.Iterator<String> it = t.keys(); it.hasNext(); ) { String k = it.next(); JSONArray a = t.getJSONArray(k); TOPICS.put(k, new String[]{a.getString(0), a.getString(1)}); }
        } catch (Exception e) { throw new RuntimeException(e); }
    }

    private static boolean ok(JSONArray r, Set<String> src, Set<String> topics) {
        String s = r.optString(0), t = r.optString(1);
        if (!src.contains(s)) return false;
        return topics.isEmpty() || t.isEmpty() || topics.contains(t);
    }

    public static int count(Context c, boolean questions, Set<String> src, Set<String> topics) {
        load(c); JSONArray arr = root.optJSONArray(questions ? "q" : "s"); int n = 0;
        for (int i = 0; i < arr.length(); i++) if (ok(arr.optJSONArray(i), src, topics)) n++;
        return n;
    }

    /** Zufällige Karte, die zuletzt gezeigten 30 werden vermieden. Persönliche Listen (Review/Favoriten) bekommen
     *  die Hälfte der Karten, wenn zusätzlich andere Quellen gewählt sind – sonst gingen sie in 5000 Sätzen unter. */
    public static synchronized Card next(Context c) {
        load(c);
        Set<String> src = Prefs.sources(c);
        boolean wantRev = src.contains("rev"), wantFav = src.contains("fav");
        List<String> personal = new ArrayList<>();
        if (wantRev && (UserLists.reviewDue(c) > 0 || UserLists.reviewOpen(c) > 0)) personal.add("rev");
        if (wantFav && UserLists.favs(c).length() > 0) personal.add("fav");
        boolean regular = false; for (String x : src) if (!x.equals("rev") && !x.equals("fav")) regular = true;
        if (!personal.isEmpty() && (!regular || rnd.nextInt(2) == 0)) {
            Card k = personal(c, personal.get(rnd.nextInt(personal.size())));
            if (k != null) return k;
        }
        String mode = Prefs.mode(c);
        boolean q = mode.equals("q") || (mode.equals("m") && rnd.nextInt(3) == 0);
        Card card = regular ? pick(c, q, src) : null;
        if (card == null && regular) card = pick(c, !q, src);
        if (card == null) { // nur leere persönliche Listen gewählt (oder gar nichts) → Hinweis + Karte aus allen Listen
            java.util.HashSet<String> all = new java.util.HashSet<>(java.util.Arrays.asList(Prefs.ALL_SOURCES));
            card = pick(c, q, all); if (card == null) card = pick(c, false, all);
            if (wantRev || wantFav) card.hint = (wantRev ? "قائمة المراجعة" : "الجمل المفضلة") + (wantRev && wantFav ? " والجمل المفضلة فارغتان" : " فارغة") + " بعد — "
                    + (wantRev ? "انقر كلمات في التطبيق لتُحفظ تلقائياً" : "اضغط ☆ بجانب جملة في التطبيق") + ". هذه بطاقة من القوائم الأخرى.";
            else card.hint = "لم تختر أي قائمة — هذه بطاقة من كل القوائم.";
        }
        return card;
    }

    private static Card personal(Context c, String kind) {
        JSONArray a = kind.equals("rev") ? UserLists.review(c) : UserLists.favs(c);
        List<JSONObject> items = new ArrayList<>(), due = new ArrayList<>();
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o == null) continue;
            if (kind.equals("rev") && o.optBoolean("ok")) continue;
            items.add(o);
            if (UserLists.isDue(o, kind.equals("rev"))) due.add(o);
        }
        if (items.isEmpty()) return null;
        List<JSONObject> pool = due.isEmpty() ? items : due;
        JSONObject o = pool.get(rnd.nextInt(pool.size()));
        for (int t = 0; t < 6 && pool.size() > 3 && recent.contains(kind + o.optString("k")); t++) o = pool.get(rnd.nextInt(pool.size()));
        recent.addLast(kind + o.optString("k")); while (recent.size() > 30) recent.removeFirst();
        Card k = new Card(); k.kind = kind; k.key = o.optString("k"); k.src = o.optString("src"); k.topic = o.optString("tp"); k.title = o.optString("title");
        k.audio = o.optString("src") + "/" + o.optInt("li");
        if (kind.equals("rev")) {
            k.de = o.optString("de"); k.ar = o.optString("ar"); k.sentence = o.optString("sde"); k.sentenceAr = o.optString("sar");
            k.wordAudio = o.optString("wa"); k.count = o.optInt("n", 1);
        } else { k.de = o.optString("de"); k.ar = o.optString("ar"); }
        return k;
    }

    private static Card pick(Context c, boolean q, Set<String> src) {
        JSONArray arr = root.optJSONArray(q ? "q" : "s");
        Set<String> topics = Prefs.topics(c);
        List<Integer> idx = new ArrayList<>();
        for (int i = 0; i < arr.length(); i++) if (ok(arr.optJSONArray(i), src, topics)) idx.add(i);
        if (idx.isEmpty()) return null;
        int chosen = idx.get(rnd.nextInt(idx.size()));
        for (int tries = 0; tries < 8 && recent.contains((q ? "q" : "s") + chosen); tries++) chosen = idx.get(rnd.nextInt(idx.size()));
        recent.addLast((q ? "q" : "s") + chosen); while (recent.size() > 30) recent.removeFirst();
        JSONArray r = arr.optJSONArray(chosen);
        Card k = new Card(); k.question = q; k.src = r.optString(0); k.topic = r.optString(1);
        if (!q) { k.de = r.optString(2); k.ar = r.optString(3); k.audio = r.optString(4); k.title = r.optString(5); }
        else {
            k.de = r.optString(2); k.ar = r.optString(3); k.title = r.optString(7); k.explain = r.optString(6);
            JSONArray o = r.optJSONArray(4);
            if (o != null) { k.options = new String[o.length()]; for (int i = 0; i < o.length(); i++) k.options[i] = o.optString(i); k.answer = r.optInt(5); }
            else k.sample = r.optString(5);
        }
        return k;
    }

    public static String label(Card k) {
        if ("rev".equals(k.kind)) return "قائمة المراجعة" + (k.count > 1 ? " · ×" + k.count : "") + (k.title.isEmpty() ? "" : " · " + k.title);
        if ("fav".equals(k.kind)) return "★ الجمل المفضلة" + (k.title.isEmpty() ? "" : " · " + k.title);
        String[] s = SOURCES.get(k.src); String[] t = TOPICS.get(k.topic);
        if ("d".equals(k.src)) return "حوار أساسي" + (t != null ? " · " + t[0] : "");
        return s == null ? "" : s[0];
    }
}
