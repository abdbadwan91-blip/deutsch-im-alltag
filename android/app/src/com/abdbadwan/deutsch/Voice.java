package com.abdbadwan.deutsch;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.MediaPlayer;
import android.media.MediaRecorder;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.widget.Toast;
import java.util.Locale;
import android.speech.SpeechRecognizer;
import java.io.File;
import java.util.ArrayList;
import org.json.JSONObject;

/** Spracherkennung (de-DE) und lokale Kurzaufnahmen. Nichts wird hochgeladen. */
public final class Voice {
    public static final int REQ_MIC = 71;
    public interface Sink {
        void emit(String kind, String jsonOrNull);
    }

    private static SpeechRecognizer rec;
    private static MediaRecorder recorder;
    private static MediaPlayer player;
    private static File recFile;
    private static boolean listening, recording;
    private static final Handler main = new Handler(Looper.getMainLooper());

    private Voice() {}

    public static String micState(Context c) {
        if (c.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) return "granted";
        if (c instanceof Activity && Build.VERSION.SDK_INT >= 23
                && ((Activity) c).shouldShowRequestPermissionRationale(Manifest.permission.RECORD_AUDIO)) return "denied";
        return "unknown";
    }
    public static void requestMic(Activity a) {
        a.requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
    }
    public static boolean canListen(Context c) {
        try { return SpeechRecognizer.isRecognitionAvailable(c); }
        catch (Exception e) { return false; }
    }

