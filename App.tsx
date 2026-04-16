import React, { useState, useEffect, useRef } from "react";

// ─── TRANSLATIONS ────────────────────────────────────────────────────────────
const TRANSLATIONS = {
  en: {
    brand: "LuckyGifts",
    nav: { store: "Store", howItWorks: "How It Works", prizes: "Prizes", winners: "Winners", vip: "VIP", refer: "Refer & Earn", signIn: "Sign In", whyTrust: "Why Trust Us", aboutUs: "About Us" },
    hero: {
      badge: "🎉 100,000 winners on 31/12/2026",
      title: "A small gift could change your life.",
      titleAccent: "Buy a gift and enter the draw to win $1,000,000.",
      sub: "Buy a gift. Win a dream. Your chance to win $1,000,000 and luxury prizes.",
      cta: "Start Shopping",
      scroll: "Scroll to explore",
      ticketsLabel: "Your Tickets",
      vipTicketsLabel: "Your VIP Tickets",
      totalLabel: "Total Tickets This Round",
      usersLabel: "Community Members",
    },
    howItWorks: {
      title: "THE PROCESS",
      steps: [
        { title: "Choose a Gift", desc: "Pick item — remember you are buying a dream, not only an item." },
        { title: "Get Ticket", desc: "Every item gives you a ticket to enter the draw. The more you shop, the better your odds." },
        { title: "Win", desc: "Watch the live draw event. Witness every winning ticket drawn in real time." },
      ],
    },
    draw: { title: "LUCKYGIFTS DRAW", subtitle: "LIVE DRAW EVENT", date: "December 31, 2026", time: "10:00 PM", saveDate: "Save the Date", desc: "Join the live stream. Witness every winning ticket drawn in real time. The grand prize of $1,000,000 awaits 5 lucky winners." },
    prizes: {
      title: "What You Can Win",
      grand: "GRAND PRIZE",
      grandDesc: "5 lucky winners of $1,000,000",
      grandSub: "No strings. Instant transfer. Life-changing money.",
      cash: "Cash Prizes",
      tech: "Tech Prizes",
      exp: "Experience Prizes",
      cashItems: ["$250,000", "$100,000", "$50,000", "$25,000"],
      techItems: ["MacBook Pro + iPhone", "PlayStation 5", "Premium Speaker", "Wireless Earbuds"],
      expItems: ["Rolex Daytona", "Gold Bullion Set", "Luxury Gift Box", "One Week Trip to Bali", "One Week Trip to Dubai"],
    },
    winners: {
      title: "WINNER SPOTLIGHT",
      readMore: "Read More Stories",
      stories: [
        { name: "Sarah K.", prize: "Rolex Winner", quote: "I bought a candle set. A week later, I won a Rolex. It still feels unreal.", img: "🏆" },
        { name: "James T.", prize: "$50,000 Cash", quote: "Never thought I'd win anything. LuckyGifts changed my life completely.", img: "💰" },
        { name: "Ava M.", prize: "MacBook Pro", quote: "Got my dream setup. The whole process was transparent and exciting.", img: "💻" },
        { name: "Omar R.", prize: "Range Rover", quote: "Bought a leather cardholder and drove home in a brand new Range Rover!", img: "🚗" },
        { name: "Priya S.", prize: "Luxury Trip", quote: "Won a week in Dubai. Best holiday of my life — absolutely stunning.", img: "✈️" },
        { name: "Liam B.", prize: "$25,000 Cash", quote: "A simple gift purchase turned into a life-changing win. Thank you LuckyGifts!", img: "🎁" },
        { name: "Fatima H.", prize: "PS5 Bundle", quote: "My kids couldn't believe it when the PS5 arrived. We were all jumping for joy!", img: "🎮" },
        { name: "Carlos M.", prize: "Gold Bullion", quote: "I was skeptical at first, but this is 100% real. The gold bars are beautiful.", img: "✨" },
      ],
    },
    shop: {
      title: "Gift Shop",
      sub: "Every purchase earns you tickets into the draw. Choose from our curated collection of premium gifts.",
      addCart: "Add to Cart",
      added: "Added! +",
      ticketLabel: "ticket",
      items: [
        { name: "Luxury Candle Set", price: 28, tickets: 28, img: "🕯️", desc: "Artisan hand-poured" },
        { name: "Smart Bottle", price: 35, tickets: 35, img: "💧", desc: "Hydration tracking" },
        { name: "Leather Cardholder", price: 38, tickets: 38, img: "👜", desc: "Full-grain leather" },
        { name: "Ceramic Diffuser", price: 42, tickets: 42, img: "🫧", desc: "Ultrasonic aromatherapy" },
        { name: "Premium Speaker", price: 49, tickets: 49, img: "🔊", desc: "360° crystal sound" },
        { name: "Wireless Earbuds", price: 65, tickets: 65, img: "🎧", desc: "Active noise cancelling" },
      ],
    },
    vipSection: {
      title: "VIP Packages",
      sub: "Maximize your chances with our VIP packages. More tickets, more bonuses, better odds.",
      packages: [
        { name: "Starter", price: 99, color: "#C0C0C0", icon: "⭐", tickets: 5, bonus: 1, features: ["5 tickets", "1 special VIP draw ticket", "Standard shipping", "Email support"] },
        { name: "Gold", price: 250, color: "#FFD700", icon: "👑", tickets: 10, bonus: 3, popular: true, features: ["10 tickets", "3 special VIP draws", "2 VIP event invitations", "Priority support", "Early access to draws"] },
        { name: "Platinum", price: 500, color: "#E5E4E2", icon: "💎", tickets: 20, bonus: 5, features: ["20 tickets", "5 special VIP draws", "5 VIP event invitations", "Personal account manager", "Free express shipping", "Exclusive updates"] },
      ],
    },
    referral: {
      title: "REFER & EARN",
      sub: "Share the Luck.",
      desc: "Give your friends your promo code and you get for every 5 new members 1 new ticket. The more you share, the more you win.\n\nYou get a promo code after every purchase.",
      linkLabel: "Your Referral Link",
      copy: "Copy",
      copied: "Copied!",
      stat1: "Free tickets per referral group",
      stat2: "Friend discount",
      stat3: "Your promo code",
    },
    faq: {
      title: "FAQ",
      sub: "Everything you need to know about LuckyGifts",
      items: [
        { q: "How many tickets can I have?", a: "There is no limits to numbers of tickets you can have, every transaction gives you a new ticket. The more you shop the better your chance of winning." },
        { q: "How do I claim a prize?", a: "Winners are notified via email within 24 hours of the draw. You'll receive instructions to verify your identity and claim your prize. Cash prizes are transferred directly to your bank account." },
        { q: "Is the draw fair?", a: "Absolutely. Our draw uses a certified random number generator and is independently audited. Every ticket has an equal chance of winning." },
        { q: "Can I get a refund?", a: "Gifts can be returned unopened within 14 days of delivery. Once a draw has taken place, tickets cannot be refunded. Please see our Terms & Conditions for full details." },
        { q: "When will winners be notified?", a: "Winners are notified immediately after the live draw on December 31, 2026 at 10:00 PM. Results are also published on our website." },
        { q: "Where is the live event?", a: "The live draw event will be streamed online. Details about the physical venue will be announced closer to the date." },
      ],
      support: "Contact Support",
    },
    footer: { rights: "© 2026 LuckyGifts. All rights reserved.", terms: "Terms & Conditions", privacy: "Privacy Policy" },
    auth: {
      signIn: "Sign In",
      register: "Create Account",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      promo: "Promo Code (optional)",
      password: "Password",
      submit: "Create Account",
      loginSubmit: "Sign In",
      switchRegister: "Don't have an account? Register",
      switchLogin: "Already have an account? Sign In",
      namePh: "John Doe",
      emailPh: "you@email.com",
      phonePh: "+1 234 567 8900",
      promoPh: "Enter promo code",
      passwordPh: "••••••••",
    },
    cart: { title: "Your Cart", empty: "Cart is empty", checkout: "Checkout", total: "Total", tickets: "Tickets earned", payWith: "Pay with" },
    payment: { title: "Complete Purchase", stripe: "Pay with Card", paypal: "Pay with PayPal", processing: "Processing...", success: "Payment Successful! 🎉", ticketsAdded: "tickets added to your account!", close: "Close" },
  },
  ar: {
    brand: "LuckyGifts",
    nav: { store: "المتجر", howItWorks: "كيف يعمل", prizes: "الجوائز", winners: "الفائزون", vip: "VIP", refer: "أحل واربح", signIn: "تسجيل الدخول", whyTrust: "لماذا تثق بنا", aboutUs: "من نحن" },
    hero: {
      badge: "🎉 100,000 فائز في 31/12/2026",
      title: "هدية صغيرة قد تغير حياتك.",
      titleAccent: "اشتر هدية وادخل السحب للفوز بـ 1,000,000 دولار.",
      sub: "اشتر هدية. اربح حلمك. فرصتك للفوز بـ 1,000,000 دولار وجوائز فاخرة.",
      cta: "ابدأ التسوق",
      scroll: "اسحب للاستكشاف",
      ticketsLabel: "تذاكرك",
      vipTicketsLabel: "تذاكر VIP",
      totalLabel: "إجمالي التذاكر في هذه الجولة",
      usersLabel: "أعضاء المجتمع",
    },
    howItWorks: { title: "كيف يعمل", steps: [{ title: "اختر هدية", desc: "اختر منتجًا - تذكر أنك تشتري حلمًا وليس مجرد منتج." }, { title: "احصل على تذكرة", desc: "كل منتج يمنحك تذكرة للدخول في السحب. كلما تسوقت أكثر، زادت فرصك." }, { title: "اربح", desc: "شاهد حفل السحب المباشر. اشهد سحب كل تذكرة فائزة في الوقت الفعلي." }] },
    draw: { title: "سحب LuckyGifts", subtitle: "حفل السحب المباشر", date: "31 ديسمبر 2026", time: "10:00 مساءً", saveDate: "احفظ الموعد", desc: "انضم إلى البث المباشر. اشهد سحب كل تذكرة فائزة في الوقت الفعلي. الجائزة الكبرى 1,000,000 دولار تنتظر 5 فائزين محظوظين." },
    prizes: { title: "ماذا يمكنك أن تربح", grand: "الجائزة الكبرى", grandDesc: "5 فائزين محظوظين بـ 1,000,000 دولار", grandSub: "تحويل فوري. أموال تغير الحياة.", cash: "جوائز نقدية", tech: "جوائز تقنية", exp: "جوائز تجارب", cashItems: ["250,000$", "100,000$", "50,000$", "25,000$"], techItems: ["MacBook Pro + iPhone", "PlayStation 5", "مكبر صوت فاخر", "سماعات لاسلكية"], expItems: ["رولكس دايتونا", "طقم سبائك ذهب", "صندوق هدايا فاخر", "رحلة أسبوع إلى بالي", "رحلة أسبوع إلى دبي"] },
    winners: { title: "قصص الفائزين", readMore: "اقرأ المزيد من القصص", stories: [{ name: "سارة ك.", prize: "فائزة بـ رولكس", quote: "اشتريت مجموعة شمع. بعد أسبوع فزت برولكس. لا يزال يبدو غير حقيقي.", img: "🏆" }, { name: "جيمس ت.", prize: "50,000 دولار نقدًا", quote: "لم أتخيل أنني سأفوز بأي شيء. LuckyGifts غيّرت حياتي تمامًا.", img: "💰" }, { name: "آفا م.", prize: "MacBook Pro", quote: "حصلت على جهازي المثالي. العملية كانت شفافة ومثيرة.", img: "💻" }, { name: "عمر ر.", prize: "رنج روفر", quote: "اشتريت محفظة جلدية وعدت بسيارة رنج روفر جديدة!", img: "🚗" }, { name: "بريا س.", prize: "رحلة فاخرة", quote: "فزت بأسبوع في دبي. أفضل عطلة في حياتي.", img: "✈️" }, { name: "ليام ب.", prize: "25,000 دولار", quote: "هدية بسيطة تحولت إلى فوز يغير الحياة. شكرًا LuckyGifts!", img: "🎁" }, { name: "فاطمة ح.", prize: "PS5", quote: "لم يصدق أطفالي حين وصل الـ PS5. كنا نقفز من الفرح!", img: "🎮" }, { name: "كارلوس م.", prize: "سبائك ذهب", quote: "كنت متشككًا في البداية، لكن هذا حقيقي 100%. السبائك رائعة.", img: "✨" }] },
    shop: { title: "متجر الهدايا", sub: "كل عملية شراء تمنحك تذاكر في السحب. اختر من مجموعتنا المختارة من الهدايا الفاخرة.", addCart: "أضف للسلة", added: "تمت الإضافة! +", ticketLabel: "تذكرة", items: [{ name: "طقم شموع فاخر", price: 28, tickets: 28, img: "🕯️", desc: "مصنوعة يدويًا" }, { name: "زجاجة ذكية", price: 35, tickets: 35, img: "💧", desc: "تتبع الترطيب" }, { name: "محفظة جلدية", price: 38, tickets: 38, img: "👜", desc: "جلد أصلي" }, { name: "ناشر رائحة سيراميك", price: 42, tickets: 42, img: "🫧", desc: "عطر بالموجات فوق الصوتية" }, { name: "مكبر صوت فاخر", price: 49, tickets: 49, img: "🔊", desc: "صوت كريستالي 360°" }, { name: "سماعات لاسلكية", price: 65, tickets: 65, img: "🎧", desc: "إلغاء الضوضاء" }] },
    vipSection: { title: "باقات VIP", sub: "عزز فرصك مع باقات VIP. المزيد من التذاكر، المزيد من المكافآت.", packages: [{ name: "المبتدئ", price: 99, color: "#C0C0C0", icon: "⭐", tickets: 5, bonus: 1, features: ["5 تذاكر", "1 تذكرة VIP خاصة", "شحن عادي", "دعم بالبريد الإلكتروني"] }, { name: "ذهبي", price: 250, color: "#FFD700", icon: "👑", tickets: 10, bonus: 3, popular: true, features: ["10 تذاكر", "3 سحبات VIP خاصة", "دعوتان لحفلات VIP", "دعم ذو أولوية", "وصول مبكر للسحبات"] }, { name: "بلاتيني", price: 500, color: "#E5E4E2", icon: "💎", tickets: 20, bonus: 5, features: ["20 تذكرة", "5 سحبات VIP خاصة", "5 دعوات لحفلات VIP", "مدير حساب شخصي", "شحن سريع مجاني", "تحديثات حصرية"] }] },
    referral: { title: "أحل واربح", sub: "شارك الحظ.", desc: "أعطِ أصدقاءك الكود الخاص بك واحصل على تذكرة جديدة لكل 5 أعضاء جدد. كلما شاركت أكثر، ربحت أكثر.\n\nتحصل على كود ترويجي بعد كل عملية شراء.", linkLabel: "رابط الإحالة الخاص بك", copy: "نسخ", copied: "تم النسخ!", stat1: "تذاكر مجانية لكل مجموعة إحالة", stat2: "خصم للأصدقاء", stat3: "الكود الترويجي الخاص بك" },
    faq: { title: "الأسئلة الشائعة", sub: "كل ما تحتاج معرفته عن LuckyGifts", items: [{ q: "كم عدد التذاكر التي يمكنني امتلاكها؟", a: "لا يوجد حد لعدد التذاكر التي يمكنك امتلاكها، كل عملية شراء تمنحك تذكرة جديدة. كلما تسوقت أكثر، كانت فرصتك في الفوز أفضل." }, { q: "كيف أطالب بجائزتي؟", a: "يتم إخطار الفائزين عبر البريد الإلكتروني خلال 24 ساعة من السحب. ستتلقى تعليمات للتحقق من هويتك والمطالبة بجائزتك." }, { q: "هل السحب عادل؟", a: "بالتأكيد. يستخدم سحبنا مولد أرقام عشوائية معتمدًا ويتم تدقيقه بشكل مستقل. لكل تذكرة فرصة متساوية في الفوز." }, { q: "هل يمكنني الحصول على استرداد؟", a: "يمكن إرجاع الهدايا غير المفتوحة خلال 14 يومًا من التسليم. بمجرد إجراء السحب، لا يمكن استرداد التذاكر." }, { q: "متى سيتم إخطار الفائزين؟", a: "يتم إخطار الفائزين فور انتهاء السحب المباشر في 31 ديسمبر 2026 الساعة 10:00 مساءً." }, { q: "أين يقام الحفل المباشر؟", a: "سيتم بث حفل السحب عبر الإنترنت. سيتم الإعلان عن تفاصيل المكان قريبًا." }], support: "تواصل مع الدعم" },
    footer: { rights: "© 2026 LuckyGifts. جميع الحقوق محفوظة.", terms: "شروط الخدمة", privacy: "سياسة الخصوصية" },
    auth: { signIn: "تسجيل الدخول", register: "إنشاء حساب", name: "الاسم الكامل", email: "البريد الإلكتروني", phone: "رقم الهاتف", promo: "الكود الترويجي (اختياري)", password: "كلمة المرور", submit: "إنشاء حساب", loginSubmit: "تسجيل الدخول", switchRegister: "ليس لديك حساب؟ سجّل الآن", switchLogin: "لديك حساب؟ تسجيل الدخول", namePh: "محمد أحمد", emailPh: "you@email.com", phonePh: "+966 5XX XXX XXX", promoPh: "أدخل الكود الترويجي", passwordPh: "••••••••" },
    cart: { title: "سلة التسوق", empty: "السلة فارغة", checkout: "إتمام الشراء", total: "الإجمالي", tickets: "التذاكر المكتسبة", payWith: "ادفع بواسطة" },
    payment: { title: "إتمام عملية الشراء", stripe: "ادفع بالبطاقة", paypal: "ادفع بـ PayPal", processing: "جارٍ المعالجة...", success: "تمت عملية الدفع بنجاح! 🎉", ticketsAdded: "تم إضافة التذاكر إلى حسابك!", close: "إغلاق" },
  },
  fr: {
    brand: "LuckyGifts",
    nav: { store: "Boutique", howItWorks: "Comment ça marche", prizes: "Prix", winners: "Gagnants", vip: "VIP", refer: "Parrainer", signIn: "Se connecter" },
    nav: { store: "Boutique", howItWorks: "Comment ça marche", prizes: "Prix", winners: "Gagnants", vip: "VIP", refer: "Parrainage", signIn: "Connexion", whyTrust: "Pourquoi Nous Faire Confiance", aboutUs: "À Propos" },
    hero: { badge: "🎉 100 000 gagnants le 31/12/2026", title: "Un petit cadeau peut changer votre vie.", titleAccent: "Achetez un cadeau et participez au tirage pour gagner 1 000 000 $.", sub: "Achetez un cadeau. Réalisez un rêve. Votre chance de gagner 1 000 000 $ et des prix luxueux.", cta: "Commencer", scroll: "Faites défiler", ticketsLabel: "Vos Tickets", vipTicketsLabel: "Tickets VIP", totalLabel: "Total des Tickets", usersLabel: "Membres" },
    howItWorks: { title: "LE PROCESSUS", steps: [{ title: "Choisir un cadeau", desc: "Choisissez un article — rappelez-vous que vous achetez un rêve, pas seulement un article." }, { title: "Obtenir un Ticket", desc: "Chaque article vous donne un ticket pour participer au tirage. Plus vous achetez, meilleures sont vos chances." }, { title: "Gagner", desc: "Regardez l'événement de tirage en direct. Soyez témoin de chaque ticket gagnant tiré en temps réel." }] },
    draw: { title: "TIRAGE LUCKYGIFTS", subtitle: "ÉVÉNEMENT EN DIRECT", date: "31 Décembre 2026", time: "22h00", saveDate: "Notez la Date", desc: "Rejoignez le livestream. Soyez témoin de chaque ticket gagnant. Le grand prix de 1 000 000 $ attend 5 chanceux gagnants." },
    prizes: { title: "Ce Que Vous Pouvez Gagner", grand: "GRAND PRIX", grandDesc: "5 chanceux gagnants de 1 000 000 $", grandSub: "Transfert instantané. Argent qui change la vie.", cash: "Prix en Espèces", tech: "Prix Tech", exp: "Prix Expériences", cashItems: ["250 000 $", "100 000 $", "50 000 $", "25 000 $"], techItems: ["MacBook Pro + iPhone", "PlayStation 5", "Enceinte Premium", "Écouteurs Sans Fil"], expItems: ["Rolex Daytona", "Lingots d'Or", "Coffret Cadeau Luxe", "Voyage 1 semaine à Bali", "Voyage 1 semaine à Dubaï"] },
    winners: { title: "LES GAGNANTS", readMore: "Lire plus d'histoires", stories: [{ name: "Sarah K.", prize: "Gagnante Rolex", quote: "J'ai acheté des bougies. Une semaine plus tard, j'ai gagné une Rolex. C'est surréel.", img: "🏆" }, { name: "James T.", prize: "50 000 $ en Espèces", quote: "Je ne pensais jamais gagner. LuckyGifts a complètement changé ma vie.", img: "💰" }, { name: "Ava M.", prize: "MacBook Pro", quote: "J'ai eu ma configuration de rêve. Tout était transparent et passionnant.", img: "💻" }, { name: "Omar R.", prize: "Range Rover", quote: "J'ai acheté un porte-carte et je suis rentré dans un Range Rover!", img: "🚗" }, { name: "Priya S.", prize: "Voyage de Luxe", quote: "Gagné une semaine à Dubaï. Meilleure vacance de ma vie.", img: "✈️" }, { name: "Liam B.", prize: "25 000 $", quote: "Un simple achat transformé en victoire qui change la vie!", img: "🎁" }, { name: "Fatima H.", prize: "PS5", quote: "Mes enfants n'en croyaient pas leurs yeux quand la PS5 est arrivée!", img: "🎮" }, { name: "Carlos M.", prize: "Lingots d'Or", quote: "J'étais sceptique au début, mais c'est 100% réel. Les lingots sont magnifiques.", img: "✨" }] },
    shop: { title: "Boutique Cadeaux", sub: "Chaque achat vous donne des tickets. Choisissez parmi notre collection de cadeaux premium.", addCart: "Ajouter au Panier", added: "Ajouté! +", ticketLabel: "ticket", items: [{ name: "Coffret Bougies", price: 28, tickets: 28, img: "🕯️", desc: "Artisanales" }, { name: "Bouteille Intelligente", price: 35, tickets: 35, img: "💧", desc: "Suivi hydratation" }, { name: "Porte-cartes Cuir", price: 38, tickets: 38, img: "👜", desc: "Cuir pleine fleur" }, { name: "Diffuseur Céramique", price: 42, tickets: 42, img: "🫧", desc: "Aromathérapie" }, { name: "Enceinte Premium", price: 49, tickets: 49, img: "🔊", desc: "Son cristal 360°" }, { name: "Écouteurs Sans Fil", price: 65, tickets: 65, img: "🎧", desc: "Réduction de bruit" }] },
    vipSection: { title: "Forfaits VIP", sub: "Maximisez vos chances avec nos forfaits VIP.", packages: [{ name: "Débutant", price: 99, color: "#C0C0C0", icon: "⭐", tickets: 5, bonus: 1, features: ["5 tickets", "1 ticket VIP spécial", "Livraison standard", "Support email"] }, { name: "Or", price: 250, color: "#FFD700", icon: "👑", tickets: 10, bonus: 3, popular: true, features: ["10 tickets", "3 tirages VIP", "2 invitations événement VIP", "Support prioritaire", "Accès anticipé"] }, { name: "Platine", price: 500, color: "#E5E4E2", icon: "💎", tickets: 20, bonus: 5, features: ["20 tickets", "5 tirages VIP", "5 invitations VIP", "Gestionnaire personnel", "Livraison express gratuite", "Mises à jour exclusives"] }] },
    referral: { title: "PARRAINAGE", sub: "Partagez la chance.", desc: "Donnez votre code promo à vos amis et obtenez 1 ticket pour chaque groupe de 5 nouveaux membres. Plus vous partagez, plus vous gagnez.\n\nVous obtenez un code promo après chaque achat.", linkLabel: "Votre Lien de Parrainage", copy: "Copier", copied: "Copié!", stat1: "Tickets gratuits par groupe", stat2: "Réduction ami", stat3: "Votre code promo" },
    faq: { title: "FAQ", sub: "Tout ce que vous devez savoir sur LuckyGifts", items: [{ q: "Combien de tickets puis-je avoir?", a: "Il n'y a pas de limite au nombre de tickets. Chaque achat vous donne un nouveau ticket. Plus vous achetez, meilleures sont vos chances." }, { q: "Comment réclamer un prix?", a: "Les gagnants sont notifiés par email dans les 24h. Vous recevrez des instructions pour vérifier votre identité." }, { q: "Le tirage est-il équitable?", a: "Absolument. Notre tirage utilise un générateur de nombres aléatoires certifié et est audité indépendamment." }, { q: "Puis-je obtenir un remboursement?", a: "Les cadeaux non ouverts peuvent être retournés dans les 14 jours. Les tickets ne sont pas remboursables après le tirage." }, { q: "Quand les gagnants seront-ils notifiés?", a: "Immédiatement après le tirage en direct le 31 décembre 2026 à 22h00." }, { q: "Où se déroule l'événement?", a: "Le tirage sera diffusé en ligne. Des détails sur le lieu physique seront annoncés prochainement." }], support: "Contacter le Support" },
    footer: { rights: "© 2026 LuckyGifts. Tous droits réservés.", terms: "Conditions d'utilisation", privacy: "Politique de confidentialité" },
    auth: { signIn: "Se connecter", register: "Créer un compte", name: "Nom complet", email: "Adresse email", phone: "Numéro de téléphone", promo: "Code promo (optionnel)", password: "Mot de passe", submit: "Créer un compte", loginSubmit: "Se connecter", switchRegister: "Pas de compte? S'inscrire", switchLogin: "Déjà un compte? Se connecter", namePh: "Jean Dupont", emailPh: "you@email.com", phonePh: "+33 6 XX XX XX XX", promoPh: "Code promo", passwordPh: "••••••••" },
    cart: { title: "Votre Panier", empty: "Panier vide", checkout: "Commander", total: "Total", tickets: "Tickets gagnés", payWith: "Payer avec" },
    payment: { title: "Finaliser l'Achat", stripe: "Payer par Carte", paypal: "Payer avec PayPal", processing: "Traitement...", success: "Paiement Réussi! 🎉", ticketsAdded: "tickets ajoutés à votre compte!", close: "Fermer" },
  },
  hi: {
    brand: "LuckyGifts",
    nav: { store: "स्टोर", howItWorks: "यह कैसे काम करता है", prizes: "पुरस्कार", winners: "विजेता", vip: "VIP", refer: "रेफर करें", signIn: "साइन इन", whyTrust: "हम पर भरोसा क्यों", aboutUs: "हमारे बारे में" },
    hero: { badge: "🎉 31/12/2026 को 1,00,000 विजेता", title: "एक छोटा उपहार आपकी जिंदगी बदल सकता है।", titleAccent: "उपहार खरीदें और $1,000,000 जीतने के लिए ड्रा में शामिल हों।", sub: "उपहार खरीदें। सपना जीतें। $10,00,000 और लग्जरी पुरस्कार जीतने का मौका।", cta: "खरीदारी शुरू करें", scroll: "स्क्रॉल करें", ticketsLabel: "आपके टिकट", vipTicketsLabel: "VIP टिकट", totalLabel: "इस राउंड में कुल टिकट", usersLabel: "समुदाय सदस्य" },
    howItWorks: { title: "प्रक्रिया", steps: [{ title: "उपहार चुनें", desc: "एक आइटम चुनें - याद रखें आप सिर्फ उत्पाद नहीं, एक सपना खरीद रहे हैं।" }, { title: "टिकट प्राप्त करें", desc: "हर आइटम आपको ड्रॉ में एंट्री के लिए एक टिकट देता है। जितनी ज्यादा खरीदारी, उतने बेहतर मौके।" }, { title: "जीतें", desc: "लाइव ड्रॉ इवेंट देखें। हर विजेता टिकट को रियल टाइम में निकलते देखें।" }] },
    draw: { title: "LUCKYGIFTS ड्रॉ", subtitle: "लाइव ड्रॉ इवेंट", date: "31 दिसंबर 2026", time: "रात 10:00 बजे", saveDate: "तारीख याद करें", desc: "लाइव स्ट्रीम से जुड़ें। $10,00,000 का ग्रैंड प्राइज 5 भाग्यशाली विजेताओं का इंतजार कर रहा है।" },
    prizes: { title: "क्या जीत सकते हैं", grand: "ग्रैंड प्राइज", grandDesc: "$10,00,000 के 5 भाग्यशाली विजेता", grandSub: "तुरंत ट्रांसफर। जिंदगी बदलने वाला पैसा।", cash: "नकद पुरस्कार", tech: "टेक पुरस्कार", exp: "अनुभव पुरस्कार", cashItems: ["$2,50,000", "$1,00,000", "$50,000", "$25,000"], techItems: ["MacBook Pro + iPhone", "PlayStation 5", "प्रीमियम स्पीकर", "वायरलेस ईयरबड"], expItems: ["Rolex Daytona", "गोल्ड बुलियन सेट", "लग्जरी गिफ्ट बॉक्स", "बाली में एक सप्ताह", "दुबई में एक सप्ताह"] },
    winners: { title: "विजेता स्पॉटलाइट", readMore: "और कहानियां पढ़ें", stories: [{ name: "Sarah K.", prize: "Rolex विजेता", quote: "मैंने कैंडल सेट खरीदा। एक हफ्ते बाद Rolex जीत लिया।", img: "🏆" }, { name: "James T.", prize: "$50,000 नकद", quote: "सोचा नहीं था कभी जीतूंगा। LuckyGifts ने जिंदगी बदल दी।", img: "💰" }, { name: "Ava M.", prize: "MacBook Pro", quote: "सपनों का सेटअप मिल गया। पूरी प्रक्रिया पारदर्शी थी।", img: "💻" }, { name: "Omar R.", prize: "Range Rover", quote: "कार्डहोल्डर खरीदा, Range Rover लेकर घर आया!", img: "🚗" }, { name: "Priya S.", prize: "लग्जरी ट्रिप", quote: "दुबई में एक हफ्ता जीता। जिंदगी की सबसे अच्छी छुट्टी।", img: "✈️" }, { name: "Liam B.", prize: "$25,000", quote: "एक साधारण खरीदारी जिंदगी बदलने वाली जीत बन गई!", img: "🎁" }, { name: "Fatima H.", prize: "PS5", quote: "बच्चों को यकीन नहीं हुआ जब PS5 आया। सब खुशी से उछल पड़े!", img: "🎮" }, { name: "Carlos M.", prize: "गोल्ड बुलियन", quote: "पहले शक था, लेकिन यह 100% असली है।", img: "✨" }] },
    shop: { title: "गिफ्ट शॉप", sub: "हर खरीदारी आपको ड्रॉ में टिकट देती है। प्रीमियम गिफ्ट के हमारे संग्रह से चुनें।", addCart: "कार्ट में जोड़ें", added: "जोड़ा! +", ticketLabel: "टिकट", items: [{ name: "लग्जरी कैंडल सेट", price: 28, tickets: 28, img: "🕯️", desc: "हस्तनिर्मित" }, { name: "स्मार्ट बोतल", price: 35, tickets: 35, img: "💧", desc: "हाइड्रेशन ट्रैकिंग" }, { name: "लेदर कार्डहोल्डर", price: 38, tickets: 38, img: "👜", desc: "असली चमड़ा" }, { name: "सिरेमिक डिफ्यूज़र", price: 42, tickets: 42, img: "🫧", desc: "अरोमाथेरेपी" }, { name: "प्रीमियम स्पीकर", price: 49, tickets: 49, img: "🔊", desc: "360° क्रिस्टल साउंड" }, { name: "वायरलेस ईयरबड", price: 65, tickets: 65, img: "🎧", desc: "नॉइज़ कैंसलिंग" }] },
    vipSection: { title: "VIP पैकेज", sub: "हमारे VIP पैकेज के साथ अपने मौके बढ़ाएं।", packages: [{ name: "स्टार्टर", price: 99, color: "#C0C0C0", icon: "⭐", tickets: 5, bonus: 1, features: ["5 टिकट", "1 VIP ड्रॉ टिकट", "स्टैंडर्ड शिपिंग", "ईमेल सपोर्ट"] }, { name: "गोल्ड", price: 250, color: "#FFD700", icon: "👑", tickets: 10, bonus: 3, popular: true, features: ["10 टिकट", "3 VIP ड्रॉ", "2 VIP इवेंट इनविटेशन", "प्रायोरिटी सपोर्ट", "अर्ली एक्सेस"] }, { name: "प्लेटिनम", price: 500, color: "#E5E4E2", icon: "💎", tickets: 20, bonus: 5, features: ["20 टिकट", "5 VIP ड्रॉ", "5 VIP इनविटेशन", "पर्सनल मैनेजर", "फ्री एक्सप्रेस शिपिंग", "एक्सक्लूसिव अपडेट"] }] },
    referral: { title: "रेफर करें और कमाएं", sub: "किस्मत बांटें।", desc: "दोस्तों को अपना प्रोमो कोड दें और हर 5 नए सदस्यों पर 1 नया टिकट पाएं। जितना शेयर, उतना जीत।\n\nहर खरीदारी के बाद प्रोमो कोड मिलता है।", linkLabel: "आपका रेफरल लिंक", copy: "कॉपी करें", copied: "कॉपी हो गया!", stat1: "हर रेफरल ग्रुप पर मुफ्त टिकट", stat2: "दोस्त डिस्काउंट", stat3: "आपका प्रोमो कोड" },
    faq: { title: "FAQ", sub: "LuckyGifts के बारे में सब कुछ जानें", items: [{ q: "कितने टिकट हो सकते हैं?", a: "टिकट की कोई सीमा नहीं। हर खरीदारी पर नया टिकट मिलता है। जितनी ज्यादा खरीदारी, उतने बेहतर मौके।" }, { q: "पुरस्कार कैसे क्लेम करें?", a: "विजेताओं को 24 घंटे में ईमेल मिलेगा। पहचान सत्यापन के बाद पुरस्कार मिलेगा।" }, { q: "क्या ड्रॉ निष्पक्ष है?", a: "बिल्कुल। हमारा ड्रॉ सर्टिफाइड रैंडम नंबर जेनरेटर का उपयोग करता है।" }, { q: "रिफंड मिल सकता है?", a: "14 दिन के भीतर बंद उत्पाद वापस किए जा सकते हैं। टिकट वापस नहीं होते।" }, { q: "विजेताओं को कब बताया जाएगा?", a: "31 दिसंबर 2026 को रात 10 बजे लाइव ड्रॉ के बाद तुरंत।" }, { q: "इवेंट कहां होगा?", a: "ड्रॉ ऑनलाइन स्ट्रीम होगा। फिजिकल वेन्यू की जानकारी जल्द आएगी।" }], support: "सपोर्ट से संपर्क करें" },
    footer: { rights: "© 2026 LuckyGifts. सर्वाधिकार सुरक्षित।", terms: "सेवा की शर्तें", privacy: "गोपनीयता नीति" },
    auth: { signIn: "साइन इन", register: "अकाउंट बनाएं", name: "पूरा नाम", email: "ईमेल पता", phone: "फोन नंबर", promo: "प्रोमो कोड (वैकल्पिक)", password: "पासवर्ड", submit: "अकाउंट बनाएं", loginSubmit: "साइन इन", switchRegister: "अकाउंट नहीं है? रजिस्टर करें", switchLogin: "अकाउंट है? साइन इन करें", namePh: "राम कुमार", emailPh: "you@email.com", phonePh: "+91 98765 43210", promoPh: "प्रोमो कोड", passwordPh: "••••••••" },
    cart: { title: "आपकी कार्ट", empty: "कार्ट खाली है", checkout: "चेकआउट", total: "कुल", tickets: "टिकट मिले", payWith: "भुगतान करें" },
    payment: { title: "खरीदारी पूरी करें", stripe: "कार्ड से भुगतान", paypal: "PayPal से भुगतान", processing: "प्रोसेसिंग...", success: "भुगतान सफल! 🎉", ticketsAdded: "टिकट आपके अकाउंट में जोड़े गए!", close: "बंद करें" },
  },
};

