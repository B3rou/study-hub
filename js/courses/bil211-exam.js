/**
 * BIL211 — Veri Yapıları ve Algoritmalar - Final: Klasik Sınav Simülatörü (Set A & Set B)
 */
window.BIL211_EXAM = {
  disclaimer:
    'Bu bölümdeki sorular ve çözümler yapay zeka desteğiyle hazırlanmıştır. Bir çözümde hata olduğunu düşünüyorsan lütfen ayrıca kontrol et.',
  sets: [
    {
      id: 'set-a',
      title: 'Set A — 1. Tur (50 Dk Klasik Final Provası)',
      subtitle: 'Klasik yazılı final formatına birebir uygun 6 soruluk ana prova seti.',
      questions: [
        {
          id: 'ba-1',
          topic: 'AVL Ağacı Çizimi (RR & RL)',
          lessonId: 'bil211-1-1',
          question:
            'Boş bir AVL ağacına sırasıyla <code>10, 20, 30, 50, 40</code> değerlerini ekleyin. Her dengesizlikte <strong>rotasyon türünü (LL/RR/LR/RL)</strong> belirterek ağacın son halini çizin.',
          solution: `
            <p>1) <code>10, 20, 30</code>: 10'da <strong>RR dengesizliği</strong> → Tek Sola Rotasyon → kök <strong>20</strong> (sol 10, sağ 30).<br>
            2) <code>50</code>: 30'un sağına eklenir (dengeli).<br>
            3) <code>40</code>: 50'nin soluna eklenir → 30'da $BF(30) = -2$, $BF(50) = +1$ $\\implies$ <strong>RL (Sağ–Sol) dengesizliği</strong>.<br>
            4) <strong>Çift Rotasyon (50'ye Sağa, 30'a Sola):</strong> 40 yeni alt-kök olur (sol 30, sağ 50).</p>
            <p><strong>Son Ağaç:</strong> Kök <strong>20</strong> → Sol: <strong>10</strong>, Sağ: <strong>40</strong> (40'ın solu <strong>30</strong>, sağı <strong>50</strong>). <em>Inorder: 10, 20, 30, 40, 50.</em></p>
          `
        },
        {
          id: 'ba-2',
          topic: 'Trie & Red-Black Kavramsal',
          lessonId: 'bil211-1-2',
          question:
            'a) <strong>Trie (Önek Ağacı)</strong> nedir? <code>{"to", "tea", "ted", "ten"}</code> kelimeleri için Trie ağacını çizin.<br>b) Sık ekleme/silme yapılan bir sistemde <strong>AVL</strong> yerine neden <strong>Red-Black Tree</strong> tercih edilir?',
          solution: `
            <p><strong>a) Trie:</strong> Ortak öneki paylaşan kelimeleri karakter karakter dallandıran ve aramayı $O(L)$ sürede yapan ağaçtır.<br>
            Çizim: Kök → <code>t</code> → dallar: <code>o*</code> ve <code>e</code>; <code>e</code> altında üç dal: <code>a*</code>, <code>d*</code>, <code>n*</code>.</p>
            <p><strong>b) AVL vs Red-Black:</strong> Red-Black ağacı AVL kadar katı yükseklik dengesi zorlamadığı için ekleme ve silme sırasında <strong>daha az rotasyon</strong> yapar; bu nedenle yazma yoğun işlerde daha hızlıdır.</p>
          `
        },
        {
          id: 'ba-3',
          topic: 'BFS & DFS İzleme + Pseudocode',
          lessonId: 'bil211-3-1',
          question:
            'Komşuluk listesi <code>1:[2,3], 2:[1,4,5], 3:[1,5], 4:[2], 5:[2,3]</code> olan grafta <code>1</code>\'den başlayarak (küçükten büyüğe):<br>a) <strong>BFS</strong> ve <strong>DFS</strong> ziyaret sırasını yazın.<br>b) <strong>DFS</strong> algoritmasının kabaca pseudocode\'unu yazın.',
          solution: `
            <p><strong>a)</strong> BFS (Kuyruk): <code>1 → 2 → 3 → 4 → 5</code> · DFS (Özyineleme): <code>1 → 2 → 4 → 5 → 3</code>.</p>
            <p><strong>b) DFS Pseudocode:</strong></p>
            <pre class="pseudo-code">DFS(G, u):
  visited[u] = true
  print(u)
  for each neighbor v of u:
    if not visited[v]:
      DFS(G, v)</pre>
          `
        },
        {
          id: 'ba-4',
          topic: 'Dijkstra En Kısa Yol Tablosu',
          lessonId: 'bil211-4-1',
          question:
            'Yönsüz ağırlıklı kenarlar: <code>(A-B: 2), (A-C: 5), (B-C: 1), (B-D: 7), (C-D: 3)</code>. <strong>Dijkstra</strong> algoritmasıyla <code>A</code>\'dan tüm düğümlere en kısa mesafeleri adım adım bulun ve <code>A → D</code> rotasını yazın.',
          solution: `
            <p>1) <strong>A (0):</strong> $d[B]=2$ (A), $d[C]=5$ (A).<br>
            2) <strong>B (2):</strong> $d[C]=\\min(5, 2+1)=3$ (B), $d[D]=2+7=9$ (B).<br>
            3) <strong>C (3):</strong> $d[D]=\\min(9, 3+3)=6$ (C).<br>
            4) <strong>D (6):</strong> bitti.</p>
            <p><strong>Sonuç:</strong> $A:0,\\; B:2,\\; C:3,\\; D:6$ · <strong>A→D Rotası:</strong> <code>A → B → C → D</code> (maliyet = <strong>6</strong>).</p>
          `
        },
        {
          id: 'ba-5',
          topic: 'Kruskal / Prim MST',
          lessonId: 'bil211-4-2',
          question:
            'Kenarları <code>(A-B: 3), (A-C: 1), (B-C: 2), (B-D: 4), (C-D: 5)</code> olan grafta <strong>Kruskal</strong> algoritmasıyla Minimum Kapsayan Ağacı (MST) kurun ve toplam maliyetini hesaplayın.',
          solution: `
            <p>Sıralı kenarlar: <code>(A-C:1), (B-C:2), (A-B:3), (B-D:4), (C-D:5)</code>.<br>
            • <code>(A-C: 1)</code> ekle.<br>
            • <code>(B-C: 2)</code> ekle.<br>
            • <code>(A-B: 3)</code> A-C-B çevrimi oluşturur → <strong>ATLA</strong>!<br>
            • <code>(B-D: 4)</code> ekle (3 kenar tamamlandı).</p>
            <p><strong>Toplam MST Maliyeti:</strong> $1 + 2 + 4 = \\mathbf{7}$.</p>
          `
        },
        {
          id: 'ba-6',
          topic: 'Doğru Veri Yapısı Seçimi & Hash',
          lessonId: 'bil211-5-1',
          question:
            'a) <strong>Hash Tablosunda</strong> çakışma (collision) nedir? İki temel çözüm yöntemini kısaca açıklayın.<br>b) Seyrek bir ulaşım ağı grafında <strong>Komşuluk Matrisi</strong> yerine neden <strong>Komşuluk Listesi</strong> tercih edilir?',
          solution: `
            <p><strong>a)</strong> İki farklı anahtarın hash fonksiyonu sonucu aynı indekse düşmesine <strong>çakışma</strong> denir. Çözümler: (1) <em>Separate Chaining</em> (aynı hücrede bağlı liste tutma), (2) <em>Open Addressing</em> (Linear/Quadratic Probing veya Double Hashing ile boş hücre arama).</p>
            <p><strong>b)</strong> Seyrek graflarda kenar sayısı az olduğundan Komşuluk Listesi $O(V + E)$ bellek kullanır; Komşuluk Matrisi ise $O(V^2)$ bellek harcayarak çoğu sıfır olan gereksiz yer kaplar.</p>
          `
        }
      ]
    },
    {
      id: 'set-b',
      title: 'Set B — 2. Tur (Farklı Örneklerle Klasik Prova)',
      subtitle: 'Farklı AVL dizisi (LL + LR), Bipartite/Welch-Powell, BFS Pseudocode, Dijkstra ve Prim ile 2. tur.',
      questions: [
        {
          id: 'bb-1',
          topic: 'AVL Ağacı Çizimi (LL & LR)',
          lessonId: 'bil211-1-1',
          question:
            'Boş bir AVL ağacına sırasıyla <code>40, 30, 20, 10, 15</code> ekleyin. Oluşan her dengesizliği (LL/RR/LR/RL) ve rotasyon sonrası ağacın son halini yazın.',
          solution: `
            <p>1) <code>40, 30, 20</code>: 40'ta <strong>LL dengesizliği</strong> → Tek Sağa Rotasyon → kök <strong>30</strong> (sol 20, sağ 40).<br>
            2) <code>10</code>: 20'nin soluna eklenir (dengeli).<br>
            3) <code>15</code>: 10'un sağına eklenir → 20'de $BF(20) = +2$, $BF(10) = -1$ $\\implies$ <strong>LR dengesizliği</strong>.<br>
            4) <strong>Çift Rotasyon (10'a Sola, 20'ye Sağa):</strong> 15 yeni alt-kök olur (sol 10, sağ 20).</p>
            <p><strong>Son Ağaç:</strong> Kök <strong>30</strong> → Sol: <strong>15</strong> (solu 10, sağı 20), Sağ: <strong>40</strong>. <em>Inorder: 10, 15, 20, 30, 40.</em></p>
          `
        },
        {
          id: 'bb-2',
          topic: 'Bipartite & Welch-Powell',
          lessonId: 'bil211-2-1',
          question:
            'a) Bir grafın <strong>iki parçalı (bipartite)</strong> olma şartı nedir?<br>b) Sınav çakışma grafında <strong>Welch-Powell</strong> algoritmasının temel adımlarını 2 cümlede özetleyin.',
          solution: `
            <p><strong>a)</strong> Düğümlerin komşular farklı kümede kalacak şekilde 2 renge boyanabilmesidir; bu şart grafın <strong>tek uzunluklu çevrim içermemesine</strong> denktir.</p>
            <p><strong>b)</strong> Düğümler derecesi büyükten küçüğe sıralanır; sırayla boyanmamış ilk düğüme yeni bir renk atanıp ona komşu olmayan diğer düğümler de aynı renkle boyanarak devam edilir.</p>
          `
        },
        {
          id: 'bb-3',
          topic: 'BFS Pseudocode & Kullanım',
          lessonId: 'bil211-3-1',
          question:
            '<strong>BFS</strong> algoritmasının kabaca pseudocode\'unu yazın ve ağırlıksız bir grafta neden en kısa yolu bulduğunu 1 cümleyle açıklayın.',
          solution: `
            <pre class="pseudo-code">BFS(G, s):
  visited[s] = true; enqueue(Q, s)
  while Q is not empty:
    u = dequeue(Q); print(u)
    for each neighbor v of u:
      if not visited[v]:
        visited[v] = true; enqueue(Q, v)</pre>
            <p>Kuyruk (FIFO) yapısı sayesinde başlangıçtan 1, 2, 3 kenar uzaklıktaki düğümleri katman katman ziyaret ettiği için hedefe ulaştığı ilk yol en az kenarlı yoldur.</p>
          `
        },
        {
          id: 'bb-4',
          topic: 'Dijkstra & Negatif Kenar',
          lessonId: 'bil211-4-1',
          question:
            'Kenarları <code>(S-A: 6), (S-B: 2), (B-A: 3), (A-T: 1), (B-T: 8)</code> olan yönlü grafta <strong>Dijkstra</strong> ile <code>S → T</code> en kısa mesafesini bulun. Kenarlardan biri $-2$ olsaydı Dijkstra kullanabilir miydik?',
          solution: `
            <p>1) <strong>S (0):</strong> $d[A]=6$, $d[B]=2$.<br>
            2) <strong>B (2):</strong> $d[A]=\\min(6, 2+3)=5$ (B), $d[T]=2+8=10$ (B).<br>
            3) <strong>A (5):</strong> $d[T]=\\min(10, 5+1)=6$ (A).<br>
            4) <strong>T (6):</strong> bitti. <strong>En kısa yol:</strong> <code>S → B → A → T</code> (maliyet = <strong>6</strong>).</p>
            <p>Negatif ağırlıklı kenar olsaydı <strong>Dijkstra kullanamazdık</strong> (Bellman-Ford gerekirdi).</p>
          `
        },
        {
          id: 'bb-5',
          topic: 'Prim ile MST',
          lessonId: 'bil211-4-2',
          question:
            'Kenarları <code>(A-B: 2), (A-D: 6), (B-C: 3), (B-D: 8), (C-D: 1)</code> olan grafta <code>A</code> düğümünden başlayarak <strong>Prim</strong> algoritmasıyla MST kenarlarını ve toplam maliyetini bulun.',
          solution: `
            <p>• <code>{A}</code> → en ucuz kenar <code>(A-B: 2)</code> → <code>{A, B}</code>.<br>
            • <code>{A, B}</code> → en ucuz kenar <code>(B-C: 3)</code> → <code>{A, B, C}</code>.<br>
            • <code>{A, B, C}</code> → en ucuz kenar <code>(C-D: 1)</code> → <code>{A, B, C, D}</code>.</p>
            <p><strong>Toplam MST Maliyeti:</strong> $2 + 3 + 1 = \\mathbf{6}$.</p>
          `
        },
        {
          id: 'bb-6',
          topic: 'Veri Yapısı Karşılaştırması',
          lessonId: 'bil211-5-1',
          question:
            '<strong>Hash Table</strong>, <strong>AVL Tree</strong>, <strong>Trie</strong> ve <strong>Min-Heap</strong> veri yapılarının arama veya en küçük elemana erişim zaman karmaşıklıklarını ve 1\'er gerçek kullanım örneğini yazın.',
          solution: `
            <p>• <strong>Hash Table:</strong> Ortalama $O(1)$ arama (Örn: kullanıcı ID / önbellek).<br>
            • <strong>AVL Tree:</strong> Garanti $O(\\log n)$ sıralı arama (Örn: okuma yoğun sıralı indeks).<br>
            • <strong>Trie:</strong> $O(L)$ kelime/önek arama (Örn: otomatik tamamlama, sözlük).<br>
            • <strong>Min-Heap:</strong> $O(1)$ en küçük okuma, $O(\\log n)$ ekleme/çıkarma (Örn: öncelik kuyruğu, Dijkstra).</p>
          `
        }
      ]
    }
  ]
};
