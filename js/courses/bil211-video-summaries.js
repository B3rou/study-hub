/**
 * BIL211 Per-Video Quick Summaries for Nested Sub-Steps
 */
window.BIL211_VIDEO_SUMMARIES = {
  'gAg_z4vZypI': {
    shortTab: 'Tanım & Denge Faktörü',
    html: `
      <p>AVL ağacı, her düğümde sol ve sağ alt ağaç yükseklikleri farkının ($BF = h_L - h_R$) en fazla $1$ olduğu dengeli ikili arama ağacıdır.</p>
      <div class="formula-box">$$BF(u) = h(\\text{sol}) - h(\\text{sağ}) \\in \\{-1, 0, +1\\}$$</div>
    `
  },
  'gEUwoqlcvUc': {
    shortTab: 'LL, RR, LR, RL',
    html: `
      <p>Dengesizlik $|BF| = 2$ oluştuğunda düz eksenlerde tek rotasyon (<strong>LL $\\to$ Sağa</strong>, <strong>RR $\\to$ Sola</strong>), kırık zikzak eksenlerde çift rotasyon (<strong>LR $\\to$ Sola+Sağa</strong>, <strong>RL $\\to$ Sağa+Sola</strong>) uygulanır.</p>
      <div class="formula-box">Her rotasyondan sonra <strong>Inorder</strong> sıralaması bozulmaz; üçlüdeki ortanca değer her zaman yukarı çıkar.</div>
    `
  },
  'YY0G-m3-a30': {
    shortTab: 'Red-Black Kuralları',
    html: `
      <p>Red-Black ağacı 5 renk kuralıyla yüksekliği $2\\log_2(n+1)$ altında tutar; AVL'ye göre daha az rotasyon yaptığı için sık ekleme/silme yapılan sistemlerde avantajlıdır.</p>
      <div class="formula-box">Kritik 2 kural: <strong>Art arda iki kırmızı düğüm olamaz</strong> ve <strong>kökten her yaprağa siyah düğüm sayısı eşittir</strong>.</div>
    `
  },
  'oxRiw1LD0yg': {
    shortTab: 'Trie (Önek Ağacı)',
    html: `
      <p>Trie, kelimeleri karakter karakter dallandırarak saklar; ortak öneke sahip kelimeler aynı üst yolu paylaşır.</p>
      <div class="formula-box">Arama / Ekleme karmaşıklığı: <strong>$O(L)$</strong> ($L$: aranan kelimenin uzunluğu; toplam kelime sayısından bağımsız).</div>
    `
  },
  'k37orBFt_Zc': {
    shortTab: 'Komşuluk Matrisi',
    html: `
      <p>$V$ düğümlü graf $V\\times V$ boyutlu bir matrisle temsil edilir; $(i, j)$ hücresi kenar varsa $1$ (veya ağırlık), yoksa $0$ olur.</p>
      <div class="formula-box">Bellek: <strong>$O(V^2)$</strong> · Kenar kontrolü: <strong>$O(1)$</strong> · Yoğun graflar için uygundur.</div>
    `
  },
  'SkTSW8JFoek': {
    shortTab: 'Komşuluk Listesi',
    html: `
      <p>Her düğüm yalnızca kendi komşularını bir bağlı liste/dizi içinde tutar; kenar sayısı az (seyrek) graflarda büyük bellek tasarrufu sağlar.</p>
      <div class="formula-box">Bellek: <strong>$O(V + E)$</strong> · Tüm komşuları gezme: $O(\\deg(v))$.</div>
    `
  },
  'PPAp_w_oXzw': {
    shortTab: 'BFS (Kuyruk)',
    html: `
      <p>BFS bir <strong>Kuyruk (FIFO)</strong> ile başlangıçtan seviye seviye yayılır; ağırlıksız grafta en kısa yolu (en az kenar sayısını) verir.</p>
      <div class="formula-box">Karmaşıklık: Listede $O(V + E)$, Matriste $O(V^2)$.</div>
    `
  },
  'a7iztDt4yac': {
    shortTab: 'DFS (Yığın / Özyineleme)',
    html: `
      <p>DFS bir <strong>Yığın (LIFO)</strong> veya özyinelemeli çağrıyla bir dalda sonuna kadar ilerler, tıkanınca geri döner.</p>
      <div class="formula-box">Çevrim tespiti, bağlantılı bileşen ve topolojik sıralamada kullanılır; karmaşıklık $O(V + E)$.</div>
    `
  },
  'bGnLU0oxFIE': {
    shortTab: 'Prim (MST)',
    html: `
      <p>Prim algoritması seçilen başlangıç düğümünden büyüyerek her adımda ağaca en yakın (en düşük ağırlıklı) dış düğümü ekler.</p>
      <div class="formula-box">Toplam kenar sayısı daima $V - 1$ olur; yoğun graflarda etkilidir.</div>
    `
  },
  'BdKSkl02wBQ': {
    shortTab: 'Kruskal (MST)',
    html: `
      <p>Kruskal tüm kenarları ağırlığına göre küçükten büyüğe sıralar ve <strong>çevrim oluşturmayan</strong> en ucuz kenarları sırayla seçerek MST kurar.</p>
      <div class="formula-box">Sıralama odaklıdır: $O(E\\log E)$ · Seyrek graflarda çok pratiktir.</div>
    `
  }
};
