# StudyHub — AI Agent Course Authoring Specification (`AI_COURSE_SPEC.md`)

Bu doküman, StudyHub reposuna yeni bir ders (yerleşik/hardcoded veya kullanıcı import paketi) oluşturacak yapay zeka kodlama ajanları için **tek yetkili mimari ve kalite şartnamesidir**.

---

## 1. İki Farklı Ders Ekleme Modeli

| Özellik | Maintainer (Yerleşik / Hardcoded Ders) | Son Kullanıcı (Tarayıcı Import Paketi) |
| :--- | :--- | :--- |
| **Kim kullanır?** | Repo sahibi (yeni dönem / yeni ders eklerken) | Siteyi ziyaret eden herhangi bir öğrenci |
| **Nerede saklanır?** | Git reposunda (`js/courses/<id>.js` + `js/courses/<id>-wizard.js`) | Sadece kullanıcının kendi tarayıcısında (`localStorage` + çerez ilerleme senkronu) |
| **GitHub Pages etkisi** | Herkese açık yerleşik kurs olarak yayınlanır | Repoya dokunmaz, yalnızca o tarayıcıda görünür |
| **Güncelleme yolu** | Ajan kodu yazar, test eder ve commitler | Kullanıcı `Derslerim → Ders Paketi Merkezi → İçe Aktar` ile `.json` yükler/yapıştırır |

> **Ajan kuralı:** Maintainer *"bu repoya yeni ders ekle"* dediğinde dersi her zaman **Yerleşik (Hardcoded)** olarak oluştur, `index.html` ve `js/courses/index.js` içine kaydet ve test et.

---

## 2. Repo Mimarisi ve Dosya Sözleşmesi

```text
study-hub/
├── index.html                    # Script yükleme sırası + KaTeX CDN
├── css/styles.css                # Minimalist tasarım sistemi (Light + Dark)
├── js/
│   ├── storage.js                # Çerez + localStorage + JSON import doğrulayıcı
│   ├── app.js                    # Oynatıcı, sekmeler, odak modu, süre hesaplayıcı, sihirbaz
│   └── courses/
│       ├── index.js              # STUDYHUB_COURSES ve STUDYHUB_WIZARDS kayıt merkezi
│       ├── mat203.js             # Örnek yerleşik ders paketi
│       ├── mat203-wizard.js      # Örnek teşhis sihirbazı veri tabanı
│       ├── mat203-notes.js       # Örnek metin konu özeti veri tabanı
│       ├── mat203-practice.js    # Örnek ders bazlı soru çöz alıştırmaları (blurlu cevap)
│       ├── mat203-exam.js        # Örnek interaktif final provası (Set A & Set B)
│       ├── <ders_id>.js          # <-- YENİ DERS BURAYA
│       ├── <ders_id>-wizard.js   # <-- YENİ DERSİN SİHİRBAZI BURAYA
│       ├── <ders_id>-notes.js    # <-- YENİ DERSİN METİN KONU ÖZETİ BURAYA
│       ├── <ders_id>-practice.js # <-- YENİ DERSİN DERS BAZLI ALIŞTIRMALARI
│       └── <ders_id>-exam.js     # <-- YENİ DERSİN FİNAL PROVASI (OPSİYONEL)
├── AI_COURSE_SPEC.md             # Bu şartname
├── LICENSE                       # MIT Lisansı
└── README.md
```

### Yeni Yerleşik Ders Bağlama Adımları (3 Dosya)
1. `js/courses/<ders_id>.js` dosyasını oluştur ve `window.COURSE_<DERS_ID_UPPER> = { ... };` olarak tanımla.
2. `js/courses/<ders_id>-wizard.js` dosyasını oluştur ve `window.<DERS_ID_UPPER>_WIZARD = { '<lesson_id>': [ ... ] };` olarak tanımla.
3. `index.html` içinde `courses/index.js`'ten **önce** iki scripti ekle:
   ```html
   <script src="js/courses/<ders_id>-wizard.js"></script>
   <script src="js/courses/<ders_id>.js"></script>
   ```
4. `js/courses/index.js` içine her ikisini de kaydet:
   ```js
   window.STUDYHUB_COURSES = [
     window.COURSE_MAT203,
     window.COURSE_<DERS_ID_UPPER>
   ];

   window.STUDYHUB_WIZARDS = Object.assign(
     {},
     window.MAT203_WIZARD || {},
     window.<DERS_ID_UPPER>_WIZARD || {}
   );
   ```

