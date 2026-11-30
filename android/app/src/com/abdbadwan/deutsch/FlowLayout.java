package com.abdbadwan.deutsch;

import android.content.Context;
import android.view.View;
import android.view.ViewGroup;

/** Einfache umbrechende Reihe für Chips (RTL-fähig). */
public class FlowLayout extends ViewGroup {
    private final int gap;
    public FlowLayout(Context c) { super(c); gap = Ui.dp(c, 8); }
    @Override protected void onMeasure(int ws, int hs) {
        int max = MeasureSpec.getSize(ws), x = 0, y = 0, rowH = 0;
        for (int i = 0; i < getChildCount(); i++) {
            View v = getChildAt(i); measureChild(v, MeasureSpec.makeMeasureSpec(max, MeasureSpec.AT_MOST), MeasureSpec.makeMeasureSpec(0, MeasureSpec.UNSPECIFIED));
            int w = v.getMeasuredWidth(), h = v.getMeasuredHeight();
            if (x > 0 && x + w > max) { x = 0; y += rowH + gap; rowH = 0; }
            x += w + gap; rowH = Math.max(rowH, h);
        }
        setMeasuredDimension(max, y + rowH);
    }
    @Override protected void onLayout(boolean changed, int l, int t, int r, int b) {
        int max = r - l, x = 0, y = 0, rowH = 0; boolean rtl = getLayoutDirection() == LAYOUT_DIRECTION_RTL;
        for (int i = 0; i < getChildCount(); i++) {
            View v = getChildAt(i); int w = v.getMeasuredWidth(), h = v.getMeasuredHeight();
            if (x > 0 && x + w > max) { x = 0; y += rowH + gap; rowH = 0; }
            int left = rtl ? max - x - w : x;
            v.layout(left, y, left + w, y + h);
            x += w + gap; rowH = Math.max(rowH, h);
        }
    }
}
