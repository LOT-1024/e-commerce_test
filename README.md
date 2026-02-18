Bagus. Lebih profesional memang pakai `git clone` daripada unzip 👍

Berikut versi README yang sudah diperbaiki untuk workflow **Git + Bun**.

---

# 🚀 Cara Menjalankan (Dengan Bun + Git)

## ✅ Prasyarat

Pastikan sudah terinstal:

* **Bun** v1.0+
* **Git**

Cek versi:

```bash
bun --version
git --version
```

---

## 1️⃣ Clone Repository

```bash
git clone https://github.com/username/repo.git
cd nama_aplikasi
cp .env.example .env
```
isi VITE_API_URL=http://localhost:3001

---

## 2️⃣ Install Dependencies

```bash
bun install
```

---

## 3️⃣ Jalankan Mock Server (Terminal 1)

Jika belum ada:

```bash
bun add -d json-server
```

Lalu jalankan:

```bash
bun run server
```

Server berjalan di:

```
http://localhost:3001
```

---

## 4️⃣ Jalankan React App (Terminal 2)

Jika menggunakan **Vite**:

```bash
bun run dev
```

Aplikasi berjalan di:

```
http://localhost:5173
```

---

## 🔁 Jalankan Keduanya Sekaligus

Di `package.json`:

```json
"scripts": {
  ...,
  "dev": "bun run server & bun run web"
}
```

Lalu:

```bash
bun run dev
```

---