package com.abdbadwan.deutsch;

import android.app.Activity;
import android.app.KeyguardManager;
import android.app.NotificationManager;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextClock;
import android.widget.TextView;
import android.widget.ImageView;
import android.widget.Toast;
import java.io.File;
import java.util.ArrayList;
import java.util.Locale;
import java.util.Set;

/**
 * Lernkarte über der Sperre. Die Sperre (PIN/Muster/Biometrie) wird NICHT umgangen oder ersetzt:
 * die Activity ist nur „showWhenLocked“. „إخفاء“ (grün) beendet die Activity → die normale Sperre ist wieder da.
 */
public class LockCardActivity extends Activity {
    private Cards.Card card;
    private FrameLayout root;
    private LinearLayout cardBox;
    private View sheet;
    private TextToSpeech tts; private boolean ttsReady;
    private MediaPlayer player;
    // Wischen: Verlauf der gezeigten Karten (pos = aktuelle Stelle), Rundlauf an den Enden
    private final ArrayList<Cards.Card> history = new ArrayList<>();
    private int pos = -1;
    private static final int HISTORY_MAX = 60;
    private boolean sliding, hintDone; private int slideGen;
    private float edge, touchSlop, minDrag, minFlick, minFlickVel, downX, downY;
    private long downT;
    private boolean tracking, intercepting;
    private TextView swipeHint;
    private static final int HINT_TIMES = 3;
    /** Für LockService: wann die Karte zuletzt ankam (onCreate/onNewIntent) und ob sie gerade im Vordergrund ist. */
    static volatile long lastShown;
    static volatile boolean resumed;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (Build.VERSION.SDK_INT >= 27) setShowWhenLocked(true);
        else getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED);
        Window w = getWindow();
        w.setStatusBarColor(Color.TRANSPARENT); w.setNavigationBarColor(0xFF0B1F48);
        w.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        lastShown = System.currentTimeMillis();
        getSystemService(NotificationManager.class).cancel(LockService.NOTI_CARD);
        build();
        initSwipe();
        showNext();
    }

    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i); lastShown = System.currentTimeMillis();
        getSystemService(NotificationManager.class).cancel(LockService.NOTI_CARD);
        if (i.getBooleanExtra(LockService.EXTRA_RESURFACE, false)) return; // nur nach vorne geholt (Aufwecken) → gleiche Karte
        hideSheet(); pos = history.size() - 1; showNext();
    }
    @Override protected void onResume() { super.onResume(); resumed = true; }
    @Override protected void onPause() { resumed = false; super.onPause(); }
    @Override public void onBackPressed() { finish(); }
    @Override protected void onDestroy() { Voice.stopSpeak(); if (tts != null) tts.shutdown(); if (player != null) player.release(); super.onDestroy(); }

    private int dp(float v) { return Ui.dp(this, v); }

    private void build() {
        root = new FrameLayout(this);
        root.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        GradientDrawable bg = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xFF0F2A5F, 0xFF1D4ED8, 0xFF0B1F48});
        root.setBackground(bg);
        LinearLayout col = new LinearLayout(this); col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(20), dp(40), dp(20), dp(22));
        root.addView(col, new FrameLayout.LayoutParams(-1, -1));

        // Kopf: Uhr + kleiner Einstellungsknopf
        LinearLayout top = new LinearLayout(this); top.setOrientation(LinearLayout.HORIZONTAL); top.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout clock = new LinearLayout(this); clock.setOrientation(LinearLayout.VERTICAL);
        TextClock time = new TextClock(this); time.setFormat24Hour("HH:mm"); time.setFormat12Hour("h:mm"); time.setTextColor(Color.WHITE); time.setTextSize(44);
        time.setTypeface(android.graphics.Typeface.create("sans-serif-light", android.graphics.Typeface.NORMAL));
        TextClock date = new TextClock(this); date.setFormat24Hour("EEEE، d MMMM"); date.setFormat12Hour("EEEE، d MMMM"); date.setTextColor(0xCCFFFFFF); date.setTextSize(15);
        clock.addView(time); clock.addView(date);
        top.addView(clock, Ui.lpW(1));
        TextView gear = new TextView(this);
        LinearLayout gearBtn = new LinearLayout(this); gearBtn.setGravity(Gravity.CENTER);
        Ui.ripple(gearBtn, Ui.round(this, 0x26FFFFFF, 22), 0x55FFFFFF);
        gearBtn.addView(Ui.icon(this, R.drawable.ic_settings, Color.WHITE, 20));
        gearBtn.setContentDescription("إعدادات البطاقة");
        gearBtn.setOnClickListener(v -> toggleSheet());
        top.addView(gearBtn, new LinearLayout.LayoutParams(dp(44), dp(44)));
        col.addView(top);

        ScrollView sv = new ScrollView(this); sv.setFillViewport(true);
        FrameLayout center = new FrameLayout(this);
        cardBox = new LinearLayout(this); cardBox.setOrientation(LinearLayout.VERTICAL);
        cardBox.setBackground(Ui.round(this, Color.WHITE, 24)); cardBox.setPadding(dp(20), dp(18), dp(20), dp(20)); cardBox.setElevation(dp(6));
        FrameLayout.LayoutParams cl = new FrameLayout.LayoutParams(-1, -2, Gravity.CENTER_VERTICAL); cl.topMargin = dp(18); cl.bottomMargin = dp(18);
        center.addView(cardBox, cl);
        sv.addView(center, new FrameLayout.LayoutParams(-1, -1));
        col.addView(sv, new LinearLayout.LayoutParams(-1, 0, 1));
        swipeHint = Ui.text(this, "اسحب لليمين للكلمة التالية · لليسار للكلمة السابقة", 12, 0xCCFFFFFF, false);
        swipeHint.setGravity(Gravity.CENTER); swipeHint.setPadding(0, 0, 0, dp(8)); swipeHint.setVisibility(View.GONE);
        col.addView(swipeHint);

        // Fuß: grün (nur ausblenden) + weiter
        LinearLayout row = new LinearLayout(this); row.setOrientation(LinearLayout.HORIZONTAL);
        LinearLayout green = Ui.button(this, R.drawable.ic_check, "إخفاء", Ui.GREEN, Color.WHITE, 18);
        green.setContentDescription("إخفاء البطاقة (شاشة القفل تبقى)");
        green.setOnClickListener(v -> finish());
        LinearLayout next = Ui.button(this, R.drawable.ic_arrow_left, "التالي", 0x33FFFFFF, Color.WHITE, 18);
        next.setOnClickListener(v -> showNext());
        LinearLayout.LayoutParams gl = Ui.lpW(1.4f); gl.setMarginEnd(dp(10));
        row.addView(green, gl); row.addView(next, Ui.lpW(1));
        col.addView(row);
        TextView hint = Ui.text(this, "الإخفاء يُظهر شاشة القفل العادية · رمزك يبقى كما هو", 12, 0x99FFFFFF, false);
        hint.setGravity(Gravity.CENTER); hint.setPadding(0, dp(10), 0, 0);
        col.addView(hint);
        setContentView(root);
    }

    /** Nächste Karte: erst im Verlauf vorwärts (nach „zurück“), sonst eine neue ziehen. */
    private void showNext() {
        if (pos < history.size() - 1) { pos++; card = history.get(pos); }
        else {
            card = Cards.next(this); history.add(card);
            if (history.size() > HISTORY_MAX) history.remove(0);
            pos = history.size() - 1;
        }
        render();
    }

    /** Vorherige Karte aus dem Verlauf; am Anfang Rundlauf zur neuesten. */
    private boolean showPrev() {
        if (history.size() < 2) return false;
        pos = pos <= 0 ? history.size() - 1 : pos - 1;
        card = history.get(pos);
        render();
        return true;
    }

    // ---------- Wischen: nach rechts = nächste, nach links = vorherige ----------
    private void initSwipe() {
        final float d = getResources().getDisplayMetrics().density;
        edge = 20 * d;            // Rand = Zone der System-Zurück-Geste (API 29+): dort startende Berührungen ignorieren
        touchSlop = android.view.ViewConfiguration.get(this).getScaledTouchSlop();
        minDrag = 32 * d;         // kurzes, ruhiges Ziehen reicht
        minFlick = 20 * d;        // schnelles Antippen-Wischen
        minFlickVel = 150 * d;    // px/s
    }

    /**
     * Wischen abfangen, BEVOR Kindelemente (Karte, ScrollView, Tasten) die Berührung verbrauchen:
     * sobald eine Bewegung klar waagerecht ist, bekommen die Kinder ACTION_CANCEL (kein versehentlicher Tipp/Klick),
     * und beim Loslassen wird ausgewertet – egal wo auf dem Bildschirm begonnen wurde.
     */
    @Override public boolean dispatchTouchEvent(MotionEvent ev) {
        if (edge <= 0) { return super.dispatchTouchEvent(ev); }
        final int act = ev.getActionMasked();
        if (act == MotionEvent.ACTION_DOWN) {
            downX = ev.getRawX(); downY = ev.getRawY(); downT = ev.getEventTime();
            intercepting = false; tracking = sheet == null && !sliding;
            int w = root != null ? root.getWidth() : getResources().getDisplayMetrics().widthPixels;
            if (downX < edge || downX > w - edge) tracking = false;
            return super.dispatchTouchEvent(ev);
        }
        if (!tracking) return super.dispatchTouchEvent(ev);
        if (act == MotionEvent.ACTION_MOVE && !intercepting) {
            float dx = ev.getRawX() - downX, dy = ev.getRawY() - downY;
            if (Math.abs(dx) > touchSlop && Math.abs(dx) > Math.abs(dy) * 1.15f) {
                intercepting = true;
                MotionEvent c = MotionEvent.obtain(ev); c.setAction(MotionEvent.ACTION_CANCEL);
                super.dispatchTouchEvent(c); c.recycle();
            } else if (Math.abs(dy) > touchSlop * 2 && Math.abs(dy) > Math.abs(dx)) {
                tracking = false;
            }
            return super.dispatchTouchEvent(ev); // noch kein waagerechter Wisch: Kinder normal weiter bedienen
        }
        if (intercepting && (act == MotionEvent.ACTION_UP || act == MotionEvent.ACTION_CANCEL)) {
            float dx = ev.getRawX() - downX, dy = ev.getRawY() - downY;
            long dt = Math.max(1, ev.getEventTime() - downT);
            float vx = Math.abs(dx) * 1000f / dt;
            tracking = false; intercepting = false;
            if (act == MotionEvent.ACTION_UP && sheet == null && !sliding && Math.abs(dx) > Math.abs(dy) * 1.2f) {
                boolean drag = Math.abs(dx) >= minDrag;
                boolean flick = Math.abs(dx) >= minFlick && vx >= minFlickVel;
                if (drag || flick) slide(dx > 0);
            }
            return true;
        }
        if (intercepting) return true;
        if (act == MotionEvent.ACTION_UP || act == MotionEvent.ACTION_CANCEL) tracking = false;
        return super.dispatchTouchEvent(ev);
    }

    /** Tipp nur in den ersten HINT_TIMES Malen – erst wenn die Karte wirklich sichtbar ist (die Activity entsteht schon bei Bildschirm-aus). */
    @Override public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (!hasFocus || hintDone || swipeHint == null) return;
        hintDone = true;
        int shown = Prefs.p(this).getInt("swipe_hint", 0);
        if (shown >= HINT_TIMES) return;
        Prefs.put(this, "swipe_hint", shown + 1);
        swipeHint.setVisibility(View.VISIBLE);
        swipeHint.postDelayed(() -> swipeHint.setVisibility(View.GONE), 7000);
    }


    /** next = Wisch nach rechts: die Karte gleitet nach rechts hinaus, die neue kommt von links (bei „vorherige“ umgekehrt). */
    private void slide(boolean next) {
        if (next || history.size() >= 2) {
            sliding = true; swipeHint.setVisibility(View.GONE);
            final int gen = ++slideGen;
            cardBox.postDelayed(() -> { if (sliding && gen == slideGen) { cardBox.animate().cancel(); cardBox.setTranslationX(0); cardBox.setAlpha(1f); sliding = false; } }, 600);
            Prefs.put(this, "swipe_hint", HINT_TIMES);
            final float w = Math.max(root.getWidth(), 1) * 0.35f, dir = next ? 1 : -1;
            cardBox.animate().translationX(dir * w).alpha(0f).setDuration(75).withEndAction(() -> {
                if (next) showNext(); else showPrev();
                cardBox.setTranslationX(-dir * w); cardBox.setAlpha(0f);
                cardBox.animate().translationX(0).alpha(1f).setDuration(95).withEndAction(() -> sliding = false).start();
            }).start();
        } else { // noch nichts davor: kleines Federn statt Leere
            sliding = true;
            cardBox.animate().translationX(-dp(24)).setDuration(80).withEndAction(() -> cardBox.animate().translationX(0).setDuration(120).withEndAction(() -> sliding = false).start()).start();
        }
    }

    private void render() {
        Voice.stopSpeak();
        cardBox.removeAllViews();
        // Quelle
        LinearLayout head = new LinearLayout(this); head.setOrientation(LinearLayout.HORIZONTAL); head.setGravity(Gravity.CENTER_VERTICAL);
        TextView chip = Ui.text(this, (card.question ? "سؤال · " : "") + Cards.label(card), 12, Ui.BLUE, true);
        chip.setBackground(Ui.round(this, 0xFFEFF6FF, 20)); chip.setPadding(dp(10), dp(4), dp(10), dp(4)); chip.setSingleLine(true); chip.setEllipsize(android.text.TextUtils.TruncateAt.END);
        head.addView(chip, new LinearLayout.LayoutParams(0, -2, 1) {{ setMarginEnd(dp(8)); }});
        if (!card.question && !"rev".equals(card.kind) && card.audio != null && card.audio.contains("/")) {
            final ImageView star = new ImageView(this); star.setPadding(dp(9), dp(9), dp(9), dp(9));
            final boolean[] on = {UserLists.isFav(this, card.audio)};
            star.setImageResource(on[0] ? R.drawable.ic_star_fill : R.drawable.ic_star);
            Ui.ripple(star, Ui.round(this, 0xFFFFFBEB, 20), 0x33D97706);
            star.setContentDescription(on[0] ? "أزل من الجمل المفضلة" : "أضف إلى الجمل المفضلة");
            star.setOnClickListener(v -> {
                on[0] = UserLists.toggleFav(this, card.audio, card.de, card.ar, card.title == null ? "" : card.title);
                star.setImageResource(on[0] ? R.drawable.ic_star_fill : R.drawable.ic_star);
                star.setContentDescription(on[0] ? "أزل من الجمل المفضلة" : "أضف إلى الجمل المفضلة");
                Toast.makeText(this, on[0] ? "★ أُضيفت إلى الجمل المفضلة" : "أُزيلت من المفضلة", Toast.LENGTH_SHORT).show();
            });
            LinearLayout.LayoutParams stl = new LinearLayout.LayoutParams(dp(40), dp(40)); stl.setMarginEnd(dp(6));
            head.addView(star, stl);
        }
        if (!card.question && card.audio != null && !card.audio.isEmpty()) {
            LinearLayout spk = new LinearLayout(this); spk.setGravity(Gravity.CENTER);
            Ui.ripple(spk, Ui.round(this, 0xFFEFF6FF, 20), 0x332563EB);
            spk.addView(Ui.icon(this, R.drawable.ic_volume_2, Ui.BLUE, 20)); spk.setContentDescription("استمع");
            spk.setOnClickListener(v -> speak());
            head.addView(spk, new LinearLayout.LayoutParams(dp(40), dp(40)));
        }
        cardBox.addView(head);
        if (card.hint != null) {
            TextView h = Ui.text(this, card.hint, 13, 0xFF92400E, false); h.setBackground(Ui.round(this, 0xFFFFFBEB, 12));
            h.setPadding(dp(10), dp(8), dp(10), dp(8)); LinearLayout.LayoutParams hl = new LinearLayout.LayoutParams(-1, -2); hl.topMargin = dp(10);
            cardBox.addView(h, hl);
        }

        TextView de = Ui.de(this, card.de, card.de.length() > 90 ? 21 : 25, Ui.INK);
        de.setPadding(0, dp(14), 0, dp(4));
        cardBox.addView(de);

        if ("rev".equals(card.kind)) {
            if (card.sentence != null && !card.sentence.isEmpty() && !card.sentence.equals(card.de)) {
                TextView sv = Ui.de(this, "", 17, 0xFF334155); sv.setTypeface(null); sv.setText(highlight(card.sentence, card.de)); sv.setPadding(0, dp(4), 0, 0);
                cardBox.addView(sv);
            }
            String ar = (card.ar == null || card.ar.isEmpty() ? "" : card.ar) + (card.sentenceAr == null || card.sentenceAr.isEmpty() ? "" : (card.ar == null || card.ar.isEmpty() ? "" : "\n\n") + "الجملة: " + card.sentenceAr);
            cardBox.addView(arabicReveal(ar, (card.ar == null ? "" : card.ar) + (card.sentenceAr == null || card.sentenceAr.isEmpty() ? "" : ". " + card.sentenceAr)));
            LinearLayout acts = new LinearLayout(this); acts.setPadding(0, dp(12), 0, 0);
            LinearLayout ok = Ui.button(this, R.drawable.ic_check, "حفظتها", 0xFFDCFCE7, 0xFF166534, 14);
            ok.setOnClickListener(v -> { UserLists.reviewAction(this, card.key, "ok"); Toast.makeText(this, "رائع! نُقلت إلى «حفظتها» ✓", Toast.LENGTH_SHORT).show(); showNext(); });
            LinearLayout del = Ui.button(this, R.drawable.ic_trash_2, "حذف", 0xFFF1F5F9, Ui.MUTED, 14);
            del.setOnClickListener(v -> { UserLists.reviewAction(this, card.key, "del"); showNext(); });
            LinearLayout.LayoutParams ol = Ui.lpW(1.3f); ol.setMarginEnd(dp(8));
            acts.addView(ok, ol); acts.addView(del, Ui.lpW(1));
            cardBox.addView(acts);
        } else if (!card.question) {
            cardBox.addView(arabicReveal(card.ar, card.ar));
        } else {
            if (card.ar != null && !card.ar.isEmpty()) cardBox.addView(arabicReveal(card.ar, card.ar));
            if (card.options != null) {
                for (int i = 0; i < card.options.length; i++) {
                    final int idx = i;
                    TextView o = Ui.de(this, card.options[i], 17, Ui.INK); o.setTypeface(null);
                    o.setPadding(dp(14), dp(11), dp(14), dp(11));
                    Ui.ripple(o, Ui.stroke(this, 0xFFF8FAFC, Ui.LINE, 14), 0x222563EB);
                    LinearLayout.LayoutParams ol = new LinearLayout.LayoutParams(-1, -2); ol.topMargin = dp(8);
                    o.setTag(i); o.setOnClickListener(v -> answer(idx));
                    cardBox.addView(o, ol);
                }
            } else {
                LinearLayout show = Ui.button(this, R.drawable.ic_eye, "أظهر الجواب", Ui.BLUE, Color.WHITE, 14);
                LinearLayout.LayoutParams sl = new LinearLayout.LayoutParams(-1, -2); sl.topMargin = dp(12);
                show.setOnClickListener(v -> {
                    cardBox.removeView(show);
                    TextView a = Ui.de(this, card.sample, 18, Ui.GREEN); a.setPadding(0, dp(10), 0, 0); cardBox.addView(a);
                    explain();
                });
                cardBox.addView(show, sl);
            }
        }
        if (sheet != null) sheet.bringToFront();
    }

    /** Markiert die gespeicherte Wortgruppe im Satz (Satzzeichen dazwischen erlaubt, Artikel optional). */
    private CharSequence highlight(String sent, String part) {
        android.text.SpannableString sp = new android.text.SpannableString(sent);
        String[] ws = part.trim().split("\\s+");
        for (int start = 0; start < Math.min(2, ws.length); start++) {
            StringBuilder re = new StringBuilder();
            for (int i = start; i < ws.length; i++) { if (re.length() > 0) re.append("[^\\p{L}\\p{N}]+"); re.append(java.util.regex.Pattern.quote(ws[i])); }
            java.util.regex.Matcher m = java.util.regex.Pattern.compile(re.toString(), java.util.regex.Pattern.CASE_INSENSITIVE | java.util.regex.Pattern.UNICODE_CASE).matcher(sent);
            if (m.find()) {
                sp.setSpan(new android.text.style.BackgroundColorSpan(0xFFFDE68A), m.start(), m.end(), 0);
                sp.setSpan(new android.text.style.StyleSpan(android.graphics.Typeface.BOLD), m.start(), m.end(), 0);
                break;
            }
        }
        return sp;
    }

    /** Arabische Übersetzung (erst nach Tipp sichtbar) + kleiner Lautsprecher daneben, der NUR Arabisch (Locale "ar") vorliest. */
    private View arabicReveal(final String ar, final String speakText) {
        final TextView t = Ui.text(this, ar, 18, 0xFF334155, false);
        t.setTextDirection(View.TEXT_DIRECTION_RTL); t.setLineSpacing(0, 1.2f);
        t.setPadding(dp(14), dp(12), dp(14), dp(12));
        final boolean shown = Prefs.revealAr(this);
        final LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL); row.setGravity(Gravity.CENTER_VERTICAL);
        row.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        LinearLayout.LayoutParams l = new LinearLayout.LayoutParams(-1, -2); l.topMargin = dp(10); row.setLayoutParams(l);
        // Arabisch-Lautsprecher (türkis, bewusst anders als der blaue deutsche Lautsprecher)
        final ImageView ico = Ui.icon(this, R.drawable.ic_volume_2, 0xFF0F766E, 20);
        final LinearLayout spkAr = new LinearLayout(this); spkAr.setGravity(Gravity.CENTER);
        Ui.ripple(spkAr, Ui.round(this, 0xFFCCFBF1, 20), 0x330F766E);
        spkAr.addView(ico); spkAr.setContentDescription("اقرأ الترجمة بالعربية");
        final boolean[] on = {false};
        final Runnable idle = () -> { on[0] = false; Ui.ripple(spkAr, Ui.round(this, 0xFFCCFBF1, 20), 0x330F766E); };
        spkAr.setOnClickListener(v -> {
            if (on[0]) { Voice.stopSpeak(); idle.run(); return; }
            // nie zwei Stimmen gleichzeitig: deutsches Audio/TTS zuerst stoppen
            try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
            try { if (player != null && player.isPlaying()) player.stop(); } catch (Exception ignored) {}
            on[0] = true; Ui.ripple(spkAr, Ui.round(this, 0xFF99F6E4, 20), 0x330F766E);
            Voice.speakAr(this, speakText, () -> runOnUiThread(idle));
        });
        LinearLayout.LayoutParams sl = new LinearLayout.LayoutParams(dp(40), dp(40)); sl.setMarginStart(dp(8));
        LinearLayout.LayoutParams tl = new LinearLayout.LayoutParams(0, -2, 1f);
        if (shown) {
            t.setBackground(Ui.round(this, 0xFFF1F5F9, 14));
            row.addView(t, tl); row.addView(spkAr, sl);
            return row;
        }
        spkAr.setVisibility(View.GONE);
        t.setText("اضغط لإظهار المعنى بالعربية");
        t.setTextColor(Ui.MUTED); t.setTextSize(15); t.setGravity(Gravity.CENTER);
        Ui.ripple(t, Ui.stroke(this, 0xFFF8FAFC, Ui.LINE, 14), 0x222563EB);
        t.setOnClickListener(v -> { t.setText(ar); t.setTextColor(0xFF334155); t.setTextSize(18); t.setGravity(Gravity.START); t.setBackground(Ui.round(this, 0xFFF1F5F9, 14)); t.setOnClickListener(null); t.setClickable(false); spkAr.setVisibility(View.VISIBLE); });
        row.addView(t, tl); row.addView(spkAr, sl);
        return row;
    }

    private void answer(int idx) {
        for (int i = 0; i < cardBox.getChildCount(); i++) {
            View v = cardBox.getChildAt(i); Object tag = v.getTag();
            if (!(tag instanceof Integer)) continue;
            int k = (Integer) tag; v.setOnClickListener(null); v.setClickable(false);
            if (k == card.answer) { v.setBackground(Ui.stroke(this, 0xFFDCFCE7, Ui.GREEN, 14)); ((TextView) v).setTextColor(0xFF166534); }
            else if (k == idx) { v.setBackground(Ui.stroke(this, 0xFFFEE2E2, Ui.RED, 14)); ((TextView) v).setTextColor(0xFF991B1B); }
        }
        explain();
    }

    private void explain() {
        if (card.explain == null || card.explain.isEmpty()) return;
        TextView e = Ui.text(this, card.explain, 14, Ui.MUTED, false); e.setPadding(0, dp(10), 0, 0); e.setLineSpacing(0, 1.15f);
        cardBox.addView(e);
    }

    // ---------- Ton: gespeicherte/entfernte Aufnahme, sonst Android-TTS (Deutsch) ----------
    private void speak() {
        Voice.stopSpeak();
        final boolean rev = "rev".equals(card.kind);
        final String rel = rev ? (card.wordAudio != null && !card.wordAudio.isEmpty() ? "assets/audio/w/" + card.wordAudio + ".mp3" : null) : "assets/audio/" + card.audio + ".mp3";
        final String text = rev ? card.de.replaceFirst("^(der|die|das) ", "") : card.de;
        if (rel == null) { tts(text); return; }
        new Thread(() -> {
            File f = AudioCache.get(this, rel);
            runOnUiThread(() -> {
                if (f != null) {
                    try { if (player != null) player.release(); player = new MediaPlayer(); player.setDataSource(f.getPath()); player.prepare(); player.start(); return; }
                    catch (Exception ignored) {}
                }
                tts(text);
            });
        }).start();
    }
    private void tts(String text) {
        if (tts == null) {
            tts = new TextToSpeech(this, s -> { ttsReady = s == TextToSpeech.SUCCESS; if (ttsReady) { tts.setLanguage(Locale.GERMAN); tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "c"); } });
        } else if (ttsReady) tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "c");
    }

    // ---------- kleines Einstellungsblatt (auf der Sperre) ----------
    private void toggleSheet() { if (sheet != null) hideSheet(); else showSheet(); }
    private void hideSheet() { if (sheet != null) { root.removeView(sheet); sheet = null; } }

    private void showSheet() {
        FrameLayout scrim = new FrameLayout(this); scrim.setBackgroundColor(0x88000000); scrim.setOnClickListener(v -> hideSheet());
        ScrollView sv = new ScrollView(this);
        LinearLayout p = new LinearLayout(this); p.setOrientation(LinearLayout.VERTICAL); p.setPadding(dp(18), dp(16), dp(18), dp(18));
        p.setBackground(Ui.round(this, Color.WHITE, 22)); p.setClickable(true);
        sv.addView(p);
        FrameLayout.LayoutParams sl = new FrameLayout.LayoutParams(-1, -2, Gravity.BOTTOM); sl.leftMargin = sl.rightMargin = dp(10); sl.bottomMargin = dp(12); sl.topMargin = dp(90);
        scrim.addView(sv, sl);

        LinearLayout h = new LinearLayout(this); h.setGravity(Gravity.CENTER_VERTICAL);
        h.addView(Ui.text(this, "ماذا تعرض البطاقة؟", 18, Ui.INK, true), Ui.lpW(1));
        LinearLayout x = new LinearLayout(this); x.setGravity(Gravity.CENTER); Ui.ripple(x, Ui.round(this, 0xFFF1F5F9, 18), 0x22000000);
        x.addView(Ui.icon(this, R.drawable.ic_x, Ui.INK, 18)); x.setContentDescription("إغلاق"); x.setOnClickListener(v -> { hideSheet(); showNext(); });
        h.addView(x, new LinearLayout.LayoutParams(dp(36), dp(36)));
        p.addView(h);

        p.addView(label("النوع"));
        p.addView(Picker.modeRow(this, () -> {}));
        p.addView(label("القوائم"));
        p.addView(Picker.sourceChips(this, false, () -> {}));
        p.addView(label("المواضيع (بلا اختيار = الكل)"));
        p.addView(Picker.topicChips(this, () -> {}));

        LinearLayout row = new LinearLayout(this); row.setPadding(0, dp(14), 0, 0);
        LinearLayout done = Ui.button(this, R.drawable.ic_check, "تم", Ui.BLUE, Color.WHITE, 14);
        done.setOnClickListener(v -> { hideSheet(); showNext(); });
        LinearLayout more = Ui.button(this, R.drawable.ic_lock_keyhole, "إعدادات أكثر", 0xFFF1F5F9, Ui.INK, 14);
        more.setOnClickListener(v -> openFullSettings());
        LinearLayout.LayoutParams dl = Ui.lpW(1); dl.setMarginEnd(dp(8));
        row.addView(done, dl); row.addView(more, Ui.lpW(1.3f));
        p.addView(row);
        sheet = scrim;
        root.addView(scrim, new FrameLayout.LayoutParams(-1, -1));
    }

    private TextView label(String s) { TextView t = Ui.text(this, s, 13, Ui.MUTED, true); t.setPadding(0, dp(14), 0, dp(6)); return t; }

    /** Volle Einstellungen nur nach normalem Entsperren (requestDismissKeyguard fragt PIN/Muster/Biometrie ab). */
    private void openFullSettings() {
        KeyguardManager km = getSystemService(KeyguardManager.class);
        Runnable go = () -> { startActivity(new Intent(this, SettingsActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); finish(); };
        if (km.isKeyguardLocked()) {
            km.requestDismissKeyguard(this, new KeyguardManager.KeyguardDismissCallback() {
                @Override public void onDismissSucceeded() { go.run(); }
            });
        } else go.run();
    }
}
