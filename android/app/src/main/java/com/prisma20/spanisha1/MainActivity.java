package com.prisma20.spanisha1;

import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity implements TextToSpeech.OnInitListener {

    private TextToSpeech tts;
    private boolean ttsReady = false;
    private boolean hasSpanishVoice = false;
    private String activeVoiceName = "";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        tts = new TextToSpeech(this, this);

        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            webView.addJavascriptInterface(new AndroidTTSBridge(), "AndroidTTS");
        }
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS && tts != null) {
            ttsReady = true;
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override
                public void onStart(String utteranceId) {
                    emitJsEvent("start", utteranceId);
                }

                @Override
                public void onDone(String utteranceId) {
                    emitJsEvent("end", utteranceId);
                }

                @Override
                public void onError(String utteranceId) {
                    emitJsEvent("error", utteranceId);
                }
            });
            selectBestSpanishVoice("es-ES", "");
        }
    }

    private void emitJsEvent(final String kind, final String utteranceId) {
        runOnUiThread(() -> {
            if (getBridge() != null && getBridge().getWebView() != null) {
                String safeId = utteranceId == null ? "" : utteranceId.replace("'", "");
                String js = "window.__onAndroidTtsEvent && window.__onAndroidTtsEvent('" + kind + "','" + safeId + "');";
                getBridge().getWebView().evaluateJavascript(js, null);
            }
        });
    }

    private List<Voice> getSortedSpanishVoices(String preferredTag) {
        List<Voice> result = new ArrayList<>();
        if (tts == null || !ttsReady || Build.VERSION.SDK_INT < Build.VERSION_CODES.LOLLIPOP) {
            return result;
        }
        Set<Voice> allVoices = tts.getVoices();
        if (allVoices == null) return result;

        String wantCountry = "es-MX".equalsIgnoreCase(preferredTag) ? "MX" : "ES";

        for (Voice v : allVoices) {
            if (v == null || v.getLocale() == null) continue;
            if (!"es".equalsIgnoreCase(v.getLocale().getLanguage())) continue;
            if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) {
                continue;
            }
            result.add(v);
        }

        result.sort(Comparator.comparingInt((Voice v) -> {
            int score = 0;
            String country = v.getLocale().getCountry();
            if (wantCountry.equalsIgnoreCase(country)) score += 400;
            else if ("ES".equalsIgnoreCase(country) || "MX".equalsIgnoreCase(country) || "US".equalsIgnoreCase(country)) score += 200;
            if (!v.isNetworkConnectionRequired()) score += 250; // Prefer 100% offline voices
            score += v.getQuality(); // QUALITY_VERY_HIGH = 500, QUALITY_HIGH = 400, NORMAL = 300
            if (v.getName() != null && (v.getName().contains("local") || v.getName().contains("neural"))) score += 60;
            return -score;
        }));
        return result;
    }

    private boolean selectBestSpanishVoice(String preferredTag, String requestedVoiceName) {
        if (tts == null || !ttsReady) return false;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            List<Voice> spanishVoices = getSortedSpanishVoices(preferredTag);
            if (!spanishVoices.isEmpty()) {
                Voice chosen = spanishVoices.get(0);
                if (requestedVoiceName != null && !requestedVoiceName.isEmpty()) {
                    for (Voice v : spanishVoices) {
                        if (requestedVoiceName.equals(v.getName())) {
                            chosen = v;
                            break;
                        }
                    }
                }
                int res = tts.setVoice(chosen);
                if (res == TextToSpeech.SUCCESS) {
                    hasSpanishVoice = true;
                    activeVoiceName = chosen.getName();
                    return true;
                }
            }
        }

        // Fallback to locale selection only if a genuine Spanish locale is installed
        String[] candidates = "es-MX".equalsIgnoreCase(preferredTag)
                ? new String[] { "es-MX", "es-ES", "es-US", "es" }
                : new String[] { "es-ES", "es-MX", "es-US", "es" };

        for (String tag : candidates) {
            Locale locale = Locale.forLanguageTag(tag);
            int res = tts.isLanguageAvailable(locale);
            if (res >= TextToSpeech.LANG_AVAILABLE) {
                tts.setLanguage(locale);
                hasSpanishVoice = true;
                activeVoiceName = tag;
                return true;
            }
        }

        hasSpanishVoice = false;
        activeVoiceName = "";
        return false;
    }

    @Override
    public void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        super.onDestroy();
    }

    public class AndroidTTSBridge {
        @JavascriptInterface
        public boolean speak(final String text, final String lang, final float rate, final String voiceName) {
            if (!ttsReady || tts == null || text == null || text.trim().isEmpty()) return false;
            runOnUiThread(() -> {
                boolean ok = selectBestSpanishVoice(lang != null ? lang : "es-ES", voiceName != null ? voiceName : "");
                if (!ok) {
                    emitJsEvent("no_spanish_voice", "");
                    return;
                }
                float safeRate = Math.max(0.55f, Math.min(1.4f, rate > 0 ? rate : 0.92f));
                tts.setSpeechRate(safeRate);
                tts.setPitch(1.0f);
                String utteranceId = "prisma20_" + System.currentTimeMillis();
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, utteranceId);
            });
            return true;
        }

        @JavascriptInterface
        public void speak(final String text, final String lang, final float rate) {
            speak(text, lang, rate, "");
        }

        @JavascriptInterface
        public void stop() {
            if (tts == null) return;
            runOnUiThread(() -> tts.stop());
        }

        @JavascriptInterface
        public String getSpanishVoicesJson() {
            JSONArray arr = new JSONArray();
            try {
                for (Voice v : getSortedSpanishVoices("es-ES")) {
                    JSONObject o = new JSONObject();
                    o.put("id", v.getName());
                    o.put("name", v.getLocale().getDisplayName() + (v.isNetworkConnectionRequired() ? " (Online)" : " (Offline)"));
                    o.put("lang", v.getLocale().toLanguageTag());
                    o.put("offline", !v.isNetworkConnectionRequired());
                    o.put("quality", v.getQuality());
                    arr.put(o);
                }
            } catch (Exception ignored) {
            }
            return arr.toString();
        }

        @JavascriptInterface
        public String getStatusJson() {
            JSONObject o = new JSONObject();
            try {
                o.put("ready", ttsReady);
                o.put("hasSpanishVoice", hasSpanishVoice);
                o.put("activeVoice", activeVoiceName);
            } catch (Exception ignored) {
            }
            return o.toString();
        }

        @JavascriptInterface
        public void openTtsSettings() {
            runOnUiThread(() -> {
                try {
                    Intent installIntent = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
                    startActivity(installIntent);
                } catch (Exception e) {
                    try {
                        Intent settingsIntent = new Intent("com.android.settings.TTS_SETTINGS");
                        startActivity(settingsIntent);
                    } catch (Exception ignored) {
                    }
                }
            });
        }
    }
}
