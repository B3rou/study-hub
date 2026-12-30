/**
 * BIL211 — Animasyonlu Anlatım (Story Mode) Sahne Verileri
 * Her ders kendi içinde kısa, sıralı, oklarla ilerleyen animasyonlu sahnelere ayrılır.
 */
window.BIL211_STORY = {
  courseId: 'bil211',
  title: 'BIL211 — Animasyonlu Konu Anlatımı',
  badge: 'Animasyonlu Anlatım',
  launchLabel: 'Animasyonlu Anlatım',
  finalExamLessonId: 'bil211-6-1',
  chapters: [
    {
      lessonId: 'bil211-1-1',
      shortTitle: 'AVL Ağaçları',
      moduleLabel: 'Dengeli Ağaçlar & Trie',
      videos: [
        { id: '1tp_ohWPWSs', title: 'Görsel Animasyon: LL, RR, LR, RL Rotasyonları', dur: '3:50' },
        { id: 'gEUwoqlcvUc', title: 'Türkçe Özet: AVL Döndürme Mantığı', dur: '8:03' }
      ],
      scenes: [
        {
          tag: 'Önbilgi · Yapıtaşı',
          title: 'Yükseklik h(u) ve BF Nasıl Sayılır?',
          lead: 'AVL\'ye geçmeden 3 yapıtaşını netleştirelim: BST\'de küçük sola büyük sağa gider; yükseklik en alttan (NULL = 0, yaprak = 1) yukarı doğru sayılır.',
          bullets: [
            '<strong>Yükseklik h(u):</strong> Boş çocuk (NULL) = <strong>0</strong> · Yaprak = <strong>1</strong> · Üst düğüm = <strong>1 + max(sol, sağ)</strong>.',
            '<strong>max(sol, sağ) nedir?</strong> Sol ve sağ yükseklikten <strong>büyük olanı</strong> seçmek (ör. sol 1, sağ 0 ise büyük olan 1 alınır → 1 + 1 = 2).',
            '<strong>BF(u) = h(sol) − h(sağ):</strong> (+) sol ağır, (−) sağ ağır · <strong>Inorder:</strong> Sol → Kök → Sağ (daima sıralı).'
          ],
          pseudocode: {
            title: 'Yükseklik h(u) ve Denge Faktörü BF(u) Hesabı',
            code: `// YÜKSEKLİK HESAPLAMA (En alttan yukarı doğru çalışır)
height(u):
  if u == NULL:                     // Boş çocuk ucu her zaman 0'dır
    return 0
  return 1 + max(height(u.left),    // Sol ve sağdan BÜYÜK olanı al,
                 height(u.right))   // üstüne kendisi için +1 ekle

// DENGE FAKTÖRÜ (Balance Factor)
BF(u):
  if u == NULL: return 0
  return height(u.left) - height(u.right)  // (+) sol ağır, (-) sağ ağır`
          },
          visual: 'avl-prereq'
        },
        {
          tag: 'Adım 1 · Giriş',
          title: 'AVL Ağacı Nedir, Ne İşe Yarar?',
          lead: 'Basitçe: Kendi kendini dengede tutan akıllı ikili arama ağacıdır. Kullanım amacı: Sıralı veri eklense bile ağacın tek çizgiye uzayıp yavaşlamasını (O(n)) önleyip aramayı her zaman hızlı (O(log n)) tutmaktır.',
          bullets: [
            'Denge Faktörü: <strong>BF(u) = h(sol) − h(sağ)</strong>',
            'İzin verilen değerler: <strong>{−1, 0, +1}</strong>',
            '|BF| > 1 olduğu an <strong>aşağıdan yukarı ilk bozulan düğümde</strong> rotasyon yapılır.'
          ],
          pseudocode: {
            title: 'Yukarı Doğru Denge Kontrolü',
            code: `// Yeni düğüm eklendikten sonra yukarı çıkarken her düğümde:
CheckBalance(u):
  bf = height(u.left) - height(u.right)
  if bf >= -1 and bf <= 1:          // -1, 0 veya +1 ise
    return u                        // Sorun yok, bir üst ebeveyne çık ✓
  else:                             // |bf| > 1 ise İLK KIRILMA BURADA!
    return Rebalance(u)             // LL / RR / LR / RL rotasyonu uygula`
          },
          visual: 'avl-bf'
        },
        {
          tag: 'Rotasyon 1/4 · LL',
          title: 'LL Durumu → Tek Sağa Rotasyon',
          lead: 'Sol çocuğun soluna ekleme yapıldığında ağaç sola yatar (BF = +2). Kökü tek hamlede sağa yatırarak dengeyi kurarız.',
          bullets: [
            'Şart: <strong>BF(z) = +2</strong> ve <strong>BF(sol) ≥ 0</strong>',
            'Hamle: <strong>RightRotate(z)</strong> — ortadaki 20 yeni kök olur.',
            'Alt ağaç kuralı: 20\'nin eski sağ çocuğu (T2), aşağı inen 30\'un sol çocuğu olur.'
          ],
          pseudocode: {
            title: 'RightRotate (Sağa Rotasyon) Algoritması & Pseudocode',
            steps: [
              '<strong>1)</strong> Kökün sol çocuğunu yeni kök (<code>y = z.left</code>) olarak seç.',
              '<strong>2)</strong> <code>y</code>\'nin eski sağ alt ağacını (<code>T2</code>) geçici olarak sakla.',
              '<strong>3)</strong> Eski kökü (<code>z</code>) <code>y</code>\'nin sağ çocuğu yap; <code>T2</code>\'yi <code>z</code>\'nin soluna bağla.',
              '<strong>4)</strong> Önce <code>z</code>, sonra <code>y</code>\'nin yüksekliğini güncelle.'
            ],
            code: `// SAĞA ROTASYON (LL durumunu tek hamlede düzeltir)
// z: BF = +2 olan bozulan kök (ör. 30)
RightRotate(z):
  y  = z.left        // 1) Sol çocuk (ör. 20) yeni kök olmaya aday seçilir
  T2 = y.right       // 2) y'nin sağ alt ağacı kaybolmasın diye kenara alınır

  // Bağlantıları çevir (asıl dönme anı!)
  y.right = z        // 3) Eski kök (30), yeni kökün (20) sağ çocuğu olur
  z.left  = T2       // 4) Kenara alınan T2, z'nin boşalan soluna bağlanır (y < T2 < z korunur!)

  // Önce aşağı inen z'nin, sonra yukarı çıkan y'nin yüksekliğini güncelle
  z.height = 1 + max(h(z.left), h(z.right))
  y.height = 1 + max(h(y.left), h(y.right))

  return y           // 5) Yeni kökü (20) üst düğüme geri döndür`
          },
          visual: 'avl-ll'
        },
        {
          tag: 'Rotasyon 2/4 · RR',
          title: 'RR Durumu → Tek Sola Rotasyon',
          lead: 'Sağ çocuğun sağına ekleme yapıldığında ağaç sağa yatar (BF = −2). LL\'nin tam aynası olarak kökü sola çeviririz.',
          bullets: [
            'Şart: <strong>BF(z) = −2</strong> ve <strong>BF(sağ) ≤ 0</strong>',
            'Hamle: <strong>LeftRotate(z)</strong> — 20 yukarı çıkıp kök olur.',
            'Tüm düğümlerin denge faktörü tekrar <strong>0</strong> olur.'
          ],
          pseudocode: {
            title: 'LeftRotate (Sola Rotasyon) Algoritması & Pseudocode',
            steps: [
              '<strong>1)</strong> Kökün sağ çocuğunu yeni kök (<code>y = z.right</code>) olarak seç.',
              '<strong>2)</strong> <code>y</code>\'nin eski sol alt ağacını (<code>T2</code>) sakla.',
              '<strong>3)</strong> Eski kökü (<code>z</code>) <code>y</code>\'nin sol çocuğu yap; <code>T2</code>\'yi <code>z</code>\'nin sağına bağla.',
              '<strong>4)</strong> Önce <code>z</code>, sonra <code>y</code>\'nin yüksekliğini güncelle.'
            ],
            code: `// SOLA ROTASYON (RR durumunu tek hamlede düzeltir — RightRotate'in tam aynası)
// z: BF = -2 olan bozulan kök (ör. 10)
LeftRotate(z):
  y  = z.right       // 1) Sağ çocuk (ör. 20) yeni kök olmaya aday seçilir
  T2 = y.left        // 2) y'nin sol alt ağacı kaybolmasın diye kenara alınır

  // Bağlantıları çevir (asıl dönme anı!)
  y.left  = z        // 3) Eski kök (10), yeni kökün (20) sol çocuğu olur
  z.right = T2       // 4) Kenara alınan T2, z'nin boşalan sağına bağlanır (z < T2 < y korunur!)

  // Önce aşağı inen z'nin, sonra yukarı çıkan y'nin yüksekliğini güncelle
  z.height = 1 + max(h(z.left), h(z.right))
  y.height = 1 + max(h(y.left), h(y.right))

  return y           // 5) Yeni kökü (20) üst düğüme geri döndür`
          },
          visual: 'avl-rr'
        },
        {
          tag: 'Rotasyon 3/4 · LR',
          title: 'LR Durumu (Sol–Sağ Zikzak) → Sola + Sağa',
          lead: 'Sol çocuğun sağına ekleme yapıldığında zikzak (30 → 10 → 20) oluşur. Tek dönüş bunu çözemez; önce alttaki çocuğu sola çevirip düzleştirir, sonra kökü sağa çeviririz.',
          bullets: [
            'Şart: <strong>BF(kök) = +2</strong> ama sol çocuğun <strong>BF(sol) &lt; 0</strong> (ters işaret = zikzak!).',
            '<strong>1. Hamle (Düzleştir):</strong> <code>z.left = LeftRotate(z.left)</code> → zikzak düz <strong>LL</strong> çizgisine döner.',
            '<strong>2. Hamle (Dengele):</strong> <code>return RightRotate(z)</code> → ortanca değer <strong>20</strong> köke oturur.'
          ],
          pseudocode: {
            title: 'LR Çift Rotasyon Algoritması & Pseudocode',
            steps: [
              '<strong>Neden tek dönüş yetmez?</strong> 30\'u direkt sağa çevirsen 10 kök olur ama 20 arada sıkışır.',
              '<strong>1. Adım:</strong> Sol çocuk (10) üzerine <code>LeftRotate(10)</code> uygula → 20 yukarı çıkar, 10 sola iner (artık düz 30–20–10 LL oldu).',
              '<strong>2. Adım:</strong> Kök (30) üzerine <code>RightRotate(30)</code> uygula → 20 köke çıkar, 30 sağa iner.'
            ],
            code: `// LR ÇİFT ROTASYON (Sol–Sağ Zikzak: ör. 30 -> 10 -> 20)
// Neden 2 hamle? Çünkü tek dönüşte 20 arada sıkışır; önce zikzağı düz çizgiye (LL) çeviririz!
LR_Fix(z):
  // 1. HAMLE: Sadece sol çocuk (10) üzerine Sola Rotasyon uygula
  //    Sonuç: 20 yukarı çıkar, 10 sola iner → ağaç artık düz 30 -> 20 -> 10 (LL) oldu!
  z.left = LeftRotate(z.left)

  // 2. HAMLE: Düzleşen LL ağacında köke (30) Sağa Rotasyon uygula
  //    Sonuç: Ortanca değer 20 köke oturur, 10 sol, 30 sağ olur!
  return RightRotate(z)`
          },
          visual: 'avl-lr'
        },
        {
          tag: 'Rotasyon 4/4 · RL',
          title: 'RL Durumu (Sağ–Sol Zikzak) → Sağa + Sola',
          lead: 'Sağ çocuğun soluna ekleme yapıldığında ters zikzak (10 → 30 → 20) oluşur. LR\'nin tam aynasıdır: önce sağ çocuğu sağa çevirip RR yap, sonra kökü sola çevir.',
          bullets: [
            'Şart: <strong>BF(kök) = −2</strong> ama sağ çocuğun <strong>BF(sağ) &gt; 0</strong> (ters işaret = zikzak!).',
            '<strong>1. Hamle (Düzleştir):</strong> <code>z.right = RightRotate(z.right)</code> → zikzak düz <strong>RR</strong> çizgisine döner.',
            '<strong>2. Hamle (Dengele):</strong> <code>return LeftRotate(z)</code> → ortanca değer <strong>20</strong> köke oturur.'
          ],
          pseudocode: {
            title: 'RL Çift Rotasyon & Tam AVL_Insert Karar Ağacı',
            steps: [
              '<strong>1. Adım:</strong> Sağ çocuk (30) üzerine <code>RightRotate(30)</code> uygula → 20 yukarı çıkar, 30 sağa iner (artık düz 10–20–30 RR oldu).',
              '<strong>2. Adım:</strong> Kök (10) üzerine <code>LeftRotate(10)</code> uygula → 20 köke çıkar, 10 sola iner.'
            ],
            code: `// RL ÇİFT ROTASYON (Sağ–Sol Zikzak: ör. 10 -> 30 -> 20 — LR'nin tam aynası!)
RL_Fix(z):
  // 1. HAMLE: Sadece sağ çocuk (30) üzerine Sağa Rotasyon uygula
  //    Sonuç: 20 yukarı çıkar, 30 sağa iner → ağaç artık düz 10 -> 20 -> 30 (RR) oldu!
  z.right = RightRotate(z.right)

  // 2. HAMLE: Düzleşen RR ağacında köke (10) Sola Rotasyon uygula
  //    Sonuç: Ortanca değer 20 köke oturur, 10 sol, 30 sağ olur!
  return LeftRotate(z)

// ------------------------------------------------------------------
// TÜM 4 DURUMUN TEK ÖZET KARAR AĞACI (Her ekleme sonrası yukarı çıkarken)
// ------------------------------------------------------------------
bf = h(z.left) - h(z.right)                     // Önce bu düğümün denge faktörünü hesapla

if bf > 1 and bf(z.left) >= 0:                  // Sol ağır + sol çocuk da sola yatık (LL)
  return RightRotate(z)                         // → Tek Sağa

if bf < -1 and bf(z.right) <= 0:                // Sağ ağır + sağ çocuk da sağa yatık (RR)
  return LeftRotate(z)                          // → Tek Sola

if bf > 1 and bf(z.left) < 0:                   // Sol ağır + sol çocuk sağa kıvrık (LR Zikzak)
  z.left = LeftRotate(z.left)                   // → 1) Sol çocuğu sola düzleştir
  return RightRotate(z)                         // → 2) Kökü sağa çevir

if bf < -1 and bf(z.right) > 0:                 // Sağ ağır + sağ çocuk sola kıvrık (RL Zikzak)
  z.right = RightRotate(z.right)                // → 1) Sağ çocuğu sağa düzleştir
  return LeftRotate(z)                          // → 2) Kökü sola çevir`
          },
          visual: 'avl-rl'
        },
        {
          tag: 'Büyük Örnek · h=4',
          title: 'Dallı Budaklı AVL & Dolu T2 Edge Case',
          lead: 'Gerçek sınavda ağaç 3 düğümlü olmaz! İşte 4 katlı dallı bir ağaçta: (1) kırılma kökte değil ara düğümde çıkar, (2) T2 bu kez NULL değil dolu bir düğümdür (25) ve yer değiştirir.',
          bullets: [
            '<strong>Edge Case 1:</strong> Aşağıdan yukarı çıkarken <strong>ilk bozulan düğümde</strong> (burada 30) dur; üstteki kök 50\'ye dokunma!',
            '<strong>Edge Case 2:</strong> T2 boş değilse (<strong>25</strong>), 20\'nin sağından kopup 30\'un soluna bağlanır — çünkü <code>20 &lt; 25 &lt; 30</code>!',
            'Tek bir rotasyon alttaki alt ağacın yüksekliğini 1 düşürdüğü için üstteki kök (50) otomatik dengede kalır ✓'
          ],
          visual: 'avl-big'
        },
        {
          tag: 'Sınav Kısayolu',
          title: 'Altın Kural & Inorder Sağlaması',
          lead: 'Sınavda şekli çizdikten sonra doğru yapıp yapmadığını 2 saniyede kontrol edebilirsin: ortanca değer kök olmalı ve Inorder çıktı sıralı kalmalı.',
          bullets: [
            'LL, RR, LR veya RL fark etmez: 3 düğümden <strong>ortanca olan yeni köktür</strong>.',
            'Sol çocuk küçük, sağ çocuk büyük olur.',
            '<strong>Inorder (Sol → Kök → Sağ)</strong> sonucu küçükten büyüğe bozulmamalıdır.'
          ],
          pseudocode: {
            title: 'Inorder (Sol → Kök → Sağ) Gezinme Pseudocode',
            code: `// INORDER SAĞLAMASI — BST / AVL'de her zaman küçükten büyüğe sıralı çıktı verir
Inorder(u):
  if u == NULL: return              // Boş uca gelince geri dön
  Inorder(u.left)                   // 1) Önce en sola in (10)
  print(u.key)                      // 2) Sonra kökü yaz (20)
  Inorder(u.right)                  // 3) En son sağa in (30)`
          },
          visual: 'avl-inorder'
        }
      ]
    },
    {
      lessonId: 'bil211-1-2',
      shortTitle: 'Red-Black & Trie',
      moduleLabel: 'Dengeli Ağaçlar & Trie',
      videos: [
        { id: 'qvZGUFHWChY', title: '4 Dakikada Red-Black Ağaçları', dur: '3:54' },
        { id: 'xCt_0j0zpMs', title: '4 Dakikada Trie Görsel Anlatım', dur: '4:15' }
      ],
      scenes: [
        {
          tag: 'Red-Black 1/3 · Renkler',
          title: 'Neye Göre Kırmızı, Neye Göre Siyah Boyuyoruz?',
          lead: 'Sıfırdan kuralım: Yeni eklenen HER düğüm KIRMIZI doğar (çünkü Kırmızı eklemek Siyah sayısını bozmaz). Sadece iki Kırmızı üst üste gelirse düzeltme yaparız; ilk eklenen kök ise daima SİYAHTIR.',
          bullets: [
            '<strong>1) Kök:</strong> Ağaç boşsa ilk düğüm mecbur <strong>Siyah</strong> olur.',
            '<strong>2) Yeni düğüm:</strong> Her zaman <strong>Kırmızı</strong> eklenir. Babası Siyahsa sorun yok, biter!',
            '<strong>3) İki Kırmızı üst üste gelirse:</strong> Amca (babanın kardeşi) Kırmızıysa <strong>rotasyon yapmadan</strong> Baba + Amca Siyah yapılır!'
          ],
          pseudocode: {
            title: 'Red-Black Ekleme (Renk Verme & Amca Kuralı)',
            code: `// RED-BLACK EKLEME MANTIĞI (Sıfırdan)
RB_Insert(root, x):
  1) Normal BST gibi x'i yaprağa ekle
  2) x.color = KIRMIZI              // HER yeni düğüm Kırmızı doğar!
     if x == root: x.color = SİYAH  // Kökse mecbur Siyah yap, bitti

  // Sadece x ve babası İKİSİ DE KIRMIZI ise düzeltme gerekir:
  while x.parent.color == KIRMIZI:
    if amca.color == KIRMIZI:       // DURUM A: Amca Kırmızı → Sadece Boya!
      baba.color = SİYAH
      amca.color = SİYAH
      dede.color = KIRMIZI          // (Dede kökse sonda tekrar Siyah yapılır)
    else:                           // DURUM B: Amca Siyah/NIL → Rotasyon + Boya!
      AVL gibi dön (LL/RR/LR/RL)
      yeni_tepe.color = SİYAH
      çocukları.color = KIRMIZI`
          },
          visual: 'rb-build'
        },
        {
          tag: 'Red-Black 2/3 · Amca Siyah',
          title: 'Amca Boş (NIL) veya Siyahsa: Rotasyon + Boya',
          lead: 'İki Kırmızı üst üste geldiğinde Amca Kırmızı değilse (Siyahsa veya hiç yoksa = NIL), sadece boyamak yetmez. AVL gibi tek/çift rotasyon yapıp yeni tepeyi Siyah, iki çocuğunu Kırmızı boyarız.',
          bullets: [
            'Boş çocuk uçları (<strong>NIL</strong>) her zaman <strong>Siyah</strong> sayılır.',
            'Amca Siyah/NIL ise: AVL\'deki gibi dön → yeni tepe <strong>Siyah</strong>, iki çocuğu <strong>Kırmızı</strong>.',
            'Böylece hem iki Kırmızı düzelir hem de tüm yollardaki Siyah sayısı bozulmaz ✓'
          ],
          visual: 'rb-rotate'
        },
        {
          tag: 'Red-Black 3/3 · Kıyaslama',
          title: 'Siyahları Neye Göre Sayıp Kıyaslıyoruz?',
          lead: 'Aynı derinlikte değil! Kökten başlayıp en alttaki HER boş çıkışa (NIL) inen tam yolları birbirleriyle kıyaslıyoruz. Uzunlukları farklı olabilir (ör. 4 düğüm vs 2 düğüm) ama her yoldaki SİYAH sayısı aynı olmak zorunda.',
          bullets: [
            '<strong>Neden bu kural var?</strong> İki Kırmızı üst üste gelemediği için, 2 Siyahlı bir yola araya en fazla 2 Kırmızı girebilir (en fazla 4 düğüm).',
            '<strong>Sonuç:</strong> En uzun yol, en kısa yolun <strong>asla 2 katını geçemez</strong> → ağaç hep O(log n) dengede kalır!',
            '<strong>Dikkat:</strong> İki Siyah üst üste gelebilir (40→60 serbest); tek çocuklu düğümün boş ucu da bir NIL çıkışıdır.'
          ],
          visual: 'rb-paths'
        },
        {
          tag: 'Karşılaştırma',
          title: 'AVL vs Red-Black Karşılaştırması',
          lead: 'Az önce gördün: Red-Black çoğu eklemede sadece renk değiştirerek (rotasyonsuz) dengeyi koruyor. Bu yüzden okuma/yazma dengesine göre seçim yapılır.',
          bullets: [
            '<strong>AVL:</strong> Daha katı dengeli, daha sığ → <strong>Arama / okuma yoğun</strong> sistemlerde hızlı.',
            '<strong>Red-Black:</strong> Gevşek dengeli, daha az rotasyon → <strong>Sık ekleme / silme</strong> yapılan yapılarda hızlı (Java TreeMap, C++ map).',
            'İkisi de tüm işlemlerde <strong>O(log n)</strong> zaman garantisi verir.'
          ],
          visual: 'rb-compare'
        },
        {
          tag: '2-3 Ağacı',
          title: '2-3 Ağacı Nedir, Nasıl Dengede Kalır?',
          lead: 'Basitçe: Her düğümde 1 yerine 2 sayıya kadar tutabilen ve tüm yaprakları aynı hizada tutan çok-yollu ağaçtır. Bir düğüm 3 sayıya ulaşıp taşınca ortanca sayı yukarı fırlar — böylece ağaç hiç çarpılmaz!',
          bullets: [
            '<strong>2-Düğüm:</strong> 1 anahtar, 2 çocuk (küçük sol, büyük sağ).',
            '<strong>3-Düğüm:</strong> 2 anahtar (ör. 10 | 20), 3 çocuk (küçük, arası, büyük).',
            '<strong>Taşma (Split):</strong> 3. anahtar gelirse (10 | 20 | 30) <strong>ortanca 20 yukarı çıkar</strong>, 10 ve 30 iki ayrı düğüme bölünür. Tüm yapraklar hep aynı seviyededir!'
          ],
          visual: 'tree-23'
        },
        {
          tag: 'Trie (Önek Ağacı)',
          title: 'Trie Nedir, Ne İşe Yarar?',
          lead: 'Basitçe: Kelimeleri bütün olarak değil, harf harf dallandırarak saklayan sözlük ağacıdır. Kullanım amacı: Autocomplete (otomatik tamamlama), sözlük ve yazım denetiminde kaç milyon kelime olursa olsun sadece kelimenin uzunluğu kadar (O(L)) sürede arama yapmaktır.',
          bullets: [
            'Zaman karmaşıklığı: <strong>O(L)</strong> (L = aranan kelimenin uzunluğu).',
            'Kullanım: <strong>Autocomplete</strong>, sözlük arama, IP yönlendirme.',
            'Dezavantaj: Her düğüm alfabe kadar işaretçi tuttuğu için bellek maliyeti yüksektir. Kelime sonuna <strong>*</strong> koy!'
          ],
          pseudocode: {
            title: 'Trie Ekleme & Arama Pseudocode',
            code: `// TRIE KELİME EKLEME — Zaman: O(L), L = kelime uzunluğu
Trie_Insert(root, word):
  curr = root                             // 1) Daima boş kökten başla
  for each char c in word:                // 2) Kelimenin her harfini sırayla gez
    if curr.children[c] == NULL:          //    Bu harf için henüz dal yoksa:
      curr.children[c] = new TrieNode()   //    yeni düğüm oluştur
    curr = curr.children[c]               // 3) Bir alt harf düğümüne in
  curr.isEndOfWord = true                 // 4) Son harfe "*" (kelime bitti) işareti koy!

// TRIE KELİME ARAMA — Zaman: O(L) (toplam kelime sayısından bağımsız!)
Trie_Search(root, word):
  curr = root
  for each char c in word:
    if curr.children[c] == NULL:          // Harf dalı yoksa kelime kesinlikle yoktur
      return false
    curr = curr.children[c]
  return curr.isEndOfWord                 // Sadece harflerin olması yetmez, "*" işareti olmalı!`
          },
          visual: 'trie-build'
        }
      ]
    },
    {
      lessonId: 'bil211-2-1',
      shortTitle: 'Graf Temelleri',
      moduleLabel: 'Graf Temelleri',
      videos: [
        { id: 'k37orBFt_Zc', title: 'Komşuluk Matrisi Kısa Anlatım', dur: '7:26' },
        { id: 'SkTSW8JFoek', title: 'Komşuluk Listesi Kısa Anlatım', dur: '3:34' }
      ],
      scenes: [
        {
          tag: 'Önbilgi · Yapıtaşı',
          title: 'V, E, Derece & Çevrim Nasıl Sayılır?',
          lead: 'Graf sorularındaki semboller çok basittir: V noktaları, E çizgileri, derece bir noktaya dokunan çizgi sayısını gösterir.',
          bullets: [
            '<strong>V (Düğüm) &amp; E (Kenar):</strong> Noktalar = V, noktaları birleştiren çizgiler = E.',
            '<strong>Derece deg(v):</strong> O düğüme <strong>dokunan kenar sayısı</strong>dır (yönlüde giren = in, çıkan = out).',
            '<strong>Çevrim (Cycle):</strong> Başladığın düğüme kenar tekrarlamadan geri dönen kapalı halka (3 kenar = tek çevrim).'
          ],
          visual: 'graph-prereq'
        },
        {
          tag: 'Graf Temsili',
          title: 'Graf Temsilleri: Matris vs Liste',
          lead: 'Basitçe: Graf, şehirler–yollar veya kişiler–arkadaşlıklar gibi bağlantılı verileri (düğüm + kenar) modeller. Kullanım amacı: Bu bağlantıları bellekte en verimli şekilde saklamaktır — çok kenarlı (yoğun) grafta Matris, az kenarlı (seyrek) grafta Liste kullanılır.',
          bullets: [
            '<strong>Komşuluk Matrisi:</strong> Bellek <strong>O(V²)</strong> · Kenar kontrolü <strong>O(1)</strong> · Yoğun graflar.',
            '<strong>Komşuluk Listesi:</strong> Bellek <strong>O(V + E)</strong> · Komşu gezme hızlı · Seyrek graflar.',
            '<strong>Tokalaşma Lemması:</strong> Yönsüz grafta tüm dereceler toplamı <strong>2|E|</strong> eder.'
          ],
          visual: 'graph-rep'
        },
        {
          tag: 'Özel Graf · Bipartite',
          title: 'İki Parçalı (Bipartite) Graf Nedir?',
          lead: 'Basitçe: Düğümleri iki ayrı gruba bölüp tüm bağlantıların yalnızca iki grup arasında olmasını sağlayan graftır (ör. öğrenciler–dersler, işçi–görev eşleştirme). Kullanım amacı: İki karşıt küme arasında çakışmasız eşleştirme yapılabilir mi diye kontrol etmektir.',
          bullets: [
            'Altın kural: 2 renk yeterlidir <strong>⇔ tek uzunluklu çevrim (3, 5, ... kenarlı döngü) yoktur</strong>.',
            'Test yöntemi: <strong>BFS</strong> ile katman katman 2 renge boya; komşuyla aynı renk çakışırsa Bipartite değildir.'
          ],
          pseudocode: {
            title: 'Bipartite (2-Renk BFS) Testi Pseudocode',
            code: `// İKİ PARÇALI GRAF TESTİ (BFS ile 2 renge boyama)
IsBipartite(G, start):
  color[start] = 1                  // Başlangıca Renk 1 (Mavi) ver
  Q.enqueue(start)
  while Q is not empty:
    u = Q.dequeue()
    for each neighbor v of u:
      if color[v] == 0:             // Komşu boyasızsa
        color[v] = -color[u]        // zıt renge (-1 Turuncu) boya
        Q.enqueue(v)
      else if color[v] == color[u]: // Komşuyla AYNI renk çıktıysa → Tek çevrim var!
        return false                // Bipartite DEĞİLDİR ✕
  return true                       // Hiç çakışma çıkmadı → Bipartite ✓`
          },
          visual: 'bipartite'
        },
        {
          tag: 'Özel Yol · Euler/Hamilton',
          title: 'Euler vs Hamilton Yolu / Devresi',
          lead: 'Sınavda en çok karıştırılan iki kavram: Euler her KENARDAN tam 1 kez geçmeyi, Hamilton ise her DÜĞÜMDEN tam 1 kez geçmeyi ister.',
          bullets: [
            '<strong>Euler Devresi (her kenar 1 kez, başladığın yere dön):</strong> Tüm düğümlerin derecesi <strong>ÇİFT</strong> olmalı.',
            '<strong>Euler Yolu (her kenar 1 kez, farklı yerde bit):</strong> Tam <strong>2 düğümün</strong> derecesi tek olmalı (biri başlangıç, biri bitiş).',
            '<strong>Hamilton Yolu / Devresi:</strong> Her <strong>düğümden</strong> (noktadan) tam 1 kez geçer (bazı kenarlar kullanılmayabilir).'
          ],
          visual: 'euler-hamilton'
        },
        {
          tag: 'Renklendirme',
          title: 'Welch-Powell Nedir, Ne İşe Yarar?',
          lead: 'Basitçe: Birbirine komşu düğümlere farklı renk vererek en az renk sayısını bulma yöntemidir. Kullanım amacı: Ortak öğrencisi olan sınavları farklı saatlere koymak (sınav/ders çizelgeleme) veya harita boyamaktır.',
          bullets: [
            '1) Düğümleri <strong>derecesi büyükten küçüğe</strong> sırala.',
            '2) İlk düğüme <strong>Renk 1</strong> ver; sırayla ona <strong>komşu olmayanlara</strong> da Renk 1 ver.',
            '3) Boyanmamış en yüksek dereceli düğümle <strong>Renk 2</strong>\'ye geç ve bitene kadar tekrarla.'
          ],
          pseudocode: {
            title: 'Welch-Powell Renklendirme Pseudocode',
            code: `// WELCH-POWELL GRAF RENKLENDİRME
WelchPowell(G):
  V_sorted = düğümleri deg(v) büyükten küçüğe sırala
  c = 0                             // Kullanılan renk sayacı

  for each u in V_sorted:
    if color[u] == 0:               // u henüz boyanmadıysa yeni renk aç
      c = c + 1
      color[u] = c                  // u'yu c rengine boya
      for each v in V_sorted:       // Listedeki diğer boyasız düğümlere bak:
        if color[v] == 0 and v, c renkli hiçbir düğüme komşu değilse:
          color[v] = c              // Aynı rengi v'ye de ver!
  return c                          // Toplam renk sayısı`
          },
          visual: 'welch-powell'
        }
      ]
    },
    {
      lessonId: 'bil211-3-1',
      shortTitle: 'BFS & DFS',
      moduleLabel: 'Grafta Gezinme',
      videos: [
        { id: 'HZ5YTanv5QE', title: '4 Dakikada BFS Görsel Animasyonu', dur: '3:59' },
        { id: 'Urx87-NMm6c', title: '4 Dakikada DFS Görsel Animasyonu', dur: '4:01' }
      ],
      scenes: [
        {
          tag: 'Önbilgi · Yapıtaşı',
          title: 'Kuyruk (FIFO), Yığın (LIFO) & visited[]',
          lead: 'BFS ile DFS arasındaki tek motor farkı kullandıkları bekleme yapısıdır: biri market sırası (Kuyruk), diğeri üst üste tabak (Yığın) gibi çalışır.',
          bullets: [
            '<strong>Kuyruk (Queue — FIFO):</strong> İlk giren ilk çıkar → arkadan ekle (enqueue), önden al (dequeue).',
            '<strong>Yığın (Stack — LIFO):</strong> Son giren ilk çıkar → üste koy (push), üstten al (pop).',
            '<strong>visited[] dizisi:</strong> Gezilen düğümü işaretler; çevrimli grafta sonsuz döngüye girmeyi engeller.'
          ],
          visual: 'bfs-dfs-prereq'
        },
        {
          tag: 'BFS · Kuyruk',
          title: 'BFS Nedir, Ne İşe Yarar?',
          lead: 'Basitçe: Bir grafta başlangıçtan başlayıp suya atılan taş gibi katman katman (yakından uzağa) yayılan arama yöntemidir. Kullanım amacı: Ağırlıksız haritalarda en az adımlı en kısa yolu bulmak ve sosyal ağda arkadaşlık derecesi ölçmektir.',
          bullets: [
            'Veri yapısı: <strong>Kuyruk (Queue — FIFO)</strong>.',
            'Ağırlıksız grafta <strong>en kısa yolu (en az kenar)</strong> garanti eder.',
            'Örnek izleme: A girer → komşuları B, C kuyruğa girer → B çıkar, D, E girer → C çıkar, F girer.'
          ],
          pseudocode: {
            title: 'BFS Pseudocode (Kuyruk ile)',
            code: `// BFS (GENİŞLİK ÖNCELİKLİ ARAMA) — Kuyruk (FIFO) kullanır · O(V + E)
BFS(G, start):
  visited[start] = true            // 1) Başlangıcı hemen işaretle (tekrar kuyruğa girmesin!)
  Q.enqueue(start)                 // 2) Başlangıç düğümünü kuyruğa at

  while Q is not empty:            // 3) Kuyruk boşalana kadar dön
    u = Q.dequeue()                //    Öndeki en eski düğümü çıkar (katman katman!)
    print(u)                       //    Ziyaret sırasına yaz
    for each neighbor v of u:      // 4) Tüm komşularına bak (alfabetik / küçükten büyüğe)
      if not visited[v]:           //    Henüz gidilmediyse:
        visited[v] = true          //    işaretle ve
        Q.enqueue(v)               //    kuyruğun arkasına ekle`
          },
          visual: 'bfs-anim'
        },
        {
          tag: 'DFS · Yığın',
          title: 'DFS Nedir, Ne İşe Yarar?',
          lead: 'Basitçe: Bir labirentte tek bir koridordan sonuna kadar gidip çıkmaza gelince geri dönerek (backtracking) tüm grafı gezen yöntemdir. Kullanım amacı: Grafta çevrim (döngü) var mı bulmak, yol/labirent çözmek ve bağımlılık (topolojik) sıralaması yapmaktır.',
          bullets: [
            'Veri yapısı: <strong>Yığın (Stack — LIFO) / Özyineleme</strong>.',
            'Kullanım: <strong>Çevrim (cycle) tespiti</strong>, bağlantılı bileşenler, topolojik sıralama.',
            'Eşit öncelikli komşularda aksi yoksa <strong>alfabetik / küçükten büyüğe</strong> seç.'
          ],
          pseudocode: {
            title: 'DFS Pseudocode (Özyineleme ile)',
            code: `// DFS (DERİNLİK ÖNCELİKLİ ARAMA) — Yığın / Özyineleme (LIFO) · O(V + E)
DFS(G, u):
  visited[u] = true                // 1) Geldiğin düğümü işaretle (sonsuz döngüyü önler)
  print(u)                         // 2) Ziyaret sırasına yaz

  for each neighbor v of u:        // 3) Komşulara sırayla bak
    if not visited[v]:             //    Gidilmemiş ilk komşuyu bulduğun an
      DFS(G, v)                    //    durmadan o dalın en dibine in! (Çıkmazda otomatik geri döner)`
          },
          visual: 'dfs-anim'
        },
        {
          tag: 'Karmaşıklık Özeti',
          title: 'BFS vs DFS Tek Bakışta',
          lead: 'İkisinin de zaman karmaşıklığı aynıdır; sınavda farklarını veri yapısı ve kullanım alanıyla ayırt etmen beklenir.',
          bullets: [
            'Zaman (ikisi de): Komşuluk Listesinde <strong>O(V + E)</strong> · Matriste <strong>O(V²)</strong>.',
            'En kısa yol (ağırlıksız) & Bipartite → <strong>BFS</strong>.',
            'Çevrim tespiti & Topolojik sıralama → <strong>DFS</strong>.'
          ],
          visual: 'bfs-dfs-compare'
        }
      ]
    },
    {
      lessonId: 'bil211-4-1',
      shortTitle: 'Dijkstra',
      moduleLabel: 'Dijkstra & MST',
      videos: [
        { id: '_lHSawdgXpI', title: '3 Dakikada Dijkstra Görsel Animasyonu', dur: '2:46' },
        { id: 'nFUj0vsMMkU', title: 'Türkçe Dijkstra Tablo Örneği', dur: '5:35' }
      ],
      scenes: [
        {
          tag: 'Önbilgi · Yapıtaşı',
          title: 'Ağırlık w(u,v), d[v] = ∞ ve prev[]',
          lead: 'Dijkstra tablosundaki sütunların anlamı çok nettir: w yolun uzunluğu, d[v] şu ana dek bulunan en kısa mesafe, prev[v] ise nereden geldiğimizdir.',
          bullets: [
            '<strong>w(u, v):</strong> u ile v arasındaki kenarın üzerindeki maliyet / mesafe sayısı.',
            '<strong>d[v] = ∞:</strong> Başlangıçta diğer düğümlere henüz yol bilmediğimiz için mesafe <strong>sonsuz (∞)</strong> başlar.',
            '<strong>prev[v]:</strong> v\'ye en ucuz hangi düğümden ulaştığımızı saklar; sonda rotayı tersten okutur.'
          ],
          visual: 'dijkstra-prereq'
        },
        {
          tag: 'En Kısa Yol',
          title: 'Dijkstra Nedir, Ne İşe Yarar?',
          lead: 'Basitçe: Yolların kilometre/süre gibi ağırlıkları varken başlangıçtan tüm noktalara en kısa rotayı bulan algoritmadır. Kullanım amacı: Google Maps / GPS navigasyonu ve internet ağlarında en hızlı paketi yönlendirmektir.',
          bullets: [
            'Başlangıç: <strong>d[A] = 0</strong>, diğer tüm düğümler <strong>∞</strong>.',
            'Gevşetme kuralı: <strong>d[u] + w(u, v) < d[v]</strong> ise mesafeyi güncelle ve <strong>prev[v] = u</strong> yaz.',
            'Seçilen düğüm bir kez <strong>visited</strong> olunca mesafesi kesinleşir.'
          ],
          pseudocode: {
            title: 'Dijkstra Pseudocode',
            code: `// DIJKSTRA EN KISA YOL — Şart: Tüm kenar ağırlıkları w >= 0!
Dijkstra(G, start):
  // 1) Başlangıç hazırlığı: herkes sonsuz, sadece başlangıç 0
  for each v in G:
    dist[v] = INFINITY             // Henüz yol bilinmiyor
    prev[v] = NULL                 // Önceki düğüm boş
    visited[v] = false             // Kimse kesinleşmedi
  dist[start] = 0

  // 2) Her turda en yakın ziyaret edilmemiş düğümü kesinleştir
  repeat |V| times:
    u = ziyaret edilmemiş en küçük dist[u]
    visited[u] = true              // u'nun en kısa mesafesi artık KİLİTLENDİ

    // 3) GEVŞETME (Relaxation): u üzerinden daha ucuz yol var mı?
    for each neighbor v of u (not visited):
      if dist[u] + weight(u, v) < dist[v]:
        dist[v] = dist[u] + weight(u, v)   // Daha kısa yol bulundu, güncelle!
        prev[v] = u                        // Rota geri izleme için nereden geldiğimizi kaydet`
          },
          visual: 'dijkstra-anim'
        },
        {
          tag: 'Sınav Tablosu',
          title: 'Mesafe Tablosu & Yolu Geri İzleme',
          lead: 'Klasik sınavda senden her adımda güncellenen mesafe tablosunu ve hedefe giden tam rotayı yazman istenir.',
          bullets: [
            'Her satırda seçilen <strong>u</strong> düğümünü işaretle ve değişen komşuları yeni değeriyle yaz.',
            'Rota okumak için hedeften başlayıp <strong>prev[]</strong> dizisini geriye doğru takip et.',
            'Karmaşıklık: Matrisle <strong>O(V²)</strong> · Min-Heap ile <strong>O((V + E) log V)</strong>.'
          ],
          pseudocode: {
            title: 'prev[] ile En Kısa Rotayı Geri İzleme',
            code: `// HEDEFTEN BAŞLANGICA ROTA OKUMA
ReconstructPath(prev, target):
  path = []
  curr = target                     // Hedeften (D) başla
  while curr != NULL:               // Başlangıca (A) varana kadar geri git
    path.add(curr)                  // D → C → B → A
    curr = prev[curr]               // Bir önceki düğüme zıpla
  return reverse(path)              // Ters çevir → A → B → C → D ✓`
          },
          visual: 'dijkstra-table'
        },
        {
          tag: 'Büyük Örnek · 6 Düğüm',
          title: '6 Düğümde Çift Gevşetme (Edge Case)',
          lead: 'Büyük sınav graflarında bir düğümün mesafesi tek seferde bitmez — aynı düğüm (E) farklı komşulardan 2–3 kez daha ucuz yolla güncellenebilir.',
          bullets: [
            'Bir düğüm <strong>visited (✓)</strong> olana kadar mesafesi kesin değildir; daha ucuz yol geldikçe güncellenir.',
            'Örnekte E önce <strong>10</strong>, sonra <strong>7</strong>, en son <strong>6</strong> olur — her seferinde <code>prev[E]</code> de yenilenir!',
            'Sınavda tablo yaparken eski değeri çizip yeni değeri parantez içi <code>prev</code> ile yanına yaz.'
          ],
          visual: 'dijkstra-big'
        },
        {
          tag: 'Kritik Sınır',
          title: 'Negatif Kenarda Dijkstra Neden Patlar?',
          lead: 'Dijkstra bir düğümü kesinleştirdikten sonra ona bir daha dönmez. Sonradan negatif bir kenar daha ucuz yol sunsa bile bunu göremez.',
          bullets: [
            'Şart: Tüm kenar ağırlıkları <strong>w(u, v) ≥ 0</strong> olmalıdır.',
            'Negatif ağırlıklı kenar varsa doğru algoritma: <strong>Bellman-Ford</strong>.',
            'Sınavda tek cümle: <em>"Açgözlü olarak kesinleştirilen düğümler tekrar güncellenmez."</em>'
          ],
          visual: 'dijkstra-neg'
        }
      ]
    },
    {
      lessonId: 'bil211-4-2',
      shortTitle: 'Prim & Kruskal',
      moduleLabel: 'Dijkstra & MST',
      videos: [
        { id: 'cplfcGZmX7I', title: '2 Dakikada Prim Algoritması', dur: '2:17' },
        { id: '71UQH7Pr9kU', title: '2 Dakikada Kruskal Algoritması', dur: '1:49' }
      ],
      scenes: [
        {
          tag: 'MST · Problem Nedir?',
          title: 'MST Problemi Nedir ve Ne İster?',
          lead: 'MST (Minimum Kapsayan Ağaç) bir algoritma değil, bir PROBLEMDİR. Örneğin tüm mahallelere en az kabloyla fiber internet bağlamak istiyorsun. MST bizden 3 şartı aynı anda sağlamamızı ister; bunu çözen 2 yöntem vardır: Prim ve Kruskal.',
          bullets: [
            '<strong>1. Şart (Kapsama):</strong> Graftaki <strong>tüm V düğümler</strong> birbirine bağlı olacak (kimse dışarıda kalmayacak).',
            '<strong>2. Şart (Ağaç / Çevrimsiz):</strong> Hiç <strong>kapalı döngü (çevrim)</strong> olmayacak → bu yüzden her zaman tam <strong>V − 1 kenar</strong> seçilir.',
            '<strong>3. Şart (Minimum):</strong> Seçilen kenarların <strong>toplam ağırlığı (maliyeti) en küçük</strong> olacak.'
          ],
          visual: 'mst-prereq'
        },
        {
          tag: 'Çözüm 1 · Prim',
          title: '1. Çözüm Yöntemi: Prim Algoritması',
          lead: 'Prim, MST problemini tek bir düğümden başlayıp ağacı büyütterek çözer. Her adımda mevcut ağaçtan dışarıdaki düğümlere giden en ucuz kenarı seçer.',
          bullets: [
            '<strong>Adım 1:</strong> Rastgele bir başlangıç düğümünü (ör. A) ağaca al.',
            '<strong>Adım 2:</strong> Ağaçtaki düğümlerden <strong>henüz ağaçta olmayan</strong> düğümlere giden kenarlara bak; <strong>en küçük ağırlıklıyı</strong> ekle.',
            '<strong>Adım 3:</strong> Tüm V düğüm ağaca girene (V − 1 kenar) kadar tekrarla. <strong>Yoğun (çok kenarlı)</strong> graflarda idealdir: O(V²) / O(E log V).'
          ],
          pseudocode: {
            title: 'Prim MST Algoritması Pseudocode',
            code: `// PRIM MST — Yoğun graflarda ideal · O(V²) veya O(E log V)
Prim(G, start):
  inMST = { start }                 // 1) Tek bir başlangıç düğümüyle (A) başla
  MST_edges = {}

  while |inMST| < |V|:              // 2) Tüm V düğüm ağaca girene kadar dön
    // inMST içinden dışarıdaki bir düğüme giden EN UCUZ kenarı bul
    (u, v, w) = min weight edge where u in inMST and v not in inMST
    inMST.add(v)                    // Yeni düğümü ağaca kat
    MST_edges.add((u, v, w))        // Kenarı MST'ye ekle ✓
  return MST_edges                  // Tam V - 1 kenar döner`
          },
          visual: 'mst-prim'
        },
        {
          tag: 'Çözüm 2 · Kruskal',
          title: '2. Çözüm Yöntemi: Kruskal Algoritması',
          lead: 'Kruskal, MST problemini düğümlerden değil KENARLARDAN çözerek gider. Tüm kenarları ağırlığına göre küçükten büyüğe sıralar ve çevrim yapmayan en ucuz kenarları sırayla toplar.',
          bullets: [
            '<strong>Adım 1:</strong> Graftaki tüm kenarları ağırlığına göre <strong>küçükten büyüğe</strong> sırala.',
            '<strong>Adım 2:</strong> Sıradaki en küçük kenara bak; <strong>Union-Find</strong> ile uçların aynı parçada olup olmadığını kontrol et (aynıysa <strong>çevrim yapar → ATLA</strong>).',
            '<strong>Adım 3:</strong> Çevrim yoksa kenarı al ve iki parçayı birleştir; <strong>V − 1 kenar</strong> olunca dur. <strong>Seyrek</strong> graflarda idealdir: O(E log E).'
          ],
          pseudocode: {
            title: 'Kruskal Pseudocode (Union-Find ile)',
            code: `// KRUSKAL MST — Seyrek graflarda ideal · O(E log E)
Kruskal(G):
  MST = {}                                   // Seçilen kenarlar kümesi
  kenarları ağırlığa göre küçükten büyüğe sırala

  for each edge (u, v, w):                   // En ucuz kenardan başlayarak tek tek dene
    if findSet(u) != findSet(v):             // u ve v farklı parçalardaysa ÇEVRİM YAPMAZ!
      MST.add((u, v, w))                     // Kenarı ağaca al ✓
      unionSet(u, v)                         // İki parçayı birleştir
    // (Aynı kümedelerse çevrim oluşturur → hiçbir şey yapmadan ATLA!)

    if |MST| == |V| - 1:                     // V - 1 kenara ulaşınca tüm düğümler bağlanmıştır
      break                                  // Erken çık!
  return MST`
          },
          visual: 'mst-kruskal'
        },
        {
          tag: 'Özet Ayrım',
          title: 'Prim vs Kruskal Karşılaştırması',
          lead: 'İki yöntem de aynı MST problemini çözer ve aynı en düşük toplam maliyeti üretir; farkları ağacı nasıl büyüttüklerindedir.',
          bullets: [
            '<strong>Prim:</strong> Tek düğümden bağlı tek bir ağaç olarak büyür → <strong>Yoğun graf</strong> (O(V²) / O(E log V)).',
            '<strong>Kruskal:</strong> Kenarları sıralayıp bağımsız parçaları (ormanı) birleştirir → <strong>Seyrek graf</strong> (O(E log E)).',
            'Kenar ağırlıkları eşitse farklı geçerli MST\'ler çıkabilir ama toplam ağırlık daima aynıdır.'
          ],
          visual: 'mst-compare'
        }
      ]
    },
    {
      lessonId: 'bil211-5-1',
      shortTitle: 'Hash, Heap & Seçim',
      moduleLabel: 'Hash, Heap & Seçim',
      videos: [
        { id: 'Jq9M27r9blE', title: 'Hash Tablosu & Çakışma Çözümleri', dur: '6:26' }
      ],
      scenes: [
        {
          tag: 'Hash 1/2 · Temel',
          title: 'Hash Tablosu Nedir & Mod (k mod m) Nasıl Çalışır?',
          lead: 'Basitçe: Veriyi tek tek aramak yerine bir matematik formülüyle (k mod m) doğrudan raftaki yerine koyup ortalama tek adımda (O(1)) geri alan yapıdır. Kullanıcı ID, şifre ve önbellek (cache) aramalarında kullanılır.',
          bullets: [
            '<strong>Hash Fonksiyonu:</strong> <code>h(k) = k mod m</code> (k\'nin tablo boyutu m\'ye bölümünden kalan = dizi indeksi).',
            '<strong>Örnek:</strong> Tablo boyutu m = 7 iken <code>15 mod 7 = 1</code> → 15 doğrudan 1. hücreye konur.',
            '<strong>Neden hızlı?</strong> Döngüyle aramaya gerek yok; formülü hesapla, doğrudan indekse zıpla → <strong>O(1)</strong>!'
          ],
          visual: 'hash-intro'
        },
        {
          tag: 'Hash 2/2 · Çakışma',
          title: 'Çakışma (Collision) & 2 Çözüm Yöntemi',
          lead: 'İki farklı anahtar (ör. 15 ve 22) aynı indekse düşerse çakışma (collision) olur. Bunu çözmenin iki ana yolu vardır: Separate Chaining ve Open Addressing.',
          bullets: [
            '<strong>1) Separate Chaining (Zincirleme):</strong> Aynı hücreye düşenler o indekste bir <strong>bağlı listeye</strong> eklenir.',
            '<strong>2) Open Addressing (Açık Adresleme):</strong> Tabloda sonraki boş hücre aranır — Linear (h+i), Quadratic (h+i²), Double Hashing.',
            'Ortalama erişim <strong>O(1)</strong>; aşırı çakışmada en kötü durum <strong>O(n)</strong>.'
          ],
          pseudocode: {
            title: 'Hash Ekleme (Chaining vs Linear Probing)',
            code: `// 1) SEPARATE CHAINING (Bağlı Liste ile Çakışma Çözümü)
Hash_Insert_Chain(table, key, m):
  idx = key mod m                   // Ör: 15 mod 7 = 1, 22 mod 7 = 1
  table[idx].append(key)            // Aynı hücredeki bağlı listenin sonuna ekle ✓

// 2) LINEAR PROBING (Açık Adresleme — Sonraki Boş Hücreyi Ara)
Hash_Insert_Probe(table, key, m):
  idx = key mod m
  i = 0
  while table[(idx + i) mod m] is not empty:  // Hücre doluysa (ÇAKIŞMA!)
    i = i + 1                                 // Bir sonraki hücreye kay (+1)
  table[(idx + i) mod m] = key                // İlk boş hücreye yerleştir ✓`
          },
          visual: 'hash-anim'
        },
        {
          tag: 'Heap 1/2 · Temel',
          title: 'Heap Nedir & Diziyle Nasıl Tutulur?',
          lead: 'Basitçe: En küçük (Min-Heap) veya en büyük (Max-Heap) elemanı her zaman en tepede tutan tam ikili ağaçtır. Acil servis sırası ve görev önceliğinde "en acil kim?" sorusunu anında (O(1)) yanıtlar.',
          bullets: [
            '<strong>Tam İkili Ağaç:</strong> Üstten alta, soldan sağa hiç boşluk bırakmadan dolar.',
            '<strong>Dizi Formülü:</strong> İndeks <code>i</code>\'nin sol çocuğu <strong>2i + 1</strong>, sağ çocuğu <strong>2i + 2</strong>, ebeveyni <strong>⌊(i−1)/2⌋</strong>.',
            '<strong>Min-Heap Kuralı:</strong> Her ebeveyn kendi çocuklarından küçüktür (en küçük eleman daima kök <code>H[0]</code>\'dadır).'
          ],
          visual: 'heap-intro'
        },
        {
          tag: 'Heap 2/2 · Ekleme',
          title: 'Min-Heap Ekleme (Yukarı Süzme / Bubble-Up)',
          lead: 'Heap\'e yeni eleman her zaman en son boş yaprağa eklenir, sonra kuralı bozuyorsa ebeveyniyle yer değiştirerek yukarı süzülür (bubble-up).',
          bullets: [
            'Kök okuma: <strong>O(1)</strong> · Ekleme (bubble-up): <strong>O(log n)</strong> · Silme: <strong>O(log n)</strong>.',
            'Yeni değer ebeveyninden küçük olduğu sürece takas edilir; köke veya uygun yere gelince durur.',
            'Kullanım: <strong>Öncelik Kuyruğu (Priority Queue)</strong>, Dijkstra ve Prim hızlandırma.'
          ],
          pseudocode: {
            title: 'Min-Heap Ekleme (Bubble-Up / Yukarı Süzme)',
            code: `// MIN-HEAP EKLEME — Zaman: O(log n)
MinHeap_Insert(H, val):
  H.append(val)                     // 1) Yeni değeri (3) dizinin en sonuna koy
  i = H.size - 1                    //    Yeni elemanın indeksi

  // 2) Yukarı süzme (Bubble-Up): Ebeveynden küçük olduğu sürece yer değiştir!
  while i > 0:
    p = (i - 1) / 2                 // Ebeveyn indeksi
    if H[i] < H[p]:                 // Çocuk ebeveynden küçükse (ör. 3 < 10)
      swap(H[i], H[p])              // İkisini takas et
      i = p                         // Yukarı çıktık, kontrole devam et
    else:
      break                         // Min-Heap şartı sağlandı, dur ✓`
          },
          visual: 'heap-anim'
        },
        {
          tag: 'Senaryo Rehberi',
          title: 'Sınavda Hangi Senaryoda Hangi Yapı?',
          lead: 'Son soru tipinde gerçek hayat senaryosu verilir ve en uygun veri yapısını Big-O gerekçesiyle seçmen istenir.',
          bullets: [
            'Sırasız anlık ID/kullanıcı arama → <strong>Hash Table O(1)</strong>.',
            'Sıralı veri + dengeli arama/ekleme → <strong>AVL</strong> (arama) / <strong>Red-Black</strong> (güncelleme) <strong>O(log n)</strong>.',
            'Otomatik tamamlama → <strong>Trie O(L)</strong> · Öncelikli işlem → <strong>Heap O(log n)</strong> · Yol/Ağ → <strong>BFS / Dijkstra / MST</strong>.'
          ],
          visual: 'ds-select'
        }
      ]
    }
  ]
};
