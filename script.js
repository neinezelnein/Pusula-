// --- SUPABASE VERİTABANI AYARLARI ---
// 3. adımdaki anahtarları buraya yapıştırınca tüm öneriler canlı veritabanına gider.
const SUPABASE_URL = "https://wcogwlsjqdjcnrjelwdq.supabase.co";
const SUPABASE_KEY = "sb_publishable_itA38SNzDRopZ5pY_IyxXg_1BgNc_kM";
const TURNSTILE_SITE_KEY = "0x4AAAAAAGga2bYqeuLNX0kx";
let isHuman = sessionStorage.getItem("pusula_human") === "1";

function renderTurnstile(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (isHuman) {
    el.innerHTML = ""; // Zaten doğrulandıysa kutuyu hiç gösterme
    return;
  }
  if (!window.turnstile) return;
  el.innerHTML = "";
  window.turnstile.render(el, {
    sitekey: TURNSTILE_SITE_KEY,
    theme: state.theme === "dark" ? "dark" : "light",
    callback: () => {
      isHuman = true;
      sessionStorage.setItem("pusula_human", "1");
    }
  });
}

const db = (SUPABASE_URL.startsWith("http") && SUPABASE_KEY.startsWith("sb_") && window.supabase)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

const PROVINCES = [
  ["01","Adana","Çukurova Üniversitesi"],["02","Adıyaman","Adıyaman Üniversitesi"],["03","Afyonkarahisar","Afyon Kocatepe Üniversitesi"],
  ["04","Ağrı","Ağrı İbrahim Çeçen Üniversitesi"],["05","Amasya","Amasya Üniversitesi"],["06","Ankara","ODTÜ / Hacettepe / Ankara Üni."],
  ["07","Antalya","Akdeniz Üniversitesi"],["08","Artvin","Artvin Çoruh Üniversitesi"],["09","Aydın","Aydın Adnan Menderes Üniversitesi"],
  ["10","Balıkesir","Balıkesir Üniversitesi"],["11","Bilecik","Bilecik Şeyh Edebali Üniversitesi"],["12","Bingöl","Bingöl Üniversitesi"],
  ["13","Bitlis","Bitlis Eren Üniversitesi"],["14","Bolu","Bolu Abant İzzet Baysal Üniversitesi"],["15","Burdur","Mehmet Akif Ersoy Üniversitesi"],
  ["16","Bursa","Bursa Uludağ Üniversitesi"],["17","Çanakkale","Çanakkale Onsekiz Mart Üniversitesi"],["18","Çankırı","Çankırı Karatekin Üniversitesi"],
  ["19","Çorum","Hitit Üniversitesi"],["20","Denizli","Pamukkale Üniversitesi"],["21","Diyarbakır","Dicle Üniversitesi"],
  ["22","Edirne","Trakya Üniversitesi"],["23","Elazığ","Fırat Üniversitesi"],["24","Erzincan","Erzincan Binali Yıldırım Üniversitesi"],
  ["25","Erzurum","Atatürk Üniversitesi"],["26","Eskişehir","Anadolu / Osmangazi Üni."],["27","Gaziantep","Gaziantep Üniversitesi"],
  ["28","Giresun","Giresun Üniversitesi"],["29","Gümüşhane","Gümüşhane Üniversitesi"],["30","Hakkari","Hakkari Üniversitesi"],
  ["31","Hatay","Hatay Mustafa Kemal Üniversitesi"],["32","Isparta","Süleyman Demirel Üniversitesi"],["33","Mersin","Mersin Üniversitesi"],
  ["34","İstanbul","İTÜ / Boğaziçi / İstanbul Üni."],["35","İzmir","Ege / Dokuz Eylül Üni."],["36","Kars","Kafkas Üniversitesi"],
  ["37","Kastamonu","Kastamonu Üniversitesi"],["38","Kayseri","Erciyes Üniversitesi"],["39","Kırklareli","Kırklareli Üniversitesi"],
  ["40","Kırşehir","Kırşehir Ahi Evran Üniversitesi"],["41","Kocaeli","Kocaeli Üniversitesi"],["42","Konya","Selçuk Üniversitesi"],
  ["43","Kütahya","Kütahya Dumlupınar Üniversitesi"],["44","Malatya","İnönü Üniversitesi"],["45","Manisa","Manisa Celal Bayar Üniversitesi"],
  ["46","Kahramanmaraş","KSÜ"],["47","Mardin","Mardin Artuklu Üniversitesi"],["48","Muğla","Muğla Sıtkı Koçman Üniversitesi"],
  ["49","Muş","Muş Alparslan Üniversitesi"],["50","Nevşehir","Nevşehir Hacı Bektaş Veli Üni."],["51","Niğde","Niğde Ömer Halisdemir Üni."],
  ["52","Ordu","Ordu Üniversitesi"],["53","Rize","Recep Tayyip Erdoğan Üni."],["54","Sakarya","Sakarya Üniversitesi"],
  ["55","Samsun","Ondokuz Mayıs Üniversitesi"],["56","Siirt","Siirt Üniversitesi"],["57","Sinop","Sinop Üniversitesi"],
  ["58","Sivas","Sivas Cumhuriyet Üniversitesi"],["59","Tekirdağ","Tekirdağ Namık Kemal Üni."],["60","Tokat","Tokat Gaziosmanpaşa Üni."],
  ["61","Trabzon","Karadeniz Teknik Üniversitesi"],["62","Tunceli","Munzur Üniversitesi"],["63","Şanlıurfa","Harran Üniversitesi"],
  ["64","Uşak","Uşak Üniversitesi"],["65","Van","Van Yüzüncü Yıl Üniversitesi"],["66","Yozgat","Yozgat Bozok Üniversitesi"],
  ["67","Zonguldak","Zonguldak Bülent Ecevit Üni."],["68","Aksaray","Aksaray Üniversitesi"],["69","Bayburt","Bayburt Üniversitesi"],
  ["70","Karaman","Karamanoğlu Mehmetbey Üni."],["71","Kırıkkale","Kırıkkale Üniversitesi"],["72","Batman","Batman Üniversitesi"],
  ["73","Şırnak","Şırnak Üniversitesi"],["74","Bartın","Bartın Üniversitesi"],["75","Ardahan","Ardahan Üniversitesi"],
  ["76","Iğdır","Iğdır Üniversitesi"],["77","Yalova","Yalova Üniversitesi"],["78","Karabük","Karabük Üniversitesi"],
  ["79","Kilis","Kilis 7 Aralık Üniversitesi"],["80","Osmaniye","Osmaniye Korkut Ata Üni."],["81","Düzce","Düzce Üniversitesi"]
];

