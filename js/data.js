/**
 * ROKKOMNIT — Editable Site Configuration & Book Library
 * អ្នកអាចកែប្រែ Link ឬអត្ថបទសង្ខេបសៀវភៅនៅក្នុង file នេះបានយ៉ាងងាយស្រួល។
 */

const SITE_CONFIG = {
  siteUrl: "https://vannycoduu.github.io/rokkomnit/",
  brandName: "ROKKOMNIT",
  brandNameKm: "រកគំនិត",
  tagline: "មជ្ឈមណ្ឌលសៀវភៅសំឡេង ចំណេះដឹង និងសម្រាយរឿង",
  description:
    "ប្រមូលផ្តុំចំណេះដឹងអំពី ហិរញ្ញវត្ថុ ប្រវត្តិសាស្ត្រ បច្ចេកវិទ្យា វិទ្យាសាស្ត្រ ជីវិត សុខភាព និងសៀវភៅជំនួញសំខាន់ៗ ជាមួយសៀវភៅសំឡេង និងវីដេអូសម្រាយរឿង។",
  heroLogo: "assets/logo-rokkomnit.webp",
  coverBanner: "assets/og-cover.jpg",
  topics: [
    "ហិរញ្ញវត្ថុ",
    "ប្រវត្តិសាស្ត្រ",
    "បច្ចេកវិទ្យា",
    "វិទ្យាសាស្ត្រ",
    "សុខភាព",
    "ជីវិត",
    "សៀវភៅជំនួញ",
    "សៀវភៅសំឡេង"
  ],
  telegram: {
    username: "@ROKREURNGBOT",
    url: "https://t.me/ROKREURNGBOT",
    qrImage: "assets/telegram-qr.webp",
    title: "Telegram Bot — ROKREURNG",
    subtitle: "ភ្ជាប់ផ្ទាល់ដើម្បីស្តាប់ ស្វែងរក និងទាញយកកញ្ចប់សៀវភៅសំឡេង",
    description:
      "ប្រើប្រាស់ Telegram Bot ដើម្បីចូលមើលបញ្ជីសៀវភៅសំឡេង (VIP PACK & FREE PACK) ទទួលដំណឹងមាតិកាថ្មីៗ និងភ្ជាប់ទំនាក់ទំនងបានភ្លាមៗ 24/7។",
    features: ["FREE PACK & VIP PACK", "ស្វែងរកសៀវភៅរហ័ស", "ជូនដំណឹងមាតិកាថ្មី"]
  },
  channels: [
    {
      id: "yt-recap",
      name: "រករឿង (ROK ROEUNG)",
      platform: "YouTube • សម្រាយរឿង",
      handle: "@rokroeungofficial",
      url: "https://www.youtube.com/@rokroeungofficial",
      logo: "assets/logo-rokroeung.webp",
      cta: "ចូលមើលឆានែល YouTube",
      description:
        "ឆានែល YouTube សម្រាប់វីដេអូសម្រាយរឿង និងរឿងរ៉ាវគួរឱ្យចាប់អារម្មណ៍ ងាយយល់ និងជក់ចិត្ត។",
      accent: "red",
      status: "active"
    },
    {
      id: "yt-audiobook",
      name: "ROKKOMNIT Audiobook",
      platform: "YouTube • សៀវភៅសំឡេង",
      handle: "ឆានែលថ្មី (Coming Soon)",
      // បញ្ចូល URL ឆានែល Audiobook នៅទីនេះពេលបង្កើតរួច (ឧ. "https://www.youtube.com/@yourchannel")
      url: "",
      logo: "assets/logo-rokkomnit.webp",
      cta: "កំពុងរៀបចំឆានែល",
      description:
        "ឆានែល YouTube ដាច់ដោយឡែកសម្រាប់ផ្ទុកសៀវភៅសំឡេង រឿងរ៉ាវប្រវត្តិសាស្ត្រ ជំនួញ និងចំណេះដឹងសំខាន់ៗ។",
      accent: "gold",
      status: "coming_soon"
    },
    {
      id: "fb-recap",
      name: "រករឿង (RokReurng)",
      platform: "Facebook Page • សម្រាយរឿង",
      handle: "fb.com/RokReurng",
      url: "https://www.facebook.com/RokReurng",
      logo: "assets/logo-rokroeung.webp",
      cta: "តាមដានផេកសម្រាយរឿង",
      description:
        "តាមដានការបង្ហោះថ្មីៗ វីដេអូសម្រាយរឿង និងរឿងរ៉ាវគួរឱ្យចាប់អារម្មណ៍ប្រចាំថ្ងៃ។",
      accent: "blue",
      status: "active"
    },
    {
      id: "fb-page",
      name: "ROKKOMNIT — រកគំនិត",
      platform: "Facebook Page • សៀវភៅសំឡេង",
      handle: "ROKKOMNIT",
      url: "https://www.facebook.com/profile.php?id=61598132187923",
      logo: "assets/logo-rokkomnit.webp",
      cta: "តាមដានផេកសៀវភៅសំឡេង",
      description:
        "តាមដានការបង្ហោះថ្មីៗ សៀវភៅសំឡេង VIP PACK, FREE PACK និងចំណេះដឹងសង្ខេបប្រចាំថ្ងៃ។",
      accent: "blue",
      status: "active"
    }
  ],
  autoSlideIntervalMs: 5500
};

