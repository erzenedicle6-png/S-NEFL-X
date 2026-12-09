const STORAGE_KEYS = {
  theme: "sineFlix_theme_v3",
  watchlist: "sineFlix_watchlist_v3",
  sharedPool: "sineFlix_sharedCommunityPool_v3"
};

const CATEGORY_POSTERS = {
  "Bilim Kurgu": "./images/cat-bilimkurgu.svg",
  "Fantastik": "./images/cat-fantastik.svg",
  "Gizem": "./images/cat-gizem.svg",
  "Dram": "./images/cat-dram.svg",
  "Gerilim": "./images/cat-gerilim.svg",
  "Macera": "./images/cat-macera.svg",
  "Animasyon": "./images/cat-animasyon.svg",
  "Romantik": "./images/cat-romantik.svg"
};

const FALLBACK_CATALOG_DATA = {
  "yapimlar": [
    {
      "id": "inception-2010",
      "baslik": "Inception (Başlangıç)",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2010,
      "bolumSayisi": 1,
      "bolumSuresiDk": 148,
      "puan": 8.8,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Rüyaların içindeki bilinçaltına sızarak fikir yerleştirmeye çalışan uzman bir ekibin zihin soygunu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "interstellar-2014",
      "baslik": "Interstellar (Yıldızlararası)",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2014,
      "bolumSayisi": 1,
      "bolumSuresiDk": 169,
      "puan": 8.7,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "İnsanlığın geleceğini kurtarmak için solucan deliğinden geçerek yeni yaşanabilir gezegenler arayan astronotlar.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-matrix-1999",
      "baslik": "The Matrix",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 1999,
      "bolumSayisi": 1,
      "bolumSuresiDk": 136,
      "puan": 8.7,
      "yasSiniri": "16+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Yaşadığı dünyanın makineler tarafından yaratılmış bir simülasyon olduğunu keşfeden Neo'nun uyanışı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "dune-2021",
      "baslik": "Dune: Çöl Gezegeni",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2021,
      "bolumSayisi": 1,
      "bolumSuresiDk": 155,
      "puan": 8.0,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Genç Paul Atreides, evrenin en tehlikeli gezegeni Arrakis'te ailesinin ve halkının geleceği için savaşır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "dune-part-two-2024",
      "baslik": "Dune: Çöl Gezegeni Bölüm İki",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2024,
      "bolumSayisi": 1,
      "bolumSuresiDk": 166,
      "puan": 8.5,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Paul Atreides, ailesini yok edenlere karşı Fremen halkıyla birleşerek Arrakis'in kaderini değiştirir.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "avengers-endgame-2019",
      "baslik": "Avengers: Endgame",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2019,
      "bolumSayisi": 1,
      "bolumSuresiDk": 181,
      "puan": 8.4,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Evrenin yarısının yok olmasının ardından kalan kahramanlar zaman yolculuğuyla son bir savaş verir.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "avengers-infinity-war-2018",
      "baslik": "Avengers: Sonsuzluk Savaşı",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2018,
      "bolumSayisi": 1,
      "bolumSuresiDk": 149,
      "puan": 8.4,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Yenilmezler, Thanos'un altı Sonsuzluk Taşı'nı toplayıp evreni yok etmesini engellemeye çalışır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "arrival-2016",
      "baslik": "Arrival (Geliş)",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2016,
      "bolumSayisi": 1,
      "bolumSuresiDk": 116,
      "puan": 7.9,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Dünyaya inen gizemli uzay gemilerinin dilini çözmeye çalışan bir dilbilimcinin zaman algısını değiştiren keşfi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "blade-runner-2049",
      "baslik": "Blade Runner 2049",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2017,
      "bolumSayisi": 1,
      "bolumSuresiDk": 164,
      "puan": 8.0,
      "yasSiniri": "16+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Genç bir Blade Runner, toplumu kaosa sürükleyebilecek eski bir sırrı keşfedince Rick Deckard'ı aramaya başlar.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-martian-2015",
      "baslik": "The Martian (Marslı)",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2015,
      "bolumSayisi": 1,
      "bolumSuresiDk": 144,
      "puan": 8.0,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Mars görevinde fırtına sonrası ölü sanılarak geride bırakılan astronot Mark Watney'nin hayatta kalma mücadelesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "avatar-2009",
      "baslik": "Avatar",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2009,
      "bolumSayisi": 1,
      "bolumSuresiDk": 162,
      "puan": 7.9,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Pandora gezegenine gönderilen eski deniz piyadesi Jake Sully, Na'vi halkını koruma kararı alır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "avatar-way-of-water-2022",
      "baslik": "Avatar: Suyun Yolu",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2022,
      "bolumSayisi": 1,
      "bolumSuresiDk": 192,
      "puan": 7.6,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Jake Sully ve Neytiri, ailelerini korumak için Pandora'nın okyanus kabilelerine sığınır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "tenet-2020",
      "baslik": "Tenet",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2020,
      "bolumSayisi": 1,
      "bolumSuresiDk": 150,
      "puan": 7.3,
      "yasSiniri": "13+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Zaman akışını tersine çevirme teknolojisiyle Üçüncü Dünya Savaşı'nı durdurmaya çalışan gizli ajan.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "ex-machina-2014",
      "baslik": "Ex Machina",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 2014,
      "bolumSayisi": 1,
      "bolumSuresiDk": 108,
      "puan": 7.7,
      "yasSiniri": "16+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Genç bir yazılımcı, insansı yapay zekâ Ava'nın gerçek bilince sahip olup olmadığını test etmek üzere seçilir.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "back-to-the-future-1985",
      "baslik": "Geleceğe Dönüş",
      "tur": "Film",
      "kategori": "Bilim Kurgu",
      "yil": 1985,
      "bolumSayisi": 1,
      "bolumSuresiDk": 116,
      "puan": 8.5,
      "yasSiniri": "7+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Marty McFly, Dr. Emmett Brown'ın zaman makinesi DeLorean ile yanlışlıkla 1955 yılına gider.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "dark-2017",
      "baslik": "Dark",
      "tur": "Dizi",
      "kategori": "Bilim Kurgu",
      "yil": 2017,
      "bolumSayisi": 26,
      "bolumSuresiDk": 55,
      "puan": 8.7,
      "yasSiniri": "16+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Winden kasabasında kaybolan çocukların ardından dört ailenin üç nesle yayılan zaman yolculuğu sırları ortaya çıkar.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "stranger-things-2016",
      "baslik": "Stranger Things",
      "tur": "Dizi",
      "kategori": "Bilim Kurgu",
      "yil": 2016,
      "bolumSayisi": 34,
      "bolumSuresiDk": 52,
      "puan": 8.7,
      "yasSiniri": "16+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "1980'lerin Hawkins kasabasında bir çocuğun kaybolmasıyla gizli deneyler ve Baş Aşağı Dünya kapıları açılır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "black-mirror-2011",
      "baslik": "Black Mirror",
      "tur": "Dizi",
      "kategori": "Bilim Kurgu",
      "yil": 2011,
      "bolumSayisi": 27,
      "bolumSuresiDk": 60,
      "puan": 8.7,
      "yasSiniri": "18+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Modern teknolojinin insan psikolojisi ve toplum üzerindeki karanlık etkilerini anlatan bağımsız bölümler.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "severance-2022",
      "baslik": "Severance",
      "tur": "Dizi",
      "kategori": "Bilim Kurgu",
      "yil": 2022,
      "bolumSayisi": 19,
      "bolumSuresiDk": 50,
      "puan": 8.7,
      "yasSiniri": "16+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "İş ve özel hayat anıları cerrahi operasyonla ayrılan şirket çalışanlarının gizemli gerçeği keşfetmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-100-2014",
      "baslik": "The 100",
      "tur": "Dizi",
      "kategori": "Bilim Kurgu",
      "yil": 2014,
      "bolumSayisi": 100,
      "bolumSuresiDk": 43,
      "puan": 7.6,
      "yasSiniri": "16+",
      "poster": "./images/cat-bilimkurgu.svg",
      "ozet": "Nükleer kıyametten 97 yıl sonra uzay istasyonundan Dünya'ya gönderilen 100 gencin hayatta kalma savaşı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "doctor-strange-2016",
      "baslik": "Doctor Strange",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2016,
      "bolumSayisi": 1,
      "bolumSuresiDk": 115,
      "puan": 7.5,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Kaza sonrası ellerini kullanamayan cerrah Stephen Strange, mistik sanatları öğrenerek evreni korur.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "doctor-strange-mom-2022",
      "baslik": "Doctor Strange: Çoklu Evren Çılgınlığında",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2022,
      "bolumSayisi": 1,
      "bolumSuresiDk": 126,
      "puan": 7.0,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Çoklu evrenlerin kapıları açıldığında Doctor Strange alternatif gerçekliklerdeki tehditlerle yüzleşir.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "lotr-fellowship-2001",
      "baslik": "Yüzüklerin Efendisi: Yüzük Kardeşliği",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2001,
      "bolumSayisi": 1,
      "bolumSuresiDk": 178,
      "puan": 8.9,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Tek Yüzük'ü Hüküm Dağı'nda yok etmek üzere yola çıkan dokuz kişilik kardeşliğin destansı yolculuğu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "lotr-two-towers-2002",
      "baslik": "Yüzüklerin Efendisi: İki Kule",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2002,
      "bolumSayisi": 1,
      "bolumSuresiDk": 179,
      "puan": 8.8,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Kardeşlik dağılırken Frodo ve Sam Mordor'a ilerler, Aragorn ise Miğfer Dibi savunmasına katılır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "lotr-return-king-2003",
      "baslik": "Yüzüklerin Efendisi: Kralın Dönüşü",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2003,
      "bolumSayisi": 1,
      "bolumSuresiDk": 201,
      "puan": 9.0,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Orta Dünya'nın kaderini belirleyen son büyük savaş ve Tek Yüzük'ün Hüküm Dağı'ndaki sonu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "harry-potter-1-2001",
      "baslik": "Harry Potter ve Felsefe Taşı",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2001,
      "bolumSayisi": 1,
      "bolumSuresiDk": 152,
      "puan": 7.6,
      "yasSiniri": "7+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Hogwarts Cadılık ve Büyücülük Okulu'na kabul edilen Harry Potter'ın büyü dünyasındaki ilk yılı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "harry-potter-3-2004",
      "baslik": "Harry Potter ve Azkaban Tutsağı",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2004,
      "bolumSayisi": 1,
      "bolumSuresiDk": 142,
      "puan": 7.9,
      "yasSiniri": "7+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Azkaban'dan kaçan Sirius Black'in peşine düştüğü Harry, geçmişine dair karanlık sırları öğrenir.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "harry-potter-8-2011",
      "baslik": "Harry Potter ve Ölüm Yadigârları: Bölüm 2",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2011,
      "bolumSayisi": 1,
      "bolumSuresiDk": 130,
      "puan": 8.1,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Hogwarts Savaşı'nda Harry Potter ile Lord Voldemort arasındaki son büyük hesaplaşma.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "maleficent-2014",
      "baslik": "Malefiz",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2014,
      "bolumSayisi": 1,
      "bolumSuresiDk": 97,
      "puan": 7.0,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Karanlık peri Malefiz'in kalbini sertleştiren ihanet ve Aurora ile kurduğu beklenmedik bağ.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "pan-2015",
      "baslik": "Pan",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2015,
      "bolumSayisi": 1,
      "bolumSuresiDk": 111,
      "puan": 5.7,
      "yasSiniri": "7+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Yetimhaneden kaçıp Varolmayan Ülke'ye giden Peter'ın korsanlarla ve Kaptan Hook ile tanışması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "miss-peregrine-2016",
      "baslik": "Bayan Peregrine'in Tuhaf Çocukları",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2016,
      "bolumSayisi": 1,
      "bolumSuresiDk": 127,
      "puan": 6.7,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Gizemli bir adadaki zaman döngüsünde yaşayan olağanüstü yetenekli çocukların hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "pans-labyrinth-2006",
      "baslik": "Pan'ın Labirenti",
      "tur": "Film",
      "kategori": "Fantastik",
      "yil": 2006,
      "bolumSayisi": 1,
      "bolumSuresiDk": 118,
      "puan": 8.2,
      "yasSiniri": "16+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "1944 İspanya'sında genç Ofelia, gizemli bir labirentte kendisine üç zorlu görev veren bir faun ile tanışır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-witcher-2019",
      "baslik": "The Witcher",
      "tur": "Dizi",
      "kategori": "Fantastik",
      "yil": 2019,
      "bolumSayisi": 24,
      "bolumSuresiDk": 58,
      "puan": 8.0,
      "yasSiniri": "18+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Canavar avcısı Rivyalı Geralt, güçlü bir büyücü ve genç bir prensesin Kıta'daki kesişen kaderleri.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-wonderfools-2026",
      "baslik": "The WONDERfools",
      "tur": "Dizi",
      "kategori": "Fantastik",
      "yil": 2026,
      "bolumSayisi": 12,
      "bolumSuresiDk": 55,
      "puan": 7.9,
      "yasSiniri": "13+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Beklenmedik şekilde kusurlu süper güçler kazanan bir grup sıradan insanın şehirlerini koruma macerası.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "game-of-thrones-2011",
      "baslik": "Game of Thrones",
      "tur": "Dizi",
      "kategori": "Fantastik",
      "yil": 2011,
      "bolumSayisi": 73,
      "bolumSuresiDk": 57,
      "puan": 9.2,
      "yasSiniri": "18+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Yedi Krallık'ın Demir Taht'ı için soylu hanedanların entrikaları ve kuzeyden gelen kadim tehdit.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "house-of-the-dragon-2022",
      "baslik": "House of the Dragon",
      "tur": "Dizi",
      "kategori": "Fantastik",
      "yil": 2022,
      "bolumSayisi": 18,
      "bolumSuresiDk": 62,
      "puan": 8.4,
      "yasSiniri": "18+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Targaryen Hanedanı'nın kendi içinde ikiye bölünerek Ejderhaların Dansı iç savaşına sürüklenmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "shadow-and-bone-2021",
      "baslik": "Shadow and Bone (Gölge ve Kemik)",
      "tur": "Dizi",
      "kategori": "Fantastik",
      "yil": 2021,
      "bolumSayisi": 16,
      "bolumSuresiDk": 52,
      "puan": 7.6,
      "yasSiniri": "16+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Karanlık Gölge Diyarı'nı yok edebilecek nadir bir ışık gücüne sahip olduğunu keşfeden Alina Starkov.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "supernatural-2005",
      "baslik": "Supernatural",
      "tur": "Dizi",
      "kategori": "Fantastik",
      "yil": 2005,
      "bolumSayisi": 327,
      "bolumSuresiDk": 44,
      "puan": 8.4,
      "yasSiniri": "16+",
      "poster": "./images/cat-fantastik.svg",
      "ozet": "Sam ve Dean Winchester kardeşlerin Amerika boyunca doğaüstü yaratıkları avlama yolculuğu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "pretty-little-liars-2010",
      "baslik": "Pretty Little Liars",
      "tur": "Dizi",
      "kategori": "Gizem",
      "yil": 2010,
      "bolumSayisi": 160,
      "bolumSuresiDk": 44,
      "puan": 7.4,
      "yasSiniri": "16+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Liderlerinin kaybolmasından bir yıl sonra dört arkadaş tüm sırlarını bilen gizemli 'A'dan mesajlar alır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "knives-out-2019",
      "baslik": "Knives Out (Bıçaklar Çekildi)",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 2019,
      "bolumSayisi": 1,
      "bolumSuresiDk": 130,
      "puan": 7.9,
      "yasSiniri": "13+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Ünlü bir polisiye yazarının 85. yaş günü partisinde ölmesinin ardından dedektif Benoit Blanc'ın soruşturması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "glass-onion-2022",
      "baslik": "Glass Onion: Bıçaklar Çekildi Gizemi",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 2022,
      "bolumSayisi": 1,
      "bolumSuresiDk": 139,
      "puan": 7.1,
      "yasSiniri": "13+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Dedektif Benoit Blanc, bir teknoloji milyarderinin Yunan adasındaki cinayet gizemi partisine katılır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "shutter-island-2010",
      "baslik": "Shutter Island (Zindan Adası)",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 2010,
      "bolumSayisi": 1,
      "bolumSuresiDk": 138,
      "puan": 8.2,
      "yasSiniri": "16+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Akıl hastanesinden kaybolan bir hastayı araştırmak üzere adaya giden iki dedektifin sarsıcı gerçeği.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "se7en-1995",
      "baslik": "Se7en (Yedi)",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 1995,
      "bolumSayisi": 1,
      "bolumSuresiDk": 127,
      "puan": 8.6,
      "yasSiniri": "18+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Yedi ölümcül günahı işleyen kurbanları hedef alan seri katilin peşindeki iki dedektifin karanlık kovalamacası.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-prestige-2006",
      "baslik": "The Prestige (Prestij)",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 2006,
      "bolumSayisi": 1,
      "bolumSuresiDk": 130,
      "puan": 8.5,
      "yasSiniri": "13+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "19. yüzyıl Londra'sında birbirinin sırlarını çözmek için her şeyi göze alan iki rakip sihirbaz.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "memento-2000",
      "baslik": "Memento (Akıl Defteri)",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 2000,
      "bolumSayisi": 1,
      "bolumSuresiDk": 113,
      "puan": 8.4,
      "yasSiniri": "16+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Kısa süreli hafıza kaybı yaşayan bir adamın, fotoğraflar ve dövmelerle eşinin katilini araması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "prisoners-2013",
      "baslik": "Prisoners (Tutsak)",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 2013,
      "bolumSayisi": 1,
      "bolumSuresiDk": 153,
      "puan": 8.1,
      "yasSiniri": "16+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Kızı ve arkadaşı kaybolan bir babanın polisi beklemeden kendi adaletini aramaya başlaması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "enola-holmes-2020",
      "baslik": "Enola Holmes",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 2020,
      "bolumSayisi": 1,
      "bolumSuresiDk": 123,
      "puan": 6.6,
      "yasSiniri": "13+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Sherlock Holmes'un genç kız kardeşi Enola, kaybolan annesini bulmak için Londra'da kendi soruşturmasını yürütür.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "murder-on-orient-express-2017",
      "baslik": "Doğu Ekspresinde Cinayet",
      "tur": "Film",
      "kategori": "Gizem",
      "yil": 2017,
      "bolumSayisi": 1,
      "bolumSuresiDk": 114,
      "puan": 6.5,
      "yasSiniri": "13+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Karda mahsur kalan lüks trende işlenen cinayeti çözmeye çalışan ünlü dedektif Hercule Poirot.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "sherlock-2010",
      "baslik": "Sherlock",
      "tur": "Dizi",
      "kategori": "Gizem",
      "yil": 2010,
      "bolumSayisi": 13,
      "bolumSuresiDk": 88,
      "puan": 9.1,
      "yasSiniri": "13+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Modern Londra'da keskin gözlem yeteneğiyle en karmaşık cinayetleri çözen Sherlock Holmes ve Dr. Watson.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "wednesday-2022",
      "baslik": "Wednesday",
      "tur": "Dizi",
      "kategori": "Gizem",
      "yil": 2022,
      "bolumSayisi": 8,
      "bolumSuresiDk": 50,
      "puan": 8.1,
      "yasSiniri": "13+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Nevermore Akademisi'ne başlayan Wednesday Addams'ın psişik güçlerini keşfederken kasabadaki gizemi çözmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "true-detective-2014",
      "baslik": "True Detective",
      "tur": "Dizi",
      "kategori": "Gizem",
      "yil": 2014,
      "bolumSayisi": 30,
      "bolumSuresiDk": 58,
      "puan": 8.9,
      "yasSiniri": "18+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Louisiana'da 17 yıla yayılan ritüel cinayetleri soruşturan iki dedektifin karanlık iç dünyaları.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "mindhunter-2017",
      "baslik": "Mindhunter",
      "tur": "Dizi",
      "kategori": "Gizem",
      "yil": 2017,
      "bolumSayisi": 19,
      "bolumSuresiDk": 54,
      "puan": 8.6,
      "yasSiniri": "18+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "1970'lerde FBI ajanlarının seri katillerle görüşerek suç psikolojisi profili çıkarma birimini kurması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "only-murders-in-building-2021",
      "baslik": "Only Murders in the Building",
      "tur": "Dizi",
      "kategori": "Gizem",
      "yil": 2021,
      "bolumSayisi": 40,
      "bolumSuresiDk": 34,
      "puan": 8.1,
      "yasSiniri": "16+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Aynı apartmanda yaşayan üç gerçek suç tutkununun binalarındaki gizemli cinayeti podcast yaparak çözmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "lupin-2021",
      "baslik": "Lupin",
      "tur": "Dizi",
      "kategori": "Gizem",
      "yil": 2021,
      "bolumSayisi": 17,
      "bolumSuresiDk": 47,
      "puan": 7.5,
      "yasSiniri": "13+",
      "poster": "./images/cat-gizem.svg",
      "ozet": "Arsène Lupin hikâyelerinden ilham alan Assane Diop'un babasına kurulan komployu ortaya çıkarma planı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "orphan-2009",
      "baslik": "Orphan (Evdeki Düşman)",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2009,
      "bolumSayisi": 1,
      "bolumSuresiDk": 123,
      "puan": 7.0,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Evlat edindikleri dokuz yaşındaki Esther'in göründüğü gibi masum olmadığını fark eden ailenin kabusu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "gone-girl-2014",
      "baslik": "Gone Girl (Kayıp Kız)",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2014,
      "bolumSayisi": 1,
      "bolumSuresiDk": 149,
      "puan": 8.1,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Evlilik yıldönümlerinde eşinin aniden ortadan kaybolmasıyla baş şüpheli haline gelen bir adamın hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "a-quiet-place-2018",
      "baslik": "A Quiet Place (Sessiz Bir Yer)",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2018,
      "bolumSayisi": 1,
      "bolumSuresiDk": 90,
      "puan": 7.5,
      "yasSiniri": "13+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Sese duyarlı yaratıkların istila ettiği dünyada tamamen sessiz yaşayarak hayatta kalmaya çalışan bir aile.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "get-out-2017",
      "baslik": "Get Out (Kapan)",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2017,
      "bolumSayisi": 1,
      "bolumSuresiDk": 104,
      "puan": 7.8,
      "yasSiniri": "16+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Kız arkadaşının ailesiyle tanışmak üzere hafta sonu malikâneye giden Chris'in fark ettiği ürpertici sır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "parasite-2019",
      "baslik": "Parasite (Parazit)",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2019,
      "bolumSayisi": 1,
      "bolumSuresiDk": 132,
      "puan": 8.5,
      "yasSiniri": "16+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Yoksul Kim ailesinin zengin Park ailesinin evine tek tek sızmasıyla kontrolden çıkan sınıf çatışması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "black-swan-2010",
      "baslik": "Black Swan (Siyah Kuğu)",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2010,
      "bolumSayisi": 1,
      "bolumSuresiDk": 108,
      "puan": 8.0,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Kuğu Gölü balesinde başrolü alan genç balerinin mükemmellik takıntısıyla gerçeklikten kopuşu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "split-2016",
      "baslik": "Split (Parçalanmış)",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2016,
      "bolumSayisi": 1,
      "bolumSuresiDk": 117,
      "puan": 7.3,
      "yasSiniri": "16+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "23 farklı kişiliğe sahip bir adam tarafından kaçırılan üç genç kızın 24. kişilik ortaya çıkmadan kaçış çabası.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "bird-box-2018",
      "baslik": "Bird Box",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2018,
      "bolumSayisi": 1,
      "bolumSuresiDk": 124,
      "puan": 6.6,
      "yasSiniri": "16+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "İnsanları intihara sürükleyen görünmez varlıklardan korunmak için gözleri bağlı nehir yolculuğuna çıkan bir anne.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-platform-2019",
      "baslik": "The Platform",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2019,
      "bolumSayisi": 1,
      "bolumSuresiDk": 94,
      "puan": 7.0,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Dikey bir hapishanede yukarıdan aşağıya inen yemek platformu üzerinden insan doğasının karanlık yüzü.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "siccin-dabbe-classics",
      "baslik": "Baskın: Karabasan",
      "tur": "Film",
      "kategori": "Gerilim",
      "yil": 2015,
      "bolumSayisi": 1,
      "bolumSuresiDk": 97,
      "puan": 6.0,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Gece devriyesinde terk edilmiş bir binaya giren beş polisin kendilerini karanlık bir ayinin ortasında bulması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "you-2018",
      "baslik": "YOU",
      "tur": "Dizi",
      "kategori": "Gerilim",
      "yil": 2018,
      "bolumSayisi": 40,
      "bolumSuresiDk": 48,
      "puan": 7.7,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Takıntılı bir kitapçı yöneticisinin hayatına giren insanların yaşamını kontrol etmek için kurduğu karanlık planlar.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "squid-game-2021",
      "baslik": "Squid Game",
      "tur": "Dizi",
      "kategori": "Gerilim",
      "yil": 2021,
      "bolumSayisi": 16,
      "bolumSuresiDk": 55,
      "puan": 8.0,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Borç batağındaki yüzlerce kişinin büyük para ödülü için ölümcül çocuk oyunlarına katılması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "alice-in-borderland-2020",
      "baslik": "Alice in Borderland",
      "tur": "Dizi",
      "kategori": "Gerilim",
      "yil": 2020,
      "bolumSayisi": 16,
      "bolumSuresiDk": 52,
      "puan": 7.8,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Boşalmış paralel bir Tokyo'da hayatta kalmak için ölümcül kart oyunlarını kazanmak zorunda olan gençler.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-haunting-of-hill-house-2018",
      "baslik": "The Haunting of Hill House",
      "tur": "Dizi",
      "kategori": "Gerilim",
      "yil": 2018,
      "bolumSayisi": 10,
      "bolumSuresiDk": 57,
      "puan": 8.6,
      "yasSiniri": "16+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "Çocukluklarını perili Tepedeki Ev'de geçiren beş kardeşin yıllar sonra geçmiş travmalarıyla yüzleşmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "from-2022",
      "baslik": "FROM",
      "tur": "Dizi",
      "kategori": "Gerilim",
      "yil": 2022,
      "bolumSayisi": 30,
      "bolumSuresiDk": 50,
      "puan": 7.8,
      "yasSiniri": "18+",
      "poster": "./images/cat-gerilim.svg",
      "ozet": "İçine giren herkesi hapseden ve geceleri ormandan gelen yaratıkların saldırdığı gizemli kasaba.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "oppenheimer-2023",
      "baslik": "Oppenheimer",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 2023,
      "bolumSayisi": 1,
      "bolumSuresiDk": 180,
      "puan": 8.3,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Atom bombasının geliştirilme sürecine liderlik eden fizikçi J. Robert Oppenheimer'ın bilimsel ve vicdani çatışması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-shawshank-redemption-1994",
      "baslik": "Esaretin Bedeli",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 1994,
      "bolumSayisi": 1,
      "bolumSuresiDk": 142,
      "puan": 9.3,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Haksız yere müebbet hapse mahkûm edilen Andy Dufresne'in Shawshank Hapishanesi'ndeki umut dolu yılları.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-godfather-1972",
      "baslik": "Baba (The Godfather)",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 1972,
      "bolumSayisi": 1,
      "bolumSuresiDk": 175,
      "puan": 9.2,
      "yasSiniri": "18+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Corleone mafya ailesinin liderliğini devralmak zorunda kalan Michael Corleone'nin dönüşümü.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "fight-club-1999",
      "baslik": "Dövüş Kulübü",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 1999,
      "bolumSayisi": 1,
      "bolumSuresiDk": 139,
      "puan": 8.8,
      "yasSiniri": "18+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Uykusuzluk çeken bir ofis çalışanı ile Tyler Durden'ın kurduğu yeraltı dövüş kulübünün kontrolden çıkışı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "forrest-gump-1994",
      "baslik": "Forrest Gump",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 1994,
      "bolumSayisi": 1,
      "bolumSuresiDk": 142,
      "puan": 8.8,
      "yasSiniri": "13+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Saf ve iyi kalpli Forrest Gump'ın farkında olmadan Amerikan tarihinin en önemli olaylarına tanıklık etmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "whiplash-2014",
      "baslik": "Whiplash",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 2014,
      "bolumSayisi": 1,
      "bolumSuresiDk": 106,
      "puan": 8.5,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Genç bir caz davulcusu ile onu sınırlarının ötesine zorlayan acımasız müzik hocasının psikolojik savaşı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "joker-2019",
      "baslik": "Joker",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 2019,
      "bolumSayisi": 1,
      "bolumSuresiDk": 122,
      "puan": 8.4,
      "yasSiniri": "18+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Toplum tarafından dışlanan komedyen Arthur Fleck'in Gotham'da kaosun sembolüne dönüşmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-green-mile-1999",
      "baslik": "Yeşil Yol",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 1999,
      "bolumSayisi": 1,
      "bolumSuresiDk": 189,
      "puan": 8.6,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "İdam mahkûmları koğuşunda görevli gardiyanların doğaüstü şifa gücüne sahip John Coffey ile tanışması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "ayla-2017",
      "baslik": "Ayla",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 2017,
      "bolumSayisi": 1,
      "bolumSuresiDk": 125,
      "puan": 8.2,
      "yasSiniri": "7+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Kore Savaşı sırasında ailesini kaybetmiş küçük bir kızı koruyan Süleyman Astsubay'ın gerçek hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "kis-uykusu-2014",
      "baslik": "Kış Uykusu",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 2014,
      "bolumSayisi": 1,
      "bolumSuresiDk": 196,
      "puan": 8.0,
      "yasSiniri": "13+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Kapadokya'da küçük bir otel işleten eski oyuncu Aydın'ın eşi ve kız kardeşiyle derinleşen hesaplaşmaları.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "yedinci-kogustaki-mucize-2019",
      "baslik": "7. Koğuştaki Mucize",
      "tur": "Film",
      "kategori": "Dram",
      "yil": 2019,
      "bolumSayisi": 1,
      "bolumSuresiDk": 132,
      "puan": 8.2,
      "yasSiniri": "13+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Zihinsel engelli bir baba ile küçük kızının haksız bir suçlama sonrası yeniden kavuşma mücadelesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "baby-reindeer-2024",
      "baslik": "Baby Reindeer",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2024,
      "bolumSayisi": 7,
      "bolumSuresiDk": 35,
      "puan": 7.8,
      "yasSiniri": "18+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Genç bir komedyenin bir kadına gösterdiği küçük bir nezaket sonrasında kontrolden çıkan takıntı hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-queens-gambit-2020",
      "baslik": "The Queen's Gambit",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2020,
      "bolumSayisi": 7,
      "bolumSuresiDk": 56,
      "puan": 8.5,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Yetimhanede satranç dehasını keşfeden Beth Harmon'ın dünya şampiyonluğuna uzanan zorlu yükselişi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "breaking-bad-2008",
      "baslik": "Breaking Bad",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2008,
      "bolumSayisi": 62,
      "bolumSuresiDk": 49,
      "puan": 9.5,
      "yasSiniri": "18+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Kanser teşhisi konulan kimya öğretmeni Walter White'ın ailesine para bırakmak için yeraltı dünyasına girişi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "better-call-saul-2015",
      "baslik": "Better Call Saul",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2015,
      "bolumSayisi": 63,
      "bolumSuresiDk": 47,
      "puan": 9.0,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Küçük davalarla geçinen avukat Jimmy McGill'in kurnaz ceza avukatı Saul Goodman'a dönüşüm hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "peaky-blinders-2013",
      "baslik": "Peaky Blinders",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2013,
      "bolumSayisi": 36,
      "bolumSuresiDk": 58,
      "puan": 8.8,
      "yasSiniri": "18+",
      "poster": "./images/cat-dram.svg",
      "ozet": "1919 Birmingham'ında Tommy Shelby liderliğindeki suç ailesinin yükselişi ve siyasi hesaplaşmaları.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "chernobyl-2019",
      "baslik": "Chernobyl",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2019,
      "bolumSayisi": 5,
      "bolumSuresiDk": 65,
      "puan": 9.3,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "1986 Çernobil nükleer felaketinin ardından gerçeği ortaya çıkarmak ve faciayı durdurmak için verilen mücadele.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-crown-2016",
      "baslik": "The Crown",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2016,
      "bolumSayisi": 60,
      "bolumSuresiDk": 58,
      "puan": 8.6,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Kraliçe II. Elizabeth'in tahta çıkışından itibaren İngiliz kraliyet ailesinin siyasi ve kişisel sınavları.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "sahsiyet-2018",
      "baslik": "Şahsiyet",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2018,
      "bolumSayisi": 22,
      "bolumSuresiDk": 60,
      "puan": 8.9,
      "yasSiniri": "18+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Alzheimer teşhisi konulan emekli adliye memuru Agâh Beyoğlu'nun geçmişteki suçluları cezalandırma kararı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "gibi-2021",
      "baslik": "Gibi",
      "tur": "Dizi",
      "kategori": "Dram",
      "yil": 2021,
      "bolumSayisi": 55,
      "bolumSuresiDk": 38,
      "puan": 9.0,
      "yasSiniri": "16+",
      "poster": "./images/cat-dram.svg",
      "ozet": "Yılmaz, İlkkan ve Ersoy'un gündelik hayatın en sıradan anlarını absürt krizlere dönüştüren maceraları.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "jumanji-2017",
      "baslik": "Jumanji: Vahşi Orman",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2017,
      "bolumSayisi": 1,
      "bolumSuresiDk": 119,
      "puan": 7.0,
      "yasSiniri": "13+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Eski bir video oyununun içine çekilen dört gencin avatarlarının yetenekleriyle oyundan çıkış mücadelesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-dark-knight-2008",
      "baslik": "Kara Şövalye (The Dark Knight)",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2008,
      "bolumSayisi": 1,
      "bolumSuresiDk": 152,
      "puan": 9.0,
      "yasSiniri": "13+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Batman, Gotham şehrini kaosa sürükleyen anarşist suç dehası Joker ile en zorlu sınavını verir.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "john-wick-2014",
      "baslik": "John Wick",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2014,
      "bolumSayisi": 1,
      "bolumSuresiDk": 101,
      "puan": 7.4,
      "yasSiniri": "18+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Emekli tetikçi John Wick, eşinden kalan son hatırayı yok eden Rus mafyasının peşine düşer.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "top-gun-maverick-2022",
      "baslik": "Top Gun: Maverick",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2022,
      "bolumSayisi": 1,
      "bolumSuresiDk": 130,
      "puan": 8.2,
      "yasSiniri": "13+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Otuz yılı aşkın hizmetin ardından Maverick, yeni nesil Top Gun pilotlarını imkânsız bir göreve hazırlar.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "mad-max-fury-road-2015",
      "baslik": "Mad Max: Fury Road",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2015,
      "bolumSayisi": 1,
      "bolumSuresiDk": 120,
      "puan": 8.1,
      "yasSiniri": "16+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Kıyamet sonrası çorak topraklarda zalim bir diktatörden kaçan Furiosa ve Max'in yüksek tempolu yol savaşı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "gladiator-2000",
      "baslik": "Gladyatör",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2000,
      "bolumSayisi": 1,
      "bolumSuresiDk": 155,
      "puan": 8.5,
      "yasSiniri": "16+",
      "poster": "./images/cat-macera.svg",
      "ozet": "İhanete uğrayıp köleleştirilen Romalı general Maximus'un Kolezyum arenasında imparatordan intikam alması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "pirates-caribbean-2003",
      "baslik": "Karayip Korsanları: Siyah İnci'nin Laneti",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2003,
      "bolumSayisi": 1,
      "bolumSuresiDk": 143,
      "puan": 8.1,
      "yasSiniri": "13+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Kaptan Jack Sparrow ve demirci Will Turner, lanetli korsanların kaçırdığı Elizabeth'i kurtarmaya çalışır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "spider-man-no-way-home-2021",
      "baslik": "Örümcek-Adam: Eve Dönüş Yok",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2021,
      "bolumSayisi": 1,
      "bolumSuresiDk": 148,
      "puan": 8.2,
      "yasSiniri": "13+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Kimliği açığa çıkan Peter Parker, Doctor Strange'den yardım isterken çoklu evren düşmanlarını dünyasına çeker.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "mission-impossible-fallout-2018",
      "baslik": "Mission: Impossible - Yansımalar",
      "tur": "Film",
      "kategori": "Macera",
      "yil": 2018,
      "bolumSayisi": 1,
      "bolumSuresiDk": 147,
      "puan": 7.7,
      "yasSiniri": "13+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Ethan Hunt ve ekibi, çalınan plütonyum çekirdekleriyle planlanan nükleer saldırıyı zamana karşı yarışarak önler.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "la-casa-de-papel-2017",
      "baslik": "La Casa de Papel",
      "tur": "Dizi",
      "kategori": "Macera",
      "yil": 2017,
      "bolumSayisi": 41,
      "bolumSuresiDk": 50,
      "puan": 8.2,
      "yasSiniri": "18+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Profesör liderliğindeki sekiz kişilik ekibin İspanya Kraliyet Darphanesi'ni hedef alan kusursuz soygun planı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "prison-break-2005",
      "baslik": "Prison Break",
      "tur": "Dizi",
      "kategori": "Macera",
      "yil": 2005,
      "bolumSayisi": 90,
      "bolumSuresiDk": 44,
      "puan": 8.3,
      "yasSiniri": "16+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Haksız yere idama mahkûm edilen ağabeyini kaçırmak için vücuduna hapishane planını dövme yaptıran Michael Scofield.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-mandalorian-2019",
      "baslik": "The Mandalorian",
      "tur": "Dizi",
      "kategori": "Macera",
      "yil": 2019,
      "bolumSayisi": 24,
      "bolumSuresiDk": 42,
      "puan": 8.7,
      "yasSiniri": "13+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Galaksinin dış bölgelerinde yalnız bir ödül avcısının gizemli küçük Grogu'yu koruma yolculuğu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "vikings-2013",
      "baslik": "Vikings",
      "tur": "Dizi",
      "kategori": "Macera",
      "yil": 2013,
      "bolumSayisi": 89,
      "bolumSuresiDk": 45,
      "puan": 8.5,
      "yasSiniri": "18+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Efsanevi İskandinav savaşçısı Ragnar Lothbrok'un batıya yelken açarak krallığa yükselişi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-last-of-us-2023",
      "baslik": "The Last of Us",
      "tur": "Dizi",
      "kategori": "Macera",
      "yil": 2023,
      "bolumSayisi": 16,
      "bolumSuresiDk": 58,
      "puan": 8.7,
      "yasSiniri": "18+",
      "poster": "./images/cat-macera.svg",
      "ozet": "Salgının yıktığı Amerika'da Joel'un insanlığın umudu olabilecek Ellie'yi ülke boyunca koruma görevi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "spider-verse-2018",
      "baslik": "Spider-Man: Örümcek-Evreninde",
      "tur": "Film",
      "kategori": "Animasyon",
      "yil": 2018,
      "bolumSayisi": 1,
      "bolumSuresiDk": 117,
      "puan": 8.4,
      "yasSiniri": "7+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Genç Miles Morales'in paralel evrenlerden gelen diğer Örümcek-İnsanlarla güçlerini birleştirmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "spider-verse-2-2023",
      "baslik": "Spider-Man: Örümcek-Evrenine Geçiş",
      "tur": "Film",
      "kategori": "Animasyon",
      "yil": 2023,
      "bolumSayisi": 1,
      "bolumSuresiDk": 140,
      "puan": 8.6,
      "yasSiniri": "7+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Miles Morales çoklu evrenlerdeki Örümcek Topluluğu ile karşı karşıya gelerek kendi kaderini yazmaya çalışır.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "spirited-away-2001",
      "baslik": "Ruhların Kaçışı (Spirited Away)",
      "tur": "Film",
      "kategori": "Animasyon",
      "yil": 2001,
      "bolumSayisi": 1,
      "bolumSuresiDk": 125,
      "puan": 8.6,
      "yasSiniri": "7+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Ruhlar dünyasına hapsolan küçük Chihiro'nun ailesini kurtarmak için gizemli hamamda çalışmaya başlaması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "your-name-2016",
      "baslik": "Senin Adın (Your Name)",
      "tur": "Film",
      "kategori": "Animasyon",
      "yil": 2016,
      "bolumSayisi": 1,
      "bolumSuresiDk": 106,
      "puan": 8.4,
      "yasSiniri": "7+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Tokyo'da yaşayan bir genç ile kırsaldaki bir lise kızının gizemli şekilde beden değiştirmeye başlaması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "coco-2017",
      "baslik": "Coco",
      "tur": "Film",
      "kategori": "Animasyon",
      "yil": 2017,
      "bolumSayisi": 1,
      "bolumSuresiDk": 105,
      "puan": 8.4,
      "yasSiniri": "7+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Müzisyen olma hayali kuran Miguel'in Ölüler Diyarı'na geçerek ailesinin geçmişindeki sırrı keşfetmesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "inside-out-2015",
      "baslik": "Ters Yüz (Inside Out)",
      "tur": "Film",
      "kategori": "Animasyon",
      "yil": 2015,
      "bolumSayisi": 1,
      "bolumSuresiDk": 95,
      "puan": 8.1,
      "yasSiniri": "7+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Yeni bir şehre taşınan Riley'nin zihnindeki Neşe, Üzüntü, Öfke, Korku ve Tiksinti duygularının macerası.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "wall-e-2008",
      "baslik": "VOL-İ (WALL·E)",
      "tur": "Film",
      "kategori": "Animasyon",
      "yil": 2008,
      "bolumSayisi": 1,
      "bolumSuresiDk": 98,
      "puan": 8.4,
      "yasSiniri": "7+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Terk edilmiş Dünya'yı temizleyen yalnız robot WALL·E'nin EVE ile tanışıp uzay macerasına atılması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "attack-on-titan-2013",
      "baslik": "Attack on Titan",
      "tur": "Dizi",
      "kategori": "Animasyon",
      "yil": 2013,
      "bolumSayisi": 89,
      "bolumSuresiDk": 24,
      "puan": 9.1,
      "yasSiniri": "16+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Devasa surların ardında yaşayan insanlığın Titanlara karşı verdiği amansız özgürlük ve hayatta kalma savaşı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "death-note-2006",
      "baslik": "Death Note",
      "tur": "Dizi",
      "kategori": "Animasyon",
      "yil": 2006,
      "bolumSayisi": 37,
      "bolumSuresiDk": 23,
      "puan": 8.9,
      "yasSiniri": "16+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Adı yazılan kişiyi öldüren doğaüstü bir defter bulan Light Yagami ile dedektif L arasındaki zekâ düellosu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "demon-slayer-2019",
      "baslik": "Demon Slayer: Kimetsu no Yaiba",
      "tur": "Dizi",
      "kategori": "Animasyon",
      "yil": 2019,
      "bolumSayisi": 63,
      "bolumSuresiDk": 24,
      "puan": 8.6,
      "yasSiniri": "16+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Ailesi iblisler tarafından katledilen Tanjiro'nun iblise dönüşen kız kardeşini iyileştirme yolculuğu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "jujutsu-kaisen-2020",
      "baslik": "Jujutsu Kaisen",
      "tur": "Dizi",
      "kategori": "Animasyon",
      "yil": 2020,
      "bolumSayisi": 47,
      "bolumSuresiDk": 24,
      "puan": 8.5,
      "yasSiniri": "16+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Lanetli bir tılsımı yutan Yuji Itadori'nin Jujutsu büyücüleri okuluna katılarak lanetlerle savaşması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "arcane-2021",
      "baslik": "Arcane",
      "tur": "Dizi",
      "kategori": "Animasyon",
      "yil": 2021,
      "bolumSayisi": 18,
      "bolumSuresiDk": 42,
      "puan": 9.0,
      "yasSiniri": "16+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Zengin Piltover ile yeraltı şehri Zaun arasındaki gerilimde iki kız kardeşin Vi ve Jinx'e dönüşümü.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "avatar-last-airbender-2005",
      "baslik": "Avatar: Son Hava Bükücü",
      "tur": "Dizi",
      "kategori": "Animasyon",
      "yil": 2005,
      "bolumSayisi": 61,
      "bolumSuresiDk": 24,
      "puan": 9.3,
      "yasSiniri": "7+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Dört elementi bükebilen genç Avatar Aang'in Ateş Ulusu'nun savaşını durdurma yolculuğu.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "blue-eye-samurai-2023",
      "baslik": "Blue Eye Samurai",
      "tur": "Dizi",
      "kategori": "Animasyon",
      "yil": 2023,
      "bolumSayisi": 8,
      "bolumSuresiDk": 48,
      "puan": 8.7,
      "yasSiniri": "18+",
      "poster": "./images/cat-animasyon.svg",
      "ozet": "Edo dönemi Japonya'sında intikam arayışıyla kılıç ustalığını konuşturan gizemli bir samurayın hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "la-la-land-2016",
      "baslik": "La La Land (Aşıklar Şehri)",
      "tur": "Film",
      "kategori": "Romantik",
      "yil": 2016,
      "bolumSayisi": 1,
      "bolumSuresiDk": 128,
      "puan": 8.0,
      "yasSiniri": "7+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Los Angeles'ta hayallerinin peşinden koşan bir caz piyanisti ile genç bir oyuncunun tutkulu aşkı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "pride-and-prejudice-2005",
      "baslik": "Aşk ve Gurur",
      "tur": "Film",
      "kategori": "Romantik",
      "yil": 2005,
      "bolumSayisi": 1,
      "bolumSuresiDk": 129,
      "puan": 7.8,
      "yasSiniri": "7+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Elizabeth Bennet ve gururlu Bay Darcy'nin önyargılarını aşarak birbirlerini keşfetme hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "before-sunrise-1995",
      "baslik": "Gün Doğmadan (Before Sunrise)",
      "tur": "Film",
      "kategori": "Romantik",
      "yil": 1995,
      "bolumSayisi": 1,
      "bolumSuresiDk": 101,
      "puan": 8.1,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Trende tanışan iki gencin Viyana sokaklarında sabaha kadar süren unutulmaz sohbeti ve aşkı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "the-notebook-2004",
      "baslik": "Not Defteri (The Notebook)",
      "tur": "Film",
      "kategori": "Romantik",
      "yil": 2004,
      "bolumSayisi": 1,
      "bolumSuresiDk": 123,
      "puan": 7.8,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "1940'larda farklı sosyal sınıflardan gelen Noah ve Allie'nin yıllara meydan okuyan tutkulu hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "eternal-sunshine-2004",
      "baslik": "Sil Baştan",
      "tur": "Film",
      "kategori": "Romantik",
      "yil": 2004,
      "bolumSayisi": 1,
      "bolumSuresiDk": 108,
      "puan": 8.3,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Ayrıldıkları ilişkinin acısını unutmak için hafızalarından birbirlerini sildiren bir çiftin hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "about-time-2013",
      "baslik": "Zamanda Aşk (About Time)",
      "tur": "Film",
      "kategori": "Romantik",
      "yil": 2013,
      "bolumSayisi": 1,
      "bolumSuresiDk": 123,
      "puan": 7.8,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Zamanda yolculuk yapabildiğini öğrenen Tim'in hayatını ve aşkını güzelleştirmeye çalışırken öğrendiği gerçek.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "10-things-i-hate-about-you-1999",
      "baslik": "Senden Nefret Etmemin 10 Sebebi",
      "tur": "Film",
      "kategori": "Romantik",
      "yil": 1999,
      "bolumSayisi": 1,
      "bolumSuresiDk": 97,
      "puan": 7.3,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Lisede katı kuralları olan Kat'in kalbini kazanmak için tutulan Patrick'in eğlenceli romantik planı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "issiz-adam-2008",
      "baslik": "Issız Adam",
      "tur": "Film",
      "kategori": "Romantik",
      "yil": 2008,
      "bolumSayisi": 1,
      "bolumSuresiDk": 113,
      "puan": 6.8,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Modern şehir hayatında bağlanmaktan korkan Alper ile naif Ada'nın İstanbul'daki duygusal hikâyesi.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "emily-in-paris-2020",
      "baslik": "Emily in Paris",
      "tur": "Dizi",
      "kategori": "Romantik",
      "yil": 2020,
      "bolumSayisi": 40,
      "bolumSuresiDk": 32,
      "puan": 6.9,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Chicago'dan Paris'e taşınan pazarlama uzmanı Emily'nin iş hayatı, moda ve yeni ilişkilerle dolu renkli macerası.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "bridgerton-2020",
      "baslik": "Bridgerton",
      "tur": "Dizi",
      "kategori": "Romantik",
      "yil": 2020,
      "bolumSayisi": 24,
      "bolumSuresiDk": 60,
      "puan": 7.4,
      "yasSiniri": "16+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "19. yüzyıl Londra sosyetesinde Bridgerton kardeşlerin aşk arayışı ve Lady Whistledown'ın dedikodu bültenleri.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "friends-1994",
      "baslik": "Friends",
      "tur": "Dizi",
      "kategori": "Romantik",
      "yil": 1994,
      "bolumSayisi": 236,
      "bolumSuresiDk": 22,
      "puan": 8.9,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "New York'ta yaşayan altı yakın arkadaşın aşk, kariyer ve dostluk dolu unutulmaz on yılı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "how-i-met-your-mother-2005",
      "baslik": "How I Met Your Mother",
      "tur": "Dizi",
      "kategori": "Romantik",
      "yil": 2005,
      "bolumSayisi": 208,
      "bolumSuresiDk": 22,
      "puan": 8.3,
      "yasSiniri": "13+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Ted Mosby'nin çocuklarına anneleriyle nasıl tanıştığını anlatırken New York'taki dostluklarını paylaşması.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "normal-people-2020",
      "baslik": "Normal People",
      "tur": "Dizi",
      "kategori": "Romantik",
      "yil": 2020,
      "bolumSayisi": 12,
      "bolumSuresiDk": 30,
      "puan": 8.4,
      "yasSiniri": "18+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "İrlanda'da liseden üniversiteye uzanan süreçte Connell ve Marianne'in derin ve karmaşık bağı.",
      "ekleyen": "Sistem Arşivi"
    },
    {
      "id": "one-day-2024",
      "baslik": "One Day",
      "tur": "Dizi",
      "kategori": "Romantik",
      "yil": 2024,
      "bolumSayisi": 14,
      "bolumSuresiDk": 30,
      "puan": 8.1,
      "yasSiniri": "16+",
      "poster": "./images/cat-romantik.svg",
      "ozet": "Mezuniyet gecesi tanışan Emma ve Dexter'ın yirmi yıl boyunca her 15 Temmuz'da kesişen hayatları.",
      "ekleyen": "Sistem Arşivi"
    }
  ]
};

