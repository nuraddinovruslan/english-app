// ============================================
// LESSONS DATA — 25 ta dars (O'zbek tilida)
// English Teacher Telegram Mini App
// ============================================

const LESSONS_DATA = [

  // ===== LESSON 1 =====
  {
    id: 1,
    title: "Shaxs olmoshlari va To Be",
    subtitle: "Personal Pronouns, Object Pronouns, Present Simple (to be)",
    emoji: "👤",
    color: "c1",
    sections: [
      {
        type: "teacher",
        text: "Salom! Men sizning ingliz tili o'qituvchingizman. Bugun biz eng muhim mavzudan boshlaymiz — 'Men', 'Sen', 'U' va 'bo'lmoq' fe'li. Bu asosiy mavzu, shuning uchun diqqat bilan kuzating!"
      },
      {
        type: "content",
        title: "📌 Shaxs Olmoshlari (Personal Pronouns)",
        body: `Ingliz tilida biz 'men', 'sen', 'u' o'rniga quyidagi so'zlarni ishlatamiz:`,
        table: {
          headers: ["O'zbek", "Inglizcha", "Misol"],
          rows: [
            ["Men", "I", "I am a student."],
            ["Sen", "You", "You are kind."],
            ["U (erkak)", "He", "He is my brother."],
            ["U (ayol)", "She", "She is beautiful."],
            ["U (narsa)", "It", "It is a cat."],
            ["Biz", "We", "We are friends."],
            ["Siz/Sizlar", "You", "You are students."],
            ["Ular", "They", "They are happy."]
          ]
        }
      },
      {
        type: "rule",
        title: "📏 TO BE fe'li (Present Simple)",
        text: `"To be" fe'li 3 ta shaklda ishlatiladi:\n\nI → AM\nHe / She / It → IS\nYou / We / They → ARE`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I am a doctor.", uz: "Men shifokorman." },
          { en: "She is my teacher.", uz: "U mening o'qituvchim." },
          { en: "They are students.", uz: "Ular o'quvchilar." },
          { en: "It is a big house.", uz: "Bu katta uy." },
          { en: "We are from Uzbekistan.", uz: "Biz O'zbekistondan." }
        ]
      },
      {
        type: "content",
        title: "🎯 Ob'ekt Olmoshlari (Object Pronouns)",
        body: `Ob'ekt olmoshlari gap oxirida, fe'ldan keyin keladi:`,
        table: {
          headers: ["Subject", "Object", "Misol"],
          rows: [
            ["I", "me", "He loves me."],
            ["You", "you", "I see you."],
            ["He", "him", "She calls him."],
            ["She", "her", "I like her."],
            ["It", "it", "Give it to me."],
            ["We", "us", "They help us."],
            ["They", "them", "I know them."]
          ]
        }
      },
      {
        type: "note",
        text: "Eslab qoling: 'I' har doim BOSH harf bilan yoziladi! 'i' deb yozish xato."
      },
      {
        type: "mistake",
        text: "❌ XATO: She are my friend. | ✅ TO'G'RI: She IS my friend."
      },
      {
        type: "pronun",
        text: "🔊 Talaffuz: 'I am' = 'Ay em' | 'She is' = 'Shi iz' | 'They are' = 'Dhey ar'"
      }
    ],
    quiz: [
      { type: "mcq", question: "_____ am a student.", options: ["He", "I", "She", "They"], answer: 1, explain: "'Am' faqat 'I' bilan ishlatiladi." },
      { type: "mcq", question: "She _____ my sister.", options: ["am", "are", "is", "be"], answer: 2, explain: "He/She/It bilan 'is' ishlatiladi." },
      { type: "mcq", question: "They _____ students.", options: ["is", "am", "are", "be"], answer: 2, explain: "They bilan 'are' ishlatiladi." },
      { type: "fill", question: "I love _____ (she → object pronoun).", answer: "her", explain: "'She' ning ob'ekt olmoshi 'her' dir." },
      { type: "mcq", question: "'Men o'quvchiman' inglizcha:", options: ["I are student.", "I is a student.", "I am a student.", "Me am student."], answer: 2, explain: "I bilan 'am' ishlatiladi va 'a' artiklini unutmaslik kerak." },
      { type: "mcq", question: "He called _____  (men).", options: ["I", "me", "my", "mine"], answer: 1, explain: "Fe'ldan keyin ob'ekt olmoshi 'me' ishlatiladi." },
      { type: "fill", question: "We _____ from Tashkent.", answer: "are", explain: "We bilan 'are' ishlatiladi." }
    ]
  },

  // ===== LESSON 2 =====
  {
    id: 2,
    title: "Ko'plik va A/AN",
    subtitle: "Plural Nouns, Uncountable Nouns, A / AN",
    emoji: "📦",
    color: "c2",
    sections: [
      {
        type: "teacher",
        text: "Bugun biz ot so'zlarini ko'plikka o'tkazishni va 'a/an' artikllarini o'rganamiz. Bu juda muhim — ingliz tilida deyarli har gapda kerak bo'ladi!"
      },
      {
        type: "content",
        title: "📌 Ko'plik shaklini hosil qilish",
        body: "Ko'pchilik otlarga shunchaki '-s' qo'shamiz:"
      },
      {
        type: "rule",
        title: "📏 Qoidalar",
        text: `1. Odatda: + S → cat → cats, book → books\n2. -s, -sh, -ch, -x, -z bilan tugasa: + ES → bus → buses, watch → watches\n3. -y bilan tugasa (undosh+y): y → ies → city → cities\n4. -f/-fe bilan tugasa: f → ves → leaf → leaves\n5. Noto'g'ri ko'pliklar: man→men, woman→women, child→children, mouse→mice`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "One book → Two books", uz: "Bitta kitob → Ikkita kitob" },
          { en: "One bus → Three buses", uz: "Bitta avtobus → Uchta avtobus" },
          { en: "One child → Many children", uz: "Bitta bola → Ko'p bolalar" },
          { en: "One man → Two men", uz: "Bir kishi → Ikki kishi" },
          { en: "One tooth → Many teeth", uz: "Bitta tish → Ko'p tishlar" }
        ]
      },
      {
        type: "content",
        title: "🔢 Sanalmaydigan otlar (Uncountable Nouns)",
        body: "Ba'zi otlar sonlanmaydi — ular doim birlik shaklda keladi:"
      },
      {
        type: "examples",
        title: "✏️ Sanalmaydigan otlar",
        items: [
          { en: "water, milk, juice, tea, coffee", uz: "suv, sut, sharbat, choy, qahva" },
          { en: "rice, bread, sugar, salt, flour", uz: "guruch, non, shakar, tuz, un" },
          { en: "money, information, advice, news", uz: "pul, ma'lumot, maslahat, yangilik" },
          { en: "music, love, happiness, time", uz: "musiqa, sevgi, baxt, vaqt" }
        ]
      },
      {
        type: "rule",
        title: "📏 A va AN qachon ishlatiladi?",
        text: `A → undosh tovush bilan boshlanadigan so'zdan oldin\n   Misol: a book, a car, a university ('yu' tovushi)\n\nAN → unli tovush (a, e, i, o, u) bilan boshlanadigan so'zdan oldin\n   Misol: an apple, an egg, an umbrella, an hour ('s' tovushi yo'q)`
      },
      {
        type: "note",
        text: "Eslab qoling: 'an hour' — 'h' aytilmaydi, shuning uchun 'an' ishlatiladi. 'a university' — 'yu' tovushi bilan boshlanadi, shuning uchun 'a' ishlatiladi!"
      },
      {
        type: "mistake",
        text: "❌ XATO: I have a informations. | ✅ TO'G'RI: I have information. (Sanalmaydigan ot)"
      }
    ],
    quiz: [
      { type: "mcq", question: "'Watch' ning ko'pligi:", options: ["watchs", "watches", "watchies", "watchen"], answer: 1, explain: "-ch bilan tugaganida +es qo'shamiz." },
      { type: "mcq", question: "___ apple a day keeps the doctor away.", options: ["A", "An", "The", "–"], answer: 1, explain: "'Apple' unli a bilan boshlangani uchun 'an' ishlatiladi." },
      { type: "mcq", question: "She has ___ umbrella.", options: ["a", "an", "the", "some"], answer: 1, explain: "'Umbrella' unli u bilan boshlangani uchun 'an' ishlatiladi." },
      { type: "fill", question: "One man, two _____.", answer: "men", explain: "'Man' ning noto'g'ri ko'pligi 'men' dir." },
      { type: "mcq", question: "Qaysi ot sanalmaydigan?", options: ["book", "water", "car", "chair"], answer: 1, explain: "'Water' (suv) sanalmaydigan ot — uni ko'plikka o'tkazib bo'lmaydi." },
      { type: "mcq", question: "I want ___ university degree.", options: ["an", "a", "–", "the"], answer: 1, explain: "'University' 'yu' tovushi bilan boshlangani uchun 'a' ishlatiladi." },
      { type: "fill", question: "Two _____ (child).", answer: "children", explain: "'Child' ning noto'g'ri ko'pligi 'children' dir." }
    ]
  },

  // ===== LESSON 3 =====
  {
    id: 3,
    title: "Have got va Can",
    subtitle: "Have got, Can",
    emoji: "💪",
    color: "c3",
    sections: [
      {
        type: "teacher",
        text: "Bugun 'have got' va 'can' so'zlarini o'rganamiz. 'Have got' — biror narsaga egalik bildiradi. 'Can' — qila olish qobiliyatini bildiradi. Keling, birga o'rganamiz!"
      },
      {
        type: "rule",
        title: "📏 HAVE GOT — Egalik",
        text: `Men ega: I have got = I've got\nU ega (erkak): He has got = He's got\nU ega (ayol): She has got = She's got\nBiz egamiz: We have got = We've got\nUlar ega: They have got = They've got\n\nSalbiy: haven't got / hasn't got\nSo'roq: Have you got...? / Has she got...?`
      },
      {
        type: "examples",
        title: "✏️ Have Got misollar",
        items: [
          { en: "I've got a new phone.", uz: "Menda yangi telefon bor." },
          { en: "She has got blue eyes.", uz: "Uning ko'zlari ko'k." },
          { en: "Have you got a pen?", uz: "Sizda ruchka bormi?" },
          { en: "He hasn't got a car.", uz: "Unda mashina yo'q." },
          { en: "They've got three children.", uz: "Ularda uchta bola bor." }
        ]
      },
      {
        type: "rule",
        title: "📏 CAN — Qila olish",
        text: `CAN barcha shaxslar uchun bir xil (o'zgarmaydi)!\n\nI can / You can / He can / She can / We can / They can\n\nSalbiy: cannot = can't\nSo'roq: Can you...? → Yes, I can. / No, I can't.`
      },
      {
        type: "examples",
        title: "✏️ Can misollar",
        items: [
          { en: "I can swim.", uz: "Men suza olaman." },
          { en: "She can speak English.", uz: "U ingliz tilida gapira oladi." },
          { en: "Can you drive a car?", uz: "Mashina haydashni bilasizmi?" },
          { en: "He can't cook.", uz: "U oshpazlik qila olmaydi." },
          { en: "We can help you.", uz: "Biz sizga yordam bera olamiz." }
        ]
      },
      {
        type: "note",
        text: "'Can' dan keyin fe'l doimo asl shaklda keladi (infinitive without 'to'). She can TO swim — XATO! She can swim — TO'G'RI!"
      },
      {
        type: "mistake",
        text: "❌ XATO: He have got a bike. | ✅ TO'G'RI: He HAS got a bike."
      },
      {
        type: "pronun",
        text: "🔊 Talaffuz: 'can' = 'kæn' | 'can't' = 'kaant' (a tovushi uzunroq) | 'have got' = 'hæv got'"
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ got a sister.", options: ["have", "has", "is", "can"], answer: 1, explain: "He/She/It bilan 'has got' ishlatiladi." },
      { type: "mcq", question: "I _____ play the guitar.", options: ["am", "have", "can", "got"], answer: 2, explain: "Qobiliyatni bildirish uchun 'can' ishlatiladi." },
      { type: "fill", question: "Have you got a car? Yes, I _____ got one.", answer: "have", explain: "So'rovga javob: 'Yes, I have got' yoki 'Yes, I have'." },
      { type: "mcq", question: "He can _____ English.", options: ["speaks", "speaking", "speak", "spoke"], answer: 2, explain: "'Can' dan keyin fe'l asl shaklda keladi." },
      { type: "mcq", question: "They _____ got a big house.", options: ["has", "have", "is", "are"], answer: 1, explain: "They bilan 'have got' ishlatiladi." },
      { type: "fill", question: "She _____ swim. (qila olmaydi)", answer: "can't", explain: "Salbiy shakl: can't yoki cannot." },
      { type: "mcq", question: "_____ you got a pencil?", options: ["Has", "Is", "Have", "Can"], answer: 2, explain: "So'roq shaklida: Have you got...?" }
    ]
  },

  // ===== LESSON 4 =====
  {
    id: 4,
    title: "Egalik (Possessives)",
    subtitle: "Possessives",
    emoji: "🏠",
    color: "c4",
    sections: [
      {
        type: "teacher",
        text: "Bugun 'mening', 'sening', 'uning' kabi egalik olmoshlarini o'rganamiz. Bu juda oddiy va qiziqarli mavzu!"
      },
      {
        type: "content",
        title: "📌 Egalik Olmoshlari",
        body: "Egalik olmoshlari ikki turga bo'linadi: Adjective (ot oldidan) va Pronoun (ot o'rniga).",
        table: {
          headers: ["Shaxs", "Adjective", "Pronoun"],
          rows: [
            ["I", "my (mening)", "mine (meniki)"],
            ["You", "your (sening)", "yours (seniki)"],
            ["He", "his (uning)", "his (uniki)"],
            ["She", "her (uning)", "hers (uniki)"],
            ["It", "its (uning)", "–"],
            ["We", "our (bizning)", "ours (bizniki)"],
            ["They", "their (ularning)", "theirs (ularniki)"]
          ]
        }
      },
      {
        type: "examples",
        title: "✏️ Misollar (Adjective — ot oldidan)",
        items: [
          { en: "This is my book.", uz: "Bu mening kitobim." },
          { en: "What is your name?", uz: "Ismingiz nima?" },
          { en: "His car is red.", uz: "Uning mashinasi qizil." },
          { en: "Her bag is big.", uz: "Uning sumkasi katta." },
          { en: "Our house is old.", uz: "Bizning uyimiz eski." }
        ]
      },
      {
        type: "examples",
        title: "✏️ Misollar (Pronoun — ot o'rnida)",
        items: [
          { en: "This book is mine.", uz: "Bu kitob meniki." },
          { en: "That car is yours.", uz: "U mashina seniki." },
          { en: "The bag is hers.", uz: "Sumka uniki (ayol)." },
          { en: "The house is ours.", uz: "Uy bizniki." }
        ]
      },
      {
        type: "rule",
        title: "📏 Apostrophe 's — kimniki?",
        text: `Kimga tegishli ekanini ko'rsatish uchun 's ishlatiladi:\n\nAli's book → Alining kitobi\nmy sister's car → singlimning mashinasi\nthe teacher's pen → o'qituvchining ruchnkasi`
      },
      {
        type: "note",
        text: "ITS va IT'S — FARQI BOR! 'Its' = uning (egalik). 'It's' = It is (qisqartma). Misol: The dog lost its bone. (uning suyagi) vs It's a dog. (bu itdir)"
      },
      {
        type: "mistake",
        text: "❌ XATO: This is my mothers car. | ✅ TO'G'RI: This is my mother's car."
      }
    ],
    quiz: [
      { type: "mcq", question: "This is _____ pen. (men uchun)", options: ["me", "my", "mine", "I"], answer: 1, explain: "Ot oldidan 'my' ishlatiladi." },
      { type: "mcq", question: "The red car is _____. (seniki)", options: ["your", "you", "yours", "her"], answer: 2, explain: "Ot o'rnida 'yours' ishlatiladi." },
      { type: "fill", question: "Kamol_____ book is interesting. (Kamolga tegishli)", answer: "Kamol's", explain: "Egalikni ko'rsatish uchun 's qo'shamiz." },
      { type: "mcq", question: "She gave me _____ phone number. (uniki-ayol)", options: ["his", "her", "hers", "its"], answer: 1, explain: "Ayol uchun ot oldida 'her' ishlatiladi." },
      { type: "mcq", question: "_____ house is near the school. (bizning)", options: ["Us", "We", "Our", "Ours"], answer: 2, explain: "Ot oldida 'our' ishlatiladi." },
      { type: "mcq", question: "'It's a cat' — bu yerda 'it's' nimani anglatadi?", options: ["uning", "It is", "It has", "its"], answer: 1, explain: "'It's' = 'It is' ning qisqartirilgan shakli." },
      { type: "fill", question: "The cat lost _____ tail.", answer: "its", explain: "'Its' = egalik olmoshi (uning), apostrof yo'q." }
    ]
  },

  // ===== LESSON 5 =====
  {
    id: 5,
    title: "There is / There are",
    subtitle: "There is, There are, Some / Any",
    emoji: "🏙️",
    color: "c5",
    sections: [
      {
        type: "teacher",
        text: "Bugun 'Uyda televizor bor' yoki 'Ko'chada mashinalar yo'q' kabi gaplarni inglizcha qanday aytishni o'rganamiz. Bu 'there is/are' tuzilmasi bilan amalga oshiriladi!"
      },
      {
        type: "rule",
        title: "📏 THERE IS va THERE ARE",
        text: `THERE IS → birlik ot uchun\nTHERE ARE → ko'plik ot uchun\n\nSalbiy: There isn't / There aren't\nSo'roq: Is there...? / Are there...?\nJavob: Yes, there is/are. | No, there isn't/aren't.`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "There is a TV in the room.", uz: "Xonada televizor bor." },
          { en: "There are many students in class.", uz: "Sinfda ko'p o'quvchilar bor." },
          { en: "There isn't a park here.", uz: "Bu yerda park yo'q." },
          { en: "Is there a hospital near here?", uz: "Bu yerda kasalxona bormi?" },
          { en: "Are there any buses?", uz: "Avtobus bormi?" }
        ]
      },
      {
        type: "rule",
        title: "📏 SOME va ANY",
        text: `SOME → musbat gapta (aniq miqdor)\n   There are some apples. (Bir nechta olma bor.)\n\nANY → salbiy gap va so'roqlarda\n   There aren't any apples. (Olma yo'q.)\n   Are there any apples? (Olma bormi?)\n\nIstisno: Taklif va so'rovlarda SOME ishlatiladi:\n   Would you like some tea? (Choy ichasizmi?)"`
      },
      {
        type: "examples",
        title: "✏️ Some / Any misollar",
        items: [
          { en: "There are some books on the table.", uz: "Stolda bir nechta kitob bor." },
          { en: "Is there any milk in the fridge?", uz: "Muzlatgichda sut bormi?" },
          { en: "There isn't any sugar.", uz: "Shakar yo'q." },
          { en: "Can I have some water?", uz: "Bir oz suv bera olasizmi?" },
          { en: "There are some children in the park.", uz: "Parkda bir nechta bola bor." }
        ]
      },
      {
        type: "note",
        text: "Eslab qoling: 'There is' va 'There are' boshidagi 'There' joy bildirmaydi! 'There is' = 'bor' demakdir."
      },
      {
        type: "mistake",
        text: "❌ XATO: There are a cat. | ✅ TO'G'RI: There IS a cat. (birlik)"
      }
    ],
    quiz: [
      { type: "mcq", question: "_____ a book on the desk.", options: ["There are", "There is", "There has", "It is"], answer: 1, explain: "Birlik ot bilan 'There is' ishlatiladi." },
      { type: "mcq", question: "There _____ many people in the street.", options: ["is", "am", "are", "has"], answer: 2, explain: "Ko'plik ot bilan 'There are' ishlatiladi." },
      { type: "mcq", question: "Are there _____ shops here?", options: ["some", "any", "a", "an"], answer: 1, explain: "So'roqda 'any' ishlatiladi." },
      { type: "fill", question: "There _____ any milk in the glass.", answer: "isn't", explain: "Salbiy: there isn't (birlik) yoki there aren't (ko'plik)." },
      { type: "mcq", question: "I have _____ money. (oz miqdorda, musbat gap)", options: ["any", "a", "some", "an"], answer: 2, explain: "Musbat gapda 'some' ishlatiladi." },
      { type: "mcq", question: "Is there _____ hospital near here?", options: ["some", "any", "a", "an"], answer: 2, explain: "So'roqda 'any' ishlatiladi, birlikda 'a' ham bo'lishi mumkin. Bu yerda 'a' to'g'riroq." },
      { type: "fill", question: "There _____ three windows in my room.", answer: "are", explain: "Ko'plik (three windows) bilan 'are' ishlatiladi." }
    ]
  },

  // ===== LESSON 6 =====
  {
    id: 6,
    title: "Hozirgi Davom Zamoni",
    subtitle: "Present Continuous",
    emoji: "🏃",
    color: "c6",
    sections: [
      {
        type: "teacher",
        text: "Agar siz hozir biror ish qilayotgan bo'lsangiz, inglizcha qanday aytasiz? 'Men hozir kitob o'qiyapman' — buni aytish uchun Present Continuous zamonini ishlatamiz!"
      },
      {
        type: "rule",
        title: "📏 Present Continuous tuzilishi",
        text: `Ijobiy: Subject + am/is/are + V-ing\nSalbiy: Subject + am/is/are + NOT + V-ing\nSo'roq: Am/Is/Are + Subject + V-ing?\n\nMisol:\nI am reading. (Men o'qiyapman.)\nShe is not sleeping. (U uxlamayapti.)\nAre they playing? (Ular o'ynashyaptimi?)`
      },
      {
        type: "content",
        title: "📝 -ING qo'shish qoidalari",
        body: "Fe'lga -ing qo'shganda e'tibor bering:",
        table: {
          headers: ["Holat", "Qoida", "Misol"],
          rows: [
            ["Odatda", "+ing", "read → reading"],
            ["E bilan tugasa", "e o'chirib +ing", "make → making"],
            ["Qisqa+undosh", "undosh ikkilanib +ing", "run → running, sit → sitting"],
            ["ie bilan tugasa", "ie→y +ing", "lie → lying, die → dying"]
          ]
        }
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I am eating lunch right now.", uz: "Men hozir tushlik yeyapman." },
          { en: "She is talking on the phone.", uz: "U telefonda gaplashyapti." },
          { en: "They are watching TV.", uz: "Ular televizor ko'ryapti." },
          { en: "Is he coming to the party?", uz: "U bayramga kelayaptimi?" },
          { en: "We aren't working today.", uz: "Biz bugun ishlamayapmiz." }
        ]
      },
      {
        type: "content",
        title: "⏰ Qachon ishlatiladi?",
        body: "These signals (these words) often go with Present Continuous:"
      },
      {
        type: "examples",
        title: "✏️ Vaqt belgilari",
        items: [
          { en: "now, right now", uz: "hozir, ayni hozir" },
          { en: "at the moment", uz: "shu lahzada" },
          { en: "Look! Listen!", uz: "Qarang! Eshiting!" },
          { en: "today, this week", uz: "bugun, bu hafta" }
        ]
      },
      {
        type: "note",
        text: "Ba'zi fe'llar Present Continuous bilan ishlatilmaydi: like, love, hate, know, understand, want, need, believe. ❌ I am knowing you. ✅ I know you."
      },
      {
        type: "mistake",
        text: "❌ XATO: She is run. | ✅ TO'G'RI: She is running. (undosh ikkilanadi)"
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ (read) a book now.", options: ["reads", "is reading", "read", "reading"], answer: 1, explain: "Hozir bo'layotgan ish: is + V-ing." },
      { type: "mcq", question: "They _____ (not play) football.", options: ["aren't playing", "isn't playing", "not playing", "don't playing"], answer: 0, explain: "They bilan 'aren't' ishlatiladi." },
      { type: "fill", question: "I am _____ (write) a letter.", answer: "writing", explain: "'Write' → e o'chirib + ing = writing." },
      { type: "mcq", question: "_____ he sleeping?", options: ["Is", "Are", "Am", "Do"], answer: 0, explain: "He/She/It bilan 'Is' ishlatiladi." },
      { type: "mcq", question: "Look! The baby _____.", options: ["is smile", "smiles", "is smiling", "smiling"], answer: 2, explain: "'Look!' — Present Continuous belgisi. is + smiling." },
      { type: "fill", question: "We _____ (sit) in the park.", answer: "are sitting", explain: "We bilan 'are' + sitting (t ikkilanadi)." },
      { type: "mcq", question: "❌ Qaysi gap NOTO'G'RI?", options: ["She is running.", "I am knowing him.", "They are eating.", "He is coming."], answer: 1, explain: "'Know' stativ fe'l — Present Continuous bilan ishlatilmaydi." }
    ]
  },

  // ===== LESSON 7 =====
  {
    id: 7,
    title: "Hozirgi Oddiy Zamon",
    subtitle: "Present Simple",
    emoji: "☀️",
    color: "c7",
    sections: [
      {
        type: "teacher",
        text: "Har doim sodir bo'ladigan ishlarni, odatlarni va haqiqatlarni aytish uchun Present Simple zamonini ishlatamiz. Masalan: 'Men har kuni maktabga boraman.'"
      },
      {
        type: "rule",
        title: "📏 Present Simple tuzilishi",
        text: `Ijobiy:\n  I/You/We/They + V (asl shakl)\n  He/She/It + V + S/ES\n\nSalbiy:\n  I/You/We/They + don't + V\n  He/She/It + doesn't + V\n\nSo'roq:\n  Do I/you/we/they + V?\n  Does he/she/it + V?`
      },
      {
        type: "content",
        title: "📝 He/She/It uchun -S/-ES qoidalar",
        body: "3-shaxs birlikda fe'lga qo'shimcha qo'shamiz:",
        table: {
          headers: ["Holat", "Qoida", "Misol"],
          rows: [
            ["Odatda", "+s", "work → works"],
            ["-s,-sh,-ch,-x,-o", "+es", "watch → watches, go → goes"],
            ["-y (undosh+y)", "y → ies", "study → studies, fly → flies"],
            ["have", "o'zgaradi", "have → has"]
          ]
        }
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I eat breakfast every morning.", uz: "Men har ertalab nonushta qilaman." },
          { en: "She works in a hospital.", uz: "U kasalxonada ishlaydi." },
          { en: "He doesn't like coffee.", uz: "U qahvani yoqtirmaydi." },
          { en: "Do they speak English?", uz: "Ular inglizcha gapirishadimi?" },
          { en: "The sun rises in the east.", uz: "Quyosh sharqdan chiqadi." }
        ]
      },
      {
        type: "content",
        title: "⏰ Vaqt belgilari",
        body: "Present Simple bilan ko'p ishlatiladigan so'zlar:"
      },
      {
        type: "examples",
        title: "✏️ Vaqt belgilari",
        items: [
          { en: "every day/week/month/year", uz: "har kuni/hafta/oy/yil" },
          { en: "always, usually, often, sometimes, rarely, never", uz: "doim, odatda, tez-tez, ba'zan, kamdan-kam, hech qachon" },
          { en: "in the morning/evening", uz: "ertalab/kechqurun" }
        ]
      },
      {
        type: "note",
        text: "Chastotlik ravishlar (always, usually, often...) fe'ldan OLDIN, 'to be' dan keyin keladi: She always eats breakfast. / He is always late."
      },
      {
        type: "mistake",
        text: "❌ XATO: She don't work. | ✅ TO'G'RI: She DOESN'T work. (He/She/It bilan doesn't)"
      }
    ],
    quiz: [
      { type: "mcq", question: "He _____ (work) in a bank.", options: ["work", "working", "works", "worked"], answer: 2, explain: "He bilan 3-shaxs: works." },
      { type: "mcq", question: "She _____ (not eat) meat.", options: ["don't eat", "doesn't eats", "doesn't eat", "isn't eat"], answer: 2, explain: "She bilan salbiy: doesn't + asl shakl." },
      { type: "fill", question: "_____ they live in Tashkent?", answer: "Do", explain: "I/You/We/They bilan so'roqda 'Do' ishlatiladi." },
      { type: "mcq", question: "'Study' — She _____ hard.", options: ["studys", "studies", "study", "studyes"], answer: 1, explain: "Undosh+y → ies: study → studies." },
      { type: "mcq", question: "I _____ (play) football every weekend.", options: ["plays", "playing", "play", "am play"], answer: 2, explain: "I bilan qo'shimcha qo'shilmaydi." },
      { type: "fill", question: "_____ she speak French? Yes, she _____.", answer: "Does / does", explain: "She bilan so'roqda 'Does'. Javob: Yes, she does." },
      { type: "mcq", question: "Qaysi gap TO'G'RI?", options: ["He don't likes music.", "She doesn't likes it.", "They doesn't eat.", "He never eats fast food."], answer: 3, explain: "'He never eats' — to'g'ri tuzilish." }
    ]
  },

  // ===== LESSON 8 =====
  {
    id: 8,
    title: "Buyruq va Joy Predloglari",
    subtitle: "Imperatives, Prepositions of Place",
    emoji: "📍",
    color: "c8",
    sections: [
      {
        type: "teacher",
        text: "Bugun 'Turing!', 'O'tiring!', 'Eshikni oching!' kabi buyruq gaplarni va 'Kitob stolning ustida', 'Mushuk divanning ostida' kabi joy predloglarini o'rganamiz!"
      },
      {
        type: "rule",
        title: "📏 Buyruq gaplar (Imperatives)",
        text: `Ijobiy buyruq: Fe'l (asl shaklda) + ...\n  Open the door! → Eshikni oching!\n  Sit down! → O'tiring!\n\nSalbiy buyruq: Don't + Fe'l + ...\n  Don't talk! → Gapirmang!\n  Don't be late! → Kech qolmang!\n\nIltimos shakli: Please + buyruq\n  Please be quiet. → Iltimos, jim bo'ling.`
      },
      {
        type: "examples",
        title: "✏️ Buyruq gaplar",
        items: [
          { en: "Open your books!", uz: "Kitoblaringizni oching!" },
          { en: "Don't run in the corridor!", uz: "Yo'lakda yugurmang!" },
          { en: "Please help me.", uz: "Iltimos, yordam bering." },
          { en: "Turn left at the traffic light.", uz: "Svetofordami chapga burilin." },
          { en: "Don't touch that!", uz: "U narsaga tegmang!" }
        ]
      },
      {
        type: "rule",
        title: "📏 Joy Predloglari (Prepositions of Place)",
        text: `in → ichida: in the box, in the room\non → ustida: on the table, on the wall\nunder → ostida: under the bed\nnext to → yonida: next to the door\nbehind → ortida: behind the tree\nin front of → oldida: in front of the school\nbetween → o'rtasida: between the chairs\nnear → yaqinida: near the window\nopposite → qarama-qarshisida: opposite the bank`
      },
      {
        type: "examples",
        title: "✏️ Joy predloglari misollari",
        items: [
          { en: "The book is on the table.", uz: "Kitob stolning ustida." },
          { en: "The cat is under the chair.", uz: "Mushuk stulning ostida." },
          { en: "The bank is next to the post office.", uz: "Bank pochta yonida." },
          { en: "There is a park in front of my house.", uz: "Uyim oldida park bor." },
          { en: "The school is between the hospital and the bank.", uz: "Maktab kasalxona va bank o'rtasida." }
        ]
      },
      {
        type: "note",
        text: "Eslab qoling: 'in' — yopiq joy ichida; 'on' — yuzada; 'at' — aniq nuqtada (at school, at home, at the bus stop)"
      },
      {
        type: "pronun",
        text: "🔊 Don't = 'downt' | next to = 'nekst tu' | between = 'bitwiin'"
      }
    ],
    quiz: [
      { type: "mcq", question: "_____ the door, please!", options: ["Opens", "Opening", "Open", "Opened"], answer: 2, explain: "Buyruq gapda fe'l asl shaklda keladi." },
      { type: "mcq", question: "_____ talk in class!", options: ["Not", "No", "Don't", "Doesn't"], answer: 2, explain: "Salbiy buyruq: Don't + fe'l." },
      { type: "mcq", question: "The keys are _____ the table.", options: ["in", "on", "under", "at"], answer: 1, explain: "Yuzada turgan narsa uchun 'on' ishlatiladi." },
      { type: "fill", question: "The cat is _____ the sofa. (ostida)", answer: "under", explain: "'Under' = ostida." },
      { type: "mcq", question: "She lives _____ London.", options: ["on", "at", "in", "next to"], answer: 2, explain: "Shahar va mamlakat nomlarida 'in' ishlatiladi." },
      { type: "mcq", question: "The school is _____ the hospital. (qarama-qarshi)", options: ["behind", "opposite", "between", "under"], answer: 1, explain: "'Opposite' = qarama-qarshisida." },
      { type: "fill", question: "Please _____ quiet! (jim bo'l)", answer: "be", explain: "Buyruq shaklida: be quiet! (to be → be)" }
    ]
  },

  // ===== LESSON 9 =====
  {
    id: 9,
    title: "Vaqt Predloglari va How much/many",
    subtitle: "Prepositions of Time, How much, How many",
    emoji: "⏰",
    color: "c9",
    sections: [
      {
        type: "teacher",
        text: "Bugun 'soat 3 da', 'dushanbada', 'yanvarda' kabi vaqtni ifodalash va 'qancha' so'rashni o'rganamiz. AT, ON, IN — bu uchta so'z juda muhim!"
      },
      {
        type: "rule",
        title: "📏 Vaqt Predloglari: AT, ON, IN",
        text: `AT → aniq vaqt: at 3 o'clock, at noon, at night, at the weekend\n\nON → kun: on Monday, on Friday, on 25 December, on my birthday\n\nIN → uzoqroq davr:\n  in January (oyda)\n  in summer (faslda)\n  in 2024 (yilda)\n  in the morning/afternoon/evening`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "The class starts at 9 o'clock.", uz: "Dars soat 9 da boshlanadi." },
          { en: "I was born on 15 March.", uz: "Men 15 martda tug'ilganman." },
          { en: "We go on holiday in summer.", uz: "Biz yozda dam olishga boramiz." },
          { en: "The shops close at night.", uz: "Do'konlar kechasi yopiladi." },
          { en: "I study in the morning.", uz: "Men ertalab o'qiyman." }
        ]
      },
      {
        type: "rule",
        title: "📏 HOW MUCH va HOW MANY",
        text: `HOW MANY → sanal(adigan) otlar bilan\n  How many books do you have? → Nechta kitobingiz bor?\n\nHOW MUCH → sanal(maydigan) otlar bilan\n  How much water do you drink? → Qancha suv ichasiz?\n\nNarxni so'rash:\n  How much is this? → Bu qancha turadi?\n  How much are these shoes? → Bu poyabzal qancha?`
      },
      {
        type: "examples",
        title: "✏️ How much / How many",
        items: [
          { en: "How many students are in the class?", uz: "Sinfda nechta o'quvchi bor?" },
          { en: "How much does this cost?", uz: "Bu qancha turadi?" },
          { en: "How many languages do you speak?", uz: "Nechta tilda gaplashesiz?" },
          { en: "How much time do we have?", uz: "Qancha vaqtimiz bor?" }
        ]
      },
      {
        type: "note",
        text: "Foydali ibora: How long does it take? = Qancha vaqt ketadi? | It takes 10 minutes. = 10 daqiqa ketadi."
      },
      {
        type: "mistake",
        text: "❌ XATO: How many water do you drink? | ✅ TO'G'RI: How MUCH water do you drink? (water — sanalmaydigan)"
      }
    ],
    quiz: [
      { type: "mcq", question: "I wake up _____ 7 o'clock.", options: ["in", "on", "at", "by"], answer: 2, explain: "Aniq soat uchun 'at' ishlatiladi." },
      { type: "mcq", question: "My birthday is _____ June.", options: ["at", "on", "in", "by"], answer: 2, explain: "Oy uchun 'in' ishlatiladi." },
      { type: "mcq", question: "We have school _____ Monday.", options: ["at", "in", "on", "by"], answer: 2, explain: "Kun nomi uchun 'on' ishlatiladi." },
      { type: "fill", question: "How _____ milk is in the fridge? (qancha)", answer: "much", explain: "'Milk' sanalmaydigan ot, shuning uchun 'much'." },
      { type: "mcq", question: "How _____ people came to the party?", options: ["much", "many", "long", "often"], answer: 1, explain: "'People' sanaladigan, shuning uchun 'many'." },
      { type: "mcq", question: "She studies _____ the evening.", options: ["at", "on", "in", "by"], answer: 2, explain: "Kun qismlari (morning/afternoon/evening) uchun 'in'." },
      { type: "fill", question: "How much _____ this bag? (qancha turadi)", answer: "is", explain: "Narx so'rashda: How much IS this?" }
    ]
  },

  // ===== LESSON 10 =====
  {
    id: 10,
    title: "Going to va Infinitiv/Gerund",
    subtitle: "Going to, Infinitives / Gerund",
    emoji: "🎯",
    color: "c0",
    sections: [
      {
        type: "teacher",
        text: "Kelgusi rejalarni va niyatlarni qanday aytamiz? 'Going to' yordamida! Shuningdek, ba'zi fe'llar 'to + fe'l' bilan, ba'zilari '-ing' bilan ishlatiladi — buni ham o'rganamiz!"
      },
      {
        type: "rule",
        title: "📏 GOING TO — Rejalar va Niyatlar",
        text: `Subject + am/is/are + going to + V\n\nMisol:\n  I am going to study. → Men o'qimoqchiman.\n  She is going to travel. → U sayohat qilmoqchi.\n  They aren't going to come. → Ular kelmoqchi emas.\n  Are you going to eat? → Yemoqchimisiz?`
      },
      {
        type: "examples",
        title: "✏️ Going to misollar",
        items: [
          { en: "I'm going to buy a new phone.", uz: "Men yangi telefon sotib olmoqchiman." },
          { en: "She's going to be a doctor.", uz: "U shifor bo'lmoqchi." },
          { en: "We're going to visit London.", uz: "Biz Londonni ziyorat qilmoqchimiz." },
          { en: "It's going to rain today.", uz: "Bugun yomg'ir yog'adi (belgi bor)." },
          { en: "Are you going to call him?", uz: "Unga qo'ng'iroq qilmoqchimisiz?" }
        ]
      },
      {
        type: "rule",
        title: "📏 Infinitiv (TO + V)",
        text: `Quyidagi fe'llardan keyin TO + fe'l ishlatiladi:\nwant, need, would like, plan, hope, decide, try, learn, afford, agree, refuse\n\nMisol: I want to sleep. She decided to leave.`
      },
      {
        type: "rule",
        title: "📏 Gerund (V + ING)",
        text: `Quyidagi fe'llardan keyin -ING ishlatiladi:\nlike, love, enjoy, hate, don't mind, finish, stop, avoid, suggest\n\nMisol: I enjoy reading. She stopped smoking.`
      },
      {
        type: "examples",
        title: "✏️ Infinitiv vs Gerund",
        items: [
          { en: "I want to learn English.", uz: "Men ingliz tilini o'rganmoqchiman." },
          { en: "He enjoys playing football.", uz: "U futbol o'ynashni yoqtiradi." },
          { en: "She decided to move to London.", uz: "U Londonga ko'chishga qaror qildi." },
          { en: "I love swimming in the sea.", uz: "Men dengizda suzishni yaxshi ko'raman." },
          { en: "He stopped eating junk food.", uz: "U keraksiz oziq-ovqat yeyishni to'xtatdi." }
        ]
      },
      {
        type: "note",
        text: "Ba'zi fe'llar ikkalasi bilan ham ishlatiladi, lekin ma'nosi o'zgaradi: Stop to smoke = To'xtab sigareta chekmoq. Stop smoking = Sigareta chekishni to'xtatmoq."
      }
    ],
    quiz: [
      { type: "mcq", question: "I _____ visit my family tomorrow.", options: ["am going to", "is going to", "are going to", "be going to"], answer: 0, explain: "I bilan 'am going to' ishlatiladi." },
      { type: "mcq", question: "She wants _____ a doctor.", options: ["be", "to be", "being", "been"], answer: 1, explain: "'Want' dan keyin 'to + fe'l' ishlatiladi." },
      { type: "mcq", question: "I enjoy _____ music.", options: ["listen", "to listen", "listened", "listening"], answer: 3, explain: "'Enjoy' dan keyin gerund (-ing) ishlatiladi." },
      { type: "fill", question: "He is going _____ buy a car.", answer: "to", explain: "'Going to' tuzilmasi: going + to + fe'l." },
      { type: "mcq", question: "They decided _____ the project.", options: ["finishing", "to finish", "finish", "finished"], answer: 1, explain: "'Decide' dan keyin 'to + fe'l'." },
      { type: "mcq", question: "_____ it going to snow?", options: ["Are", "Is", "Am", "Does"], answer: 1, explain: "'It' bilan 'Is going to' ishlatiladi." },
      { type: "fill", question: "She loves _____ (dance).", answer: "dancing", explain: "'Love' dan keyin -ing: dancing." }
    ]
  },

  // ===== LESSON 11 =====
  {
    id: 11,
    title: "Must / Have to / Shall / May",
    subtitle: "Modal Verbs",
    emoji: "⚖️",
    color: "c1",
    sections: [
      {
        type: "teacher",
        text: "Bugun 'kerak', 'majbur', 'ehtimol' kabi ma'nolarni inglizcha qanday ifodalashni o'rganamiz. Modal fe'llar — ingliz tilining juda muhim qismi!"
      },
      {
        type: "rule",
        title: "📏 MUST — Majburiyat (ichki)",
        text: `MUST + V (asl shakl)\nI must study. → Men o'qishim kerak (o'zim bilaman).\nYou must be careful. → Ehtiyot bo'lishingiz kerak.\nMUST NOT (mustn't) → Taqiqlash\nYou mustn't smoke here. → Bu yerda chekish mumkin emas.`
      },
      {
        type: "rule",
        title: "📏 HAVE TO — Majburiyat (tashqi)",
        text: `I/You/We/They have to + V\nHe/She/It has to + V\nSalbiy: don't/doesn't have to (majburiy emas)\n\nI have to wear a uniform. → Forma kiyishim shart (qoida shunday).\nShe has to work on Saturdays. → U shanbalari ishlaydi (shart).\nYou don't have to come. → Kelishingiz shart emas.`
      },
      {
        type: "rule",
        title: "📏 SHALL / MAY",
        text: `SHALL → Taklif yoki takliflar (rasmiy)\n  Shall I open the window? → Derazani ochaymi?\n  Shall we go? → Ketaylikmi?\n\nMAY → Ruxsat so'rash yoki ehtimol\n  May I come in? → Kirsam maylimi?\n  It may rain. → Yomg'ir yog'ishi mumkin.`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I must finish this today.", uz: "Men buni bugun tugatishim kerak." },
          { en: "She has to take medicine.", uz: "U dori ichishi kerak." },
          { en: "You mustn't park here.", uz: "Bu yerda to'xtash mumkin emas." },
          { en: "You don't have to pay.", uz: "To'lashingiz shart emas." },
          { en: "May I use your phone?", uz: "Telefoningizdan foydalansam maylimi?" }
        ]
      },
      {
        type: "note",
        text: "MUST vs HAVE TO farqi: 'I must study' = o'zim bilaman, kerak. 'I have to study' = o'qituvchi/ota-ona aytdi, tashqi majburiyat."
      },
      {
        type: "mistake",
        text: "❌ XATO: She must to go. | ✅ TO'G'RI: She must go. (Modal fe'ldan keyin TO ishlatilmaydi!)"
      }
    ],
    quiz: [
      { type: "mcq", question: "You _____ eat in class. (taqiq)", options: ["must", "mustn't", "may", "shall"], answer: 1, explain: "'Mustn't' = taqiqlash." },
      { type: "mcq", question: "She _____ wear a uniform at school. (tashqi majburiyat)", options: ["must", "has to", "may", "shall"], answer: 1, explain: "Tashqi majburiyat uchun 'has to' (she bilan)." },
      { type: "mcq", question: "You _____ come if you don't want to. (majburiy emas)", options: ["mustn't", "don't have to", "can't", "shall not"], answer: 1, explain: "'Don't have to' = majburiy emas." },
      { type: "fill", question: "_____ I sit here? (ruxsat so'rash)", answer: "May", explain: "'May I...?' = ruxsat so'rash." },
      { type: "mcq", question: "Modal fe'ldan keyin qaysi shakl ishlatiladi?", options: ["to + V", "V-ing", "V-ed", "V (asl shakl)"], answer: 3, explain: "Modal fe'ldan keyin fe'l asl shaklda keladi." },
      { type: "mcq", question: "Shall we _____ a taxi?", options: ["to take", "taking", "take", "takes"], answer: 2, explain: "'Shall' dan keyin fe'l asl shaklda." },
      { type: "fill", question: "He has _____ work on Sundays.", answer: "to", explain: "'Have to' tuzilmasi: have/has + to + fe'l." }
    ]
  },

  // ===== LESSON 12 =====
  {
    id: 12,
    title: "O'tgan Zamon: was/were",
    subtitle: "Past Simple (was, were)",
    emoji: "📅",
    color: "c2",
    sections: [
      {
        type: "teacher",
        text: "Kecha, o'tgan hafta, yil bo'lib o'tgan voqealarni aytish uchun Past Simple zamonini ishlatamiz. Bugun 'was' va 'were' bilan boshlaymiz!"
      },
      {
        type: "rule",
        title: "📏 WAS va WERE",
        text: `WAS → I, He, She, It bilan\nWERE → You, We, They bilan\n\nSalbiy: wasn't / weren't\nSo'roq: Was I/he/she/it...? Were you/we/they...?\nJavob: Yes, I was. / No, he wasn't.`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I was tired yesterday.", uz: "Kecha men charchagan edim." },
          { en: "She was at school this morning.", uz: "U bugun ertalab maktabda edi." },
          { en: "They were happy at the party.", uz: "Ular bayramda xursand edilar." },
          { en: "Was he at home last night?", uz: "U kecha kechqurun uyda edimi?" },
          { en: "We weren't ready.", uz: "Biz tayyor emasdik." }
        ]
      },
      {
        type: "content",
        title: "⏰ O'tgan Zamon Vaqt Belgilari",
        body: "Bu so'zlar Past Simple bilan ko'p ishlatiladi:",
        table: {
          headers: ["Inglizcha", "O'zbek"],
          rows: [
            ["yesterday", "kecha"],
            ["last night/week/month/year", "kecha kechqurun/o'tgan hafta/oy/yil"],
            ["ago (2 days ago)", "oldin (2 kun oldin)"],
            ["in 2020, in January", "2020-yilda, yanvarda"],
            ["when I was young", "yoshligimda"]
          ]
        }
      },
      {
        type: "examples",
        title: "✏️ Ko'proq misollar",
        items: [
          { en: "The weather was cold last winter.", uz: "O'tgan qishda havo sovuq edi." },
          { en: "Were you at the concert?", uz: "Siz kontsertda edingizmi?" },
          { en: "He wasn't angry, he was sad.", uz: "U g'azablanmagan edi, u xafa edi." },
          { en: "My parents were teachers.", uz: "Ota-onam o'qituvchi edilar." }
        ]
      },
      {
        type: "note",
        text: "Was/Were — 'am/is/are' ning o'tgan zamon shakli. Shunchaki yodlab qoling: am/is → was, are → were."
      },
      {
        type: "mistake",
        text: "❌ XATO: They was happy. | ✅ TO'G'RI: They WERE happy."
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ a student last year.", options: ["were", "was", "is", "be"], answer: 1, explain: "She bilan 'was' ishlatiladi." },
      { type: "mcq", question: "They _____ at home yesterday.", options: ["was", "is", "were", "are"], answer: 2, explain: "They bilan 'were' ishlatiladi." },
      { type: "fill", question: "I _____ tired after work.", answer: "was", explain: "I bilan 'was' ishlatiladi." },
      { type: "mcq", question: "_____ he at school this morning?", options: ["Were", "Was", "Is", "Did"], answer: 1, explain: "He bilan so'roqda 'Was' ishlatiladi." },
      { type: "mcq", question: "We _____ ready for the exam.", options: ["wasn't", "weren't", "isn't", "aren't"], answer: 1, explain: "We bilan salbiy: 'weren't'." },
      { type: "mcq", question: "It _____ very cold last January.", options: ["were", "is", "are", "was"], answer: 3, explain: "It bilan 'was' ishlatiladi." },
      { type: "fill", question: "_____ you happy? Yes, I _____.", answer: "Were / was", explain: "So'roq: Were you? Javob: Yes, I was." }
    ]
  },

  // ===== LESSON 13 =====
  {
    id: 13,
    title: "O'tgan Zamon: had/could",
    subtitle: "Past Simple (had, could)",
    emoji: "🗝️",
    color: "c3",
    sections: [
      {
        type: "teacher",
        text: "O'tgan zamonda egalik va qobiliyatni qanday ifodalash mumkin? 'Had' va 'could' bilan! Keling, batafsil o'rganamiz."
      },
      {
        type: "rule",
        title: "📏 HAD — Egalik (o'tgan zamon)",
        text: `HAD → have/has ning o'tgan zamon shakli (barcha shaxslar uchun bir xil)\n\nI/You/He/She/We/They + had\n\nSalbiy: didn't have\nSo'roq: Did you/he/she have...?`
      },
      {
        type: "examples",
        title: "✏️ HAD misollar",
        items: [
          { en: "I had a dog when I was young.", uz: "Yoshligimda itim bor edi." },
          { en: "She had long hair last year.", uz: "O'tgan yil uning sochi uzun edi." },
          { en: "They didn't have a car.", uz: "Ularning mashinasi yo'q edi." },
          { en: "Did you have breakfast?", uz: "Nonushta qildingizmi?" },
          { en: "We had a great time.", uz: "Biz ajoyib vaqt o'tkazdik." }
        ]
      },
      {
        type: "rule",
        title: "📏 COULD — Qobiliyat (o'tgan zamon)",
        text: `COULD → can ning o'tgan zamon shakli (barcha shaxslar uchun bir xil)\n\nSalbiy: couldn't (could not)\nSo'roq: Could you/he/she...?\nJavob: Yes, I could. / No, I couldn't.`
      },
      {
        type: "examples",
        title: "✏️ COULD misollar",
        items: [
          { en: "I could swim when I was five.", uz: "Men besh yoshimda suza olardim." },
          { en: "She couldn't speak English before.", uz: "Avval u inglizcha gapira olmasdi." },
          { en: "Could you run fast as a child?", uz: "Bolaligingizda tez yugura olardingizmi?" },
          { en: "He could play the piano.", uz: "U pianino chala olardi." },
          { en: "We couldn't afford it.", uz: "Biz bunga qodir emasdik." }
        ]
      },
      {
        type: "note",
        text: "'Could' iltimos va so'rovlarda ham ishlatiladi (hozirgi zamonda ham): Could you help me? = Yordam bera olasizmi? (iltimos)"
      },
      {
        type: "mistake",
        text: "❌ XATO: She didn't had money. | ✅ TO'G'RI: She didn't HAVE money. (didn't dan keyin fe'l asl shaklda)"
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ a bicycle when she was a child.", options: ["have", "has", "had", "having"], answer: 2, explain: "O'tgan zamonda egalik: 'had'." },
      { type: "mcq", question: "I _____ speak English when I was young.", options: ["can", "could", "was", "had"], answer: 1, explain: "O'tgan zamonda qobiliyat: 'could'." },
      { type: "fill", question: "They didn't _____ a garden. (egalik)", answer: "have", explain: "'Didn't' dan keyin fe'l asl shaklda: have." },
      { type: "mcq", question: "He _____ run fast as a child.", options: ["could", "can", "had", "was"], answer: 0, explain: "O'tgan zamonda qobiliyat: 'could'." },
      { type: "mcq", question: "Did she _____ a pet?", options: ["had", "has", "have", "having"], answer: 2, explain: "'Did' bilan so'roqda fe'l asl shaklda: have." },
      { type: "fill", question: "I _____ sing well before. (qila olardim)", answer: "could", explain: "O'tgan zamonda qobiliyat: 'could'." },
      { type: "mcq", question: "We _____ afford a holiday last year.", options: ["couldn't", "can't", "didn't could", "hadn't"], answer: 0, explain: "'Could' ning salbiy shakli 'couldn't'." }
    ]
  },

  // ===== LESSON 14 =====
  {
    id: 14,
    title: "O'tgan Zamon (Muntazam fe'llar)",
    subtitle: "Past Simple — Regular & Irregular Verbs",
    emoji: "📖",
    color: "c4",
    sections: [
      {
        type: "teacher",
        text: "Kecha nima qildingiz? Bu savolga javob berish uchun Past Simple zamonini to'liq o'rganamiz. Muntazam va nomuntazam fe'llar — barchasini ko'rib chiqamiz!"
      },
      {
        type: "rule",
        title: "📏 Past Simple tuzilishi",
        text: `Ijobiy: Subject + V-ed (muntazam) / V2 (nomuntazam)\nSalbiy: Subject + didn't + V (asl shakl)\nSo'roq: Did + Subject + V?\nJavob: Yes, I did. / No, I didn't.`
      },
      {
        type: "content",
        title: "📝 Muntazam fe'llarga -ED qo'shish",
        body: "Past Simple uchun qoidalar:",
        table: {
          headers: ["Holat", "Qoida", "Misol"],
          rows: [
            ["Odatda", "+ed", "work → worked"],
            ["E bilan tugasa", "+d", "live → lived"],
            ["-y (undosh+y)", "y→ied", "study → studied"],
            ["Qisqa+undosh", "undosh+ed", "stop → stopped"]
          ]
        }
      },
      {
        type: "examples",
        title: "✏️ Nomuntazam fe'llar (V2)",
        items: [
          { en: "go → went", uz: "bordi" },
          { en: "come → came", uz: "keldi" },
          { en: "eat → ate", uz: "yedi" },
          { en: "see → saw", uz: "ko'rdi" },
          { en: "buy → bought", uz: "sotib oldi" },
          { en: "write → wrote", uz: "yozdi" },
          { en: "take → took", uz: "oldi" },
          { en: "make → made", uz: "yasadi/qildi" }
        ]
      },
      {
        type: "examples",
        title: "✏️ Gapdagi misollar",
        items: [
          { en: "I visited my grandmother yesterday.", uz: "Kecha buvimnikiga bordim." },
          { en: "She went to the market.", uz: "U bozorga bordi." },
          { en: "They didn't watch TV last night.", uz: "Ular kecha TV ko'rishmadi." },
          { en: "Did you eat breakfast?", uz: "Siz nonushta qildingizmi?" },
          { en: "He bought a new shirt.", uz: "U yangi ko'ylak sotib oldi." }
        ]
      },
      {
        type: "note",
        text: "Muhim: Salbiy va so'roqlarda BARCHA shaxslar uchun 'didn't' ishlatiladi va fe'l asl shaklga qaytadi. She didn't WENT — XATO! She didn't GO — TO'G'RI!"
      },
      {
        type: "pronun",
        text: "🔊 -ED talaffuzi: worked = 'workt' | lived = 'livd' | wanted = 'wontid' (t/d bilan tugasa 'id' tovushi)"
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ (visit) London last summer.", options: ["visit", "visits", "visited", "visiting"], answer: 2, explain: "Muntazam fe'l + ed: visited." },
      { type: "mcq", question: "They _____ (not come) to school yesterday.", options: ["didn't came", "didn't come", "doesn't come", "not came"], answer: 1, explain: "'Didn't' + fe'l asl shakli: come." },
      { type: "fill", question: "He _____ (go) to work this morning.", answer: "went", explain: "'Go' nomuntazam fe'l: went." },
      { type: "mcq", question: "_____ you _____ (eat) pizza?", options: ["Did / ate", "Did / eat", "Were / eating", "Do / eat"], answer: 1, explain: "So'roq: Did + asl shakl: eat." },
      { type: "mcq", question: "I _____ (study) English last night.", options: ["studyed", "study", "studied", "studying"], answer: 2, explain: "Undosh+y → ied: studied." },
      { type: "fill", question: "She _____ (buy) a new bag yesterday.", answer: "bought", explain: "'Buy' nomuntazam: bought." },
      { type: "mcq", question: "Qaysi salbiy gap TO'G'RI?", options: ["He didn't went.", "She not worked.", "They didn't work.", "We didn't worked."], answer: 2, explain: "'Didn't' + asl shakl: didn't work." }
    ]
  },

  // ===== LESSON 15 =====
  {
    id: 15,
    title: "Kelasi Oddiy Zamon",
    subtitle: "Future Simple (Will)",
    emoji: "🚀",
    color: "c5",
    sections: [
      {
        type: "teacher",
        text: "Kelajak haqida gapirish vaqti keldi! 'Will' — bu ingliz tilidagi kelajak zamonining asosiy vositasi. Spontan qarorlar va bashoratlar uchun ishlatiladi!"
      },
      {
        type: "rule",
        title: "📏 WILL — Kelasi Zamon",
        text: `Ijobiy: Subject + will + V\nSalbiy: Subject + will not (won't) + V\nSo'roq: Will + Subject + V?\nJavob: Yes, I will. / No, I won't.\n\nQisqartma: I'll, You'll, He'll, She'll, We'll, They'll`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I'll call you tomorrow.", uz: "Ertaga sizga qo'ng'iroq qilaman." },
          { en: "She won't be late.", uz: "U kech qolmaydi." },
          { en: "Will you help me?", uz: "Menga yordam berasizmi?" },
          { en: "It will rain tonight.", uz: "Bugun kechasi yomg'ir yog'adi." },
          { en: "They'll finish the project soon.", uz: "Ular tez orada loyihani tugatadilar." }
        ]
      },
      {
        type: "content",
        title: "🎯 Will ni qachon ishlatamiz?",
        body: "Will quyidagi holatlarda ishlatiladi:"
      },
      {
        type: "examples",
        title: "✏️ Will ishlatilishi",
        items: [
          { en: "Spontan qaror: I'll take the red one. (hozir qaror qildim)", uz: "Qizilni olaman. (hoziroq qaror qildim)" },
          { en: "Va'da: I'll never forget you.", uz: "Men seni hech qachon unutmayman." },
          { en: "Taklif/yordam: Shall I help? / I'll help you.", uz: "Yordam beraymi? / Men yordam beraman." },
          { en: "Bashorat: In 2050, robots will do all jobs.", uz: "2050-yilda robotlar barcha ishlarni bajaradi." },
          { en: "Shartli gap (if): If it rains, I'll stay home.", uz: "Yomg'ir yog'sa, uyda qolaman." }
        ]
      },
      {
        type: "note",
        text: "WILL vs GOING TO: Will → spontan qaror, bashorat. Going to → oldindan rejalashtirilgan reja. Phone rings → 'I'll answer it!' ✅ (spontan) | I'm going to visit Paris next month. ✅ (oldindan rejalashtirilgan)"
      },
      {
        type: "mistake",
        text: "❌ XATO: She wills go. / She will goes. | ✅ TO'G'RI: She will GO. (Will dan keyin fe'l asl shaklda)"
      }
    ],
    quiz: [
      { type: "mcq", question: "I _____ call you later.", options: ["am", "was", "will", "going to"], answer: 2, explain: "Kelasi zamon uchun 'will' ishlatiladi." },
      { type: "mcq", question: "She _____ (not come) to the party.", options: ["will not come", "won't comes", "will comes not", "wont come"], answer: 0, explain: "Salbiy: will not come = won't come." },
      { type: "fill", question: "_____ you help me with this?", answer: "Will", explain: "So'roq: Will + subject + fe'l." },
      { type: "mcq", question: "I think it _____ snow tomorrow.", options: ["going to", "will", "is", "shall"], answer: 1, explain: "Bashorat uchun 'will' ishlatiladi." },
      { type: "mcq", question: "'Will' dan keyin qaysi shakl ishlatiladi?", options: ["V-ing", "V-ed", "to + V", "V (asl shakl)"], answer: 3, explain: "Will + fe'l asl shakli." },
      { type: "fill", question: "They _____ finish the work by Friday.", answer: "will", explain: "Kelasi zamon: will + finish." },
      { type: "mcq", question: "Qaysi holat uchun WILL to'g'ri?", options: ["Oldindan rejalashtirilgan reja", "Hozir qabul qilingan qaror", "O'tgan voqea", "Odatiy ish"], answer: 1, explain: "Will = spontan (hoziroq qabul qilingan) qaror." }
    ]
  },

  // ===== LESSON 16 =====
  {
    id: 16,
    title: "So'roq So'zlari",
    subtitle: "Question Words (Wh- Questions)",
    emoji: "❓",
    color: "c6",
    sections: [
      {
        type: "teacher",
        text: "Kim? Nima? Qayerda? Qachon? Nima uchun? Qanday? — Bu so'roq so'zlarini inglizcha o'rganamiz. Ular bilan har qanday savolni berishingiz mumkin!"
      },
      {
        type: "content",
        title: "📌 Asosiy So'roq So'zlari",
        body: "",
        table: {
          headers: ["Inglizcha", "O'zbekcha", "Misol"],
          rows: [
            ["Who", "Kim", "Who is that? — U kim?"],
            ["What", "Nima / Qanday", "What is your name? — Ismingiz nima?"],
            ["Where", "Qayerda/Qayerga", "Where do you live? — Qayerda yashaysiz?"],
            ["When", "Qachon", "When is your birthday? — Tu'g'ilgan kuningiz qachon?"],
            ["Why", "Nima uchun", "Why are you late? — Nima uchun kechikdingiz?"],
            ["How", "Qanday/Qancha", "How are you? — Qandaysiz?"],
            ["Which", "Qaysi", "Which do you prefer? — Qaysinisini afzal ko'rasiz?"],
            ["Whose", "Kimning", "Whose bag is this? — Bu kimning sumkasi?"],
            ["How much", "Qancha (pul/narx)", "How much is this? — Bu qancha?"],
            ["How many", "Nechta", "How many sisters have you got?"]
          ]
        }
      },
      {
        type: "rule",
        title: "📏 So'roq tuzilishi",
        text: `Wh- so'z + yordamchi fe'l + subject + asosiy fe'l?\n\nWhere + do + you + live?\nWhen + does + she + start?\nWhat + did + they + eat?\nWho + is + he?\nHow + are + you?`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "Where do you work?", uz: "Qayerda ishlaysiz?" },
          { en: "What time does the class start?", uz: "Dars qaysi soatda boshlanadi?" },
          { en: "Why did she leave early?", uz: "Nima uchun u erta ketdi?" },
          { en: "How long does it take?", uz: "Qancha vaqt ketadi?" },
          { en: "Which colour do you like?", uz: "Qaysi rangni yoqtirasiz?" },
          { en: "Whose car is parked outside?", uz: "Tashqarida turgan mashina kimniki?" }
        ]
      },
      {
        type: "note",
        text: "HOW bilan ko'plab birikmalar: How old (necha yosh), How far (qancha uzoq), How long (qancha uzun/vaqt), How often (qanchalik tez-tez), How tall (bo'yi necha), How much (qancha narx)"
      },
      {
        type: "pronun",
        text: "🔊 What = 'wot' | Where = 'wer' | When = 'wen' | Why = 'way' | How = 'haw' | Who = 'huu' | Which = 'witch'"
      }
    ],
    quiz: [
      { type: "mcq", question: "_____ do you live? (qayerda)", options: ["What", "Who", "Where", "When"], answer: 2, explain: "'Where' = qayerda." },
      { type: "mcq", question: "_____ is your birthday? (qachon)", options: ["Where", "When", "Who", "Why"], answer: 1, explain: "'When' = qachon." },
      { type: "fill", question: "_____ are you tired? (nima uchun)", answer: "Why", explain: "'Why' = nima uchun." },
      { type: "mcq", question: "_____ bag is this? (kimning)", options: ["Who", "Whose", "Which", "Where"], answer: 1, explain: "'Whose' = kimning." },
      { type: "mcq", question: "_____ old are you? (necha yosh)", options: ["What", "How", "Which", "Who"], answer: 1, explain: "'How old' = necha yosh." },
      { type: "fill", question: "_____ does the film start? (qachon)", answer: "When", explain: "'When' = qachon." },
      { type: "mcq", question: "_____ did you eat for lunch?", options: ["Who", "Whose", "What", "Which"], answer: 2, explain: "'What' = nima (narsa haqida)." }
    ]
  },

  // ===== LESSON 17 =====
  {
    id: 17,
    title: "Sifatlar (Adjectives)",
    subtitle: "Adjectives — Degrees of Comparison",
    emoji: "🌟",
    color: "c7",
    sections: [
      {
        type: "teacher",
        text: "Sifatlar — narsalarni tasvirlaydigan so'zlar. 'Katta', 'kichik', 'go'zal', 'qiziq' kabi. Ingliz tilida sifatlarning taqqoslash darajalarini ham o'rganamiz!"
      },
      {
        type: "rule",
        title: "📏 Taqqoslash Darajalari",
        text: `1-daraja (oddiy): big, beautiful, good\n2-daraja (qiyosiy — -er/more): bigger, more beautiful\n3-daraja (ustun — -est/most): the biggest, the most beautiful\n\nQisqa sifatlar (1-2 bo'g'in): +er / +est\nUzun sifatlar (3+ bo'g'in): more / most`
      },
      {
        type: "content",
        title: "📝 Qoidalar",
        body: "",
        table: {
          headers: ["Holat", "Comparative", "Superlative"],
          rows: [
            ["Odatda +er/-est", "tall → taller", "the tallest"],
            ["E bilan tugasa", "nice → nicer", "the nicest"],
            ["Qisqa+undosh (ikkilash)", "big → bigger", "the biggest"],
            ["-y → ier/-iest", "happy → happier", "the happiest"],
            ["Noto'g'ri: good", "better", "the best"],
            ["Noto'g'ri: bad", "worse", "the worst"],
            ["Noto'g'ri: far", "further/farther", "the furthest"],
            ["Uzun sifat", "more interesting", "the most interesting"]
          ]
        }
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "She is taller than her sister.", uz: "U singlisidan uzunroq." },
          { en: "This is the most expensive hotel.", uz: "Bu eng qimmat mehmonxona." },
          { en: "Today is hotter than yesterday.", uz: "Bugun kechagiga qaraganda issiqroq." },
          { en: "He is the best student in class.", uz: "U sinifdagi eng yaxshi o'quvchi." },
          { en: "This film is more interesting than that one.", uz: "Bu film undaniga qaraganda qiziqroq." }
        ]
      },
      {
        type: "rule",
        title: "📏 AS...AS — tenglik ifodalash",
        text: `as + sifat + as → xuddi shunday\nShe is as tall as me. → U men bilan bir xil bo'yli.\nnot as...as → uncha...emas\nThis is not as expensive as that. → Bu uncha qimmat emas.`
      },
      {
        type: "note",
        text: "Qiyosiy darajada 'than' (dan qaraganda) ishlatiladi: She is smarter THAN her brother. Ustun darajada 'the' kerak: He is THE best."
      }
    ],
    quiz: [
      { type: "mcq", question: "'Big' ning qiyosiy darajasi:", options: ["more big", "biggest", "bigger", "biger"], answer: 2, explain: "Qisqa undosh → undosh ikkilanib +er: bigger." },
      { type: "mcq", question: "'Beautiful' ning ustun darajasi:", options: ["beautifulest", "more beautiful", "the most beautiful", "the beautifulest"], answer: 2, explain: "Uzun sifat uchun 'the most + sifat'." },
      { type: "fill", question: "This film is _____ than that one. (qiziqroq)", answer: "more interesting", explain: "Uzun sifat: more + interesting." },
      { type: "mcq", question: "'Good' ning qiyosiy darajasi:", options: ["gooder", "more good", "better", "best"], answer: 2, explain: "'Good' noto'g'ri sifat: better." },
      { type: "mcq", question: "She is as _____ as her mother.", options: ["tall", "taller", "tallest", "more tall"], answer: 0, explain: "'As...as' bilan sifat o'zgarmaydi." },
      { type: "fill", question: "He is _____ student in the class. (eng yaxshi)", answer: "the best", explain: "'Good' ning ustun darajasi: the best." },
      { type: "mcq", question: "Today is _____ than yesterday. (issiqroq)", options: ["hot", "more hotter", "hotter", "hottest"], answer: 2, explain: "Qisqa sifat: hotter (t ikkilanadi)." }
    ]
  },

  // ===== LESSON 18 =====
  {
    id: 18,
    title: "Ravishlar va Bog'lovchilar",
    subtitle: "Adverbs, And / Or / Because / But",
    emoji: "🔗",
    color: "c8",
    sections: [
      {
        type: "teacher",
        text: "Ravishlar fe'llarni, sifatlarni yoki boshqa ravishlarni tasvirlaydi. Bog'lovchilar esa gaplarni birlashtiradi. Bularni o'rgansangiz, gaplaringiz ancha boyib ketadi!"
      },
      {
        type: "rule",
        title: "📏 Ravish hosil qilish",
        text: `Ko'pchilik sifatlarga -LY qo'shib ravish hosil qilinadi:\nquick → quickly\nslow → slowly\nbeautiful → beautifully\n\nNoto'g'ri ravishlar (sifat bilan bir xil):\nfast, hard, late, early, straight\n\nGood → WELL (noto'g'ri ravish)\nShe speaks English well.`
      },
      {
        type: "examples",
        title: "✏️ Ravish misollari",
        items: [
          { en: "She runs quickly.", uz: "U tez yuguradi." },
          { en: "He speaks English well.", uz: "U inglizcha yaxshi gapiradi." },
          { en: "Please drive carefully.", uz: "Iltimos, ehtiyotkorlik bilan haydang." },
          { en: "She works hard every day.", uz: "U har kuni qattiq ishlaydi." },
          { en: "He arrived late.", uz: "U kech keldi." }
        ]
      },
      {
        type: "rule",
        title: "📏 Bog'lovchilar",
        text: `AND → va (qo'shish)\n  I like tea and coffee.\n\nOR → yoki (tanlov)\n  Tea or coffee?\n\nBUT → lekin, ammo (qarama-qarshilik)\n  She is rich but unhappy.\n\nBECAUSE → chunki (sabab)\n  I'm tired because I worked all day.`
      },
      {
        type: "examples",
        title: "✏️ Bog'lovchi misollari",
        items: [
          { en: "He is tall and handsome.", uz: "U baland bo'yli va chiroyli." },
          { en: "I want tea or juice.", uz: "Men choy yoki sharbat istayman." },
          { en: "She is smart but lazy.", uz: "U aqlli, lekin dangasa." },
          { en: "I stayed home because it was raining.", uz: "Yomg'ir yog'gani uchun uyda qoldim." },
          { en: "He works hard so he is successful.", uz: "U qattiq ishlaydi, shuning uchun muvaffaqiyatli." }
        ]
      },
      {
        type: "note",
        text: "Ravishlar odatda fe'ldan keyin keladi: She sings beautifully. Ammo chastotlik ravishlar (always, never...) fe'ldan oldin: She always sings."
      },
      {
        type: "mistake",
        text: "❌ XATO: He speaks English good. | ✅ TO'G'RI: He speaks English well. ('Good' sifat, 'well' ravish!)"
      }
    ],
    quiz: [
      { type: "mcq", question: "'Quick' ning ravishi:", options: ["quickier", "quicklier", "quickly", "quick"], answer: 2, explain: "Sifat + ly = ravish: quickly." },
      { type: "mcq", question: "She sings _____. (yaxshi)", options: ["good", "well", "goodly", "better"], answer: 1, explain: "'Good' sifat, 'well' ravish." },
      { type: "mcq", question: "I am tired _____ I worked all night.", options: ["and", "but", "or", "because"], answer: 3, explain: "'Because' sabab bildiradi." },
      { type: "fill", question: "He is rich _____ unhappy. (lekin)", answer: "but", explain: "'But' qarama-qarshilik bildiradi." },
      { type: "mcq", question: "She drives _____. (ehtiyotkorlik bilan)", options: ["careful", "care", "carefully", "more careful"], answer: 2, explain: "careful + ly = carefully." },
      { type: "mcq", question: "Would you like tea _____ coffee?", options: ["and", "but", "or", "because"], answer: 2, explain: "'Or' tanlov bildiradi." },
      { type: "fill", question: "'Hard' ning ravishi (sifat kabi):", answer: "hard", explain: "'Hard' ham sifat, ham ravish — o'zgarmaydi." }
    ]
  },

  // ===== LESSON 19 =====
  {
    id: 19,
    title: "Takrorlash Darsi",
    subtitle: "Progress Check — 1-18 darslar",
    emoji: "🎯",
    color: "c9",
    sections: [
      {
        type: "teacher",
        text: "Ajoyib! Siz allaqachon 18 ta darsni o'tdingiz! Bu yerda biz hozirga qadar o'rgangan barcha mavzularni takrorlaymiz. Tayyor bo'ling — bu aralash savollari bo'ladi!"
      },
      {
        type: "content",
        title: "📋 Biz o'rganganlar",
        body: "Keling, biz o'rganganlarni qisqacha ko'rib chiqamiz:",
        table: {
          headers: ["Mavzu", "Asosiy qoida"],
          rows: [
            ["To be (am/is/are)", "I am, She is, They are"],
            ["Have got / Can", "She has got, I can swim"],
            ["Possessives", "my, your, his, her, its, our, their"],
            ["There is/are + Some/Any", "There is a book. Are there any...?"],
            ["Present Continuous", "She is reading (hozir)"],
            ["Present Simple", "She reads (har doim)"],
            ["Imperatives", "Open! Don't touch!"],
            ["Predloglar (Joy/Vaqt)", "on, in, at, under, behind"],
            ["Going to", "I'm going to study."],
            ["Must / Have to", "You must. She has to."],
            ["Past Simple was/were", "I was, They were"],
            ["Past Simple did", "She went. They didn't come."],
            ["Future will", "I will call you."],
            ["Question words", "Who, What, Where, When, Why, How"],
            ["Adjectives", "bigger, the most beautiful"],
            ["Adverbs", "quickly, well, carefully"]
          ]
        }
      },
      {
        type: "note",
        text: "Bu dars aralash savollardan iborat. Agar biror savolda qiyinchilik bo'lsa, tegishli darsga qaytib ko'ring!"
      },
      {
        type: "teacher",
        text: "Hammasi esingizda bo'lsa — zo'r! Keling, quyidagi aralash testni sinab ko'ring. Muvaffaqiyat!"
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ a new car last month.", options: ["buy", "buys", "bought", "buying"], answer: 2, explain: "Past Simple: bought (noto'g'ri fe'l)." },
      { type: "mcq", question: "There _____ some milk in the fridge.", options: ["are", "is", "were", "have"], answer: 1, explain: "'Milk' birlik → 'there is'." },
      { type: "fill", question: "He is _____ than his brother. (baland bo'yli)", answer: "taller", explain: "Qiyosiy daraja: tall → taller." },
      { type: "mcq", question: "_____ do you go to school? (qachon)", options: ["Where", "Why", "When", "Who"], answer: 2, explain: "'When' = qachon." },
      { type: "mcq", question: "I _____ (not watch) TV now.", options: ["don't watch", "am not watching", "wasn't watching", "didn't watch"], answer: 1, explain: "Hozir bo'layotgan ish: Present Continuous salbiy." },
      { type: "mcq", question: "You _____ smoke here. (taqiqlash)", options: ["don't have to", "mustn't", "can", "will not"], answer: 1, explain: "'Mustn't' = taqiqlash." },
      { type: "fill", question: "She drives very _____. (ehtiyotkorlik bilan)", answer: "carefully", explain: "careful + ly = carefully." }
    ]
  },

  // ===== LESSON 20 =====
  {
    id: 20,
    title: "O'tgan Davom Zamoni",
    subtitle: "Past Continuous",
    emoji: "📽️",
    color: "c0",
    sections: [
      {
        type: "teacher",
        text: "O'tgan davom zamoni — o'tgan zamondagi biror vaqtda davom etayotgan harakat uchun ishlatiladi. Masalan: 'Uyg'onganimda, yomg'ir yog'ayotgan edi.' Keling, batafsil o'rganamiz!"
      },
      {
        type: "rule",
        title: "📏 Past Continuous tuzilishi",
        text: `Ijobiy: Subject + was/were + V-ing\nSalbiy: Subject + was/were + NOT + V-ing\nSo'roq: Was/Were + Subject + V-ing?\n\nI/He/She/It → was + V-ing\nYou/We/They → were + V-ing`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I was sleeping at 10 o'clock.", uz: "Men soat 10 da uxlayotgan edim." },
          { en: "She was cooking when I arrived.", uz: "Men kelganimda u ovqat pishirayotgan edi." },
          { en: "They were playing football all afternoon.", uz: "Ular butun tushdan keyin futbol o'ynayotgan edi." },
          { en: "Was he studying last night?", uz: "U kecha kechqurun o'qiyotgan edimi?" },
          { en: "We weren't watching TV.", uz: "Biz televizor ko'rayotgan emasdik." }
        ]
      },
      {
        type: "rule",
        title: "📏 Past Simple va Past Continuous birgalikda",
        text: `Ikki harakatni birga ishlatganda:\nUzun harakat (Past Continuous) + qisqa harakat (Past Simple)\n\nWhen + Past Simple → Past Continuous (orqada)\nWhile + Past Continuous → Past Simple\n\nMisol:\nWhile I was reading, the phone rang.\n(O'qiyotganimda, telefon jiringladi.)"`
      },
      {
        type: "examples",
        title: "✏️ When / While misollar",
        items: [
          { en: "She was watching TV when he came home.", uz: "U TV ko'rayotgan edi, u uy kelganda." },
          { en: "While I was sleeping, it started to rain.", uz: "Men uxlayotganimda, yomg'ir boshlandi." },
          { en: "What were you doing at 8 pm?", uz: "Kechqurun soat 8 da nima qilayotgan edingiz?" },
          { en: "They were talking when the teacher came in.", uz: "O'qituvchi kirganida ular gaplashayotgan edi." }
        ]
      },
      {
        type: "note",
        text: "Past Continuous — bir vaqtni ifodalaydi, davom etayotgan fon harakatini bildiradi. Past Simple — bu fonga kiruvchi qisqa, keskin harakatni bildiradi."
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ (read) a book at 9 pm.", options: ["was reading", "were reading", "read", "is reading"], answer: 0, explain: "She bilan: was + V-ing." },
      { type: "mcq", question: "They _____ (play) tennis when it rained.", options: ["played", "were playing", "was playing", "are playing"], answer: 1, explain: "They bilan: were + playing." },
      { type: "fill", question: "While I _____ (sleep), she called.", answer: "was sleeping", explain: "I bilan Past Continuous: was sleeping." },
      { type: "mcq", question: "_____ he working at midnight?", options: ["Was", "Were", "Did", "Is"], answer: 0, explain: "He bilan so'roq: Was he...?" },
      { type: "mcq", question: "I _____ (not listen) to music at that time.", options: ["wasn't listening", "weren't listening", "didn't listen", "not was listening"], answer: 0, explain: "I bilan salbiy: wasn't + V-ing." },
      { type: "fill", question: "What _____ you doing at 6 pm?", answer: "were", explain: "You bilan Past Continuous so'rog'i: were." },
      { type: "mcq", question: "She broke her leg _____ she was skiing.", options: ["while", "when", "because", "and"], answer: 0, explain: "'While' — uzoq davom etayotgan harakat bilan ishlatiladi." }
    ]
  },

  // ===== LESSON 21 =====
  {
    id: 21,
    title: "Tugallangan Hozirgi Zamon",
    subtitle: "Present Perfect",
    emoji: "✅",
    color: "c1",
    sections: [
      {
        type: "teacher",
        text: "Present Perfect — o'tgan zamonda bo'lgan, lekin hozirgi zamonga aloqasi bor voqealarni ifodalaydi. Bu ingliz tilining eng qiyin, lekin eng muhim zamonlaridan biri!"
      },
      {
        type: "rule",
        title: "📏 Present Perfect tuzilishi",
        text: `Ijobiy: Subject + have/has + V3 (Past Participle)\nSalbiy: Subject + haven't/hasn't + V3\nSo'roq: Have/Has + Subject + V3?\n\nI/You/We/They → have + V3\nHe/She/It → has + V3`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I have visited Paris.", uz: "Men Parijga borganman (hayotimda)." },
          { en: "She has eaten sushi before.", uz: "U avval sushi yegan." },
          { en: "They haven't seen this film.", uz: "Ular bu filmni ko'rishmagan." },
          { en: "Have you ever been to Japan?", uz: "Siz hech Yaponiyada bo'lganmisiz?" },
          { en: "He has just arrived.", uz: "U hozirgina keldi." }
        ]
      },
      {
        type: "content",
        title: "⏰ Present Perfect vaqt belgilari",
        body: "",
        table: {
          headers: ["So'z", "Ma'no", "Misol"],
          rows: [
            ["ever", "hech qachon (so'roqda)", "Have you ever tried...?"],
            ["never", "hech qachon (salbiy)", "I have never eaten..."],
            ["already", "allaqachon (musbat)", "She has already left."],
            ["yet", "hali (salbiy/so'roq)", "I haven't done it yet."],
            ["just", "hozirgina", "He has just called."],
            ["recently/lately", "yaqinda", "She has been busy lately."],
            ["since", "dan beri", "I've lived here since 2020."],
            ["for", "davomida", "He's worked there for 5 years."]
          ]
        }
      },
      {
        type: "note",
        text: "Present Perfect vs Past Simple: 'I've seen that film' (hozirga aloqasi bor) vs 'I saw that film yesterday' (aniq vaqt ko'rsatilgan). Aniq vaqt (yesterday, ago, in 2020) bilan PAST SIMPLE ishlatiladi!"
      },
      {
        type: "mistake",
        text: "❌ XATO: I have seen him yesterday. | ✅ TO'G'RI: I SAW him yesterday. (yesterday — aniq vaqt = Past Simple)"
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ (visit) Tokyo twice.", options: ["visited", "has visited", "have visited", "visits"], answer: 1, explain: "She bilan: has + V3 (visited)." },
      { type: "mcq", question: "I _____ (never/eat) sushi.", options: ["never eat", "have never eaten", "haven't never eaten", "had never eaten"], answer: 1, explain: "Present Perfect salbiy: have never + V3." },
      { type: "fill", question: "Have you _____ been to London? (hech qachon)", answer: "ever", explain: "So'roqda 'ever' ishlatiladi." },
      { type: "mcq", question: "He has _____ finished his homework.", options: ["yet", "already", "just", "ever"], answer: 2, explain: "Hozirgina tugatdi: 'just'." },
      { type: "mcq", question: "They _____ here since 2019.", options: ["have lived", "lived", "are living", "were living"], answer: 0, explain: "'Since' bilan Present Perfect: have lived." },
      { type: "fill", question: "She hasn't called me _____. (hali)", answer: "yet", explain: "'Yet' salbiy gap va so'roqlarda oxirda keladi." },
      { type: "mcq", question: "Qaysi gap Present Perfect bilan TO'G'RI?", options: ["I have seen him yesterday.", "She has left an hour ago.", "They have just arrived.", "He has gone last week."], answer: 2, explain: "'Just' bilan Present Perfect to'g'ri: have just arrived." }
    ]
  },

  // ===== LESSON 22 =====
  {
    id: 22,
    title: "Must / Don't Need To / Should",
    subtitle: "Obligation, Advice & Necessity",
    emoji: "💡",
    color: "c2",
    sections: [
      {
        type: "teacher",
        text: "Bugun maslahat berish, zaruriyat va ruxsatni ifodalash uchun ishlatiladigan modal fe'llarni o'rganamiz. Should — maslahat uchun juda foydali so'z!"
      },
      {
        type: "rule",
        title: "📏 SHOULD — Maslahat",
        text: `SHOULD + V → maslahat berish yoki tavsiya\nYou should eat more vegetables. → Ko'proq sabzavot ying.\nShe shouldn't watch TV late. → Kech TV ko'rmasligi kerak.\nShould I call him? → Unga qo'ng'iroq qilsammi?`
      },
      {
        type: "rule",
        title: "📏 DON'T NEED TO / NEEDN'T",
        text: `DON'T NEED TO → zarur emas (don't have to bilan o'xshash)\nYou don't need to hurry. → Shoshilishingiz shart emas.\nShe doesn't need to pay. → To'lashi shart emas.\n\nNEEDN'T + V (rasmiy)\nYou needn't worry. → Tashvishlanmasangiz ham bo'ladi.`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "You should see a doctor.", uz: "Siz shiforga borishingiz kerak." },
          { en: "She shouldn't eat so much sugar.", uz: "U bu qadar ko'p shakar yemasligi kerak." },
          { en: "You don't need to bring food.", uz: "Ovqat olib kelishingiz shart emas." },
          { en: "He needs to study harder.", uz: "U qattiqroq o'qishi kerak." },
          { en: "Should I wear a tie?", uz: "Galstuk taqsammi?" }
        ]
      },
      {
        type: "content",
        title: "🔄 Modal Fe'llar Taqqoslash",
        body: "",
        table: {
          headers: ["Modal", "Ma'no", "Misol"],
          rows: [
            ["must", "majburiy (ichki)", "I must go."],
            ["have to", "majburiy (tashqi)", "I have to wear a uniform."],
            ["should", "maslahat", "You should sleep early."],
            ["don't have to", "majburiy emas", "You don't have to come."],
            ["don't need to", "zarur emas", "You don't need to pay."],
            ["mustn't", "taqiqlangan", "You mustn't smoke here."]
          ]
        }
      },
      {
        type: "note",
        text: "'Should' da aniq majburiyat yo'q — bu faqat maslahat yoki fikr. 'Must' esa kuchli majburiyat."
      },
      {
        type: "pronun",
        text: "🔊 Should = 'shud' | Shouldn't = 'shudnt' | Needn't = 'niidnt'"
      }
    ],
    quiz: [
      { type: "mcq", question: "You _____ drink more water. (maslahat)", options: ["must", "should", "don't need to", "mustn't"], answer: 1, explain: "'Should' maslahat beradi." },
      { type: "mcq", question: "She _____ eat so much junk food. (maslahat — salbiy)", options: ["should", "shouldn't", "mustn't", "doesn't need to"], answer: 1, explain: "'Shouldn't' = maslahat salbiy shakli." },
      { type: "fill", question: "You don't _____ to bring anything.", answer: "need", explain: "'Don't need to' — zarur emas." },
      { type: "mcq", question: "_____ I call before I come?", options: ["Need", "Should", "Have", "Will"], answer: 1, explain: "'Should I...?' = maslahat so'rash." },
      { type: "mcq", question: "It's free. You _____ pay.", options: ["mustn't", "should", "don't need to", "must"], answer: 2, explain: "'Don't need to' = zarur emas (taqiqlash emas!)." },
      { type: "mcq", question: "'Must' va 'should' farqi:", options: ["Ikkalasi bir xil", "Must = kuchli majburiyat, should = maslahat", "Should = taqiqlash", "Must = maslahat"], answer: 1, explain: "Must = kuchli majburiyat, Should = yumshoq maslahat." },
      { type: "fill", question: "He _____ study more. He's failing. (kerak)", answer: "should", explain: "'Should' maslahat uchun." }
    ]
  },

  // ===== LESSON 23 =====
  {
    id: 23,
    title: "Used To",
    subtitle: "Used To — O'tgan Odatlar",
    emoji: "🕰️",
    color: "c3",
    sections: [
      {
        type: "teacher",
        text: "Bolaligingizda nima qilardingiz? O'zgargan odatlarni inglizcha aytish uchun 'used to' dan foydalanamiz. Bu juda foydali iboraki, ko'p odamlar uni to'g'ri bilmaydi!"
      },
      {
        type: "rule",
        title: "📏 USED TO tuzilishi",
        text: `O'tganda ODATIY bo'lgan, lekin ENDI bo'lmaydigan narsalar uchun:\n\nIjobiy: Subject + used to + V\nSalbiy: Subject + didn't use to + V\nSo'roq: Did + Subject + use to + V?\n\nBarcha shaxslar uchun bir xil!`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I used to play football every day.", uz: "Men har kuni futbol o'ynardim (endi o'ynamayman)." },
          { en: "She used to have long hair.", uz: "Uning sochi uzun bo'lardi (endi emas)." },
          { en: "We used to live in the countryside.", uz: "Biz qishloqda yashardik (endi yashmaymiz)." },
          { en: "Did you use to eat meat?", uz: "Go'sht yerdingizmi (avval)?" },
          { en: "He didn't use to like vegetables.", uz: "U avval sabzavot yoqtirmasdi." }
        ]
      },
      {
        type: "content",
        title: "🆚 Used to vs Past Simple",
        body: "",
        table: {
          headers: ["Used to", "Past Simple"],
          rows: [
            ["Odatiy, takroriy o'tgan harakatlar", "Bir marta bo'lgan o'tgan harakatlar"],
            ["I used to play piano.", "I played piano yesterday."],
            ["(Endi o'ynamayman)", "(Kecha o'ynadim, hozir ham o'ynashim mumkin)"]
          ]
        }
      },
      {
        type: "note",
        text: "'Used to' faqat o'tgan zamon uchun! 'I use to' — XATO. Hozirgi odatlar uchun Present Simple + usually: I usually play football."
      },
      {
        type: "mistake",
        text: "❌ XATO: I use to go there. / She used to goes. | ✅ TO'G'RI: I used to go. / Did she use to go?"
      },
      {
        type: "pronun",
        text: "🔊 'Used to' = 'yuuzd tu' — 'd' tovushi ko'pincha aytilmaydi: 'yuust tu'"
      }
    ],
    quiz: [
      { type: "mcq", question: "She _____ have short hair.", options: ["use to", "used to", "uses to", "using to"], answer: 1, explain: "To'g'ri shakl: 'used to'." },
      { type: "mcq", question: "I _____ eat meat, but now I'm vegetarian.", options: ["used to", "use to", "was used to", "am used to"], answer: 0, explain: "'Used to' o'tgan odatlar uchun." },
      { type: "fill", question: "Did you _____ to live here?", answer: "use", explain: "'Did' bilan so'roqda: 'use to' (d yo'q)." },
      { type: "mcq", question: "He _____ smoke, but he stopped.", options: ["uses to", "used to", "is used to", "would"], answer: 1, explain: "'Used to' o'tgan odatlar." },
      { type: "mcq", question: "They _____ work here. (o'tmishda ham emas edi)", options: ["didn't use to", "used to not", "don't used to", "wasn't used to"], answer: 0, explain: "Salbiy: 'didn't use to'." },
      { type: "fill", question: "She _____ be very shy. (avval uyalchan edi)", answer: "used to", explain: "O'tgan odat: 'used to'." },
      { type: "mcq", question: "'Used to' qachon ishlatilmaydi?", options: ["O'tgan odatlar uchun", "Hozirgi odatlar uchun", "O'zgargan holat uchun", "Endi mavjud bo'lmagan narsa uchun"], answer: 1, explain: "'Used to' faqat o'tgan zamon uchun, hozirgi odatlar uchun emas." }
    ]
  },

  // ===== LESSON 24 =====
  {
    id: 24,
    title: "There is/are/was/were",
    subtitle: "Present & Past — There is/are/was/were",
    emoji: "🌍",
    color: "c4",
    sections: [
      {
        type: "teacher",
        text: "Biz avval 'there is/are' ni o'rgandik. Endi buni o'tgan zamoniga o'tamiz — 'there was/were'. Bu ikkalasini birgalikda taqqoslab o'rganamiz!"
      },
      {
        type: "rule",
        title: "📏 There is/are (Hozirgi zamon)",
        text: `THERE IS + birlik ot → There is a cat.\nTHERE ARE + ko'plik ot → There are some books.\nSalbiy: There isn't / There aren't\nSo'roq: Is there? / Are there?`
      },
      {
        type: "rule",
        title: "📏 There was/were (O'tgan zamon)",
        text: `THERE WAS + birlik ot → There was a cinema here.\nTHERE WERE + ko'plik ot → There were many people.\nSalbiy: There wasn't / There weren't\nSo'roq: Was there? / Were there?`
      },
      {
        type: "examples",
        title: "✏️ Taqqoslab qo'rish",
        items: [
          { en: "There is a new café here. (hozir)", uz: "Bu yerda yangi kafe bor." },
          { en: "There was an old factory here. (avval)", uz: "Bu yerda avval eski zavod bor edi." },
          { en: "There are many students in class. (hozir)", uz: "Sinfda ko'p o'quvchilar bor." },
          { en: "There were only 5 students before. (avval)", uz: "Avval faqat 5 ta o'quvchi bor edi." },
          { en: "Was there a bank here?", uz: "Bu yerda bank bor edi?" },
          { en: "Were there any problems?", uz: "Muammolar bor edimi?" }
        ]
      },
      {
        type: "content",
        title: "🏙️ Shahar tavsifi",
        body: "Bu tuzilma joy va shaharni tasvirlashda juda ko'p ishlatiladi:"
      },
      {
        type: "examples",
        title: "✏️ Shahar misollari",
        items: [
          { en: "There are two hospitals in our city.", uz: "Shahrimizda ikki kasalxona bor." },
          { en: "There was a river here 100 years ago.", uz: "100 yil avval bu yerda daryo bor edi." },
          { en: "There weren't any skyscrapers before.", uz: "Avval hech qanday osmono'par bino yo'q edi." },
          { en: "Is there a pharmacy near here?", uz: "Bu yerda dorixona bormi?" }
        ]
      },
      {
        type: "note",
        text: "There WAS (o'tgan, birlik) vs There WERE (o'tgan, ko'plik) — xuddi was/were qoidasi kabi!"
      }
    ],
    quiz: [
      { type: "mcq", question: "_____ a big park here 20 years ago.", options: ["There were", "There was", "There is", "There are"], answer: 1, explain: "O'tgan zamon, birlik: 'There was'." },
      { type: "mcq", question: "_____ many cars in the street now.", options: ["There was", "There were", "There are", "There is"], answer: 2, explain: "Hozirgi zamon, ko'plik: 'There are'." },
      { type: "fill", question: "_____ there a cinema here before?", answer: "Was", explain: "O'tgan zamon so'rog'i, birlik: Was there?" },
      { type: "mcq", question: "There _____ any problems last week.", options: ["weren't", "aren't", "isn't", "wasn't"], answer: 0, explain: "'Problems' ko'plik, o'tgan zamon salbiy: 'weren't'." },
      { type: "mcq", question: "Is there _____ café near here?", options: ["some", "any", "a", "an"], answer: 2, explain: "So'roqda birlik uchun 'a'." },
      { type: "fill", question: "There _____ a lot of people at the concert. (o'tgan)", answer: "were", explain: "'People' ko'plik, o'tgan zamon: 'were'." },
      { type: "mcq", question: "_____ there any questions?", options: ["Is", "Was", "Were", "Are"], answer: 3, explain: "Hozirgi zamon, ko'plik so'rog'i: 'Are there'." }
    ]
  },

  // ===== LESSON 25 =====
  {
    id: 25,
    title: "Too / So am I / Neither do I",
    subtitle: "Agreement & Disagreement",
    emoji: "🤝",
    color: "c5",
    sections: [
      {
        type: "teacher",
        text: "Oxirgi dars! Biz 'Men ham!', 'Men ham emas!' va 'Juda ko'p' kabi iboralarni o'rganamiz. Bu ingliz tilida tabiy gaplashish uchun juda muhim!"
      },
      {
        type: "rule",
        title: "📏 TOO va EITHER",
        text: `TOO → musbat gapda kelishish (ham)\n  I like pizza. → So do I! / Me too!\n\nEITHER → salbiy gapda kelishish (ham emas)\n  I don't like spiders. → Me either! / Neither do I!`
      },
      {
        type: "rule",
        title: "📏 SO + yordamchi fe'l + I",
        text: `Musbat kelishish:\nSO + yordamchi fe'l + Subject\n  She is tired. → So am I. (Men ham.)\n  He can swim. → So can I. (Men ham suza olaman.)\n  They went home. → So did I. (Men ham ketdim.)\n\nSalbiy kelishish:\nNEITHER + yordamchi fe'l + Subject\n  She isn't hungry. → Neither am I. (Men ham emas.)\n  He doesn't like it. → Neither do I. (Men ham yoqtirmayman.)"`
      },
      {
        type: "examples",
        title: "✏️ Misollar",
        items: [
          { en: "I'm hungry. — So am I.", uz: "Men och. — Men ham." },
          { en: "She can drive. — So can he.", uz: "U mashina haydash biladi. — U ham biladi." },
          { en: "I don't eat meat. — Neither do I.", uz: "Men go'sht yemasam. — Men ham yemasam." },
          { en: "He wasn't there. — Neither was she.", uz: "U u yerda yo'q edi. — U ham yo'q edi." },
          { en: "They love sushi. — So do we.", uz: "Ular sushini yaxshi ko'radi. — Biz ham." }
        ]
      },
      {
        type: "rule",
        title: "📏 TOO + adjective/adverb — Haddan tashqari",
        text: `TOO → haddan tashqari (salbiy ma'noda)\n  This bag is too heavy. → Bu sumka juda og'ir (ko'tarib bo'lmaydi).\n  He eats too much. → U juda ko'p yeydi.\n\nENOUGH → yetarli darajada\n  She isn't old enough. → U yetarlicha katta emas.\n  He is tall enough. → U yetarlicha baland.`
      },
      {
        type: "examples",
        title: "✏️ Too va Enough",
        items: [
          { en: "The coffee is too hot to drink.", uz: "Qahva ichib bo'lmaydigan darajada issiq." },
          { en: "He isn't tall enough to play basketball.", uz: "U basketbol o'ynash uchun yetarlicha baland emas." },
          { en: "I'm too tired to go out.", uz: "Men chiqib ketish uchun juda charchadim." },
          { en: "She's old enough to drive.", uz: "U mashina haydash uchun yetarlicha katta." }
        ]
      },
      {
        type: "note",
        text: "TOO = salbiy ma'noda 'juda' (muammo bor). VERY = oddiy 'juda' (muammo yo'q). Misol: It's very hot today. (oddiy) vs It's too hot to work. (muammo — ishlab bo'lmaydi)"
      }
    ],
    quiz: [
      { type: "mcq", question: "I am tired. — _____ am I.", options: ["Too", "So", "Neither", "Either"], answer: 1, explain: "Musbat kelishish: 'So am I.'" },
      { type: "mcq", question: "She doesn't like spiders. — _____ do I.", options: ["So", "Too", "Neither", "Either"], answer: 2, explain: "Salbiy kelishish: 'Neither do I.'" },
      { type: "fill", question: "He can swim. — So _____ she.", answer: "can", explain: "Musbat: So + yordamchi fe'l + subject: So CAN she." },
      { type: "mcq", question: "This bag is _____ heavy to carry.", options: ["very", "enough", "too", "so"], answer: 2, explain: "'Too' = haddan tashqari (muammo bor)." },
      { type: "mcq", question: "She isn't old _____ to vote.", options: ["too", "very", "enough", "either"], answer: 2, explain: "'Enough' sifatdan KEYIN keladi." },
      { type: "fill", question: "I didn't go. — _____ did she.", answer: "Neither", explain: "Salbiy kelishish: Neither + did + subject." },
      { type: "mcq", question: "'Too' va 'very' farqi:", options: ["Ikkalasi bir xil", "'Too' salbiy muammo bildiradi, 'very' esa oddiy kuchaytirish", "'Very' salbiy, 'too' musbat", "Hech qanday farq yo'q"], answer: 1, explain: "'Too hot' = ishlab bo'lmaydi. 'Very hot' = shunchaki juda issiq." }
    ]
  }

]; // end LESSONS_DATA
