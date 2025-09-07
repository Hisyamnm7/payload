# 🚛 Excavator Payload Management System

Dashboard monitoring payload fleet excavator dengan fitur OCR dan export Excel, dibangun dengan JavaScript/Node.js.

## 🎯 Fitur Utama

- ✅ **Dashboard Real-time** dengan statistik lengkap
- ✅ **Filter Otomatis** HD dengan payload < 98 ton
- ✅ **OCR Scanner** untuk input data dari gambar
- ✅ **Export Excel** dengan formatting profesional
- ✅ **Data Berdasarkan Sampel** yang sudah disesuaikan
- ✅ **Responsive Design** untuk mobile dan desktop
- ✅ **RESTful API** untuk integrasi lanjutan

## 📋 Format Data

Sistem mengelola data dengan format berikut:
- **Tanggal**: Tanggal input data
- **Payload Fleet**: Rata-rata payload per excavator
- **Excavator**: Kode excavator (contoh: EX2046, EX3001)
- **HD**: Kode hauling device (contoh: DT7209, DT7296)
- **Payload**: Payload individual dalam ton
- **Nama Pengawas**: Supervisor yang bertugas

## 🚀 Cara Install dan Menjalankan

### Langkah 1: Persiapan
```bash
# Pastikan Node.js terinstall (v14 atau lebih baru)
node --version
npm --version

# Clone atau download project ini
# Buat folder baru untuk project
mkdir excavator-payload-system
cd excavator-payload-system
```

### Langkah 2: Setup File
Buat file-file berikut di folder project:

1. **package.json** (copy dari artifact package.json)
2. **excavator_payload_system.js** (copy dari artifact script JavaScript)

### Langkah 3: Install Dependencies
```bash
npm install
```

### Langkah 4: Jalankan Aplikasi
```bash
npm start
```

Dashboard akan otomatis terbuka di: **http://localhost:3000**

## 📱 Cara Menggunakan

### 1. Dashboard Utama
- Lihat statistik real-time: Total Excavators, Total HD, HD < 98 ton, Rata-rata Payload
- Tabel menampilkan hanya HD dengan payload dibawah 98 ton
- Gunakan search box untuk filter data

### 2. Tambah Data Manual
- Klik tombol "**+ Tambah Data**"
- Masukkan data excavator, HD, payload, dan nama pengawas
- Data akan otomatis tersimpan dan payload fleet akan diupdate

### 3. OCR Scanner
- Klik tombol "**📷 OCR Scanner**"
- Upload gambar yang berisi data payload
- Sistem akan otomatis extract data dari gambar
- Data yang terdeteksi dengan payload < 98 ton akan ditambahkan ke database

### 4. Export Excel
- Klik tombol "**📊 Export Excel**"
- File Excel akan didownload otomatis
- Berisi sheet "Payload Data" dan "Summary"
- File tersimpan di folder `exports/`

## 🗂️ Struktur Project

```
excavator-payload-system/
├── excavator_payload_system.js    # Main server file
├── package.json                   # Dependencies dan config
├── dashboard.html                 # Dashboard UI (auto-generated)
├── payload_data.json             # Data storage
├── uploads/                       # Temporary upload folder
├── exports/                       # Excel export folder
└── temp/                         # Temporary processing folder
```

## 📊 Data Default

Sistem sudah include data contoh berdasarkan sampel:

### EX2046 (Fleet Payload: 98.59 ton)
- DT7208: 106.76 ton
- DT7209: 94.34 ton ⚠️
- DT7210: 97.53 ton ⚠️
- DT7248: 98.14 ton

### EX3001 (Fleet Payload: 97.46 ton)  
- DT7157: 106.60 ton
- DT7296: 95.18 ton ⚠️
- DT7068: 95.60 ton ⚠️
- DT7357: 105.86 ton
- DT7373: 93.52 ton ⚠️

### EX3008 (Fleet Payload: 109.84 ton)
- DT7087: 107.48 ton
- DT7098: 107.93 ton
- DT7148: 100.51 ton
- DT7164: 103.80 ton
- DT7234: 104.74 ton
- DT7231: 101.18 ton

*⚠️ = HD dengan payload < 98 ton (ditampilkan dalam tabel)*

## 🔧 Konfigurasi OCR

OCR menggunakan Tesseract.js yang berjalan di browser, tidak perlu install tambahan. Pattern detection meliputi:
- **Excavator**: EX + 4 digit (contoh: EX2046)
- **HD**: DT + 4 digit (contoh: DT7209)
- **Payload**: Format desimal (contoh: 94.34)

## 📈 API Endpoints

- `GET /api/data` - Ambil semua data dan statistik
- `POST /api/add` - Tambah data baru
- `GET /api/export` - Export ke Excel
- `POST /api/ocr` - Proses OCR gambar

## 🛠️ Troubleshooting

### Port sudah digunakan?
```bash
# Ganti port di file excavator_payload_system.js
const PORT = 3001; // atau port lain
```

### Error dependencies?
```bash
# Hapus node_modules dan reinstall
rm -rf node_modules
npm install
```

### OCR tidak akurat?
- Pastikan gambar berkualitas baik dan teks jelas
- Format yang didukung: JPG, PNG, BMP
- Ukuran file maksimal 10MB

### Data tidak tersimpan?
- Pastikan folder writable
- Check console untuk error messages
- File data tersimpan di `payload_data.json`

## 📞 Support

Jika ada pertanyaan atau issue:
1. Check console browser (F12) untuk error messages
2. Check terminal Node.js untuk server logs
3. Pastikan semua dependencies terinstall dengan benar

## 🔗 Link Website

**http://localhost:3000** (default)

---

**Happy monitoring! 🚛📊**