package com.abdbadwan.deutsch;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Build;
import android.widget.RemoteViews;

/** Homescreen-Widget: Satz des Tages aus den Lockkarten-Quellen, SRS-fällig bevorzugt. */
public class DayWidget extends AppWidgetProvider {
    public static final String NEXT = "com.abdbadwan.deutsch.widget.NEXT";
    public static final String REVEAL = "com.abdbadwan.deutsch.widget.REVEAL";

    @Override public void onUpdate(Context c, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) updateOne(c, mgr, id, false);
    }
    @Override public void onReceive(Context c, Intent i) {
        super.onReceive(c, i);
        String a = i.getAction();
        if (NEXT.equals(a)) refreshAll(c, true);
        else if (REVEAL.equals(a)) {
            SharedPreferences p = Prefs.p(c);
            p.edit().putBoolean("w_show", !p.getBoolean("w_show", false)).apply();
            refreshAll(c, false);
        } else if (Intent.ACTION_MY_PACKAGE_REPLACED.equals(a) || AppWidgetManager.ACTION_APPWIDGET_UPDATE.equals(a)) {
            // onUpdate already via super for APPWIDGET_UPDATE
        }
    }

    public static void refreshAll(Context c, boolean next) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(c);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(c, DayWidget.class));
        for (int id : ids) updateOne(c, mgr, id, next);
    }

    private static void updateOne(Context c, AppWidgetManager mgr, int id, boolean next) {
        SharedPreferences p = Prefs.p(c);
        String de = p.getString("w_de", "");
        if (next || de.isEmpty()) pick(c);
        p = Prefs.p(c);
        de = p.getString("w_de", "");
        String ar = p.getString("w_ar", "");
        String src = p.getString("w_src", "جملة اليوم");
        int color = p.getInt("w_color", 0xFF0F2A5F);
        boolean show = p.getBoolean("w_show", false);
        if (de.isEmpty()) { de = "افتح التطبيق لإضافة جملة."; ar = ""; src = "ألماني يومي"; }

        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_day);
        v.setInt(R.id.w_root, "setBackgroundColor", color);
        v.setTextViewText(R.id.w_src, src);
        v.setTextViewText(R.id.w_de, de);
        v.setTextViewText(R.id.w_ar, ar);
        v.setViewVisibility(R.id.w_ar, show && ar.length() > 0 ? android.view.View.VISIBLE : android.view.View.GONE);
        v.setTextViewText(R.id.w_reveal, show ? "أخفِ الترجمة" : "أظهر العربي");

        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        String hash = p.getString("w_hash", "");
        if (hash.length() > 0) open.putExtra("hash", hash);
        v.setOnClickPendingIntent(R.id.w_root, PendingIntent.getActivity(c, 21, open, flags()));
        v.setOnClickPendingIntent(R.id.w_de, PendingIntent.getActivity(c, 22, open, flags()));

        Intent rev = new Intent(c, DayWidget.class).setAction(REVEAL);
        Intent nxt = new Intent(c, DayWidget.class).setAction(NEXT);
        v.setOnClickPendingIntent(R.id.w_reveal, PendingIntent.getBroadcast(c, 23, rev, flags()));
        v.setOnClickPendingIntent(R.id.w_next, PendingIntent.getBroadcast(c, 24, nxt, flags()));
        mgr.updateAppWidget(id, v);
    }

    private static int flags() {
        int f = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 31) f |= PendingIntent.FLAG_IMMUTABLE;
        return f;
    }

    private static void pick(Context c) {
        try {
            Cards.Card k = Cards.next(c);
            if (k == null) return;
            String de = k.de == null ? "" : k.de;
            String ar = k.ar == null ? "" : k.ar;
            String src = Cards.label(k);
            if (src == null || src.isEmpty()) src = "جملة اليوم";
            String hash = hashFor(k);
            SharedPreferences.Editor e = Prefs.p(c).edit();
            e.putString("w_de", de);
            e.putString("w_ar", ar);
            e.putString("w_src", src);
            e.putString("w_hash", hash);
            e.putInt("w_color", colorFor(k));
            e.putBoolean("w_show", false);
            e.apply();
        } catch (Exception ignored) {}
    }

    private static String hashFor(Cards.Card k) {
        if ("rev".equals(k.kind)) return "#/review";
        if ("fav".equals(k.kind)) return "#/favs";
        if (k.audio != null && k.audio.contains("/")) {
            String id = k.audio.substring(0, k.audio.indexOf('/'));
            if (id.startsWith("fahrschule") || id.equals("umgang") || id.equals("islam")) return "#/list/" + id;
            return "#/d/" + id;
        }
        return "#/";
    }

    /** Gruppenfarben wie auf der Startseite. */
    static int colorFor(Cards.Card k) {
        String s = k.src == null ? "" : k.src;
        if ("rev".equals(k.kind) || "fav".equals(k.kind) || "rev".equals(s) || "fav".equals(s)) return 0xFF0F2A5F;
        if ("d".equals(s) || "top".equals(s) || s.startsWith("top")) return 0xFFC45C26;
        if ("amt".equals(s) || s.startsWith("amt")) return 0xFF4338CA;
        if ("int".equals(s) || s.startsWith("int")) return 0xFFD97706;
        if ("med".equals(s) || s.startsWith("med")) return 0xFF0369A1;
        if ("fahrschule".equals(s)) return 0xFFDC4A1D;
        if ("umgang".equals(s)) return 0xFF7E22CE;
        if ("isl".equals(s) || "islam".equals(s) || s.startsWith("isl")) return 0xFF0F766E;
        return 0xFF0F2A5F;
    }
}