let baseJsonItems = [];
let sharedCommunityItems = loadArrayFromStorage(STORAGE_KEYS.sharedPool);
let watchlist = loadArrayFromStorage(STORAGE_KEYS.watchlist);

function sanitizeText(value) {
  return String(value).replace(/[<>]/g, "").trim();
}

function loadArrayFromStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("LocalStorage okuma hatasi:", error);
    return [];
  }
}

/* Ortak Havuz: Kullanicilarin ekledigi tum yapimlar + sistem arsivi birlesik doner */
function getAllArchiveItems() {
  const map = new Map();
  sharedCommunityItems.forEach((item) => map.set(item.id, item));
  baseJsonItems.forEach((item) => {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  });
  return Array.from(map.values());
}

function formatDuration(totalMinutes) {
  const safeMinutes = Math.max(0, Number(totalMinutes) || 0);
  const hours = Math.floor(safeMinutes / 60);
  const mins = safeMinutes % 60;
  if (hours === 0) return `${mins} dk`;
  return `${hours} sa ${mins} dk`;
}

function getItemTotalMinutes(item) {
  return (Number(item.bolumSayisi) || 1) * (Number(item.bolumSuresiDk) || 0);
}

/* Tema */
function loadTheme() {
  if (localStorage.getItem(STORAGE_KEYS.theme) === "alt") {
    document.body.classList.add("cinema-alt-theme");
  }
}

