export const locales = ["he", "en", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "he";

export const localeMeta: Record<Locale, { name: string; dir: "rtl" | "ltr"; htmlLang: string }> = {
  he: { name: "עברית", dir: "rtl", htmlLang: "he" },
  en: { name: "English", dir: "ltr", htmlLang: "en" },
  ja: { name: "日本語", dir: "ltr", htmlLang: "ja" },
};

export type Dict = {
  brand: string;
  tagline: string;
  nav: { home: string; gallery: string; attractions: string; booking: string };
  hero: { title: string; subtitle: string; ctaBook: string; ctaGallery: string };
  about: {
    title: string;
    body: string;
    feature1Title: string; feature1Body: string;
    feature2Title: string; feature2Body: string;
    feature3Title: string; feature3Body: string;
  };
  amenities: { title: string; items: string[] };
  rooms: { title: string; subtitle: string; capacity: string; bedrooms: string };
  gallery: { title: string; subtitle: string; viewAll: string };
  attractions: { title: string; subtitle: string; items: { name: string; desc: string; distance: string }[] };
  booking: {
    title: string;
    subtitle: string;
    calendarTitle: string;
    calendarDesc: string;
    formTitle: string;
    name: string; email: string; phone: string; checkin: string; checkout: string; guests: string; message: string;
    submit: string;
    whatsapp: string;
    rules: string;
    rulesItems: string[];
  };
  contact: { title: string; phone: string; location: string; address: string };
  footer: { rights: string; built: string };
};

export const dictionaries: Record<Locale, Dict> = {
  he: {
    brand: "יפן בגליל",
    tagline: "וילה יפנית בפקיעין החדשה",
    nav: { home: "ראשי", gallery: "גלריה", attractions: "אטרקציות באזור", booking: "הזמנות" },
    hero: {
      title: "היופי של יפן, בלב הגליל",
      subtitle: "וילת אירוח יוקרתית בעיצוב יפני אותנטי — בריכה מחוממת, סאונה, ג׳קוזי וגינה מטופחת. עד 10 אורחים.",
      ctaBook: "לבדיקת זמינות",
      ctaGallery: "לגלריית התמונות",
    },
    about: {
      title: "על הוילה",
      body: "וילת יפן בגליל מציעה חוויית אירוח ייחודית — שילוב של עיצוב יפני אותנטי, פרטיות מוחלטת ונופים פסטורליים של הגליל המערבי. הוילה ממוקמת בפקיעין החדשה, כ-25 דקות מנהריה, ומתאימה לזוגות ולמשפחות בלבד.",
      feature1Title: "עיצוב יפני אותנטי",
      feature1Body: "כל פינה בוילה נושמת תרבות יפנית — מהמיטות הנמוכות ועד לאמבטיה השקועה.",
      feature2Title: "בריכה מחוממת וסאונה",
      feature2Body: "בריכה פנימית מחוממת לאורך כל השנה, סאונה יבשה ובריכת ילדים עם סילוני מים.",
      feature3Title: "פרטיות מלאה",
      feature3Body: "גינה סגורה, חניה פרטית ושער חשמלי — הוילה כולה רק שלכם.",
    },
    amenities: {
      title: "מה כלול בוילה",
      items: [
        "בריכה פנימית מחוממת",
        "ג׳קוזי / אמבטיה שקועה",
        "סאונה יבשה",
        "בריכת ילדים עם סילונים ומפל",
        "פינת מנגל מאבן",
        "שולחן פינג פונג",
        "גינה מטופחת עם פינות ישיבה",
        "סלון ופינת אוכל בסגנון יפני",
        "מטבח מאובזר במלואו",
        "Wi-Fi חופשי",
        "מזגן ומסך LCD בכל חדר",
        "חניה פרטית בתוך המתחם",
      ],
    },
    rooms: {
      title: "חדרי הוילה",
      subtitle: "5 חדרי שינה • עד 10 אורחים",
      capacity: "תפוסה: עד 10 אורחים",
      bedrooms: "5 חדרי שינה • 2 חדרי רחצה (כולל אמבטיה יפנית)",
    },
    gallery: { title: "גלריה", subtitle: "הצצה לוילה", viewAll: "לכל התמונות" },
    attractions: {
      title: "אטרקציות באזור",
      subtitle: "פקיעין החדשה ממוקמת בלב הגליל המערבי — דקות בודדות ממסלולי טבע, יקבים ומסעדות שף.",
      items: [
        { name: "אגם מונפורט", desc: "החלקה, פדלים, מסעדה ופארק טרמפולינות לכל המשפחה", distance: "25 דקות" },
        { name: "יקב דלתון", desc: "מרכז מבקרים וטעימות יין במרכז הגליל", distance: "16 ק״מ" },
        { name: "מסעדת אדלינה", desc: "מטבח ספרדי-קטלוני בכפר ורדים", distance: "17 ק״מ" },
        { name: "חוות עין כמונים", desc: "מוצרי עיזים ומסעדת חווה כפרית", distance: "12 ק״מ" },
        { name: "מסעדת אלומה", desc: "שילוב של מטבח צרפתי ומזרח-תיכוני", distance: "6 ק״מ" },
        { name: "מסלולי טיול בנחל כזיב", desc: "טיולי מים וטבע פסטורליים בגליל המערבי", distance: "20 דקות" },
        { name: "מצודת מונפורט", desc: "אתר היסטורי צלבני עם נוף עוצר נשימה", distance: "15 דקות" },
        { name: "השוק של פקיעין", desc: "טעימות מקומיות, שמן זית ומאפיות מסורתיות", distance: "5 דקות" },
      ],
    },
    booking: {
      title: "סגרו את הוילה",
      subtitle: "בדקו זמינות והשאירו פרטים — נחזור אליכם תוך מספר שעות.",
      calendarTitle: "לוח זמינות",
      calendarDesc: "התאריכים המסומנים תפוסים. למחיר מדויק ולסגירת תאריכים — מלאו את הטופס למטה או חייגו ישירות.",
      formTitle: "טופס בקשת הזמנה",
      name: "שם מלא",
      email: "אימייל",
      phone: "טלפון",
      checkin: "תאריך כניסה",
      checkout: "תאריך יציאה",
      guests: "מספר אורחים",
      message: "הערות נוספות",
      submit: "שלחו בקשה",
      whatsapp: "שלחו בוואטסאפ",
      rules: "כללי האירוח",
      rulesItems: [
        "אירוח לזוגות ולמשפחות בלבד — לא לאירועים ומסיבות",
        "מנגל מותר עד כניסת שבת בלבד",
        "אין מערכות הגברה במתחם",
        "כניסה לאחר השעה 15:00, יציאה עד 11:00",
      ],
    },
    contact: { title: "צרו קשר", phone: "טלפון", location: "מיקום", address: "פקיעין החדשה, גליל מערבי" },
    footer: { rights: "כל הזכויות שמורות", built: "וילת יפן בגליל" },
  },
  en: {
    brand: "Yafan BaGalil",
    tagline: "A Japanese villa in Peki'in Hadasha",
    nav: { home: "Home", gallery: "Gallery", attractions: "Area", booking: "Book" },
    hero: {
      title: "The beauty of Japan, in the heart of the Galilee",
      subtitle: "A luxury villa in authentic Japanese design — heated pool, sauna, jacuzzi and a tranquil garden. Up to 10 guests.",
      ctaBook: "Check availability",
      ctaGallery: "View gallery",
    },
    about: {
      title: "About the villa",
      body: "Yafan BaGalil offers a one-of-a-kind hospitality experience — authentic Japanese design, full privacy and the pastoral landscapes of the Western Galilee. Located in Peki'in Hadasha, about 25 minutes from Nahariya. Suitable for couples and families only.",
      feature1Title: "Authentic Japanese design",
      feature1Body: "Every corner breathes Japanese culture — from the low tatami beds to the sunken bath.",
      feature2Title: "Heated pool & sauna",
      feature2Body: "Year-round heated indoor pool, dry sauna and a children's pool with jets and waterfall.",
      feature3Title: "Total privacy",
      feature3Body: "Enclosed garden, private parking and an electric gate — the entire villa is yours alone.",
    },
    amenities: {
      title: "What's included",
      items: [
        "Heated indoor swimming pool",
        "Jacuzzi / sunken bath",
        "Dry sauna",
        "Children's pool with jets & waterfall",
        "Stone BBQ area",
        "Ping-pong table",
        "Landscaped garden with seating areas",
        "Japanese-style lounge & dining",
        "Fully equipped kitchen",
        "Free Wi-Fi",
        "A/C and LCD screen in every room",
        "Private parking inside the compound",
      ],
    },
    rooms: {
      title: "Rooms",
      subtitle: "5 bedrooms • up to 10 guests",
      capacity: "Capacity: up to 10 guests",
      bedrooms: "5 bedrooms • 2 bathrooms (including a Japanese-style bath)",
    },
    gallery: { title: "Gallery", subtitle: "A glimpse inside", viewAll: "View all photos" },
    attractions: {
      title: "Around the villa",
      subtitle: "Peki'in Hadasha sits in the heart of the Western Galilee — minutes from nature trails, wineries and chef restaurants.",
      items: [
        { name: "Lake Montfort", desc: "Skating, pedal boats, restaurant and a trampoline park", distance: "25 min" },
        { name: "Dalton Winery", desc: "Visitor center and wine tasting in the Upper Galilee", distance: "16 km" },
        { name: "Adelina Restaurant", desc: "Spanish-Catalan cuisine in Kfar Vradim", distance: "17 km" },
        { name: "Ein Kamonim Farm", desc: "Artisan goat products and a rural farm restaurant", distance: "12 km" },
        { name: "Aluma Restaurant", desc: "French & Middle-Eastern fusion cuisine", distance: "6 km" },
        { name: "Nahal Kziv trails", desc: "Pastoral water hikes through the Western Galilee", distance: "20 min" },
        { name: "Montfort Fortress", desc: "Crusader heritage site with breathtaking views", distance: "15 min" },
        { name: "Peki'in market", desc: "Local tastings, olive oil and traditional bakeries", distance: "5 min" },
      ],
    },
    booking: {
      title: "Book the villa",
      subtitle: "Check availability and leave your details — we'll get back to you within a few hours.",
      calendarTitle: "Availability calendar",
      calendarDesc: "Marked dates are taken. For exact pricing and to confirm a booking — fill the form below or call us directly.",
      formTitle: "Booking request",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      checkin: "Check-in",
      checkout: "Check-out",
      guests: "Guests",
      message: "Notes",
      submit: "Send request",
      whatsapp: "Send via WhatsApp",
      rules: "House rules",
      rulesItems: [
        "Couples and families only — no parties or events",
        "BBQ allowed until Shabbat entrance only",
        "No amplification systems on the property",
        "Check-in after 15:00, check-out by 11:00",
      ],
    },
    contact: { title: "Contact", phone: "Phone", location: "Location", address: "Peki'in Hadasha, Western Galilee" },
    footer: { rights: "All rights reserved", built: "Villa Yafan BaGalil" },
  },
  ja: {
    brand: "ヤファン・バガリル",
    tagline: "ガリラヤの日本風ヴィラ",
    nav: { home: "ホーム", gallery: "ギャラリー", attractions: "周辺", booking: "予約" },
    hero: {
      title: "ガリラヤの中心で出会う、日本の美",
      subtitle: "本格的な和風デザインの高級ヴィラ。温水プール、サウナ、ジャクジー、手入れの行き届いた庭園。最大10名様まで。",
      ctaBook: "空室を確認",
      ctaGallery: "ギャラリーを見る",
    },
    about: {
      title: "ヴィラについて",
      body: "ヤファン・バガリルは、本格的な和風デザインと完全なプライバシー、そして西ガリラヤののどかな風景が融合した、唯一無二の宿泊体験を提供します。ナハリヤから車で約25分、ペキイン・ハダシャに位置し、カップルおよびご家族専用です。",
      feature1Title: "本格的な和の意匠",
      feature1Body: "低い畳ベッドから埋め込み式の浴槽まで、日本文化が息づく空間。",
      feature2Title: "温水プール&サウナ",
      feature2Body: "通年温水の屋内プール、ドライサウナ、噴水と滝のある子供用プール。",
      feature3Title: "完全なプライバシー",
      feature3Body: "囲まれた庭、専用駐車場、電動ゲート。ヴィラ全体を貸切でお楽しみいただけます。",
    },
    amenities: {
      title: "設備",
      items: [
        "屋内温水プール",
        "ジャクジー / 埋め込み式バスタブ",
        "ドライサウナ",
        "噴水と滝付きの子供用プール",
        "石造りのバーベキューエリア",
        "卓球台",
        "手入れの行き届いた庭園と座席エリア",
        "和風のリビング&ダイニング",
        "フル装備のキッチン",
        "無料Wi-Fi",
        "全室エアコン&LCDスクリーン",
        "敷地内専用駐車場",
      ],
    },
    rooms: {
      title: "客室",
      subtitle: "寝室5部屋 • 最大10名様",
      capacity: "定員:最大10名様",
      bedrooms: "寝室5部屋 • 浴室2室(和風浴室含む)",
    },
    gallery: { title: "ギャラリー", subtitle: "ヴィラの内部", viewAll: "すべての写真を見る" },
    attractions: {
      title: "周辺の見どころ",
      subtitle: "ペキイン・ハダシャは西ガリラヤの中心に位置し、自然のトレイル、ワイナリー、シェフレストランまでわずか数分です。",
      items: [
        { name: "モンフォート湖", desc: "スケート、ペダルボート、レストラン、トランポリン公園", distance: "車で25分" },
        { name: "ダルトン・ワイナリー", desc: "上ガリラヤのビジターセンターとワイン試飲", distance: "16 km" },
        { name: "アデリーナ・レストラン", desc: "クファル・ヴラディムのスペイン・カタルーニャ料理", distance: "17 km" },
        { name: "エイン・カモニム農場", desc: "山羊製品と田舎の農場レストラン", distance: "12 km" },
        { name: "アルマ・レストラン", desc: "フランス&中東のフュージョン料理", distance: "6 km" },
        { name: "ナハル・クズィヴのトレイル", desc: "西ガリラヤの水辺のハイキング", distance: "車で20分" },
        { name: "モンフォート要塞", desc: "息をのむような景色を望む十字軍時代の遺跡", distance: "車で15分" },
        { name: "ペキインの市場", desc: "地元の試食、オリーブオイル、伝統的なパン屋", distance: "車で5分" },
      ],
    },
    booking: {
      title: "ヴィラを予約",
      subtitle: "空室状況をご確認の上、ご希望をお知らせください。数時間以内にご連絡いたします。",
      calendarTitle: "空室カレンダー",
      calendarDesc: "色付きの日付は予約済みです。正確な料金とご予約の確定は、以下のフォームをご記入いただくか、直接お電話ください。",
      formTitle: "予約リクエスト",
      name: "お名前",
      email: "メール",
      phone: "電話番号",
      checkin: "チェックイン",
      checkout: "チェックアウト",
      guests: "ご利用人数",
      message: "備考",
      submit: "リクエストを送信",
      whatsapp: "WhatsAppで送る",
      rules: "ハウスルール",
      rulesItems: [
        "カップル・ご家族専用 — パーティーやイベントは不可",
        "バーベキューは安息日入り前まで可",
        "敷地内での音響機器の使用不可",
        "チェックイン15:00以降、チェックアウト11:00まで",
      ],
    },
    contact: { title: "お問い合わせ", phone: "電話", location: "所在地", address: "ペキイン・ハダシャ、西ガリラヤ" },
    footer: { rights: "All rights reserved", built: "Villa Yafan BaGalil" },
  },
};

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}
