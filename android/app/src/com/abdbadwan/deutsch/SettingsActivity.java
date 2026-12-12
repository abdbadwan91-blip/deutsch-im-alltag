package com.abdbadwan.deutsch;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.AlertDialog;
import android.app.NotificationManager;
import android.app.TimePickerDialog;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.Switch;
import android.widget.TextView;
import android.widget.Toast;
import java.util.Locale;
import org.json.JSONObject;

/** Native Einstellungen: Sperrkarte (Standard AUS), Inhalte, Lern-Wecker, Berechtigungen. */
public class SettingsActivity extends Activity {
    private LinearLayout body;
    private TextView countView;
    private TextView updStatus;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().setStatusBarColor(0xFF0F2A5F);
        LockService.channels(this);
    }
    @Override protected void onResume() { super.onResume(); LockService.sync(this); build(); Update.tryPendingInstall(this); ReminderReceiver.schedule(this); }
    private TextView lockStatus;

    /** Statuszeile: läuft der Dienst wirklich, und was geschah beim letzten Auslösen? */
    private void updateLockStatus() {
        if (lockStatus == null) return;
        if (!Prefs.lockOn(this)) { lockStatus.setVisibility(View.GONE); return; }
        lockStatus.setVisibility(View.VISIBLE);
        boolean run = LockService.running;
        String s = run ? "الخدمة تعمل في الخلفية ✓" : "الخدمة متوقفة – اضغط هنا لتشغيلها";
        String[] e = Prefs.p(this).getString("lk_evt", "").split("\\|");
        if (e.length == 3) {
            String t = new java.text.SimpleDateFormat("HH:mm", Locale.US).format(new java.util.Date(Long.parseLong(e[2])));
            switch (e[0]) {
                case "ok": s += "\nآخر ظهور للبطاقة: " + t; break;
                case "skip": s += "\nآخر مرة لم تظهر (" + t + "): " + ("dnd".equals(e[1]) ? "وضع «عدم الإزعاج» أو وضع النوم" : "مكالمة أو تطبيق اتصال يستخدم الصوت"); break;
                case "fsi": s += "\nآخر ظهور (" + t + ") عن طريق إشعار ملء الشاشة"; break;
                default: s += "\nآخر خطأ (" + t + "): " + e[0] + " · " + e[1];
            }
        }
        lockStatus.setText(s);
        lockStatus.setTextColor(run ? Ui.GREEN : Ui.RED);
    }

    private int dp(float v) { return Ui.dp(this, v); }

    private void build() {
        int scroll = 0;
        View old = findViewById(android.R.id.content);
        ScrollView sv0 = (body != null && body.getParent() instanceof ScrollView) ? (ScrollView) body.getParent() : null;
        if (sv0 != null) scroll = sv0.getScrollY();

        LinearLayout page = new LinearLayout(this); page.setOrientation(LinearLayout.VERTICAL); page.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        page.setBackgroundColor(0xFFF1F5F9);
        LinearLayout bar = new LinearLayout(this); bar.setGravity(Gravity.CENTER_VERTICAL); bar.setBackgroundColor(0xFF0F2A5F); bar.setPadding(dp(8), dp(10), dp(16), dp(10));
        LinearLayout back = new LinearLayout(this); back.setGravity(Gravity.CENTER); Ui.ripple(back, Ui.round(this, 0x00000000, 20), 0x33FFFFFF);
        back.addView(Ui.icon(this, R.drawable.ic_arrow_right, Color.WHITE, 22)); back.setContentDescription("رجوع"); back.setOnClickListener(v -> finish());
        bar.addView(back, new LinearLayout.LayoutParams(dp(44), dp(44)));
        TextView title = Ui.text(this, "إعدادات تطبيق الهاتف", 19, Color.WHITE, true); title.setPadding(dp(6), 0, 0, 0);
        bar.addView(title, Ui.lpW(1));
        page.addView(bar);

        ScrollView sv = new ScrollView(this);
        body = new LinearLayout(this); body.setOrientation(LinearLayout.VERTICAL); body.setPadding(dp(14), dp(14), dp(14), dp(28));
        sv.addView(body); page.addView(sv, new LinearLayout.LayoutParams(-1, 0, 1));

        // ---- 0. In-App-Update
        LinearLayout upd = section(R.drawable.ic_download, "آخر التحديثات");
        upd.addView(Ui.text(this, "النسخة الحالية: " + Update.installedName(), 15, Ui.INK, true));
        JSONObject have = Update.cached(this);
        boolean newer = Update.isNewer(this, have);
        updStatus = note(updStatusText(have, newer));
        updStatus.setTextColor(newer ? 0xFF047857 : Ui.MUTED);
        upd.addView(updStatus);
        if (newer && have != null) {
            upd.setBackground(Ui.stroke(this, 0xFFECFDF5, 0xFF34D399, 18));
            String notes = have.optString("notes", "").trim();
            if (notes.length() > 0) upd.addView(note(notes));
            if (!Update.canInstall(this)) {
                LinearLayout allow = Ui.button(this, 0, "اسمح بتثبيت التحديثات", 0xFFD97706, Color.WHITE, 14);
                allow.setOnClickListener(v -> Update.openUnknownSources(this));
                upd.addView(allow, top(10));
                upd.addView(note("يجب السماح للتطبيق بتثبيت التحديثات (مصادر غير معروفة) مرة واحدة."));
            }
            LinearLayout go = Ui.button(this, R.drawable.ic_download, "تنزيل التحديث وتثبيته", 0xFF059669, Color.WHITE, 14);
            go.setOnClickListener(v -> {
                if (updStatus != null) updStatus.setText("جاري التحضير…");
                Update.downloadAndInstall(this, updListener());
            });
            upd.addView(go, top(10));
        } else {
            LinearLayout chk = Ui.button(this, 0, "تحقق الآن", 0xFFF1F5F9, Ui.INK, 14);
            chk.setOnClickListener(v -> {
                if (updStatus != null) updStatus.setText("جاري التحقق…");
                Update.check(this, true, updListener());
            });
            upd.addView(chk, top(10));
        }
        final JSONObject before = have;
        body.post(() -> Update.check(this, false, new Update.Listener() {
            public void onInfo(JSONObject info, boolean nvr) {
                runOnUiThread(() -> {
                    if (isFinishing()) return;
                    if (before == null || !before.toString().equals(info.toString()) || nvr != Update.isNewer(SettingsActivity.this, before))
                        build();
                });
            }
            public void onProgress(int pct, String msg) {}
            public void onNeedPermission() {}
            public void onError(String msg) {}
        }));

        // ---- 1. Sperrbildschirm-Karte
        LinearLayout lock = section(R.drawable.ic_lock_keyhole, "بطاقة شاشة القفل");
        lock.addView(toggle("أظهر بطاقة ألمانية عند إيقاظ الهاتف", Prefs.lockOn(this), on -> setLock(on)));
        lockStatus = Ui.text(this, "", 14, Ui.GREEN, true); lockStatus.setPadding(0, dp(4), 0, dp(4)); lockStatus.setLineSpacing(0, 1.2f);
        lockStatus.setOnClickListener(v -> { LockService.sync(this); lockStatus.postDelayed(this::updateLockStatus, 1200); });
        lock.addView(lockStatus); updateLockStatus();
        lockStatus.postDelayed(this::updateLockStatus, 1200);
        lock.addView(note("تظهر البطاقة فوق شاشة القفل. رمز PIN أو النمط أو البصمة يبقى كما هو تماماً: الزر الأخضر «إخفاء» يخفي البطاقة فقط، ثم تظهر شاشة القفل العادية. مطفأة افتراضياً."));
        if (Build.VERSION.SDK_INT >= 33) lock.addView(perm("الإشعارات", "لإشعار الخدمة الصامت ومنبّه الدراسة", checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED,
                () -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1)));
        lock.addView(perm("الظهور فوق التطبيقات", "ضروري كي تظهر البطاقة فوراً (أندرويد 10 وما بعده يمنع فتح الشاشات من الخلفية)", Settings.canDrawOverlays(this),
                () -> open(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName())))));
        if (Build.VERSION.SDK_INT >= 34) lock.addView(perm("إشعارات ملء الشاشة", "بديل احتياطي إن لم يُسمح بالظهور فوق التطبيقات", getSystemService(NotificationManager.class).canUseFullScreenIntent(),
                () -> open(new Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, Uri.parse("package:" + getPackageName())))));
        boolean batt = getSystemService(PowerManager.class).isIgnoringBatteryOptimizations(getPackageName());
        lock.addView(perm("استثناء من توفير البطارية", "يُنصح به: بعض الهواتف (سامسونج، شاومي…) توقف الخدمة في الخلفية وإلا لا تظهر البطاقة أحياناً", batt,
                () -> open(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + getPackageName())))));
        lock.addView(toggle("احترم وضع «عدم الإزعاج»", Prefs.respectDnd(this), on -> Prefs.put(this, "dnd", on)));
        lock.addView(note("عند تفعيل «عدم الإزعاج» أو أثناء مكالمة لا تظهر البطاقة."));
        lock.addView(toggle("أظهر المعنى العربي مباشرة", Prefs.revealAr(this), on -> Prefs.put(this, "reveal", on)));
        LinearLayout test = Ui.button(this, R.drawable.ic_eye, "جرّب البطاقة الآن", Ui.BLUE, Color.WHITE, 14);
        test.setOnClickListener(v -> startActivity(new Intent(this, LockCardActivity.class)));
        lock.addView(test, top(12));

        // ---- 2. Inhalt
        LinearLayout content = section(R.drawable.ic_languages, "ماذا تعرض البطاقة؟");
        content.addView(sub("النوع"));
        content.addView(Picker.modeRow(this, this::updateCount));
        content.addView(sub("القوائم (قائمة المراجعة = الكلمات التي ترجمتها، المفضلة = الجمل بنجمة)"));
        content.addView(Picker.sourceChips(this, false, this::updateCount));
        content.addView(sub("المواضيع (بلا اختيار = كل المواضيع)"));
        content.addView(Picker.topicChips(this, this::updateCount));
        countView = Ui.text(this, "", 14, Ui.BLUE, true); countView.setPadding(0, dp(12), 0, 0);
        content.addView(countView); updateCount();

        // ---- 3. Lern-Wecker
        LinearLayout rem = section(R.drawable.ic_bell, "منبّه الدراسة");
        rem.addView(toggle("ذكّرني كل يوم", Prefs.remOn(this), on -> { Prefs.put(this, "rem_on", on); ReminderReceiver.schedule(this); if (on) askNotif(); build(); }));
        LinearLayout tr = new LinearLayout(this); tr.setGravity(Gravity.CENTER_VERTICAL); tr.setPadding(0, dp(6), 0, dp(6));
        tr.addView(Ui.text(this, "الوقت", 16, Ui.INK, false), Ui.lpW(1));
        TextView time = Ui.text(this, String.format(Locale.US, "%02d:%02d", Prefs.remH(this), Prefs.remM(this)), 26, Ui.BLUE, true);
        time.setPadding(dp(16), dp(4), dp(16), dp(4)); Ui.ripple(time, Ui.stroke(this, 0xFFEFF6FF, 0xFFBFDBFE, 14), 0x222563EB);
        time.setOnClickListener(v -> new TimePickerDialog(this, (tp, h, m) -> { Prefs.put(this, "rem_h", h); Prefs.put(this, "rem_m", m); ReminderReceiver.schedule(this); build(); },
                Prefs.remH(this), Prefs.remM(this), true).show());
        tr.addView(time);
        rem.addView(tr);
        if (Build.VERSION.SDK_INT >= 31 && Build.VERSION.SDK_INT < 33)
            rem.addView(perm("المنبّهات الدقيقة", "كي يرنّ في الدقيقة المحددة", ReminderReceiver.canExact(this),
                    () -> open(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getPackageName())))));
        rem.addView(note(ReminderReceiver.canExact(this) ? "منبّه دقيق: يصل في الوقت المحدد حتى في وضع توفير الطاقة. اضغط الإشعار لفتح التطبيق أو «بطاقة سريعة»."
                : "المنبّهات الدقيقة غير مسموحة: سيصل التذكير خلال ±10 دقائق."));
        LinearLayout t1 = Ui.button(this, R.drawable.ic_bell, "تجربة: تذكير بعد دقيقة", 0xFFF1F5F9, Ui.INK, 14);
        t1.setOnClickListener(v -> { askNotif(); ReminderReceiver.testInOneMinute(this); Toast.makeText(this, "سيصل تذكير تجريبي بعد دقيقة", Toast.LENGTH_SHORT).show(); });
        rem.addView(t1, top(10));

        TextView foot = note("الإصدار " + BuildConfig.VERSION + " · المحتوى يعمل دون إنترنت؛ التسجيلات الصوتية تُحمَّل عند أول استماع ثم تُحفظ.");
        foot.setGravity(Gravity.CENTER); body.addView(foot);

        setContentView(page);
        final int s = scroll; sv.post(() -> sv.scrollTo(0, s));
    }

    private void updateCount() {
        if (countView == null) return;
        int s = Cards.count(this, false, Prefs.sources(this), Prefs.topics(this)), q = Cards.count(this, true, Prefs.sources(this), Prefs.topics(this));
        String m = Prefs.mode(this);
        String extra = "";
        if (Prefs.sources(this).contains("rev")) extra += " + " + UserLists.reviewOpen(this) + " للمراجعة";
        if (Prefs.sources(this).contains("fav")) extra += " + " + UserLists.favs(this).length() + " مفضلة";
        countView.setText((m.equals("s") ? "متاح الآن: " + s + " جملة" : m.equals("q") ? "متاح الآن: " + q + " سؤالاً" : "متاح الآن: " + s + " جملة + " + q + " سؤالاً") + extra);
    }

    private void setLock(boolean on) {
        Prefs.setLockOn(this, on);
        if (on) {
            askNotif();
            if (!Settings.canDrawOverlays(this)) {
                new AlertDialog.Builder(this).setTitle("إذن واحد مطلوب")
                        .setMessage("كي تظهر البطاقة عند إيقاظ الهاتف، اسمح للتطبيق بـ«الظهور فوق التطبيقات». هذا لا يغيّر قفل الهاتف.")
                        .setPositiveButton("افتح الإعداد", (d, w) -> open(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName()))))
                        .setNegativeButton("لاحقاً", null).show();
            }
        }
        LockService.sync(this);
        build();
    }

    private void askNotif() {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
    }
    @Override public void onRequestPermissionsResult(int rc, String[] p, int[] g) { build(); }
    private void open(Intent i) { try { startActivity(i); } catch (Exception e) { try { startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()))); } catch (Exception ignored) {} } }


    private String updStatusText(JSONObject have, boolean newer) {
        if (newer && have != null)
            return "تحديث جديد: " + have.optString("versionName", "") + " (الرمز " + have.optInt("versionCode", 0) + ")";
        if (have != null) return "عندك آخر نسخة";
        return "جاري التحقق من التحديثات…";
    }

    private Update.Listener updListener() {
        return new Update.Listener() {
            public void onInfo(JSONObject info, boolean newer) {
                runOnUiThread(() -> {
                    if (isFinishing()) return;
                    build();
                });
            }
            public void onProgress(int pct, String msg) {
                runOnUiThread(() -> {
                    if (updStatus == null) return;
                    if ("ok".equals(msg)) updStatus.setText("اكتمل التنزيل، جاري فتح المثبّت…");
                    else if ("start".equals(msg)) updStatus.setText("جاري التنزيل…");
                    else updStatus.setText("جاري التنزيل… " + pct + "٪");
                });
            }
            public void onNeedPermission() {
                runOnUiThread(() -> {
                    if (isFinishing()) return;
                    new AlertDialog.Builder(SettingsActivity.this)
                            .setTitle("اسمح بتثبيت التحديثات")
                            .setMessage("يجب السماح للتطبيق بتثبيت التحديثات من مصادر غير معروفة مرة واحدة. بعد الإذن ارجع إلى التطبيق لمتابعة التثبيت.")
                            .setPositiveButton("اسمح", (d, w) -> Update.openUnknownSources(SettingsActivity.this))
                            .setNegativeButton("لاحقاً", null).show();
                });
            }
            public void onError(String msg) {
                runOnUiThread(() -> {
                    if ("offline".equals(msg) || "current".equals(msg)) return;
                    if (updStatus != null) updStatus.setText("تعذّر التنزيل. حاول مرة أخرى.");
                });
            }
        };
    }

    // ---- Bausteine
    interface Bool { void set(boolean v); }
    private LinearLayout section(int icon, String title) {
        LinearLayout s = new LinearLayout(this); s.setOrientation(LinearLayout.VERTICAL); s.setBackground(Ui.round(this, Color.WHITE, 18));
        s.setPadding(dp(16), dp(14), dp(16), dp(16));
        LinearLayout h = new LinearLayout(this); h.setGravity(Gravity.CENTER_VERTICAL); h.setPadding(0, 0, 0, dp(6));
        LinearLayout ib = new LinearLayout(this); ib.setGravity(Gravity.CENTER); ib.setBackground(Ui.round(this, 0xFFEFF6FF, 12));
        ib.addView(Ui.icon(this, icon, Ui.BLUE, 20)); h.addView(ib, new LinearLayout.LayoutParams(dp(36), dp(36)));
        TextView t = Ui.text(this, title, 17, Ui.INK, true); t.setPadding(dp(10), 0, 0, 0); h.addView(t);
        s.addView(h);
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, -2); l.bottomMargin = dp(14);
        body.addView(s, l); return s;
    }
    private View toggle(String label, boolean on, Bool cb) {
        LinearLayout r = new LinearLayout(this); r.setGravity(Gravity.CENTER_VERTICAL); r.setPadding(0, dp(8), 0, dp(4));
        TextView t = Ui.text(this, label, 16, Ui.INK, false); r.addView(t, Ui.lpW(1));
        Switch sw = new Switch(this); sw.setChecked(on); sw.setContentDescription(label);
        sw.setOnCheckedChangeListener((b, v) -> cb.set(v)); r.addView(sw);
        r.setOnClickListener(v -> sw.toggle());
        return r;
    }
    private View perm(String name, String why, boolean ok, Runnable fix) {
        LinearLayout r = new LinearLayout(this); r.setGravity(Gravity.CENTER_VERTICAL); r.setPadding(dp(12), dp(10), dp(12), dp(10));
        r.setBackground(Ui.round(this, ok ? 0xFFF0FDF4 : 0xFFFFFBEB, 12));
        LinearLayout tx = new LinearLayout(this); tx.setOrientation(LinearLayout.VERTICAL);
        tx.addView(Ui.text(this, (ok ? "✓ " : "• ") + name, 15, ok ? 0xFF166534 : 0xFF92400E, true));
        TextView w = Ui.text(this, why, 12, Ui.MUTED, false); tx.addView(w);
        r.addView(tx, Ui.lpW(1));
        if (!ok) { TextView b = Ui.text(this, "اسمح", 14, Color.WHITE, true); b.setPadding(dp(14), dp(7), dp(14), dp(7)); Ui.ripple(b, Ui.round(this, 0xFFD97706, 12), 0x33FFFFFF);
            b.setOnClickListener(v -> fix.run()); r.addView(b); }
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, -2); l.topMargin = dp(8); r.setLayoutParams(l);
        return r;
    }
    private TextView note(String s) { TextView t = Ui.text(this, s, 13, Ui.MUTED, false); t.setPadding(0, dp(6), 0, dp(2)); t.setLineSpacing(0, 1.2f); return t; }
    private TextView sub(String s) { TextView t = Ui.text(this, s, 13, Ui.MUTED, true); t.setPadding(0, dp(12), 0, dp(6)); return t; }
    private LinearLayout.LayoutParams top(int m) { LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, -2); l.topMargin = dp(m); return l; }
}
