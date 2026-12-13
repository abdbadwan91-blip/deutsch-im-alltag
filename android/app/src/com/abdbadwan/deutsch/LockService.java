package com.abdbadwan.deutsch;

import android.app.ActivityOptions;
import android.app.AlarmManager;
import android.app.KeyguardManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.provider.Settings;

/**
 * Hält einen SCREEN_OFF/SCREEN_ON-Empfänger am Leben (Vordergrunddienst, Typ specialUse ab Android 14).
 * SCREEN_OFF: die Lernkarte wird vorbereitet und liegt ÜBER der weiterhin gesperrten Sperre (showWhenLocked).
 * SCREEN_ON (Sperre aktiv): Ist die Karte nicht sichtbar (z. B. Samsung One UI / AOD hat sie beim Ausschalten
 * verdrängt), wird sie erneut nach vorne geholt – ohne neue Karte zu ziehen. Der Bildschirm wird NICHT eingeschaltet,
 * die Sperre (PIN/Muster/Biometrie) wird nie umgangen.
 */
public class LockService extends Service {
    static final String CH_SERVICE = "service", CH_CARD = "card", CH_REMIND = "remind";
    static final int NOTI_SERVICE = 1, NOTI_CARD = 2, NOTI_REMIND = 3;
    static final String ACTION_WATCHDOG = "com.abdbadwan.deutsch.LOCK_WATCHDOG";
    static final String EXTRA_RESURFACE = "resurface";
    private static final long WATCHDOG_MS = 20 * 60_000L;
    /** true, solange der Dienst im Vordergrund läuft (prozesslokal – stirbt der Prozess, ist es false). */
    static volatile boolean running;
    private BroadcastReceiver screen;
    private final Handler h = new Handler(Looper.getMainLooper());