---

## 3. Ajanın Adım Adım Kurs Üretim Süreci (7 Aşama)

Kullanıcı yeni bir ders için kaynaklar (ders platformu linki, PDF klasörü, izlence, sınav kapsamı notları veya konu listesi) verdiğinde sırasıyla şu 7 aşamayı uygula:

### Aşama 1: Kaynak Tarama ve Kapsam Çıkarma
- Verilen tüm teorik ders notlarını, uygulama/soru PDF'lerini ve izlenceyi incele.
- **Sınav kapsamını netleştir:** Hangi konuların işlendiğini, hangilerinin işlenmediğini veya sınav dışı bırakıldığını ayır (gereksiz yük ekleme).
- Eğer ders vize veya final odaklıysa isimlendirmeyi açık yap: **`<KOD> — <Ders Adı> - Final`** (veya `Vize` / `Tam Dönem`).

### Aşama 2: Pedagojik Sıralama (Bağımlılık Zinciri)
- Modülleri öğrenme sırasına göre diz:
  1. **`step-pre` (`Başlangıç / Derse Hazırlık`):** `isOverviewWidget: true` olan tek derslik *"Bu Kursta Ne Var?"* ekranı (hız seçicili otomatik süre ve günlük tempo hesaplayıcı).
  2. **`step-0` (`Alet Çantası` — gerekliyse):** İleriki tüm konularda mekanik olarak kullanılacak ön koşul araçları.
  3. **`step-1` .. `step-N`:** Temelden ileriye, bağımlılık sırasına göre konu modülleri.
  4. **`step-final` (`Final Provası / Son Kontrol`):** Videosuz (`mainVideo: null`), en kritik 5 altın kontrol maddesi ve karma tekrar rehberi.

### Aşama 3: Gerçek YouTube Video ID'lerinin Doğrulanması
- **ASLA YouTube video ID'si uydurma veya tahmin etme!**
- Her ders için güvenilir, açık erişimli Türkçe (veya kullanıcının tercih ettiği dilde) YouTube kanallarından gerçek `videoId` (11 karakter), gerçek `title` ve gerçek `duration` (`MM:SS`) verilerini topla.
- Her ana derse:
  - 1 adet net **Ana Konu Videosu (`mainVideo`)**,
  - Gerekliyse izleme sırasına göre **`placement: 'before'`** (ön bilgi/temel) ve **`placement: 'after'`** (devam/ek ders/kısayol) işaretli `type: 'lecture'` alt videolar ekle — bunlar sol menüdeki ana başlığın altında numaralı (`1., 2., 3.`) izleme sırasıyla iç içe (nested) gösterilir.
  - Soru çözümü videolarını `type: 'practice'` olarak ekle (`Soru Videoları` sekmesinde listelenir).
  - Transkript/bölüm bilgisi bulunan videolar için gerçek zaman damgalarını `<ders_id>-timestamps.js` (`window.STUDYHUB_TIMESTAMPS`) dosyasına veya doğrudan video nesnesindeki `timestamps: [{ t: saniye, label: "Bölüm Adı" }]` alanına ekle (transkripti olmayan videolar için asla zaman damgası uydurma).

### Aşama 4: Dil, Sadelik, KaTeX ve SVG Görselleştirme Kuralları
- **Tam ve sade cümleler:** Hiçbir `subtitle`, `hints` veya `summary` metninde yarım bırakılmış (fiilsiz) cümle olmasın. Lafı uzatan gereksiz dolgu ifadeleri kullanma; bilgi yoğunluğunu koruyarak öz yaz.
- **Matematiksel notasyon (ZORUNLU KaTeX) ve Dikey Düzen:**
  - Ham ASCII notasyon (`a_i1`, `x^2`, `int_0^1`) **KESİNLİKLE YASAKTIR**.
  - Satır içi matematik için `$...$`, blok denklemler için `.formula-box` içinde `$$...$$` kullan.
  - Birden fazla madde veya denklem içeren tüm `.formula-box` bloklarında **`formula-stack`** sınıfını kullanarak her formülü `<div>...</div>` içinde **alt alta** yaz (yan yana sıkıştırma yapma).
  - JS stringlerinde ters eğik çizgileri çift yaz (`\\frac`, `\\det`, `\\mathbb{R}^n`, `\\begin{bmatrix}...\\end{bmatrix}`).