function toggleTheme() {
  document.body.classList.toggle("cinema-alt-theme");
  const isAlt = document.body.classList.contains("cinema-alt-theme");
  localStorage.setItem(STORAGE_KEYS.theme, isAlt ? "alt" : "classic");
}

/* Kayit ve Rozetler */
function saveWatchlist() {
  localStorage.setItem(STORAGE_KEYS.watchlist, JSON.stringify(watchlist));
  updateHeaderBadges();
}

function saveSharedCommunityPool() {
  localStorage.setItem(STORAGE_KEYS.sharedPool, JSON.stringify(sharedCommunityItems));
  updateHeaderBadges();
}

function updateHeaderBadges() {
  const archiveBadge = document.getElementById("nav-archive-badge");
  const watchBadge = document.getElementById("nav-watchlist-badge");
  if (archiveBadge) {
    archiveBadge.textContent = `Ortak Arşiv: ${getAllArchiveItems().length}`;
  }
  if (watchBadge) {
    watchBadge.textContent = `Listem: ${watchlist.length}`;
  }
}

function addItemToWatchlist(item) {
  if (watchlist.some((w) => w.id === item.id)) {
    return false;
  }
  watchlist.push({
    ...item,
    watched: false,
    reaction: "none",
    seriesRating: null
  });
  saveWatchlist();
  return true;
}

