package com.abdbadwan.deutsch;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.util.Calendar;

/** Tägliches Lern-Erinnerungssignal + Neustart nach Boot/Update/Zeitänderung. */
public class ReminderReceiver extends BroadcastReceiver {
    static final String ACTION_REMIND = "com.abdbadwan.deutsch.REMIND";

    @Override public void onReceive(Context c, Intent i) {
        String a = i.getAction() == null ? "" : i.getAction();
        if (a.equals(LockService.ACTION_WATCHDOG)) { LockService.sync(c); return; } // Wächter: Dienst lebt? sonst neu starten
        if (a.equals(ACTION_REMIND)) {
            notifyNow(c);
            if (!i.getBooleanExtra("test", false)) schedule(c);
        } else { // BOOT_COMPLETED, MY_PACKAGE_REPLACED, TIME_SET, TIMEZONE_CHANGED
            // LockService zuerst, damit startForeground innerhalb des 5s-Fensters bleibt
            LockService.sync(c);
            if (a.equals(Intent.ACTION_MY_PACKAGE_REPLACED)) Update.cleanOld(c);
            schedule(c);
        }
    }

    static void notifyNow(Context c) {
        LockService.channels(c);
        Cards.Card k = Cards.next(c);
        PendingIntent open = PendingIntent.getActivity(c, 10, new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_IMMUTABLE);
        PendingIntent card = PendingIntent.getActivity(c, 11, new Intent(c, LockCardActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(c, LockService.CH_REMIND).setSmallIcon(R.drawable.ic_stat)
                .setContentTitle("وقت الألمانية! ٥ دقائق تكفي")
                .setContentText(k.question ? k.de : k.de)
                .setStyle(new Notification.BigTextStyle().bigText(k.de + (k.question ? "" : "\n" + k.ar)))
                .setContentIntent(open).setAutoCancel(true).setCategory(Notification.CATEGORY_REMINDER)
                .addAction(new Notification.Action.Builder(null, "بطاقة سريعة", card).build())
                .addAction(new Notification.Action.Builder(null, "افتح التطبيق", open).build()).build();
        try { c.getSystemService(NotificationManager.class).notify(LockService.NOTI_REMIND, n); } catch (SecurityException ignored) {}
    }

    private static PendingIntent pi(Context c, boolean test) {
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ACTION_REMIND).putExtra("test", test);
        return PendingIntent.getBroadcast(c, test ? 21 : 20, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static boolean canExact(Context c) {
        return Build.VERSION.SDK_INT < 31 || c.getSystemService(AlarmManager.class).canScheduleExactAlarms();
    }

    static long nextTime(Context c) {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, Prefs.remH(c)); cal.set(Calendar.MINUTE, Prefs.remM(c)); cal.set(Calendar.SECOND, 0); cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis() + 5000) cal.add(Calendar.DAY_OF_YEAR, 1);
        return cal.getTimeInMillis();
    }

    static void schedule(Context c) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        am.cancel(pi(c, false));
        if (!Prefs.remOn(c)) return;
        set(c, am, nextTime(c), pi(c, false));
    }

    static void testInOneMinute(Context c) { set(c, c.getSystemService(AlarmManager.class), System.currentTimeMillis() + 60_000, pi(c, true)); }

    private static void set(Context c, AlarmManager am, long t, PendingIntent p) {
        if (canExact(c)) { try { am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, p); return; } catch (SecurityException ignored) {} }
        am.setWindow(AlarmManager.RTC_WAKEUP, t, 10 * 60_000, p); // ungenau (±10 Min.), falls exakte Wecker nicht erlaubt sind
    }
}
