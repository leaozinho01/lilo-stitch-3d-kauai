package br.com.leaozinho01.lilostitch3d;

import android.app.Activity;
import android.Manifest;
import android.content.Context;
import android.content.pm.PackageManager;
import android.content.SharedPreferences;
import android.hardware.input.InputManager;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

public class MainActivity extends Activity implements InputManager.InputDeviceListener {
    private WebView webView;
    private InputManager inputManager;
    private boolean pageReady = false;

    private static final String HTML = "<!DOCTYPE html><html lang=\"pt-BR\"><head>"
            + "<meta charset=\"UTF-8\">"
            + "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover\">"
            + "<title>Lilo &amp; Stitch 3D — Protocolo Ohana de Kauai</title>"
            + "<link rel=\"stylesheet\" href=\"style.css\"></head><body>"
            + "<div id=\"game\" aria-label=\"Jogo 3D\"></div>"
            + "<div id=\"hud\"><div class=\"top\">"
            + "<div class=\"panel stats\"><div class=\"title\" id=\"char-label\">Jogando com Stitch</div>"
            + "<div class=\"small\">Medidor de pânico alienígena</div><div class=\"bar\"><div class=\"fill\" id=\"panic-fill\"></div></div>"
            + "<div class=\"small\" id=\"weather-label\">Clima: ensolarado em Kauai</div>"
            + "<div class=\"small\" id=\"ohana-label\">Ohana resgatados: 0 de 5</div>"
            + "<div class=\"small\" id=\"cousin-label\">Primo de apoio: nenhum</div></div>"
            + "<div class=\"panel quest\"><div class=\"quest-title\" id=\"act-label\">Ato 1</div>"
            + "<div class=\"small\" id=\"quest-label\">Encontre o experimento.</div>"
            + "<div id=\"objective\"><span id=\"arrow\">⬆</span><span id=\"distance-label\">-- m</span></div></div>"
            + "</div><div></div></div>"
            + "<div class=\"panel\" id=\"boss-hud\"><div class=\"title\" id=\"boss-name\">Experimento</div>"
            + "<div class=\"bar\"><div class=\"fill\" id=\"boss-fill\"></div></div><div class=\"small\" id=\"boss-state\"></div></div>"
            + "<div id=\"toast\" role=\"status\"></div>"
            + "<div id=\"touch\"><div id=\"stick-zone\" aria-label=\"Analógico virtual\"><div id=\"stick-base\"><div id=\"stick-knob\"></div></div></div>"
            + "<div class=\"touch-buttons\">"
            + "<button class=\"tbtn\" data-touch=\"swap\">Trocar<br>Lilo/Stitch</button>"
            + "<button class=\"tbtn\" data-touch=\"support\">Primo<br>apoio</button>"
            + "<button class=\"tbtn\" id=\"pause-touch\" data-touch=\"pause\" aria-label=\"Pausar\">❚❚<br>Pausa</button>"
            + "<button class=\"tbtn\" data-touch=\"run\">Correr</button>"
            + "<button class=\"tbtn big\" data-touch=\"jump\">Pular</button>"
            + "<button class=\"tbtn big\" data-touch=\"action\">Ação</button>"
            + "</div></div>"
            + "<div id=\"overlay\"></div>"
            + "<div id=\"error\"><div><h2>Não consegui abrir o jogo 3D</h2><p id=\"error-text\">Feche e abra o aplicativo novamente.</p></div></div>"
            + "<script src=\"three.min.js\"></script><script src=\"game.js\"></script>"
            + "</body></html>";

    public class AndroidBridge {
        @JavascriptInterface
        public String loadSave() {
            SharedPreferences prefs = getSharedPreferences("kauai-ohana", Context.MODE_PRIVATE);
            return prefs.getString("save", "");
        }

        @JavascriptInterface
        public void saveSave(String value) {
            SharedPreferences prefs = getSharedPreferences("kauai-ohana", Context.MODE_PRIVATE);
            prefs.edit().putString("save", value == null ? "" : value).apply();
        }

