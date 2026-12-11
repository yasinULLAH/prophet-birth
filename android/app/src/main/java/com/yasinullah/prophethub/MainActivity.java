package com.yasinullah.prophethub;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.Locale;

/**
 * Full-screen, fully offline wrapper around the bundled web app.
 *
 * The whole web bundle lives in app assets and is served through
 * WebViewAssetLoader on https://appassets.androidplatform.net so the page gets a
 * proper secure origin (local storage, geolocation and fetch behave exactly as
 * they do on the live PWA - no file:// restrictions).
 */
public class MainActivity extends Activity {

    private static final String ASSET_DOMAIN = "appassets.androidplatform.net";
    private static final String START_URL = "https://" + ASSET_DOMAIN + "/assets/www/index.html";
    private static final int REQ_FILE_CHOOSER = 1001;
    private static final int REQ_LOCATION = 1002;
    private static final int REQ_STORAGE = 1003;

    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private GeolocationPermissions.Callback geoCallback;
    private String geoOrigin;
    private long lastBackPress = 0L;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        enterImmersiveMode();

        webView = new WebView(this);
        webView.setBackgroundColor(0xFFF8FAFC);
        setContentView(webView);

        configureWebView(webView);

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .setDomain(ASSET_DOMAIN)
                .addPathHandler("/assets/", new MimePathHandler())
                .build();

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (ASSET_DOMAIN.equals(url.getHost())) return false;
                String scheme = url.getScheme() == null ? "" : url.getScheme();
                if (scheme.equals("http") || scheme.equals("https") || scheme.equals("mailto")
                        || scheme.equals("whatsapp") || scheme.equals("tel")) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, url));
                    } catch (Exception ignored) {
                    }
                }
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                injectDownloadBridge(view);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin,
                                                           GeolocationPermissions.Callback callback) {
                if (hasLocationPermission()) {
                    callback.invoke(origin, true, false);
                } else {
                    geoCallback = callback;
                    geoOrigin = origin;
                    requestPermissions(
                            new String[]{Manifest.permission.ACCESS_FINE_LOCATION,
                                    Manifest.permission.ACCESS_COARSE_LOCATION},
                            REQ_LOCATION);
                }
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                             FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                try {
                    startActivityForResult(Intent.createChooser(intent, "Select backup file"),
                            REQ_FILE_CHOOSER);
                } catch (Exception error) {
                    filePathCallback = null;
                    return false;
                }
                return true;
            }
        });

        webView.addJavascriptInterface(new HostBridge(), "AndroidHost");

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q
                && checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE)
                != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, REQ_STORAGE);
        }

        if (savedInstanceState == null) {
            webView.loadUrl(START_URL);
        } else {
            webView.restoreState(savedInstanceState);
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void configureWebView(WebView view) {
        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setGeolocationEnabled(true);
        settings.setLoadWithOverviewMode(false);
        settings.setUseWideViewPort(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setTextZoom(100);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.setSafeBrowsingEnabled(false);
        }
        view.setOverScrollMode(View.OVER_SCROLL_NEVER);
        view.setVerticalScrollBarEnabled(false);
        view.setHorizontalScrollBarEnabled(false);
    }

    /**
     * Blob downloads (backup JSON, prayer-table CSV) do not trigger a native
     * download in a WebView. This shim remembers every blob URL created by the
     * page and hands the bytes to AndroidHost.saveFile() instead.
     */
    private void injectDownloadBridge(WebView view) {
        String js = "(function(){"
                + "if(window.__nativeDownloadBridge)return;"
                + "window.__nativeDownloadBridge=true;"
                + "window.__isHomeTab=function(){var e=document.querySelector('.bottom-nav-btn.active')"
                + "||document.querySelector('.desktop-nav-btn.active');"
                + "return !e||e.getAttribute('data-tab')==='home';};"
                + "window.__goHome=function(){try{if(typeof switchTab==='function')switchTab('home');}"
                + "catch(e){}};"
                + "if(!window.AndroidHost)return;"
                + "var create=URL.createObjectURL,revoke=URL.revokeObjectURL,store={};"
                + "URL.createObjectURL=function(b){var u=create.call(URL,b);store[u]=b;return u;};"
                + "URL.revokeObjectURL=function(u){setTimeout(function(){delete store[u];"
                + "try{revoke.call(URL,u);}catch(e){}},60000);};"
                + "function toBase64(blob,cb){var f=new FileReader();"
                + "f.onload=function(){var s=String(f.result||'');cb(s.substring(s.indexOf(',')+1));};"
                + "f.onerror=function(){cb(null);};f.readAsDataURL(blob);}"
                + "var click=HTMLAnchorElement.prototype.click;"
                + "HTMLAnchorElement.prototype.click=function(){"
                + "var name=this.download,href=this.href||'';"
                + "if(name&&store[href]){var blob=store[href];"
                + "toBase64(blob,function(data){if(data){try{"
                + "AndroidHost.saveFile(name,data,blob.type||'application/octet-stream');"
                + "}catch(e){}}});return;}"
                + "return click.apply(this,arguments);};"
                + "})();";
        view.evaluateJavascript(js, null);
    }

    private boolean hasLocationPermission() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION)
                == PackageManager.PERMISSION_GRANTED
                || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION)
                == PackageManager.PERMISSION_GRANTED;
    }

    private void enterImmersiveMode() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        controller.hide(WindowInsetsCompat.Type.systemBars());
        controller.setSystemBarsBehavior(
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enterImmersiveMode();
        }
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        // The web app pushes history entries when it opens a modal, so goBack()
        // closes the top modal first.
        if (webView.canGoBack()) {
            webView.goBack();
            return;
        }
        webView.evaluateJavascript(
                "(window.__isHomeTab?window.__isHomeTab():true)?'home':'tab'",
                value -> {
                    if (value != null && value.contains("tab")) {
                        webView.evaluateJavascript("window.__goHome&&window.__goHome()", null);
                        return;
                    }
                    confirmExit();
                });
    }

    private void confirmExit() {
        long now = System.currentTimeMillis();
        if (now - lastBackPress < 2000) {
            finish();
            return;
        }
        lastBackPress = now;
        Toast.makeText(this, "Press back again to exit", Toast.LENGTH_SHORT).show();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE_CHOOSER) {
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                results = new Uri[]{data.getData()};
            }
            if (filePathCallback != null) {
                filePathCallback.onReceiveValue(results);
                filePathCallback = null;
            }
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions,
                                           int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_LOCATION && geoCallback != null) {
            boolean granted = hasLocationPermission();
            geoCallback.invoke(geoOrigin, granted, false);
            geoCallback = null;
            geoOrigin = null;
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) {
            webView.saveState(outState);
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    /**
     * AssetPathHandler does not know every extension we ship, so the MIME type is
     * corrected for audio, fonts and JSON. Without it some WebView versions
     * refuse to decode the bundled MP3 / WOFF2 files.
     */
    private final class MimePathHandler implements WebViewAssetLoader.PathHandler {
        private final WebViewAssetLoader.AssetsPathHandler inner =
                new WebViewAssetLoader.AssetsPathHandler(MainActivity.this);

        @Override
        public WebResourceResponse handle(String path) {
            WebResourceResponse response;
            try {
                response = inner.handle(path);
            } catch (Exception error) {
                return null;
            }
            if (response == null) return null;

            String lower = path.toLowerCase(Locale.ROOT);
            String mime = null;
            if (lower.endsWith(".mp3")) {
                mime = "audio/mpeg";
            } else if (lower.endsWith(".woff2")) {
                mime = "font/woff2";
            } else if (lower.endsWith(".woff")) {
                mime = "font/woff";
            } else if (lower.endsWith(".json")) {
                mime = "application/json";
            } else if (lower.endsWith(".webmanifest")) {
                mime = "application/manifest+json";
            }
            if (mime == null || response.getData() == null) return response;

            return new WebResourceResponse(mime, response.getEncoding(), response.getStatusCode(),
                    response.getReasonPhrase(), response.getResponseHeaders(), response.getData());
        }
    }

    /** Small JS <-> native bridge: only used to save downloads and report a version. */
    private final class HostBridge {



        @JavascriptInterface
        public void saveFile(final String fileName, final String base64Data, final String mimeType) {
            final String safeName = sanitize(fileName);
            final String mime = (mimeType == null || mimeType.isEmpty())
                    ? "application/octet-stream" : mimeType;
            new Thread(() -> {
                byte[] bytes;
                try {
                    bytes = Base64.decode(base64Data, Base64.DEFAULT);
                } catch (Exception error) {
                    toast("Could not save file");
                    return;
                }
                String location = writeToDownloads(safeName, mime, bytes);
                toast(location);
            }).start();
        }

        @JavascriptInterface
        public String appVersion() {
            return "1.0";
        }
    }

    private String writeToDownloads(String fileName, String mimeType, byte[] bytes) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            try {
                ContentValues values = new ContentValues();
                values.put(MediaStore.Downloads.DISPLAY_NAME, fileName);
                values.put(MediaStore.Downloads.MIME_TYPE, mimeType);
                values.put(MediaStore.Downloads.IS_PENDING, 1);
                Uri uri = getContentResolver()
                        .insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri != null) {
                    try (OutputStream stream = getContentResolver().openOutputStream(uri)) {
                        if (stream != null) stream.write(bytes);
                    }
                    values.clear();
                    values.put(MediaStore.Downloads.IS_PENDING, 0);
                    getContentResolver().update(uri, values, null, null);
                    return "Saved to Downloads/" + fileName;
                }
            } catch (Exception ignored) {
            }
        }

        try {
            File dir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q
                    && checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE)
                    != PackageManager.PERMISSION_GRANTED) {
                dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            }
            if (dir == null) dir = getFilesDir();
            if (!dir.exists()) dir.mkdirs();
            File target = new File(dir, fileName);
            try (FileOutputStream stream = new FileOutputStream(target)) {
                stream.write(bytes);
            }
            return "Saved: " + target.getAbsolutePath();
        } catch (Exception error) {
            return "Could not save " + fileName;
        }
    }

    private void toast(final String message) {
        runOnUiThread(() -> Toast.makeText(MainActivity.this, message, Toast.LENGTH_LONG).show());
    }

    private static String sanitize(String name) {
        String value = (name == null || name.trim().isEmpty()) ? "prophet-hub-download" : name;
        value = value.replaceAll("[\\\\/:*?\"<>|]", "_");
        return value.length() > 120 ? value.substring(value.length() - 120) : value;
    }
}