const CAT_LABELS = {
  ulasim: "🚌 Ulaşım & Dolmuş",
  yemek: "🍲 Ucuz Yemek",
  kafe: "☕ Ders & Kafe",
  sosyal: "🌙 Sosyal & İpuçları"
};

const CUSTOM_DATA = {
  Burdur: [
    { id: "b1", cat: "ulasim", title: "İstiklal Yerleşkesi Dolmuşları (1A / 1B)", budget: "Burdur Kart Öğrenci", desc: "Köprübaşı ve Gazi Caddesi'nden İstiklal Yerleşkesi'ne 15-20 dk sürer. Sabah 08:00-09:00 arası çok sık kalkar.", votes: 14 },
    { id: "b2", cat: "ulasim", title: "KYK Yurtlar Bölgesi - Kampüs Ringi", budget: "Burdur Kart Öğrenci", desc: "Asımın Nesli ve Safahat KYK yurtlarından fakültelere doğrudan ulaşım sağlar.", votes: 9 },
    { id: "b3", cat: "yemek", title: "MAKÜ Merkez Yemekhane", budget: "₺ En Ekonomik", desc: "4 çeşit sıcak yemek çıkar. Öğrenci bütçesi için şehirdeki en hesaplı günlük öğün.", votes: 21 },
    { id: "b4", cat: "yemek", title: "Şişçi Kadir / Toros Lokantası", budget: "₺ - ₺₺", desc: "Burdur'un meşhur Burdur Şiş'ini ve sulu ev yemeklerini uygun fiyata yiyebileceğin klasik merkez noktaları.", votes: 11 },
    { id: "b5", cat: "kafe", title: "MAKÜ Merkez Kütüphanesi", budget: "Ücretsiz", desc: "Vize ve final haftalarında gece geç saatlere kadar açık, ücretsiz Wi-Fi ve her masada priz bulunur.", votes: 18 },
    { id: "b6", cat: "sosyal", title: "Gazi Caddesi & Burdur Gölü Halk Plajı", budget: "Ücretsiz / ₺", desc: "Akşamları arkadaşlarla kafede oturmak için Gazi Caddesi, kafa dinlemek için göl sahili ideal.", votes: 12 }
  ],
  Antalya: [
    { id: "a1", cat: "ulasim", title: "T3 Tramvay (Varsak - Müze)", budget: "AntalyaKart Öğrenci", desc: "Akdeniz Üniversitesi içinden geçer. Kültür Mahallesi ve şehir merkezi bağlantısı için en hızlı seçenek.", votes: 16 },
    { id: "a2", cat: "ulasim", title: "KL08 & KC06 Belediye Otobüsleri", budget: "AntalyaKart Öğrenci", desc: "Konyaaltı sahili, Akdeniz Üniversitesi, Işıklar ve Lara hattında çalışan en kritik iki hat.", votes: 10 },
    { id: "a3", cat: "yemek", title: "Kültür Mahallesi Tabldot & Dönerciler", budget: "₺ Ekonomik", desc: "Öğrenci yoğunluğu en yüksek mahalle. Tavuk pilav, çorba ve Hatay usulü döner fiyatları merkeze göre daha uygun.", votes: 19 },
    { id: "a4", cat: "kafe", title: "Akdeniz Üniversitesi Merkez Kütüphanesi", budget: "Ücretsiz", desc: "Geniş çalışma salonları, sessiz katlar ve klimalı ortamıyla özellikle yaz aylarında kurtarıcı.", votes: 15 },
    { id: "a5", cat: "sosyal", title: "Konyaaltı Beach Park & Kaleiçi", budget: "Ücretsiz", desc: "Sınav sonrası akşam sahilde oturmak ve ücretsiz gün batımı izlemek için en iyi rota.", votes: 22 }
  ],
  İstanbul: [
    { id: "i1", cat: "ulasim", title: "M2 Yenikapı - Hacıosman Metrosu", budget: "İstanbulkart Abonman", desc: "İTÜ Ayazağa, Taksim, Şişli ve Yenikapı'yı birbirine bağlar. Aylık öğrenci abonmanı şart.", votes: 25 },
    { id: "i2", cat: "ulasim", title: "Metrobüs (34AS / 34BZ)", budget: "İstanbulkart Abonman", desc: "7/24 çalışır. Gece geç saatte Avrupa-Anadolu geçişi için tek kesintisiz ulaşım hattı.", votes: 17 },
    { id: "i3", cat: "yemek", title: "İBB Kent Lokantaları", budget: "₺ En Ekonomik", desc: "Avcılar, Çapa, Sultanbeyli ve birçok ilçede 4 çeşit sıcak yemeği en uygun fiyata sunar.", votes: 34 },
    { id: "i4", cat: "yemek", title: "Beşiktaş Çarşı & Kadıköy Yeldeğirmeni", budget: "₺ - ₺₺", desc: "Öğrenci dostu esnaf lokantaları, pilavcılar ve uygun fiyatlı kahvaltıcılar burada toplanır.", votes: 13 },
    { id: "i5", cat: "kafe", title: "Rami Kütüphanesi & Müze Gazhane", budget: "Ücretsiz", desc: "7/24 açık çalışma alanları, ücretsiz internet, priz ve öğrenciler için sessiz okuma salonları.", votes: 29 }
  ],
  Ankara: [
    { id: "an1", cat: "ulasim", title: "Ankaray (A1) & M1-M2-M3 Metro", budget: "Ankarakart Abonman", desc: "Kızılay merkezli olarak ODTÜ, Hacettepe (Beytepe ringi), AŞTİ ve Bahçelievler'e hızlı ulaşım.", votes: 18 },
    { id: "an2", cat: "yemek", title: "Kızılay Karanfil & Yüksel Çevresi", budget: "₺ Ekonomik", desc: "Aspava alternatifleri, öğrenci dostu dönerciler ve uygun fiyatlı tabldot lokantaları.", votes: 14 },
    { id: "an3", cat: "kafe", title: "Millet Kütüphanesi & Adnan Ötüken", budget: "Ücretsiz", desc: "Millet Kütüphanesi 7/24 açık ve ücretsiz çay/çorba ikramıyla vize dönemlerinin vazgeçilmezi.", votes: 31 },
    { id: "an4", cat: "sosyal", title: "Bahçelievler 7. Cadde & Tunalı", budget: "₺ - ₺₺", desc: "Kafeler, kitapçılar ve akşam buluşmaları için Ankara'nın en canlı öğrenci bölgeleri.", votes: 12 }
  ],
  İzmir: [
    { id: "iz1", cat: "ulasim", title: "İZBAN & İzmir Metrosu", budget: "İzmirim Kart Öğrenci", desc: "Bornova (Ege Üni.), Buca aktarması, Konak ve Karşıyaka arasında 90 dakika aktarma avantajıyla ulaşım.", votes: 20 },
    { id: "iz2", cat: "yemek", title: "Bornova Küçükpark & Buca Şirinyer", budget: "₺ Ekonomik", desc: "Kumru, boyoz, söğüş ve öğrenci menüsü yapan lokantaların en yoğun olduğu iki bölge.", votes: 16 },
    { id: "iz3", cat: "kafe", title: "Alsancak & Bornova Çalışma Kafeleri", budget: "₺₺", desc: "Priz ve Wi-Fi desteği güçlü, uzun süre oturmaya uygun öğrenci kafeleri.", votes: 9 },
    { id: "iz4", cat: "sosyal", title: "Kordon Çimleri & Bostanlı Gün Batımı", budget: "Ücretsiz", desc: "İzmir öğrenciliğinin klasiği: termosa çayını alıp çimlerde arkadaşlarla vakit geçirmek.", votes: 27 }
  ],
  Eskişehir: [
    { id: "e1", cat: "ulasim", title: "EsTram (Tramvay Hatları)", budget: "EsKart Öğrenci", desc: "Anadolu Üniversitesi, Osmangazi Üniversitesi, Otogar ve Bağlar'ı tek ağda birleştirir.", votes: 23 },
    { id: "e2", cat: "yemek", title: "Bağlar & Espark Çevresi Lokantalar", budget: "₺ Ekonomik", desc: "Çibörekçiler, gece açık çorbacılar ve öğrenci bütçesine uygun tabldot restoranlar.", votes: 15 },
    { id: "e3", cat: "kafe", title: "Anadolu Üniversitesi Kütüphanesi", budget: "Ücretsiz", desc: "Türkiye'nin en düzenli kampüs kütüphanelerinden biri; geniş masa ve priz imkanı.", votes: 19 },
    { id: "e4", cat: "sosyal", title: "Adalar & Porsuk Çayı Kenarı", budget: "Ücretsiz / ₺", desc: "Şehrin tam kalbinde kafeler, yürüyüş yolları ve canlı öğrenci atmosferi.", votes: 24 }
  ]
};

