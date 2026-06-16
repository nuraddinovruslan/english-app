# 📚 English Teacher — Telegram Mini App
### O'zbek tilida ingliz tili o'rgatish platformasi

---

## 🚀 Loyiha haqida

Bu **25 ta dars** o'z ichiga olgan, to'liq client-side ishlaydigan Telegram Mini App.  
Server, backend yoki hosting talab qilmaydi — hamma narsa **LocalStorage** da saqlanadi.

---

## 📁 Fayl tuzilmasi

```
english-app/
├── index.html      ← Asosiy HTML (kirish nuqtasi)
├── styles.css      ← Barcha stillar (dark/light mode)
├── lessons.js      ← 25 ta dars ma'lumotlari (O'zbek tilida)
├── app.js          ← Asosiy ilovaning mantig'i
└── README.md       ← Bu fayl
```

---

## 🔧 Telegram Mini App sozlash

### 1-qadam: Bot yaratish
1. Telegramda `@BotFather` ga o'ting
2. `/newbot` buyrug'ini yuboring
3. Bot nomini kiriting (masalan: `EnglishTeacherUzBot`)
4. Username kiriting (masalan: `english_teacher_uz_bot`)
5. **API tokenini** saqlang

### 2-qadam: Mini App (Web App) qo'shish

`@BotFather` ga quyidagi buyruqlarni yuboring:

```
/mybots
→ Botingizni tanlang
→ "Bot Settings"
→ "Menu Button"  yoki  "Configure Menu Button"
→ URL kiriting
```

### 3-qadam: Fayllarni hosting qilish

**Variant A: GitHub Pages (Bepul)**
1. GitHub.com da yangi repository oching
2. Barcha fayllarni yuklang (`index.html`, `styles.css`, `lessons.js`, `app.js`)
3. Settings → Pages → Source: `main` branch
4. URL olasiz: `https://username.github.io/repo-name/`

**Variant B: Netlify (Bepul)**
1. netlify.com ga kiring
2. "Add new site" → "Deploy manually"
3. Papkani drag & drop qiling
4. URL olasiz

**Variant C: Vercel (Bepul)**
1. vercel.com ga kiring
2. GitHub repo ni ulang
3. Avtomatik deploy bo'ladi

### 4-qadam: Bot ga URL berish

```
@BotFather da:
/setmenubutton
→ Botingizni tanlang
→ URL: https://your-site.netlify.app
→ Button text: 📚 Dars boshlash
```

### 5-qadam: Bot command (start) sozlash

```
/setcommands
→ Botingizni tanlang
→ start - 📚 Ingliz tili darslarini boshlash
→ help - ❓ Yordam
```

---

## ✅ Xususiyatlar

| Xususiyat | Tavsif |
|-----------|--------|
| 📚 25 ta dars | Boshlang'ich ingliz tili grammatikasi |
| 🇺🇿 O'zbek tili | Barcha tushuntirishlar o'zbek tilida |
| 🧑‍🏫 O'qituvchi uslubi | Har bir dars professional o'qituvchidek tushuntirilgan |
| 🎯 Interaktiv testlar | Har darsda 7 ta savol (MCQ + to'ldirish) |
| ⭐ Yulduz tizimi | Natijaga qarab 1-3 yulduz |
| 🔒 Dars bloki | Keyingi dars faqat oldingi dars tugagach ochiladi |
| 🌙 Dark/Light mode | Mavzu almashtirish |
| 💾 LocalStorage | Progress o'chirmaguningizcha saqlanadi |
| 🏆 Yutuqlar | 6 ta achievement badge |
| 🎊 Konfetti | Dars tugaganda animatsiya |
| 📱 Mobile-first | Telefonlar uchun optimallashtirilgan |

---

## 📖 Darslar ro'yxati

| # | Mavzu | Inglizcha |
|---|-------|-----------|
| 1 | Shaxs olmoshlari va To Be | Personal Pronouns, Present Simple (to be) |
| 2 | Ko'plik va A/AN | Plural Nouns, Uncountable Nouns, A/AN |
| 3 | Have got va Can | Have got, Can |
| 4 | Egalik (Possessives) | Possessives |
| 5 | There is / There are | There is, There are, Some/Any |
| 6 | Hozirgi Davom Zamoni | Present Continuous |
| 7 | Hozirgi Oddiy Zamon | Present Simple |
| 8 | Buyruq va Joy Predloglari | Imperatives, Prepositions of Place |
| 9 | Vaqt Predloglari | Prepositions of Time, How much/many |
| 10 | Going to va Infinitiv/Gerund | Going to, Infinitives/Gerund |
| 11 | Must / Have to / Shall / May | Modal Verbs |
| 12 | O'tgan Zamon: was/were | Past Simple (was, were) |
| 13 | O'tgan Zamon: had/could | Past Simple (had, could) |
| 14 | O'tgan Zamon (muntazam fe'llar) | Past Simple |
| 15 | Kelasi Oddiy Zamon | Future Simple (Will) |
| 16 | So'roq So'zlari | Question Words |
| 17 | Sifatlar | Adjectives |
| 18 | Ravishlar va Bog'lovchilar | Adverbs, And/Or/Because/But |
| 19 | Takrorlash Darsi | Progress Check |
| 20 | O'tgan Davom Zamoni | Past Continuous |
| 21 | Tugallangan Hozirgi Zamon | Present Perfect |
| 22 | Must / Don't Need To / Should | Obligation & Advice |
| 23 | Used To | Used To |
| 24 | There is/are/was/were | Present & Past There |
| 25 | Too / So am I / Neither do I | Agreement |

---

## 🛠️ Mahalliy sinash

Fayllarni brauzerda to'g'ridan-to'g'ri ochishingiz mumkin:

```bash
# Python bilan mahalliy server
cd english-app
python3 -m http.server 8080

# Brauzerda oching:
# http://localhost:8080
```

Yoki VS Code da **Live Server** extension ishlatishingiz mumkin.

---

## 🎨 Dizayn tizimi

| Element | Qiymat |
|---------|--------|
| Asosiy rang | `#6C63FF` (Indigo) |
| Yulduz rangi | `#FFB800` (Oltin) |
| Muvaffaqiyat | `#22C55E` (Yashil) |
| Xato | `#EF4444` (Qizil) |
| Shrift | Nunito + Space Grotesk |
| Border radius | 20px (karta), 12px (kichik) |

---

## 📞 Muammo bo'lsa

- **Telegram Mini App ishlamayapti** → URL HTTPS bo'lishi shart
- **Progress o'chib ketdi** → Brauzer LocalStorage ni tozalagan
- **Fayllar yuklanmayapti** → Barcha 4 fayl bir papkada bo'lishi kerak

---

*English Teacher App — O'zbek tilida ingliz tili o'rganish platformasi* 🇺🇿🇬🇧
