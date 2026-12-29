/**
 * BIL211 — Veri Yapıları ve Algoritmalar - Final: Metin Konu Özetleri ("Konu Özeti" Sekmesi)
 */
window.BIL211_NOTES = {
  'bil211-1-1': `
    <h4>AVL Ağacı Nedir ve Neden Gerekir?</h4>
    <p>Standart bir İkili Arama Ağacına (BST) sıralı sayılar (ör. 10, 20, 30, 40) eklendiğinde ağaç tek bir dala uzayarak bağlı listeye dönüşür ve arama süresi $O(n)$'e düşer. <strong>AVL ağacı</strong>, her düğümde sol ve sağ alt ağaç yükseklikleri arasındaki farkın ($BF = h_{\\text{sol}} - h_{\\text{sağ}}$) yalnızca $\\{-1, 0, +1\\}$ olmasına izin vererek yüksekliği daima $O(\\log n)$ tutar.</p>

    <h4>4 Rotasyon Durumu (LL, RR, LR, RL)</h4>
    <p>Yeni düğüm eklendikten sonra eklenen düğümden köke doğru çıkılır ve $|BF| = 2$ olan <strong>ilk</strong> düğüm dengesiz düğüm olarak seçilir:</p>
    <p>• <strong>LL ($BF = +2$, sol çocuk $+1$ veya $0$):</strong> Düz sola eğilme $\\to$ Tek <strong>Sağa Rotasyon</strong>.<br>
    • <strong>RR ($BF = -2$, sağ çocuk $-1$ veya $0$):</strong> Düz sağa eğilme $\\to$ Tek <strong>Sola Rotasyon</strong>.<br>
    • <strong>LR ($BF = +2$, sol çocuk $-1$):</strong> Sol-Sağ zikzak $\\to$ Önce sol çocuğa <strong>Sola</strong>, sonra dengesiz düğüme <strong>Sağa</strong> rotasyon.<br>
    • <strong>RL ($BF = -2$, sağ çocuk $+1$):</strong> Sağ-Sol zikzak $\\to$ Önce sağ çocuğa <strong>Sağa</strong>, sonra dengesiz düğüme <strong>Sola</strong> rotasyon.</p>
  `,
  'bil211-1-2': `
    <h4>Red-Black ve 2-3 Ağaçları</h4>
    <p><strong>Red-Black Tree</strong>, AVL kadar katı yükseklik dengesi zorlamaz; bunun yerine 5 renk kuralıyla en uzun yolun en kısa yolun 2 katını geçmemesini sağlar. Bu sayede ekleme/silme sırasında AVL'den daha az rotasyon yapar (yazma yoğun sistemlerde tercih edilir; AVL ise okuma yoğun sistemlerde daha sığ olduğu için öndedir). <strong>2-3 Ağacı</strong> ise bir düğümde 1 veya 2 anahtar tutarak tüm yaprakları aynı seviyede tutan çok yollu dengeli ağaçtır.</p>

    <h4>Trie (Önek / Prefix Ağacı)</h4>
    <p><strong>Trie</strong>, metin/kelime saklamak için kullanılan özel bir ağaçtır. Kök boştur; kökten aşağı inen her kenar bir karakteri temsil eder ve kelime biten düğümler <code>isEndOfWord = true</code> ile işaretlenir. Ortak öneke sahip kelimeler (ör. <em>araba</em>, <em>arama</em>) aynı başlangıç yolunu paylaşır. Arama ve ekleme süresi ağaçtaki kelime sayısından bağımsız olarak <strong>$O(L)$</strong> ($L$: kelime uzunluğu) olduğundan otomatik tamamlama ve sözlük uygulamalarında kullanılır.</p>
  `,
  'bil211-2-1': `
    <h4>Graf Temsilleri: Matris vs Liste</h4>
    <p>Bir graf $G = (V, E)$ düğümler ($V$) ve kenarlardan ($E$) oluşur. <strong>Komşuluk Matrisi</strong> $V\\times V$ boyutunda olup $O(V^2)$ bellek kaplar ama $(u, v)$ kenarının varlığını $O(1)$ sürede yanıtlar (yoğun graflarda avantajlı). <strong>Komşuluk Listesi</strong> yalnızca mevcut kenarları tutar, $O(V + E)$ bellek kullanır ve seyrek graflarda çok daha verimlidir.</p>

    <h4>İki Parçalı Graf, Euler/Hamilton ve Renklendirme</h4>
    <p><strong>İki Parçalı (Bipartite) Graf:</strong> Düğümler iki ayrık kümeye ($U, V$) kenarlar yalnızca kümeler arasında olacak şekilde ayrılabiliyorsa iki parçalıdır; bu şart grafın <strong>tek uzunluklu çevrim içermemesine</strong> denktir ve BFS ile 2-renklendirme yapılarak test edilir. <strong>Welch-Powell</strong> algoritması düğümleri derecesine göre büyükten küçüğe sıralayıp komşularla çakışmayan en küçük rengi atayarak kromatik sayı için hızlı bir üst sınır (çizelgeleme çözümü) üretir.</p>
  `,
  'bil211-3-1': `
    <h4>BFS (Genişlik Öncelikli Arama)</h4>
    <p><strong>BFS</strong> bir <strong>Kuyruk (Queue — FIFO)</strong> kullanır. Başlangıç düğümünden başlayarak önce 1 adım uzaktaki tüm komşuları, sonra 2 adım uzaktakileri katman katman ziyaret eder. Bu özelliği sayesinde <strong>ağırlıksız graflarda en kısa yolu</strong> (en az kenar sayısını) ve iki parçalı graf testini doğrudan çözer.</p>

    <h4>DFS (Derinlik Öncelikli Arama)</h4>
    <p><strong>DFS</strong> bir <strong>Yığın (Stack — LIFO)</strong> veya özyineleme (recursion) kullanır. Seçtiği bir komşudan gidebildiği kadar derine iner, gidecek ziyaret edilmemiş komşu kalmayınca geri döner (backtracking). Çevrim tespiti, topolojik sıralama ve labirent/yol arama problemlerinde temel yöntemdir. Her iki algoritma da komşuluk listesinde $O(V + E)$, matriste $O(V^2)$ sürede çalışır.</p>
  `,
  'bil211-4-1': `
    <h4>Dijkstra Algoritması Mantığı</h4>
    <p><strong>Dijkstra</strong>, kenar ağırlıkları negatif olmayan bir grafta tek bir başlangıç düğümünden diğer tüm düğümlere olan <strong>en kısa (en düşük maliyetli) yolu</strong> bulur. Açgözlü (greedy) yaklaşım izler: her turda henüz kesinleşmemiş düğümler arasından mesafesi en küçük olan $u$ seçilir, kesinleşmiş işaretlenir ve tüm komşuları için $d[u] + w(u, v) < d[v]$ ise mesafe güncellenir (relaxation).</p>

    <h4>Neden Negatif Kenarda Çalışmaz?</h4>
    <p>Dijkstra bir düğümü "kesinleşti" diye işaretledikten sonra bir daha geri dönüp mesafesini güncellemez. Eğer ileride negatif ağırlıklı bir kenar üzerinden o düğüme daha ucuz bir yol geliyorsa Dijkstra bunu kaçırır; bu yüzden negatif kenarlı graflarda <strong>Bellman-Ford</strong> kullanılır.</p>
  `,
  'bil211-4-2': `
    <h4>Minimum Kapsayan Ağaç (MST)</h4>
    <p>Ağırlıklı, yönsüz ve bağlantılı bir grafta tüm $V$ düğümü çevrim oluşturmadan birbirine bağlayan ve toplam kenar ağırlığı en küçük olan alt ağaca <strong>Minimum Kapsayan Ağaç (MST)</strong> denir. Her zaman tam $V - 1$ kenar içerir.</p>

    <h4>Prim vs Kruskal</h4>
    <p><strong>Prim</strong> tek bir başlangıç düğümünden ağacı büyüterek ilerler; her adımda mevcut ağaçtan dışarıdaki ziyaret edilmemiş düğümlere giden en ucuz kenarı ekler. <strong>Kruskal</strong> ise tüm kenarları küçükten büyüğe sıralar ve çevrim oluşturmayan en küçük kenarları (bağımsız bileşenler halinde bile olsa) $V - 1$ kenar dolana kadar ekler.</p>
  `,
  'bil211-5-1': `
    <h4>Hash Tablosu ve Çakışma Çözümü</h4>
    <p><strong>Hash Tablosu</strong>, bir anahtarı $h(k) = k \\bmod m$ gibi bir hash fonksiyonuyla dizi indeksine çevirerek ortalama <strong>$O(1)$</strong> sürede erişim sağlar. İki farklı anahtar aynı indekse düşerse <strong>çakışma (collision)</strong> oluşur. İki temel çözüm vardır: <strong>Separate Chaining</strong> (aynı indekste bağlı liste tutma) ve <strong>Open Addressing</strong> (Linear/Quadratic Probing veya Double Hashing ile boş hücre arama).</p>

    <h4>Senaryoya Göre Doğru Veri Yapısı Seçimi</h4>
    <p>Sınavda bir problem senaryosu verilip en uygun veri yapısı sorulduğunda ana kriter operasyonların frekansıdır: hızlı anahtar arama $\\to$ <strong>Hash Table</strong>; sıralı veri + garantili $O(\\log n)$ $\\to$ <strong>AVL / Red-Black</strong>; kelime/önek arama $\\to$ <strong>Trie</strong>; en yüksek/düşük öncelikli elemanı çekme $\\to$ <strong>Heap</strong>; ilişkisel ağ / rota $\\to$ <strong>Graf (BFS/Dijkstra/MST)</strong>.</p>
  `
};
