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

    /** Zufällige Karte, die zuletzt gezeigten 30 werden vermieden. */
    public static synchronized Card next(Context c) {
        load(c);
        String mode = Prefs.mode(c);
        boolean q = mode.equals("q") || (mode.equals("m") && rnd.nextInt(3) == 0);
        Card card = pick(c, q);
        if (card == null) card = pick(c, !q);
        if (card == null) { // nichts ausgewählt → aus allem
            Card fb = new Card(); fb.de = "Wähle in den Einstellungen eine Liste aus."; fb.ar = "اختر قائمة من الإعدادات (زر الترس الصغير)."; fb.src = ""; fb.topic = ""; fb.title = ""; return fb;
        }
        return card;
    }

    private static Card pick(Context c, boolean q) {
        JSONArray arr = root.optJSONArray(q ? "q" : "s");
        Set<String> src = Prefs.sources(c), topics = Prefs.topics(c);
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
        String[] s = SOURCES.get(k.src); String[] t = TOPICS.get(k.topic);
        if ("d".equals(k.src)) return "حوار أساسي" + (t != null ? " · " + t[0] : "");
        return s == null ? "" : s[0];
    }
}
