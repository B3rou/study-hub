/**
 * BIL211 — Veri Yapıları ve Algoritmalar - Final
 * Sade başlıklar, kısa maddeler, satır içi görsel animasyon videoları ve sınavlık pseudocode.
 */
window.COURSE_BIL211 = {
  id: 'bil211',
  code: 'BIL211',
  shortTitle: 'Veri Yapıları - Final',
  title: 'BIL211 — Veri Yapıları ve Algoritmalar - Final',
  term: 'Final Hazırlık',
  description:
    'AVL rotasyonları, Red-Black/2-3/Trie, graf temsilleri, BFS/DFS, Dijkstra, Prim/Kruskal, Hash/Heap ve veri yapısı seçimi için sade final rotası.',
  classroomUrl: 'https://classroom.google.com/',
  modules: [
    {
      id: 'bil211-pre',
      stepLabel: 'Başlangıç',
      title: 'Sınav Özeti',
      priority: 'base',
      priorityLabel: 'Genel Bakış',
      lessons: [
        {
          id: 'bil211-pre-1',
          title: 'Sınav Formatı & Plan',
          subtitle: 'Klasik yazılı sınavda sorulacak 4 ana blok ve çalışma düzeni.',
          priority: 'base',
          priorityLabel: 'Özet',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Format:</strong> Metni oku, gerekirse hemen altındaki 2–6 dk görsel videoyu aç.',
            '<strong>Ne sorulur?</strong> Ağaç/graf çizimi, tablo doldurma, teorik ayrım ve kaba pseudocode (dil-özel kod yok).',
            '<strong>Süre:</strong> 7 kısa ders + 25 alıştırma + 2 sınav provası (~2,5 saat).'
          ],
          resources: [
            { name: 'Hafta 9–14 Teorik Ders Notları', tag: 'Teorik' },
            { name: 'Hafta 9–13 Lab Çalışmaları', tag: 'Lab' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div><strong>1. Blok:</strong> AVL (LL/RR/LR/RL çizimi), Red-Black, 2-3, Trie ($O(L)$).</div>
              <div><strong>2. Blok:</strong> Komşuluk Matrisi vs Listesi, Bipartite, Welch-Powell, BFS &amp; DFS.</div>
              <div><strong>3. Blok:</strong> Dijkstra (tablo + negatif kenar), Prim &amp; Kruskal (MST).</div>
              <div><strong>4. Blok:</strong> Hash çakışmaları, Min/Max Heap ve senaryoya göre veri yapısı seçimi.</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'bil211-step-0',
      stepLabel: 'Adım 0',
      title: 'Önbilgi: Yapıtaşları',
      priority: 'base',
      priorityLabel: 'Temel Kavram',
      lessons: [
        {
          id: 'bil211-0-1',
          title: 'Ağaç Yapıtaşları (BST, Yükseklik, NIL, Önek)',
          subtitle: 'AVL, Red-Black ve Trie kurallarını okumadan önce bilmen gereken temel tanımlar.',
          priority: 'base',
          priorityLabel: 'Önbilgi',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Yükseklik daima <strong>en alttan yukarı</strong> sayılır: boş (NULL) = <strong>0</strong>, yaprak = <strong>1</strong>.',
            'Denge faktöründe <strong>+</strong> sol ağır, <strong>−</strong> sağ ağır demektir.'
          ],
          resources: [
            { name: 'Temel Ağaç Kavramları Özeti', tag: 'Önbilgi' }
          ],
          summary: `
            <h4>AVL &amp; BST Temeli</h4>
            <div class="formula-box formula-stack">
              <div><strong>BST Kuralı:</strong> Her düğümde <strong>Sol &lt; Kök &lt; Sağ</strong> (küçükler sola, büyükler sağa gider).</div>
              <div><strong>Yükseklik $h(u)$ nasıl sayılır?</strong> <strong>Boş (NULL) = 0</strong> · <strong>Yaprak = 1</strong> · Üst düğüm = <strong>$1 + \\max(h(\\text{sol}), h(\\text{sağ}))$</strong> (<code>max</code> = sol ve sağ yükseklikten <strong>büyük olanı</strong> al, üstüne $1$ ekle).</div>
              <div><strong>$BF$ İşareti:</strong> $BF(u) = h(\\text{sol}) - h(\\text{sağ})$. $+$ ise sol ağır, $-$ ise sağ ağır, $0$ ise eşit.</div>
              <div><strong>Inorder Okuma:</strong> Ağacı <strong>Sol → Kök → Sağ</strong> sırayla okumak (BST'de daima küçükten büyüğe çıkar).</div>
            </div>

            <h4>Red-Black &amp; Trie Temeli</h4>
            <div class="formula-box formula-stack">
              <div><strong>NIL (NULL) Yaprak:</strong> Çocuğu olmayan düğümlerin ucundaki boş göstericilerdir; Red-Black'te <strong>Siyah</strong> sayılır.</div>
              <div><strong>Siyah Yükseklik (Black-Height):</strong> Kökten herhangi bir NIL yaprağa inerken geçilen <strong>Siyah düğüm sayısı</strong>.</div>
              <div><strong>Önek (Prefix):</strong> Bir kelimenin başlangıç harfleri (ör. <em>"al"</em>, <em>"ali"</em> kelimesinin önekidir).</div>
            </div>
          `
        },
        {
          id: 'bil211-0-2',
          title: 'Graf, Hash & Heap Yapıtaşları',
          subtitle: 'Graf, BFS/DFS, Dijkstra, MST, Hash ve Heap konularında geçen temel semboller.',
          priority: 'base',
          priorityLabel: 'Önbilgi',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Derece = bir düğüme <strong>dokunan kenar sayısı</strong>; çevrim = başladığın yere dönen kapalı halka.',
            'Kuyruk (FIFO) = market sırası (BFS) · Yığın (LIFO) = üst üste tabak (DFS).'
          ],
          resources: [
            { name: 'Graf, Kuyruk/Yığın, Hash & Heap Temelleri', tag: 'Önbilgi' }
          ],
          summary: `
            <h4>Graf &amp; Gezinme Temeli</h4>
            <div class="formula-box formula-stack">
              <div><strong>$V$ ve $E$:</strong> $V$ = düğüm (nokta) kümesi · $E$ = kenar (çizgi) kümesi.</div>
              <div><strong>Derece $\\deg(v)$:</strong> O düğüme <strong>dokunan kenar sayısı</strong> (yönlüde giren = in, çıkan = out).</div>
              <div><strong>Çevrim (Cycle):</strong> Kenar tekrarlamadan başlangıca dönen kapalı yol (3 kenarlı üçgen = tek çevrim).</div>
              <div><strong>Kuyruk (FIFO) vs Yığın (LIFO):</strong> Kuyrukta <strong>ilk giren ilk çıkar</strong> (BFS) · Yığında <strong>son giren ilk çıkar</strong> (DFS).</div>
              <div><strong><code>visited[]</code>:</strong> Ziyaret edilen düğümü işaretler; çevrimde sonsuz döngüyü önler.</div>
            </div>

            <h4>Dijkstra, MST, Hash &amp; Heap Temeli</h4>
            <div class="formula-box formula-stack">
              <div><strong>$w(u,v)$, $d[v]=\\infty$, <code>prev[]</code>:</strong> $w$ = kenar maliyeti · $d[v]$ = geçici en kısa mesafe (başta $\\infty$) · <code>prev[]</code> = nereden gelindiği.</div>
              <div><strong>Kapsayan Ağaç &amp; Union-Find:</strong> Tüm $V$ düğümü çevrimsiz bağlayan ağaç (daima <strong>$V - 1$ kenar</strong>). Union-Find aynı parçada olanları yakalayıp çevrimi önler.</div>
              <div><strong>Mod ($k \\bmod m$) &amp; Çakışma:</strong> Bölmeden kalan = dizi indeksi ($15 \\bmod 7 = 1$). İki anahtar aynı indekse düşerse <strong>çakışma</strong> olur.</div>
              <div><strong>Tam İkili Ağaç:</strong> Üstten alta, soldan sağa boşluksuz dolan ağaç (Heap bu sayede diziyle <code>2i+1</code>, <code>2i+2</code> saklanır).</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'bil211-step-1',
      stepLabel: 'Adım 1',
      title: 'Dengeli Ağaçlar & Trie',
      priority: 'critical',
      priorityLabel: 'Kesin Çizim',
      lessons: [
        {
          id: 'bil211-1-1',
          title: 'AVL Ağaçları (LL, RR, LR, RL)',
          subtitle: 'Denge faktörü, 4 rotasyon çizimi ve kaba pseudocode.',
          priority: 'critical',
          priorityLabel: 'Kesin Çizim',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Eklemeden sonra <strong>yukarı çık</strong>; $|BF| > 1$ olan <strong>ilk düğümde</strong> rotasyon yap.',
            '<strong>Kısayol:</strong> Dengesiz 3 düğümde (ör. 10, 20, 30) <strong>ortanca değer (20) her zaman yeni kök</strong> olur.',
            '<strong>Sağlama:</strong> Rotasyon sonrası <strong>Inorder (Sol–Kök–Sağ)</strong> sıralı kalmalı.'
          ],
          resources: [
            { name: '9. Hafta — AVL Denge Faktörü & Rotasyonlar', tag: 'Teorik / Lab' }
          ],
          summary: `
            <p><strong>Basitçe nedir &amp; ne işe yarar?</strong> Kendi kendini dengede tutan ikili arama ağacıdır. Sıralı veri eklense bile ağacın tek çizgiye uzayıp yavaşlamasını ($O(n)$) önler; arama, ekleme ve silmeyi her zaman hızlı ($O(\\log n)$) tutar.</p>
            <h4>1. Denge Faktörü &amp; 4 Rotasyon</h4>
            <div class="formula-box formula-stack">
              <div>$$BF(u) = h(\\text{sol}) - h(\\text{sağ}) \\in \\{-1, 0, +1\\} \\qquad (\\text{Tüm işlemler } O(\\log n))$$</div>
              <div><strong>LL ($BF = +2$, sol $\\ge 0$):</strong> Tek <strong>Sağa</strong> Rotasyon.</div>
              <div><strong>RR ($BF = -2$, sağ $\\le 0$):</strong> Tek <strong>Sola</strong> Rotasyon.</div>
              <div><strong>LR ($BF = +2$, sol $< 0$):</strong> Sol çocuğa <strong>Sola</strong> → köke <strong>Sağa</strong>.</div>
              <div><strong>RL ($BF = -2$, sağ $> 0$):</strong> Sağ çocuğa <strong>Sağa</strong> → köke <strong>Sola</strong>.</div>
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
              <div class="diagram-caption">Alt ağaç kuralı: Sağa rotasyonda yeni kökün (y) eski sağ alt ağacı (T2), inen kökün (z) sol çocuğu olur.</div>
            </div>

            <div class="inline-video-card" data-yt="1tp_ohWPWSs" data-title="Görsel Animasyon: LL, RR, LR, RL Rotasyonları" data-dur="3:50"></div>
            <div class="inline-video-card" data-yt="gEUwoqlcvUc" data-title="Türkçe Özet: AVL Döndürme Mantığı" data-dur="8:03"></div>

            <h4>2. Pseudocode (Sağa Rotasyon &amp; AVL Ekleme)</h4>
            <pre class="pseudo-code">RightRotate(z):
  y = z.left
  T2 = y.right
  y.right = z
  z.left = T2
  updateHeight(z); updateHeight(y)
  return y

AVL_Insert(node, key):
  1) Normal BST eklemesi yap
  2) node.height = 1 + max(height(left), height(right))
  3) bf = height(left) - height(right)
  4) bf &gt; 1 ve key &lt; left.key  → RightRotate(node)          // LL
     bf &lt; -1 ve key &gt; right.key → LeftRotate(node)           // RR
     bf &gt; 1 ve key &gt; left.key  → left=LeftRotate(left); RightRotate(node)   // LR
     bf &lt; -1 ve key &lt; right.key → right=RightRotate(right); LeftRotate(node) // RL</pre>
          `
        },
        {
          id: 'bil211-1-2',
          title: 'Red-Black, 2-3 & Trie',
          subtitle: 'Red-Black 5 kuralı, AVL farkı, 2-3 ağacı ve Trie çizimi.',
          priority: 'high',
          priorityLabel: 'Kavram & Çizim',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>AVL vs Red-Black:</strong> Arama yoğun $\\to$ <strong>AVL</strong> · Ekleme/silme yoğun $\\to$ <strong>Red-Black</strong>.',
            '<strong>Trie:</strong> Ekleme/arama <strong>$O(L)$</strong> ($L$: kelime uzunluğu, kelime sayısından bağımsız).',
            'Trie çizerken kelime sonuna mutlaka <code>*</code> işareti koy.'
          ],
          resources: [
            { name: '9. Hafta — 2-3, Red-Black & Trie', tag: 'Teorik' }
          ],
          summary: `
            <p><strong>Basitçe nedir &amp; ne işe yarar?</strong> <strong>Red-Black</strong>, düğümleri Kırmızı/Siyah boyayarak yaklaşık denge kuran ağaçtır; çok sık ekleme/silme yapılan sistemlerde (Java TreeMap, C++ map) AVL'den daha az rotasyonla hızlı ($O(\\log n)$) çalışır. <strong>Trie</strong> ise kelimeleri harf harf dallandırır; otomatik tamamlama (autocomplete) ve sözlüklerde kelime sayısından bağımsız $O(L)$ hızında arama yapar.</p>
            <h4>1. Red-Black &amp; 2-3 Ağacı</h4>
            <div class="formula-box formula-stack">
              <div><strong>Neye göre boyanır?</strong> İlk eklenen kök <strong>Siyah</strong> olur; sonraki her yeni düğüm <strong>Kırmızı</strong> doğar. Sadece iki Kırmızı üst üste gelirse düzeltilir: Amca Kırmızıysa <strong>sadece boya</strong> (Baba+Amca Siyah), Amca Siyah/NIL ise <strong>rotasyon + boya</strong>!</div>
              <div><strong>Red-Black 5 Kural:</strong> (1) Kırmızı/Siyah · (2) Kök Siyah · (3) Boş uçlar (NIL) Siyah · (4) <strong>İki Kırmızı art arda olamaz</strong> (iki Siyah serbest!) · (5) Kökten en alttaki her NIL çıkışına <strong>Siyah sayısı eşit</strong> (en uzun yol ≤ 2 × en kısa yol).</div>
              <div><strong>AVL vs Red-Black:</strong> AVL katı dengeli (hızlı arama) · Red-Black gevşek dengeli (az rotasyon, hızlı ekleme/silme).</div>
              <div><strong>2-3 Ağacı:</strong> Her düğümde 1 veya 2 anahtar (2–3 çocuk); tüm yapraklar aynı derinlikte.</div>
            </div>
            <div class="inline-video-card" data-yt="qvZGUFHWChY" data-title="4 Dakikada Red-Black Ağaçları" data-dur="3:54"></div>

            <h4>2. Trie (Önek Ağacı)</h4>
            <div class="formula-box formula-stack">
              <div><strong>Mantık:</strong> Kelimeleri karakter karakter dallandırır; ortak önekler paylaşılır (autocomplete, sözlük, IP routing).</div>
              <div><strong>Karmaşıklık:</strong> $O(L)$ · <strong>Dezavantaj:</strong> Her düğüm alfabe boyutu kadar işaretçi tuttuğu için fazla bellek yer.</div>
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
              <div class="diagram-caption">"al", "ali", "at", "ev" kelimelerinin Trie çizimi (* = kelime sonu).</div>
            </div>

            <div class="inline-video-card" data-yt="xCt_0j0zpMs" data-title="4 Dakikada Trie Görsel Anlatım" data-dur="4:15"></div>

            <h4>3. Trie Pseudocode</h4>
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
      title: 'Graf Temelleri',
      priority: 'high',
      priorityLabel: 'Temel',
      lessons: [
        {
          id: 'bil211-2-1',
          title: 'Matris vs Liste, Bipartite & Renklendirme',
          subtitle: 'Graf temsilleri, derece kuralı, iki parçalı graf ve Welch-Powell.',
          priority: 'high',
          priorityLabel: 'Teorik & Tablo',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Matris:</strong> Bellek $O(V^2)$, kenar sorgusu $O(1)$ (yoğun graf).',
            '<strong>Liste:</strong> Bellek $O(V + E)$, komşu gezme hızlı (seyrek graf).',
            '<strong>Bipartite:</strong> 2 renk yeter $\\iff$ <strong>tek uzunluklu çevrim yok</strong>.'
          ],
          resources: [
            { name: '10. Hafta — Graflar & Temsiller', tag: 'Teorik' },
            { name: '11. Hafta Lab — Bipartite & Welch-Powell', tag: 'Lab' }
          ],
          summary: `
            <p><strong>Basitçe nedir &amp; ne işe yarar?</strong> Graf, şehirler–yollar veya kişiler–arkadaşlıklar gibi bağlantılı verileri modeller. Yoğun (bol kenarlı) graflarda <strong>Matris</strong>, seyrek graflarda <strong>Liste</strong> bellekte daha verimlidir; <strong>Welch-Powell</strong> ise sınav/ders çakışmalarını en az zaman dilimiyle (renkle) çözer.</p>
            <h4>1. Komşuluk Matrisi vs Listesi</h4>
            <div class="formula-box formula-stack">
              <div><strong>Tokalaşma (Yönsüz):</strong> $\\sum \\deg(v) = 2|E|$</div>
              <div><strong>Matris:</strong> Bellek $O(V^2)$ · Sorgu $O(1)$ · Yönsüzde simetrik ($M = M^T$).</div>
              <div><strong>Liste:</strong> Bellek $O(V + E)$ · Sorgu $O(\\deg(v))$ · Seyrek grafta verimli.</div>
            </div>
            <div class="inline-video-card" data-yt="k37orBFt_Zc" data-title="Komşuluk Matrisi Kısa Anlatım" data-dur="7:26"></div>
            <div class="inline-video-card" data-yt="SkTSW8JFoek" data-title="Komşuluk Listesi Kısa Anlatım" data-dur="3:34"></div>

            <h4>2. Özel Graflar &amp; Welch-Powell</h4>
            <div class="formula-box formula-stack">
              <div><strong>Bipartite:</strong> 2 küme ($U, V$), kenarlar arası $\\iff$ <strong>tek çevrim yok</strong>.</div>
              <div><strong>Euler:</strong> Her <strong>kenardan</strong> 1 kez (Devre: tüm dereceler çift · Yol: 2 tek derece).</div>
              <div><strong>Hamilton:</strong> Her <strong>düğümden</strong> 1 kez.</div>
              <div><strong>Welch-Powell:</strong> Derece büyükten küçüğe sırala → Renk 1'i komşu olmayanlara ver → kalanlara Renk 2.</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'bil211-step-3',
      stepLabel: 'Adım 3',
      title: 'BFS & DFS',
      priority: 'critical',
      priorityLabel: 'Kesin Soru',
      lessons: [
        {
          id: 'bil211-3-1',
          title: 'BFS (Kuyruk) & DFS (Yığın)',
          subtitle: 'Ziyaret sırası çıkarma, karmaşıklık ve pseudocode.',
          priority: 'critical',
          priorityLabel: 'Kesin İzleme',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>BFS = Kuyruk (FIFO):</strong> Seviye seviye · Ağırlıksız en kısa yol.',
            '<strong>DFS = Yığın (LIFO) / Özyineleme:</strong> Dal sonuna iner · Çevrim tespiti &amp; bileşen bulma.',
            'Eşitlikte alfabetik / küçükten büyüğe seç.'
          ],
          resources: [
            { name: '11–12. Hafta — BFS & DFS', tag: 'Teorik / Lab' }
          ],
          summary: `
            <p><strong>Basitçe nedir &amp; ne işe yarar?</strong> Bir grafın tüm düğümlerini sistematik gezme yöntemleridir. <strong>BFS</strong> yakından uzağa dalga dalga yayılır (ağırlıksız en kısa yol); <strong>DFS</strong> bir yoldan sonuna kadar inip geri döner (çevrim tespiti, labirent, bağımlılık sıralaması).</p>
            <h4>1. BFS vs DFS</h4>
            <div class="formula-box formula-stack">
              <div><strong>BFS:</strong> Kuyruk · Katman katman · Ağırlıksız en kısa yol &amp; Bipartite.</div>
              <div><strong>DFS:</strong> Yığın / Özyineleme · Dal sonuna iner · Çevrim &amp; Topolojik sıralama.</div>
              <div><strong>Karmaşıklık:</strong> Liste $O(V + E)$ · Matris $O(V^2)$.</div>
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
              <div class="diagram-caption">Alfabetik seçimle BFS ve DFS gezinme farkı.</div>
            </div>

            <div class="inline-video-card" data-yt="HZ5YTanv5QE" data-title="4 Dakikada BFS Görsel Animasyonu" data-dur="3:59"></div>
            <div class="inline-video-card" data-yt="Urx87-NMm6c" data-title="4 Dakikada DFS Görsel Animasyonu" data-dur="4:01"></div>

            <h4>2. Pseudocode (BFS &amp; DFS)</h4>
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
      title: 'Dijkstra & MST',
      priority: 'critical',
      priorityLabel: 'Yüksek Puan',
      lessons: [
        {
          id: 'bil211-4-1',
          title: 'Dijkstra (En Kısa Yol)',
          subtitle: 'Adım adım mesafe tablosu, gevşetme ve pseudocode.',
          priority: 'critical',
          priorityLabel: 'Kesin Tablo',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Her adımda ziyaret edilmemiş <strong>en küçük $d[u]$</strong>\'yu seç; $d[u] + w(u,v) < d[v]$ ise güncelle.',
            '<strong>Negatif kenarda ÇALIŞMAZ</strong> (negatifte Bellman-Ford).',
            'Güncellerken <code>prev[v] = u</code> yaz → sondan başa yolu oku.'
          ],
          resources: [
            { name: '12–13. Hafta — Dijkstra Örnek & Lab', tag: 'Teorik / Lab' }
          ],
          summary: `
            <p><strong>Basitçe nedir &amp; ne işe yarar?</strong> Yolların uzunluk/maliyet (ağırlık) değerleri varken bir noktadan diğer tüm noktalara en kısa/ucuz rotayı bulan algoritmadır (GPS navigasyonu, ağ paket yönlendirme).</p>
            <h4>1. Gevşetme (Relaxation)</h4>
            <div class="formula-box formula-stack">
              <div><strong>Başlangıç:</strong> $d[s] = 0$, diğerleri $\\infty$.</div>
              <div><strong>Gevşetme:</strong> $d[u] + w(u, v) < d[v] \\implies d[v] = d[u] + w(u, v),\\; \\text{prev}[v] = u$.</div>
              <div><strong>Karmaşıklık:</strong> Matris $O(V^2)$ · Min-Heap $O((V + E)\\log V)$ · <strong>Şart:</strong> $w \\ge 0$.</div>
            </div>
            <div class="inline-video-card" data-yt="_lHSawdgXpI" data-title="3 Dakikada Dijkstra Görsel Animasyonu" data-dur="2:46"></div>
            <div class="inline-video-card" data-yt="nFUj0vsMMkU" data-title="Türkçe Dijkstra Tablo Örneği" data-dur="5:35"></div>

            <h4>2. Pseudocode (Dijkstra)</h4>
            <pre class="pseudo-code">Dijkstra(G, start):
  for each v in G:
    dist[v] = INFINITY; prev[v] = NULL; visited[v] = false
  dist[start] = 0

  repeat |V| times:
    u = ziyaret edilmemiş en küçük dist[u]
    visited[u] = true
    for each neighbor v of u (not visited):
      if dist[u] + weight(u, v) &lt; dist[v]:
        dist[v] = dist[u] + weight(u, v)
        prev[v] = u</pre>
          `
        },
        {
          id: 'bil211-4-2',
          title: 'Prim & Kruskal (MST)',
          subtitle: 'Minimum kapsayan ağaç: Prim vs Kruskal karşılaştırması ve pseudocode.',
          priority: 'high',
          priorityLabel: 'Yüksek Olasılık',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'MST daima tam <strong>$V - 1$ kenar</strong> içerir, çevrim olmaz.',
            '<strong>Prim:</strong> Tek düğümden dışarıya en ucuz kenarla büyür (yoğun graf).',
            '<strong>Kruskal:</strong> Kenarları sıralar, çevrim yapmayan en ucuzu alır (seyrek graf).'
          ],
          resources: [
            { name: '13. Hafta — Prim & Kruskal', tag: 'Teorik / Lab' }
          ],
          summary: `
            <h4>1. MST (Minimum Kapsayan Ağaç) Problemi Nedir?</h4>
            <div class="formula-box formula-stack">
              <div><strong>Problem:</strong> Graftaki tüm noktaları en düşük toplam maliyetle bağlamak (ör. tüm mahallelere en az kabloyla fiber çekmek).</div>
              <div><strong>3 Şart:</strong> (1) Tüm $V$ düğümler bağlı olacak · (2) Hiç çevrim olmayacak (daima tam <strong>$V - 1$ kenar</strong>) · (3) Toplam kenar ağırlığı en küçük olacak.</div>
            </div>

            <h4>2. Çözüm Yöntemi 1: Prim Algoritması</h4>
            <div class="formula-box formula-stack">
              <div><strong>Nasıl çalışır?</strong> Tek bir başlangıç düğümünden başlar; her adımda ağaçtan dışarıdaki düğümlere giden <strong>en ucuz kenarı</strong> ekleyerek tek parça büyür.</div>
              <div><strong>Ne zaman ideal?</strong> Çok kenarlı (<strong>yoğun</strong>) graflarda — $O(V^2)$ veya Min-Heap ile $O(E\\log V)$.</div>
            </div>
            <div class="inline-video-card" data-yt="cplfcGZmX7I" data-title="2 Dakikada Prim Algoritması" data-dur="2:17"></div>

            <h4>3. Çözüm Yöntemi 2: Kruskal Algoritması</h4>
            <div class="formula-box formula-stack">
              <div><strong>Nasıl çalışır?</strong> Tüm kenarları ağırlığına göre küçükten büyüğe sıralar; <strong>Union-Find</strong> ile çevrim oluşturmayan en ucuz kenarları $V - 1$ olana kadar toplar.</div>
              <div><strong>Ne zaman ideal?</strong> Az kenarlı (<strong>seyrek</strong>) graflarda — $O(E\\log E)$.</div>
            </div>
            <div class="inline-video-card" data-yt="71UQH7Pr9kU" data-title="2 Dakikada Kruskal Algoritması" data-dur="1:49"></div>

            <h4>4. Kaba Pseudocode (Kruskal)</h4>
            <pre class="pseudo-code">Kruskal(G):
  MST = {}
  kenarları ağırlığa göre küçükten büyüğe sırala
  for each edge (u, v, w):
    if findSet(u) != findSet(v):   // çevrim yoksa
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
      title: 'Hash, Heap & Seçim',
      priority: 'high',
      priorityLabel: 'Sınav Kalıbı',
      lessons: [
        {
          id: 'bil211-5-1',
          title: 'Hash, Heap & Veri Yapısı Seçimi',
          subtitle: 'Çakışma çözümleri, Min/Max Heap ve senaryoya göre hızlı seçim tablosu.',
          priority: 'high',
          priorityLabel: 'Senaryo',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Hash:</strong> Ort. $O(1)$ · Çakışma: Chaining (bağlı liste) veya Open Addressing (Linear/Quadratic/Double).',
            '<strong>Heap:</strong> Tepe okuma $O(1)$, ekleme/çıkarma $O(\\log n)$.',
            'Senaryo sorusunda seçimini mutlaka <strong>Big-O</strong> ile gerekçelendir.'
          ],
          resources: [
            { name: '13. Hafta — Veri Yapısı Seçimi', tag: 'Teorik' }
          ],
          summary: `
            <p><strong>Basitçe nedir &amp; ne işe yarar?</strong> <strong>Hash Tablosu</strong> veriyi formülle doğrudan raftaki yerine koyup ortalama tek adımda ($O(1)$) bulur (ID/cache araması). <strong>Heap</strong> ise en küçük/en büyük elemanı hep tepede tutar (acil servis, görev önceliği kuyruğu).</p>
            <h4>1. Hash &amp; Çakışma Çözümleri</h4>
            <div class="formula-box formula-stack">
              <div><strong>Hash:</strong> $h(k) = k \\bmod m$ · Ort. $O(1)$, en kötü $O(n)$.</div>
              <div><strong>Separate Chaining:</strong> Çakışanlar aynı hücrede bağlı listeye eklenir.</div>
              <div><strong>Open Addressing:</strong> Boş hücre aranır — Linear ($h+i$), Quadratic ($h+i^2$), Double Hashing ($h_1+i\\cdot h_2$).</div>
            </div>
            <div class="inline-video-card" data-yt="Jq9M27r9blE" data-title="Hash Tablosu &amp; Çakışma Çözümleri" data-dur="6:26"></div>

            <h4>2. Heap (Öncelik Kuyruğu)</h4>
            <div class="formula-box formula-stack">
              <div><strong>Nedir?</strong> En küçük (Min-Heap) veya en büyük (Max-Heap) elemanı hep kökte tutan tam ikili ağaçtır.</div>
              <div><strong>Nasıl çalışır?</strong> Dizi olarak saklanır (çocuklar <code>2i+1</code>, <code>2i+2</code>; ebeveyn <code>(i-1)/2</code>). Tepe okuma <strong>$O(1)$</strong>, ekleme (bubble-up) ve silme <strong>$O(\\log n)$</strong>.</div>
            </div>

            <h4>3. Senaryo → Veri Yapısı Tablosu</h4>
            <div class="formula-box formula-stack">
              <div><strong>Hızlı Anahtar–Değer (sırasız):</strong> <strong>Hash Table</strong> — $O(1)$</div>
              <div><strong>Sıralı + Dengeli:</strong> <strong>AVL</strong> (arama yoğun) · <strong>Red-Black</strong> (ekleme/silme yoğun) — $O(\\log n)$</div>
              <div><strong>Autocomplete / Sözlük / Önek:</strong> <strong>Trie</strong> — $O(L)$</div>
              <div><strong>Öncelik Kuyruğu / Acil Servis:</strong> <strong>Min/Max Heap</strong> — $O(\\log n)$</div>
              <div><strong>Rota / Ağ Maliyeti:</strong> Ağırlıksız: <strong>BFS</strong> · Ağırlıklı: <strong>Dijkstra</strong> · En ucuz ağ: <strong>Prim/Kruskal</strong></div>
            </div>
          `
        }
      ]
    },
    {
      id: 'bil211-step-6',
      stepLabel: 'Adım 6',
      title: 'Final Provası',
      priority: 'guaranteed',
      priorityLabel: 'Son Cila',
      lessons: [
        {
          id: 'bil211-6-1',
          title: 'Final Provası (Set A & Set B)',
          subtitle: '50 dakikalık klasik final formatında 2 deneme seti.',
          priority: 'guaranteed',
          priorityLabel: 'Prova',
          isPracticeExam: true,
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Önce kağıtta/tahtada çiz veya tablo kur, sonra <strong>Cevabı Göster</strong> ile kontrol et.',
            'Set A bitince zayıf konuları görüp <strong>Set B</strong> ile pekiştir.'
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