// ─── COUNTDOWN HOOK ───────────────────────────────────────────────────────────
function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const diff = targetDate.getTime() - now;
      if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return timeLeft;
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("en");
  const [t, setT] = useState(TRANSLATIONS.en);
  const [totalTickets, setTotalTickets] = useState(23164);
  const [userTickets, setUserTickets] = useState(0);
  const [userVipTickets, setUserVipTickets] = useState(0);
  const [usersCounter, setUsersCounter] = useState(12663);
  const [currentPage, setCurrentPage] = useState<"home"|"whytrust"|"about"|"terms"|"faq"|"refer"|"prizes"|"howtow"|"dreamstore"|"privacy">("home");
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState("select");
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [winnersExpanded, setWinnersExpanded] = useState(false);
  const drawDate = new Date("2026-12-31T22:00:00");
  const countdown = useCountdown(drawDate);
  const [copiedRef, setCopiedRef] = useState(false);
  const [addedItems, setAddedItems] = useState({});
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroVisible, setHeroVisible] = useState(true);
  const [shopFilter, setShopFilter] = useState("All");
  const [showTrustBadge, setShowTrustBadge] = useState(false);
  const [showLicenseModal, setShowLicenseModal] = useState(false);
  // Dream Store state
  const [dreamTab, setDreamTab] = useState("VIP");
  const [expandedDraw, setExpandedDraw] = useState<string|null>(null);
  // Spin Wheel state
  const [showSpinWheel, setShowSpinWheel] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinDeg, setSpinDeg] = useState(0);
  const [pendingReward, setPendingReward] = useState<{label:string;tickets:number;discount:number}|null>(null);
  const [spinResult, setSpinResult] = useState<string|null>(null);
  const [spinShown, setSpinShown] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [luckProgress] = useState(6);
  const [showAutoSpin, setShowAutoSpin] = useState(false);

  // Show Lucky Spin on first page load after 2 seconds
  useEffect(() => {
    const spinKey = "lg_spin_session";
    const alreadyShown = sessionStorage.getItem(spinKey);
    if (!alreadyShown) {
      setTimeout(() => {
        setShowAutoSpin(true);
        sessionStorage.setItem(spinKey, "1");
      }, 2000);
    }
  }, []);

  // Show spin when auto-show triggers
  useEffect(() => {
    if (showAutoSpin) setShowSpinWheel(true);
  }, [showAutoSpin]);

  // 24-hour spin tracking
  const canSpinToday = () => {
    const lastSpin = localStorage.getItem("lg_last_spin");
    if (!lastSpin) return true;
    return (Date.now() - parseInt(lastSpin)) > 86400000;
  };
  const markSpinUsed = () => localStorage.setItem("lg_last_spin", Date.now().toString());

  const [liveActivity] = useState([
    {name:"Ahmed",event:"just won $10,000",time:"2 min ago",icon:"💰"},
    {name:"Sara",event:"entered the VIP draw",time:"5 min ago",icon:"👑"},
    {name:"Michael",event:"won iPhone 15 Pro",time:"12 min ago",icon:"📱"},
    {name:"Leila",event:"just won $25,000",time:"18 min ago",icon:"💸"},
    {name:"James",event:"entered Luxury draw",time:"24 min ago",icon:"🏎️"},
  ]);

  const heroSlides = ["/images/slide1.jpg", "/images/slide2.png", "/images/slide3.jpg"];

  useEffect(() => {
    const id = setInterval(() => {
      setHeroVisible(false);
      setTimeout(() => {
        setHeroSlide(s => (s + 1) % heroSlides.length);
        setHeroVisible(true);
      }, 700);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setT(TRANSLATIONS[lang]);
  }, [lang]);

  // Animate ticket counter
  const prevTotalRef = useRef(totalTickets);
  useEffect(() => {
    prevTotalRef.current = totalTickets;
  }, [totalTickets]);

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) return prev.map((i) => i.name === item.name ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
    setAddedItems((prev) => ({ ...prev, [item.name]: true }));
    setTimeout(() => setAddedItems((prev) => ({ ...prev, [item.name]: false })), 1500);
  };

  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const cartTickets = cartItems.reduce((s, i) => s + i.tickets * i.qty, 0);

  const handleCheckout = (method) => {
    setPaymentMethod(method);
    setPaymentStep("processing");
    setTimeout(() => {
      setPaymentStep("success");
      const normalTickets = cartItems.filter(i => !i.name.startsWith("VIP")).reduce((s, i) => s + i.tickets * i.qty, 0);
      const vipTickets = cartItems.filter(i => i.name.startsWith("VIP")).reduce((s, i) => s + i.tickets * i.qty, 0);
      setUserTickets((prev) => prev + normalTickets + vipTickets);
      setUserVipTickets((prev) => prev + vipTickets);
      setTotalTickets((prev) => Math.max(0, prev - normalTickets - vipTickets));
      setCartItems([]);
      activateRewardOnPurchase();
    }, 2200);
  };

  const handleAuthSubmit = (formData) => {
    setUser({ name: formData.name || "Guest", email: formData.email });
    setIsLoggedIn(true);
    setShowAuth(false);
    if (authMode === "register") {
      setUsersCounter(prev => prev + 1);
    }
    // Show spin wheel on login/register
    if (!spinShown) {
      setTimeout(() => { setShowSpinWheel(true); setSpinShown(true); }, 600);
    }
  };

  // Spin logic
  const SPIN_REWARDS = [
    {label:"+1 Free Ticket 🎟",tickets:1,discount:0,color:"#D4AF37",weight:25},
    {label:"+2 Free Tickets 🎟",tickets:2,discount:0,color:"#c9a84c",weight:20},
    {label:"+3 Free Tickets 🎟",tickets:3,discount:0,color:"#f0d060",weight:12},
    {label:"👑 VIP Entry",tickets:1,discount:0,color:"#D4AF37",weight:8},
    {label:"✨ Free Spin",tickets:0,discount:0,color:"#4ade80",weight:10},
    {label:"5% Discount 🏷",tickets:0,discount:5,color:"#38bdf8",weight:12},
    {label:"10% Discount 🏷",tickets:0,discount:10,color:"#7dd3fc",weight:8},
    {label:"🎁 Mystery Gift",tickets:1,discount:5,color:"#c084fc",weight:5},
  ];
  const totalWeight = SPIN_REWARDS.reduce((s,r) => s + r.weight, 0);

  const handleSpin = () => {
    if (isSpinning) return;
    if (!canSpinToday()) return; // 24h limit
    // If there is a pending reward, it's lost
    if (pendingReward) setPendingReward(null);
    setIsSpinning(true);
    setSpinResult(null);
    // Pick weighted random reward
    let rand = Math.random() * totalWeight;
    let chosen = SPIN_REWARDS[0];
    for (const r of SPIN_REWARDS) { rand -= r.weight; if (rand <= 0) { chosen = r; break; } }
    // Find segment index
    const idx = SPIN_REWARDS.indexOf(chosen);
    const segAngle = 360 / SPIN_REWARDS.length;
    const targetAngle = 360 * 8 + (360 - idx * segAngle - segAngle / 2);
    setSpinDeg(prev => prev + targetAngle + Math.floor(Math.random() * segAngle));
    setTimeout(() => {
      setIsSpinning(false);
      setSpinResult(chosen.label);
      setPendingReward({ label: chosen.label, tickets: chosen.tickets, discount: chosen.discount });
      setShowConfetti(true);
      markSpinUsed(); // 24h tracking
      setTimeout(() => setShowConfetti(false), 3000);
    }, 4200);
  };

  // Activate reward on purchase
  const activateRewardOnPurchase = () => {
    if (pendingReward && pendingReward.tickets > 0) {
      setUserTickets(prev => prev + pendingReward.tickets);
    }
    setPendingReward(null);
  };

  const isRTL = lang === "ar";

  if (currentPage === "whytrust") return <WhyTrustUsPage onBack={() => setCurrentPage("home")} />;
  if (currentPage === "about") return <AboutUsPage onBack={() => setCurrentPage("home")} />;
  if (currentPage === "terms") return <TermsPage onBack={() => setCurrentPage("home")} />;
  if (currentPage === "faq") return <FAQPage t={t} onBack={() => setCurrentPage("home")} />;
  if (currentPage === "refer") return <ReferralPage t={t} isLoggedIn={isLoggedIn} user={user} copiedRef={copiedRef} setCopiedRef={setCopiedRef} onBack={() => setCurrentPage("home")} />;
  if (currentPage === "prizes") return <PrizesPageFull t={t} countdown={countdown} onBack={() => setCurrentPage("home")} />;
  if (currentPage === "howtow") return <HowItWinsPageFull t={t} onBack={() => setCurrentPage("home")} />;
  if (currentPage === "privacy") return <PrivacyPage onBack={() => setCurrentPage("home")} />;
  if (currentPage === "dreamstore") return <DreamStorePage userTickets={userTickets} userVipTickets={userVipTickets} isLoggedIn={isLoggedIn} addToCart={addToCart} setShowAuth={setShowAuth} setAuthMode={setAuthMode} dreamTab={dreamTab} setDreamTab={setDreamTab} expandedDraw={expandedDraw} setExpandedDraw={setExpandedDraw} luckProgress={luckProgress} liveActivity={liveActivity} setCurrentPage={setCurrentPage} onBack={() => setCurrentPage("home")} />;

  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Sora', sans-serif", background: "#050505", color: "#f0ece4", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Cairo:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #111; } ::-webkit-scrollbar-thumb { background: #c9a84c; border-radius: 4px; }
        .gold { color: #c9a84c; } .gold-bg { background: linear-gradient(135deg, #c9a84c, #e8c96a); }
        .glass { background: rgba(255,255,255,0.04); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.08); }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(201,168,76,0.15); }
        .btn-gold { background: linear-gradient(135deg, #c9a84c, #e8c96a); color: #000; font-weight: 700; border: none; border-radius: 8px; cursor: pointer; transition: all 0.2s; }
        .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(201,168,76,0.4); }
        .btn-outline { background: transparent; color: #c9a84c; border: 1px solid #c9a84c; border-radius: 8px; cursor: pointer; transition: all 0.2s; font-weight: 600; }
        .btn-outline:hover { background: rgba(201,168,76,0.1); }
        .noise { position: fixed; top:0;left:0;width:100%;height:100%;pointer-events:none;opacity:0.03;z-index:1000;background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
        .section { padding: 80px 24px; max-width: 1100px; margin: 0 auto; }
        .tag { display: inline-block; background: rgba(201,168,76,0.15); color: #c9a84c; border: 1px solid rgba(201,168,76,0.3); border-radius: 100px; padding: 4px 14px; font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }
        h2.section-title { font-size: clamp(28px,4vw,42px); font-weight: 800; letter-spacing: -0.02em; margin: 12px 0 8px; }
        .divider { width: 48px; height: 3px; background: linear-gradient(90deg, #c9a84c, transparent); border-radius: 2px; margin: 16px 0; }
        input, select { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: #f0ece4; border-radius: 8px; padding: 12px 16px; width: 100%; font-size: 15px; outline: none; transition: border-color 0.2s; }
        input:focus { border-color: #c9a84c; }
        input::placeholder { color: rgba(240,236,228,0.35); }
        .modal-overlay { position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:999;display:flex;align-items:center;justify-content:center;padding:24px; }
        .modal { background:#111;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:32px;width:100%;max-width:480px;max-height:90vh;overflow-y:auto; }
        .lang-flag { font-size:18px;cursor:pointer; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.5} }
        @keyframes shimmer { 0%{background-position:-200%}100%{background-position:200%} }
        .animate-up { animation: fadeUp 0.5s ease forwards; }
        .ticket-count { font-size: clamp(40px,6vw,72px); font-weight:800;line-height:1;background:linear-gradient(135deg,#c9a84c,#fff8e7);-webkit-background-clip:text;-webkit-text-fill-color:transparent; }
        .prize-card { border-radius:12px;overflow:hidden;position:relative;padding:24px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);transition:all 0.3s; }
        .prize-card:hover { border-color:rgba(201,168,76,0.3); }
        .faq-item { border-bottom:1px solid rgba(255,255,255,0.06);padding:20px 0; }
        .winner-card { border-radius:12px;padding:24px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);transition:all 0.3s; }
        .winner-card:hover { border-color:rgba(201,168,76,0.25);transform:translateY(-3px); }
        .stripe-btn { background:#635BFF;color:#fff;border:none;border-radius:8px;padding:14px 24px;font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:8px;justify-content:center;transition:all 0.2s;width:100%; }
        .stripe-btn:hover { background:#7a73ff;transform:translateY(-1px); }
        .paypal-btn { background:#FFC439;color:#003087;border:none;border-radius:8px;padding:14px 24px;font-size:15px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:8px;justify-content:center;transition:all 0.2s;width:100%; }
        .paypal-btn:hover { background:#FFD166;transform:translateY(-1px); }
        .nav-link { color:rgba(240,236,228,0.7);text-decoration:none;font-size:14px;font-weight:500;transition:color 0.2s;cursor:pointer; }
        .nav-link:hover { color:#c9a84c; }
        @keyframes spin { to{transform:rotate(360deg)} }
        .spinner { width:32px;height:32px;border:3px solid rgba(201,168,76,0.2);border-top-color:#c9a84c;border-radius:50%;animation:spin 0.8s linear infinite;margin:0 auto; }
        .counter-num { display:inline-block;animation:fadeUp 0.4s ease; }
        @keyframes navPulse { 0%,100%{opacity:1;filter:drop-shadow(0 0 4px rgba(201,168,76,0.4))} 50%{opacity:0.85;filter:drop-shadow(0 0 12px rgba(201,168,76,0.8))} }
        @keyframes goldGlow { 0%,100%{text-shadow:0 0 20px rgba(201,168,76,0.6),0 0 40px rgba(201,168,76,0.3)} 50%{text-shadow:0 0 40px rgba(201,168,76,0.9),0 0 80px rgba(201,168,76,0.5),0 0 120px rgba(201,168,76,0.2)} }
        @keyframes millionaireGlow { 0%,100%{filter:drop-shadow(0 0 8px rgba(212,175,55,0.5))} 50%{filter:drop-shadow(0 0 22px rgba(212,175,55,0.95)) drop-shadow(0 0 40px rgba(212,175,55,0.4))} }
        @keyframes floatBtn { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-4px) scale(1.03)} }
        .floating-cta { position:fixed;bottom:28px;right:28px;z-index:850;animation:floatBtn 3s ease-in-out infinite; }
        @media(max-width:480px) { .floating-cta { bottom:20px;right:16px; } }
        @keyframes countUp { from{transform:translateY(8px);opacity:0}to{transform:translateY(0);opacity:1} }
        @keyframes spinWheel { from{transform:rotate(0deg)} }
        @keyframes confettiFall { 0%{transform:translateY(-20px) rotate(0deg);opacity:1} 100%{transform:translateY(100vh) rotate(720deg);opacity:0} }
        @keyframes rewardPop { 0%{transform:scale(0.5);opacity:0} 70%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }
        @keyframes liveScrollAnim { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes progressFill { from{width:0} to{width:var(--w)} }
        .dream-tab { padding:10px 20px;border-radius:100px;border:1px solid rgba(255,255,255,0.1);background:transparent;cursor:pointer;font-size:13px;font-weight:700;color:rgba(240,236,228,0.6);transition:all 0.2s;display:flex;align-items:center;gap:8px; }
        .dream-tab.active { border-color:currentColor;background:rgba(212,175,55,0.12); }
        .draw-card { border-radius:16px;padding:24px;border:1px solid rgba(255,255,255,0.07);background:rgba(255,255,255,0.03);transition:all 0.3s;cursor:pointer; }
        .draw-card:hover { transform:translateY(-4px);border-color:rgba(212,175,55,0.35);box-shadow:0 12px 40px rgba(212,175,55,0.15); }
        .product-card-dream { border-radius:14px;padding:20px;border:1px solid rgba(255,255,255,0.07);background:rgba(255,255,255,0.03);transition:all 0.35s;position:relative;overflow:hidden; }
        .product-card-dream:hover { transform:translateY(-6px);border-color:rgba(212,175,55,0.45);box-shadow:0 0 0 1px rgba(212,175,55,0.15),0 16px 48px rgba(212,175,55,0.18); }
        .product-card-dream::after { content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(212,175,55,0.04),transparent);opacity:0;transition:opacity 0.3s; }
        .product-card-dream:hover::after { opacity:1; }
        .spin-segment { position:absolute;top:0;left:50%;width:50%;height:50%;transform-origin:0% 100%; }
        .confetti-piece { position:fixed;top:-10px;width:10px;height:10px;border-radius:2px;animation:confettiFall 3s ease-in forwards;pointer-events:none;z-index:9999; }
        .hero-title-gold { background:linear-gradient(135deg,#D4AF37,#fff8e7,#D4AF37,#f0d060);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-size:200% auto;animation:shimmer 4s linear infinite,goldGlow 3s ease-in-out infinite; filter: drop-shadow(0 0 30px rgba(212,175,55,0.4)); }
        .countdown-box { background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.25);border-radius:16px;padding:24px 20px;text-align:center;min-width:90px;transition:all 0.3s; }
        .countdown-box:hover { background:rgba(201,168,76,0.14);border-color:rgba(201,168,76,0.45);transform:translateY(-3px); }
        .countdown-num { font-size:clamp(32px,5vw,56px);font-weight:800;background:linear-gradient(135deg,#D4AF37,#fff8e7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1; }
        @keyframes tickerScroll { 0%{transform:translateX(100%)} 100%{transform:translateX(-100%)} }
        .ticker-track { display:inline-block;white-space:nowrap;animation:tickerScroll 22s linear infinite; }
        .ticker-bar { overflow:hidden;background:linear-gradient(90deg,rgba(212,175,55,0.18),rgba(212,175,55,0.08),rgba(212,175,55,0.18));border-bottom:1px solid rgba(212,175,55,0.25);height:34px;display:flex;align-items:center; }
        .nav-ticket-pill { background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.2);border-radius:8px;padding:4px 10px;display:flex;flex-direction:column;align-items:center;line-height:1.2; }
        .trust-popup { position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);background:#111;border:1px solid rgba(212,175,55,0.35);border-radius:14px;padding:18px 20px;min-width:220px;z-index:9999;box-shadow:0 8px 32px rgba(0,0,0,0.8),0 0 0 1px rgba(212,175,55,0.1); }
        .vip-gold-frame { position:relative;display:inline-block;padding:0 40px; }
        .vip-gold-frame::before,.vip-gold-frame::after { content:'';position:absolute;top:50%;width:30px;height:2px;background:linear-gradient(90deg,transparent,#D4AF37); }
        .vip-gold-frame::before { left:0;transform:translateY(-50%); }
        .vip-gold-frame::after { right:0;transform:translateY(-50%) scaleX(-1); }
      `}</style>
      <div className="noise" />

      {/* ── ANNOUNCEMENT TICKER BAR ── */}
      <div className="ticker-bar" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 901 }}>
        <span className="ticker-track" style={{ fontSize: 13, color: "#D4AF37", fontWeight: 600, letterSpacing: "0.06em" }}>
          &nbsp;&nbsp;&nbsp;🏆&nbsp; 100,000 WINNERS ON 31/12/2026 &nbsp;✦&nbsp; GRAND PRIZE $1,000,000 &nbsp;✦&nbsp; LIVE DRAW EVENT — DECEMBER 31, 2026 &nbsp;✦&nbsp; UNLIMITED ENTRIES &nbsp;✦&nbsp; SECURE &amp; CERTIFIED DRAWS &nbsp;✦&nbsp; 🏆&nbsp; 100,000 WINNERS ON 31/12/2026 &nbsp;✦&nbsp; GRAND PRIZE $1,000,000 &nbsp;✦&nbsp;
        </span>
      </div>

      <nav style={{ position: "fixed", top: 34, left: 0, right: 0, zIndex: 900, background: "rgba(5,5,5,0.94)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          {/* Logo + Trust Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <span onClick={() => { setCurrentPage("home"); setSideMenuOpen(false); }} style={{ fontSize: 22, fontWeight: 800, color: "#c9a84c", letterSpacing: "-0.02em", cursor: "pointer", animation: "navPulse 3s ease-in-out infinite" }}>{t.brand}</span>
            {/* Trust Badge */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setShowTrustBadge(v => !v)}
                style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.25)", borderRadius: 8, width: 34, height: 34, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 2, transition: "all 0.2s", overflow: "hidden" }}
                title="Trusted Platform"
                onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 12px rgba(212,175,55,0.4)") as any}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = "none") as any}>
                <img src="/images/trust-badge.jpg" alt="Trusted Platform" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 6 }} />
              </button>
              {showTrustBadge && (
                <div className="trust-popup" onClick={e => e.stopPropagation()}>
                  <div style={{ fontWeight: 800, fontSize: 14, color: "#D4AF37", marginBottom: 12, borderBottom: "1px solid rgba(212,175,55,0.2)", paddingBottom: 8 }}>✦ Trusted Platform</div>
                  {[["👥", "Trusted by +550,000 users"], ["🔒", "Secure payment technologies"], ["⚖️", "Fair winners selection"], ["📋", "Check license below"]].map(([icon, text], i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", color: "rgba(240,236,228,0.8)", fontSize: 13 }}>
                      <span style={{ fontSize: 16 }}>{icon}</span>{text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Ticket counters in navbar */}
          <div style={{ display: "flex", gap: 8, alignItems: "center", flex: 1, justifyContent: "center", overflowX: "auto" }}>
            {isLoggedIn && (
              <>
                <div className="nav-ticket-pill">
                  <span style={{ fontSize: 14, fontWeight: 800, color: "#D4AF37" }}>{userTickets.toLocaleString()}</span>
                  <span style={{ fontSize: 9, color: "rgba(240,236,228,0.45)", letterSpacing: "0.06em", textTransform: "uppercase" }}>🎟 Tickets</span>
                </div>
                <div className="nav-ticket-pill">
                  <span style={{ fontSize: 14, fontWeight: 800, color: "#D4AF37" }}>{userVipTickets.toLocaleString()}</span>
                  <span style={{ fontSize: 9, color: "rgba(240,236,228,0.45)", letterSpacing: "0.06em", textTransform: "uppercase" }}>👑 VIP</span>
                </div>
                <div style={{ width: 1, height: 24, background: "rgba(255,255,255,0.08)" }} />
              </>
            )}
            <div className="nav-ticket-pill">
              <span style={{ fontSize: 13, fontWeight: 700, color: "#c9a84c" }}>{totalTickets.toLocaleString()}</span>
              <span style={{ fontSize: 9, color: "rgba(240,236,228,0.4)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Pool</span>
            </div>
            <div className="nav-ticket-pill">
              <span style={{ fontSize: 13, fontWeight: 700, color: "#c9a84c" }}>{usersCounter.toLocaleString()}</span>
              <span style={{ fontSize: 9, color: "rgba(240,236,228,0.4)", letterSpacing: "0.06em", textTransform: "uppercase" }}>👥 Members</span>
            </div>
          </div>

          {/* Right controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <button onClick={() => setCurrentPage("dreamstore")} className="btn-gold" style={{ padding: "7px 16px", fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", boxShadow: "0 0 14px rgba(212,175,55,0.3)" }}>▶ Start Now</button>
            <button onClick={() => setShowCart(true)} className="btn-outline" style={{ padding: "7px 12px", fontSize: 13, position: "relative" }}>
              🛒{cartItems.reduce((s,i)=>s+i.qty,0) > 0 && <span style={{ position: "absolute", top: -6, right: -6, background: "#c9a84c", color: "#000", borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{cartItems.reduce((s,i)=>s+i.qty,0)}</span>}
            </button>
            <button onClick={() => setSideMenuOpen(true)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "8px 10px", cursor: "pointer", display: "flex", flexDirection: "column", gap: 4 }}>
              {[0,1,2].map(i => <span key={i} style={{ display: "block", width: 20, height: 2, background: "#D4AF37", borderRadius: 2 }} />)}
            </button>
          </div>
        </div>
      </nav>

      {/* Close trust badge on outside click */}
      {showTrustBadge && <div onClick={() => setShowTrustBadge(false)} style={{ position: "fixed", inset: 0, zIndex: 899 }} />}

      {/* ── SIDE MENU OVERLAY ── */}
      {sideMenuOpen && <div onClick={() => setSideMenuOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1100, backdropFilter: "blur(4px)" }} />}
      {/* ── SIDE MENU PANEL ── */}
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "min(340px,88vw)", background: "linear-gradient(180deg,#0a0800 0%,#050505 100%)", borderLeft: "1px solid rgba(212,175,55,0.2)", zIndex: 1200, transform: sideMenuOpen ? "translateX(0)" : "translateX(100%)", transition: "transform 0.38s cubic-bezier(0.4,0,0.2,1)", display: "flex", flexDirection: "column", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 28px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#D4AF37" }}>{t.brand}</span>
          <button onClick={() => setSideMenuOpen(false)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, width: 36, height: 36, cursor: "pointer", color: "#f0ece4", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        <div style={{ flex: 1, padding: "16px 0" }}>
          {[
            { key: "dreamstore", icon: "✨", label: "Dream Store", action: () => { setSideMenuOpen(false); setCurrentPage("dreamstore"); } },

            { key: "howtow", icon: "📖", label: t.nav.howItWorks, action: () => { setSideMenuOpen(false); setCurrentPage("howtow"); } },
            { key: "prizes", icon: "🏆", label: t.nav.prizes, action: () => { setSideMenuOpen(false); setCurrentPage("prizes"); } },
            { key: "winners", icon: "🌟", label: t.nav.winners, action: () => { setSideMenuOpen(false); setCurrentPage("home"); setTimeout(() => document.getElementById("winners")?.scrollIntoView({ behavior: "smooth" }), 120); } },
            { key: "vip", icon: "👑", label: t.nav.vip, action: () => { setSideMenuOpen(false); setCurrentPage("home"); setTimeout(() => document.getElementById("vip")?.scrollIntoView({ behavior: "smooth" }), 120); } },
            { key: "refer", icon: "🎁", label: t.nav.refer, action: () => { setSideMenuOpen(false); setCurrentPage("refer"); } },
            { key: "faq", icon: "❓", label: "FAQ", action: () => { setSideMenuOpen(false); setCurrentPage("faq"); } },
            { key: "sponsors", icon: "🤝", label: "Sponsors", action: () => { setSideMenuOpen(false); setCurrentPage("home"); setTimeout(() => document.getElementById("sponsors")?.scrollIntoView({ behavior: "smooth" }), 120); } },
          ].map(({ key, icon, label, action }) => (
            <button key={key} onClick={action}
              style={{ width: "100%", background: "none", border: "none", padding: "15px 28px", display: "flex", alignItems: "center", gap: 16, cursor: "pointer", color: "rgba(240,236,228,0.8)", fontSize: 16, fontWeight: 500, textAlign: "left", transition: "all 0.18s", borderLeft: "3px solid transparent" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(212,175,55,0.08)"; (e.currentTarget as HTMLElement).style.color = "#D4AF37"; (e.currentTarget as HTMLElement).style.borderLeftColor = "#D4AF37"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "none"; (e.currentTarget as HTMLElement).style.color = "rgba(240,236,228,0.8)"; (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent"; }}>
              <span style={{ fontSize: 20, width: 26, textAlign: "center" }}>{icon}</span>{label}
            </button>
          ))}
          <button onClick={() => { setSideMenuOpen(false); setCurrentPage("whytrust"); }}
            style={{ width: "100%", background: "rgba(212,175,55,0.06)", border: "none", borderLeft: "3px solid rgba(212,175,55,0.4)", padding: "15px 28px", display: "flex", alignItems: "center", gap: 16, cursor: "pointer", color: "#D4AF37", fontSize: 16, fontWeight: 600, textAlign: "left", transition: "all 0.18s" }}>
            <span style={{ fontSize: 20, width: 26, textAlign: "center" }}>🛡️</span>{t.nav.whyTrust}
          </button>
        </div>
        <div style={{ padding: "20px 28px", borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[["en","🇬🇧 EN"],["ar","🇸🇦 AR"],["fr","🇫🇷 FR"],["hi","🇮🇳 HI"]].map(([code, label]) => (
              <button key={code} onClick={() => setLang(code)} style={{ background: lang === code ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.05)", border: `1px solid ${lang === code ? "#D4AF37" : "rgba(255,255,255,0.1)"}`, borderRadius: 8, padding: "7px 12px", cursor: "pointer", color: lang === code ? "#D4AF37" : "rgba(240,236,228,0.6)", fontSize: 13, fontWeight: 600 }}>{label}</button>
            ))}
          </div>
          {isLoggedIn ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#D4AF37", fontWeight: 600, fontSize: 15 }}><span>👤</span>{user?.name}</div>
          ) : (
            <button onClick={() => { setShowAuth(true); setAuthMode("login"); setSideMenuOpen(false); }} className="btn-gold" style={{ padding: "13px", fontSize: 15, width: "100%" }}>{t.nav.signIn}</button>
          )}
        </div>
      </div>

      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "134px 24px 60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        {heroSlides.map((src, idx) => (
          <div key={idx} style={{ position: "absolute", inset: 0, backgroundImage: `url('${src}')`, backgroundSize: "cover", backgroundPosition: "center", zIndex: 0, opacity: idx === heroSlide ? (heroVisible ? 1 : 0) : 0, transition: "opacity 0.8s ease-in-out" }} />
        ))}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,rgba(5,5,5,0.72) 0%,rgba(5,5,5,0.52) 50%,rgba(5,5,5,0.88) 100%)", zIndex: 1 }} />
        <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 3 }}>
          {heroSlides.map((_, idx) => (
            <div key={idx} onClick={() => setHeroSlide(idx)} style={{ width: idx === heroSlide ? 24 : 8, height: 8, borderRadius: 4, background: idx === heroSlide ? "#D4AF37" : "rgba(255,255,255,0.3)", cursor: "pointer", transition: "all 0.3s ease" }} />
          ))}
        </div>
        <div className="animate-up" style={{ position: "relative", zIndex: 2 }}>
          <h1 style={{ fontSize: "clamp(36px,5.5vw,72px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 8 }}>
            <span className="hero-title-gold">{t.hero.title}</span><br />
            <span className="hero-title-gold" style={{ fontSize: "clamp(28px,4vw,56px)" }}>{t.hero.titleAccent}</span>
          </h1>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginTop: 36 }}>
            <button onClick={() => setCurrentPage("dreamstore")} className="btn-gold" style={{ padding: "16px 44px", fontSize: 17, letterSpacing: "0.02em", boxShadow: "0 0 32px rgba(212,175,55,0.45)", display: "flex", alignItems: "center", gap: 12 }}>
              <img src="/images/ticket-icon.png" alt="" style={{ width: 28, height: 20, objectFit: "contain", filter: "brightness(0)" }} />
              Enter the Draw
            </button>
          </div>
        </div>
        {/* Grand Prize Countdown inside hero */}
        <div style={{ marginTop: 48, position: "relative", zIndex: 2, textAlign: "center" }}>
          <div style={{ fontSize: 12, color: "rgba(240,236,228,0.45)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8, fontWeight: 600 }}>⏳ Grand Prize Draw Countdown</div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[{ v: countdown.days, l: "Days" }, { v: countdown.hours, l: "Hrs" }, { v: countdown.minutes, l: "Min" }, { v: countdown.seconds, l: "Sec" }].map(({ v, l }, i) => (
              <div key={i} style={{ background: "rgba(5,5,5,0.65)", border: "1px solid rgba(212,175,55,0.3)", borderRadius: 12, padding: "12px 14px", textAlign: "center", minWidth: 64, backdropFilter: "blur(8px)" }}>
                <div style={{ fontSize: "clamp(22px,4vw,36px)", fontWeight: 800, background: "linear-gradient(135deg,#D4AF37,#fff8e7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>{String(v).padStart(2, "0")}</div>
                <div style={{ fontSize: 10, color: "rgba(240,236,228,0.4)", marginTop: 4, letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, fontSize: 13, color: "#D4AF37", fontWeight: 600 }}>🏆 $1,000,000 — December 31, 2026</div>
        </div>
        <div style={{ marginTop: 24, color: "rgba(240,236,228,0.35)", fontSize: 13, position: "relative", zIndex: 2 }}>↓ {t.hero.scroll}</div>
      </section>

      {/* ── VIP PACKAGES ── */}
      <section id="vip" style={{ padding: "80px 24px", position: "relative", backgroundImage: "url('/images/bg2.png')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(5,5,5,0.80)", zIndex: 0 }} />
        <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="tag">VIP</span>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, margin: "16px 0 8px" }}>
              <div style={{ flex: 1, maxWidth: 80, height: 1, background: "linear-gradient(90deg,transparent,#D4AF37)" }} />
              <div style={{ position: "relative", border: "1px solid rgba(212,175,55,0.4)", borderRadius: 12, padding: "10px 28px", background: "linear-gradient(135deg,rgba(212,175,55,0.08),rgba(212,175,55,0.02))" }}>
                <div style={{ position: "absolute", top: -1, left: 12, right: 12, height: 1, background: "linear-gradient(90deg,transparent,#D4AF37,transparent)" }} />
                <h2 className="section-title" style={{ margin: 0, background: "linear-gradient(135deg,#D4AF37,#fff8e7,#D4AF37)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundSize: "200% auto", animation: "shimmer 4s linear infinite" }}>{t.vipSection.title}</h2>
                <div style={{ position: "absolute", bottom: -1, left: 12, right: 12, height: 1, background: "linear-gradient(90deg,transparent,#D4AF37,transparent)" }} />
              </div>
              <div style={{ flex: 1, maxWidth: 80, height: 1, background: "linear-gradient(90deg,#D4AF37,transparent)" }} />
            </div>
            <p style={{ color: "rgba(240,236,228,0.55)", maxWidth: 480, margin: "0 auto", fontSize: 15 }}>{t.vipSection.sub}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
            {t.vipSection.packages.map((pkg, i) => (
              <div key={i} className="prize-card card-hover" style={{ border: pkg.popular ? `2px solid ${pkg.color}` : "1px solid rgba(255,255,255,0.06)", position: "relative", padding: 32 }}>
                {pkg.popular && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: `linear-gradient(135deg,${pkg.color},#fff8e7)`, color: "#000", borderRadius: 100, padding: "4px 16px", fontSize: 11, fontWeight: 800, letterSpacing: "0.08em", whiteSpace: "nowrap" }}>MOST POPULAR</div>}
                <div style={{ fontSize: 32, marginBottom: 12 }}>{pkg.icon}</div>
                <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4, color: pkg.color }}>{pkg.name}</h3>
                <div style={{ fontSize: 36, fontWeight: 800, margin: "12px 0 20px" }}>${pkg.price}</div>
                {pkg.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: j < pkg.features.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none", fontSize: 14 }}>
                    <span style={{ color: pkg.color }}>✓</span> {f}
                  </div>
                ))}
                <button onClick={() => { addToCart({ name: `VIP ${pkg.name}`, price: pkg.price, tickets: pkg.tickets, img: pkg.icon, desc: `VIP Package` }); }} className="btn-gold" style={{ width: "100%", marginTop: 24, padding: 12, fontSize: 15, background: `linear-gradient(135deg,${pkg.color},#fff8e7)` }}>
                  Get {pkg.name}
                </button>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* ── LIVE DRAW ── */}
      <section style={{ padding: "100px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        {/* Background image */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/images/bg-livedraw.png')", backgroundSize: "cover", backgroundPosition: "center", zIndex: 0 }} />
        {/* Overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(5,5,5,0.78) 0%,rgba(5,5,5,0.55) 50%,rgba(5,5,5,0.85) 100%)", zIndex: 1 }} />
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <span className="tag">{t.draw.subtitle}</span>
          <h2 style={{ fontSize: "clamp(28px,5vw,52px)", fontWeight: 800, margin: "16px 0 4px", letterSpacing: "-0.02em" }}>{t.draw.title}</h2>
          {/* "Are you the next millionaire?" */}
          <p style={{
            fontSize: "clamp(18px,3vw,28px)",
            fontWeight: 700,
            margin: "0 0 28px",
            background: "linear-gradient(90deg,#D4AF37,#fff8e7,#D4AF37)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundSize: "200% auto",
            animation: "shimmer 3s linear infinite, millionaireGlow 2.5s ease-in-out infinite",
            letterSpacing: "0.01em",
          }}>Are you the next millionaire?</p>
          <div style={{ display: "flex", gap: 32, justifyContent: "center", margin: "0 0 36px", flexWrap: "wrap" }}>
            {[["📅", t.draw.date], ["🕙", t.draw.time]].map(([icon, val], i) => (
              <div key={i} className="glass" style={{ borderRadius: 12, padding: "20px 32px", textAlign: "center", background: "rgba(5,5,5,0.5)", backdropFilter: "blur(12px)" }}>
                <div style={{ fontSize: 28 }}>{icon}</div>
                <div style={{ fontSize: 20, fontWeight: 700, marginTop: 8, color: "#c9a84c" }}>{val}</div>
              </div>
            ))}
          </div>
          <p style={{ color: "rgba(240,236,228,0.7)", lineHeight: 1.7, fontSize: 16, marginBottom: 32 }}>{t.draw.desc}</p>
          <button className="btn-gold" style={{ padding: "14px 36px", fontSize: 15 }}>{t.draw.saveDate}</button>
        </div>
      </section>

      {/* ── PRIZES TEASER ── */}
      <section style={{ padding: "60px 24px", textAlign: "center", background: "linear-gradient(135deg,rgba(212,175,55,0.07),rgba(5,5,5,0.9))" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <span className="tag">PRIZES</span>
          <div style={{ fontSize:"clamp(36px,6vw,72px)", fontWeight:800, margin:"12px 0 8px", background:"linear-gradient(135deg,#D4AF37,#fff8e7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>$1,000,000</div>
          <p style={{ color:"rgba(240,236,228,0.55)", fontSize:16, marginBottom:28 }}>Grand Prize + Luxury Cars, Tech, Experiences & More</p>
          <button onClick={() => setCurrentPage("prizes")} className="btn-gold" style={{ padding:"13px 32px", fontSize:14 }}>View All Prizes →</button>
        </div>
      </section>

            {/* ── LAST DRAW WINNERS ── */}
      <section id="winners" style={{ padding: "80px 24px", position: "relative", backgroundImage: "url('/images/bg1.png')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(5,5,5,0.82)", zIndex: 0 }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <span className="tag">REAL WINNERS</span>
              <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, margin: "12px 0 4px", letterSpacing: "-0.02em" }}>
                <span style={{ background: "linear-gradient(135deg,#D4AF37,#fff8e7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>2025 Winners</span>
              </h2>
              <p style={{ color: "rgba(240,236,228,0.45)", fontSize: 15 }}>Real people. Real prizes. Real life changed.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 20, marginBottom: 32 }}>
              {[
                { img: "/images/winner1.png", name: "James Anderson", prize: "$1,000,000" },
                { img: "/images/winner2.png", name: "Luke Mars", prize: "Rolex Watch" },
                { img: "/images/winner-ps5.jpg", name: "Ahmad Marian", prize: "PS5 Winner" },
                { img: "/images/winner-ava.jpg", name: "Ava M", prize: "$25,000" },
                { img: "/images/winner-matthieu.jpg", name: "Mathieu", prize: "Luxury Watch" },
                { img: "/images/winner-fatima.jpg", name: "Fatima", prize: "iPhone 15" },
              ].map((w, i) => (
                <div key={i} style={{ textAlign: "center", transition: "transform 0.3s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "translateY(0)"}>
                  <div style={{ width: "100%", aspectRatio: "1", borderRadius: 16, overflow: "hidden", border: "2px solid rgba(212,175,55,0.3)", marginBottom: 10, position: "relative" }}>
                    <img src={w.img} alt={w.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,transparent 50%,rgba(5,5,5,0.7))" }} />
                    <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", background: "rgba(212,175,55,0.9)", color: "#000", fontSize: 9, fontWeight: 800, borderRadius: 100, padding: "2px 8px", whiteSpace: "nowrap" }}>{w.prize}</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#D4AF37" }}>{w.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

{/* ── REFERRAL TEASER ── */}
      <section style={{ padding: "60px 24px", textAlign: "center", position: "relative", backgroundImage: "url('/images/bg1.png')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(5,5,5,0.80)", zIndex: 0 }} />
        <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <span className="tag">REFER & EARN</span>
          <h2 style={{ fontSize:"clamp(22px,3.5vw,32px)", fontWeight:800, margin:"12px 0 10px" }}>Share the Luck, Earn Free Tickets</h2>
          <p style={{ color:"rgba(240,236,228,0.5)", fontSize:15, marginBottom:28 }}>Every 5 friends = 1 free ticket for you</p>
          <button onClick={() => setCurrentPage("refer")} className="btn-outline" style={{ padding:"12px 32px", fontSize:14 }}>Refer & Earn →</button>
        </div>
        </div>
      </section>

      {/* ── SPONSORS ── */}
      <section id="sponsors" style={{ padding: "56px 24px", background: "#050505", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ textAlign: "center", fontSize: 11, color: "rgba(240,236,228,0.3)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 32, fontWeight: 600 }}>Our Sponsors & Partners</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "center", alignItems: "center" }}>
            {[
              { src: "/images/sp-apple.jpg", label: "Apple" },
              { src: "/images/sp-mastercard.jpg", label: "Mastercard" },
              { src: "/images/sp-fedex.jpg", label: "FedEx" },
              { src: "/images/sp-redbull.jpg", label: "Red Bull" },
              { src: "/images/sp-rbc.jpg", label: "RBC" },
              { src: "/images/sp-canadian.jpg", label: "Canadian" },
            ].map((sp, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, transition: "transform 0.2s", cursor: "default" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "translateY(0)"}>
                <div style={{ width: 80, height: 48, borderRadius: 8, overflow: "hidden", background: "rgba(255,255,255,0.92)", display: "flex", alignItems: "center", justifyContent: "center", padding: "6px 10px" }}>
                  <img src={sp.src} alt={sp.label} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
                </div>
                <span style={{ fontSize: 11, color: "rgba(240,236,228,0.4)", fontWeight: 600, letterSpacing: "0.06em" }}>{sp.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ TEASER ── */}
      <section style={{ padding: "60px 24px", textAlign: "center", position: "relative", backgroundImage: "url('/images/bg2.png')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(5,5,5,0.82)", zIndex: 0 }} />
        <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <span className="tag">FAQ</span>
          <h2 style={{ fontSize:"clamp(22px,3.5vw,32px)", fontWeight:800, margin:"12px 0 10px" }}>Have Questions?</h2>
          <p style={{ color:"rgba(240,236,228,0.5)", fontSize:15, marginBottom:28 }}>Find answers to everything about LuckyGifts</p>
          <button onClick={() => setCurrentPage("faq")} className="btn-outline" style={{ padding:"12px 32px", fontSize:14 }}>View FAQ →</button>
        </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.07)", padding: "48px 24px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: "#c9a84c", marginBottom: 20 }}>{t.brand}</div>
        <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 20 }} />
        {/* License Modal */}
        {showLicenseModal && (
          <div className="modal-overlay" onClick={() => setShowLicenseModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 600, textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: "#D4AF37" }}>Licensed and Authorized By</h2>
                <button onClick={() => setShowLicenseModal(false)} style={{ background: "none", border: "none", color: "#f0ece4", fontSize: 22, cursor: "pointer" }}>✕</button>
              </div>
              <p style={{ color: "rgba(240,236,228,0.5)", fontSize: 14, marginBottom: 28 }}>LuckyGifts operates under full legal compliance with recognized governing bodies.</p>
              <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", alignItems: "center", marginBottom: 24 }}>
                {[
                  { src: "/images/license1.png", alt: "Competition Bureau Canada", w: 200 },
                  { src: "/images/license2.png", alt: "AGCO Ontario", w: 140 },
                  { src: "/images/license3.png", alt: "Consumer Protection Ontario", w: 140 },
                ].map((lic, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.97)", borderRadius: 12, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img src={lic.src} alt={lic.alt} style={{ width: lic.w, height: "auto", display: "block", objectFit: "contain" }} />
                  </div>
                ))}
              </div>
              <button onClick={() => setShowLicenseModal(false)} className="btn-gold" style={{ padding: "11px 28px", fontSize: 14 }}>Close</button>
            </div>
          </div>
        )}
        <div style={{ display: "flex", gap: 24, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
          <span onClick={() => setCurrentPage("terms")} style={{ fontSize: 13, color: "rgba(240,236,228,0.4)", cursor: "pointer", textDecoration: "underline", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget.style.color = "#c9a84c")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,236,228,0.4)")}>{t.footer.terms}</span>
          <span onClick={() => setCurrentPage("privacy")} style={{ fontSize: 13, color: "rgba(240,236,228,0.4)", cursor: "pointer", textDecoration: "underline", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget.style.color = "#c9a84c")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,236,228,0.4)")}>{t.footer.privacy}</span>
          <span onClick={() => setCurrentPage("about")} style={{ fontSize: 13, color: "rgba(240,236,228,0.4)", cursor: "pointer", textDecoration: "underline", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget.style.color = "#c9a84c")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,236,228,0.4)")}>About Us</span>
          <span onClick={() => setShowLicenseModal(true)} style={{ fontSize: 13, color: "rgba(212,175,55,0.7)", cursor: "pointer", textDecoration: "underline", transition: "color 0.2s", fontWeight: 600 }} onMouseEnter={e => (e.currentTarget.style.color = "#D4AF37")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(212,175,55,0.7)")}>🏛 License</span>
          <span onClick={() => setCurrentPage("whytrust")} style={{ fontSize: 13, color: "rgba(240,236,228,0.4)", cursor: "pointer", textDecoration: "underline", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget.style.color = "#c9a84c")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,236,228,0.4)")}>Why Trust Us</span>
        </div>
        <p style={{ fontSize: 13, color: "rgba(240,236,228,0.3)" }}>{t.footer.rights}</p>
      </footer>

      {/* ── CART MODAL ── */}
      {showCart && (
        <div className="modal-overlay" onClick={() => setShowCart(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800 }}>{t.cart.title}</h2>
              <button onClick={() => setShowCart(false)} style={{ background: "none", border: "none", color: "#f0ece4", fontSize: 22, cursor: "pointer" }}>✕</button>
            </div>
            {cartItems.length === 0 ? (
              <p style={{ color: "rgba(240,236,228,0.5)", textAlign: "center", padding: "32px 0" }}>{t.cart.empty}</p>
            ) : (
              <>
                {cartItems.map((item, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{item.img} {item.name}</div>
                      <div style={{ fontSize: 12, color: "rgba(240,236,228,0.4)", marginTop: 2 }}>Qty: {item.qty} · +{item.tickets * item.qty} tickets</div>
                    </div>
                    <span style={{ fontWeight: 700, color: "#c9a84c" }}>${item.price * item.qty}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", fontWeight: 700, fontSize: 18 }}>
                  <span>{t.cart.total}</span>
                  <span style={{ color: "#c9a84c" }}>${cartTotal}</span>
                </div>
                <div style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 8, padding: "10px 16px", marginBottom: 20, fontSize: 14, color: "#c9a84c" }}>
                  🎟 {t.cart.tickets}: +{cartTickets}
                </div>
                <p style={{ fontSize: 13, color: "rgba(240,236,228,0.5)", marginBottom: 12 }}>{t.cart.payWith}:</p>
                <div style={{ display: "flex", gap: 12, flexDirection: "column" }}>
                  <button onClick={() => { setShowCart(false); setShowPayment(true); setPaymentStep("select"); }} className="btn-gold" style={{ padding: "14px", fontSize: 15 }}>
                    {t.cart.checkout} →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── PAYMENT MODAL ── */}
      {showPayment && (
        <div className="modal-overlay" onClick={() => { if (paymentStep !== "processing") { setShowPayment(false); setPaymentStep("select"); } }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            {paymentStep === "select" && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                  <h2 style={{ fontSize: 22, fontWeight: 800 }}>{t.payment.title}</h2>
                  <button onClick={() => setShowPayment(false)} style={{ background: "none", border: "none", color: "#f0ece4", fontSize: 22, cursor: "pointer" }}>✕</button>
                </div>
                <div style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 10, padding: "16px 20px", marginBottom: 28, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 15 }}>{t.cart.total}</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: "#c9a84c" }}>${cartTotal}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <button onClick={() => handleCheckout("stripe")} className="stripe-btn">
                    <svg width="20" height="20" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="6" fill="#635BFF"/><path d="M18.5 16.5c0-1.1.9-1.5 2.3-1.5 2.1 0 4.7.6 6.6 1.7v-6.3c-2.2-.9-4.4-1.2-6.6-1.2-5.4 0-9 2.8-9 7.5 0 7.3 10.1 6.1 10.1 9.2 0 1.3-1.1 1.7-2.6 1.7-2.3 0-5.2-.9-7.5-2.2v6.4c2.5 1.1 5.1 1.6 7.5 1.6 5.5 0 9.3-2.7 9.3-7.5-.1-7.9-10.1-6.5-10.1-9.4z" fill="white"/></svg>
                    {t.payment.stripe}
                  </button>
                  <button onClick={() => handleCheckout("paypal")} className="paypal-btn">
                    <svg width="20" height="20" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="6" fill="#FFC439"/><text x="5" y="28" fontSize="18" fontWeight="bold" fill="#003087">PP</text></svg>
                    {t.payment.paypal}
                  </button>
                </div>
                <p style={{ fontSize: 11, color: "rgba(240,236,228,0.35)", textAlign: "center", marginTop: 16 }}>🔒 Payments are secure and encrypted</p>
              </>
            )}
            {paymentStep === "processing" && (
              <div style={{ textAlign: "center", padding: "48px 24px" }}>
                <div className="spinner" />
                <p style={{ marginTop: 24, fontSize: 16, color: "rgba(240,236,228,0.7)" }}>{t.payment.processing}</p>
                <p style={{ fontSize: 13, color: "rgba(240,236,228,0.4)", marginTop: 8 }}>via {paymentMethod === "stripe" ? "Stripe" : "PayPal"}</p>
              </div>
            )}
            {paymentStep === "success" && (
              <div style={{ textAlign: "center", padding: "48px 24px" }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
                <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 12 }}>{t.payment.success}</h2>
                <div style={{ fontSize: 18, color: "#c9a84c", marginBottom: 24, fontWeight: 700 }}>+{cartTickets} {t.payment.ticketsAdded}</div>
                <div style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 10, padding: "16px", marginBottom: 28, fontSize: 14, color: "rgba(240,236,228,0.7)" }}>
                  Your total tickets: <span style={{ color: "#c9a84c", fontWeight: 700 }}>{userTickets}</span>
                </div>
                <button onClick={() => { setShowPayment(false); setPaymentStep("select"); }} className="btn-gold" style={{ padding: "12px 32px", fontSize: 15 }}>{t.payment.close}</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── AUTH MODAL ── */}
      {showAuth && (
        <AuthModal
          t={t}
          mode={authMode}
          onSwitch={() => setAuthMode(m => m === "login" ? "register" : "login")}
          onClose={() => setShowAuth(false)}
          onSubmit={handleAuthSubmit}
        />
      )}

      {/* ── SPIN WHEEL POPUP ── */}
      {showSpinWheel && (
        <div className="modal-overlay" onClick={() => { if (!isSpinning) setShowSpinWheel(false); }}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 500, textAlign: "center", background: "linear-gradient(160deg,#100900,#0a0800,#050505)", border: "1px solid rgba(212,175,55,0.3)", padding: "36px 32px 28px", boxShadow: "0 0 80px rgba(212,175,55,0.15), 0 32px 80px rgba(0,0,0,0.8)" }}>
            {/* Confetti */}
            {showConfetti && Array.from({length:20}).map((_,i) => (
              <div key={i} className="confetti-piece" style={{ left:`${Math.random()*100}vw`, background:`hsl(${40+Math.random()*30},90%,60%)`, width:8+Math.random()*8, height:8+Math.random()*8, animationDelay:`${Math.random()*1}s`, animationDuration:`${2+Math.random()*2}s` }} />
            ))}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 4 }}>
              <div style={{ width: 32, height: 1, background: "linear-gradient(90deg,transparent,#D4AF37)" }} />
              <span style={{ fontSize: 22, filter: "drop-shadow(0 0 8px rgba(212,175,55,0.6))" }}>✦</span>
              <div style={{ width: 32, height: 1, background: "linear-gradient(90deg,#D4AF37,transparent)" }} />
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 800, background: "linear-gradient(135deg,#D4AF37,#fff8e7,#D4AF37)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundSize:"200% auto", animation:"shimmer 4s linear infinite", letterSpacing:"-0.01em", marginBottom: 4 }}>Lucky Spin</h2>
            <p style={{ color: "rgba(240,236,228,0.45)", fontSize: 13, marginBottom: 20, letterSpacing: "0.04em", textTransform: "uppercase" }}>Spin once per day · Win exclusive rewards</p>

            {/* Luxury Spin Wheel */}
            <div style={{ position: "relative", width: 280, height: 280, margin: "0 auto 24px" }}>
              {/* Outer decorative ring */}
              <div style={{ position: "absolute", inset: -6, borderRadius: "50%", background: "linear-gradient(135deg,#D4AF37,#8B6914,#D4AF37,#f0d060)", padding: 4, zIndex: 0 }}>
                <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#050505" }} />
              </div>
              {/* Inner glow */}
              <div style={{ position: "absolute", inset: 0, borderRadius: "50%", boxShadow: "0 0 40px rgba(212,175,55,0.35), inset 0 0 30px rgba(0,0,0,0.5)", zIndex: 1, pointerEvents: "none" }} />
              <svg viewBox="0 0 280 280" width="280" height="280" style={{ position: "relative", zIndex: 2, transform: `rotate(${spinDeg}deg)`, transition: isSpinning ? "transform 4.2s cubic-bezier(0.17,0.67,0.08,1.0)" : "none", borderRadius:"50%", filter:"drop-shadow(0 0 24px rgba(212,175,55,0.5))" }}>
                <defs>
                  <radialGradient id="segGrad0" cx="70%" cy="30%" r="70%"><stop offset="0%" stopColor="#F0D060"/><stop offset="100%" stopColor="#B8860B"/></radialGradient>
                  <radialGradient id="segGrad1" cx="70%" cy="30%" r="70%"><stop offset="0%" stopColor="#1a1a1a"/><stop offset="100%" stopColor="#0a0800"/></radialGradient>
                  <radialGradient id="segGrad2" cx="70%" cy="30%" r="70%"><stop offset="0%" stopColor="#D4AF37"/><stop offset="100%" stopColor="#8B6914"/></radialGradient>
                  <radialGradient id="segGrad3" cx="70%" cy="30%" r="70%"><stop offset="0%" stopColor="#2d1a00"/><stop offset="100%" stopColor="#1a0f00"/></radialGradient>
                  <filter id="segShadow"><feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#000" floodOpacity="0.5"/></filter>
                  <filter id="textGlow"><feGaussianBlur stdDeviation="1" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                </defs>
                {[
                  { label: "+1 Ticket", short: "+1", color: "#2a1800", textColor: "#F0D060", accent: "#D4AF37" },
                  { label: "+2 Tickets", short: "+2", color: "#0a0a0a", textColor: "#fff8e7", accent: "#c9a84c" },
                  { label: "+3 Tickets", short: "+3", color: "#1a1000", textColor: "#F0D060", accent: "#D4AF37" },
                  { label: "VIP Entry", short: "VIP", color: "#0d0d0d", textColor: "#D4AF37", accent: "#D4AF37" },
                  { label: "Free Spin", short: "FREE", color: "#0d1a00", textColor: "#90e050", accent: "#4ade80" },
                  { label: "5% Off", short: "5%", color: "#000d1a", textColor: "#7dd3fc", accent: "#38bdf8" },
                  { label: "10% Off", short: "10%", color: "#1a0d00", textColor: "#F0D060", accent: "#D4AF37" },
                  { label: "Mystery", short: "🎁", color: "#0d001a", textColor: "#e0aaff", accent: "#c084fc" },
                ].map((seg, i) => {
                  const n = 8;
                  const angle = (360 / n) * i;
                  const rad = (angle - 90) * Math.PI / 180;
                  const rad2 = (angle - 90 + 360/n) * Math.PI / 180;
                  const r = 134, cx = 140, cy = 140;
                  const x1 = cx + r * Math.cos(rad), y1 = cy + r * Math.sin(rad);
                  const x2 = cx + r * Math.cos(rad2), y2 = cy + r * Math.sin(rad2);
                  const midAngle = (rad + rad2) / 2;
                  const lx = cx + (r * 0.62) * Math.cos(midAngle);
                  const ly = cy + (r * 0.62) * Math.sin(midAngle);
                  const lix = cx + (r * 0.88) * Math.cos(midAngle);
                  const liy = cy + (r * 0.88) * Math.sin(midAngle);
                  return (
                    <g key={i}>
                      <path d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`} fill={seg.color} stroke={seg.accent} strokeWidth="0.8" strokeOpacity="0.5"/>
                      {/* Accent arc near rim */}
                      <path d={`M${cx + (r*0.82) * Math.cos(rad + 0.04)},${cy + (r*0.82) * Math.sin(rad + 0.04)} A${r*0.82},${r*0.82} 0 0,1 ${cx + (r*0.82) * Math.cos(rad2 - 0.04)},${cy + (r*0.82) * Math.sin(rad2 - 0.04)}`} fill="none" stroke={seg.accent} strokeWidth="1.5" strokeOpacity="0.4"/>
                      {/* Dot accent near rim */}
                      <circle cx={lix} cy={liy} r="2.5" fill={seg.accent} opacity="0.7"/>
                      {/* Label text */}
                      <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fill={seg.textColor} fontSize="11" fontWeight="800" fontFamily="'Sora',sans-serif" letterSpacing="0.05em" filter="url(#textGlow)">{seg.short}</text>
                    </g>
                  );
                })}
                {/* Center decorative rings */}
                <circle cx="140" cy="140" r="22" fill="#0a0800" stroke="#D4AF37" strokeWidth="2.5"/>
                <circle cx="140" cy="140" r="15" fill="linear-gradient(135deg,#D4AF37,#8B6914)" stroke="#f0d060" strokeWidth="1"/>
                <circle cx="140" cy="140" r="15" fill="#1a0f00"/>
                <circle cx="140" cy="140" r="10" fill="#D4AF37" opacity="0.15"/>
                <text x="140" y="140" textAnchor="middle" dominantBaseline="middle" fill="#D4AF37" fontSize="16" fontWeight="800">✦</text>
              </svg>
              {/* Gold pointer */}
              <div style={{ position: "absolute", top: -2, left: "50%", transform: "translateX(-50%)", zIndex: 10, filter: "drop-shadow(0 2px 8px rgba(212,175,55,0.8))" }}>
                <svg width="24" height="32" viewBox="0 0 24 32">
                  <defs><linearGradient id="ptrGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F0D060"/><stop offset="100%" stopColor="#8B6914"/></linearGradient></defs>
                  <polygon points="12,28 2,4 22,4" fill="url(#ptrGrad)" stroke="#D4AF37" strokeWidth="1"/>
                  <circle cx="12" cy="6" r="3" fill="#fff8e7"/>
                </svg>
              </div>
            </div>

            {/* Result */}
            {!isLoggedIn ? (
              <div style={{ marginBottom: 20 }}>
                <div style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: 12, padding: "16px", marginBottom: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 20, marginBottom: 8 }}>🔐</div>
                  <div style={{ fontSize: 14, color: "rgba(240,236,228,0.7)", marginBottom: 12 }}>Create your account and spin the wheel to win free tickets.</div>
                  <button onClick={() => { setShowSpinWheel(false); setShowAuth(true); setAuthMode("register"); }} className="btn-gold" style={{ padding: "12px 28px", fontSize: 14, width: "100%" }}>Register / Login</button>
                </div>
              </div>
            ) : !canSpinToday() ? (
              <div style={{ marginBottom: 20, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>⏰</div>
                <div style={{ fontSize: 14, color: "rgba(240,236,228,0.65)", lineHeight: 1.6 }}>You already spun the wheel today.<br/>Come back tomorrow for another chance!</div>
              </div>
            ) : spinResult ? (
              <div style={{ animation: "rewardPop 0.5s ease", marginBottom: 20 }}>
                <div style={{ fontSize: 14, color: "rgba(240,236,228,0.5)", marginBottom: 4 }}>🎉 Congratulations! You won:</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: "#D4AF37", marginBottom: 8 }}>{spinResult}</div>
                {pendingReward && (
                  <div style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", borderRadius: 10, padding: "10px 16px", marginBottom: 12 }}>
                    <div style={{ fontSize: 12, color: "#D4AF37", fontWeight: 700, marginBottom: 4 }}>⏳ PENDING REWARD</div>
                    <div style={{ fontSize: 13, color: "rgba(240,236,228,0.6)" }}>Complete a purchase to activate your reward.</div>
                  </div>
                )}
                <button onClick={() => { setShowSpinWheel(false); setCurrentPage("dreamstore"); }} className="btn-gold" style={{ padding: "12px 28px", fontSize: 14, marginRight: 8, width: "100%" }}>✨ Use your tickets now in Dream Store</button>
              </div>
            ) : (
              <div style={{ marginBottom: 20 }}>
                {pendingReward && !spinResult && (
                  <div style={{ background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", borderRadius: 10, padding: "8px 14px", marginBottom: 12, fontSize: 12, color: "rgba(255,150,150,0.9)" }}>
                    ⚠️ Spinning again will lose your pending: <strong>{pendingReward.label}</strong>
                  </div>
                )}
                <div style={{ fontSize: 11, color: "rgba(240,236,228,0.35)", marginBottom: 8, textAlign: "center" }}>Spin once every 24 hours and win free tickets or rewards.</div>
                <button onClick={handleSpin} disabled={isSpinning} className="btn-gold" style={{ padding: "14px 40px", fontSize: 16, fontWeight: 800, width: "100%", boxShadow: "0 0 28px rgba(212,175,55,0.4)", letterSpacing: "0.04em" }}>
                  {isSpinning ? "✨ Spinning..." : "SPIN NOW"}
                </button>
              </div>
            )}
            <button onClick={() => { setShowSpinWheel(false); setShowAutoSpin(false); }} style={{ background: "none", border: "none", color: "rgba(240,236,228,0.35)", fontSize: 13, cursor: "pointer" }}>Close</button>
          </div>
        </div>
      )}

      {/* Pending reward reminder badge */}
      {pendingReward && !showSpinWheel && (
        <div onClick={() => setShowSpinWheel(true)} style={{ position: "fixed", bottom: 88, right: 28, background: "linear-gradient(135deg,#D4AF37,#f0d060)", color: "#000", borderRadius: 12, padding: "10px 16px", cursor: "pointer", zIndex: 849, fontSize: 13, fontWeight: 700, boxShadow: "0 4px 20px rgba(212,175,55,0.5)", display: "flex", alignItems: "center", gap: 8, animation: "floatBtn 2.5s ease-in-out infinite" }}>
          ⏳ Pending: {pendingReward.label} <span style={{ opacity: 0.7, fontSize: 11 }}>→ Buy to claim</span>
        </div>
      )}

      {/* ── FLOATING START NOW BUTTON ── */}
      <button
        className="floating-cta btn-gold"
        onClick={() => { if (isLoggedIn) { document.getElementById("store")?.scrollIntoView({ behavior: "smooth" }); } else { setShowAuth(true); setAuthMode("register"); } }}
        style={{ padding: "13px 22px", fontSize: 14, fontWeight: 800, borderRadius: 50, boxShadow: "0 4px 24px rgba(212,175,55,0.5), 0 0 0 3px rgba(212,175,55,0.15)", letterSpacing: "0.04em" }}>
        ▶ Start Now
      </button>
    </div>
  );
}

// ─── PAGE WRAPPER ─────────────────────────────────────────────────────────────
function PageWrapper({ children, onBack }: { children: React.ReactNode; onBack: () => void }) {
  return (
    <div style={{ background: "#050505", color: "#f0ece4", minHeight: "100vh", fontFamily: "'Sora', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; } .page-section { max-width: 820px; margin: 0 auto; padding: 100px 24px 80px; } h1.page-title { font-size: clamp(32px,5vw,56px); font-weight: 800; background: linear-gradient(135deg,#D4AF37,#fff8e7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 40px; } h2.page-sub { font-size: 20px; font-weight: 700; color: #D4AF37; margin: 32px 0 12px; } p.page-p { color: rgba(240,236,228,0.7); line-height: 1.8; font-size: 16px; margin-bottom: 16px; } .trust-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 28px; margin-bottom: 20px; transition: all 0.3s; } .trust-card:hover { border-color: rgba(201,168,76,0.3); transform: translateY(-2px); } .trust-icon { font-size: 28px; margin-bottom: 12px; } .back-btn { background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.3); color: #c9a84c; border-radius: 8px; padding: 10px 20px; cursor: pointer; font-size: 14px; font-weight: 600; display: inline-flex; align-items: center; gap: 8px; margin-bottom: 32px; transition: all 0.2s; } .back-btn:hover { background: rgba(201,168,76,0.2); }`}</style>
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 900, background: "rgba(5,5,5,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 24px", height: 72, display: "flex", alignItems: "center" }}>
        <span style={{ fontSize: 22, fontWeight: 800, color: "#c9a84c", cursor: "pointer" }} onClick={onBack}>LuckyGifts</span>
        <button className="back-btn" onClick={onBack} style={{ marginLeft: 24, marginBottom: 0 }}>← Back to Home</button>
      </div>
      <div className="page-section">{children}</div>
    </div>
  );
}

// ─── WHY TRUST US PAGE ────────────────────────────────────────────────────────
function WhyTrustUsPage({ onBack }: { onBack: () => void }) {
  const sections = [
    { icon: "🔍", title: "Transparent Prize System", text: "At LuckyGifts, transparency is our top priority. Every draw is conducted using a fair and verifiable system to ensure that all participants have an equal chance of winning. We clearly display the number of entries, the draw dates, and the winners for every prize." },
    { icon: "🏆", title: "Real Winners – Real Rewards", text: "Our platform is built on real experiences. Winners are announced publicly, and many of them share their stories with our community. We believe that seeing real people win real prizes is the best proof of trust." },
    { icon: "🔒", title: "Secure Payments", text: "We use trusted and secure payment technologies to protect every transaction. Your personal and payment information is encrypted and handled with strict security standards." },
    { icon: "⚡", title: "Instant Entry with Every Purchase", text: "Every purchase you make automatically gives you entries into our prize draws. There are no hidden steps or complicated rules. Buy a product you like, and you are instantly entered into the draw." },
    { icon: "👥", title: "Trusted by a Growing Community", text: "Thousands of users join our platform to try their luck every day. Our community continues to grow because people enjoy the excitement of winning while receiving real products in return." },
    { icon: "📋", title: "Fair and Clear Rules", text: "All draws follow clear rules that are available to everyone. We make sure that the process is simple, honest, and easy to understand so that users always know how everything works." },
    { icon: "💬", title: "Customer Support", text: "Our support team is always ready to help. Whether you have a question about an order, a draw, or your account, you can contact us and receive assistance quickly." },
    { icon: "🎰", title: "A New Way to Win Big", text: "LuckyGifts offers a unique experience where small purchases can lead to life-changing prizes such as cash rewards, luxury cars, electronics, and more." },
  ];
  return (
    <PageWrapper onBack={onBack}>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      <h1 className="page-title">Why Trust Us</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 20 }}>
        {sections.map((s, i) => (
          <div key={i} className="trust-card">
            <div className="trust-icon">{s.icon}</div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#c9a84c", marginBottom: 10 }}>{s.title}</h2>
            <p style={{ color: "rgba(240,236,228,0.7)", lineHeight: 1.75, fontSize: 15 }}>{s.text}</p>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

// ─── ABOUT US PAGE ────────────────────────────────────────────────────────────
function AboutUsPage({ onBack }: { onBack: () => void }) {
  return (
    <PageWrapper onBack={onBack}>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      <h1 className="page-title">About Us</h1>
      <div style={{ background: "linear-gradient(135deg,rgba(201,168,76,0.08),rgba(201,168,76,0.02))", border: "1px solid rgba(201,168,76,0.25)", borderRadius: 20, padding: "40px 36px", marginBottom: 40 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#D4AF37", marginBottom: 16 }}>Welcome</h2>
        <p className="page-p">Welcome to our platform — where opportunity meets excitement.</p>
        <p className="page-p">We are a platform specialized in organizing large-scale events at the global level. Our mission is to create and manage festivals for our partners, organize competitions for participants, and ensure the highest possible chances of winning.</p>
        <p className="page-p">Our mission is simple: to give everyone the chance to win life-changing cash prizes while enjoying a transparent, fair, and exciting experience.</p>
        <p className="page-p">Every draw is designed with fairness and transparency.</p>
        <p className="page-p" style={{ color: "#c9a84c", fontWeight: 600 }}>We believe that dreams should be within reach.</p>
      </div>
      <h2 style={{ fontSize: 26, fontWeight: 800, color: "#D4AF37", marginBottom: 24 }}>What makes us different?</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
        {[
          { icon: "🔍", label: "Transparent Draws" },
          { icon: "💰", label: "Real Cash Prizes" },
          { icon: "🔒", label: "Secure Platform" },
          { icon: "⚡", label: "Simple Participation" },
        ].map((item, i) => (
          <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "28px 20px", textAlign: "center", transition: "all 0.3s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.35)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#c9a84c" }}>{item.label}</div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

// ─── TERMS & CONDITIONS PAGE ──────────────────────────────────────────────────
function TermsPage({ onBack }: { onBack: () => void }) {
  const sections = [
    { num: "1", title: "Introduction", text: "Welcome to LuckyGifts. By accessing or using our platform, you agree to be bound by these Terms and Conditions. Please read them carefully before making any purchase or participating in any draw." },
    { num: "2", title: "Eligibility", text: "To participate in LuckyGifts draws and purchase products, you must be at least 18 years of age and a legal resident of a country where such participation is permitted by local law. By using our platform, you confirm that you meet these requirements." },
    { num: "3", title: "How It Works", text: "LuckyGifts operates as a gift-purchase platform where every eligible purchase grants the buyer one or more entries into prize draws. The number of entries is determined by the value of the purchase. Entries are non-transferable and linked to the purchasing account." },
    { num: "4", title: "Ticket Allocation", text: "Every $25 spent on eligible products grants one (1) standard draw ticket. VIP packages grant additional VIP draw tickets as specified in the package description. Tickets are assigned to the registered account used for the purchase and cannot be transferred to another account." },
    { num: "5", title: "Prize Draws", text: "All prize draws are conducted using a certified random number generator that is independently audited to ensure fairness. Draw dates are published in advance on our platform. Participation in a draw does not guarantee winning. The grand prize draw will take place on December 31, 2026 at 10:00 PM." },
    { num: "6", title: "Winners and Prize Claiming", text: "Winners are selected randomly and notified via the email address associated with their account within 24 hours of the draw. Winners must verify their identity and provide any documentation required to claim their prize. Prizes not claimed within 30 days of notification may be forfeited." },
    { num: "7", title: "Payment and Pricing", text: "All prices are listed in US Dollars (USD). We accept payment via credit/debit cards (Stripe) and PayPal. All transactions are encrypted and processed securely. LuckyGifts does not store full payment card details on its servers." },
    { num: "8", title: "Refunds and Returns", text: "Physical gift products may be returned in their original, unopened condition within 14 days of delivery for a full refund of the product price. Draw tickets associated with returned purchases will be deactivated. Refunds will be processed within 7–10 business days. Digital or VIP package purchases are non-refundable once the draw has commenced." },
    { num: "9", title: "Account Responsibility", text: "Each user may register only one account. You are responsible for maintaining the confidentiality of your account credentials. Any activity conducted through your account is your responsibility. LuckyGifts reserves the right to suspend or terminate accounts found to be in violation of these terms." },
    { num: "10", title: "Prohibited Conduct", text: "Users are prohibited from attempting to manipulate draw outcomes, using automated systems to purchase tickets, creating multiple accounts, engaging in fraudulent payment activity, or violating any applicable laws or regulations. Violations may result in immediate account termination and forfeiture of all tickets and prizes." },
    { num: "11", title: "Privacy and Data Protection", text: "LuckyGifts collects and processes personal data in accordance with our Privacy Policy. We do not sell or share your personal information with third parties for marketing purposes without your consent. By using our platform, you consent to the collection and use of data as described in our Privacy Policy." },
    { num: "12", title: "Limitation of Liability", text: "LuckyGifts is not liable for any indirect, incidental, or consequential damages arising from your use of the platform. Our total liability in connection with any claim is limited to the amount paid by you for the relevant purchase. Nothing in these terms excludes liability for fraud or fraudulent misrepresentation." },
    { num: "13", title: "Changes to Terms", text: "LuckyGifts reserves the right to update or modify these Terms and Conditions at any time. Users will be notified of significant changes via email or a prominent notice on our platform. Continued use of the platform following notification constitutes acceptance of the revised terms." },
  ];
  return (
    <PageWrapper onBack={onBack}>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      <h1 className="page-title">Terms & Conditions</h1>
      <p style={{ color: "rgba(240,236,228,0.5)", fontSize: 14, marginBottom: 40 }}>Last updated: January 2026</p>
      {sections.map((s, i) => (
        <div key={i} style={{ marginBottom: 32, paddingBottom: 32, borderBottom: i < sections.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "#D4AF37", marginBottom: 10 }}>
            <span style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: 6, padding: "2px 10px", fontSize: 13, marginRight: 10 }}>{s.num}</span>
            {s.title}
          </h2>
          <p style={{ color: "rgba(240,236,228,0.7)", lineHeight: 1.8, fontSize: 15 }}>{s.text}</p>
        </div>
      ))}
    </PageWrapper>
  );
}

// ─── FAQ ACCORDION ────────────────────────────────────────────────────────────
function FAQAccordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div>
      {items.map((item, i) => (
        <div key={i} className="faq-item">
          <button onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", background: "none", border: "none", color: "#f0ece4", textAlign: "left", padding: "0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <span style={{ fontWeight: 600, fontSize: 16 }}>{item.q}</span>
            <span style={{ color: "#c9a84c", fontSize: 20, flexShrink: 0, transition: "transform 0.2s", transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
          </button>
          {open === i && (
            <div style={{ marginTop: 12, color: "rgba(240,236,228,0.65)", lineHeight: 1.7, fontSize: 15, animation: "fadeUp 0.25s ease" }}>
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── AUTH MODAL ───────────────────────────────────────────────────────────────
function AuthModal({ t, mode, onSwitch, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", promo: "", password: "" });
  const a = t.auth;
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 420 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>{mode === "register" ? a.register : a.signIn}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#f0ece4", fontSize: 22, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {mode === "register" && (
            <div>
              <label style={{ fontSize: 13, color: "rgba(240,236,228,0.6)", display: "block", marginBottom: 6 }}>{a.name} *</label>
              <input value={form.name} onChange={set("name")} placeholder={a.namePh} required />
            </div>
          )}
          <div>
            <label style={{ fontSize: 13, color: "rgba(240,236,228,0.6)", display: "block", marginBottom: 6 }}>{a.email} *</label>
            <input type="email" value={form.email} onChange={set("email")} placeholder={a.emailPh} required />
          </div>
          {mode === "register" && (
            <div>
              <label style={{ fontSize: 13, color: "rgba(240,236,228,0.6)", display: "block", marginBottom: 6 }}>{a.phone} *</label>
              <input type="tel" value={form.phone} onChange={set("phone")} placeholder={a.phonePh} required />
            </div>
          )}
          <div>
            <label style={{ fontSize: 13, color: "rgba(240,236,228,0.6)", display: "block", marginBottom: 6 }}>{a.password}</label>
            <input type="password" value={form.password} onChange={set("password")} placeholder={a.passwordPh} />
          </div>
          {mode === "register" && (
            <div>
              <label style={{ fontSize: 13, color: "rgba(240,236,228,0.6)", display: "block", marginBottom: 6 }}>{a.promo}</label>
              <input value={form.promo} onChange={set("promo")} placeholder={a.promoPh} />
            </div>
          )}
          <button onClick={() => { if (!form.email) return; onSubmit(form); }} className="btn-gold" style={{ padding: "14px", fontSize: 15, marginTop: 8 }}>
            {mode === "register" ? a.submit : a.loginSubmit}
          </button>
          <button onClick={onSwitch} style={{ background: "none", border: "none", color: "rgba(240,236,228,0.5)", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>
            {mode === "register" ? a.switchLogin : a.switchRegister}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── FAQ PAGE ─────────────────────────────────────────────────────────────────
function FAQPage({ t, onBack }: { t: any; onBack: () => void }) {
  return (
    <PageWrapper onBack={onBack}>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      <h1 className="page-title">FAQ</h1>
      <p style={{ color: "rgba(240,236,228,0.5)", fontSize: 15, marginBottom: 40 }}>{t.faq.sub}</p>
      <FAQAccordion items={t.faq.items} />
      <div style={{ textAlign: "center", marginTop: 48 }}>
        <p style={{ color: "rgba(240,236,228,0.5)", marginBottom: 16, fontSize: 15 }}>Still have questions?</p>
        <a href="mailto:Luckygifts2026@gmail.com" className="btn-gold" style={{ display: "inline-block", padding: "14px 32px", fontSize: 15, textDecoration: "none" }}>{t.faq.support} ✉️</a>
      </div>
    </PageWrapper>
  );
}

// ─── REFERRAL PAGE ────────────────────────────────────────────────────────────
function ReferralPage({ t, isLoggedIn, user, copiedRef, setCopiedRef, onBack }: { t: any; isLoggedIn: boolean; user: any; copiedRef: boolean; setCopiedRef: (v: boolean) => void; onBack: () => void }) {
  return (
    <PageWrapper onBack={onBack}>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      <h1 className="page-title">{t.referral.title}</h1>
      <h3 style={{ fontSize: 22, color: "#D4AF37", marginBottom: 24 }}>{t.referral.sub}</h3>
      <p style={{ color: "rgba(240,236,228,0.65)", lineHeight: 1.8, fontSize: 16, maxWidth: 560, marginBottom: 40, whiteSpace: "pre-line" }}>{t.referral.desc}</p>
      <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
        {[["1", t.referral.stat1], ["10%", t.referral.stat2], ["AUTO", t.referral.stat3]].map(([val, label], i) => (
          <div key={i} style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: 12, padding: "20px 28px", textAlign: "center", minWidth: 140 }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#D4AF37" }}>{val}</div>
            <div style={{ fontSize: 12, color: "rgba(240,236,228,0.5)", marginTop: 6 }}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "16px 20px", display: "flex", gap: 12, alignItems: "center", maxWidth: 480 }}>
        <input readOnly value={isLoggedIn ? `luckygifts.com/ref/${user?.name?.toLowerCase().replace(/\s/g, "")}` : "Sign in to get your referral link"} style={{ flex: 1, background: "transparent", border: "none", fontSize: 14, color: "rgba(240,236,228,0.6)", outline: "none" }} />
        <button onClick={() => { navigator.clipboard.writeText("https://luckygifts.com/ref/user123"); setCopiedRef(true); setTimeout(() => setCopiedRef(false), 2000); }} className="btn-gold" style={{ padding: "8px 18px", fontSize: 13, flexShrink: 0 }}>
          {copiedRef ? t.referral.copied : t.referral.copy}
        </button>
      </div>
    </PageWrapper>
  );
}

// ─── PRIZES FULL PAGE ─────────────────────────────────────────────────────────
function PrizesPageFull({ t, countdown, onBack }: { t: any; countdown: any; onBack: () => void }) {
  return (
    <PageWrapper onBack={onBack}>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      <h1 className="page-title">{t.prizes.title}</h1>
      {/* Grand Prize */}
      <div style={{ background: "linear-gradient(135deg,rgba(212,175,55,0.14),rgba(212,175,55,0.04))", border: "1px solid rgba(212,175,55,0.35)", borderRadius: 20, padding: "40px 32px", textAlign: "center", marginBottom: 40 }}>
        <span style={{ display: "inline-block", background: "rgba(212,175,55,0.15)", color: "#D4AF37", border: "1px solid rgba(212,175,55,0.3)", borderRadius: 100, padding: "4px 14px", fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: 12 }}>{t.prizes.grand}</span>
        <div style={{ fontSize: "clamp(40px,6vw,72px)", fontWeight: 800, background: "linear-gradient(135deg,#D4AF37,#fff8e7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>$1,000,000</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{t.prizes.grandDesc}</div>
        <p style={{ color: "rgba(240,236,228,0.55)", fontSize: 15 }}>{t.prizes.grandSub}</p>
      </div>
      {/* Countdown */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <p style={{ color: "rgba(240,236,228,0.5)", marginBottom: 16, fontSize: 14 }}>Draw Date: December 31, 2026</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {[{ v: countdown.days, l: "Days" }, { v: countdown.hours, l: "Hours" }, { v: countdown.minutes, l: "Minutes" }, { v: countdown.seconds, l: "Seconds" }].map(({ v, l }, i) => (
            <div key={i} style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.25)", borderRadius: 12, padding: "18px 16px", textAlign: "center", minWidth: 80 }}>
              <div style={{ fontSize: "clamp(24px,4vw,40px)", fontWeight: 800, background: "linear-gradient(135deg,#D4AF37,#fff8e7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{String(v).padStart(2, "0")}</div>
              <div style={{ fontSize: 11, color: "rgba(240,236,228,0.4)", marginTop: 4, letterSpacing: "0.1em", textTransform: "uppercase" as const }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Prize Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
        {[
          { title: "Cash Prizes", icon: "/images/cash-icon.jpg", items: ["$1,000,000", "$100,000", "$10,000"], color: "#22c55e" },
          { title: "Luxury Prizes", icon: "/images/luxury-icon.jpg", items: ["Range Rover", "Rolex Watch", "5-Star Bali Trip", "5-Star Dubai Trip"], color: "#D4AF37" },
          { title: "Tech Prizes", icon: "/images/tech-icon.png", items: ["iPhone 17 Pro Max", "MacBook", "PlayStation 5"], color: "#38bdf8" },
        ].map((cat, i) => (
          <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>
            <div style={{ width: 56, height: 56, borderRadius: 10, overflow: "hidden", marginBottom: 14, background: "rgba(255,255,255,0.08)" }}>
              <img src={cat.icon} alt={cat.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14, color: cat.color }}>{cat.title}</h3>
            {cat.items.map((item, j) => (
              <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: j < cat.items.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <span style={{ color: cat.color, fontSize: 12 }}>✦</span>
                <span style={{ fontSize: 14, color: "rgba(240,236,228,0.8)" }}>{item}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

// ─── HOW IT WORKS FULL PAGE ───────────────────────────────────────────────────
function HowItWinsPageFull({ t, onBack }: { t: any; onBack: () => void }) {
  const steps = [
    { step: 1, title: t.howItWorks?.steps?.[0]?.title || "Choose a Gift", desc: t.howItWorks?.steps?.[0]?.desc || "Pick item — remember you are buying a dream, not only an item.", img: "/images/step1-gift.png", icon: "🎁" },
    { step: 2, title: t.howItWorks?.steps?.[1]?.title || "Get Ticket", desc: t.howItWorks?.steps?.[1]?.desc || "Every item gives you a ticket to enter the draw. The more you shop, the better your odds.", img: "/images/step2-ticket.png", icon: "🎟" },
    { step: 3, title: t.howItWorks?.steps?.[2]?.title || "Win", desc: t.howItWorks?.steps?.[2]?.desc || "Watch the live draw event. Witness every winning ticket drawn in real time.", img: "/images/step3-win.png", icon: "🏆" },
  ];
  return (
    <PageWrapper onBack={onBack}>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      <h1 className="page-title">How to Win</h1>
      <p style={{ color: "rgba(240,236,228,0.5)", fontSize: 15, marginBottom: 48 }}>Three simple steps to your dream prize</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {steps.map(({ step, title, desc, img, icon }, i) => (
          <div key={i} style={{ display: "flex", gap: 28, alignItems: "flex-start", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: 20, overflow: "hidden", flexWrap: "wrap" }}>
            <div style={{ width: "100%", maxWidth: 280, height: 200, flexShrink: 0, overflow: "hidden", position: "relative" }}>
              <img src={img} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,transparent 60%,rgba(5,5,5,0.8))" }} />
            </div>
            <div style={{ padding: "28px 28px 28px 0", flex: 1, minWidth: 240 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#D4AF37,#8B6914)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: "#000", flexShrink: 0 }}>{step}</div>
                <h3 style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(135deg,#fff8e7,#D4AF37)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{title}</h3>
              </div>
              <p style={{ color: "rgba(240,236,228,0.7)", lineHeight: 1.75, fontSize: 16 }}>{desc}</p>
              <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ height: 2, width: 48, background: "linear-gradient(90deg,#D4AF37,transparent)", borderRadius: 2 }} />
                <span style={{ fontSize: 22 }}>{icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

// ─── DREAM STORE PAGE ─────────────────────────────────────────────────────────
function DreamStorePage({ userTickets, userVipTickets, isLoggedIn, addToCart, setShowAuth, setAuthMode, dreamTab, setDreamTab, expandedDraw, setExpandedDraw, luckProgress, liveActivity, setCurrentPage, onBack }: any) {

  const CASH_DRAWS = [
    { title: "Win $1,000,000", prize: "$1,000,000", sold: 18420, total: 25000, date: "Dec 31", from: 25, color: "#D4AF37", icon: "💰" },
    { title: "Win $250,000", prize: "$250,000", sold: 12300, total: 20000, date: "Dec 30", from: 25, color: "#c9a84c", icon: "💵" },
    { title: "Win $100,000", prize: "$100,000", sold: 9800, total: 15000, date: "Dec 28", from: 25, color: "#f0d060", icon: "💸" },
    { title: "Win $50,000", prize: "$50,000", sold: 18420, total: 25000, date: "Dec 27", from: 25, color: "#D4AF37", icon: "🤑" },
    { title: "Win $25,000", prize: "$25,000", sold: 7200, total: 12000, date: "Dec 26", from: 25, color: "#c9a84c", icon: "💴" },
    { title: "Win $10,000", prize: "$10,000", sold: 5100, total: 8000, date: "Dec 25", from: 25, color: "#f0d060", icon: "💶" },
  ];

  const DREAM_PRODUCTS: Record<string, any[]> = {
    VIP: [
      { name: "Lucky Box", price: 49, tickets: 1, imgSrc: "/images/vip1.png", draws: ["$1,000,000", "Luxury Car", "Tech Bundle"], date: "Dec 30" },
      { name: "VIP Prestige Pack", price: 120, tickets: 3, imgSrc: "/images/vip2.jpg", draws: ["$1,000,000", "$250,000", "Luxury Car"], date: "Dec 31" },
      { name: "VIP Diamond", price: 250, tickets: 8, imgSrc: "/images/vip3.jpg", draws: ["$1,000,000", "$250,000", "$100,000", "Luxury Car"], date: "Dec 31" },
    ],
    Cash: [
      { name: "Army Cup", price: 50, tickets: 2, imgSrc: "/images/cash1.jpg", draw: "$1,000,000", date: "Dec 31", odds: "1 in 9,800", prize: "$1,000,000" },
      { name: "RFID Wallet", price: 25, tickets: 1, imgSrc: "/images/cash2.jpg", draw: "$1,000,000", date: "Dec 31", odds: "1 in 18,420", prize: "$1,000,000" },
      { name: "Glowing Dolphin", price: 15, tickets: 1, imgSrc: "/images/cash6.jpg", draw: "$100,000", date: "Dec 28", odds: "1 in 12,000", prize: "$100,000" },
      { name: "Wireless Speaker", price: 30, tickets: 2, imgSrc: "/images/cash5.jpg", draw: "$100,000", date: "Dec 28", odds: "1 in 8,500", prize: "$100,000" },
      { name: "Paris Souvenir", price: 10, tickets: 1, imgSrc: "/images/cash4.jpg", draw: "$10,000", date: "Dec 25", odds: "1 in 4,200", prize: "$10,000" },
      { name: "Physics Decor", price: 20, tickets: 2, imgSrc: "/images/cash3.jpg", draw: "$10,000", date: "Dec 25", odds: "1 in 2,800", prize: "$10,000" },
    ],
    Luxury: [
      { name: "Burj Khalifa Model", price: 25, tickets: 1, imgSrc: "/images/lux2.jpg", draw: "Luxury Car", date: "Dec 29", odds: "1 in 5,000" },
      { name: "Digital Wall Clock", price: 50, tickets: 2, imgSrc: "/images/lux4.jpg", draw: "Luxury Car", date: "Dec 29", odds: "1 in 3,500" },
    ],
    Tech: [
      { name: "Solar Wall Light", price: 25, tickets: 2, imgSrc: "/images/tech1.jpg", draw: "iPhone 17 Pro Max", date: "Dec 26", odds: "1 in 6,000" },
      { name: "Tech Cup", price: 20, tickets: 1, imgSrc: "/images/tech3.jpg", draw: "MacBook Pro", date: "Dec 27", odds: "1 in 8,000" },
    ],
  };

  const CASH_PRIZE_GROUPS = [
    { prize: "$1,000,000", color: "#D4AF37", sold: 18420, total: 25000, date: "Dec 31" },
    { prize: "$100,000", color: "#c9a84c", sold: 9800, total: 15000, date: "Dec 28" },
    { prize: "$10,000", color: "#f0d060", sold: 5100, total: 8000, date: "Dec 25" },
  ];
  const tabConfig = [
    { key: "VIP", label: "VIP Dream", icon: "👑", color: "#D4AF37" },
    { key: "Cash", label: "Cash Dream", icon: "💰", color: "#22c55e" },
    { key: "Luxury", label: "Luxury Dream", icon: "🏎️", color: "#c9a84c" },
    { key: "Tech", label: "Tech Dream", icon: "💻", color: "#38bdf8" },
  ];

  const currentTab = tabConfig.find(t => t.key === dreamTab) || tabConfig[0];

  return (
    <div style={{ background: "#050505", color: "#f0ece4", minHeight: "100vh", fontFamily: "'Sora',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .ds-progress-bar { height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden; }
        .ds-progress-fill { height: 100%; border-radius: 3px; transition: width 1s ease; }
        @keyframes liveScroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes rewardPop { 0%{transform:scale(0.8);opacity:0} 100%{transform:scale(1);opacity:1} }
        .live-ticker { display:flex;animation:liveScroll 20s linear infinite; }
        .live-ticker:hover { animation-play-state:paused; }
        .ds-back { background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.25);color:#D4AF37;border-radius:8px;padding:9px 18px;cursor:pointer;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:8px;transition:all 0.2s;text-decoration:none;font-family:inherit;}
        .ds-back:hover { background:rgba(212,175,55,0.2); }
        @keyframes glow { 0%,100%{box-shadow:0 0 12px rgba(212,175,55,0.2)} 50%{box-shadow:0 0 32px rgba(212,175,55,0.5)} }
        .glow-card { animation: glow 3s ease-in-out infinite; }
      `}</style>

      {/* Fixed top bar */}
      <div style={{ position:"sticky", top:0, background:"rgba(5,5,5,0.95)", backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(255,255,255,0.06)", zIndex:100, padding:"0 24px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:64, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <button className="ds-back" onClick={() => { setCurrentPage("home"); onBack(); }}>← Home</button>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:22, fontWeight:800, background:"linear-gradient(135deg,#D4AF37,#fff8e7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>✦ Dream Store</span>
          </div>
          {/* Tickets mini card */}
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            {isLoggedIn ? (
              <div style={{ background:"rgba(212,175,55,0.08)", border:"1px solid rgba(212,175,55,0.2)", borderRadius:10, padding:"6px 14px", fontSize:12 }}>
                <div style={{ color:"#D4AF37", fontWeight:800 }}>🎟 {userTickets} &nbsp;|&nbsp; 👑 {userVipTickets}</div>
                <div style={{ color:"rgba(240,236,228,0.4)", fontSize:10, textAlign:"center" }}>YOUR TICKETS</div>
              </div>
            ) : (
              <button onClick={() => { setShowAuth(true); setAuthMode("login"); }} style={{ background:"linear-gradient(135deg,#D4AF37,#f0d060)", color:"#000", border:"none", borderRadius:8, padding:"8px 16px", fontSize:13, fontWeight:700, cursor:"pointer" }}>Sign In</button>
            )}
          </div>
        </div>
      </div>

      {/* ── HERO ── */}
      <section style={{ padding:"60px 24px 40px", background:"linear-gradient(135deg,#0a0800,#050505,#0a0600)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:"20%", left:"10%", width:400, height:400, background:"radial-gradient(circle,rgba(212,175,55,0.08),transparent 70%)", pointerEvents:"none" }} />
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", flexWrap:"wrap", gap:40, alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ flex:"1 1 420px" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(212,175,55,0.1)", border:"1px solid rgba(212,175,55,0.25)", borderRadius:100, padding:"6px 16px", marginBottom:20 }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#D4AF37", display:"inline-block" }} />
              <span style={{ fontSize:11, fontWeight:700, color:"#D4AF37", letterSpacing:"0.15em", textTransform:"uppercase" as const }}>Premium Draw Store</span>
            </div>
            <h1 style={{ fontSize:"clamp(36px,5vw,64px)", fontWeight:800, lineHeight:1.1, letterSpacing:"-0.02em", marginBottom:16 }}>
              <span style={{ background:"linear-gradient(135deg,#D4AF37,#fff8e7,#D4AF37)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundSize:"200% auto" }}>Dream Store</span>
            </h1>
            <p style={{ fontSize:18, color:"rgba(240,236,228,0.65)", lineHeight:1.6, marginBottom:32, maxWidth:480 }}>
              Buy a gift. Enter the dream draw. Win life-changing prizes.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button onClick={() => setDreamTab("VIP")} style={{ background:"linear-gradient(135deg,#D4AF37,#f0d060)", color:"#000", border:"none", borderRadius:10, padding:"14px 28px", fontSize:15, fontWeight:800, cursor:"pointer", boxShadow:"0 0 24px rgba(212,175,55,0.4)", letterSpacing:"0.02em" }}>👑 Explore VIP Draw</button>
              <button onClick={() => setDreamTab("Cash")} style={{ background:"rgba(255,255,255,0.06)", color:"#f0ece4", border:"1px solid rgba(255,255,255,0.15)", borderRadius:10, padding:"14px 28px", fontSize:15, fontWeight:600, cursor:"pointer" }}>Browse All Prizes</button>
            </div>
          </div>
          {/* Tickets card */}
          <div className="glow-card" style={{ flex:"0 1 260px", background:"linear-gradient(145deg,rgba(212,175,55,0.1),rgba(5,5,5,0.9))", border:"1px solid rgba(212,175,55,0.35)", borderRadius:20, padding:28, minWidth:220 }}>
            <div style={{ fontSize:13, fontWeight:700, color:"rgba(240,236,228,0.5)", letterSpacing:"0.1em", textTransform:"uppercase" as const, marginBottom:16 }}>Your Tickets</div>
            {[{label:"VIP",val:userVipTickets,icon:"👑",color:"#D4AF37"},{label:"Cash",val:userTickets,icon:"💰",color:"#22c55e"},{label:"Luxury",val:Math.floor(userTickets/3),icon:"🏎️",color:"#c9a84c"},{label:"Tech",val:0,icon:"💻",color:"#38bdf8"}].map(({label,val,icon,color},i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom: i<3 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:18 }}>{icon}</span>
                  <span style={{ fontSize:14, color:"rgba(240,236,228,0.7)", fontWeight:500 }}>{label}</span>
                </div>
                <span style={{ fontSize:20, fontWeight:800, color }}>{val}</span>
              </div>
            ))}
            {!isLoggedIn && <div style={{ marginTop:12, fontSize:12, color:"rgba(240,236,228,0.4)", textAlign:"center" }}>Sign in to track your tickets</div>}
          </div>
        </div>
      </section>

      {/* ── DREAM DRAWS NAV ── */}
      <div style={{ borderBottom:"1px solid rgba(255,255,255,0.07)", background:"rgba(5,5,5,0.9)", backdropFilter:"blur(12px)", position:"sticky", top:64, zIndex:90 }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", overflowX:"auto", display:"flex", gap:8, alignItems:"center", height:56 }}>
          <span style={{ fontSize:12, fontWeight:700, color:"rgba(240,236,228,0.35)", letterSpacing:"0.12em", textTransform:"uppercase" as const, marginRight:8, whiteSpace:"nowrap" }}>Dream Draws</span>
          {tabConfig.map(tab => (
            <button key={tab.key} onClick={() => setDreamTab(tab.key)} className={`dream-tab ${dreamTab===tab.key?"active":""}`}
              style={{ color:dreamTab===tab.key ? tab.color : "rgba(240,236,228,0.55)", borderColor:dreamTab===tab.key ? tab.color : "rgba(255,255,255,0.1)", background:dreamTab===tab.key ? `${tab.color}18` : "transparent", whiteSpace:"nowrap" }}>
              <span>{tab.icon}</span>{tab.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 24px" }}>

        {/* ── VIP TAB ── */}
        {dreamTab === "VIP" && (
          <div>
            <div style={{ textAlign:"center", marginBottom:40 }}>
              <h2 style={{ fontSize:"clamp(28px,4vw,44px)", fontWeight:800, marginBottom:8 }}>
                <span style={{ background:"linear-gradient(135deg,#D4AF37,#fff8e7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>VIP Mega Draw</span>
              </h2>
              <p style={{ color:"rgba(240,236,228,0.55)", fontSize:16 }}>One purchase. Multiple dream prizes.</p>
            </div>
            {/* Prize list */}
            <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", marginBottom:48 }}>
              {[["$1,000,000 Cash","💰"],["Luxury Range Rover","🏎️"],["$50,000 Cash","💵"],["Full Tech Bundle","💻"]].map(([prize,icon],i) => (
                <div key={i} style={{ background:"rgba(212,175,55,0.08)", border:"1px solid rgba(212,175,55,0.2)", borderRadius:12, padding:"12px 20px", display:"flex", alignItems:"center", gap:8, fontSize:14, fontWeight:600, color:"#D4AF37" }}>
                  <span style={{ fontSize:20 }}>{icon}</span>{prize}
                </div>
              ))}
            </div>
            {/* Products */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20 }}>
              {DREAM_PRODUCTS.VIP.map((p,i) => (
                <div key={i} className="product-card-dream" style={{ background:"linear-gradient(145deg,rgba(212,175,55,0.1),rgba(5,5,5,0.9))", border:"1px solid rgba(212,175,55,0.35)", overflow:"hidden" }}>
                  <div style={{ position:"absolute", top:12, right:12, background:"linear-gradient(135deg,#D4AF37,#f0d060)", color:"#000", fontSize:9, fontWeight:800, letterSpacing:"0.1em", borderRadius:100, padding:"3px 10px", zIndex:2 }}>VIP</div>
                  {p.imgSrc ? (
                    <div style={{ width:"100%", height:180, overflow:"hidden", marginBottom:12, borderRadius:"12px 12px 0 0", position:"relative" }}>
                      <img src={p.imgSrc} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center" }} />
                      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,transparent 50%,rgba(5,5,5,0.8))" }} />
                    </div>
                  ) : (
                    <div style={{ fontSize:44, textAlign:"center", marginBottom:12, filter:"drop-shadow(0 0 12px rgba(212,175,55,0.5))" }}>{p.img}</div>
                  )}
                  <div style={{ padding: p.imgSrc ? "0 0 4px" : "0" }}>
                  <h3 style={{ fontSize:17, fontWeight:700, marginBottom:4, color:"#D4AF37" }}>{p.name}</h3>
                  <div style={{ fontSize:26, fontWeight:800, color:"#D4AF37", marginBottom:8 }}>${p.price}</div>
                  <div style={{ fontSize:12, color:"rgba(240,236,228,0.4)", marginBottom:8 }}>Includes: {p.tickets} VIP Ticket • Draw: {p.date}</div>
                  <div style={{ marginBottom:14 }}>
                    {p.draws.map((d:string,j:number) => <div key={j} style={{ fontSize:12, color:"rgba(212,175,55,0.8)", padding:"3px 0" }}>✦ {d} draw</div>)}
                  </div>
                  <button onClick={() => { isLoggedIn ? addToCart({name:p.name,price:p.price,tickets:p.tickets,img:p.imgSrc||p.img||"💎",desc:"VIP Draw Entry",category:"VIP"}) : (setShowAuth(true), setAuthMode("register")); }}
                    style={{ width:"100%", background:"linear-gradient(135deg,#D4AF37,#f0d060)", color:"#000", border:"none", borderRadius:8, padding:"12px", fontSize:14, fontWeight:800, cursor:"pointer", letterSpacing:"0.02em" }}>
                    👑 Enter VIP Draw
                  </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CASH TAB ── */}
        {dreamTab === "Cash" && (
          <div>
            <h2 style={{ fontSize:"clamp(24px,4vw,40px)", fontWeight:800, marginBottom:32, textAlign:"center" }}>
              <span style={{ background:"linear-gradient(135deg,#22c55e,#4ade80)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Cash Dream Draws</span>
            </h2>
            {CASH_PRIZE_GROUPS.map((group, gi) => (
              <div key={gi} style={{ marginBottom: 56 }}>
                <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:24 }}>
                  <div style={{ flex:1, height:1, background:"linear-gradient(90deg,rgba(34,197,94,0.4),transparent)" }} />
                  <div style={{ background:"rgba(34,197,94,0.1)", border:"1px solid rgba(34,197,94,0.3)", borderRadius:12, padding:"10px 24px", textAlign:"center" }}>
                    <div style={{ fontSize:"clamp(22px,3vw,36px)", fontWeight:800, color:group.color }}>Win {group.prize}</div>
                    <div style={{ fontSize:12, color:"rgba(240,236,228,0.45)", marginTop:2 }}>📅 Draw: {group.date}</div>
                  </div>
                  <div style={{ flex:1, height:1, background:"linear-gradient(90deg,transparent,rgba(34,197,94,0.4))" }} />
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:18 }}>
                  {DREAM_PRODUCTS.Cash.filter(p => p.prize === group.prize).map((p:any, i:number) => (
                    <div key={i} className="product-card-dream" style={{ background:"rgba(255,255,255,0.03)" }}>
                      <div style={{ width:"100%", height:160, borderRadius:"10px 10px 0 0", overflow:"hidden", position:"relative", marginBottom:14 }}>
                        <img src={p.imgSrc} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,transparent 50%,rgba(5,5,5,0.7))" }} />
                        <div style={{ position:"absolute", top:8, right:8, background:"rgba(34,197,94,0.9)", color:"#000", fontSize:9, fontWeight:800, borderRadius:100, padding:"3px 10px" }}>CASH</div>
                      </div>
                      <h4 style={{ fontSize:15, fontWeight:700, marginBottom:4 }}>{p.name}</h4>
                      <div style={{ fontSize:20, fontWeight:800, color:"#22c55e", marginBottom:4 }}>${p.price}</div>
                      <div style={{ fontSize:11, color:"rgba(240,236,228,0.4)", marginBottom:4 }}>🎟 {p.tickets} ticket{p.tickets>1?"s":""} • Odds: {p.odds}</div>
                      <div style={{ fontSize:11, color:"rgba(34,197,94,0.7)", fontWeight:600, marginBottom:12 }}>Prize: {group.prize} Draw</div>
                      <button onClick={() => isLoggedIn ? addToCart({name:p.name,price:p.price,tickets:p.tickets,img:p.imgSrc,desc:`Win ${group.prize}`,category:"Gold"}) : (setShowAuth(true),setAuthMode("register"))}
                        style={{ width:"100%", background:"linear-gradient(135deg,#22c55e,#4ade80)", color:"#000", border:"none", borderRadius:8, padding:"11px", fontSize:13, fontWeight:700, cursor:"pointer" }}>
                        🛒 Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── LUXURY TAB ── */}
        {dreamTab === "Luxury" && (
          <div>
            <h2 style={{ fontSize:"clamp(24px,4vw,40px)", fontWeight:800, marginBottom:12, textAlign:"center" }}>
              <span style={{ background:"linear-gradient(135deg,#D4AF37,#fff8e7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Luxury Dream</span>
            </h2>
            <p style={{ textAlign:"center", color:"rgba(240,236,228,0.5)", marginBottom:36 }}>Win Range Rovers, Rolex watches, private jets and more</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20 }}>
              {DREAM_PRODUCTS.Luxury.map((p:any,i:number) => (
                <div key={i} className="product-card-dream" style={{ background:"linear-gradient(145deg,rgba(212,175,55,0.07),rgba(5,5,5,0.95))", border:"1px solid rgba(212,175,55,0.2)" }}>
                  <div style={{ width:"100%", height:200, borderRadius:"10px 10px 0 0", overflow:"hidden", marginBottom:14 }}>
                    <img src={p.imgSrc} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                  </div>
                  <h4 style={{ fontSize:16, fontWeight:700, marginBottom:4, color:"#D4AF37" }}>{p.name}</h4>
                  <div style={{ fontSize:22, fontWeight:800, color:"#D4AF37", marginBottom:4 }}>${p.price}</div>
                  <div style={{ fontSize:12, color:"rgba(240,236,228,0.4)", marginBottom:4 }}>🎟 {p.tickets} ticket{p.tickets>1?"s":""} · Win: {p.draw}</div>
                  <div style={{ fontSize:11, color:"rgba(212,175,55,0.6)", marginBottom:14 }}>Odds: {p.odds} · {p.date}</div>
                  <button onClick={() => isLoggedIn ? addToCart({name:p.name,price:p.price,tickets:p.tickets,img:p.imgSrc,desc:"Luxury Draw Entry",category:"Platinum"}) : (setShowAuth(true),setAuthMode("register"))}
                    style={{ width:"100%", background:"linear-gradient(135deg,#D4AF37,#f0d060)", color:"#000", border:"none", borderRadius:8, padding:"11px", fontSize:14, fontWeight:800, cursor:"pointer" }}>
                    🛒 Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TECH TAB ── */}
        {dreamTab === "Tech" && (
          <div>
            <h2 style={{ fontSize:"clamp(24px,4vw,40px)", fontWeight:800, marginBottom:12, textAlign:"center" }}>
              <span style={{ background:"linear-gradient(135deg,#38bdf8,#7dd3fc)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Tech Dream</span>
            </h2>
            <p style={{ textAlign:"center", color:"rgba(240,236,228,0.5)", marginBottom:36 }}>iPhones, MacBooks, PS5s, Smart Tech</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20 }}>
              {DREAM_PRODUCTS.Tech.map((p:any,i:number) => (
                <div key={i} className="product-card-dream" style={{ background:"linear-gradient(145deg,rgba(56,189,248,0.06),rgba(5,5,5,0.95))", border:"1px solid rgba(56,189,248,0.2)" }}>
                  <div style={{ width:"100%", height:200, borderRadius:"10px 10px 0 0", overflow:"hidden", marginBottom:14 }}>
                    <img src={p.imgSrc} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                  </div>
                  <h4 style={{ fontSize:15, fontWeight:700, marginBottom:4, color:"#38bdf8" }}>{p.name}</h4>
                  <div style={{ fontSize:20, fontWeight:800, color:"#38bdf8", marginBottom:4 }}>${p.price}</div>
                  <div style={{ fontSize:12, color:"rgba(240,236,228,0.4)", marginBottom:4 }}>🎟 {p.tickets} ticket{p.tickets>1?"s":""} · Win: {p.draw}</div>
                  <div style={{ fontSize:11, color:"rgba(56,189,248,0.6)", marginBottom:14 }}>Odds: {p.odds} · {p.date}</div>
                  <button onClick={() => isLoggedIn ? addToCart({name:p.name,price:p.price,tickets:p.tickets,img:p.imgSrc,desc:"Tech Draw Entry",category:"Gold"}) : (setShowAuth(true),setAuthMode("register"))}
                    style={{ width:"100%", background:"linear-gradient(135deg,#38bdf8,#7dd3fc)", color:"#000", border:"none", borderRadius:8, padding:"11px", fontSize:14, fontWeight:800, cursor:"pointer" }}>
                    🛒 Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── LUCK PROGRESS ── */}
        <div style={{ marginTop:40, display:"flex", gap:20, flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 300px", background:"linear-gradient(135deg,rgba(212,175,55,0.08),rgba(5,5,5,0.9))", border:"1px solid rgba(212,175,55,0.2)", borderRadius:16, padding:24 }}>
            <div style={{ fontSize:14, fontWeight:700, color:"#D4AF37", marginBottom:16, display:"flex", justifyContent:"space-between" }}>
              <span>✨ Your Luck Level</span>
              <span style={{ color:"rgba(240,236,228,0.5)", fontWeight:400, fontSize:13 }}>{luckProgress} / 10 Tickets</span>
            </div>
            <div className="ds-progress-bar" style={{ marginBottom:10 }}>
              <div className="ds-progress-fill" style={{ width:`${luckProgress*10}%`, background:"linear-gradient(90deg,#D4AF37,#f0d060)" }} />
            </div>
            <p style={{ fontSize:13, color:"rgba(240,236,228,0.5)" }}>
              Buy {10 - luckProgress} more tickets to unlock a <span style={{ color:"#D4AF37", fontWeight:700 }}>Bonus Ticket</span>.
            </p>
          </div>
          <div style={{ flex:"1 1 300px", background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:16, padding:24, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", textAlign:"center", gap:12 }}>
            <div style={{ fontSize:32 }}>🎡</div>
            <div style={{ fontWeight:700, fontSize:16 }}>Daily Dream Spin</div>
            <div style={{ fontSize:13, color:"rgba(240,236,228,0.5)" }}>Spin to earn bonus tickets and discounts</div>
            <button onClick={() => { if (!isLoggedIn) { setShowAuth(true); setAuthMode("register"); } else { (window as any).__showSpin?.(); } }}
              style={{ background:"linear-gradient(135deg,#D4AF37,#f0d060)", color:"#000", border:"none", borderRadius:8, padding:"10px 24px", fontSize:14, fontWeight:800, cursor:"pointer" }}>
              🎡 Spin Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PRIVACY POLICY PAGE ──────────────────────────────────────────────────────
function PrivacyPage({ onBack }: { onBack: () => void }) {
  const sections = [
    { num: "1", title: "Information We Collect", content: [
      { sub: "Personal Information", text: "When you create an account, make a purchase, or participate in our draws, we may collect: Full name, Email address, Phone number, Billing and shipping address, Payment information (processed securely through third-party providers)." },
      { sub: "Account Information", text: "Username, Password (encrypted), Purchase history, Draw entries." },
      { sub: "Technical Information", text: "When you visit our website, we may automatically collect: IP address, Browser type, Device information, Pages visited, Time spent on the website, Cookies and tracking data." },
    ]},
    { num: "2", title: "How We Use Your Information", content: [
      { sub: "", text: "We use the collected information to: Create and manage your account, Process orders and payments, Provide access to prize draws, Notify winners, Improve our website and services, Prevent fraud and abuse, Send important service updates, Provide customer support. We may also send promotional emails if you have opted in." },
    ]},
    { num: "3", title: "Cookies and Tracking Technologies", content: [
      { sub: "", text: "Our website uses cookies and similar technologies to: Improve website performance, Analyze visitor behavior, Remember your preferences, Provide personalized content. You can disable cookies in your browser settings, but some website features may not function properly." },
    ]},
    { num: "4", title: "Sharing Your Information", content: [
      { sub: "", text: "We do not sell your personal data. We may share information with trusted third parties such as: Payment processors, Hosting providers, Marketing platforms, Legal authorities when required by law. All partners are required to protect your information." },
    ]},
    { num: "5", title: "Data Security", content: [
      { sub: "", text: "We implement industry-standard security measures to protect your data, including: Secure servers, Encrypted connections (SSL), Limited access to personal information. However, no online system is completely secure, and we cannot guarantee absolute security." },
    ]},
    { num: "6", title: "Your Rights", content: [
      { sub: "", text: "Depending on your location, you may have the right to: Access your personal data, Request correction of inaccurate data, Request deletion of your data, Withdraw consent for marketing communications. To exercise these rights, contact us at: support@luckygifts.com" },
    ]},
    { num: "7", title: "Data Retention", content: [
      { sub: "", text: "We retain your information only as long as necessary to: Provide our services, Comply with legal obligations, Resolve disputes, Enforce our agreements." },
    ]},
    { num: "8", title: "Third-Party Links", content: [
      { sub: "", text: "Our website may contain links to external websites. We are not responsible for the privacy practices of those websites." },
    ]},
    { num: "9", title: "Eligibility", content: [
      { sub: "", text: "Our services are intended for individuals 18 years or older. We do not knowingly collect personal data from minors." },
    ]},
    { num: "10", title: "Changes to This Policy", content: [
      { sub: "", text: "We may update this Privacy Policy from time to time. Updates will be posted on this page with the revised date." },
    ]},
    { num: "11", title: "Contact Us", content: [
      { sub: "", text: "If you have any questions about this Privacy Policy, please contact us: LuckyGifts Support | Email: support@luckygifts.com | Website: www.luckygifts.com" },
    ]},
  ];

  return (
    <PageWrapper onBack={onBack}>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 8 }}>
        <h1 className="page-title" style={{ margin: 0 }}>Privacy Policy</h1>
        <span style={{ fontSize: 13, color: "rgba(240,236,228,0.4)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "4px 12px" }}>Last Updated: 2026</span>
      </div>
      <p style={{ color: "rgba(240,236,228,0.6)", fontSize: 16, lineHeight: 1.75, marginBottom: 12 }}>
        Welcome to LuckyGifts. Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website and services.
      </p>
      <p style={{ color: "rgba(240,236,228,0.5)", fontSize: 15, lineHeight: 1.7, marginBottom: 40 }}>
        By accessing or using our website, you agree to the practices described in this policy.
      </p>

      {sections.map((sec, i) => (
        <div key={i} style={{ marginBottom: 36, paddingBottom: 36, borderBottom: i < sections.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "#D4AF37", marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.3)", borderRadius: 6, padding: "2px 10px", fontSize: 13 }}>{sec.num}</span>
            {sec.title}
          </h2>
          {sec.content.map((c, j) => (
            <div key={j} style={{ marginBottom: j < sec.content.length - 1 ? 16 : 0 }}>
              {c.sub && <h3 style={{ fontSize: 15, fontWeight: 600, color: "rgba(240,236,228,0.8)", marginBottom: 6 }}>{c.sub}</h3>}
              <p style={{ color: "rgba(240,236,228,0.65)", lineHeight: 1.8, fontSize: 15 }}>{c.text}</p>
            </div>
          ))}
        </div>
      ))}

      <div style={{ marginTop: 40, textAlign: "center", padding: "28px", background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: 14 }}>
        <p style={{ color: "rgba(240,236,228,0.55)", fontSize: 14, marginBottom: 10 }}>Questions about this policy?</p>
        <a href="mailto:support@luckygifts.com" style={{ color: "#D4AF37", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>support@luckygifts.com</a>
      </div>
    </PageWrapper>
  );
}