let state = {
  city: localStorage.getItem("pusula_city") || "Burdur",
  cat: "all",
  search: "",
  savedOnly: false,
  savedIds: JSON.parse(localStorage.getItem("pusula_saved") || "[]"),
  votedIds: JSON.parse(localStorage.getItem("pusula_voted") || "[]"),
  userItems: JSON.parse(localStorage.getItem("pusula_user_items") || "{}"),
  remoteItems: [],
  theme: localStorage.getItem("pusula_theme") || "light"
};

// Sadece ADMIN ONAYLI (onayli = true) mekanları çek ve oya göre sırala
async function loadRemoteItems() {
  if (!db) return;
  const { data, error } = await db
    .from("mekanlar")
    .select("*")
    .eq("onayli", true)
    .order("votes", { ascending: false })
    .order("created_at", { ascending: false });

  if (!error && data) {
    state.remoteItems = data.map(row => ({
      id: "db-" + row.id,
      dbId: row.id,
      city: row.city,
      cat: row.cat,
      title: row.title,
      budget: row.budget,
      desc: row.description,
      votes: row.votes || 0
    }));
    render();
  }
}

function getCityItems(cityName) {
  const prov = PROVINCES.find(p => p[1] === cityName) || ["00", cityName, "Üniversite"];
  const base = (CUSTOM_DATA[cityName] || [
    { id: `${prov[0]}-1`, cat: "ulasim", title: `${cityName} Kampüs Dolmuş / Otobüs Hattı`, budget: "Öğrenci Kartı", desc: `Şehir merkezi ve KYK yurtlarından ${prov[2]} kampüsüne düzenli ulaşım.`, votes: 5 },
    { id: `${prov[0]}-2`, cat: "yemek", title: `${prov[2]} Yemekhane & Çevresi`, budget: "₺ Ekonomik", desc: `Kampüs içi yemekhane ve öğrenci yoğunluklu esnaf lokantaları.`, votes: 8 },
    { id: `${prov[0]}-3`, cat: "kafe", title: `${cityName} Merkez Kütüphane & Kafeler`, budget: "Ücretsiz / ₺", desc: `Sınav dönemlerinde sessiz çalışma, priz ve hızlı Wi-Fi için tercih edilen alanlar.`, votes: 6 },
    { id: `${prov[0]}-4`, cat: "sosyal", title: `${cityName} Öğrenci Buluşma Noktaları`, budget: "Ücretsiz / ₺", desc: `Şehir merkezinde öğrencilerin akşamları en çok vakit geçirdiği caddeler ve parklar.`, votes: 4 }
  ]).map(item => ({
    ...item,
    votes: (item.votes || 0) + (state.votedIds.includes(item.id) ? 1 : 0)
  }));

  const remote = state.remoteItems.filter(i => i.city === cityName);
  const localExtras = db ? [] : (state.userItems[cityName] || []);
  return [...remote, ...localExtras, ...base].sort((a, b) => (b.votes || 0) - (a.votes || 0));
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("theme-toggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("pusula_theme", state.theme);
}

function render() {
  const prov = PROVINCES.find(p => p[1] === state.city) || ["15", "Burdur", "Mehmet Akif Ersoy Üniversitesi"];
  document.getElementById("current-city-label").textContent = `${prov[0]} ${prov[1]}`;
  document.getElementById("hero-uni-badge").textContent = prov[2];
  document.getElementById("saved-count").textContent = state.savedIds.length;

  document.querySelectorAll(".pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.city === state.city);
  });

  let items = getCityItems(state.city);

  if (state.savedOnly) items = items.filter(i => state.savedIds.includes(i.id));
  if (state.cat !== "all") items = items.filter(i => i.cat === state.cat);
  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    items = items.filter(i =>
      i.title.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)
    );
  }

  const dbStatus = db ? "• 🟢 Canlı Veritabanı" : "• 🟡 Yerel Mod";
  document.getElementById("result-info").textContent = `${items.length} sonuç ${dbStatus}`;

  const grid = document.getElementById("cards-grid");
  if (!items.length) {
    grid.innerHTML = `<p style="color: var(--text-muted);">Bu filtrede sonuç bulunamadı. Yeni bir mekan veya hat önerebilirsin.</p>`;
    return;
  }

  grid.innerHTML = items.map(item => {
    const isSaved = state.savedIds.includes(item.id);
    const isVoted = state.votedIds.includes(item.id);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title + " " + state.city)}`;
    const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(item.title + " " + state.city + " yorumlar")}`;

    return `
      <article class="card" data-id="${item.id}">
        <div class="card-top">
          <span class="badge">${CAT_LABELS[item.cat]}</span>
          <div class="card-actions">
            <button class="vote-btn ${isVoted ? "voted" : ""}" data-vote="${item.id}" title="Faydalı Buldum">
              👍 <span>${item.votes || 0}</span>
            </button>
            <button class="save-btn" data-save="${item.id}" title="Kaydet">${isSaved ? "🔖" : "📑"}</button>
          </div>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="card-meta">💰 ${item.budget}</div>
        <div class="card-links">
          <a href="${mapsUrl}" target="_blank" rel="noopener">📍 Google Puanları</a>
          <a href="${googleUrl}" target="_blank" rel="noopener">🔎 Google'da Ara</a>
        </div>
      </article>
    `;
  }).join("");
}

