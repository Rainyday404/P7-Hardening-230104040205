# Praktikum 7 Web Service Engineering (WSE)

## Project: WSE-Praktikum7-Rain

| Detail | Informasi |
| :--- | :--- |
| **Nama** | Rain (Hujan) / Ivan Dwika Bagaskara |
| **NIM** | 23104040205 |
| **Mata Kuliah** | Web Service Engineering |
| **Lokal** | A |
| **Resource** | `members` (Pengembangan dari Project UTS) |
| **Teknologi** | Node.js + Express.js |

---

## 🚀 Deskripsi Proyek

Proyek ini disusun untuk memenuhi tugas **Praktikum 7 Web Service Engineering**.

Kode sumber proyek ini merupakan **kelanjutan dan pengembangan** dari *base code* proyek UTS sebelumnya (`UTS-WSE-23104040205`). Pada praktikum ini, fitur-fitur yang sudah ada (CRUD Basic) dipertahankan dan ditambahkan implementasi baru sesuai modul Praktikum 7.

### Fitur & Pengembangan
* **Basis UTS**: Menggunakan struktur MVC dan resource `members` yang dibuat saat UTS.
* **CRUD Members**: Operasi Create, Read, Update, Delete data anggota.
* **Validasi Input**: Pengecekan integritas data pada request body.
* **Fitur Praktikum 7**: (*Silakan tambahkan fitur spesifik P7 disini, misal: Middleware, Auth, atau Upload*)

---

## 🛠️ Instalasi & Cara Menjalankan

Karena ini melanjutkan proyek sebelumnya, pastikan dependencies sudah terupdate:

1.  **Instalasi Dependencies**
    Jalankan perintah berikut di terminal root folder:
    ```bash
    npm install
    ```

2.  **Menjalankan Server (Mode Development)**
    Gunakan script `dev` untuk fitur *hot-reload*:
    ```bash
    npm run dev
    ```
    
    > Server akan berjalan di: `http://localhost:3000`

---

## 📂 Struktur Proyek

```text
WSE-Praktikum7-Rain/
├── package.json
├── README.md
└── src/
    ├── app.js
    ├── controllers/
    │   └── members.controller.js
    ├── data/
    │   └── members.data.js
    └── routes/
        └── members.routes.js
````

-----

## 📋 Dokumentasi API (Existing & New)

**Base URL:** `http://localhost:3000/api`

### 1\. Spesifikasi Endpoint

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/members` | Mengambil semua data anggota | `200` |
| `GET` | `/members/:id` | Mengambil detail anggota by ID | `200`, `404` |
| `POST` | `/members` | Menambah anggota baru | `201`, `400` |
| `PUT` | `/members/:id` | Mengupdate data anggota | `200`, `400`, `404` |
| `DELETE` | `/members/:id` | Menghapus anggota | `204`, `404` |
| `GET` | `/info` | Informasi Service (Metadata) | `200` |

### 2\. Format Request Body (POST/PUT)

Field wajib: `name`, `role`, `joinedAt`.

```json
{
  "name": "Budi Santoso",
  "role": "Ketua",
  "joinedAt": "2023-01-15"
}
```

### 3\. Format Error

Contoh validasi gagal (400 Bad Request):

```json
{
  "status": "fail",
  "message": "Field 'name' wajib diisi"
}
```

-----

## 🧪 Skenario Pengujian (Postman)

Pastikan seluruh endpoint UTS masih berjalan dengan baik setelah penambahan fitur Praktikum 7:

1.  **GET All Data** (`GET /api/members`) -\> Ekspektasi: `200 OK`
2.  **POST New Data** (`POST /api/members`) -\> Ekspektasi: `201 Created`
3.  **Negative Test** (Input Kosong) -\> Ekspektasi: `400 Bad Request`
4.  **GET Detail** (`GET /api/members/:id`) -\> Ekspektasi: `200 OK`
5.  **UPDATE Data** (`PUT /api/members/:id`) -\> Ekspektasi: `200 OK`
6.  **DELETE Data** (`DELETE /api/members/:id`) -\> Ekspektasi: `204 No Content`

-----

*Dibuat untuk memenuhi Tugas Praktikum 7 Web Service Engineering 2025.*

```
```