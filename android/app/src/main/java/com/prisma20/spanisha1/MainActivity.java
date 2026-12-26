package com.prisma20.spanisha1;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import java.util.Locale;

public class MainActivity extends BridgeActivity implements TextToSpeech.OnInitListener {

    private TextToSpeech tts;
    private boolean ttsReady = false;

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
        if (status == TextToSpeech.SUCCESS) {
            ttsReady = true;
            setBestSpanishLocale("es-ES");
        }
    }

    private void setBestSpanishLocale(String preferredTag) {
        if (tts == null || !ttsReady) return;
        String[] candidates = "es-MX".equalsIgnoreCase(preferredTag)
                ? new String[] { "es-MX", "es-ES", "es" }
                : new String[] { "es-ES", "es-MX", "es" };

        for (String tag : candidates) {
            Locale locale = Locale.forLanguageTag(tag);
            int res = tts.isLanguageAvailable(locale);
            if (res >= TextToSpeech.LANG_AVAILABLE) {
                tts.setLanguage(locale);
                return;
            }
        }
        tts.setLanguage(new Locale("es", "ES"));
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
        public void speak(final String text, final String lang, final float rate) {
            if (!ttsReady || tts == null || text == null || text.trim().isEmpty()) return;
            runOnUiThread(() -> {
                setBestSpanishLocale(lang != null ? lang : "es-ES");
                float safeRate = Math.max(0.5f, Math.min(1.5f, rate > 0 ? rate : 0.92f));
                tts.setSpeechRate(safeRate);
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "prisma20_" + System.currentTimeMillis());
            });
        }

        @JavascriptInterface
        public void stop() {
            if (tts == null) return;
            runOnUiThread(() -> tts.stop());
        }
    }
}
