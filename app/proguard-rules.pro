# Pertahankan jembatan Blob download untuk WebView
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