// Canlı Yorumları Baloncuk ve Avatarlı Çek
async function loadComments(mekanId) {
  const listEl = document.getElementById("comment-list");
  if (!listEl) return;

  if (!db) {
    listEl.innerHTML = `<p style="font-size:13px; color:var(--text-muted);">Yorumlar canlı veritabanı modunda çalışır.</p>`;
    return;
  }

  const { data, error } = await db
    .from("yorumlar")
    .select("*")
    .eq("mekan_id", mekanId)
    .eq("onayli", true)
    .order("created_at", { ascending: false });

  if (error || !data.length) {
    listEl.innerHTML = `<p style="font-size:13px; color:var(--text-muted);">Henüz yorum yok. İlk öğrenci tavsiyesini sen bırak!</p>`;
    return;
  }

  listEl.innerHTML = data.map(c => {
    const harf = (c.author || "?").trim().charAt(0).toUpperCase();
    const tarih = c.created_at
      ? new Date(c.created_at).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })
      : "";

    return `
      <div class="comment-row">
        <div class="comment-avatar">${harf}</div>
        <div class="comment-item">
          <div class="comment-header">
            <strong>${c.author}</strong>
            <span class="comment-date">${tarih}</span>
          </div>
          <p>${c.content}</p>
        </div>
      </div>
    `;
  }).join("");
}

