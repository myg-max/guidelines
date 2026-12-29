package com.myg.guidelines;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.Window;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.Locale;

public class MainActivity extends Activity {
    private static final String HOME = "https://myg-max.github.io/guidelines/";
    private WebView web;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Window w = getWindow();
        w.setStatusBarColor(Color.parseColor("#12355B"));
        w.setNavigationBarColor(Color.WHITE);
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        web.setBackgroundColor(Color.WHITE);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return route(r.getUrl());
            }
            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) showOffline();
            }
        });
        web.loadUrl(HOME);
    }

    private boolean route(Uri u) {
        String scheme = u.getScheme() == null ? "" : u.getScheme().toLowerCase(Locale.US);
        String host = u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.US);
        if ("myg-max.github.io".equals(host)) return false;
        if ("script.google.com".equals(host) || "script.googleusercontent.com".equals(host)) return false;
        if ("raw.githubusercontent.com".equals(host) || "github.com".equals(host)) return false;
        if (scheme.equals("http") || scheme.equals("https") || scheme.equals("mailto") || scheme.equals("tel")) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
            return true;
        }
        return false;
    }

    private void showOffline() {
        String html = "<!DOCTYPE html><html><head><meta name=viewport content='width=device-width,initial-scale=1'>"
            + "<style>body{font-family:system-ui,-apple-system,sans-serif;background:#F1F5F9;color:#12355B;margin:0;padding:48px 24px;text-align:center}"
            + "h1{font-size:22px;margin:0 0 12px}p{color:#475569;font-size:16px;line-height:1.5;margin:0 0 24px}"
            + "button{background:#12355B;color:#fff;border:0;border-radius:12px;padding:14px 28px;font-size:16px;font-weight:700}</style></head><body>"
            + "<h1>No connection</h1><p>My Guidelines needs a connection to load the latest guidelines.</p>"
            + "<button onclick=\"location.href='" + HOME + "'\">Try again</button></body></html>";
        web.loadDataWithBaseURL(HOME, html, "text/html", "utf-8", null);
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK && web != null && web.canGoBack()) {
            web.goBack();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }
}