const CATEGORIES = [
  { id: "all", label: "ទាំងអស់" },
  { id: "history", label: "ប្រវត្តិសាស្ត្រ" },
  { id: "science", label: "វិទ្យាសាស្ត្រ & បរិស្ថាន" },
  { id: "business", label: "ជំនួញ & សេដ្ឋកិច្ច" },
  { id: "world", label: "ភូមិសាស្ត្រនយោបាយ" },
  { id: "literature", label: "អក្សរសិល្ប៍ & វឌ្ឍនភាព" }
];

const BOOKS = [
  {
    id: "ap-world-history",
    titleKm: "ប្រវត្តិសាស្ត្រពិភពលោកកម្រិតខ្ពស់",
    titleEn: "AP World History",
    category: "history",
    categoryLabel: "ប្រវត្តិសាស្ត្រ",
    image: "assets/books/ap-world-history.webp",
    duration: "១៣ ម៉ោង",
    price: "៦$",
    badge: "សៀវភៅសំឡេង ROKREURNG",
    summary:
      "ដំណើរសិក្សាទូលំទូលាយអំពីអរិយធម៌មនុស្សជាតិ ចក្រភពធំៗ បដិវត្តន៍ឧស្សាហកម្ម សង្គ្រាមលោក និងការផ្លាស់ប្តូរនៃពិភពលោកទំនើប។",
    highlights: [
      "យល់ដឹងពីការរីកចម្រើន និងដួលរលំនៃអរិយធម៌ និងចក្រភពធំៗលើសកលលោក",
      "ស្វែងយល់ពីបណ្តាញពាណិជ្ជកម្ម សាសនា និងវប្បធម៌ដែលភ្ជាប់ទ្វីបនានា",
      "ភ្ជាប់ព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រសំខាន់ៗមកពន្យល់ពីពិភពលោកបច្ចុប្បន្ន"
    ]
  },
  {
    id: "earnings-top-50",
    titleKm: "របាយការណ៍ប្រាក់ចំណូលនៃសាជីវកម្មកំពូលទាំង ៥០",
    titleEn: "Earnings Reports For Top 50 Corporations",
    category: "business",
    categoryLabel: "ជំនួញ & សេដ្ឋកិច្ច",
    image: "assets/books/earnings-top-50.webp",
    duration: "៩ ម៉ោង",
    price: "៥$",
    badge: "សៀវភៅសំឡេង ROKREURNG",
    summary:
      "វិភាគស៊ីជម្រៅលើតួលេខប្រាក់ចំណូល ប្រាក់ចំណេញ និងយុទ្ធសាស្ត្ររកប្រាក់របស់ក្រុមហ៊ុនយក្សកំពូលទាំង ៥០ លើពិភពលោក។",
    highlights: [
      "យល់ពីម៉ូដែលអាជីវកម្ម និងប្រភពចំណូលស្នូលរបស់សាជីវកម្មឈានមុខ",
      "ប្រៀបធៀបសញ្ញាកំណើន ការវិនិយោគ និងហានិភ័យទីផ្សារសំខាន់ៗ",
      "ជួយអ្នកអានអភិវឌ្ឍការវិភាគហិរញ្ញវត្ថុ និងទស្សនៈវិស័យធុរកិច្ច"
    ]
  },
  {
    id: "science-genetics",
    titleKm: "វិទ្យាសាស្ត្រ និង ពន្ធុវិទ្យា",
    titleEn: "Science & Genetics",
    category: "science",
    categoryLabel: "វិទ្យាសាស្ត្រ & បរិស្ថាន",
    image: "assets/books/science-genetics.webp",
    duration: "៤ ម៉ោង",
    price: "២.៥$",
    badge: "សៀវភៅសំឡេង ROKREURNG",
    summary:
      "ការសិក្សាអំពីហ្សែន DNA និងតំណពូជ ដើម្បីពន្យល់ពីរបៀបដែលលក្ខណៈជីវសាស្ត្រត្រូវបានផ្ទេរពីជំនាន់មួយទៅជំនាន់មួយ។",
    highlights: [
      "មូលដ្ឋានគ្រឹះនៃ DNA ហ្សែន និងយន្តការតំណពូជក្នុងភាវៈរស់",
      "តួនាទីនៃបច្ចេកវិទ្យាពន្ធុវិទ្យាទំនើបក្នុងវេជ្ជសាស្ត្រ និងសុខភាព",
      "ពន្យល់គំនិតវិទ្យាសាស្ត្រស្មុគស្មាញឱ្យសាមញ្ញ និងងាយស្តាប់"
    ]
  },
  {
    id: "stories-on-progress",
    titleKm: "រឿងរ៉ាវស្តីពីវឌ្ឍនភាព",
    titleEn: "Stories On Progress — From The Atlantic",
    category: "literature",
    categoryLabel: "អក្សរសិល្ប៍ & វឌ្ឍនភាព",
    image: "assets/books/stories-on-progress.webp",
    duration: "",
    price: "",
    badge: "សៀវភៅសំឡេង ROKREURNG",
    summary:
      "សម្រង់អត្ថបទ និងរឿងរ៉ាវជ្រើសរើសពី The Atlantic ដែលបង្ហាញពីវឌ្ឍនភាពរបស់មនុស្សជាតិ ការច្នៃប្រឌិត និងអនាគតនៃសង្គម។",
    highlights: [
      "មើលឃើញពីរបៀបដែលបច្ចេកវិទ្យា និងហេដ្ឋារចនាសម្ព័ន្ធកែប្រែជីវិតប្រចាំថ្ងៃ",
      "ផ្តល់ទស្សនៈវិជ្ជមានដែលមានមូលដ្ឋានលើភស្តុតាងអំពីការរីកចម្រើន",
      "ជំរុញការគិតស៊ីជម្រៅអំពីដំណោះស្រាយបញ្ហាធំៗនាសតវត្សទី ២១"
    ]
  },
  {
    id: "china-rising",
    titleKm: "ការរីកចម្រើននៃមហាអំណាចចិន",
    titleEn: "China Rising",
    category: "world",
    categoryLabel: "ភូមិសាស្ត្រនយោបាយ",
    image: "assets/books/china-rising.webp",
    duration: "",
    price: "",
    badge: "កម្រងឯកសារ",
    summary:
      "ការយល់ដឹងអំពីដំណើរឡើងកាន់អំណាចសេដ្ឋកិច្ច បច្ចេកវិទ្យា និងឥទ្ធិពលភូមិសាស្ត្រនយោបាយរបស់ប្រទេសចិនលើឆាកអន្តរជាតិ។",
    highlights: [
      "ការប្រែក្លាយសេដ្ឋកិច្ច និងឧស្សាហកម្មចិនក្នុងរយៈពេលប៉ុន្មានទសវត្សរ៍ចុងក្រោយ",
      "ផលប៉ះពាល់នៃការអភិវឌ្ឍបច្ចេកវិទ្យា និងពាណិជ្ជកម្មសកល",
      "ទំនាក់ទំនង និងតុល្យភាពអំណាចថ្មីនៅក្នុងតំបន់អាស៊ី និងពិភពលោក"
    ]
  },
  {
    id: "us-changing-world",
    titleKm: "សហរដ្ឋអាមេរិកក្នុងពិភពលោកដែលកំពុងផ្លាស់ប្តូរ",
    titleEn: "The United States in a Changing World",
    category: "world",
    categoryLabel: "ភូមិសាស្ត្រនយោបាយ",
    image: "assets/books/us-changing-world.webp",
    duration: "",
    price: "",
    badge: "កម្រងឯកសារ",
    summary:
      "ពិនិត្យមើលតួនាទី បញ្ហាប្រឈម និងគោលនយោបាយរបស់សហរដ្ឋអាមេរិក ចំពេលពិភពលោកកំពុងមានការផ្លាស់ប្តូរយ៉ាងឆាប់រហ័ស។",
    highlights: [
      "ការវិវត្តនៃសេដ្ឋកិច្ច នយោបាយ និងឥទ្ធិពលការទូតអាមេរិក",
      "បញ្ហាប្រឈមក្នុងការរក្សាតួនាទីឈានមុខលើវិស័យបច្ចេកវិទ្យា និងសន្តិសុខ",
      "ផលប៉ះពាល់នៃការសម្រេចចិត្តរបស់អាមេរិកមកលើប្រព័ន្ធពិភពលោក"
    ]
  },
  {
    id: "climate-change",
    titleKm: "ការប្រែប្រួលអាកាសធាតុ",
    titleEn: "Climate Change",
    category: "science",
    categoryLabel: "វិទ្យាសាស្ត្រ & បរិស្ថាន",
    image: "assets/books/climate-change.webp",
    duration: "",
    price: "",
    badge: "កម្រងឯកសារ",
    summary:
      "រូបភាពទូលំទូលាយអំពីមូលហេតុ ផលប៉ះពាល់នៃវិបត្តិអាកាសធាតុ និងដំណោះស្រាយថាមពលស្អាតសម្រាប់អនាគតផែនដី។",
    highlights: [
      "ការឡើងកំដៅផែនដី គ្រោះរាំងស្ងួត និងផលប៉ះពាល់លើជីវភាពមនុស្ស",
      "ការផ្លាស់ប្តូរទៅរកថាមពលកកើតឡើងវិញ និងយានយន្តអគ្គិសនី",
      "សកម្មភាព និងគោលនយោបាយចាំបាច់ដើម្បីការពារបរិស្ថានរយៈពេលវែង"
    ]
  },
  {
    id: "corner-office",
    titleKm: "មេរៀនភាពជាអ្នកដឹកនាំ",
    titleEn: "Corner Office (The New York Times)",
    category: "business",
    categoryLabel: "ជំនួញ & សេដ្ឋកិច្ច",
    image: "assets/books/corner-office.webp",
    duration: "",
    price: "",
    badge: "កម្រងឯកសារ",
    summary:
      "កម្រងបទសម្ភាសន៍ និងទស្សនៈភាពជាអ្នកដឹកនាំពីនាយកប្រតិបត្តិ (CEO) និងថ្នាក់ដឹកនាំកំពូលៗអំពីការគ្រប់គ្រង និងវប្បធម៌ការងារ។",
    highlights: [
      "យុទ្ធសាស្ត្រកសាងក្រុមការងារខ្លាំង និងជ្រើសរើសមនុស្សត្រូវនឹងតួនាទី",
      "របៀបសម្រេចចិត្តក្នុងស្ថានភាពលំបាក និងការដោះស្រាយបញ្ហាស្មុគស្មាញ",
      "មេរៀនជាក់ស្តែងសម្រាប់អ្នកគ្រប់គ្រង និងម្ចាស់អាជីវកម្ម"
    ]
  },
  {
    id: "history-of-weapon",
    titleKm: "ប្រវត្តិសាស្ត្រនៃអាវុធ និងគ្រឿងសឹក",
    titleEn: "Weapon: A Visual History of Arms and Armour",
    category: "history",
    categoryLabel: "ប្រវត្តិសាស្ត្រ",
    image: "assets/books/history-of-weapon.webp",
    duration: "",
    price: "",
    badge: "កម្រងសៀវភៅ",
    summary:
      "ការរៀបរាប់ជាប្រវត្តិសាស្ត្រអំពីការវិវត្តនៃអាវុធ និងគ្រឿងសឹកតាំងពីសម័យបុរាណ រហូតដល់បច្ចេកវិទ្យាយោធាទំនើប (Richard Holmes)។",
    highlights: [
      "ដំណើរវិវត្តពីអាវុធដៃបុរាណ ធ្នូ និងដាវ មកកាន់កាំភ្លើង និងអាវុធទំនើប",
      "ឥទ្ធិពលនៃបច្ចេកវិទ្យាអាវុធលើលទ្ធផលសង្គ្រាម និងប្រវត្តិសាស្ត្រមនុស្សជាតិ",
      "ការរចនា និងវិស្វកម្មសម្ភារៈនៅពីក្រោយគ្រឿងសឹកសម័យនីមួយៗ"
    ]
  },
  {
    id: "sherlock-holmes",
    titleKm: "រឿងស៊ើបអង្កេត Sherlock Holmes",
    titleEn: "Sherlock Holmes",
    category: "literature",
    categoryLabel: "អក្សរសិល្ប៍ & វឌ្ឍនភាព",
    image: "assets/books/sherlock-holmes.webp",
    duration: "",
    price: "",
    badge: "អក្សរសិល្ប៍បុរាណ",
    summary:
      "រឿងស៊ើបអង្កេតដ៏ល្បីល្បាញរបស់អ្នកនិពន្ធ Arthur Conan Doyle ដែលបង្ហាញពីសិល្បៈនៃការសង្កេត តក្កវិជ្ជា និងការវិភាគភស្តុតាង។",
    highlights: [
      "ហ្វឹកហាត់ការគិតបែបតក្កវិជ្ជា និងការយកចិត្តទុកដាក់លើព័ត៌មានលម្អិត",
      "សាច់រឿងអាថ៌កំបាំងជក់ចិត្តដែលល្បីល្បាញទូទាំងពិភពលោក",
      "បង្ហាញពីតម្លៃនៃការវិភាគដោយហេតុផល និងភាពស្ងប់ស្ងាត់ពេលដោះស្រាយបញ្ហា"
    ]
  }
];