function renderCityModal(filter = "") {
  const q = filter.toLowerCase();
  const list = PROVINCES.filter(p =>
    p[0].includes(q) || p[1].toLowerCase().includes(q) || p[2].toLowerCase().includes(q)
  );

  document.getElementById("city-grid").innerHTML = list.map(p => `
    <button class="city-item ${p[1] === state.city ? "active" : ""}" data-select-city="${p[1]}">
      <strong>${p[0]} ${p[1]}</strong>
      <small>${p[2]}</small>
    </button>
  `).join("");
}

function populateCitySelect() {
  const sel = document.getElementById("f-city");
  sel.innerHTML = PROVINCES.map(p => `<option value="${p[1]}">${p[0]} ${p[1]}</option>`).join("");
  sel.value = state.city;
}

const openModal = id => document.getElementById(id).classList.add("open");
const closeModal = id => document.getElementById(id).classList.remove("open");

document.getElementById("theme-toggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyTheme();
});

document.getElementById("open-city-modal").addEventListener("click", () => { renderCityModal(); openModal("city-modal"); });
document.getElementById("hero-city-btn").addEventListener("click", () => { renderCityModal(); openModal("city-modal"); });
document.getElementById("open-suggest-modal").addEventListener("click", () => {
  populateCitySelect();
  suggestToken = "";
  openModal("suggest-modal");
  renderTurnstile("suggest-turnstile", t => { suggestToken = t; });
});
document.getElementById("toggle-saved-view").addEventListener("click", () => { state.savedOnly = !state.savedOnly; render(); });

