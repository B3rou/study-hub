/**
 * BIL211 — Animasyonlu Anlatım (Story Mode) Sahne Verileri
 * Her ders kendi içinde kısa, sıralı, oklarla ilerleyen animasyonlu sahnelere ayrılır.
 */
window.BIL211_STORY = {
  courseId: 'bil211',
  title: 'BIL211 — Animasyonlu Konu Anlatımı',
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
          visual: 'avl-prereq'
        },
        {
          tag: 'Adım 1 · Giriş',
          title: 'Neden AVL Ağacı?',
          lead: 'Sıralı veriyi normal BST\'ye eklediğinde ağaç tek yöne uzar ve arama hızı O(n)\'e düşer. AVL her düğümde sol–sağ yükseklik farkını en fazla 1 tutarak O(log n) hızını garantiler.',
          bullets: [
            'Denge Faktörü: <strong>BF(u) = h(sol) − h(sağ)</strong>',
            'İzin verilen değerler: <strong>{−1, 0, +1}</strong>',
            '|BF| > 1 olduğu an <strong>aşağıdan yukarı ilk bozulan düğümde</strong> rotasyon yapılır.'
          ],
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
            code: `RightRotate(z):
  y  = z.left
  T2 = y.right
  y.right = z
  z.left  = T2
  z.height = 1 + max(h(z.left), h(z.right))
  y.height = 1 + max(h(y.left), h(y.right))
  return y   // yeni kök`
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
            code: `LeftRotate(z):
  y  = z.right
  T2 = y.left
  y.left  = z
  z.right = T2
  z.height = 1 + max(h(z.left), h(z.right))
  y.height = 1 + max(h(y.left), h(y.right))
  return y   // yeni kök`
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
            code: `// LR Şartı: BF(z) > 1 ve key > z.left.key (veya BF(z.left) < 0)
LR_Fix(z):
  z.left = LeftRotate(z.left)   // 1. Hamle: alttaki zikzağı LL'ye düzleştir
  return RightRotate(z)         // 2. Hamle: LL'yi tek sağa dönüşle dengele`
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
            code: `// RL Şartı: BF(z) < -1 ve key < z.right.key (veya BF(z.right) > 0)
RL_Fix(z):
  z.right = RightRotate(z.right)  // 1. Hamle: alttaki zikzağı RR'ye düzleştir
  return LeftRotate(z)            // 2. Hamle: RR'yi tek sola dönüşle dengele

// Tüm 4 Durumun Tek Özet Kararı (AVL_Insert sonu):
if bf >  1 and bf(z.left)  >= 0: return RightRotate(z)            // LL
if bf < -1 and bf(z.right) <= 0: return LeftRotate(z)             // RR
if bf >  1 and bf(z.left)  <  0: z.left=LeftRotate(z.left);   return RightRotate(z) // LR
if bf < -1 and bf(z.right) >  0: z.right=RightRotate(z.right); return LeftRotate(z)  // RL`
          },
          visual: 'avl-rl'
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
          tag: 'Önbilgi · Yapıtaşı',
          title: 'NIL Yaprak, Siyah Yükseklik & Önek Nedir?',
          lead: 'Red-Black ve Trie kurallarında geçen 3 terimi tek bakışta öğrenelim ki kurallar havada kalmasın.',
          bullets: [
            '<strong>NIL (NULL) Yaprak:</strong> Düğümlerin boş çocuk uçlarıdır; Red-Black kurallarında <strong>Siyah</strong> kabul edilir.',
            '<strong>Siyah Yükseklik:</strong> Kökten herhangi bir NIL ucuna inerken geçilen <strong>Siyah düğüm sayısı</strong>dır.',
            '<strong>Önek (Prefix):</strong> Bir kelimenin başlangıç harfleridir (ör. <em>"al"</em>, <em>"ali"</em> kelimesinin önekidir).'
          ],
          visual: 'rb-trie-prereq'
        },
        {
          tag: 'Red-Black Ağacı',
          title: 'Red-Black 5 Temel Kuralı',
          lead: 'Red-Black ağaçları katı yükseklik yerine renk kurallarıyla denge kurar. Böylece en uzun yol, en kısa yolun en fazla 2 katı olur.',
          bullets: [
            '1) Her düğüm Kırmızı veya Siyah · 2) <strong>Kök daima Siyah</strong> · 3) NULL yapraklar Siyah.',
            '4) <strong>Art arda iki Kırmızı düğüm olamaz</strong> (Kırmızı\'nın çocukları Siyah olmalı).',
            '5) Kökten herhangi bir yaprağa giden her yolda <strong>Siyah düğüm sayısı eşittir</strong>.'
          ],
          visual: 'rb-rules'
        },
        {
          tag: 'Karşılaştırma',
          title: 'AVL vs Red-Black & 2-3 Ağacı',
          lead: 'Sınavda sıkça bu iki dengeli ağacın ne zaman tercih edileceği sorulur. Cevap okuma/yazma oranına bağlıdır.',
          bullets: [
            '<strong>AVL:</strong> Daha katı dengeli, daha sığ → <strong>Arama / okuma yoğun</strong> sistemlerde hızlı.',
            '<strong>Red-Black:</strong> Gevşek dengeli, daha az rotasyon → <strong>Sık ekleme / silme</strong> yapılan yapılarda hızlı.',
            '<strong>2-3 Ağacı:</strong> Her düğümde 1–2 anahtar, 2–3 çocuk; tüm yapraklar aynı derinliktedir.'
          ],
          visual: 'rb-compare'
        },
        {
          tag: 'Trie (Önek Ağacı)',
          title: 'Harf Harf Dallanan Yapı: Trie',
          lead: 'Trie kelimeleri karakter karakter saklar; ortak önekle başlayan kelimeler üst dalları paylaşır. Arama hızı kelime sayısından tamamen bağımsızdır.',
          bullets: [
            'Zaman karmaşıklığı: <strong>O(L)</strong> (L = aranan kelimenin uzunluğu).',
            'Kullanım: <strong>Autocomplete</strong>, sözlük arama, IP yönlendirme.',
            'Dezavantaj: Her düğüm alfabe kadar işaretçi tuttuğu için bellek maliyeti yüksektir. Kelime sonuna <strong>*</strong> koy!'
          ],
          pseudocode: {
            title: 'Trie Ekleme & Arama Pseudocode',
            code: `Trie_Insert(root, word):
  curr = root
  for each char c in word:
    if curr.children[c] == NULL:
      curr.children[c] = new TrieNode()
    curr = curr.children[c]
  curr.isEndOfWord = true

Trie_Search(root, word):
  curr = root
  for each char c in word:
    if curr.children[c] == NULL: return false
    curr = curr.children[c]
  return curr.isEndOfWord`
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
          title: 'Komşuluk Matrisi vs Komşuluk Listesi',
          lead: 'Bir grafı bellekte iki ana yolla saklarız. Graf yoğun (bol kenarlı) mı yoksa seyrek (az kenarlı) mı olduğuna göre seçim değişir.',
          bullets: [
            '<strong>Komşuluk Matrisi:</strong> Bellek <strong>O(V²)</strong> · Kenar kontrolü <strong>O(1)</strong> · Yoğun graflar.',
            '<strong>Komşuluk Listesi:</strong> Bellek <strong>O(V + E)</strong> · Komşu gezme hızlı · Seyrek graflar.',
            '<strong>Tokalaşma Lemması:</strong> Yönsüz grafta tüm dereceler toplamı <strong>2|E|</strong> eder.'
          ],
          visual: 'graph-rep'
        },
        {
          tag: 'Özel Graf',
          title: 'İki Parçalı (Bipartite) Graf Testi',
          lead: 'Düğümleri iki ayrı renge boyayıp hiçbir kenarın aynı renkteki iki düğümü birleştirmemesini sağlayabiliyorsak graf iki parçalıdır.',
          bullets: [
            'Altın kural: 2 renk yeterlidir <strong>⇔ tek uzunluklu çevrim (3, 5, ... kenarlı döngü) yoktur</strong>.',
            'Test yöntemi: <strong>BFS</strong> ile katman katman 2 renge boya; komşuyla aynı renk çakışırsa Bipartite değildir.',
            'Euler = her <strong>kenardan</strong> 1 kez · Hamilton = her <strong>düğümden</strong> 1 kez.'
          ],
          visual: 'bipartite'
        },
        {
          tag: 'Renklendirme',
          title: 'Welch-Powell Graf Renklendirme',
          lead: 'Ders/sınav çakışması gibi problemlerde en az renk sayısını bulmak için dereceleri büyükten küçüğe dizerek boyarız.',
          bullets: [
            '1) Düğümleri <strong>derecesi büyükten küçüğe</strong> sırala.',
            '2) İlk düğüme <strong>Renk 1</strong> ver; sırayla ona <strong>komşu olmayanlara</strong> da Renk 1 ver.',
            '3) Boyanmamış en yüksek dereceli düğümle <strong>Renk 2</strong>\'ye geç ve bitene kadar tekrarla.'
          ],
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
          title: 'BFS — Katman Katman Yayılma',
          lead: 'Breadth-First Search bir kuyruk (FIFO) kullanarak başlangıç düğümünden dalga dalga dışarı doğru yayılır.',
          bullets: [
            'Veri yapısı: <strong>Kuyruk (Queue — FIFO)</strong>.',
            'Ağırlıksız grafta <strong>en kısa yolu (en az kenar)</strong> garanti eder.',
            'Örnek izleme: A girer → komşuları B, C kuyruğa girer → B çıkar, D, E girer → C çıkar, F girer.'
          ],
          pseudocode: {
            title: 'BFS Pseudocode (Kuyruk ile)',
            code: `BFS(G, start):
  visited[start] = true
  Q.enqueue(start)
  while Q is not empty:
    u = Q.dequeue()
    print(u)
    for each neighbor v of u:
      if not visited[v]:
        visited[v] = true
        Q.enqueue(v)`
          },
          visual: 'bfs-anim'
        },
        {
          tag: 'DFS · Yığın',
          title: 'DFS — Dal Sonuna İn & Geri Dön',
          lead: 'Depth-First Search bir yığın (LIFO) veya özyineleme kullanarak gidebildiği kadar derine iner, çıkmaza gelince geri döner.',
          bullets: [
            'Veri yapısı: <strong>Yığın (Stack — LIFO) / Özyineleme</strong>.',
            'Kullanım: <strong>Çevrim (cycle) tespiti</strong>, bağlantılı bileşenler, topolojik sıralama.',
            'Eşit öncelikli komşularda aksi yoksa <strong>alfabetik / küçükten büyüğe</strong> seç.'
          ],
          pseudocode: {
            title: 'DFS Pseudocode (Özyineleme ile)',
            code: `DFS(G, u):
  visited[u] = true
  print(u)
  for each neighbor v of u:
    if not visited[v]:
      DFS(G, v)`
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
          title: 'Dijkstra & Gevşetme (Relaxation)',
          lead: 'Dijkstra ağırlıklı grafta başlangıçtan tüm düğümlere en kısa yolu bulur. Her adımda en yakın ziyaret edilmemiş düğümü seçip komşularını günceller.',
          bullets: [
            'Başlangıç: <strong>d[A] = 0</strong>, diğer tüm düğümler <strong>∞</strong>.',
            'Gevşetme kuralı: <strong>d[u] + w(u, v) < d[v]</strong> ise mesafeyi güncelle ve <strong>prev[v] = u</strong> yaz.',
            'Seçilen düğüm bir kez <strong>visited</strong> olunca mesafesi kesinleşir.'
          ],
          pseudocode: {
            title: 'Dijkstra Pseudocode',
            code: `Dijkstra(G, start):
  for each v in G:
    dist[v] = INFINITY; prev[v] = NULL; visited[v] = false
  dist[start] = 0

  repeat |V| times:
    u = ziyaret edilmemiş en küçük dist[u]
    visited[u] = true
    for each neighbor v of u (not visited):
      if dist[u] + weight(u, v) < dist[v]:
        dist[v] = dist[u] + weight(u, v)
        prev[v] = u`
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
          visual: 'dijkstra-table'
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
          tag: 'Önbilgi · Yapıtaşı',
          title: 'Kapsayan Ağaç, V − 1 Kuralı & Union-Find',
          lead: 'Prim ve Kruskal\'a geçmeden MST\'nin neden hep V − 1 kenar olduğunu ve çevrimin nasıl yakalandığını görelim.',
          bullets: [
            '<strong>Kapsayan Ağaç (Spanning Tree):</strong> Tüm V düğümü tek parça bağlayan ama <strong>hiç çevrim olmayan</strong> ağaçtır.',
            '<strong>Neden V − 1 kenar?</strong> V noktayı çevrim yapmadan bağlamanın en az ve tam kenar sayısı her zaman <strong>V − 1</strong>\'dir.',
            '<strong>Union-Find:</strong> İki düğüm zaten aynı parçada mı kontrol eder; aynıysa yeni kenar çevrim demektir!'
          ],
          visual: 'mst-prereq'
        },
        {
          tag: 'MST · Prim',
          title: 'Prim — Tek Düğümden Büyüyen Ağaç',
          lead: 'Minimum Kapsayan Ağaç (MST), tüm V düğümü çevrimsiz ve en düşük toplam maliyetle bağlar. Prim tek bir düğümden başlayıp dışarıya en ucuz kenarı seçerek büyür.',
          bullets: [
            'MST daima tam <strong>V − 1 kenar</strong> içerir ve asla çevrim oluşturmaz.',
            'Prim her adımda mevcut ağaçtan dışarıdaki düğümlere giden <strong>en küçük ağırlıklı</strong> kenarı alır.',
            'Yoğun graflarda çok etkilidir (<strong>O(V²)</strong> veya Min-Heap ile <strong>O(E log V)</strong>).'
          ],
          visual: 'mst-prim'
        },
        {
          tag: 'MST · Kruskal',
          title: 'Kruskal — Kenarları Sırala, Çevrimi Atla',
          lead: 'Kruskal düğümden değil kenarlardan gider: tüm kenarları küçükten büyüğe dizer ve çevrim oluşturmayan en ucuz kenarları sırayla toplar.',
          bullets: [
            '1) Tüm kenarları ağırlığına göre küçükten büyüğe sırala.',
            '2) <strong>Union-Find</strong> ile uçların farklı kümelerde olduğundan emin ol (aynı kümedeyse çevrim → ATLA).',
            '3) <strong>V − 1</strong> kenara ulaşınca dur · Seyrek graflarda çok etkilidir (<strong>O(E log E)</strong>).'
          ],
          pseudocode: {
            title: 'Kruskal Pseudocode (Union-Find ile)',
            code: `Kruskal(G):
  MST = {}
  kenarları ağırlığa göre küçükten büyüğe sırala
  for each edge (u, v, w):
    if findSet(u) != findSet(v):   // çevrim oluşturmuyorsa
      MST.add((u, v, w))
      unionSet(u, v)
    if |MST| == |V| - 1: break
  return MST`
          },
          visual: 'mst-kruskal'
        },
        {
          tag: 'Özet Ayrım',
          title: 'Prim vs Kruskal Tek Bakışta',
          lead: 'İkisi de açgözlü (greedy) yaklaşımla aynı minimum toplam maliyeti üretir; farkları büyüme biçimindedir.',
          bullets: [
            '<strong>Prim:</strong> Bağlı tek ağaç olarak büyür → <strong>Yoğun graf</strong>.',
            '<strong>Kruskal:</strong> Bağımsız parçalar (orman) zamanla birleşir → <strong>Seyrek graf</strong>.',
            'Sınavda kenar ağırlıkları eşitse farklı geçerli MST\'ler çıkabilir ama toplam ağırlık daima aynıdır.'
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
          tag: 'Önbilgi · Yapıtaşı',
          title: 'Mod Alma, Çakışma & Tam İkili Ağaç',
          lead: 'Hash ve Heap\'in temelinde 3 küçük kavram yatar: bölmeden kalanla indeks bulma, aynı hücreye düşme ve boşluksuz ağaç dizilimi.',
          bullets: [
            '<strong>Mod (k mod m):</strong> k\'nin tablo boyutu m\'ye bölümünden kalandır (ör. 15 mod 7 = <strong>1</strong> → 1. hücre).',
            '<strong>Çakışma (Collision):</strong> Farklı iki anahtarın aynı indekse düşmesidir (ör. 15 ve 22 → ikisi de 1).',
            '<strong>Tam İkili Ağaç:</strong> Üstten alta, soldan sağa boşluksuz dolar; Heap bu yüzden diziye (2i+1, 2i+2) sığar.'
          ],
          visual: 'hash-heap-prereq'
        },
        {
          tag: 'Hash Tablosu',
          title: 'O(1) Erişim & Çakışma (Collision)',
          lead: 'Hash fonksiyonu anahtarı doğrudan bir dizi indeksine çevirir. İki farklı anahtar aynı hücreye düşerse çakışma oluşur ve iki ana yöntemle çözülür.',
          bullets: [
            '<strong>Separate Chaining:</strong> Aynı hücreye düşenler o indekste bir <strong>bağlı listeye</strong> eklenir.',
            '<strong>Open Addressing:</strong> Tabloda sonraki boş hücre aranır — Linear (h+i), Quadratic (h+i²), Double Hashing.',
            'Ortalama erişim <strong>O(1)</strong>; kötü hash / aşırı dolulukta en kötü durum <strong>O(n)</strong>.'
          ],
          visual: 'hash-anim'
        },
        {
          tag: 'Heap Yapısı',
          title: 'Min-Heap & Öncelik Kuyruğu',
          lead: 'Heap tam ikili ağaçtır; Min-Heap\'te her ebeveyn çocuklarından küçüktür. En öncelikli elemanı anında verir.',
          bullets: [
            'Kök okuma: <strong>O(1)</strong> · Ekleme (yukarı süzme / bubble-up): <strong>O(log n)</strong> · Silme: <strong>O(log n)</strong>.',
            'Dizi temsili: çocukları <strong>2i + 1</strong> ve <strong>2i + 2</strong>, ebeveyn <strong>⌊(i−1)/2⌋</strong>.',
            'Kullanım: <strong>Acil servis / CPU zamanlayıcı</strong>, Dijkstra ve Prim hızlandırma.'
          ],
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
