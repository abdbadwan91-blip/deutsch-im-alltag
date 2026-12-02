package com.abdbadwan.deutsch;

import android.content.Context;
import android.graphics.Color;
import android.view.Gravity;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;
import java.util.Set;

/** Auswahl Sätze/Fragen und Listen – gemeinsam für Sperrkarte und Einstellungen. */
public final class Picker {
    private Picker() {}

    /** Gruppenfarben wie in der Web-App (1.5). */
    static int sourceColor(String id) {
        if (id == null) return Ui.BLUE;
        switch (id) {
            case "med": return 0xFF0369A1;
            case "amt": return 0xFF4338CA;
            case "int": return 0xFFD97706;
            case "top":
            case "d": return 0xFFC45C26;
            case "isl":
            case "islam": return 0xFF0F766E;
            case "fahrschule": return 0xFFDC4A1D;
            case "umgang": return 0xFF7E22CE;
            case "rev":
            case "fav": return 0xFF0F2A5F;
            default: return Ui.BLUE;
        }
    }
    static int topicColor(String id) {
        if (id == null) return Ui.BLUE;
        switch (id) {
            case "arzt": case "apotheke": return 0xFF0369A1;
            case "amt": case "jobcenter": case "sozial": case "beratung": case "polizei": return 0xFF4338CA;
            case "arbeit": case "bewerbung": return 0xFFD97706;
            case "fuehrerschein": return 0xFFDC4A1D;
            case "religion": return 0xFF0F766E;
            default: return 0xFFC45C26;
        }
    }
    static TextView chip(Context c, String label, boolean on) { return chip(c, label, on, Ui.BLUE); }
    static TextView chip(Context c, String label, boolean on, int accent) {
        TextView t = Ui.text(c, label, 14, on ? Color.WHITE : accent, on);
        t.setPadding(Ui.dp(c, 12), Ui.dp(c, 8), Ui.dp(c, 12), Ui.dp(c, 8));
        style(c, t, on, accent); return t;
    }
    static void style(Context c, TextView t, boolean on) { style(c, t, on, Ui.BLUE); }
    static void style(Context c, TextView t, boolean on, int accent) {
        int soft = Color.argb(0x22, Color.red(accent), Color.green(accent), Color.blue(accent));
        Ui.ripple(t, on ? Ui.round(c, accent, 20) : Ui.stroke(c, 0xFFF8FAFC, accent, 20), soft | 0x33000000);
        t.setTextColor(on ? Color.WHITE : accent);
        t.setTypeface(android.graphics.Typeface.create("sans-serif", on ? android.graphics.Typeface.BOLD : android.graphics.Typeface.NORMAL));
    }

    /** Segment: جمل / أسئلة / مختلط */
    static View modeRow(Context c, Runnable changed) {
        LinearLayout row = new LinearLayout(c); row.setOrientation(LinearLayout.HORIZONTAL);
        row.setBackground(Ui.round(c, 0xFFF1F5F9, 16)); row.setPadding(Ui.dp(c, 4), Ui.dp(c, 4), Ui.dp(c, 4), Ui.dp(c, 4));
        String[][] modes = {{"s", "جمل"}, {"q", "أسئلة"}, {"m", "مختلط"}};
        TextView[] views = new TextView[3];
        for (int i = 0; i < 3; i++) {
            final String id = modes[i][0];
            TextView t = Ui.text(c, modes[i][1], 15, Ui.INK, true); t.setGravity(Gravity.CENTER); t.setPadding(0, Ui.dp(c, 9), 0, Ui.dp(c, 9));
            views[i] = t; row.addView(t, Ui.lpW(1));
        }
        Runnable paint = () -> { String m = Prefs.mode(c); for (int i = 0; i < 3; i++) { boolean on = modes[i][0].equals(m);
            views[i].setBackground(on ? Ui.round(c, Color.WHITE, 12) : null); views[i].setTextColor(on ? Ui.BLUE : Ui.MUTED); views[i].setElevation(on ? Ui.dp(c, 1) : 0); } };
        for (int i = 0; i < 3; i++) { final String id = modes[i][0]; views[i].setOnClickListener(v -> { Prefs.setMode(c, id); paint.run(); changed.run(); }); }
        paint.run();
        return row;
    }

    static String sourceName(Context c, String id) {
        if (id.equals("rev")) { int n = UserLists.reviewOpen(c); return "قائمة المراجعة" + (n > 0 ? " (" + n + ")" : " (فارغة)"); }
        if (id.equals("fav")) { int n = UserLists.favs(c).length(); return "★ الجمل المفضلة" + (n > 0 ? " (" + n + ")" : " (فارغة)"); }
        if (id.equals("d")) return "الحوارات الأساسية";
        String[] s = Cards.SOURCES.get(id); return s == null ? id : s[0];
    }

    static View sourceChips(Context c, boolean counts, Runnable changed) {
        Cards.load(c);
        FlowLayout f = new FlowLayout(c);
        for (String id : Prefs.ALL_SOURCES) {
            String label = sourceName(c, id);
            if (counts) label += "  " + Cards.count(c, false, java.util.Collections.singleton(id), java.util.Collections.emptySet()) + " جملة";
            TextView t = chip(c, label, Prefs.sources(c).contains(id), sourceColor(id));
            t.setOnClickListener(v -> { Set<String> s = Prefs.sources(c); boolean on = !s.contains(id); if (on) s.add(id); else s.remove(id); Prefs.setSources(c, s); style(c, t, on, sourceColor(id)); changed.run(); });
            f.addView(t);
        }
        return f;
    }

    static View topicChips(Context c, Runnable changed) {
        Cards.load(c);
        FlowLayout f = new FlowLayout(c);
        for (String id : Cards.TOPICS.keySet()) {
            TextView t = chip(c, Cards.TOPICS.get(id)[0], Prefs.topics(c).contains(id), topicColor(id));
            t.setTextSize(13);
            t.setOnClickListener(v -> { Set<String> s = Prefs.topics(c); boolean on = !s.contains(id); if (on) s.add(id); else s.remove(id); Prefs.setTopics(c, s); style(c, t, on, topicColor(id)); changed.run(); });
            f.addView(t);
        }
        return f;
    }
}
