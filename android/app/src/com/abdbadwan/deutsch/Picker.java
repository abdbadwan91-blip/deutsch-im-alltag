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

    static TextView chip(Context c, String label, boolean on) {
        TextView t = Ui.text(c, label, 14, on ? Color.WHITE : Ui.INK, on);
        t.setPadding(Ui.dp(c, 12), Ui.dp(c, 8), Ui.dp(c, 12), Ui.dp(c, 8));
        style(c, t, on); return t;
    }
    static void style(Context c, TextView t, boolean on) {
        Ui.ripple(t, on ? Ui.round(c, Ui.BLUE, 20) : Ui.stroke(c, 0xFFF8FAFC, Ui.LINE, 20), 0x332563EB);
        t.setTextColor(on ? Color.WHITE : Ui.INK);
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
            TextView t = chip(c, label, Prefs.sources(c).contains(id));
            t.setOnClickListener(v -> { Set<String> s = Prefs.sources(c); boolean on = !s.contains(id); if (on) s.add(id); else s.remove(id); Prefs.setSources(c, s); style(c, t, on); changed.run(); });
            f.addView(t);
        }
        return f;
    }

    static View topicChips(Context c, Runnable changed) {
        Cards.load(c);
        FlowLayout f = new FlowLayout(c);
        for (String id : Cards.TOPICS.keySet()) {
            TextView t = chip(c, Cards.TOPICS.get(id)[0], Prefs.topics(c).contains(id));
            t.setTextSize(13);
            t.setOnClickListener(v -> { Set<String> s = Prefs.topics(c); boolean on = !s.contains(id); if (on) s.add(id); else s.remove(id); Prefs.setTopics(c, s); style(c, t, on); changed.run(); });
            f.addView(t);
        }
        return f;
    }
}
