// Pastikan fungsi doGet() di Google Apps Script Anda menggunakan pengaturan di bawah ini
// agar tampilan HTML menyesuaikan layar HP dan dapat dimuat di iframe maupun WebView:

function doGet(e) {
  return HtmlService.createTemplateFromFile('Index') // ganti 'Index' sesuai nama file HTML Anda
    .evaluate()
    .setTitle('My Tahfizh M77')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
