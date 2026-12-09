/**
 * Chef's Diner text in the Recipely app's 14 languages.
 *
 * - Columns follow `LANGS`; tests/i18n.test.js checks every row has 14 non-empty cells with the
 *   English placeholders.
 * - The language: the Recipely launch message's `locale` (Game Kit v1), else the browser's; anything
 *   else is English. `onLocale` lets the app re-render when the launch message switches it.
 * - `tl(english)` translates catalogue labels drawn by the design files (dishes, decor, guest lines,
 *   the action bar); `window.dnTl` exposes it to them.
 */
export const LANGS = ['en', 'tr', 'es', 'pt', 'fr', 'de', 'it', 'ru', 'id', 'ar', 'hi', 'zh', 'ja', 'ko'];

export const STRINGS = {
  close: ["Close", "Kapat", "Cerrar", "Fechar", "Fermer", "Schließen", "Chiudi", "Закрыть", "Tutup", "إغلاق", "बंद करें", "关闭", "閉じる", "닫기"],
  dismiss: ["Dismiss", "Gizle", "Descartar", "Dispensar", "Masquer", "Ausblenden", "Chiudi", "Скрыть", "Tutup", "إخفاء", "हटाएँ", "关闭", "閉じる", "닫기"],
  whileAway: ["While you were away", "Sen yokken", "Mientras no estabas", "Enquanto você estava fora", "Pendant votre absence", "Während du weg warst", "Mentre eri via", "Пока вас не было", "Selama kamu pergi", "أثناء غيابك", "आपकी ग़ैरमौजूदगी में", "你不在的时候", "留守のあいだに", "자리를 비운 사이"],
  hm: ["{h} h {m} min", "{h} sa {m} dk", "{h} h {m} min", "{h} h {m} min", "{h} h {m} min", "{h} Std. {m} Min.", "{h} h {m} min", "{h} ч {m} мин", "{h} j {m} mnt", "{h} س {m} د", "{h} घं {m} मि", "{h} 小时 {m} 分钟", "{h}時間{m}分", "{h}시간 {m}분"],
  min: ["{m} min", "{m} dk", "{m} min", "{m} min", "{m} min", "{m} Min.", "{m} min", "{m} мин", "{m} mnt", "{m} د", "{m} मि", "{m} 分钟", "{m}分", "{m}분"],
  stayedOpen: ["{time}. Your diner stayed open.", "{time}. Lokantan açık kaldı.", "{time}. Tu restaurante siguió abierto.", "{time}. Sua lanchonete continuou aberta.", "{time}. Votre diner est resté ouvert.", "{time}. Dein Diner hatte geöffnet.", "{time}. Il tuo diner è rimasto aperto.", "{time}. Ваша закусочная работала.", "{time}. Restoranmu tetap buka.", "{time}. ظل مطعمك مفتوحًا.", "{time}। आपका डाइनर खुला रहा।", "{time}。你的餐馆一直在营业。", "{time}。ダイナーは営業していました。", "{time}. 식당은 계속 영업했어요."],
  collect: ["Collect", "Topla", "Recoger", "Coletar", "Récupérer", "Einsammeln", "Raccogli", "Забрать", "Ambil", "اجمع", "इकट्ठा करें", "领取", "受け取る", "받기"],
  awayFine: ["The diner earns for up to 8 hours while you’re away.", "Sen yokken lokanta 8 saate kadar kazanır.", "El restaurante gana hasta 8 horas mientras no estás.", "A lanchonete fatura por até 8 horas enquanto você está fora.", "Le diner gagne jusqu’à 8 heures pendant votre absence.", "Das Diner verdient bis zu 8 Stunden, während du weg bist.", "Il diner guadagna fino a 8 ore mentre sei via.", "Закусочная зарабатывает до 8 часов, пока вас нет.", "Restoran menghasilkan hingga 8 jam selama kamu pergi.", "يكسب المطعم حتى 8 ساعات أثناء غيابك.", "आपकी ग़ैरमौजूदगी में डाइनर 8 घंटे तक कमाता है।", "你不在时，餐馆最多能赚 8 小时。", "留守中もダイナーは最大8時間かせぎます。", "자리를 비운 동안 식당은 최대 8시간 벌어요."],
  levelUp: ["Level {n}!", "Seviye {n}!", "¡Nivel {n}!", "Nível {n}!", "Niveau {n} !", "Level {n}!", "Livello {n}!", "Уровень {n}!", "Level {n}!", "المستوى {n}!", "लेवल {n}!", "{n} 级！", "レベル{n}！", "레벨 {n}!"],
  newAt: ["New at your diner:", "Lokantanda yeni:", "Novedades en tu restaurante:", "Novidades na sua lanchonete:", "Nouveau dans votre diner :", "Neu in deinem Diner:", "Novità nel tuo diner:", "Новое в закусочной:", "Baru di restoranmu:", "جديد في مطعمك:", "आपके डाइनर में नया:", "餐馆新内容：", "ダイナーに新登場：", "식당에 새로 생긴 것:"],
  hooray: ["Hooray!", "Yaşasın!", "¡Hurra!", "Oba!", "Hourra !", "Hurra!", "Evviva!", "Ура!", "Hore!", "مرحى!", "वाह!", "太棒了！", "やったー！", "야호!"],
  decorShop: ["Decor shop", "Dekor dükkânı", "Tienda de decoración", "Loja de decoração", "Boutique déco", "Deko-Laden", "Negozio di arredi", "Магазин декора", "Toko dekorasi", "متجر الديكور", "सजावट की दुकान", "装饰商店", "インテリアショップ", "인테리어 상점"],
  owned: ["Owned", "Sende var", "Tuyo", "Seu", "Acquis", "Gekauft", "Tuo", "Куплено", "Dimiliki", "مملوك", "आपका", "已拥有", "所持済み", "보유 중"],
  recipeBook: ["Recipe book", "Tarif defteri", "Recetario", "Livro de receitas", "Livre de recettes", "Rezeptbuch", "Ricettario", "Книга рецептов", "Buku resep", "كتاب الوصفات", "रेसिपी बुक", "食谱", "レシピ帳", "레시피 북"],
  dishesOf: ["{a} of {b} dishes", "{b} yemekten {a}", "{a} de {b} platos", "{a} de {b} pratos", "{a} plats sur {b}", "{a} von {b} Gerichten", "{a} piatti su {b}", "{a} из {b} блюд", "{a} dari {b} hidangan", "{a} من {b} أطباق", "{b} में से {a} व्यंजन", "{b} 道菜中的 {a} 道", "{b}品中{a}品", "{b}개 중 {a}개 요리"],
  levelLock: ["Level {n}", "Seviye {n}", "Nivel {n}", "Nível {n}", "Niveau {n}", "Level {n}", "Livello {n}", "Уровень {n}", "Level {n}", "المستوى {n}", "लेवल {n}", "{n} 级", "レベル{n}", "레벨 {n}"],
  guests: ["Guests", "Misafirler", "Clientes", "Clientes", "Clients", "Gäste", "Clienti", "Гости", "Tamu", "الضيوف", "मेहमान", "客人", "お客さん", "손님"],
  arrives: ["Arrives at level {n}", "Seviye {n}'de gelir", "Llega en el nivel {n}", "Chega no nível {n}", "Arrive au niveau {n}", "Kommt ab Level {n}", "Arriva al livello {n}", "Придёт на уровне {n}", "Datang di level {n}", "يصل في المستوى {n}", "लेवल {n} पर आएगा", "{n} 级时到来", "レベル{n}で来店", "레벨 {n}에 방문"],
  guestBanner: ["Playing as a guest. Open the game from Recipely while signed in to keep your diner on every device.", "Misafir olarak oynuyorsun. Lokantanı her cihazda korumak için oyunu Recipely'de giriş yapmışken aç.", "Juegas como invitado. Abre el juego desde Recipely con tu sesión iniciada para conservar tu restaurante en todos tus dispositivos.", "Jogando como convidado. Abra o jogo pelo Recipely com a conta conectada para manter sua lanchonete em todos os aparelhos.", "Vous jouez en invité. Ouvrez le jeu depuis Recipely en étant connecté pour garder votre diner sur tous vos appareils.", "Du spielst als Gast. Öffne das Spiel angemeldet in Recipely, um dein Diner auf jedem Gerät zu behalten.", "Stai giocando come ospite. Apri il gioco da Recipely con l’accesso effettuato per tenere il tuo diner su ogni dispositivo.", "Вы играете как гость. Откройте игру из Recipely, войдя в аккаунт, чтобы закусочная была на всех устройствах.", "Bermain sebagai tamu. Buka game dari Recipely saat sudah masuk agar restoranmu tersimpan di semua perangkat.", "تلعب كضيف. افتح اللعبة من Recipely وأنت مسجّل الدخول لتحتفظ بمطعمك على كل أجهزتك.", "आप मेहमान के रूप में खेल रहे हैं। हर डिवाइस पर अपना डाइनर रखने के लिए साइन इन करके Recipely से गेम खोलें।", "你正以访客身份游玩。登录后从 Recipely 打开游戏，即可在所有设备上保留你的餐馆。", "ゲストとしてプレイ中です。ログインした状態で Recipely から開くと、どの端末でもダイナーを続けられます。", "게스트로 플레이 중이에요. 로그인한 상태로 Recipely에서 게임을 열면 모든 기기에서 식당을 이어갈 수 있어요."],
  special: ["Today's Special", "Günün Spesiyali", "Especial del día", "Especial do dia", "Plat du jour", "Tagesgericht", "Piatto del giorno", "Блюдо дня", "Menu spesial hari ini", "طبق اليوم", "आज का स्पेशल", "今日特餐", "本日のおすすめ", "오늘의 스페셜"],
  specialText: ["Guests who order it today pay 50 % more, and more of them will ask for it. A new special every day.", "Bugün bunu sipariş eden misafirler %50 fazla öder ve daha çok kişi ister. Her gün yeni bir spesiyal.", "Los clientes que lo pidan hoy pagan un 50 % más y más lo pedirán. Un especial nuevo cada día.", "Quem pedir hoje paga 50 % a mais, e mais clientes vão pedir. Um especial novo por dia.", "Les clients qui le commandent aujourd’hui paient 50 % de plus, et ils seront plus nombreux à le demander. Un nouveau plat chaque jour.", "Gäste, die es heute bestellen, zahlen 50 % mehr, und mehr von ihnen wollen es. Jeden Tag ein neues Tagesgericht.", "Chi lo ordina oggi paga il 50 % in più, e saranno di più a chiederlo. Un piatto nuovo ogni giorno.", "Гости, заказавшие его сегодня, платят на 50 % больше, и заказывать его будут чаще. Каждый день новое блюдо.", "Tamu yang memesannya hari ini membayar 50 % lebih, dan lebih banyak yang memesan. Spesial baru setiap hari.", "الضيوف الذين يطلبونه اليوم يدفعون 50 % أكثر، وسيطلبه عدد أكبر منهم. طبق جديد كل يوم.", "आज इसे ऑर्डर करने वाले मेहमान 50 % ज़्यादा देते हैं, और ज़्यादा लोग इसे माँगेंगे। हर दिन नया स्पेशल।", "今天点这道菜的客人多付 50 %，点的人也会更多。每天都有新特餐。", "今日これを注文したお客さんは50 %多く払い、注文する人も増えます。毎日新しいおすすめ。", "오늘 이 요리를 주문하는 손님은 50 % 더 내고, 더 많이 주문해요. 매일 새로운 스페셜."],
  letsCook: ["Let's cook", "Hadi pişirelim", "A cocinar", "Vamos cozinhar", "À vos fourneaux", "Los geht’s", "Si cucina", "Готовим", "Ayo masak", "هيا نطبخ", "चलो पकाएँ", "开始做菜", "料理しよう", "요리 시작"],
  yourChef: ["Your chef", "Şefin", "Tu chef", "Seu chef", "Votre chef", "Dein Koch", "Il tuo chef", "Ваш шеф", "Kokimu", "طاهيك", "आपका शेफ़", "你的厨师", "あなたのシェフ", "내 셰프"],
  chefGuest: ["Sign in to Recipely and your chef wears the outfit you pick there.", "Recipely'ye giriş yap, şefin orada seçtiğin kıyafeti giysin.", "Inicia sesión en Recipely y tu chef llevará el atuendo que elijas allí.", "Entre no Recipely e seu chef usará a roupa que você escolher lá.", "Connectez-vous à Recipely et votre chef portera la tenue choisie là-bas.", "Melde dich bei Recipely an, dann trägt dein Koch das Outfit, das du dort wählst.", "Accedi a Recipely e il tuo chef indosserà l’outfit che scegli lì.", "Войдите в Recipely, и шеф наденет наряд, который вы там выберете.", "Masuk ke Recipely dan kokimu memakai pakaian yang kamu pilih di sana.", "سجّل الدخول إلى Recipely وسيرتدي طاهيك الزي الذي تختاره هناك.", "Recipely में साइन इन करें और आपका शेफ़ वहाँ चुनी गई पोशाक पहनेगा।", "登录 Recipely，你的厨师就会穿上你在那里选的服装。", "Recipely にログインすると、そこで選んだ衣装をシェフが着ます。", "Recipely에 로그인하면 셰프가 거기서 고른 옷을 입어요."],
  chefSigned: ["Your chef wears your Recipely outfit. Change it in Recipely → Profile → Your chef.", "Şefin Recipely kıyafetini giyiyor. Recipely → Profil → Şefin bölümünden değiştir.", "Tu chef lleva tu atuendo de Recipely. Cámbialo en Recipely → Perfil → Tu chef.", "Seu chef usa sua roupa do Recipely. Troque em Recipely → Perfil → Seu chef.", "Votre chef porte votre tenue Recipely. Changez-la dans Recipely → Profil → Votre chef.", "Dein Koch trägt dein Recipely-Outfit. Ändere es unter Recipely → Profil → Dein Koch.", "Il tuo chef indossa il tuo outfit Recipely. Cambialo in Recipely → Profilo → Il tuo chef.", "Шеф одет в ваш наряд из Recipely. Сменить: Recipely → Профиль → Ваш шеф.", "Kokimu memakai pakaian Recipely-mu. Ganti di Recipely → Profil → Kokimu.", "يرتدي طاهيك زيّك في Recipely. غيّره من Recipely ← الملف الشخصي ← طاهيك.", "आपका शेफ़ आपकी Recipely पोशाक पहनता है। इसे Recipely → प्रोफ़ाइल → आपका शेफ़ में बदलें।", "你的厨师穿着你的 Recipely 服装。在 Recipely → 个人资料 → 你的厨师 中更换。", "シェフは Recipely の衣装を着ています。Recipely → プロフィール → あなたのシェフ で変更できます。", "셰프는 Recipely 옷을 입고 있어요. Recipely → 프로필 → 내 셰프에서 바꿀 수 있어요."],
  backToDiner: ["Back to the diner", "Lokantaya dön", "Volver al restaurante", "Voltar à lanchonete", "Retour au diner", "Zurück ins Diner", "Torna al diner", "Назад в закусочную", "Kembali ke restoran", "العودة إلى المطعم", "डाइनर पर वापस", "回到餐馆", "ダイナーに戻る", "식당으로 돌아가기"],
  tapCollect: ["Collect coins", "Jetonları topla", "Recoger monedas", "Coletar moedas", "Récupérer les pièces", "Münzen einsammeln", "Raccogli monete", "Забрать монеты", "Ambil koin", "اجمع العملات", "सिक्के इकट्ठा करें", "领取金币", "コインを受け取る", "코인 받기"],
  tapServe: ["Serve the guest", "Misafire servis yap", "Servir al cliente", "Servir o cliente", "Servir le client", "Gast bedienen", "Servi il cliente", "Обслужить гостя", "Layani tamu", "قدّم للضيف", "मेहमान को परोसें", "为客人上菜", "お客さんに出す", "손님에게 서빙"],
  tapEmpty: ["Empty table", "Boş masa", "Mesa vacía", "Mesa vazia", "Table libre", "Freier Tisch", "Tavolo libero", "Свободный стол", "Meja kosong", "طاولة فارغة", "खाली मेज़", "空桌", "空いている席", "빈 테이블"],
  offline: ["The diner is offline. Check your connection and try again.", "Lokanta çevrimdışı. Bağlantını kontrol edip tekrar dene.", "El restaurante está sin conexión. Revisa tu conexión e inténtalo de nuevo.", "A lanchonete está offline. Verifique sua conexão e tente de novo.", "Le diner est hors ligne. Vérifiez votre connexion et réessayez.", "Das Diner ist offline. Prüfe deine Verbindung und versuche es erneut.", "Il diner è offline. Controlla la connessione e riprova.", "Закусочная офлайн. Проверьте соединение и попробуйте снова.", "Restoran sedang offline. Periksa koneksimu dan coba lagi.", "المطعم غير متصل. تحقق من اتصالك وحاول مجددًا.", "डाइनर ऑफ़लाइन है। अपना कनेक्शन जाँचें और फिर कोशिश करें।", "餐馆离线了。请检查网络后重试。", "ダイナーはオフラインです。接続を確認してもう一度お試しください。", "식당이 오프라인이에요. 연결을 확인하고 다시 시도하세요."],
  opening: ["Opening the diner…", "Lokanta açılıyor…", "Abriendo el restaurante…", "Abrindo a lanchonete…", "Ouverture du diner…", "Das Diner öffnet…", "Apriamo il diner…", "Открываем закусочную…", "Membuka restoran…", "جارٍ فتح المطعم…", "डाइनर खुल रहा है…", "餐馆开门中…", "ダイナーを開店中…", "식당 여는 중…"],
  // Labels drawn by the design files (translated by their English text through tl()).
  "a.recipes": ["Recipes", "Tarifler", "Recetas", "Receitas", "Recettes", "Rezepte", "Ricette", "Рецепты", "Resep", "الوصفات", "रेसिपी", "食谱", "レシピ", "레시피"],
  "a.decor": ["Decor", "Dekor", "Decoración", "Decoração", "Déco", "Deko", "Arredi", "Декор", "Dekorasi", "الديكور", "सजावट", "装饰", "インテリア", "인테리어"],
  "a.special": ["Special", "Spesiyal", "Especial", "Especial", "Du jour", "Tagesgericht", "Speciale", "Блюдо дня", "Spesial", "طبق اليوم", "स्पेशल", "特餐", "おすすめ", "스페셜"],
  "a.guests": ["Guests", "Misafirler", "Clientes", "Clientes", "Clients", "Gäste", "Clienti", "Гости", "Tamu", "الضيوف", "मेहमान", "客人", "お客さん", "손님"],
  "a.chef": ["Chef", "Şef", "Chef", "Chef", "Chef", "Koch", "Chef", "Шеф", "Koki", "الطاهي", "शेफ़", "厨师", "シェフ", "셰프"],
  "a.today": ["TODAY", "BUGÜN", "HOY", "HOJE", "DU JOUR", "HEUTE", "OGGI", "СЕГОДНЯ", "HARI INI", "اليوم", "आज", "今日", "本日", "오늘"],
  "d.pasta": ["Pasta", "Makarna", "Pasta", "Massa", "Pâtes", "Pasta", "Pasta", "Паста", "Pasta", "باستا", "पास्ता", "意面", "パスタ", "파스타"],
  "d.burger": ["Burger", "Burger", "Hamburguesa", "Hambúrguer", "Burger", "Burger", "Burger", "Бургер", "Burger", "برغر", "बर्गर", "汉堡", "バーガー", "버거"],
  "d.pancakes": ["Pancakes", "Pankek", "Tortitas", "Panquecas", "Pancakes", "Pfannkuchen", "Pancake", "Блинчики", "Panekuk", "فطائر", "पैनकेक", "松饼", "パンケーキ", "팬케이크"],
  "d.soup": ["Soup", "Çorba", "Sopa", "Sopa", "Soupe", "Suppe", "Zuppa", "Суп", "Sup", "شوربة", "सूप", "汤", "スープ", "수프"],
  "d.salad": ["Salad", "Salata", "Ensalada", "Salada", "Salade", "Salat", "Insalata", "Салат", "Salad", "سلطة", "सलाद", "沙拉", "サラダ", "샐러드"],
  "d.pizza": ["Pizza", "Pizza", "Pizza", "Pizza", "Pizza", "Pizza", "Pizza", "Пицца", "Piza", "بيتزا", "पिज़्ज़ा", "披萨", "ピザ", "피자"],
  "d.sushi": ["Sushi", "Suşi", "Sushi", "Sushi", "Sushi", "Sushi", "Sushi", "Суши", "Sushi", "سوشي", "सुशी", "寿司", "寿司", "초밥"],
  "d.curry": ["Curry", "Köri", "Curry", "Curry", "Curry", "Curry", "Curry", "Карри", "Kari", "كاري", "करी", "咖喱", "カレー", "카레"],
  "d.cake": ["Cake", "Pasta", "Pastel", "Bolo", "Gâteau", "Kuchen", "Torta", "Торт", "Kue", "كعكة", "केक", "蛋糕", "ケーキ", "케이크"],
  "d.tacos": ["Tacos", "Tako", "Tacos", "Tacos", "Tacos", "Tacos", "Tacos", "Тако", "Taco", "تاكو", "टाको", "塔可", "タコス", "타코"],
  "d.ramen": ["Ramen", "Ramen", "Ramen", "Lámen", "Ramen", "Ramen", "Ramen", "Рамен", "Ramen", "رامن", "रामेन", "拉面", "ラーメン", "라멘"],
  "d.smoothie": ["Smoothie", "Smoothie", "Batido", "Vitamina", "Smoothie", "Smoothie", "Frullato", "Смузи", "Smoothie", "سموذي", "स्मूदी", "奶昔", "スムージー", "스무디"],
  "x.monstera": ["Monstera", "Monstera", "Monstera", "Costela-de-adão", "Monstera", "Monstera", "Monstera", "Монстера", "Monstera", "مونستيرا", "मॉन्स्टेरा", "龟背竹", "モンステラ", "몬스테라"],
  "x.lamp": ["Pendant lamp", "Sarkıt lamba", "Lámpara colgante", "Luminária pendente", "Suspension", "Hängelampe", "Lampada a sospensione", "Подвесная лампа", "Lampu gantung", "مصباح معلّق", "लटकता लैंप", "吊灯", "ペンダントライト", "펜던트 조명"],
  "x.clock": ["Spoon clock", "Kaşık saat", "Reloj de cucharas", "Relógio de colheres", "Horloge à cuillères", "Löffeluhr", "Orologio di cucchiai", "Часы из ложек", "Jam sendok", "ساعة الملاعق", "चम्मच घड़ी", "勺子时钟", "スプーン時計", "숟가락 시계"],
  "x.chalkboard": ["Specials board", "Menü tahtası", "Pizarra del día", "Quadro do dia", "Ardoise du jour", "Tafel", "Lavagna del giorno", "Доска меню", "Papan menu", "لوح الأطباق", "स्पेशल बोर्ड", "特餐黑板", "おすすめボード", "메뉴판"],
  "x.rug": ["Round rug", "Yuvarlak halı", "Alfombra redonda", "Tapete redondo", "Tapis rond", "Runder Teppich", "Tappeto rotondo", "Круглый ковёр", "Karpet bundar", "سجادة دائرية", "गोल कालीन", "圆地毯", "丸いラグ", "둥근 러그"],
  "x.lights": ["String lights", "Işık zinciri", "Guirnalda de luces", "Varal de luzes", "Guirlande", "Lichterkette", "Filo di luci", "Гирлянда", "Lampu tali", "سلسلة أضواء", "लाइटों की लड़ी", "串灯", "ストリングライト", "전구 줄조명"],
  "x.breadshelf": ["Bread shelf", "Ekmek rafı", "Estante de pan", "Prateleira de pães", "Étagère à pain", "Brotregal", "Scaffale del pane", "Полка с хлебом", "Rak roti", "رف الخبز", "ब्रेड शेल्फ़", "面包架", "パン棚", "빵 선반"],
  "x.herbbox": ["Herb box", "Ot kasası", "Caja de hierbas", "Caixa de ervas", "Jardinière d’herbes", "Kräuterkasten", "Cassetta di erbe", "Ящик с травами", "Kotak herba", "صندوق أعشاب", "जड़ी-बूटी बॉक्स", "香草盒", "ハーブボックス", "허브 상자"],
  "x.record": ["Record player", "Pikap", "Tocadiscos", "Toca-discos", "Tourne-disque", "Plattenspieler", "Giradischi", "Проигрыватель", "Pemutar piringan", "مشغل أسطوانات", "रिकॉर्ड प्लेयर", "唱片机", "レコードプレーヤー", "레코드 플레이어"],
  "x.lemontree": ["Lemon tree", "Limon ağacı", "Limonero", "Limoeiro", "Citronnier", "Zitronenbaum", "Albero di limoni", "Лимонное дерево", "Pohon lemon", "شجرة ليمون", "नींबू का पेड़", "柠檬树", "レモンの木", "레몬 나무"],
  "x.vase": ["Tulip vase", "Lale vazosu", "Jarrón de tulipanes", "Vaso de tulipas", "Vase de tulipes", "Tulpenvase", "Vaso di tulipani", "Ваза с тюльпанами", "Vas tulip", "مزهرية توليب", "ट्यूलिप फूलदान", "郁金香花瓶", "チューリップの花瓶", "튤립 꽃병"],
  "x.cakestand": ["Cake stand", "Pasta standı", "Pastelero", "Boleira", "Présentoir à gâteaux", "Tortenständer", "Alzata per torte", "Подставка для торта", "Tatakan kue", "حامل الكعك", "केक स्टैंड", "蛋糕架", "ケーキスタンド", "케이크 스탠드"],
  "g.olive": ["Retired librarian. Reads a chapter between courses and tips in bookmarks.", "Emekli kütüphaneci. Yemekler arasında bir bölüm okur, bahşişi ayraçla verir.", "Bibliotecaria jubilada. Lee un capítulo entre platos y deja marcapáginas de propina.", "Bibliotecária aposentada. Lê um capítulo entre os pratos e dá marcadores de gorjeta.", "Bibliothécaire à la retraite. Lit un chapitre entre deux plats et laisse des marque-pages en pourboire.", "Bibliothekarin im Ruhestand. Liest zwischen den Gängen ein Kapitel und gibt Lesezeichen als Trinkgeld.", "Bibliotecaria in pensione. Legge un capitolo tra una portata e l’altra e lascia segnalibri come mancia.", "Библиотекарь на пенсии. Читает главу между блюдами и оставляет закладки на чай.", "Pustakawan pensiunan. Membaca satu bab di sela hidangan dan memberi tip berupa pembatas buku.", "أمينة مكتبة متقاعدة. تقرأ فصلًا بين الأطباق وتترك فواصل كتب بقشيشًا.", "रिटायर्ड लाइब्रेरियन। हर कोर्स के बीच एक अध्याय पढ़ती हैं और टिप में बुकमार्क देती हैं।", "退休的图书管理员。每道菜之间读一章，小费是书签。", "引退した司書。料理の合間に一章読み、チップはしおり。", "은퇴한 사서. 코스 사이에 한 장씩 읽고 팁으로 책갈피를 남겨요."],
  "g.pepper": ["Speed-walker on her lunch break. Wants it hot and wants it now.", "Öğle arasında hızlı yürüyüş yapıyor. Sıcak ve hemen istiyor.", "Marchista en su pausa para comer. Lo quiere caliente y ya.", "Faz caminhada rápida no almoço. Quer quente e quer agora.", "Adepte de marche rapide pendant sa pause. Elle le veut chaud, et tout de suite.", "Schnellgeherin in der Mittagspause. Will es heiß, und zwar sofort.", "Marciatrice in pausa pranzo. Lo vuole caldo e subito.", "Спортивная ходьба в обеденный перерыв. Хочет горячее и сразу.", "Jalan cepat di jam makan siang. Mau yang panas, dan sekarang juga.", "تمشي بسرعة في استراحة الغداء. تريده ساخنًا وفورًا.", "लंच ब्रेक में तेज़ चलने वाली। गरम चाहिए और अभी चाहिए।", "午休时快走的人。要热的，现在就要。", "昼休みの早歩き派。熱々を、今すぐ。", "점심시간 파워 워킹족. 뜨겁게, 지금 당장 원해요."],
  "g.moss": ["Shy forager. Orders soup, says thank you twice, leaves an acorn.", "Utangaç toplayıcı. Çorba ister, iki kez teşekkür eder, bir meşe palamudu bırakır.", "Recolector tímido. Pide sopa, da las gracias dos veces y deja una bellota.", "Coletor tímido. Pede sopa, agradece duas vezes e deixa uma bolota.", "Cueilleur timide. Commande une soupe, dit merci deux fois et laisse un gland.", "Schüchterner Sammler. Bestellt Suppe, bedankt sich zweimal und lässt eine Eichel da.", "Raccoglitore timido. Ordina zuppa, ringrazia due volte e lascia una ghianda.", "Застенчивый собиратель. Заказывает суп, дважды благодарит и оставляет жёлудь.", "Pencari hasil hutan yang pemalu. Pesan sup, berterima kasih dua kali, meninggalkan biji ek.", "جامع خجول. يطلب الشوربة ويشكر مرتين ويترك بلوطة.", "शर्मीला वनसंग्राहक। सूप मँगाता है, दो बार धन्यवाद कहता है, एक बलूत छोड़ जाता है।", "害羞的采集者。点汤，说两次谢谢，留下一颗橡果。", "恥ずかしがりの採集家。スープを頼み、二回お礼を言い、どんぐりを置いていく。", "수줍은 채집가. 수프를 시키고, 두 번 고맙다 말하고, 도토리를 두고 가요."],
  "g.clem": ["Seven and three-quarters. Collects a sticker from every visit.", "Yedi yaş dokuz aylık. Her ziyarette bir çıkartma toplar.", "Siete años y tres cuartos. Colecciona una pegatina en cada visita.", "Sete anos e três quartos. Coleciona um adesivo a cada visita.", "Sept ans et trois quarts. Collectionne un autocollant à chaque visite.", "Siebendreiviertel Jahre alt. Sammelt bei jedem Besuch einen Sticker.", "Sette anni e tre quarti. Colleziona un adesivo a ogni visita.", "Семь и три четверти. Собирает наклейку с каждого визита.", "Tujuh tiga perempat tahun. Mengoleksi stiker setiap berkunjung.", "عمره سبع سنوات وثلاثة أرباع. يجمع ملصقًا من كل زيارة.", "पौने आठ साल का। हर बार आने पर एक स्टिकर इकट्ठा करता है।", "七岁零九个月。每次来都收集一张贴纸。", "7歳と9か月。来るたびにシールを集めている。", "일곱 살 하고 4분의 3. 올 때마다 스티커를 모아요."],
  "g.brioche": ["Food critic with a monocle. One good review fills the diner.", "Tek gözlüklü yemek eleştirmeni. Tek iyi yorumu lokantayı doldurur.", "Crítico gastronómico con monóculo. Una buena reseña llena el restaurante.", "Crítico gastronômico de monóculo. Uma boa crítica lota a lanchonete.", "Critique gastronomique à monocle. Une bonne critique remplit le diner.", "Restaurantkritiker mit Monokel. Eine gute Kritik füllt das Diner.", "Critico gastronomico col monocolo. Una buona recensione riempie il diner.", "Ресторанный критик с моноклем. Один хороший отзыв — и закусочная полна.", "Kritikus kuliner bermonokel. Satu ulasan bagus membuat restoran penuh.", "ناقد طعام بنظارة أحادية. مراجعة جيدة واحدة تملأ المطعم.", "मोनोकल वाला फ़ूड क्रिटिक। एक अच्छी समीक्षा डाइनर भर देती है।", "戴单片眼镜的美食评论家。一篇好评就能让餐馆客满。", "片眼鏡の料理評論家。いいレビューひとつでダイナーは満席。", "외알 안경을 쓴 음식 평론가. 좋은 리뷰 하나면 식당이 꽉 차요."],
  "g.nori": ["Surfs at dawn, eats at nine, always orders today’s special.", "Şafakta sörf yapar, dokuzda yer, hep günün spesiyalini ister.", "Surfea al amanecer, come a las nueve y siempre pide el especial del día.", "Surfa ao amanhecer, come às nove e sempre pede o especial do dia.", "Surfe à l’aube, mange à neuf heures, commande toujours le plat du jour.", "Surft im Morgengrauen, isst um neun, bestellt immer das Tagesgericht.", "Fa surf all’alba, mangia alle nove, ordina sempre il piatto del giorno.", "Сёрфит на рассвете, ест в девять, всегда берёт блюдо дня.", "Berselancar saat fajar, makan jam sembilan, selalu pesan menu spesial.", "يركب الأمواج فجرًا ويأكل في التاسعة ويطلب دائمًا طبق اليوم.", "भोर में सर्फ़िंग, नौ बजे खाना, हमेशा आज का स्पेशल।", "黎明冲浪，九点吃饭，总点今日特餐。", "夜明けにサーフィン、9時にごはん、いつも本日のおすすめ。", "새벽엔 서핑, 아홉 시엔 식사, 언제나 오늘의 스페셜."],
  "g.plum": ["Brings the whole family on Sundays and tips like a grandmother.", "Pazarları bütün aileyi getirir, bahşişi de büyükanne gibi verir.", "Trae a toda la familia los domingos y da propina como una abuela.", "Traz a família toda aos domingos e dá gorjeta como uma avó.", "Vient avec toute la famille le dimanche et donne des pourboires de grand-mère.", "Bringt sonntags die ganze Familie mit und gibt Trinkgeld wie eine Oma.", "La domenica porta tutta la famiglia e lascia mance da nonna.", "По воскресеньям приводит всю семью и даёт чаевые, как бабушка.", "Membawa seluruh keluarga setiap Minggu dan memberi tip seperti nenek.", "تحضر العائلة كلها أيام الأحد وتعطي بقشيشًا كالجدّات.", "रविवार को पूरा परिवार लाती हैं और दादी जैसी टिप देती हैं।", "每逢周日带全家来，小费给得像奶奶一样大方。", "日曜は家族みんなで来て、おばあちゃんみたいにチップをはずむ。", "일요일마다 온 가족을 데려오고 할머니처럼 팁을 줘요."],
  "g.mallow": ["Easily flustered, very sweet. Always asks for the window seat.", "Çabuk telaşlanır, çok tatlıdır. Hep cam kenarını ister.", "Se pone nervioso enseguida, muy dulce. Siempre pide la mesa junto a la ventana.", "Fica sem jeito fácil, muito fofo. Sempre pede a mesa da janela.", "Vite intimidé, très doux. Demande toujours la place près de la fenêtre.", "Schnell verlegen, sehr lieb. Will immer den Fensterplatz.", "Si agita facilmente, dolcissimo. Chiede sempre il posto vicino alla finestra.", "Легко смущается, очень милый. Всегда просит место у окна.", "Mudah gugup, sangat manis. Selalu minta kursi dekat jendela.", "يرتبك بسهولة، لطيف جدًا. يطلب دائمًا المقعد بجانب النافذة.", "जल्दी घबरा जाता है, बहुत प्यारा। हमेशा खिड़की वाली सीट माँगता है।", "容易慌张，非常可爱。总要靠窗的座位。", "あわてんぼうで、とてもやさしい。いつも窓際の席を頼む。", "쉽게 허둥대지만 아주 다정해요. 늘 창가 자리를 원해요."],
};