document.getElementById("brand-home").addEventListener("click", () => {
  state.savedOnly = false;
  state.cat = "all";
  state.search = "";
  document.getElementById("search-input").value = "";
  render();
});

document.getElementById("search-input").addEventListener("input", e => { state.search = e.target.value; render(); });
document.getElementById("city-search-input").addEventListener("input", e => { renderCityModal(e.target.value); });

document.getElementById("quick-cities").addEventListener("click", e => {
  if (!e.target.dataset.city) return;
  state.city = e.target.dataset.city;
  state.savedOnly = false;
  localStorage.setItem("pusula_city", state.city);
  render();
});

document.getElementById("category-tabs").addEventListener("click", e => {
  if (!e.target.dataset.cat) return;
  state.cat = e.target.dataset.cat;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  e.target.classList.add("active");
  render();
});

document.getElementById("city-grid").addEventListener("click", e => {
  const btn = e.target.closest("[data-select-city]");
  if (!btn) return;
  state.city = btn.dataset.selectCity;
  state.savedOnly = false;
  localStorage.setItem("pusula_city", state.city);
  closeModal("city-modal");
  render();
});

// Kart Tıklamaları (Oylama + Kaydetme + Detay & Yorumlar)
document.getElementById("cards-grid").addEventListener("click", async e => {
  if (e.target.tagName === "A") return;

  // 1. Oylama (Beğen / Geri Çek)
  const voteBtn = e.target.closest("[data-vote]");
  if (voteBtn) {
    const id = voteBtn.dataset.vote;
    const alreadyVoted = state.votedIds.includes(id);
    const delta = alreadyVoted ? -1 : 1;

    if (alreadyVoted) {
      state.votedIds = state.votedIds.filter(x => x !== id);
    } else {
      state.votedIds.push(id);
    }
    localStorage.setItem("pusula_voted", JSON.stringify(state.votedIds));

    if (db && id.startsWith("db-")) {
      const dbId = Number(id.replace("db-", ""));
      await db.rpc("oy_ver", { p_id: dbId, miktar: delta });
      await loadRemoteItems();
    } else {
      render();
    }
    return;
  }


  // 2. Kaydetme
  const saveBtn = e.target.closest("[data-save]");
  if (saveBtn) {
    const id = saveBtn.dataset.save;
    state.savedIds = state.savedIds.includes(id)
      ? state.savedIds.filter(x => x !== id)
      : [...state.savedIds, id];
    localStorage.setItem("pusula_saved", JSON.stringify(state.savedIds));
    render();
    return;
  }

  // 3. Detay Penceresi + Canlı Yorumlar
  const card = e.target.closest(".card");
  if (!card) return;
  const item = getCityItems(state.city).find(i => i.id === card.dataset.id);
  if (!item) return;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title + " " + state.city)}`;
  const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(item.title + " " + state.city + " yorumlar")}`;

  document.getElementById("detail-title").textContent = item.title;
  document.getElementById("detail-body").innerHTML = `
    <p><span class="badge">${CAT_LABELS[item.cat]}</span></p>
    <p style="margin: 14px 0;">${item.desc}</p>
    <p><strong>Bütçe / Ücret:</strong> ${item.budget}</p>
    <p style="margin-top: 6px;"><strong>Şehir:</strong> ${state.city} • <strong>👍 ${item.votes || 0} Faydalı</strong></p>
    <div class="card-links" style="margin-top: 16px;">
      <a href="${mapsUrl}" target="_blank" rel="noopener">📍 Google Haritalar & Puanlar</a>
      <a href="${googleUrl}" target="_blank" rel="noopener">🔎 Google'da Ara</a>
    </div>

    <div class="comments-section">
      <h4>💬 Öğrenci Yorumları</h4>
      <div class="comment-list" id="comment-list">Yükleniyor...</div>
      <form class="comment-form" id="comment-form">
        <input type="text" id="c-author" placeholder="Adın veya rumuzun (Örn: Ezel - MAKÜ)" required />
        <textarea id="c-content" rows="2" placeholder="Güncel fiyat, priz veya saat bilgisini paylaş..." required></textarea>
        <div id="comment-turnstile"></div>
        <button type="submit" class="btn btn-primary">Yorumu Gönder</button>
      </form>
    </div>
  `;

  openModal("detail-modal");
  loadComments(item.id);
  commentToken = "";
  renderTurnstile("comment-turnstile", t => { commentToken = t; });