- **Konu Özeti (`<ders_id>-notes.js` / `readingSummary`):**
  - Her ana ders için videodan bağımsız olarak okunabilecek, `<h4>` alt başlıklı, akıcı ve KaTeX destekli bir metin konu özeti ekle. (`Konu Özeti` sekmesi `Takıldım?` sekmesinin hemen ardından görünür ve otomatik olarak kişisel yapay zekaya anlattırma promptu üretir.)
- **Görselleştirme (Tema Uyumlu Inline SVG):**
  - Geometrik veya yapısal sezgi gerektiren (örn. dönüşüm, izdüşüm, veri yapısı, devre, akış, durum diyagramı gibi) konularda `.diagram-box` içine sade, temiz inline `<svg>` diyagramları ekle.
  - SVG renklerinde sabit hex yerine yalnızca CSS değişkenlerini kullan ki hem **Açık** hem **Koyu** temada kusursuz görünsün:
    - `var(--primary)`, `var(--primary-soft)`, `var(--text-main)`, `var(--text-secondary)`, `var(--text-muted)`, `var(--border)`, `var(--border-strong)`, `var(--bg-page)`, `var(--success)`, `var(--danger)`.
- **Mobil ve Tablet Uyumluluğu (ZORUNLU):**
  - Eklenen tüm yeni bileşenler, tablolar, formül kutuları (`overflow-x: auto`), SVG diyagramlar (`viewBox` + `max-width: 100%; height: auto`) ve tahta araçları mobil (`<= 520px`) ve tablet (`<= 960px`) ekranlarda yatay taşma yapmadan ve dokunmatik hedef boyutlarını (`>= 34px`) koruyarak çalışmalıdır.
  - Dokunmatik cihazlarda çizim/tahta alanlarında `El` (kaydırma) aracı gibi kaydırmayı kolaylaştıran kontroller korunmalı ve test aşamasında hem masaüstü hem mobil görünüm doğrulanmalıdır.

### Aşama 5: İnteraktif Takılma Teşhis Sihirbazı (`<ders_id>-wizard.js`)
- `step-pre` ve `step-final` dışındaki **HER ana ders** için öğrencinin nerede takılabileceğini düşünerek konuyu **en küçük yapıtaşlarına** indirge.
- Her ders için:
  - **2–4 yapıtaşı (`topic` + kısa `desc`)**,
  - Her yapıtaşı altında **1–3 somut takılma sorusu (`issues[].q`)**,
  - Her takılma sorusuna **nokta atışı, sezgisel + 1 mini sayısal örnekli KaTeX açıklaması (`issues[].answer`)**,
  - Ve öğrenci hâlâ anlamazsa kopyalayıp kişisel yapay zekasına sorabileceği **özelleştirilmiş `issues[].aiPrompt`** metni yaz.

### Aşama 6: Public Repo Telif ve Gizlilik Denetimi (ZORUNLU KAPI)
Bu repo public GitHub Pages için tasarlandığından **commit öncesi mutlaka doğrula**:
- ❌ Özel Google Drive / Zoom / Teams ders kayıt linki **KOYMA**.
- ❌ Özel Google Classroom sınıf ID'si (`classroom.google.com/c/...`) **KOYMA**; yalnızca genel `https://classroom.google.com/` kullan.
- ❌ Üniversite, bölüm, öğretim üyesi tam adı veya özel sohbet/WhatsApp alıntısı **KOYMA**.
- ❌ Telifli PDF, slayt veya sınav kağıdı dosyasını repoya **KOYMA** (yalnızca dosya adı referansı verilebilir).
- ❌ **Marka ve Ürün Tarafsızlığı:** Arayüz etiketlerinde, kod yorumlarında, `README.md`'de ve git commit mesajlarında üçüncü parti platform, uygulama veya ürün marka adları (ör. rakip eğitim platformları, ekran kalemi uygulamaları vb.) **KULLANMA**; daima genel ve tarafsız işlev adları kullan (ör. *"Sadece Tahta"*, *"Kişisel Yapay Zeka"*, *"Minimalist Eğitim Arayüzü"*).
- ✅ Yalnızca herkese açık YouTube videolarının resmi `youtube-nocookie.com/embed` ID'lerini kullan.

