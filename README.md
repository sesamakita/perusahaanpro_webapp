# 🌐 PerusahaanPro - Industrial Mining Command Center (WebApp)

PerusahaanPro adalah platform manajemen operasional pertambangan tingkat tinggi yang dirancang untuk memberikan visibilitas real-time terhadap armada, personel, dan keselamatan kerja di area tambang.

![Dashboard Preview](https://img.shields.io/badge/UI-Premium_Glassmorphism-blue)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)

## 🚀 Fitur Unggulan

### 🛡️ Personnel & Fatigue Monitoring
Sistem pemantauan shift operator secara real-time. Mendeteksi risiko kelelahan (fatigue) secara otomatis berdasarkan durasi kerja yang tercatat melalui sistem Scan QR.

### 🗺️ Live Fleet Tracking
Visualisasi posisi armada di peta interaktif menggunakan **Leaflet.js**. Memantau kecepatan, status unit (On-Duty/Resting), dan riwayat pergerakan.

### 🏢 Attendance Kiosk (Dynamic QR)
Sistem absensi mandiri dengan QR Code dinamis yang berganti setiap 10 detik menggunakan algoritma TOTP untuk mencegah kecurangan absensi di luar lokasi kerja.

### 📊 Visual Analytics Center
Dashboard analitik yang menyajikan data produktivitas (ritasi), skor keselamatan kerja, dan utilisasi armada dalam bentuk grafik interaktif (Radar & Area Charts).

## 🛠️ Tech Stack
- **Frontend**: React 19 (Hooks, Context API)
- **Build Tool**: Vite 7
- **Styling**: Vanilla CSS (Custom Design System with Glassmorphism)
- **Icons**: Lucide React
- **Maps**: Leaflet.js
- **Charts**: Recharts

## 📦 Instalasi & Penggunaan
1. Clone repository
2. Jalankan `npm install`
3. Jalankan `npm run dev`
4. Buka `http://localhost:3001`

---
Developed by **Deni Apps** as part of the PerusahaanPro Industrial Ecosystem.