/* Kullanici yeni yapim eklediginde Ortak Oneri Havuzuna kaydeder */
function addItemToSharedArchive(newEntry) {
  const exists = getAllArchiveItems().some(
    (x) => x.baslik.toLowerCase() === newEntry.baslik.toLowerCase() && Number(x.yil) === Number(newEntry.yil)
  );
  if (!exists) {
    sharedCommunityItems.unshift(newEntry);
    saveSharedCommunityPool();
  }
}

/* JSON Yukleme (file:// ve http:// tam uyumlu) */
async function fetchCatalogJson() {
  try {
    const response = await fetch("./filmler.json");
    if (!response.ok) {
      throw new Error(`HTTP Hata Kodu: ${response.status}`);
    }
    const data = await response.json();
    if (!data || !Array.isArray(data.yapimlar)) {
      throw new Error("Beklenmeyen JSON veri yapisi");
    }
    baseJsonItems = data.yapimlar;
  } catch (error) {
    baseJsonItems = Array.isArray(FALLBACK_CATALOG_DATA.yapimlar) ? FALLBACK_CATALOG_DATA.yapimlar : [];
  }
  updateHeaderBadges();
}

/* Poster Karti */
function createPosterCardElement(item, onAddedCallback) {
  const totalMins = getItemTotalMinutes(item);
  const inList = watchlist.some((w) => w.id === item.id);
  const posterPath = item.poster || CATEGORY_POSTERS[item.kategori] || "./images/hero-backdrop.svg";
  const isCommunity = item.ekleyen === "Kullanıcı Katkısı";

  const card = document.createElement("article");
  card.className = "poster-card";
  card.innerHTML = `
    <div class="poster-thumb-wrap">
      <img src="${sanitizeText(posterPath)}" alt="${sanitizeText(item.baslik)} afişi" />
      <div class="poster-top-tags">
        <span class="n-badge">${sanitizeText(item.tur)}</span>
        <span class="rating-pill">★ ${sanitizeText(item.puan)}</span>
      </div>
    </div>
    <div class="poster-body">
      <div class="poster-meta-line">
        <span>${sanitizeText(item.kategori)}</span>
        <span>• ${item.yil}</span>
        <span class="age-box">${sanitizeText(item.yasSiniri || "13+")}</span>
        ${isCommunity ? `<span class="community-pill">Kullanıcı Ekledi</span>` : ""}
      </div>
      <h3>${sanitizeText(item.baslik)}</h3>
      <p class="poster-desc">${sanitizeText(item.ozet)}</p>
      <div class="poster-footer">
        <span class="duration-chip">⏱ ${formatDuration(totalMins)}</span>
        <button type="button" class="btn ${inList ? "btn-ghost" : "btn-netflix"} btn-sm" data-add-id="${item.id}">
          ${inList ? "✓ Listede" : "+ Listeye Ekle"}
        </button>
      </div>
    </div>
  `;

  const btn = card.querySelector("[data-add-id]");
  btn.addEventListener("click", () => {
    const added = addItemToWatchlist(item);
    if (typeof onAddedCallback === "function") {
      onAddedCallback(item, added);
    }
  });

  return card;
}