### Aşama 7: Otomatik Doğrulama ve Test
1. Node.js ile hem `<ders_id>.js` hem `<ders_id>-wizard.js` dosyalarının hatasız parse edildiğini ve her ana dersin wizard eşleşmesinin tam olduğunu doğrula.
2. Yerel HTTP sunucuda (`python -m http.server`) açıp tarayıcıda kontrol et:
   - `0` konsol hatası,
   - Ders seçiciden yeni derse geçiş sorunsuz,
   - `Bu Kursta Ne Var?` hız seçicisi gerçek video sürelerini doğru hesaplıyor,
   - KaTeX formülleri ham `$` bırakmadan render ediliyor,
   - `Takıldım?` sihirbazı 3 adımda sorunsuz çalışıyor.
3. Temiz bir git commit mesajıyla kaydet.

---

## 4. Tam Veri Şeması Referansı

### Ders Nesnesi (`window.COURSE_<ID>`)
```js
{
  id: 'ders-kodu-sinav',            // Küçük harf benzersiz ID (örn. 'mat203', 'fiz101-final')
  code: 'MAT203',                   // Kısa ders kodu (üst barda görünür)
  shortTitle: 'Lineer Cebir - Final',
  title: 'MAT203 — Lineer Cebir - Final',
  term: 'Final Hazırlık',
  description: 'Tek cümlelik tam ve net açıklama.',
  classroomUrl: 'https://classroom.google.com/', // Opsiyonel; boş bırakılabilir
  modules: [
    {
      id: 'step-pre',               // Benzersiz modül ID
      stepLabel: 'Başlangıç',       // 'Başlangıç', 'Adım 0', 'Adım 1' ...
      title: 'Derse Hazırlık',
      priority: 'base',             // 'base' | 'high' | 'critical' | 'guaranteed'
      priorityLabel: 'Genel Bakış',
      lessons: [
        {
          id: 'mat203-pre-1',       // Global benzersiz ders ID (wizard eşleşmesi buradan yapılır!)
          title: 'Bu Kursta Ne Var?',
          subtitle: 'Tam cümle alt başlık.',
          priority: 'base',         // 'base' | 'high' | 'critical' | 'guaranteed'
          priorityLabel: 'Hızlı Özet',
          isOverviewWidget: true,   // true ise interaktif hız/süre hesaplayıcısını açar
          estimatedPracticeHours: 14,
          targetDays: 7,
          mainVideo: null,          // veya { id: '11CharYTId', title: '...', duration: '24:30' }
          extraVideos: [            // Soru çözümü veya ek anlatım videoları
            { id: '11CharYTId', title: '...', duration: '10:15', type: 'practice' } // 'practice' | 'lecture'
          ],
          hints: ['<strong>Vurgu:</strong> Tam cümle ipucu ($KaTeX$ destekler).'],
          resources: [{ name: 'Uygulama 1.pdf — Konu', tag: 'Uygulama' }],
          summary: '<p>KaTeX destekli HTML özet ve opsiyonel .diagram-box SVG.</p>',
          troubleshooter: []        // Kullanıcı JSON importlarında wizard buraya gömülür
        }
      ]
    }
  ]
}
```

### Teşhis Sihirbazı Nesnesi (`window.<ID>_WIZARD`)
```js
{
  'ders-1-1': [
    {
      topic: 'Yapıtaşı Başlığı',
      desc: '1 satırlık kısa alt açıklama',
      issues: [
        {
          q: 'Öğrencinin tam olarak takıldığı somut soru?',
          answer: '<p>KaTeX ($...$, $$...$$) ve mini sayısal örnekle nokta atışı derin anlatım.</p>',
          aiPrompt: 'Öğrencinin kişisel yapay zekasına tek tıkla kopyalayıp sorabileceği nokta atışı prompt.'
        }
      ]
    }
  ]
}
```

---

## 5. Tek Cümleyle Yeni Ders Üretme Komut Örneği

Yeni bir yerleşik ders eklemek için bu repoda bir yapay zeka kodlama ajanına şu komutu vermek yeterlidir:

> *"Bu repodaki `AI_COURSE_SPEC.md` dosyasını oku. [Classroom linki / PDF klasörü / konu listesi] kaynaklarını inceleyip tüm kurallar dahilinde (gerçek YouTube video ID'leri, KaTeX formüller, gerekli yerlerde SVG görseller, başlangıç süre hesaplayıcı ve her ders için yapıtaşı teşhis sihirbazı) yeni bir yerleşik ders olarak ekle, gizlilik denetiminden geçirip test et."*
