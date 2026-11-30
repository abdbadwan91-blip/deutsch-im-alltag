package com.abdbadwan.deutsch;

import android.content.Context;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Kleine Helfer für programmatische Oberflächen (ohne AndroidX). */
public final class Ui {
    public static final int BLUE = 0xFF2563EB, NAVY = 0xFF0F2A5F, GREEN = 0xFF16A34A, RED = 0xFFDC2626, INK = 0xFF0F172A, MUTED = 0xFF64748B, LINE = 0xFFE2E8F0;
    private Ui() {}
    public static int dp(Context c, float v) { return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, c.getResources().getDisplayMetrics())); }
    public static GradientDrawable round(Context c, int color, float r) { GradientDrawable g = new GradientDrawable(); g.setColor(color); g.setCornerRadius(dp(c, r)); return g; }
    public static GradientDrawable stroke(Context c, int color, int strokeColor, float r) { GradientDrawable g = round(c, color, r); g.setStroke(dp(c, 1), strokeColor); return g; }
    public static void ripple(View v, GradientDrawable bg, int rippleColor) { v.setBackground(new RippleDrawable(ColorStateList.valueOf(rippleColor), bg, null)); v.setClickable(true); v.setFocusable(true); }
    public static TextView text(Context c, String s, float sp, int color, boolean bold) {
        TextView t = new TextView(c); t.setText(s); t.setTextSize(TypedValue.COMPLEX_UNIT_SP, sp); t.setTextColor(color);
        if (bold) t.setTypeface(Typeface.create("sans-serif", Typeface.BOLD)); return t;
    }
    public static TextView de(Context c, String s, float sp, int color) {
        TextView t = text(c, s, sp, color, true); t.setTextDirection(View.TEXT_DIRECTION_LTR); t.setTextAlignment(View.TEXT_ALIGNMENT_VIEW_START);
        t.setLayoutDirection(View.LAYOUT_DIRECTION_LTR); t.setLineSpacing(0, 1.15f); return t;
    }
    public static ImageView icon(Context c, int res, int tint, float size) {
        ImageView i = new ImageView(c); i.setImageResource(res); i.setColorFilter(tint); i.setLayoutParams(new LinearLayout.LayoutParams(dp(c, size), dp(c, size))); return i;
    }
    /** Knopf mit Icon + Text */
    public static LinearLayout button(Context c, int iconRes, String label, int bg, int fg, float radius) {
        LinearLayout b = new LinearLayout(c); b.setOrientation(LinearLayout.HORIZONTAL); b.setGravity(Gravity.CENTER);
        int p = dp(c, 14); b.setPadding(p, dp(c, 12), p, dp(c, 12));
        ripple(b, round(c, bg, radius), 0x33FFFFFF);
        if (iconRes != 0) { ImageView i = icon(c, iconRes, fg, 22); b.addView(i); }
        if (label != null) { TextView t = text(c, label, 16, fg, true); t.setPadding(dp(c, iconRes != 0 ? 8 : 0), 0, 0, 0); b.addView(t); }
        b.setContentDescription(label); return b;
    }
    public static LinearLayout.LayoutParams lp(int w, int h) { return new LinearLayout.LayoutParams(w, h); }
    public static LinearLayout.LayoutParams lpW(float weight) { return new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, weight); }
    public static int alpha(int color, float a) { return Color.argb(Math.round(a * 255), Color.red(color), Color.green(color), Color.blue(color)); }
}
