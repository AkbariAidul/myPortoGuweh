# 📄 CV Download Setup Guide

## ✅ CV Real Sudah Terintegrasi!

### 📁 Lokasi File CV

**Folder**: `portfolio/public/`

**File CV Kamu**: `Aidul Akbari-resume.pdf` (97 KB)

### 🔗 Link Download di Website

**Updated**: Link download di Hero section sekarang mengarah ke CV real kamu!

```javascript
<a
  href="/Aidul Akbari-resume.pdf"
  download="Aidul_Akbari_CV.pdf"
>
  Download CV
</a>
```

### 📥 Cara Kerja Download

1. **User klik "Download CV"** di Hero section
2. **Browser download file** dari `/Aidul Akbari-resume.pdf`
3. **File tersimpan** dengan nama `Aidul_Akbari_CV.pdf` di komputer user

### 🎯 Dua Opsi Setup

#### **Opsi 1: Rename File (Recommended)** ✅

**Langkah**:
1. Buka folder `portfolio/public/`
2. Hapus file `cv.pdf` (dummy)
3. Rename `Aidul Akbari-resume.pdf` → `cv.pdf`
4. Update link di code kembali ke `/cv.pdf`

**Keuntungan**:
- URL lebih clean (`/cv.pdf`)
- Mudah diingat
- Standard naming

#### **Opsi 2: Gunakan Nama File Asli** ✅ (Current)

**Status**: Sudah diimplementasikan!

**Link**: `/Aidul Akbari-resume.pdf`

**Keuntungan**:
- Tidak perlu rename file
- Nama file tetap original
- Download name bisa custom

### 🔧 Update Link (Jika Perlu)

Jika kamu update CV di masa depan:

1. **Replace file** di `portfolio/public/`
2. **Pastikan nama file** sama: `Aidul Akbari-resume.pdf`
3. **Atau update link** di `portfolio/src/components/Hero.jsx`:

```javascript
href="/nama-file-cv-baru.pdf"
download="Aidul_Akbari_CV.pdf"
```

### 📱 Testing

**Local Development**:
```
http://localhost:5173/Aidul Akbari-resume.pdf
```

**Production (Netlify)**:
```
https://your-domain.netlify.app/Aidul Akbari-resume.pdf
```

### ✨ Features

1. **Direct Download**: File langsung terdownload saat klik
2. **Custom Filename**: File tersimpan dengan nama `Aidul_Akbari_CV.pdf`
3. **No Spaces**: Underscore mengganti spasi untuk compatibility
4. **Professional**: Nama file mencerminkan identitas profesional

### 🚀 Deployment

Saat deploy ke Netlify:
- ✅ File di folder `public/` otomatis ter-copy ke root
- ✅ Link `/Aidul Akbari-resume.pdf` akan bekerja
- ✅ Download button akan berfungsi sempurna

### 📊 File Info

**Current CV**:
- Filename: `Aidul Akbari-resume.pdf`
- Size: 97 KB
- Location: `portfolio/public/`
- Last Modified: 4/11/2026 4:20 PM

### 🔄 Update CV di Masa Depan

**Langkah Update**:
1. Buat CV baru (PDF format)
2. Rename menjadi `Aidul Akbari-resume.pdf`
3. Replace file di `portfolio/public/`
4. Build ulang: `npm run build`
5. Deploy ke Netlify

**Atau**:
1. Upload CV baru dengan nama berbeda
2. Update link di `Hero.jsx`
3. Build dan deploy

### ✅ Checklist

- [x] CV real ada di folder `public/`
- [x] Link download updated di Hero section
- [x] Download attribute dengan custom filename
- [x] Build berhasil tanpa error
- [x] Ready untuk production deployment

### 🎉 Result

Sekarang saat user klik **"Download CV"** di website kamu, mereka akan download CV real kamu yang berisi:
- ✅ Informasi lengkap
- ✅ Pengalaman kerja
- ✅ Pendidikan & sertifikasi
- ✅ Skills & achievements
- ✅ Contact information

**File yang terdownload**: `Aidul_Akbari_CV.pdf` (97 KB)

Perfect! CV real kamu sekarang sudah terintegrasi dengan website! 🚀
