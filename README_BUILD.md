# My Tahfizh M77 — Proyek Android APK

Proyek ini dibuat untuk membungkus aplikasi Google Apps Script Anda menjadi file **.APK** Android.

- **Package ID:** `com.appscript.mytahfizh`
- **Versi:** `1.0.0` (Build 1)
- **Target URL:** https://script.google.com/macros/s/AKfycbzLUVs-MHk7nIBm7QiVIVmWJZZuKttKZpChFoMhW74jHLM0XABx8mGmY2g5kZ3Se3YO/exec

## Cara 1: Compile APK Otomatis di GitHub (Tanpa Install Android Studio)

1. Buat repository baru di [GitHub](https://github.com/new) (boleh Private atau Public).
2. Ekstrak file ZIP ini, lalu upload seluruh isinya (termasuk folder `.github`) ke repository tersebut.
3. Buka tab **Actions** di repository GitHub Anda, lalu pilih workflow **Build Android APK** (atau klik **Run workflow**).
4. Tunggu sekitar 2-3 menit hingga status berwarna hijau.
5. Klik hasil build tersebut, lalu unduh file **`my-tahfizh-m77-apk`** di bagian **Artifacts** — di dalamnya terdapat file `app-debug.apk` yang siap di-install di HP Android.

## Cara 2: Compile Menggunakan Android Studio di Laptop

1. Buka **Android Studio** -> pilih **Open** -> arahkan ke folder hasil ekstrak ZIP ini.
2. Tunggu proses Gradle Sync selesai.
3. Klik menu **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4. File APK tersedia di `app/build/outputs/apk/debug/app-debug.apk`.

## Catatan Penting Google Apps Script

- Gunakan URL Deployment yang berakhiran **`/exec`** (bukan `/dev`).
- Pada **Deploy > Manage deployments**, jika aplikasi bersifat publik atau login mandiri di dalam HTML, pilih **Who has access: Anyone**.
- Jika aplikasi memakai login akun Google bawaan Google Workspace, aktifkan opsi **Dukungan Login Akun Google** (sudah aktif secara default di `MainActivity.kt`).