const pick = (locale) => {
  const base = String(locale ?? '').toLowerCase().split(/[-_]/)[0];
  const i = LANGS.indexOf(base);
  return i < 0 ? 0 : i;
};

let col = pick(typeof navigator === 'undefined' ? 'en' : navigator.language);
const listeners = new Set();

/** Switches the language; listeners (the app) re-render. */
export const setLocale = (locale) => {
  const next = pick(locale);
  if (next === col) return;
  col = next;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = LANGS[next];
    document.documentElement.dir = LANGS[next] === 'ar' ? 'rtl' : 'ltr';
  }
  listeners.forEach((l) => l(LANGS[next]));
};

export const onLocale = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const t = (key, vars) => {
  const row = STRINGS[key];
  const raw = row?.[col] ?? row?.[0] ?? key;
  return vars === undefined ? raw : raw.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
};

const BY_ENGLISH = new Map(Object.values(STRINGS).map((row) => [row[0], row]));

/** A label written in English in the design catalogues, in the current language. */
export const tl = (english) => BY_ENGLISH.get(english)?.[col] ?? english;

if (typeof window !== 'undefined') {
  window.dnTl = tl;
  // Game Kit v1 launch message from the Recipely app (iOS posts to window, Android to document).
  const onMessage = (e) => {
    try {
      const m = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      if (m?.kit === 1 && m.type === 'launch' && typeof m.payload?.locale === 'string') setLocale(m.payload.locale);
    } catch {
      // not a Game Kit message
    }
  };
  window.addEventListener('message', onMessage);
  document.addEventListener('message', onMessage);
}