document.getElementById("comment-form").addEventListener("submit", async ev => {
    ev.preventDefault();
   if (location.protocol.startsWith("http") && !isHuman) {
  alert("⚠️ Lütfen 'Ben robot değilim' doğrulamasını tamamla.");
  return;
}
    if (!db) return alert("Yorum göndermek için canlı veritabanı bağlı olmalıdır.");

    const author = document.getElementById("c-author").value.trim();
    const content = document.getElementById("c-content").value.trim();

    const { error } = await db
      .from("yorumlar")
      .insert([{ mekan_id: item.id, author, content, onayli: false }]);

    if (error) {
      alert("Yorum gönderilemedi: " + error.message);
      return;
    }
    alert("✅ Yorumun alındı! Admin onayından sonra yayınlanacaktır.");
    ev.target.reset();
    loadComments(item.id);
  });
});

// Yeni Mekan Önerme (Admin Onayına Düşer)
document.getElementById("suggest-form").addEventListener("submit", async e => {
  e.preventDefault();
  if (location.protocol.startsWith("http") && !isHuman) {
  alert("⚠️ Lütfen 'Ben robot değilim' doğrulamasını tamamla.");
  return;
}

  const city = document.getElementById("f-city").value;
  const payload = {
    city,
    cat: document.getElementById("f-cat").value,
    title: document.getElementById("f-title").value.trim(),
    budget: document.getElementById("f-budget").value.trim(),
    description: document.getElementById("f-desc").value.trim(),
    onayli: false
  };

  if (db) {
    const { error } = await db.from("mekanlar").insert([payload]);
    if (error) {
      alert("Veritabanına kaydedilirken hata oluştu: " + error.message);
      return;
    }
    alert("✅ Önerin alındı! Admin onayından sonra Pusula'da yayınlanacaktır.");
  } else {
    if (!state.userItems[city]) state.userItems[city] = [];
    state.userItems[city].unshift({
      id: "u-" + Date.now(),
      cat: payload.cat,
      title: payload.title,
      budget: payload.budget,
      desc: payload.description,
      votes: 0
    });
    localStorage.setItem("pusula_user_items", JSON.stringify(state.userItems));
  }

  e.target.reset();
  closeModal("suggest-modal");
  render();
});

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

applyTheme();
render();
loadRemoteItems();