    public static void startListen(Activity a, Sink sink) {
        main.post(() -> {
            stopListen();
            if (!canListen(a)) { sink.emit("error", quote("unavailable")); return; }
            if (a.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                sink.emit("needPerm", "{}"); return;
            }
            try {
                rec = SpeechRecognizer.createSpeechRecognizer(a);
                rec.setRecognitionListener(new RecognitionListener() {
                    public void onReadyForSpeech(Bundle b) { sink.emit("ready", "{}"); }
                    public void onBeginningOfSpeech() { sink.emit("begin", "{}"); }
                    public void onRmsChanged(float v) {}
                    public void onBufferReceived(byte[] b) {}
                    public void onEndOfSpeech() { sink.emit("end", "{}"); }
                    public void onError(int e) {
                        listening = false;
                        sink.emit("error", quote(errName(e)));
                    }
                    public void onResults(Bundle b) { listening = false; sink.emit("result", pack(b, false)); }
                    public void onPartialResults(Bundle b) { sink.emit("partial", pack(b, true)); }
                    public void onEvent(int i, Bundle b) {}
                });
                Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "de-DE");
                i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "de-DE");
                i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
                i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
                i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, a.getPackageName());
                listening = true;
                rec.startListening(i);
            } catch (Exception e) {
                listening = false;
                sink.emit("error", quote(e.getMessage() == null ? "start" : e.getMessage()));
            }
        });
    }
    public static void stopListen() {
        listening = false;
        SpeechRecognizer r = rec; rec = null;
        if (r != null) {
            try { r.stopListening(); } catch (Exception ignored) {}
            try { r.cancel(); } catch (Exception ignored) {}
            try { r.destroy(); } catch (Exception ignored) {}
        }
    }

    public static void startRec(Activity a, Sink sink) {
        main.post(() -> {
            stopRec(false);
            cleanOld(a);
            if (a.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                sink.emit("needPerm", "{}"); return;
            }
            try {
                File dir = new File(a.getCacheDir(), "rec");
                if (!dir.isDirectory()) dir.mkdirs();
                recFile = new File(dir, "clip-" + System.currentTimeMillis() + ".m4a");
                MediaRecorder m = (Build.VERSION.SDK_INT >= 31) ? new MediaRecorder(a) : new MediaRecorder();
                m.setAudioSource(MediaRecorder.AudioSource.MIC);
                m.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
                m.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
                m.setAudioSamplingRate(22050);
                m.setAudioEncodingBitRate(48000);
                m.setOutputFile(recFile.getAbsolutePath());
                m.prepare();
                m.start();
                recorder = m;
                recording = true;
                sink.emit("recStart", "{}");
            } catch (Exception e) {
                recording = false;
                sink.emit("error", quote(e.getMessage() == null ? "rec" : e.getMessage()));
            }
        });
    }
    public static void stopRec(boolean notify, Sink sink) {
        main.post(() -> {
            boolean had = recording;
            stopRec(false);
            if (!notify) return;
            if (!had || recFile == null || !recFile.isFile()) { sink.emit("error", quote("empty")); return; }
            sink.emit("recStop", "{\"ms\":0,\"bytes\":" + recFile.length() + "}");
        });
    }
    private static void stopRec(boolean unused) {
        recording = false;
        MediaRecorder m = recorder; recorder = null;
        if (m != null) {
            try { m.stop(); } catch (Exception ignored) {}
            try { m.reset(); } catch (Exception ignored) {}
            try { m.release(); } catch (Exception ignored) {}
        }
    }
    public static void playRec(Sink sink) {
        main.post(() -> {
            stopPlay();
            if (recFile == null || !recFile.isFile()) { sink.emit("error", quote("empty")); return; }
            try {
                MediaPlayer p = new MediaPlayer();
                p.setDataSource(recFile.getAbsolutePath());
                p.setOnCompletionListener(mp -> { stopPlay(); sink.emit("playEnd", "{}"); });
                p.setOnErrorListener((mp, a, b) -> { stopPlay(); sink.emit("error", quote("play")); return true; });
                p.prepare();
                p.start();
                player = p;
                sink.emit("playStart", "{}");
            } catch (Exception e) {
                sink.emit("error", quote("play"));
            }
        });
    }
    public static void stopPlay() {
        MediaPlayer p = player; player = null;
        if (p != null) {
            try { p.stop(); } catch (Exception ignored) {}
            try { p.release(); } catch (Exception ignored) {}
        }
    }
    public static void release() {
        stopListen();
        stopRec(false);
        stopPlay();
        stopSpeak();
    }

    // ---------- Arabisch vorlesen (nur Arabisch, NIE mit einer englischen/anderen Stimme) ----------
    public static final String AR_MISSING = "صوت اللغة العربية غير مثبّت على الجهاز — فعّله من إعدادات تحويل النص إلى كلام";
    private static TextToSpeech arTts;
    private static boolean arReady, arInitializing;
    private static String arPending;
    private static Runnable arDone;
    private static Context arCtx;

    /** Liest den arabischen Text vor. Beendet vorher laufende Aufnahme-Wiedergabe und andere TTS-Ausgabe. onDone (optional) läuft am Ende/bei Abbruch/Fehler im Hauptthread. */
    public static void speakAr(final Context c, final String text, final Runnable onDone) {
        if (text == null || text.trim().isEmpty()) { if (onDone != null) main.post(onDone); return; }
        final Context app = c.getApplicationContext();
        final String t = text.length() > 3500 ? text.substring(0, 3500) : text;
        main.post(new Runnable() {
            @Override public void run() {
                stopPlay();
                finishAr();                       // vorherigen Callback beenden
                arDone = onDone; arCtx = app;
                if (arTts != null && arReady) { doSpeakAr(t); return; }
                arPending = t;
                if (arInitializing) return;
                arInitializing = true;
                try {
                    arTts = new TextToSpeech(app, new TextToSpeech.OnInitListener() {
                        @Override public void onInit(final int status) {
                            main.post(new Runnable() {
                                @Override public void run() {
                                    arInitializing = false;
                                    if (status != TextToSpeech.SUCCESS || arTts == null) { destroyAr(); toastAr(); finishAr(); return; }
                                    arReady = true;
                                    arTts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                                        @Override public void onStart(String id) {}
                                        @Override public void onDone(String id) { main.post(new Runnable() { public void run() { finishAr(); } }); }
                                        @Override public void onError(String id) { main.post(new Runnable() { public void run() { finishAr(); } }); }
                                        @Override public void onStop(String id, boolean interrupted) { main.post(new Runnable() { public void run() { finishAr(); } }); }
                                    });
                                    String p = arPending; arPending = null;
                                    if (p != null) doSpeakAr(p);
                                }
                            });
                        }
                    });
                } catch (Exception e) { arInitializing = false; destroyAr(); toastAr(); finishAr(); }
            }
        });
    }
    public static void speakAr(Context c, String text) { speakAr(c, text, null); }

    private static void doSpeakAr(String t) {
        try {
            Locale ar = new Locale("ar");
            int a = arTts.isLanguageAvailable(ar);
            if (a < TextToSpeech.LANG_AVAILABLE) { toastAr(); finishAr(); return; }
            int r = arTts.setLanguage(ar);
            if (r < TextToSpeech.LANG_AVAILABLE) { toastAr(); finishAr(); return; }
            // Sicherheitsnetz: die tatsächlich gewählte Stimme muss Arabisch sein, sonst nie sprechen
            try {
                android.speech.tts.Voice v = arTts.getVoice();
                if (v != null && v.getLocale() != null && !"ar".equalsIgnoreCase(v.getLocale().getLanguage())) { toastAr(); finishAr(); return; }
            } catch (Exception ignored) {}
            if (arTts.speak(t, TextToSpeech.QUEUE_FLUSH, null, "ar") != TextToSpeech.SUCCESS) { toastAr(); finishAr(); }
        } catch (Exception e) { toastAr(); finishAr(); }
    }
    private static void toastAr() {
        try { if (arCtx != null) Toast.makeText(arCtx, AR_MISSING, Toast.LENGTH_LONG).show(); } catch (Exception ignored) {}
    }
    private static void finishAr() {
        Runnable d = arDone; arDone = null;
        if (d != null) { try { d.run(); } catch (Exception ignored) {} }
    }
    private static void destroyAr() {
        try { if (arTts != null) arTts.shutdown(); } catch (Exception ignored) {}
        arTts = null; arReady = false; arInitializing = false; arPending = null;
    }
    public static boolean isSpeakingAr() {
        try { return arTts != null && arReady && arTts.isSpeaking(); } catch (Exception e) { return false; }
    }
    /** Stoppt die arabische Ausgabe (die Engine bleibt für den nächsten Tipp bereit). */
    public static void stopSpeak() {
        main.post(new Runnable() {
            @Override public void run() {
                arPending = null;
                try { if (arTts != null && arReady) arTts.stop(); } catch (Exception ignored) {}
                finishAr();
            }
        });
    }
    /** Beim Beenden der App: Engine freigeben. */
    public static void shutdownSpeak() {
        main.post(new Runnable() { @Override public void run() { arDone = null; destroyAr(); } });
    }
    private static void cleanOld(Context c) {
        File dir = new File(c.getCacheDir(), "rec");
        File[] all = dir.listFiles();
        if (all == null) return;
        long now = System.currentTimeMillis();
        // älteste zuerst, max. 15 behalten, älter als 48 h löschen
        java.util.Arrays.sort(all, (a, b) -> Long.compare(a.lastModified(), b.lastModified()));
        int keep = 0;
        for (int i = all.length - 1; i >= 0; i--) {
            keep++;
            if (keep > 15 || now - all[i].lastModified() > 48L * 3600_000L) {
                //noinspection ResultOfMethodCallIgnored
                all[i].delete();
            }
        }
    }
    private static String pack(Bundle b, boolean partial) {
        ArrayList<String> al = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        String t = (al == null || al.isEmpty()) ? "" : al.get(0);
        try {
            JSONObject o = new JSONObject();
            o.put("text", t);
            o.put("partial", partial);
            return o.toString();
        } catch (Exception e) { return "{\"text\":\"\",\"partial\":" + partial + "}"; }
    }
    private static String quote(String s) {
        try { return JSONObject.quote(s == null ? "" : s); } catch (Exception e) { return "\"\""; }
    }
    private static String errName(int e) {
        switch (e) {
            case SpeechRecognizer.ERROR_AUDIO: return "audio";
            case SpeechRecognizer.ERROR_CLIENT: return "client";
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: return "permission";
            case SpeechRecognizer.ERROR_NETWORK: return "network";
            case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: return "network";
            case SpeechRecognizer.ERROR_NO_MATCH: return "nomatch";
            case SpeechRecognizer.ERROR_RECOGNIZER_BUSY: return "busy";
            case SpeechRecognizer.ERROR_SERVER: return "server";
            case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: return "timeout";
            default: return "error";
        }
    }
}