/* Ana Sayfa */
function initHomePage() {
  const summaryEl = document.getElementById("home-summary-text");
  const archiveStatEl = document.getElementById("home-stat-archive");
  const communityStatEl = document.getElementById("home-stat-community");
  const durEl = document.getElementById("home-stat-duration");
  const progEl = document.getElementById("home-stat-progress");
  const fillEl = document.getElementById("home-progress-fill");
  const grid = document.getElementById("featured-grid");

  function refreshHomeStats() {
    const allArchive = getAllArchiveItems();
    const totalCount = watchlist.length;
    const watchedCount = watchlist.filter((w) => w.watched).length;
    const remainingMins = watchlist
      .filter((w) => !w.watched)
      .reduce((sum, w) => sum + getItemTotalMinutes(w), 0);
    const rate = totalCount === 0 ? 0 : Math.round((watchedCount / totalCount) * 100);

    if (summaryEl) {
      summaryEl.textContent = `Ortak arşivde ${allArchive.length} yapım hazır (${sharedCommunityItems.length} kullanıcı eklemesi dahil) • Listende ${totalCount} yapım var.`;
    }
    if (archiveStatEl) archiveStatEl.textContent = `${allArchive.length} Yapım`;
    if (communityStatEl) {
      communityStatEl.textContent = `${baseJsonItems.length} sistem + ${sharedCommunityItems.length} kullanıcı katkısı`;
    }
    if (durEl) durEl.textContent = formatDuration(remainingMins);
    if (progEl) progEl.textContent = `%${rate}`;
    if (fillEl) fillEl.style.width = `${rate}%`;
  }

  function renderFeatured() {
    const allArchive = getAllArchiveItems();
    if (!grid || allArchive.length === 0) return;
    grid.innerHTML = "";
    const topFour = allArchive.slice(0, 4);
    for (let i = 0; i < topFour.length; i++) {
      const card = createPosterCardElement(topFour[i], () => {
        refreshHomeStats();
        renderFeatured();
      });
      grid.appendChild(card);
    }
  }

  refreshHomeStats();
  renderFeatured();
}

