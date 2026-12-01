package com.abdbadwan.deutsch;

import android.content.Context;
import android.content.SharedPreferences;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

/** Einstellungen der Handy-App (alles lokal, keine Konten). */
public final class Prefs {
    public static final String[] ALL_SOURCES = {"rev", "fav", "d", "med", "amt", "int", "top", "isl", "fahrschule", "umgang", "islam"};
    private Prefs() {}
    public static SharedPreferences p(Context c) { return c.getSharedPreferences("da", Context.MODE_PRIVATE); }

    public static boolean lockOn(Context c) { return p(c).getBoolean("lock_on", false); }
    public static void setLockOn(Context c, boolean v) { p(c).edit().putBoolean("lock_on", v).apply(); }
    /** "s" = Sätze, "q" = Fragen, "m" = gemischt */
    public static String mode(Context c) { return p(c).getString("mode", "s"); }
    public static void setMode(Context c, String v) { p(c).edit().putString("mode", v).apply(); }
    public static Set<String> sources(Context c) {
        Set<String> s = p(c).getStringSet("src", null);
        return s == null ? new HashSet<>(Arrays.asList(ALL_SOURCES)) : new HashSet<>(s);
    }
    public static void setSources(Context c, Set<String> s) { p(c).edit().putStringSet("src", new HashSet<>(s)).apply(); }
    /** leer = alle Themen */
    public static Set<String> topics(Context c) { return new HashSet<>(p(c).getStringSet("topics", new HashSet<>())); }
    public static void setTopics(Context c, Set<String> s) { p(c).edit().putStringSet("topics", new HashSet<>(s)).apply(); }
    public static boolean respectDnd(Context c) { return p(c).getBoolean("dnd", true); }
    public static boolean revealAr(Context c) { return p(c).getBoolean("reveal", false); }
    public static boolean remOn(Context c) { return p(c).getBoolean("rem_on", false); }
    public static int remH(Context c) { return p(c).getInt("rem_h", 19); }
    public static int remM(Context c) { return p(c).getInt("rem_m", 0); }
    public static void put(Context c, String k, boolean v) { p(c).edit().putBoolean(k, v).apply(); }
    public static void put(Context c, String k, int v) { p(c).edit().putInt(k, v).apply(); }
}
