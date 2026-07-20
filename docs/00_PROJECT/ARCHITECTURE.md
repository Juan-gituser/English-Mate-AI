# English Mate AI
# System Architecture

Version : 1.0

---

# 1. Architecture Overview

English Mate AI menggunakan arsitektur Modular Component Based Architecture.

Seluruh fitur dipisahkan menjadi beberapa layer sehingga mudah dikembangkan tanpa mengganggu fitur lain.

Setiap layer memiliki tanggung jawab yang jelas.

---

# 2. High Level Architecture

```
User
    │
    ▼
Browser
    │
    ▼
Application Bootstrap
    │
    ▼
Core Layer
    │
    ├── Router
    ├── Config
    ├── Theme Manager
    ├── Storage Manager
    ├── Auth Manager
    └── Utilities
    │
    ▼
Layout
    │
    ├── Navbar
    ├── Sidebar
    ├── Footer
    └── Page Container
    │
    ▼
Pages
    │
    ├── Dashboard
    ├── Vocabulary
    ├── Grammar
    ├── Reading
    ├── Listening
    ├── Speaking
    ├── Writing
    ├── Quiz
    ├── AI Teacher
    ├── Profile
    └── Settings
    │
    ▼
Components
    │
    ├── Button
    ├── Card
    ├── Badge
    ├── Loader
    ├── Modal
    ├── Toast
    ├── Dialog
    ├── Avatar
    └── Progress
    │
    ▼
Services
    │
    ├── Gemini API
    ├── Firebase
    ├── Dictionary API
    └── Translation API
```

---

# 3. Core Layer

Core Layer merupakan pusat logika aplikasi.

Semua halaman menggunakan Core.

Core tidak boleh memiliki kode tampilan.

Isi Core:

Router

Config

Theme Manager

Storage Manager

Utilities

Authentication Manager

---

# 4. Components Layer

Semua komponen UI berada pada folder components.

Komponen harus reusable.

Komponen tidak boleh mengetahui halaman mana yang menggunakannya.

Komponen hanya bertugas menampilkan UI.

---

# 5. Pages Layer

Pages merupakan halaman aplikasi.

Contoh:

Dashboard

Vocabulary

Grammar

Quiz

AI Teacher

Pages boleh menggunakan Components.

Pages tidak boleh mengakses Firebase secara langsung.

---

# 6. Services Layer

Services adalah penghubung ke API.

Semua request API wajib melalui Services.

Pages tidak boleh melakukan fetch() secara langsung.

---

# 7. Firebase Layer

Seluruh komunikasi Firebase dipisahkan.

Contoh:

Authentication

Firestore

Storage

Analytics

---

# 8. Flow Data

```
User

↓

Click Button

↓

Router

↓

Load Page

↓

Page

↓

Service

↓

Firebase / AI

↓

Response

↓

Render Component

↓

User
```

---

# 9. Dependency Rule

Core

↓

Layout

↓

Pages

↓

Components

↓

Services

↓

Firebase

Layer di atas tidak boleh mengakses layer di bawah secara sembarangan.

---

# 10. Future Scalability

Project dirancang agar mudah ditambah:

Language baru

AI baru

Game baru

Course baru

Admin Panel

Premium Feature

Tanpa mengubah struktur dasar.