/* Katalog, Akilli Oneri & Ortak Arsive Ekleme Sayfasi */
function initCatalogPage() {
  const recommendForm = document.getElementById("recommend-form");
  const randomBtn = document.getElementById("random-pick-btn");
  const exportBtn = document.getElementById("export-archive-btn");
  const recArea = document.getElementById("recommend-result-area");

  const archiveAddForm = document.getElementById("archive-add-form");
  const searchInput = document.getElementById("search-input");
  const typeFilter = document.getElementById("type-filter");
  const categoryFilter = document.getElementById("category-filter");
  const sourceFilter = document.getElementById("source-filter");
  const yearFilter = document.getElementById("year-filter");
  const feedbackEl = document.getElementById("catalog-feedback");
  const countSubtitle = document.getElementById("archive-count-subtitle");

  function matchYearRange(year, rangeCode) {
    const y = Number(year);
    if (rangeCode === "2020plus") return y >= 2020;
    if (rangeCode === "2010to2019") return y >= 2010 && y <= 2019;
    if (rangeCode === "2000to2009") return y >= 2000 && y <= 2009;
    if (rangeCode === "classic") return y < 2000;
    return true;
  }

  /* 1. Akilli Oneri Motoru (Tum ortak havuzu tarar) */
  function renderRecommendations(matches, titleText) {
    if (!recArea) return;
    recArea.innerHTML = "";

    if (matches.length === 0) {
      recArea.innerHTML = `
        <div class="recommend-banner feedback-error">
          Seçtiğin tür, yapım yılı ve süre aralığına tam uyan yapım bulunamadı. Süre sınırını genişletebilir veya aşağıdan ortak arşive yeni yapım ekleyebilirsin!
        </div>
      `;
      return;
    }

    const banner = document.createElement("div");
    banner.className = "recommend-banner";
    banner.textContent = `${titleText} (${matches.length} uygun yapım bulundu)`;
    recArea.appendChild(banner);

    const recGrid = document.createElement("div");
    recGrid.className = "poster-grid";

    matches.slice(0, 8).forEach((item) => {
      const card = createPosterCardElement(item, (addedItem, wasAdded) => {
        if (feedbackEl) {
          feedbackEl.textContent = wasAdded
            ? `✓ Önerilen "${addedItem.baslik}" izleme listene eklendi.`
            : `"${addedItem.baslik}" zaten listende mevcut.`;
          feedbackEl.className = wasAdded ? "toast-banner feedback-success" : "toast-banner feedback-error";
        }
        renderRecommendations(matches, titleText);
        renderArchiveGrid();
      });
      recGrid.appendChild(card);
    });

    recArea.appendChild(recGrid);
  }

  if (recommendForm) {
    recommendForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const recType = document.getElementById("rec-type").value;
      const recCat = document.getElementById("rec-category").value;
      const recYear = document.getElementById("rec-year").value;
      const recMaxDur = document.getElementById("rec-max-duration").value;

      const matches = getAllArchiveItems()
        .filter((item) => {
          const totalMins = getItemTotalMinutes(item);
          const okType = recType === "all" || item.tur === recType;
          const okCat = recCat === "all" || item.kategori === recCat;
          const okYear = matchYearRange(item.yil, recYear);
          const okDur = recMaxDur === "all" || totalMins <= Number(recMaxDur);
          return okType && okCat && okYear && okDur;
        })
        .sort((a, b) => {
          const scoreA = a.ekleyen === "Kullanıcı Katkısı" ? 9.5 : (Number(a.puan) || 7.5);
          const scoreB = b.ekleyen === "Kullanıcı Katkısı" ? 9.5 : (Number(b.puan) || 7.5);
          return scoreB - scoreA;
        });

      renderRecommendations(matches, "✨ Ortak Arşivden Seçimlerine Göre Önerilen Yapımlar");
    });
  }

  if (randomBtn) {
    randomBtn.addEventListener("click", () => {
      const pool = getAllArchiveItems();
      if (pool.length === 0) return;
      const randomItem = pool[Math.floor(Math.random() * pool.length)];
      renderRecommendations([randomItem], "🎲 Günün Sürpriz Önerisi");
    });
  }

  /* 2. Ortak Arsive Yeni Yapim Ekleme Formu */
  if (archiveAddForm) {
    archiveAddForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const titleInput = document.getElementById("add-title");
      const typeSelect = document.getElementById("add-type");
      const catSelect = document.getElementById("add-category");
      const yearInput = document.getElementById("add-year");
      const epInput = document.getElementById("add-episodes");
      const minInput = document.getElementById("add-minutes");
      const formFeedback = document.getElementById("archive-form-feedback");

      const title = sanitizeText(titleInput.value);
      const year = Number(yearInput.value);
      const episodes = Number(epInput.value);
      const minutes = Number(minInput.value);

      if (title.length < 2) {
        formFeedback.textContent = "Yapım adı en az 2 karakter olmalıdır.";
        formFeedback.className = "feedback-msg feedback-error";
        return;
      }

      if (!Number.isInteger(year) || year < 1950 || year > 2030) {
        formFeedback.textContent = "Yapım yılı 1950 ile 2030 arasında olmalıdır.";
        formFeedback.className = "feedback-msg feedback-error";
        return;
      }

      if (!Number.isInteger(episodes) || episodes < 1 || episodes > 1000) {
        formFeedback.textContent = "Bölüm sayısı 1 ile 1000 arasında tam sayı olmalıdır.";
        formFeedback.className = "feedback-msg feedback-error";
        return;
      }

      if (!Number.isInteger(minutes) || minutes < 5 || minutes > 400) {
        formFeedback.textContent = "Bölüm süresi 5 ile 400 dakika arasında olmalıdır.";
        formFeedback.className = "feedback-msg feedback-error";
        return;
      }

      const category = catSelect.value;
      const newEntry = {
        id: `community-${Date.now()}`,
        baslik: title,
        tur: typeSelect.value,
        kategori: category,
        yil: year,
        bolumSayisi: episodes,
        bolumSuresiDk: minutes,
        puan: "Topluluk",
        yasSiniri: "13+",
        poster: CATEGORY_POSTERS[category] || "./images/hero-backdrop.svg",
        ozet: `${year} yapımı, kullanıcılar tarafından ortak öneri havuzuna eklenen ${typeSelect.value.toLowerCase()}.`,
        ekleyen: "Kullanıcı Katkısı"
      };

      addItemToSharedArchive(newEntry);
      addItemToWatchlist(newEntry);

      archiveAddForm.reset();
      yearInput.value = "2024";
      epInput.value = "1";
      formFeedback.textContent = `✓ "${title}" (${year}) ortak öneri havuzuna ve listene kaydedildi! Artık öneri arayan herkese önerilecek.`;
      formFeedback.className = "feedback-msg feedback-success";
      renderArchiveGrid();
    });
  }

  /* Guncel Ortak Arsivi JSON olarak indirme */
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const exportData = JSON.stringify({ yapimlar: getAllArchiveItems() }, null, 2);
      const blob = new Blob([exportData], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "filmler.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  /* 3. Tum Ortak Arsivi Listeleme & Filtreleme */
  function renderArchiveGrid() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const allItems = getAllArchiveItems();
    const query = sanitizeText(searchInput ? searchInput.value : "").toLowerCase();
    const selectedType = typeFilter ? typeFilter.value : "all";
    const selectedCat = categoryFilter ? categoryFilter.value : "all";
    const selectedSource = sourceFilter ? sourceFilter.value : "all";
    const selectedYear = yearFilter ? yearFilter.value : "all";

    const filtered = allItems.filter((item) => {
      const matchQuery =
        item.baslik.toLowerCase().includes(query) ||
        item.ozet.toLowerCase().includes(query) ||
        item.kategori.toLowerCase().includes(query);
      const matchType = selectedType === "all" || item.tur === selectedType;
      const matchCat = selectedCat === "all" || item.kategori === selectedCat;
      const matchSource =
        selectedSource === "all" ||
        (selectedSource === "community" && item.ekleyen === "Kullanıcı Katkısı") ||
        (selectedSource === "system" && item.ekleyen !== "Kullanıcı Katkısı");
      const matchYr = matchYearRange(item.yil, selectedYear);
      return matchQuery && matchType && matchCat && matchSource && matchYr;
    });

    if (countSubtitle) {
      countSubtitle.textContent = `Ortak arşivdeki toplam ${allItems.length} yapımdan ${filtered.length} tanesi gösteriliyor.`;
    }

    grid.innerHTML = "";
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="glass-panel"><p>Arama kriterlerine uygun yapım bulunamadı. Yukarıdaki formdan ortak arşive ekleyebilirsin.</p></div>`;
      return;
    }

    filtered.forEach((item) => {
      const card = createPosterCardElement(item, (addedItem, wasAdded) => {
        if (feedbackEl) {
          if (wasAdded) {
            feedbackEl.textContent = `✓ "${addedItem.baslik}" izleme listene eklendi.`;
            feedbackEl.className = "toast-banner feedback-success";
          } else {
            feedbackEl.textContent = `"${addedItem.baslik}" zaten izleme listende bulunuyor.`;
            feedbackEl.className = "toast-banner feedback-error";
          }
        }
        renderArchiveGrid();
      });
      grid.appendChild(card);
    });
  }

  [searchInput, typeFilter, categoryFilter, sourceFilter, yearFilter].forEach((el) => {
    if (el) el.addEventListener("input", renderArchiveGrid);
  });

  renderArchiveGrid();
}

/* Izleme Listem, Begeni & Dizi Puanlama Sayfasi */
function initWatchlistPage() {
  const customForm = document.getElementById("custom-media-form");
  const dailyInput = document.getElementById("daily-minutes-input");
  const statusFilter = document.getElementById("watchlist-status-filter");
  const clearWatchedBtn = document.getElementById("clear-watched-btn");

  if (customForm) {
    customForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const titleInput = document.getElementById("media-title");
      const typeSelect = document.getElementById("media-type");
      const catSelect = document.getElementById("media-category");
      const yearInput = document.getElementById("media-year");
      const epInput = document.getElementById("media-episodes");
      const minInput = document.getElementById("media-minutes");
      const feedback = document.getElementById("custom-form-feedback");

      const title = sanitizeText(titleInput.value);
      const year = Number(yearInput.value);
      const episodes = Number(epInput.value);
      const minutes = Number(minInput.value);

      if (title.length < 2) {
        feedback.textContent = "Yapım adı en az 2 karakter olmalıdır.";
        feedback.className = "feedback-msg feedback-error";
        return;
      }

      if (!Number.isInteger(year) || year < 1950 || year > 2030) {
        feedback.textContent = "Yapım yılı 1950 ile 2030 arasında olmalıdır.";
        feedback.className = "feedback-msg feedback-error";
        return;
      }

      if (!Number.isInteger(episodes) || episodes < 1 || episodes > 1000) {
        feedback.textContent = "Bölüm sayısı 1 ile 1000 arasında tam sayı olmalıdır.";
        feedback.className = "feedback-msg feedback-error";
        return;
      }

      if (!Number.isInteger(minutes) || minutes < 5 || minutes > 400) {
        feedback.textContent = "Bölüm süresi 5 ile 400 dakika arasında olmalıdır.";
        feedback.className = "feedback-msg feedback-error";
        return;
      }

      const category = catSelect.value;
      const customEntry = {
        id: `community-${Date.now()}`,
        baslik: title,
        tur: typeSelect.value,
        kategori: category,
        yil: year,
        bolumSayisi: episodes,
        bolumSuresiDk: minutes,
        puan: "Topluluk",
        yasSiniri: "13+",
        poster: CATEGORY_POSTERS[category] || "./images/hero-backdrop.svg",
        ozet: `${year} yapımı kullanıcı katkısı.`,
        ekleyen: "Kullanıcı Katkısı"
      };

      addItemToSharedArchive(customEntry);
      addItemToWatchlist(customEntry);
      customForm.reset();
      yearInput.value = "2023";
      epInput.value = "1";
      feedback.textContent = `✓ "${title}" (${formatDuration(getItemTotalMinutes(customEntry))}) hem ortak öneri havuzuna hem listene eklendi.`;
      feedback.className = "feedback-msg feedback-success";
      refreshWatchlistView();
    });
  }

  if (dailyInput) dailyInput.addEventListener("input", updateWatchlistMetrics);
  if (statusFilter) statusFilter.addEventListener("change", renderWatchlistTable);

  if (clearWatchedBtn) {
    clearWatchedBtn.addEventListener("click", () => {
      watchlist = watchlist.filter((item) => !item.watched);
      saveWatchlist();
      refreshWatchlistView();
    });
  }

  refreshWatchlistView();
}

function updateWatchlistMetrics() {
  const totalCountEl = document.getElementById("stat-total-count");
  const likedSummaryEl = document.getElementById("stat-liked-summary");
  const remainingTimeEl = document.getElementById("stat-remaining-time");
  const remainingMinsEl = document.getElementById("stat-remaining-minutes");
  const completionRateEl = document.getElementById("stat-completion-rate");
  const progressFillEl = document.getElementById("watchlist-progress-fill");
  const dailyInput = document.getElementById("daily-minutes-input");
  const dailyResultEl = document.getElementById("daily-plan-result");
  const filmBar = document.getElementById("film-share-bar");
  const seriesBar = document.getElementById("series-share-bar");

  const totalCount = watchlist.length;
  const watchedCount = watchlist.filter((item) => item.watched).length;
  const likedCount = watchlist.filter((item) => item.reaction === "liked").length;
  const dislikedCount = watchlist.filter((item) => item.reaction === "disliked").length;

  const unwatchedItems = watchlist.filter((item) => !item.watched);
  const remainingMinutes = unwatchedItems.reduce((sum, item) => sum + getItemTotalMinutes(item), 0);
  const rate = totalCount === 0 ? 0 : Math.round((watchedCount / totalCount) * 100);

  if (totalCountEl) totalCountEl.textContent = String(totalCount);
  if (likedSummaryEl) likedSummaryEl.textContent = `👍 ${likedCount} Beğenildi • 👎 ${dislikedCount} Beğenilmedi`;
  if (remainingTimeEl) remainingTimeEl.textContent = formatDuration(remainingMinutes);
  if (remainingMinsEl) remainingMinsEl.textContent = `Toplam ${remainingMinutes} dakika`;
  if (completionRateEl) completionRateEl.textContent = `%${rate}`;
  if (progressFillEl) progressFillEl.style.width = `${rate}%`;

  const filmMinutes = watchlist
    .filter((i) => i.tur === "Film")
    .reduce((sum, i) => sum + getItemTotalMinutes(i), 0);
  const seriesMinutes = watchlist
    .filter((i) => i.tur === "Dizi")
    .reduce((sum, i) => sum + getItemTotalMinutes(i), 0);
  const allMinutes = filmMinutes + seriesMinutes;

  if (filmBar && seriesBar) {
    if (allMinutes === 0) {
      filmBar.style.width = "50%";
      seriesBar.style.width = "50%";
      filmBar.textContent = "Film %0";
      seriesBar.textContent = "Dizi %0";
    } else {
      const filmPct = Math.round((filmMinutes / allMinutes) * 100);
      const seriesPct = 100 - filmPct;
      filmBar.style.width = `${Math.max(15, filmPct)}%`;
      seriesBar.style.width = `${Math.max(15, seriesPct)}%`;
      filmBar.textContent = `Film %${filmPct}`;
      seriesBar.textContent = `Dizi %${seriesPct}`;
    }
  }

  if (dailyResultEl) {
    const dailyMins = Number(dailyInput ? dailyInput.value : 90);
    if (!dailyMins || dailyMins < 15) {
      dailyResultEl.textContent = "Lütfen günlük en az 15 dakika girin.";
    } else if (remainingMinutes === 0) {
      dailyResultEl.textContent = "İzlenecek içerik kalmadı! Arşivden yeni yapımlar ekleyebilirsin.";
    } else {
      const daysNeeded = Math.ceil(remainingMinutes / dailyMins);
      dailyResultEl.textContent = `Günde ${dailyMins} dk izleyerek kalan ${formatDuration(remainingMinutes)} içeriği yaklaşık ${daysNeeded} günde bitirebilirsin.`;
    }
  }
}

function renderWatchlistTable() {
  const tbody = document.getElementById("watchlist-table-body");
  const statusFilter = document.getElementById("watchlist-status-filter");
  if (!tbody) return;

  const filterVal = statusFilter ? statusFilter.value : "all";
  const visible = watchlist.filter((item) => {
    if (filterVal === "watched") return item.watched;
    if (filterVal === "unwatched") return !item.watched;
    if (filterVal === "liked") return item.reaction === "liked";
    if (filterVal === "disliked") return item.reaction === "disliked";
    if (filterVal === "series") return item.tur === "Dizi";
    return true;
  });

  tbody.innerHTML = "";
  if (visible.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">Gösterilecek yapım bulunamadı. Arşivden ekleyebilir veya yukarıdaki formu kullanabilirsin.</td></tr>`;
    return;
  }

  visible.forEach((item) => {
    const totalMins = getItemTotalMinutes(item);
    const isSeries = item.tur === "Dizi";

    let ratingCellHtml = `<span class="film-no-rate">Film (Beğeni aktif)</span>`;
    if (isSeries) {
      let optionsHtml = `<option value="">Puan Seç</option>`;
      for (let score = 10; score >= 1; score--) {
        const selected = Number(item.seriesRating) === score ? "selected" : "";
        optionsHtml += `<option value="${score}" ${selected}>★ ${score} / 10</option>`;
      }
      ratingCellHtml = `
        <select class="series-rate-select" aria-label="${sanitizeText(item.baslik)} dizi puanı" data-rate-id="${item.id}">
          ${optionsHtml}
        </select>
      `;
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <strong>${sanitizeText(item.baslik)}</strong>
        <div class="muted-text" style="font-size:0.8rem;">${item.yil} • ${item.bolumSayisi} bölüm × ${item.bolumSuresiDk} dk</div>
      </td>
      <td>${sanitizeText(item.tur)} • ${sanitizeText(item.kategori)}</td>
      <td><strong>${formatDuration(totalMins)}</strong></td>
      <td>
        <button type="button" class="btn btn-ghost btn-sm" data-toggle-id="${item.id}">
          <span class="${item.watched ? "badge-watched" : "badge-pending"}">
            ${item.watched ? "✓ İzlendi" : "● İzlenecek"}
          </span>
        </button>
      </td>
      <td>
        <div class="action-cluster">
          <button type="button" class="btn-like ${item.reaction === "liked" ? "active-like" : ""}" data-react-id="${item.id}" data-react-val="liked">
            👍 Beğendim
          </button>
          <button type="button" class="btn-like ${item.reaction === "disliked" ? "active-dislike" : ""}" data-react-id="${item.id}" data-react-val="disliked">
            👎 Beğenmedim
          </button>
        </div>
      </td>
      <td>${ratingCellHtml}</td>
      <td>
        <button type="button" class="btn-danger-sm" data-delete-id="${item.id}">Sil</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll("[data-toggle-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-toggle-id");
      const found = watchlist.find((w) => w.id === id);
      if (found) {
        found.watched = !found.watched;
        saveWatchlist();
        refreshWatchlistView();
      }
    });
  });

  tbody.querySelectorAll("[data-react-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-react-id");
      const val = btn.getAttribute("data-react-val");
      const found = watchlist.find((w) => w.id === id);
      if (found) {
        found.reaction = found.reaction === val ? "none" : val;
        if (found.reaction !== "none") {
          found.watched = true;
        }
        saveWatchlist();
        refreshWatchlistView();
      }
    });
  });

  tbody.querySelectorAll("[data-rate-id]").forEach((selectEl) => {
    selectEl.addEventListener("change", () => {
      const id = selectEl.getAttribute("data-rate-id");
      const found = watchlist.find((w) => w.id === id);
      if (found) {
        found.seriesRating = selectEl.value ? Number(selectEl.value) : null;
        if (found.seriesRating !== null) {
          found.watched = true;
        }
        saveWatchlist();
        refreshWatchlistView();
      }
    });
  });

  tbody.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-delete-id");
      watchlist = watchlist.filter((w) => w.id !== id);
      saveWatchlist();
      refreshWatchlistView();
    });
  });
}

function refreshWatchlistView() {
  updateWatchlistMetrics();
  renderWatchlistTable();
}

/* Baslatma */
document.addEventListener("DOMContentLoaded", async () => {
  loadTheme();
  updateHeaderBadges();

  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = `© ${new Date().getFullYear()}`;

  await fetchCatalogJson();

  const page = document.body.getAttribute("data-page");
  if (page === "home") initHomePage();
  else if (page === "catalog") initCatalogPage();
  else if (page === "watchlist") initWatchlistPage();
});
