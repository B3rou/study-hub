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
      scenes: [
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
          visual: 'avl-rr'
        },
        {
          tag: 'Rotasyon 3–4/4 · LR & RL',
          title: 'Zikzak (LR / RL) → Çift Rotasyon',
          lead: 'Ekleme içe doğru zikzak yaparsa tek dönüş yetmez. Önce çocuğu düzleştirir, sonra kökü ters yöne çeviririz.',
          bullets: [
            '<strong>LR:</strong> Önce sol çocuğa <strong>Sola</strong> (düzleştir) → sonra köke <strong>Sağa</strong>.',
            '<strong>RL:</strong> Önce sağ çocuğa <strong>Sağa</strong> (düzleştir) → sonra köke <strong>Sola</strong>.',
            'İki hamlenin sonunda yine <strong>ortanca değer (20)</strong> köke oturur.'
          ],
          visual: 'avl-lr'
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
      scenes: [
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
          visual: 'trie-build'
        }
      ]
    },
    {
      lessonId: 'bil211-2-1',
      shortTitle: 'Graf Temelleri',
      moduleLabel: 'Graf Temelleri',
      scenes: [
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
      scenes: [
        {
          tag: 'BFS · Kuyruk',
          title: 'BFS — Katman Katman Yayılma',
          lead: 'Breadth-First Search bir kuyruk (FIFO) kullanarak başlangıç düğümünden dalga dalga dışarı doğru yayılır.',
          bullets: [
            'Veri yapısı: <strong>Kuyruk (Queue — FIFO)</strong>.',
            'Ağırlıksız grafta <strong>en kısa yolu (en az kenar)</strong> garanti eder.',
            'Örnek izleme: A girer → komşuları B, C kuyruğa girer → B çıkar, D, E girer → C çıkar, F girer.'
          ],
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
      scenes: [
        {
          tag: 'En Kısa Yol',
          title: 'Dijkstra & Gevşetme (Relaxation)',
          lead: 'Dijkstra ağırlıklı grafta başlangıçtan tüm düğümlere en kısa yolu bulur. Her adımda en yakın ziyaret edilmemiş düğümü seçip komşularını günceller.',
          bullets: [
            'Başlangıç: <strong>d[A] = 0</strong>, diğer tüm düğümler <strong>∞</strong>.',
            'Gevşetme kuralı: <strong>d[u] + w(u, v) < d[v]</strong> ise mesafeyi güncelle ve <strong>prev[v] = u</strong> yaz.',
            'Seçilen düğüm bir kez <strong>visited</strong> olunca mesafesi kesinleşir.'
          ],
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
      scenes: [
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
      scenes: [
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
