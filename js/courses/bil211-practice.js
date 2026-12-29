/**
 * BIL211 — Veri Yapıları ve Algoritmalar - Final: Ders Bazlı Alıştırmalar ("Soru Çöz")
 */
window.BIL211_PRACTICE = {
  'bil211-1-1': [
    {
      id: 'bp-1-1-1',
      level: 'Temel',
      topic: 'AVL Tek Rotasyon (LL ve RR)',
      question:
        'Boş bir AVL ağacına sırasıyla <code>10, 20, 30</code> eklendiğinde oluşan dengesizliğin türünü (LL/RR/LR/RL) ve rotasyon sonrası ağacın son halini çizin.',
      solution: `
        <p><strong>1) Ekleme sonrası:</strong> 10 (kök) → sağında 20 → sağında 30. $BF(10) = 0 - 2 = -2$ (sağ-sağ düz çizgi $\\implies$ <strong>RR Dengesizliği</strong>).</p>
        <p><strong>2) Tek Sola Rotasyon (Left Rotate on 10):</strong> Ortanca değer <strong>20</strong> yeni kök olur; <strong>10</strong> sol çocuk, <strong>30</strong> sağ çocuk olur.</p>
        <p><em>Inorder kontrolü:</em> 10, 20, 30 (sıralı — doğru).</p>
      `
    },
    {
      id: 'bp-1-1-2',
      level: 'Sınav Kalıbı',
      topic: 'AVL Çift Rotasyon (LR ve RL)',
      question:
        'Boş bir AVL ağacına sırasıyla <code>30, 10, 20</code> eklendiğinde hangi dengesizlik oluşur? Adım adım çift rotasyonu gösterip son ağacı yazın.',
      solution: `
        <p><strong>1) Ekleme sonrası:</strong> 30 → solunda 10 → 10'un sağında 20. $BF(30) = +2$, $BF(10) = -1$ $\\implies$ <strong>LR (Sol–Sağ) Dengesizliği</strong>.</p>
        <p><strong>2) 1. Adım (10 üzerinde Sola Rotasyon):</strong> 20 yukarı çıkar, 10 onun sol çocuğu olur (şimdi 30–20–10 düz LL çizgisine döndü).</p>
        <p><strong>3) 2. Adım (30 üzerinde Sağa Rotasyon):</strong> <strong>20</strong> yeni kök, <strong>10</strong> sol çocuk, <strong>30</strong> sağ çocuk olur.</p>
      `
    },
    {
      id: 'bp-1-1-3',
      level: 'Sınav Kalıbı',
      topic: 'Çoklu AVL Ekleme Dizisi (LL/RR/LR/RL)',
      question:
        'Boş bir AVL ağacına sırasıyla <code>50, 20, 70, 10, 30, 25</code> eklendiğinde hangi adımda ve hangi düğümde dengesizlik oluşur? Son ağacın kökünü ve çocuklarını belirtin.',
      solution: `
        <p>• <code>50, 20, 70, 10, 30</code> eklendiğinde tüm düğümlerde $|BF| \\le 1$ (dengeli).</p>
        <p>• <code>25</code> (30'un soluna) eklenince: $BF(30) = +1$, $BF(20) = 1 - 2 = -1$, <strong>$BF(50) = 3 - 1 = +2$</strong> (ilk dengesiz düğüm: <strong>50</strong>). Sol çocuk 20'nin $BF(20) = -1 < 0$ olduğundan <strong>LR (Sol–Sağ) Dengesizliği</strong> oluşur!</p>
        <p>• <strong>Çift Rotasyon (20'ye Sola, 50'ye Sağa):</strong> <strong>30</strong> yeni kök olur; solunda <strong>20</strong> (çocukları: sol 10, sağ 25), sağında <strong>50</strong> (sağ çocuğu: 70) kalır.</p>
        <p><em>Inorder kontrolü:</em> 10, 20, 25, 30, 50, 70 (tam sıralı!).</p>
      `
    },
    {
      id: 'bp-1-1-4',
      level: 'Tuzak / Ayırt Edici',
      topic: 'AVL LeftRotate Pseudocode',
      question:
        'AVL ağacında <strong>RR dengesizliğini</strong> çözen <code>LeftRotate(z)</code> işleminin kabaca pseudocode\'unu yazın (alt ağaç <code>T2</code> bağlantısını unutmayın).',
      solution: `
        <pre class="pseudo-code">LeftRotate(z):
  y = z.right
  T2 = y.left
  y.left = z
  z.right = T2
  updateHeight(z)
  updateHeight(y)
  return y</pre>
        <p><em>Dikkat:</em> <code>T2</code> (y'nin eski sol alt ağacı) kaybolmamalı, aşağı inen <code>z</code>'nin yeni <strong>sağ</strong> çocuğu olmalıdır.</p>
      `
    }
  ],

  'bil211-1-2': [
    {
      id: 'bp-1-2-1',
      level: 'Temel',
      topic: 'AVL vs Red-Black Karşılaştırması',
      question:
        'AVL ağacı ile Red-Black (Kırmızı–Siyah) ağacı arasındaki 2 temel farkı yazın ve hangi iş yükünde hangisinin tercih edildiğini belirtin.',
      solution: `
        <p>1) <strong>Denge sıkılığı:</strong> AVL her düğümde $|h_L - h_R| \\le 1$ şartını zorlar (daha sığ ağaç); Red-Black ise yalnızca en uzun yolun en kısa yolun 2 katını geçmemesini sağlar.</p>
        <p>2) <strong>Rotasyon maliyeti &amp; Tercih:</strong> <strong>Arama/okuma ağırlıklı</strong> sistemlerde daha kısa yüksekliği nedeniyle <strong>AVL</strong>; <strong>sık ekleme/silme</strong> yapılan sistemlerde (ör. C++ <code>std::map</code>, Java <code>TreeMap</code>) daha az rotasyon yaptığı için <strong>Red-Black</strong> tercih edilir.</p>
      `
    },
    {
      id: 'bp-1-2-2',
      level: 'Sınav Kalıbı',
      topic: 'Trie Çizimi & Arama Karmaşıklığı',
      question:
        '<code>{"cat", "car", "cart", "dog"}</code> kelimeleri için bir <strong>Trie (Önek Ağacı)</strong> çizin, kelime sonlarını işaretleyin ve 1 milyon kelimelik bir Trie\'da <code>"cart"</code> kelimesini aramanın zaman karmaşıklığını açıklayın.',
      solution: `
        <p><strong>1) Çizim yapısı:</strong> Kökten iki dal ayrılır: <code>c</code> ve <code>d</code>.<br>
        • <code>c → a</code> düğümünden iki dal ayrılır: <code>t*</code> (<code>cat</code>) ve <code>r*</code> (<code>car</code>) → <code>r*</code> altında <code>t*</code> (<code>cart</code>).<br>
        • <code>d → o → g*</code> (<code>dog</code>).</p>
        <p><strong>2) Karmaşıklık:</strong> Trie\'da arama süresi toplam kelime sayısından ($n = 10^6$) bağımsız olarak yalnızca aranan kelimenin uzunluğuna ($L = 4$) bağlıdır: <strong>$O(L)$</strong>.</p>
      `
    },
    {
      id: 'bp-1-2-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Red-Black 5 Kural Kontrolü',
      question:
        'Bir Red-Black ağacında kökün sol çocuğu <strong>Kırmızı</strong> ve o sol çocuğun da sol çocuğu <strong>Kırmızı</strong> ise hangi kural ihlal edilir? Ayrıca kökten bir yaprağa 2 siyah, diğer yaprağa 3 siyah düğümle gidiliyorsa ne bozulur?',
      solution: `
        <p>1) <strong>4. Kural (Red Property)</strong> ihlal edilir: Kırmızı bir düğümün çocuğu kırmızı olamaz (art arda iki kırmızı düğüm yasaktır).</p>
        <p>2) <strong>5. Kural (Black-Height Property)</strong> ihlal edilir: Kökten tüm NULL yapraklara giden her yolda aynı sayıda siyah düğüm bulunmalıdır.</p>
      `
    },
    {
      id: 'bp-1-2-4',
      level: 'Sınav Kalıbı',
      topic: '2-3 Ağacı Temel Özellikleri',
      question:
        '<strong>2-3 Ağacı</strong> nedir? Standart BST\'den farkını ve 2-3 ağacında tüm yaprakların derinliği hakkında ne söylendiğini açıklayın.',
      solution: `
        <p><strong>2-3 Ağacı</strong>, her iç düğümün ya <strong>1 anahtar + 2 çocuk</strong> (2-düğüm) ya da <strong>2 anahtar + 3 çocuk</strong> (3-düğüm) içerdiği kendi kendini dengeleyen çok yollu arama ağacıdır.</p>
        <p>Standart BST\'den farklı olarak düğüm dolduğunda (3 anahtar olunca) ortanca anahtar yukarı gönderilerek bölünme (split) yapılır ve bu sayede <strong>tüm yapraklar her zaman aynı derinlikte</strong> kalır ($O(\\log n)$).</p>
      `
    }
  ],

  'bil211-2-1': [
    {
      id: 'bp-2-1-1',
      level: 'Temel',
      topic: 'Komşuluk Matrisi vs Listesi',
      question:
        '$V = 1000$ düğümlü ve yalnızca $E = 1500$ kenarlı bir sosyal ağ (seyrek graf) için <strong>Komşuluk Matrisi</strong> mi yoksa <strong>Komşuluk Listesi</strong> mi seçilmelidir? Bellek karmaşıklıklarıyla açıklayın.',
      solution: `
        <p><strong>Komşuluk Listesi</strong> seçilmelidir.</p>
        <p>• Komşuluk Matrisi $O(V^2) = 10^6$ hücre tutarak neredeyse tamamı sıfır olan büyük bellek harcar.<br>
        • Komşuluk Listesi ise yalnızca $O(V + E) \\approx 2500$ birim bellek kullanır ve her düğümün komşularını gezmek çok daha hızlıdır.</p>
      `
    },
    {
      id: 'bp-2-1-2',
      level: 'Sınav Kalıbı',
      topic: 'İki Parçalı (Bipartite) Graf Kontrolü',
      question:
        'Kenarları <code>(A-B), (B-C), (C-A)</code> olan bir üçgen grafı iki parçalı (bipartite) mıdır? Kenarları <code>(A-B), (B-C), (C-D), (D-A)</code> olan kare grafı iki parçalı mıdır? Neden?',
      solution: `
        <p>• <strong>Üçgen (3 kenarlı çevrim):</strong> İki parçalı <strong>DEĞİLDİR</strong>; çünkü <strong>tek uzunluklu çevrim</strong> içerir (A=Renk1, B=Renk2 dersek C hem A hem B\'ye komşu olduğu için 2 renkle boyanamaz).</p>
        <p>• <strong>Kare (4 kenarlı çevrim):</strong> İki parçalıdır (çift uzunluklu çevrim). Kümeler: $U = \\{A, C\\}$, $V = \\{B, D\\}$.</p>
      `
    },
    {
      id: 'bp-2-1-3',
      level: 'Sınav Kalıbı',
      topic: 'Welch-Powell Renklendirme',
      question:
        'Düğümlerin dereceleri $\\deg(A)=3,\\; \\deg(B)=2,\\; \\deg(C)=2,\\; \\deg(D)=1$ ve kenarlar <code>(A-B), (A-C), (A-D), (B-C)</code> olsun. <strong>Welch-Powell</strong> algoritmasıyla düğümleri renklendirin ve kaç renk gerektiğini yazın.',
      solution: `
        <p><strong>1) Büyükten küçüğe sıralama:</strong> A(3), B(2), C(2), D(1).</p>
        <p><strong>2) Renk 1:</strong> A → <strong>Renk 1</strong>. B, C, D hepsi A\'ya komşu olduğu için Renk 1 alamaz.<br>
        <strong>3) Renk 2:</strong> B → <strong>Renk 2</strong>. C, B\'ye komşu (alamaz); D, B\'ye komşu değil → D → <strong>Renk 2</strong>.<br>
        <strong>4) Renk 3:</strong> Kalan C → <strong>Renk 3</strong>.</p>
        <p><strong>Sonuç:</strong> 3 renk gerekir (A-B-C üçgeni nedeniyle alt sınır da 3\'tür).</p>
      `
    },
    {
      id: 'bp-2-1-4',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Tokalaşma Lemması & Euler Şartı',
      question:
        'Yönsüz bir grafta 6 düğümün dereceleri <code>2, 2, 3, 3, 4, 4</code> olarak verilsin. a) Grafta kaç kenar vardır? b) Bu grafta Euler devresi mi yoksa yalnızca Euler yolu mu vardır?',
      solution: `
        <p><strong>a)</strong> Tokalaşma Lemması: $\\sum \\deg(v) = 2+2+3+3+4+4 = 18 = 2|E| \\implies |E| = 9$ kenar.</p>
        <p><strong>b)</strong> Derecesi tek olan tam <strong>2 düğüm</strong> (3 ve 3) bulunduğundan graf bağlantılıysa <strong>Euler yolu vardır, Euler devresi yoktur</strong> (Euler devresi için tüm derecelerin çift olması gerekir).</p>
      `
    }
  ],

  'bil211-3-1': [
    {
      id: 'bp-3-1-1',
      level: 'Sınav Kalıbı',
      topic: 'BFS & DFS Ziyaret Sırası Çıkarma',
      question:
        'Komşuluk listesi: <code>A:[B,C], B:[A,D,E], C:[A,E,F], D:[B], E:[B,C], F:[C]</code> olan grafta <code>A</code> düğümünden başlayarak (alfabetik sırayla) <strong>BFS</strong> ve <strong>DFS</strong> ziyaret sırasını yazın.',
      solution: `
        <p><strong>BFS (Kuyruk — katman katman):</strong><br>
        Kuyruk: [A] → A çıkar, B,C girer → B çıkar, D,E girer → C çıkar, F girer (E zaten visited).<br>
        <strong>BFS Sırası:</strong> <code>A → B → C → D → E → F</code>.</p>
        <p><strong>DFS (Özyineleme — dal sonuna kadar):</strong><br>
        A → B → D (geri dön B) → E → C → F.<br>
        <strong>DFS Sırası:</strong> <code>A → B → D → E → C → F</code>.</p>
      `
    },
    {
      id: 'bp-3-1-2',
      level: 'Sınav Kalıbı',
      topic: 'BFS Pseudocode Yazımı',
      question:
        'Bir graf ve başlangıç düğümü verildiğinde <strong>BFS (Genişlik Öncelikli Arama)</strong> algoritmasının kabaca pseudocode\'unu yazın ve hangi temel veri yapısını kullandığını belirtin.',
      solution: `
        <p><strong>Kullanılan veri yapısı:</strong> Kuyruk (Queue — FIFO).</p>
        <pre class="pseudo-code">BFS(G, start):
  visited[start] = true
  Queue Q = empty
  Q.enqueue(start)
  while Q is not empty:
    u = Q.dequeue()
    print(u)
    for each neighbor v of u:
      if not visited[v]:
        visited[v] = true
        Q.enqueue(v)</pre>
      `
    },
    {
      id: 'bp-3-1-3',
      level: 'Temel',
      topic: 'BFS vs DFS Kullanım Alanı',
      question:
        'Ağırlıksız bir haritada A şehrinden B şehrine <strong>en az aktarma (en az kenar)</strong> ile ulaşmak için BFS mi DFS mi kullanılmalıdır? Neden?',
      solution: `
        <p><strong>BFS</strong> kullanılmalıdır. Çünkü BFS başlangıç düğümünden 1 adım, 2 adım, 3 adım uzaklıktaki düğümleri katman katman ziyaret ettiği için hedefe ulaştığı ilk yolun en az kenarlı (en kısa) yol olmasını garanti eder. DFS ise ilk bulduğu uzun bir daldan dolaşarak hedefe ulaşabilir.</p>
      `
    },
    {
      id: 'bp-3-1-4',
      level: 'Tuzak / Ayırt Edici',
      topic: 'BFS & DFS Zaman Karmaşıklığı',
      question:
        'BFS ve DFS algoritmalarının zaman karmaşıklığı graf <strong>Komşuluk Listesi</strong> ile tutulduğunda ve <strong>Komşuluk Matrisi</strong> ile tutulduğunda nasıl değişir?',
      solution: `
        <p>• <strong>Komşuluk Listesi:</strong> Her düğüm ve kenar en fazla sabit kez incelenir $\\implies$ <strong>$O(V + E)$</strong>.<br>
        • <strong>Komşuluk Matrisi:</strong> Her düğümün komşularını bulmak için tüm $V$ sütun taranır $\\implies$ <strong>$O(V^2)$</strong>.</p>
      `
    }
  ],

  'bil211-4-1': [
    {
      id: 'bp-4-1-1',
      level: 'Sınav Kalıbı',
      topic: 'Dijkstra Adım Adım Tablo & Rota',
      question:
        'Yönsüz ağırlıklı kenarlar: <code>(A-B: 4), (A-C: 2), (C-B: 1), (B-D: 5), (C-D: 8), (C-E: 10), (D-E: 2)</code>. <strong>Dijkstra</strong> algoritmasıyla <code>A</code>\'dan tüm düğümlere en kısa mesafeleri ve <code>A → E</code> rotasını bulun.',
      solution: `
        <p><strong>Başlangıç:</strong> $d[A]=0$, diğerleri $\\infty$.<br>
        1) <strong>A (0)</strong> seçilir: $d[B]=4$ (A), $d[C]=2$ (A).<br>
        2) <strong>C (2)</strong> seçilir: $d[B] = \\min(4, 2+1) = 3$ (C), $d[D]=2+8=10$ (C), $d[E]=2+10=12$ (C).<br>
        3) <strong>B (3)</strong> seçilir: $d[D] = \\min(10, 3+5) = 8$ (B).<br>
        4) <strong>D (8)</strong> seçilir: $d[E] = \\min(12, 8+2) = 10$ (D).<br>
        5) <strong>E (10)</strong> seçilir: bitti.</p>
        <p><strong>Sonuç:</strong> $A:0,\\; C:2,\\; B:3,\\; D:8,\\; E:10$ · <strong>En kısa A→E yolu:</strong> <code>A → C → B → D → E</code> (toplam maliyet = <strong>10</strong>).</p>
      `
    },
    {
      id: 'bp-4-1-2',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Dijkstra Negatif Kenar Tuzağı',
      question:
        'Dijkstra algoritması neden <strong>negatif ağırlıklı kenar</strong> içeren graflarda her zaman doğru çalışmaz? Kısaca açıklayıp alternatif algoritmanın adını yazın.',
      solution: `
        <p>Dijkstra açgözlü (greedy) bir algoritmadır: en küçük mesafeli düğümü ziyaret edildi (kesinleşti) diye işaretledikten sonra bir daha güncellemez. Negatif bir kenar üzerinden sonradan daha küçük maliyetli bir yol gelirse bu yolu kaçırır.</p>
        <p><strong>Alternatif:</strong> Negatif ağırlıklı kenarlar için <strong>Bellman-Ford</strong> algoritması kullanılır ($O(VE)$).</p>
      `
    },
    {
      id: 'bp-4-1-3',
      level: 'Sınav Kalıbı',
      topic: 'Dijkstra Gevşetme (Relaxation) Pseudocode',
      question:
        'Dijkstra algoritmasının ana döngüsünü ve gevşetme (relaxation) adımını kabaca pseudocode olarak yazın.',
      solution: `
        <pre class="pseudo-code">Dijkstra(G, s):
  dist[s] = 0; diğer tüm v için dist[v] = ∞
  tüm düğümler ziyaret edilene kadar:
    u = ziyaret edilmemiş en küçük dist[u] düğümü
    visited[u] = true
    for each komşu v of u:
      if dist[u] + w(u, v) &lt; dist[v]:
        dist[v] = dist[u] + w(u, v)
        prev[v] = u</pre>
      `
    }
  ],

  'bil211-4-2': [
    {
      id: 'bp-4-2-1',
      level: 'Sınav Kalıbı',
      topic: 'Kruskal ile MST Hesabı',
      question:
        'Kenarları <code>(A-B: 1), (B-C: 3), (A-C: 4), (B-D: 2), (C-D: 5)</code> olan 4 düğümlü grafta <strong>Kruskal</strong> algoritmasıyla seçilen kenarları sırasıyla yazın ve toplam MST maliyetini bulun.',
      solution: `
        <p><strong>1) Kenarları sırala:</strong> (A-B:1), (B-D:2), (B-C:3), (A-C:4), (C-D:5).</p>
        <p><strong>2) Çevrim kontrolüyle seç ($V - 1 = 3$ kenar gerekir):</strong><br>
        • <code>(A-B: 1)</code> → ekle.<br>
        • <code>(B-D: 2)</code> → ekle.<br>
        • <code>(B-C: 3)</code> → ekle (3 kenar tamamlandı! A-C ve C-D çevrim yaratacağı için atlanır).</p>
        <p><strong>Toplam MST Maliyeti:</strong> $1 + 2 + 3 = \\mathbf{6}$.</p>
      `
    },
    {
      id: 'bp-4-2-2',
      level: 'Sınav Kalıbı',
      topic: 'Prim ile MST Hesabı',
      question:
        'Yukarıdaki aynı grafta (<code>(A-B:1), (B-C:3), (A-C:4), (B-D:2), (C-D:5)</code>) <code>C</code> düğümünden başlayarak <strong>Prim</strong> algoritmasıyla kenar ekleme sırasını yazın.',
      solution: `
        <p>• Başlangıç: <code>{C}</code>. C\'den dışarıya en ucuz kenar: <code>(C-B: 3)</code> → <code>{C, B}</code>.<br>
        • <code>{C, B}</code>\'den dışarıya en ucuz kenar: <code>(B-A: 1)</code> → <code>{C, B, A}</code>.<br>
        • <code>{C, B, A}</code>\'dan dışarıya en ucuz kenar: <code>(B-D: 2)</code> → <code>{C, B, A, D}</code>.</p>
        <p><strong>Toplam MST Maliyeti:</strong> $3 + 1 + 2 = \\mathbf{6}$ (aynı MST maliyeti!).</p>
      `
    },
    {
      id: 'bp-4-2-3',
      level: 'Temel',
      topic: 'Dijkstra vs MST Farkı',
      question:
        '<strong>Dijkstra</strong> algoritmasının ürettiği ağaç ile <strong>Prim/Kruskal (MST)</strong> algoritmasının ürettiği ağaç arasındaki temel amaç farkı nedir?',
      solution: `
        <p>• <strong>Dijkstra:</strong> Belirli bir <strong>başlangıç düğümünden diğer her düğüme ayrı ayrı en kısa yolu</strong> minimize eder.<br>
        • <strong>MST (Prim/Kruskal):</strong> Tek bir başlangıç mesafesine bakmaz; tüm düğümleri bağlayan <strong>toplam kenar ağırlığını</strong> (ör. kablo döşeme maliyeti) minimize eder.</p>
      `
    }
  ],

  'bil211-5-1': [
    {
      id: 'bp-5-1-1',
      level: 'Sınav Kalıbı',
      topic: 'Hash Çakışma & Linear Probing',
      question:
        'Boyutu $m = 7$ olan bir Hash tablosuna $h(k) = k \\bmod 7$ fonksiyonu ve <strong>Linear Probing</strong> ile sırasıyla <code>10, 17, 24, 5</code> anahtarlarını yerleştirin.',
      solution: `
        <p>• <code>10</code>: $10 \\bmod 7 = 3 \\to$ indeks <strong>3</strong>.<br>
        • <code>17</code>: $17 \\bmod 7 = 3$ (çakışma!) $\\to$ indeks <strong>4</strong>.<br>
        • <code>24</code>: $24 \\bmod 7 = 3$ (3 ve 4 dolu!) $\\to$ indeks <strong>5</strong>.<br>
        • <code>5</code>: $5 \\bmod 7 = 5$ (dolu!) $\\to$ indeks <strong>6</strong>.</p>
        <p><em>Not:</em> Linear Probing art arda dolu bloklar oluşturarak <strong>birincil kümelenmeye (primary clustering)</strong> yol açabilir.</p>
      `
    },
    {
      id: 'bp-5-1-2',
      level: 'Sınav Kalıbı',
      topic: 'Senaryoya Göre Veri Yapısı Seçimi',
      question:
        'Aşağıdaki 4 senaryonun her biri için en uygun veri yapısını seçip 1 cümle gerekçe yazın:<br>a) Arama motorunda kullanıcı harf yazdıkça kelime önerisi (autocomplete)<br>b) Hastane acil servisinde en kritik hastayı anında çağırma<br>c) Kullanıcı ID\'si ile profil bilgisine ortalama $O(1)$ sürede erişme<br>d) Şehirler arası en ucuz fiber kablo ağı döşeme',
      solution: `
        <p><strong>a) Trie (Önek Ağacı):</strong> Ortak önekle kelime aramayı $O(L)$ sürede yapar.<br>
        <strong>b) Min/Max Heap (Priority Queue):</strong> En yüksek öncelikli elemanı $O(1)$ okur, $O(\\log n)$ sürede günceller.<br>
        <strong>c) Hash Table:</strong> Anahtar–değer eşlemesinde sıralama gerekmediğinde ortalama $O(1)$ erişim sağlar.<br>
        <strong>d) Graf + MST (Prim/Kruskal):</strong> Tüm düğümleri çevrimsiz ve en düşük toplam maliyetle bağlar.</p>
      `
    },
    {
      id: 'bp-5-1-3',
      level: 'Temel',
      topic: 'Min-Heap Ekleme & Karmaşıklık',
      question:
        '<strong>Min-Heap</strong> yapısında kök düğüm hangi elemanı tutar? Yeni eleman eklendiğinde denge nasıl sağlanır ve zaman karmaşıklığı nedir?',
      solution: `
        <p>Min-Heap\'te kök her zaman <strong>en küçük elemanı</strong> tutar (her ebeveyn $\\le$ çocukları).</p>
        <p>Yeni eleman tam ikili ağacın en son boş yaprağına eklenir ve ebeveyninden küçük olduğu sürece yukarı doğru yer değiştirilir (<strong>heapify-up / bubble-up</strong>). Yükseklik $\\log n$ olduğundan karmaşıklık <strong>$O(\\log n)$</strong>\'dir.</p>
      `
    }
  ]
};
