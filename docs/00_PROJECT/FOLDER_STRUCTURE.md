# Folder Structure

---

# Root Folder

```
English-Mate-AI/

assets/
data/
docs/
src/

index.html
README.md
```

---

# assets

Berisi:

- gambar
- icon
- audio
- video
- font

Tidak boleh menyimpan JavaScript.

---

# docs

Berisi seluruh dokumentasi project.

Tidak boleh menyimpan source code.

---

# data

Berisi data JSON lokal.

Contoh:

vocabulary.json

grammar.json

quiz.json

---

# src

Seluruh source code berada di sini.

---

# src/core

Berisi logika utama aplikasi.

Contoh:

router.js

config.js

theme-manager.js

storage.js

utilities.js

auth-manager.js

---

# src/components

Semua UI Component.

Satu komponen = satu folder.

Contoh:

button/

card/

loader/

toast/

modal/

avatar/

dialog/

---

# src/pages

Setiap halaman aplikasi.

Contoh:

dashboard/

grammar/

vocabulary/

quiz/

profile/

settings/

---

# src/services

Semua komunikasi API.

Gemini

Firebase

Dictionary API

Translation API

---

# src/firebase

Konfigurasi Firebase.

Authentication

Firestore

Storage

Messaging

Analytics

---

# src/css

CSS Global.

variables.css

reset.css

typography.css

main.css

theme.css

---

# Naming Convention

Folder

kebab-case

File

kebab-case

Variable

camelCase

Class

PascalCase

Constant

UPPER_CASE