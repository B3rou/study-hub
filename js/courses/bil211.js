/**
 * BIL211 — Veri Yapıları ve Algoritmalar - Final
 * Doküman odaklı çalışma rotası: kısa özetler + satır içi görsel animasyon videoları + pseudocode + çizim pratiği.
 */
window.COURSE_BIL211 = {
  id: 'bil211',
  code: 'BIL211',
  shortTitle: 'Veri Yapıları - Final',
  title: 'BIL211 — Veri Yapıları ve Algoritmalar - Final',
  term: 'Final Hazırlık',
  description:
    'AVL rotasyonları (LL/RR/LR/RL), Red-Black/2-3/Trie, graf temsilleri, BFS/DFS, Dijkstra, Prim/Kruskal, Hash/Heap ve doğru veri yapısı seçimi için doküman + görsel animasyon odaklı klasik sınav rotası.',
  classroomUrl: 'https://classroom.google.com/',
  modules: [
    {
      id: 'bil211-pre',
      stepLabel: 'Başlangıç',
      title: 'Sınav Formatı & Çalışma Planı',
      priority: 'base',
      priorityLabel: 'Genel Bakış',
      lessons: [
        {
          id: 'bil211-pre-1',
          title: 'Bu Kursta Ne Var? (Doküman + Görsel Mod)',
          subtitle: 'Klasik yazılı finalde beklenen çizim, tablo, teorik karşılaştırma ve kabaca pseudocode becerilerini kısa sürede pekiştireceksin.',
          priority: 'base',
          priorityLabel: 'Hızlı Özet',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Bu ders <strong>doküman + satır içi kısa görsel video</strong> formatındadır: metni oku, ihtiyaç duyduğun yerde 2–6 dakikalık görsel animasyonu hemen o bölümün altında aç ve devam et.',
            'Klasik sınavda dil-özel kod yazımı değil; <strong>adım adım ağaç/graf çizimi</strong>, <strong>maliyet tablosu</strong>, <strong>teorik ayrım</strong> ve <strong>kabaca pseudocode</strong> sorulur.',
            'Toplam 7 kısa doküman + 28 alıştırma + 2 klasik sınav provası ile yaklaşık <strong>2,5–3 saatte</strong> tüm final konularını eksiksiz tarayabilirsin.'
          ],
          resources: [
            { name: 'Hafta 9–14 Teorik Ders Notları (AVL, Graflar, Dijkstra, MST, Veri Yapısı Seçimi)', tag: 'Teorik' },
            { name: 'Hafta 9–13 Lab Çalışmaları (AVL, BFS/DFS, İki Parçalı Graf, Dijkstra, Renklendirme)', tag: 'Lab' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div><strong>1. Blok — Dengeli Ağaçlar &amp; Trie:</strong> AVL (LL, RR, LR, RL çizimi), Red-Black 5 kuralı, 2-3 ağacı, Trie ($O(L)$).</div>
              <div><strong>2. Blok — Graf Temelleri &amp; Gezinme:</strong> Komşuluk Matrisi vs Listesi, Bipartite &amp; Welch-Powell, BFS (Kuyruk) &amp; DFS (Yığın/Özyineleme) + Pseudocode.</div>
              <div><strong>3. Blok — Ağırlıklı Graf Algoritmaları:</strong> Dijkstra en kısa yol tablosu + negatif kenar sınırı, Prim &amp; Kruskal (MST).</div>
              <div><strong>4. Blok — Hash, Heap &amp; Senaryo Seçimi:</strong> Çakışma çözümleri (Chaining vs Open Addressing), Min/Max Heap ve problem senaryosuna göre veri yapısı seçimi.</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'bil211-step-1',
      stepLabel: 'Adım 1',
      title: 'Dengeli Ağaçlar (AVL, Red-Black, 2-3) & Trie',
      priority: 'critical',
      priorityLabel: 'Kesin Çizim',
      lessons: [
        {
          id: 'bil211-1-1',
          title: 'AVL Ağaçları ve 4 Rotasyon (LL, RR, LR, RL)',
          subtitle: 'Denge faktörü hesabını, 4 rotasyon durumunu adım adım çizmeyi ve pseudocode mantığını kavrayacaksın.',
          priority: 'critical',
          priorityLabel: 'Kesin Çizim',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Her eklemeden sonra yeni eklenen düğümden <strong>yukarı doğru</strong> çık; $|BF| > 1$ olan <strong>ilk düğümde</strong> rotasyon yap.',
            '<strong>Üçlü kısayolu:</strong> Dengesizleşen 3 düğümde (ör. 10, 20, 30) hangi durum (LL/RR/LR/RL) olursa olsun <strong>ortanca değer (20) her zaman yeni kök</strong> olur.',
            '<strong>Sağlama:</strong> Her rotasyon sonrası ağacın <strong>Inorder (Sol–Kök–Sağ)</strong> çıktısı küçükten büyüğe sıralı kalmalıdır.'
          ],
          resources: [
            { name: '9. Hafta Ders Notu & Lab — AVL Denge Faktörü ve Rotasyonlar', tag: 'Teorik / Lab' }
          ],
          summary: `
            <h4>1. Denge Faktörü (Balance Factor)</h4>
            <p>Standart BST'ye sıralı veri eklendiğinde yükseklik $O(n)$'e bozulur. <strong>AVL ağacı</strong>, her düğümde sol ve sağ alt ağaç yükseklikleri farkının en fazla $1$ olmasını zorunlu kılar ve arama/ekleme/silme süresini tüm durumlarda <strong>$O(\\log n)$</strong> garantiler.</p>
            <div class="formula-box formula-stack">
              <div>$$BF(u) = h(\\text{sol}) - h(\\text{sağ}) \\in \\{-1, 0, +1\\}$$</div>
              <div><strong>LL ($BF = +2$, sol çocuk $\\ge 0$):</strong> Düz sola eğilme $\\to$ <strong>Tek Sağa Rotasyon (Right Rotate)</strong></div>
              <div><strong>RR ($BF = -2$, sağ çocuk $\\le 0$):</strong> Düz sağa eğilme $\\to$ <strong>Tek Sola Rotasyon (Left Rotate)</strong></div>
              <div><strong>LR ($BF = +2$, sol çocuk $< 0$):</strong> Zikzak $\\to$ Önce sol çocuğa <strong>Sola</strong>, sonra köke <strong>Sağa Rotasyon</strong></div>
              <div><strong>RL ($BF = -2$, sağ çocuk $> 0$):</strong> Zikzak $\\to$ Önce sağ çocuğa <strong>Sağa</strong>, sonra köke <strong>Sola Rotasyon</strong></div>
            </div>

            <div class="diagram-box">
              <svg viewBox="0 0 540 165" width="520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AVL LL ve LR Rotasyon Diyagramı">
                <text x="125" y="18" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">LL (Tek Sağa Rotasyon)</text>
                <line x1="80" y1="45" x2="52" y2="85" stroke="var(--border-strong)" stroke-width="1.8"/>
                <line x1="52" y1="85" x2="28" y2="125" stroke="var(--border-strong)" stroke-width="1.8"/>
                <circle cx="80" cy="45" r="14" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.6"/>
                <text x="80" y="49" text-anchor="middle" fill="var(--danger)" font-size="11" font-weight="700">30</text>
                <circle cx="52" cy="85" r="14" fill="var(--bg-page)" stroke="var(--primary)" stroke-width="1.6"/>
                <text x="52" y="89" text-anchor="middle" fill="var(--text-main)" font-size="11" font-weight="700">20</text>
                <circle cx="28" cy="125" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="28" y="129" text-anchor="middle" fill="var(--text-main)" font-size="11">10</text>
                <line x1="104" y1="85" x2="140" y2="85" stroke="var(--primary)" stroke-width="2"/>
                <polygon points="146,85 137,80 137,90" fill="var(--primary)"/>
                <line x1="195" y1="60" x2="165" y2="105" stroke="var(--border-strong)" stroke-width="1.8"/>
                <line x1="195" y1="60" x2="225" y2="105" stroke="var(--border-strong)" stroke-width="1.8"/>
                <circle cx="195" cy="60" r="14" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.6"/>
                <text x="195" y="64" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="700">20</text>
                <circle cx="165" cy="105" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="165" y="109" text-anchor="middle" fill="var(--text-main)" font-size="11">10</text>
                <circle cx="225" cy="105" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="225" y="109" text-anchor="middle" fill="var(--text-main)" font-size="11">30</text>
                <line x1="268" y1="15" x2="268" y2="152" stroke="var(--border)" stroke-width="1"/>
                <text x="405" y="18" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">LR (Çift: Sola → Sağa)</text>
                <line x1="345" y1="45" x2="312" y2="85" stroke="var(--border-strong)" stroke-width="1.8"/>
                <line x1="312" y1="85" x2="342" y2="125" stroke="var(--border-strong)" stroke-width="1.8"/>
                <circle cx="345" cy="45" r="14" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.6"/>
                <text x="345" y="49" text-anchor="middle" fill="var(--danger)" font-size="11" font-weight="700">30</text>
                <circle cx="312" cy="85" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="312" y="89" text-anchor="middle" fill="var(--text-main)" font-size="11">10</text>
                <circle cx="342" cy="125" r="14" fill="var(--bg-page)" stroke="var(--primary)" stroke-width="1.6"/>
                <text x="342" y="129" text-anchor="middle" fill="var(--text-main)" font-size="11" font-weight="700">20</text>
                <line x1="368" y1="85" x2="404" y2="85" stroke="var(--primary)" stroke-width="2"/>
                <polygon points="410,85 401,80 401,90" fill="var(--primary)"/>
                <line x1="468" y1="60" x2="438" y2="105" stroke="var(--border-strong)" stroke-width="1.8"/>
                <line x1="468" y1="60" x2="498" y2="105" stroke="var(--border-strong)" stroke-width="1.8"/>
                <circle cx="468" cy="60" r="14" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.6"/>
                <text x="468" y="64" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="700">20</text>
                <circle cx="438" cy="105" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="438" y="109" text-anchor="middle" fill="var(--text-main)" font-size="11">10</text>
                <circle cx="498" cy="105" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="498" y="109" text-anchor="middle" fill="var(--text-main)" font-size="11">30</text>
              </svg>
              <div class="diagram-caption">Alt ağaçları taşıma kuralı: Sağa rotasyonda yeni kökün (y) eski sağ alt ağacı (T2), aşağı inen eski kökün (z) sol çocuğu olur.</div>
            </div>

            <div class="inline-video-card" data-yt="1tp_ohWPWSs" data-title="Görsel Animasyon: LL, RR, LR, RL Rotasyonları" data-dur="3:50"></div>
            <div class="inline-video-card" data-yt="gEUwoqlcvUc" data-title="Türkçe Özet: AVL Döndürme Mantığı" data-dur="8:03"></div>

            <h4>2. Kaba Pseudocode (Sağa Rotasyon &amp; AVL Ekleme)</h4>
            <pre class="pseudo-code">RightRotate(z):
  y = z.left
  T2 = y.right
  y.right = z
  z.left = T2
  updateHeight(z); updateHeight(y)
  return y

AVL_Insert(node, key):
  1) Normal BST eklemesi yap (key &lt; node.key ise sola, büyükse sağa)
  2) node.height = 1 + max(height(left), height(right))
  3) bf = height(left) - height(right)
  4) Eğer bf &gt; 1 ve key &lt; node.left.key  → RightRotate(node)          // LL
     Eğer bf &lt; -1 ve key &gt; node.right.key → LeftRotate(node)           // RR
     Eğer bf &gt; 1 ve key &gt; node.left.key  → node.left=LeftRotate(left); RightRotate(node)   // LR
     Eğer bf &lt; -1 ve key &lt; node.right.key → node.right=RightRotate(right); LeftRotate(node) // RL</pre>
          `
        },
        {
          id: 'bil211-1-2',
          title: 'Red-Black, 2-3 Ağaçları ve Trie (Önek Ağacı)',
          subtitle: 'Red-Black kurallarını, AVL ile farklarını, 2-3 ağacını ve Trie veri yapısının çizim + çalışma mantığını öğreneceksin.',
          priority: 'high',
          priorityLabel: 'Kavramsal & Çizim',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>AVL vs Red-Black:</strong> Arama/okuma ağırlıklıysa <strong>AVL</strong> (daha sığ); sık ekleme/silme yapılıyorsa <strong>Red-Black</strong> (daha az rotasyon).',
            '<strong>Trie:</strong> Kelime arama süresi toplam kelime sayısından ($n$) bağımsız olarak yalnızca aranan kelimenin uzunluğuna bağlıdır: <strong>$O(L)$</strong>.',
            'Trie çizerken kelime biten her düğüme mutlaka <code>*</code> (<code>isEndOfWord = true</code>) işareti koy.'
          ],
          resources: [
            { name: '9. Hafta — 2-3 Ağaçları, Red-Black & Trie Kavramsal Özet', tag: 'Teorik' }
          ],
          summary: `
            <h4>1. Red-Black (Kırmızı–Siyah) Ağaç &amp; 2-3 Ağacı</h4>
            <p><strong>Red-Black Tree</strong>, her düğümü kırmızı veya siyah renklendirerek en uzun dalın en kısa dalın en fazla 2 katı olmasını sağlar ($O(\\log n)$). <strong>2-3 Ağacı</strong> ise her düğümde 1 veya 2 anahtar (2 veya 3 çocuk) barındırır ve tüm yaprakları aynı derinlikte tutar.</p>
            <div class="formula-box formula-stack">
              <div><strong>Red-Black 5 Kuralı:</strong> (1) Düğüm Kırmızı/Siyah, (2) Kök Siyah, (3) NULL yapraklar Siyah, (4) <strong>Art arda iki Kırmızı olamaz</strong>, (5) Kökten her yaprağa <strong>Siyah düğüm sayısı (black-height) eşittir</strong>.</div>
              <div><strong>AVL vs Red-Black:</strong> AVL katı dengelidir ($|h_L - h_R| \\le 1$) $\\to$ hızlı arama; Red-Black gevşek dengelidir $\\to$ daha az rotasyonla hızlı ekleme/silme.</div>
            </div>
            <div class="inline-video-card" data-yt="qvZGUFHWChY" data-title="4 Dakikada Red-Black Ağaçları (Görsel Özet)" data-dur="3:54"></div>

            <h4>2. Trie (Önek / Prefix Ağacı)</h4>
            <p><strong>Trie</strong>, metin ve kelimeleri karakter karakter dallandırarak saklayan ağaçtır. Ortak öneke sahip kelimeler (ör. <em>al</em>, <em>ali</em>, <em>at</em>) üst düğümleri paylaşır. Sözlük, otomatik tamamlama (autocomplete) ve IP yönlendirme tablolarında kullanılır.</p>
            <div class="formula-box formula-stack">
              <div><strong>Zaman Karmaşıklığı:</strong> Ekleme ve Arama <strong>$O(L)$</strong> ($L$: kelime uzunluğu; toplam kelime sayısı $n$'den bağımsız).</div>
              <div><strong>Dezavantaj:</strong> Her düğüm alfabe boyutu kadar işaretçi dizisi (ör. 26) tuttuğu için bellek maliyeti yüksektir.</div>
            </div>

            <div class="diagram-box">
              <svg viewBox="0 0 460 175" width="440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trie Önek Ağacı Diyagramı">
                <line x1="230" y1="26" x2="145" y2="66" stroke="var(--border-strong)" stroke-width="1.6"/>
                <line x1="230" y1="26" x2="315" y2="66" stroke="var(--border-strong)" stroke-width="1.6"/>
                <line x1="145" y1="66" x2="105" y2="108" stroke="var(--border-strong)" stroke-width="1.6"/>
                <line x1="145" y1="66" x2="185" y2="108" stroke="var(--border-strong)" stroke-width="1.6"/>
                <line x1="105" y1="108" x2="105" y2="150" stroke="var(--border-strong)" stroke-width="1.6"/>
                <line x1="315" y1="66" x2="315" y2="108" stroke="var(--border-strong)" stroke-width="1.6"/>
                <circle cx="230" cy="26" r="14" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.6"/>
                <text x="230" y="30" text-anchor="middle" fill="var(--primary)" font-size="10" font-weight="700">Kök</text>
                <circle cx="145" cy="66" r="13" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="145" y="70" text-anchor="middle" fill="var(--text-main)" font-size="12" font-weight="700">a</text>
                <circle cx="315" cy="66" r="13" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="315" y="70" text-anchor="middle" fill="var(--text-main)" font-size="12" font-weight="700">e</text>
                <circle cx="105" cy="108" r="13" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.8"/>
                <text x="105" y="112" text-anchor="middle" fill="var(--success)" font-size="12" font-weight="700">l*</text>
                <circle cx="185" cy="108" r="13" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.8"/>
                <text x="185" y="112" text-anchor="middle" fill="var(--success)" font-size="12" font-weight="700">t*</text>
                <circle cx="315" cy="108" r="13" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.8"/>
                <text x="315" y="112" text-anchor="middle" fill="var(--success)" font-size="12" font-weight="700">v*</text>
                <circle cx="105" cy="150" r="13" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.8"/>
                <text x="105" y="154" text-anchor="middle" fill="var(--success)" font-size="12" font-weight="700">i*</text>
              </svg>
              <div class="diagram-caption">"al", "ali", "at", "ev" kelimelerinin Trie çizimi (* işareti kelime sonunu gösterir).</div>
            </div>

            <div class="inline-video-card" data-yt="xCt_0j0zpMs" data-title="4 Dakikada Trie (Önek Ağacı) Görsel Anlatım" data-dur="4:15"></div>

            <h4>3. Trie Arama &amp; Ekleme Pseudocode</h4>
            <pre class="pseudo-code">Trie_Insert(root, word):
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
  return curr.isEndOfWord</pre>
          `
        }
      ]
    },
    {
      id: 'bil211-step-2',
      stepLabel: 'Adım 2',
      title: 'Graf Temelleri, Temsil ve Özel Graflar',
      priority: 'high',
      priorityLabel: 'Temel',
      lessons: [
        {
          id: 'bil211-2-1',
          title: 'Komşuluk Matrisi vs Listesi, Bipartite & Renklendirme',
          subtitle: 'Graf temsillerinin bellek/hız farklarını, derece kuralını, iki parçalı graf testini ve Welch-Powell renklendirmesini öğreneceksin.',
          priority: 'high',
          priorityLabel: 'Teorik & Tablo',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Komşuluk Matrisi:</strong> Bellek $O(V^2)$, kenar kontrolü $O(1)$ (yoğun graflar).',
            '<strong>Komşuluk Listesi:</strong> Bellek $O(V + E)$, komşu gezme hızlı (seyrek graflar).',
            '<strong>İki Parçalı (Bipartite):</strong> 2 renk yeterlidir $\\iff$ <strong>tek uzunluklu çevrim (3, 5, ... kenarlı döngü) yoktur</strong>.'
          ],
          resources: [
            { name: '10. Hafta — Graflara Giriş & Komşuluk Temsilleri', tag: 'Teorik' },
            { name: '11. Hafta Lab — İki Parçalı Graf & Welch-Powell Renklendirme', tag: 'Lab' }
          ],
          summary: `
            <h4>1. Komşuluk Matrisi vs Komşuluk Listesi</h4>
            <div class="formula-box formula-stack">
              <div><strong>Tokalaşma Lemması (Yönsüz):</strong> $\\displaystyle\\sum_{v \\in V} \\deg(v) = 2|E|$</div>
              <div><strong>Komşuluk Matrisi:</strong> Bellek $O(V^2)$, kenar sorgusu $O(1)$, yönsüz grafta simetrik ($M = M^T$).</div>
              <div><strong>Komşuluk Listesi:</strong> Bellek $O(V + E)$, kenar sorgusu $O(\\deg(v))$, seyrek graflarda çok verimli.</div>
            </div>
            <div class="inline-video-card" data-yt="k37orBFt_Zc" data-title="Komşuluk Matrisi (Adjacency Matrix) Kısa Anlatım" data-dur="7:26"></div>
            <div class="inline-video-card" data-yt="SkTSW8JFoek" data-title="Komşuluk Listesi (Adjacency List) Kısa Anlatım" data-dur="3:34"></div>

            <h4>2. Özel Graflar: Bipartite, Euler/Hamilton ve Welch-Powell</h4>
            <div class="formula-box formula-stack">
              <div><strong>İki Parçalı (Bipartite) Graf:</strong> Düğümler iki kümeye ($U, V$) ayrılır, kenarlar yalnızca $U$ ile $V$ arasındadır $\\iff$ <strong>tek uzunluklu çevrim (odd cycle) içermez</strong>.</div>
              <div><strong>Euler Yolu / Devresi:</strong> Her <strong>kenardan</strong> tam 1 kez geçer (Devre: tüm dereceler çift; Yol: tam 2 tek dereceli düğüm).</div>
              <div><strong>Hamilton Yolu / Devresi:</strong> Her <strong>düğümden</strong> tam 1 kez geçer.</div>
              <div><strong>Welch-Powell Renklendirme:</strong> Düğümleri derecesi büyükten küçüğe sırala $\\to$ ilk düğüme Renk 1 ver, ona komşu olmayanlara sırayla Renk 1 ver $\\to$ boyanmamışlarla Renk 2'ye geç (sınav çakışma çizelgeleme).</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'bil211-step-3',
      stepLabel: 'Adım 3',
      title: 'Grafta Gezinme: BFS ve DFS',
      priority: 'critical',
      priorityLabel: 'Kesin Soru',
      lessons: [
        {
          id: 'bil211-3-1',
          title: 'BFS (Kuyruk) ve DFS (Yığın / Özyineleme) + Pseudocode',
          subtitle: 'Verilen bir grafta BFS ve DFS ziyaret sırasını adım adım çıkarmayı ve sınavda kabaca pseudocode yazmayı öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Kesin İzleme',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>BFS = Kuyruk (FIFO):</strong> Seviye seviye yayılır; <strong>ağırlıksız grafta en kısa yolu</strong> garanti eder.',
            '<strong>DFS = Yığın (LIFO) / Özyineleme:</strong> Dal sonuna iner, geri döner (backtracking); çevrim tespiti ve bağlantılı bileşen bulmada kullanılır.',
            'Eşit öncelikli komşularda aksi belirtilmedikçe <strong>alfabetik veya küçükten büyüğe</strong> sırayla ilerle.'
          ],
          resources: [
            { name: '11–12. Hafta — Graflarda Gezinme (BFS & DFS)', tag: 'Teorik / Lab' }
          ],
          summary: `
            <h4>1. BFS vs DFS Temel Farkları</h4>
            <div class="formula-box formula-stack">
              <div><strong>BFS (Breadth-First):</strong> <strong>Kuyruk (Queue)</strong> kullanır · Katman katman gezer · Ağırlıksız en kısa yol &amp; Bipartite testi.</div>
              <div><strong>DFS (Depth-First):</strong> <strong>Yığın (Stack) / Özyineleme</strong> kullanır · Dal sonuna iner · Çevrim tespiti &amp; Topolojik sıralama.</div>
              <div><strong>Karmaşıklık (İkisi de):</strong> Komşuluk Listesinde <strong>$O(V + E)$</strong>, Komşuluk Matrisinde <strong>$O(V^2)$</strong>.</div>
            </div>

            <div class="diagram-box">
              <svg viewBox="0 0 460 155" width="440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BFS ve DFS Karşılaştırma Diyagramı">
                <line x1="95" y1="30" x2="45" y2="80" stroke="var(--border-strong)" stroke-width="1.8"/>
                <line x1="95" y1="30" x2="145" y2="80" stroke="var(--border-strong)" stroke-width="1.8"/>
                <line x1="45" y1="80" x2="25" y2="130" stroke="var(--border-strong)" stroke-width="1.8"/>
                <line x1="45" y1="80" x2="75" y2="130" stroke="var(--border-strong)" stroke-width="1.8"/>
                <line x1="145" y1="80" x2="145" y2="130" stroke="var(--border-strong)" stroke-width="1.8"/>
                <circle cx="95" cy="30" r="14" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.8"/>
                <text x="95" y="34" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">A</text>
                <circle cx="45" cy="80" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="45" y="84" text-anchor="middle" fill="var(--text-main)" font-size="11" font-weight="700">B</text>
                <circle cx="145" cy="80" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="145" y="84" text-anchor="middle" fill="var(--text-main)" font-size="11" font-weight="700">C</text>
                <circle cx="25" cy="130" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="25" y="134" text-anchor="middle" fill="var(--text-main)" font-size="11">D</text>
                <circle cx="75" cy="130" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="75" y="134" text-anchor="middle" fill="var(--text-main)" font-size="11">E</text>
                <circle cx="145" cy="130" r="14" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="145" y="134" text-anchor="middle" fill="var(--text-main)" font-size="11">F</text>
                <rect x="210" y="24" width="235" height="46" rx="6" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.2"/>
                <text x="224" y="43" fill="var(--primary)" font-size="11" font-weight="700">BFS (Kuyruk — Katman Katman):</text>
                <text x="224" y="60" fill="var(--text-main)" font-size="12" font-weight="600">A → B → C → D → E → F</text>
                <rect x="210" y="84" width="235" height="46" rx="6" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.2"/>
                <text x="224" y="103" fill="var(--success)" font-size="11" font-weight="700">DFS (Yığın — Dal Sonuna Kadar):</text>
                <text x="224" y="120" fill="var(--text-main)" font-size="12" font-weight="600">A → B → D → E → C → F</text>
              </svg>
              <div class="diagram-caption">Aynı graf üzerinde alfabetik seçimle BFS ve DFS gezinme farkı.</div>
            </div>

            <div class="inline-video-card" data-yt="HZ5YTanv5QE" data-title="4 Dakikada BFS Görsel Animasyonu" data-dur="3:59"></div>
            <div class="inline-video-card" data-yt="Urx87-NMm6c" data-title="4 Dakikada DFS Görsel Animasyonu" data-dur="4:01"></div>

            <h4>2. Sınavlık Kaba Pseudocode (BFS &amp; DFS)</h4>
            <pre class="pseudo-code">BFS(G, start):
  visited[start] = true
  Q.enqueue(start)
  while Q is not empty:
    u = Q.dequeue()
    print(u)
    for each neighbor v of u:
      if not visited[v]:
        visited[v] = true
        Q.enqueue(v)

DFS(G, u):
  visited[u] = true
  print(u)
  for each neighbor v of u:
    if not visited[v]:
      DFS(G, v)</pre>
          `
        }
      ]
    },
    {
      id: 'bil211-step-4',
      stepLabel: 'Adım 4',
      title: 'En Kısa Yol (Dijkstra) & Minimum Kapsayan Ağaç (MST)',
      priority: 'critical',
      priorityLabel: 'Yüksek Puan',
      lessons: [
        {
          id: 'bil211-4-1',
          title: 'Dijkstra En Kısa Yol Algoritması (Tablo & Pseudocode)',
          subtitle: 'Ağırlıklı grafta adım adım mesafe tablosu kurmayı, yolu geri izlemeyi ve negatif kenar sınırını öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Kesin Tablo',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Her adımda <strong>henüz ziyaret edilmemiş en küçük mesafeli</strong> düğümü ($u$) seç ve komşularını gevşet (relax): $d[u] + w(u, v) < d[v]$ ise güncelle.',
            '<strong>Negatif kenar ağırlıklarında Dijkstra ÇALIŞMAZ!</strong> (Negatif kenarda <strong>Bellman-Ford</strong> gerekir.)',
            'Her güncellemede <code>prev[v] = u</code> yazarsan sonunda hedef düğümden geriye doğru tam rotayı tek seferde okursun.'
          ],
          resources: [
            { name: '12–13. Hafta — Dijkstra Algoritması Örnek & Lab', tag: 'Teorik / Lab' }
          ],
          summary: `
            <h4>1. Gevşetme (Relaxation) &amp; Çalışma Mantığı</h4>
            <div class="formula-box formula-stack">
              <div><strong>Başlangıç:</strong> $d[s] = 0$, diğer tüm düğümler $d[v] = \\infty$, <code>visited = {}</code></div>
              <div><strong>Gevşetme (Relax):</strong> $d[u] + w(u, v) < d[v] \\implies d[v] = d[u] + w(u, v),\\; \\text{prev}[v] = u$</div>
              <div><strong>Karmaşıklık:</strong> Dizi/Matris ile $O(V^2)$ · Min-Heap ile $O((V + E)\\log V)$ · <strong>Şart:</strong> $w(u,v) \\ge 0$.</div>
            </div>
            <div class="inline-video-card" data-yt="_lHSawdgXpI" data-title="3 Dakikada Dijkstra Görsel Animasyonu" data-dur="2:46"></div>
            <div class="inline-video-card" data-yt="nFUj0vsMMkU" data-title="Türkçe Adım Adım Dijkstra Tablo Örneği" data-dur="5:35"></div>

            <h4>2. Sınavlık Kaba Pseudocode (Dijkstra)</h4>
            <pre class="pseudo-code">Dijkstra(G, start):
  for each vertex v in G:
    dist[v] = INFINITY; prev[v] = NULL; visited[v] = false
  dist[start] = 0

  repeat |V| times:
    u = ziyaret edilmemiş düğümlerden dist[u] en küçük olan
    visited[u] = true
    for each neighbor v of u (not visited):
      if dist[u] + weight(u, v) &lt; dist[v]:
        dist[v] = dist[u] + weight(u, v)
        prev[v] = u</pre>
          `
        },
        {
          id: 'bil211-4-2',
          title: 'Minimum Kapsayan Ağaç (MST): Prim ve Kruskal',
          subtitle: 'Tüm düğümleri çevrimsiz ve en düşük toplam maliyetle bağlayan Prim ile Kruskal algoritmalarını karşılaştırmalı öğreneceksin.',
          priority: 'high',
          priorityLabel: 'Yüksek Olasılık',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '$V$ düğümlü bağlantılı grafta MST her zaman tam <strong>$V - 1$ kenar</strong> içerir ve asla çevrim oluşturmaz.',
            '<strong>Prim:</strong> Tek bir düğümden ağaç büyüterek ilerler (en ucuz dış kenarı alır).',
            '<strong>Kruskal:</strong> Tüm kenarları küçükten büyüğe sıralar, <strong>çevrim oluşturmayan</strong> en ucuz kenarları sırayla seçer.'
          ],
          resources: [
            { name: '13. Hafta — Graf Algoritmaları Konu Anlatımı ve Sorular', tag: 'Teorik / Lab' }
          ],
          summary: `
            <h4>1. Prim vs Kruskal Karşılaştırması</h4>
            <div class="formula-box formula-stack">
              <div><strong>Prim:</strong> Bir başlangıç düğümünden büyür; her adımda ağaçtan dışarıya giden en ucuz kenarı seçer · Yoğun graflarda etkili ($O(V^2)$ veya $O(E\\log V)$).</div>
              <div><strong>Kruskal:</strong> Tüm kenarları ağırlığına göre sıralar; çevrim yaratmayan en küçük kenarı ekler (Union-Find) · Seyrek graflarda etkili ($O(E\\log E)$).</div>
              <div><strong>Ortak Kural:</strong> İkisi de açgözlüdür (greedy) ve toplam $V - 1$ kenar seçildiğinde durur.</div>
            </div>
            <div class="inline-video-card" data-yt="cplfcGZmX7I" data-title="2 Dakikada Prim Algoritması (Görsel)" data-dur="2:17"></div>
            <div class="inline-video-card" data-yt="71UQH7Pr9kU" data-title="2 Dakikada Kruskal Algoritması (Görsel)" data-dur="1:49"></div>

            <h4>2. Kaba Pseudocode (Kruskal)</h4>
            <pre class="pseudo-code">Kruskal(G):
  MST = {}
  tüm kenarları ağırlığına göre küçükten büyüğe sırala
  for each edge (u, v, w) in sorted_edges:
    if findSet(u) != findSet(v):   // çevrim oluşturmuyorsa
      MST.add((u, v, w))
      unionSet(u, v)
    if |MST| == |V| - 1: break
  return MST</pre>
          `
        }
      ]
    },
    {
      id: 'bil211-step-5',
      stepLabel: 'Adım 5',
      title: 'Hash Tabloları, Heap & Doğru Veri Yapısı Seçimi',
      priority: 'high',
      priorityLabel: 'Sınav Kalıbı',
      lessons: [
        {
          id: 'bil211-5-1',
          title: 'Hash (Çakışma Çözümü), Heap ve Senaryo Seçim Rehberi',
          subtitle: 'Hash çakışma stratejilerini, Min/Max Heap yapısını ve verilen problem senaryosuna en doğru veri yapısını seçmeyi öğreneceksin.',
          priority: 'high',
          priorityLabel: 'Senaryo Sorusu',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Hash Tablosu:</strong> Ortalama $O(1)$ erişim; çakışmalar <em>Separate Chaining (Bağlı Liste)</em> veya <em>Open Addressing (Linear/Quadratic Probing, Double Hashing)</em> ile çözülür.',
            '<strong>Heap:</strong> Tam ikili ağaçtır; Min-Heap\'te kök en küçük, Max-Heap\'te kök en büyüktür ($O(1)$ tepe okuma, $O(\\log n)$ ekleme/çıkarma).',
            'Senaryo sorularında mutlaka <strong>neden o veri yapısını seçtiğini Big-O karmaşıklığıyla</strong> tek cümle gerekçelendir.'
          ],
          resources: [
            { name: '13. Hafta — Doğru Veri Yapısı Seçmenin Önemi', tag: 'Teorik' }
          ],
          summary: `
            <h4>1. Hash Tablosu &amp; Çakışma (Collision) Çözümleri</h4>
            <div class="formula-box formula-stack">
              <div><strong>Hash Fonksiyonu:</strong> $h(k) = k \\bmod m$ · Ortalama $O(1)$, en kötü durum $O(n)$.</div>
              <div><strong>Separate Chaining (Ayrık Zincirleme):</strong> Aynı indekse düşen elemanlar o hücrede bir bağlı listeye eklenir.</div>
              <div><strong>Open Addressing (Açık Adresleme):</strong> Dolu hücrede yeni boş yer aranır — Linear Probing ($h+i$), Quadratic Probing ($h+i^2$), Double Hashing ($h_1 + i\\cdot h_2$).</div>
            </div>
            <div class="inline-video-card" data-yt="Jq9M27r9blE" data-title="Hash Tablosu: Çakışma, Zincirleme &amp; Açık Adresleme" data-dur="6:26"></div>

            <h4>2. Sınavda Hızlı Karar Tablosu: Hangi Senaryoda Hangi Veri Yapısı?</h4>
            <div class="formula-box formula-stack">
              <div><strong>Hızlı Anahtar–Değer Erişimi (sıralama yok):</strong> <strong>Hash Table</strong> ($O(1)$ ort.)</div>
              <div><strong>Sıralı Arama + Dengeli Performans:</strong> <strong>AVL</strong> (arama yoğun) veya <strong>Red-Black Tree</strong> (ekleme/silme yoğun) — $O(\\log n)$</div>
              <div><strong>Otomatik Tamamlama / Sözlük / Önek Arama:</strong> <strong>Trie</strong> — $O(L)$</div>
              <div><strong>Acil Servis / İş Zamanlayıcı / En Öncelikliyi Çekme:</strong> <strong>Min/Max Heap (Priority Queue)</strong> — $O(\\log n)$</div>
              <div><strong>Harita / Rota / Ağ Maliyeti:</strong> <strong>Graf</strong> — Ağırlıksız en kısa yol: <strong>BFS</strong> · Ağırlıklı en kısa yol: <strong>Dijkstra</strong> · En ucuz ağ bağlantısı: <strong>Prim/Kruskal</strong></div>
            </div>
          `
        }
      ]
    },
    {
      id: 'bil211-step-6',
      stepLabel: 'Adım 6',
      title: 'Final Provası (50 Dk Klasik Sınav Simülatörü)',
      priority: 'guaranteed',
      priorityLabel: 'Son Cila',
      lessons: [
        {
          id: 'bil211-6-1',
          title: 'Final Provası — Klasik Sınav Simülatörü (Set A & Set B)',
          subtitle: '50 dakikalık klasik final formatına uygun 6 soruluk 2 farklı deneme setiyle çizim, tablo ve pseudocode pratiği yap.',
          priority: 'guaranteed',
          priorityLabel: 'Sınav Provası',
          isPracticeExam: true,
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Her soruda önce tahtada/kağıtta çizimini veya tablonu oluştur, ardından <strong>Cevabı Göster</strong> ile adım adım kontrol et.',
            'Set A bittiğinde zayıf çıkan konuyu görüp hemen <strong>Set B (2. Tur)</strong> ile pekiştir.'
          ],
          resources: [
            { name: 'Hafta 9–14 Tüm Teorik & Lab Örnekleri', tag: 'Prova' }
          ],
          summary: ''
        }
      ]
    }
  ]
};