    public static void sync(Context c) {
        Intent i = new Intent(c, LockService.class);
        if (!Prefs.lockOn(c)) { cancelWatchdog(c); try { c.stopService(i); } catch (Exception ignored) {} return; }
        scheduleWatchdog(c, WATCHDOG_MS);
        if (running) return;
        try {
            if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i);
            else c.startService(i);
        } catch (Exception e) {
            // API 31+: ForegroundServiceStartNotAllowedException – der Wächter-Wecker (exakt → Ausnahme) versucht es erneut
            log(c, "start", e.getClass().getSimpleName());
            scheduleWatchdog(c, 15_000);
        }
    }

    static void channels(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        NotificationChannel s = new NotificationChannel(CH_SERVICE, "بطاقة شاشة القفل (خدمة)", NotificationManager.IMPORTANCE_MIN);
        s.setDescription("إشعار صامت دائم يطلبه أندرويد ما دامت بطاقة شاشة القفل مفعّلة"); s.setShowBadge(false);
        NotificationChannel k = new NotificationChannel(CH_CARD, "بطاقة الدراسة", NotificationManager.IMPORTANCE_HIGH);
        k.setDescription("يُستخدم فقط إذا لم يُسمح بالظهور فوق التطبيقات"); k.setSound(null, null); k.enableVibration(false); k.setShowBadge(false);
        k.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        NotificationChannel r = new NotificationChannel(CH_REMIND, "منبّه الدراسة", NotificationManager.IMPORTANCE_HIGH);
        r.setDescription("تذكير يومي بالدراسة");
        nm.createNotificationChannel(s); nm.createNotificationChannel(k); nm.createNotificationChannel(r);
    }

    private boolean fgOk;

    /** Sofort in onCreate und onStartCommand aufrufen (API 26+: 5-Sekunden-Fenster nach startForegroundService). */
    private void goForeground() {
        if (fgOk) return;
        channels(this);
        PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, SettingsActivity.class), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(this, CH_SERVICE).setSmallIcon(R.drawable.ic_stat).setContentTitle("بطاقة شاشة القفل مفعّلة")
                .setContentText("القفل يبقى كما هو. اضغط للإعدادات.").setContentIntent(open).setOngoing(true).setShowWhen(false).build();
        try {
            if (Build.VERSION.SDK_INT >= 34) startForeground(NOTI_SERVICE, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            else startForeground(NOTI_SERVICE, n);
            fgOk = true; running = true;
        } catch (Exception e) {
            // früher: stillschweigend stopSelf() → Karte kam nie wieder. Jetzt: Grund merken + Wächter versucht es erneut.
            log(this, "fg", e.getClass().getSimpleName());
            scheduleWatchdog(this, 15_000);
            try { stopSelf(); } catch (Exception ignored) {}
        }
    }

    @Override public void onCreate() {
        super.onCreate();
        goForeground();
        if (!fgOk) return;
        screen = new BroadcastReceiver() { @Override public void onReceive(Context c, Intent i) {
            String a = i.getAction();
            if (Intent.ACTION_SCREEN_OFF.equals(a)) onScreenOff();
            else if (Intent.ACTION_SCREEN_ON.equals(a)) onScreenOn();
        } };
        IntentFilter f = new IntentFilter(Intent.ACTION_SCREEN_OFF); f.addAction(Intent.ACTION_SCREEN_ON);
        // System-Broadcasts sind geschützt (nur das System darf sie senden) → EXPORTED ist sicher und vermeidet Hersteller-Eigenheiten
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(screen, f, Context.RECEIVER_EXPORTED); else registerReceiver(screen, f);
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        goForeground();
        if (!Prefs.lockOn(this)) { stopSelf(); return START_NOT_STICKY; }
        return START_STICKY;
    }

    static String quietReason(Context c) {
        if (Prefs.respectDnd(c)) {
            int f = c.getSystemService(NotificationManager.class).getCurrentInterruptionFilter();
            if (f != NotificationManager.INTERRUPTION_FILTER_ALL && f != NotificationManager.INTERRUPTION_FILTER_UNKNOWN) return "dnd";
        }
        int m = c.getSystemService(AudioManager.class).getMode();
        if (m == AudioManager.MODE_IN_CALL || m == AudioManager.MODE_IN_COMMUNICATION || m == AudioManager.MODE_RINGTONE) return "call";
        return null;
    }
    static boolean quiet(Context c) { return quietReason(c) != null; }

    private void onScreenOff() {
        h.removeCallbacksAndMessages(null);
        if (!Prefs.lockOn(this)) { stopSelf(); return; }
        String q = quietReason(this);
        if (q != null) { log(this, "skip", q); return; }
        showCard(this, false);
    }

    /** Beim Aufwecken: nur wenn die Sperre aktiv ist und die Karte NICHT schon sichtbar ist → nach vorne holen (gleiche Karte). */
    private void onScreenOn() {
        if (!Prefs.lockOn(this)) return;
        h.removeCallbacksAndMessages(null);
        resurfaceIfHidden(); // sofort, ohne Verzögerung
        h.postDelayed(this::resurfaceIfHidden, 250); // Sicherheitsnetz, falls die Sperre die Karte kurz danach verdeckt
    }

    /** Karte nach vorne holen – nur wenn die Sperre aktiv ist und die Karte NICHT schon sichtbar ist (kein Doppelstart). */
    private void resurfaceIfHidden() {
        if (!Prefs.lockOn(this)) return;
        KeyguardManager km = getSystemService(KeyguardManager.class);
        if (!km.isKeyguardLocked() || LockCardActivity.resumed || quiet(this)) return;
        showCard(this, true);
    }

    /** Startet die Karte. Ab Android 10 sind Activity-Starts aus dem Hintergrund nur mit Ausnahme erlaubt:
     *  1) „Über anderen Apps einblenden“ (SYSTEM_ALERT_WINDOW) → direkter Start;
     *  2) kommt die Activity nicht binnen 1,5 s an (Hersteller blockt still) oder fehlt die Erlaubnis → Vollbild-Benachrichtigung
     *     mit ausdrücklicher BAL-Freigabe des Erstellers (Android 15 blockt sonst standardmäßig). */
    static void showCard(Context c, boolean resurface) {
        final Context app = c.getApplicationContext();
        Intent i = new Intent(app, LockCardActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_NO_USER_ACTION)
                .putExtra(EXTRA_RESURFACE, resurface);
        final long t0 = System.currentTimeMillis();
        boolean direct = false;
        if (Settings.canDrawOverlays(app)) {
            try { app.startActivity(i); direct = true; } catch (Exception e) { log(app, "direct", e.getClass().getSimpleName()); }
        }
        if (direct) {
            new Handler(Looper.getMainLooper()).postDelayed(() -> {
                if (LockCardActivity.lastShown >= t0 - 50) { log(app, "ok", resurface ? "on" : "off"); return; }
                log(app, "fsi", "direct-dropped");
                notifyFullScreen(app, i);
            }, 1500);
        } else notifyFullScreen(app, i);
    }

    private static void notifyFullScreen(Context c, Intent i) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        Bundle opts = null;
        if (Build.VERSION.SDK_INT >= 34) {
            ActivityOptions o = ActivityOptions.makeBasic();
            if (Build.VERSION.SDK_INT >= 35) o.setPendingIntentCreatorBackgroundActivityStartMode(ActivityOptions.MODE_BACKGROUND_ACTIVITY_START_ALLOWED);
            opts = o.toBundle();
        }
        PendingIntent pi = PendingIntent.getActivity(c, 1, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT, opts);
        Notification.Builder b = new Notification.Builder(c, CH_CARD).setSmallIcon(R.drawable.ic_stat).setContentTitle("بطاقة ألمانية")
                .setContentText("اضغط لعرض جملة اليوم").setCategory(Notification.CATEGORY_REMINDER).setContentIntent(pi).setAutoCancel(true)
                .setVisibility(Notification.VISIBILITY_PUBLIC).setTimeoutAfter(10 * 60 * 1000);
        boolean fsi = Build.VERSION.SDK_INT < 34 || nm.canUseFullScreenIntent();
        if (fsi) b.setFullScreenIntent(pi, true);
        try { nm.notify(NOTI_CARD, b.build()); } catch (SecurityException e) { log(c, "noti", "denied"); }
    }

    // ---------- Wächter: exakter Wecker (Ausnahme für FGS-Start aus dem Hintergrund) startet den Dienst neu ----------
    private static PendingIntent watchdogPi(Context c) {
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ACTION_WATCHDOG);
        return PendingIntent.getBroadcast(c, 30, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }
    static void scheduleWatchdog(Context c, long inMs) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        long t = System.currentTimeMillis() + inMs;
        try {
            if (ReminderReceiver.canExact(c)) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, watchdogPi(c));
            else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, watchdogPi(c));
        } catch (Exception ignored) {}
    }
    static void cancelWatchdog(Context c) { try { c.getSystemService(AlarmManager.class).cancel(watchdogPi(c)); } catch (Exception ignored) {} }

    /** Letztes Ereignis für die Statuszeile in den Einstellungen. */
    static void log(Context c, String what, String detail) {
        Prefs.p(c).edit().putString("lk_evt", what + "|" + detail + "|" + System.currentTimeMillis()).apply();
    }

    @Override public void onDestroy() {
        running = false; h.removeCallbacksAndMessages(null);
        if (screen != null) { try { unregisterReceiver(screen); } catch (Exception ignored) {} }
        if (Prefs.lockOn(this)) scheduleWatchdog(this, 10_000); // unerwartet beendet → bald neu starten
        super.onDestroy();
    }
    @Override public IBinder onBind(Intent i) { return null; }
}