        @JavascriptInterface
        public void vibrate(int milliseconds) {
            try {
                Vibrator vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (vibrator == null || !vibrator.hasVibrator()) return;
                int ms = Math.max(10, Math.min(250, milliseconds));
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    vibrator.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
                } else {
                    vibrator.vibrate(ms);
                }
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void exitApp() {
            runOnUiThread(() -> finish());
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        webView = new WebView(this);
        webView.setBackgroundColor(0xFF071827);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN) {
            settings.setAllowFileAccessFromFileURLs(false);
            settings.setAllowUniversalAccessFromFileURLs(false);
        }
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;
                reportConnectedGamepads();
            }
        });
        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);
        setContentView(webView);
        webView.requestFocus();
        enterImmersiveMode();
        webView.loadDataWithBaseURL("file:///android_asset/", HTML, "text/html", "UTF-8", null);

        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 624);
        }
        inputManager = (InputManager) getSystemService(Context.INPUT_SERVICE);
        if (inputManager != null) inputManager.registerInputDeviceListener(this, null);
    }

    private void enterImmersiveMode() {
        View decor = getWindow().getDecorView();
        int flags = View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE;
        decor.setSystemUiVisibility(flags);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enterImmersiveMode();
    }

    private boolean isGamepad(InputDevice device) {
        if (device == null) return false;
        int sources = device.getSources();
        return (sources & InputDevice.SOURCE_GAMEPAD) == InputDevice.SOURCE_GAMEPAD
                || (sources & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK;
    }

    private void sendToGame(JSONObject payload) {
        if (!pageReady || webView == null) return;
        final String js = "window.__nativeGamepad && window.__nativeGamepad(" + JSONObject.quote(payload.toString()) + ");";
        runOnUiThread(() -> webView.evaluateJavascript(js, null));
    }

    private void reportConnectedGamepads() {
        if (inputManager == null) return;
        for (int id : inputManager.getInputDeviceIds()) {
            InputDevice device = inputManager.getInputDevice(id);
            if (isGamepad(device)) {
                try {
                    JSONObject payload = new JSONObject();
                    payload.put("type", "connected");
                    payload.put("name", device.getName());
                    sendToGame(payload);
                    return;
                } catch (Exception ignored) {
                }
            }
        }
    }

    @Override
    public void onInputDeviceAdded(int deviceId) {
        InputDevice device = InputDevice.getDevice(deviceId);
        if (!isGamepad(device)) return;
        try {
            JSONObject payload = new JSONObject();
            payload.put("type", "connected");
            payload.put("name", device.getName());
            sendToGame(payload);
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onInputDeviceRemoved(int deviceId) {
        try {
            JSONObject payload = new JSONObject();
            payload.put("type", "disconnected");
            sendToGame(payload);
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onInputDeviceChanged(int deviceId) {
        reportConnectedGamepads();
    }

    private String actionForKey(int keyCode) {
        switch (keyCode) {
            case KeyEvent.KEYCODE_BUTTON_A: return "jump";
            case KeyEvent.KEYCODE_BUTTON_B: return "support";
            case KeyEvent.KEYCODE_BUTTON_X: return "action";
            case KeyEvent.KEYCODE_BUTTON_Y: return "swap";
            case KeyEvent.KEYCODE_BUTTON_L1:
            case KeyEvent.KEYCODE_BUTTON_R1:
            case KeyEvent.KEYCODE_BUTTON_L2:
            case KeyEvent.KEYCODE_BUTTON_R2: return "run";
            case KeyEvent.KEYCODE_BUTTON_SELECT: return "weather";
            case KeyEvent.KEYCODE_BUTTON_START:
            case KeyEvent.KEYCODE_BUTTON_MODE: return "pause";
            case KeyEvent.KEYCODE_DPAD_UP: return "up";
            case KeyEvent.KEYCODE_DPAD_DOWN: return "down";
            case KeyEvent.KEYCODE_DPAD_LEFT: return "left";
            case KeyEvent.KEYCODE_DPAD_RIGHT: return "right";
            default: return null;
        }
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        InputDevice device = event.getDevice();
        String action = actionForKey(event.getKeyCode());
        if (action != null && (isGamepad(device) || event.getKeyCode() >= KeyEvent.KEYCODE_BUTTON_A)) {
            if (event.getRepeatCount() == 0) {
                try {
                    JSONObject payload = new JSONObject();
                    payload.put("type", "button");
                    payload.put("action", action);
                    payload.put("down", event.getAction() == KeyEvent.ACTION_DOWN);
                    payload.put("name", device == null ? "Controle Android" : device.getName());
                    sendToGame(payload);
                } catch (Exception ignored) {
                }
            }
            return true;
        }
        if (event.getKeyCode() == KeyEvent.KEYCODE_BACK && event.getAction() == KeyEvent.ACTION_DOWN) {
            if (pageReady) webView.evaluateJavascript("window.__androidBack && window.__androidBack();", null);
            return true;
        }
        return super.dispatchKeyEvent(event);
    }

    private float centeredAxis(MotionEvent event, InputDevice device, int axis) {
        if (device == null) return event.getAxisValue(axis);
        InputDevice.MotionRange range = device.getMotionRange(axis, event.getSource());
        float value = event.getAxisValue(axis);
        if (range != null && Math.abs(value) <= range.getFlat()) return 0f;
        return Math.max(-1f, Math.min(1f, value));
    }

    @Override
    public boolean onGenericMotionEvent(MotionEvent event) {
        InputDevice device = event.getDevice();
        if (isGamepad(device) && event.getAction() == MotionEvent.ACTION_MOVE) {
            try {
                JSONObject payload = new JSONObject();
                payload.put("type", "axes");
                payload.put("name", device.getName());
                payload.put("x", centeredAxis(event, device, MotionEvent.AXIS_X));
                payload.put("y", centeredAxis(event, device, MotionEvent.AXIS_Y));
                payload.put("hatX", centeredAxis(event, device, MotionEvent.AXIS_HAT_X));
                payload.put("hatY", centeredAxis(event, device, MotionEvent.AXIS_HAT_Y));
                sendToGame(payload);
                float trigger = Math.max(event.getAxisValue(MotionEvent.AXIS_RTRIGGER),
                        event.getAxisValue(MotionEvent.AXIS_LTRIGGER));
                JSONObject run = new JSONObject();
                run.put("type", "button");
                run.put("action", "run");
                run.put("down", trigger > 0.35f);
                run.put("name", device.getName());
                sendToGame(run);
            } catch (Exception ignored) {
            }
            return true;
        }
        return super.onGenericMotionEvent(event);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (pageReady && webView != null) {
            webView.evaluateJavascript("window.__androidPause && window.__androidPause();", null);
            webView.onPause();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        enterImmersiveMode();
        if (webView != null) {
            webView.onResume();
            webView.requestFocus();
        }
        reportConnectedGamepads();
    }

    @Override
    protected void onDestroy() {
        if (inputManager != null) inputManager.unregisterInputDeviceListener(this);
        if (webView != null) {
            webView.removeJavascriptInterface("AndroidBridge");
            webView.destroy();
        }
        super.onDestroy();
    }
}
