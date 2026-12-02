package com.abdbadwan.deutsch;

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
import android.os.IBinder;
import android.provider.Settings;

/**
 * Hält nur einen SCREEN_OFF-Empfänger am Leben (Vordergrunddienst, Typ specialUse ab Android 14).
 * Beim Ausschalten des Bildschirms wird die Lernkarte vorbereitet; sie liegt dann ÜBER der weiterhin gesperrten Sperre
 * (showWhenLocked). Der Bildschirm wird dabei NICHT eingeschaltet – die Karte erscheint, wenn man das Handy selbst aufweckt.
 */
public class LockService extends Service {
    static final String CH_SERVICE = "service", CH_CARD = "card", CH_REMIND = "remind";
    static final int NOTI_SERVICE = 1, NOTI_CARD = 2, NOTI_REMIND = 3;
    private BroadcastReceiver screenOff;

    public static void sync(Context c) {
        Intent i = new Intent(c, LockService.class);
        if (!Prefs.lockOn(c)) { try { c.stopService(i); } catch (Exception ignored) {} return; }
        try {
            if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i);
            else c.startService(i);
        } catch (Exception e) {
            // API 31+: ForegroundServiceStartNotAllowedException – später beim Öffnen der App nachholen
            try { if (Build.VERSION.SDK_INT < 31) c.startService(i); } catch (Exception ignored) {}
        }
    }

    static void channels(Context c) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        NotificationChannel s = new NotificationChannel(CH_SERVICE, "بطاقة شاشة القفل (خدمة)", NotificationManager.IMPORTANCE_MIN);
        s.setDescription("إشعار صامت دائم يطلبه أندرويد ما دامت بطاقة شاشة القفل مفعّلة"); s.setShowBadge(false);
        NotificationChannel k = new NotificationChannel(CH_CARD, "بطاقة الدراسة", NotificationManager.IMPORTANCE_HIGH);
        k.setDescription("يُستخدم فقط إذا لم يُسمح بالظهور فوق التطبيقات"); k.setSound(null, null); k.enableVibration(false); k.setShowBadge(false);
        NotificationChannel r = new NotificationChannel(CH_REMIND, "منبّه الدراسة", NotificationManager.IMPORTANCE_HIGH);
        r.setDescription("تذكير يومي بالدراسة");
        nm.createNotificationChannel(s); nm.createNotificationChannel(k); nm.createNotificationChannel(r);
    }

    private boolean fgOk;

    /** Sofort in onCreate und onStartCommand aufrufen (API 26+: 5-Sekunden-Fenster nach startForegroundService, besonders nach PACKAGE_REPLACED auf API 29). */
    private void goForeground() {
        if (fgOk) return;
        channels(this);
        PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, SettingsActivity.class), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(this, CH_SERVICE).setSmallIcon(R.drawable.ic_stat).setContentTitle("بطاقة شاشة القفل مفعّلة")
                .setContentText("القفل يبقى كما هو. اضغط للإعدادات.").setContentIntent(open).setOngoing(true).setShowWhen(false).build();
        try {
            if (Build.VERSION.SDK_INT >= 34) startForeground(NOTI_SERVICE, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            else startForeground(NOTI_SERVICE, n);
            fgOk = true;
        } catch (Exception e) {
            try { stopSelf(); } catch (Exception ignored) {}
        }
    }

    @Override public void onCreate() {
        super.onCreate();
        goForeground();
        screenOff = new BroadcastReceiver() { @Override public void onReceive(Context c, Intent i) { onScreenOff(); } };
        IntentFilter f = new IntentFilter(Intent.ACTION_SCREEN_OFF);
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(screenOff, f, Context.RECEIVER_NOT_EXPORTED); else registerReceiver(screenOff, f);
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        goForeground();
        if (!Prefs.lockOn(this)) { stopSelf(); return START_NOT_STICKY; }
        return START_STICKY;
    }

    static boolean quiet(Context c) {
        if (Prefs.respectDnd(c)) {
            int f = c.getSystemService(NotificationManager.class).getCurrentInterruptionFilter();
            if (f != NotificationManager.INTERRUPTION_FILTER_ALL && f != NotificationManager.INTERRUPTION_FILTER_UNKNOWN) return true;
        }
        int m = c.getSystemService(AudioManager.class).getMode();
        return m == AudioManager.MODE_IN_CALL || m == AudioManager.MODE_IN_COMMUNICATION || m == AudioManager.MODE_RINGTONE;
    }

    private void onScreenOff() {
        if (!Prefs.lockOn(this)) { stopSelf(); return; }
        if (quiet(this)) return;
        showCard(this);
    }

    /** Startet die Karte. Ab Android 10 sind Activity-Starts aus dem Hintergrund nur mit Ausnahme erlaubt:
     *  1) „Über anderen Apps einblenden“ (SYSTEM_ALERT_WINDOW) → direkter Start;
     *  2) sonst Vollbild-Benachrichtigung (USE_FULL_SCREEN_INTENT; ab Android 14 vom Nutzer erlaubbar). */
    static void showCard(Context c) {
        Intent i = new Intent(c, LockCardActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_NO_USER_ACTION);
        if (Settings.canDrawOverlays(c)) { try { c.startActivity(i); return; } catch (Exception ignored) {} }
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        PendingIntent pi = PendingIntent.getActivity(c, 1, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b = new Notification.Builder(c, CH_CARD).setSmallIcon(R.drawable.ic_stat).setContentTitle("بطاقة ألمانية")
                .setContentText("اضغط لعرض جملة اليوم").setCategory(Notification.CATEGORY_REMINDER).setContentIntent(pi).setAutoCancel(true)
                .setVisibility(Notification.VISIBILITY_PUBLIC).setTimeoutAfter(10 * 60 * 1000);
        boolean fsi = Build.VERSION.SDK_INT < 34 || nm.canUseFullScreenIntent();
        if (fsi) b.setFullScreenIntent(pi, true);
        try { nm.notify(NOTI_CARD, b.build()); } catch (SecurityException ignored) {}
    }

    @Override public void onDestroy() { if (screenOff != null) unregisterReceiver(screenOff); super.onDestroy(); }
    @Override public IBinder onBind(Intent i) { return null; }
}
