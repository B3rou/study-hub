/**
 * MAT203 Per-Video Quick Summaries for Nested Sub-Steps
 * Maps YouTube Video ID -> { shortTab: string, html: string }
 */
window.MAT203_VIDEO_SUMMARIES = {
  // === Adım 0.1: Minör, Kofaktör ve Determinant ===
  'h4cCHKI-e8k': {
    shortTab: 'Minör & Kofaktör',
    html: `
      <p>Bir $a_{ij}$ elemanının <strong>minörü ($M_{ij}$)</strong>, $i$. satır ve $j$. sütun silindikten sonra kalan alt matrisin determinantıdır. <strong>Kofaktör ($C_{ij}$)</strong> ise minörün dama tahtası işaretiyle çarpılmış halidir.</p>
      <div class="formula-box formula-stack">
        <div>$$C_{ij} = (-1)^{i+j} M_{ij}$$</div>
        <div><strong>İşaret tablosu ($3\\times 3$):</strong> $i+j$ çiftse $(+)$, tekse $(-)$ olur.</div>
      </div>
      <p>Hem büyük determinant açılımında hem de bir sonraki dersteki ek matris ($\\operatorname{adj} A$) hesabında bu iki tanım doğrudan kullanılır.</p>
    `
  },
  'xGv8hngB6tY': {
    shortTab: 'Sarrus & Kofaktör',
    html: `
      <p>$2\\times 2$ matriste $ad - bc$, $3\\times 3$ matriste Sarrus kuralı hızlıdır; $4\\times 4$ ve üzeri matrislerde ise herhangi bir satır veya sütundan <strong>kofaktör açılımı</strong> uygulanır.</p>
      <div class="formula-box formula-stack">
        <div>$$\\det(A) = a_{i1}C_{i1} + a_{i2}C_{i2} + \\dots + a_{in}C_{in}$$</div>
        <div><strong>Altın kural:</strong> İşlem yükünü azaltmak için daima <strong>en çok sıfır içeren</strong> satır veya sütundan aç.</div>
      </div>
    `
  },
  'DlwYWA0P7lY': {
    shortTab: 'Det Özellikleri',
    html: `
      <p>Determinant özellikleri büyük matrisleri üst üçgensel forma getirip köşegen çarpımıyla saniyeler içinde çözmeni sağlar.</p>
      <div class="formula-box formula-stack">
        <div><strong>Satır değişimi:</strong> İki satır yer değiştirirse $\\det$ işaret değiştirir ($-1$).</div>
        <div><strong>Skaler kat:</strong> Bir satır $k$ ile çarpılırsa $\\det$ $k$ katına çıkar; $\\det(kA) = k^n \\det(A)$.</div>
        <div><strong>Satır ekleme:</strong> Bir satırın katını diğerine eklemek $\\det$'i <strong>değiştirmez</strong>.</div>
        <div><strong>Çarpım &amp; Transpoz &amp; Ters:</strong> $\\det(AB)=\\det(A)\\det(B)$, $\\det(A^T)=\\det(A)$, $\\det(A^{-1})=1/\\det(A)$.</div>
      </div>
    `
  },

  // === Adım 0.2: Ters Matris ===
  'KDyx1gmX9c8': {
    shortTab: 'Tersin Şartı',
    html: `
      <p>Bir matrisin tersinin ($A^{-1}$) var olabilmesi için iki temel şart vardır: matris <strong>kare ($n\\times n$)</strong> olmalı ve determinantı sıfırdan farklı olmalıdır.</p>
      <div class="formula-box formula-stack">
        <div><strong>Tekil olmayan (tersinir):</strong> $\\det(A) \\neq 0 \\iff A^{-1}$ vardır.</div>
        <div><strong>Tekil (tersi yok):</strong> $\\det(A) = 0 \\iff A^{-1}$ yoktur.</div>
      </div>
    `
  },
  'EW5bi6tQtqk': {
    shortTab: '2×2 Kısayol',
    html: `
      <p>$2\\times 2$ matrislerde ek matrisle uğraşmadan ana köşegen elemanlarını yer değiştirip yedek köşegenin işaretini ters çevirerek tersi tek adımda yazabilirsin.</p>
      <div class="formula-box">$$\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$$</div>
    `
  },
  'R0NibwbtJJ0': {
    shortTab: 'Ek Matris',
    html: `
      <p><strong>Ek matris ($\\operatorname{adj} A$)</strong>, her elemanın kofaktöründen oluşan kofaktör matrisi $C$'nin <strong>transpozudur</strong>.</p>
      <div class="formula-box formula-stack">
        <div>$$\\operatorname{adj}(A) = C^{T}$$</div>
        <div><strong>Dikkat:</strong> $(i, j)$ konumundaki kofaktör $C_{ij}$, ek matriste $(j, i)$ konumuna yerleşir.</div>
      </div>
    `
  },
  'EWqj9telgQ8': {
    shortTab: 'Ek Matrisle Ters',
    html: `
      <p>Ek matrisi determinant değerine böldüğünde $A^{-1}$ doğrudan elde edilir; sınavda tek bir eleman ($A^{-1}_{ij}$) sorulduğunda tüm matrisi bulmana gerek yoktur.</p>
      <div class="formula-box formula-stack">
        <div>$$A^{-1} = \\frac{1}{\\det(A)}\\,\\operatorname{adj}(A)$$</div>
        <div><strong>Tek eleman kısayolu:</strong> $(A^{-1})_{ij} = \\dfrac{C_{ji}}{\\det(A)}$</div>
      </div>
    `
  },
  'LJ3WzHna3SM': {
    shortTab: 'Gauss-Jordan',
    html: `
      <p>Gauss-Jordan yönteminde $[A \\mid I]$ genişletilmiş matrisine yalnızca satır işlemleri uygulanır; sol taraf $I$ birim matrisine dönüştüğünde sağ tarafta otomatik olarak $A^{-1}$ oluşur.</p>
      <div class="formula-box">$$[A \\mid I] \\xrightarrow{\\text{RREF}} [I \\mid A^{-1}]$$</div>
    `
  },

  // === Adım 2.2: Lineer Bağımsızlık & Wronskian ===
  'Vil1SIL95CQ': {
    shortTab: 'Bağımsızlık',
    html: `
      <p>Bir vektör kümesinin lineer bağımsız olması, hiçbir vektörün diğerlerinin lineer birleşimi olarak yazılamaması demektir.</p>
      <div class="formula-box formula-stack">
        <div>$c_1 v_1 + c_2 v_2 + \\dots + c_k v_k = \\mathbf{0} \\implies$ yalnızca $c_1 = \\dots = c_k = 0$ ise <strong>bağımsızdır</strong>.</div>
        <div><strong>Kare matris kısayolu:</strong> $n$ vektör $\\mathbb{R}^n$'de ise $\\det(A) \\neq 0 \\iff$ lineer bağımsızdır.</div>
      </div>
    `
  },
  'Ou3XFGNG42M': {
    shortTab: 'Wronskian',
    html: `
      <p>Fonksiyon ve polinomların lineer bağımsızlığını test etmek için kendileri ve ardışık türevlerinden kurulan <strong>Wronskian determinantı</strong> kullanılır.</p>
      <div class="formula-box formula-stack">
        <div>$$W(x) = \\det\\begin{bmatrix} f_1 & f_2 & \\dots & f_n \\\\ f_1' & f_2' & \\dots & f_n' \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)} & f_2^{(n-1)} & \\dots & f_n^{(n-1)} \\end{bmatrix}$$</div>
        <div>Herhangi bir $x_0$ noktasında $W(x_0) \\neq 0$ ise fonksiyonlar <strong>lineer bağımsızdır</strong>.</div>
      </div>
    `
  },

  // === Adım 2.3: Taban & Boyut ===
  'Dyf1kVI1pY4': {
    shortTab: 'Taban (Baz)',
    html: `
      <p>Bir kümenin $V$ vektör uzayının <strong>tabanı (bazı)</strong> olması için iki şartı aynı anda sağlaması gerekir: uzayı <strong>germeli</strong> ve <strong>lineer bağımsız</strong> olmalıdır.</p>
      <div class="formula-box formula-stack">
        <div><strong>Kısayol:</strong> $\\dim(V) = n$ biliniyorsa tam $n$ vektör için yalnızca lineer bağımsızlığı ($\\det \\neq 0$) göstermek yeterlidir.</div>
      </div>
    `
  },
  'Dy-x_fBTCBc': {
    shortTab: 'Boyut',
    html: `
      <p><strong>Boyut ($\\dim V$)</strong>, bir vektör uzayının herhangi bir tabanındaki eleman sayısıdır ve tüm tabanlar için sabittir.</p>
      <div class="formula-box formula-stack">
        <div>$\\dim(\\mathbb{R}^n) = n$, &nbsp; $\\dim(P_n) = n + 1$, &nbsp; $\\dim(M_{m\\times n}) = m\\cdot n$</div>
      </div>
    `
  },

  // === Adım 3.1: Satır, Sütun Uzayı ve Rank ===
  'AJwXf8STtmI': {
    shortTab: 'Satır Uzayı',
    html: `
      <p>Elementer satır işlemleri satır uzayını değiştirmez; bu nedenle matrisi eşelon/RREF forma getirdikten sonra <strong>sıfır olmayan satırlar</strong> doğrudan $\\operatorname{Row}(A)$ tabanını verir.</p>
      <div class="formula-box">$\\dim(\\operatorname{Row} A) =$ RREF'teki sıfır olmayan satır (pivot) sayısı $= r$.</div>
    `
  },
  'YfS5_dOEI0M': {
    shortTab: 'Sütun Uzayı',
    html: `
      <p>Satır işlemleri sütun uzayını değiştirdiği için RREF sütunlarını <strong>alamazsın</strong>; RREF'te pivot bulunan sütun numaralarını tespit edip <strong>orijinal $A$ matrisindeki</strong> o sütunları seçersin.</p>
      <div class="formula-box">$\\operatorname{Col}(A)$ tabanı $=$ Pivot sütunlarının <strong>orijinal $A$</strong>'daki karşılıkları ($\\dim = r$).</div>
    `
  },
  'ULVz61wZ-Lo': {
    shortTab: 'Rank',
    html: `
      <p>Bir matrisin <strong>rankı ($\\operatorname{rank}(A) = r$)</strong>, eşelon formdaki pivot sayısına eşittir ve hem satır hem sütun uzayının ortak boyutunu verir.</p>
      <div class="formula-box">$\\operatorname{rank}(A) = \\dim(\\operatorname{Row} A) = \\dim(\\operatorname{Col} A) \\le \\min(m, n)$</div>
    `
  },

  // === Adım 3.2: Sıfır Uzayı & Ax = b Tutarlılığı ===
  '3q2BW-CGoE0': {
    shortTab: 'Sıfır Uzayı',
    html: `
      <p><strong>Sıfır uzayı ($\\operatorname{Null} A$)</strong>, $Ax = \\mathbf{0}$ homojen sisteminin çözüm kümesidir. RREF'te pivotsuz sütunlara karşılık gelen serbest değişkenler kadar taban vektörü çıkar.</p>
      <div class="formula-box formula-stack">
        <div><strong>Rank–Sıfırlık Teoremi:</strong> $\\operatorname{rank}(A) + \\dim(\\operatorname{Null} A) = n$</div>
        <div><strong>Sol Sıfır Uzayı:</strong> $A^T y = \\mathbf{0}$ çözümüdür ve $\\dim(\\operatorname{Null} A^T) = m - r$.</div>
      </div>
    `
  },
  'NZIoSgAPLKE': {
    shortTab: 'Ax = b Tutarlılığı',
    html: `
      <p>$Ax = b$ sisteminin üç çözüm durumu vardır: tek çözüm (tutarlı), sonsuz çözüm (tutarlı) ve çözüm yok (tutarsız). Genişletilmiş matriste $[0\\;\\dots\\;0 \\mid c]$ ($c \\neq 0$) satırı çıkarsa sistem <strong>tutarsızdır</strong>.</p>
      <div class="formula-box formula-stack">
        <div>$Ax = b$ tutarlıdır $\\iff \\operatorname{rank}(A) = \\operatorname{rank}([A \\mid b]) \\iff b \\in \\operatorname{Col}(A) \\iff b \\perp \\operatorname{Null}(A^T)$</div>
      </div>
    `
  },

  // === Adım 4.1: İç Çarpım, Norm, Diklik, Açı ===
  '99G79Qqvjt8': {
    shortTab: '4 Aksiyom',
    html: `
      <p>Bir $\\langle u, v\\rangle$ işleminin iç çarpım olabilmesi için şu <strong>4 şartı</strong> eksiksiz sağlaması gerekir:</p>
      <div class="formula-box formula-stack">
        <div><strong>1) Simetri:</strong> $\\langle u, v\\rangle = \\langle v, u\\rangle$</div>
        <div><strong>2) Toplamsallık:</strong> $\\langle u + v, w\\rangle = \\langle u, w\\rangle + \\langle v, w\\rangle$</div>
        <div><strong>3) Homojenlik:</strong> $\\langle ku, v\\rangle = k\\langle u, v\\rangle$</div>
        <div><strong>4) Pozitif tanımlılık:</strong> $\\langle u, u\\rangle \\ge 0$ ve $\\langle u, u\\rangle = 0 \\iff u = \\mathbf{0}$</div>
      </div>
    `
  },
  'gqIYDLcnKkw': {
    shortTab: 'Standart (Dot)',
    html: `
      <p><strong>Standart iç çarpım (nokta çarpım / dot product)</strong>, $\\mathbb{R}^n$'de aynı konumdaki bileşenlerin çarpılıp toplanmasıyla elde edilen en yaygın iç çarpım özel halidir.</p>
      <div class="formula-box">$$u \\cdot v = u_1 v_1 + u_2 v_2 + \\dots + u_n v_n$$</div>
    `
  },
  'vyIQa7N7KtU': {
    shortTab: 'Uzunluk & Birim',
    html: `
      <p>Her iç çarpım kendi <strong>uzunluk (norm)</strong> ve <strong>uzaklık</strong> kavramını tanımlar. Uzunluğu $1$ olan vektöre <strong>birim vektör</strong> denir.</p>
      <div class="formula-box formula-stack">
        <div>$$\\|u\\| = \\sqrt{\\langle u, u\\rangle}, \\qquad d(u, v) = \\|u - v\\|$$</div>
        <div><strong>Birimleştirme:</strong> $\\hat{u} = \\dfrac{u}{\\|u\\|}$</div>
      </div>
    `
  },
  'Z7aCN5dl1Ag': {
    shortTab: 'Diklik',
    html: `
      <p>İki vektörün veya iki polinom/fonksiyonun verilen iç çarpıma göre <strong>dik (ortogonal)</strong> olması için iç çarpımlarının sıfır olması gerekir.</p>
      <div class="formula-box formula-stack">
        <div>$$u \\perp v \\iff \\langle u, v\\rangle = 0$$</div>
        <div><strong>Polinomlarda:</strong> $\\langle p, q\\rangle = \\displaystyle\\int_0^1 p(t)q(t)\\,dt = 0$</div>
      </div>
    `
  },
  'Q-Yt4z1siGc': {
    shortTab: 'Açı',
    html: `
      <p>Sıfır olmayan iki eleman arasındaki açının kosinüsü, iç çarpımın normlar çarpımına bölünmesiyle bulunur.</p>
      <div class="formula-box">$$\\cos\\theta = \\frac{\\langle u, v\\rangle}{\\|u\\|\\,\\|v\\|}$$</div>
    `
  },

  // === Adım 4.3: Dik İzdüşüm ===
  'TR_h4Rs4T-4': {
    shortTab: 'Vektöre İzdüşüm',
    html: `
      <p>Bir $b$ vektörünün sıfır olmayan $v$ vektörü üzerindeki <strong>dik izdüşümü</strong>, $b$'nin $v$ doğrultusundaki gölgesidir ve Gram-Schmidt yönteminin temel yapıtaşıdır.</p>
      <div class="formula-box">$$\\operatorname{izd}_v(b) = \\frac{\\langle b, v\\rangle}{\\langle v, v\\rangle}\\,v$$</div>
    `
  },
  'NP0EKtfs8qI': {
    shortTab: 'Altuzaya İzdüşüm',
    html: `
      <p>$W$ alt uzayının <strong>dik tabanı</strong> $\\{v_1, \\dots, v_k\\}$ verildiğinde $b$'nin $W$ üzerindeki dik izdüşümü, her taban vektörü üzerindeki izdüşümlerin toplamıdır.</p>
      <div class="formula-box formula-stack">
        <div>$$\\operatorname{izd}_W(b) = \\sum_{i=1}^{k} \\frac{\\langle b, v_i\\rangle}{\\langle v_i, v_i\\rangle}\\,v_i$$</div>
        <div><strong>Dik ayrışım:</strong> $b = w + u$ ($w = \\operatorname{izd}_W b \\in W$ ve $u = b - w \\in W^\\perp$).</div>
      </div>
    `
  },

  // === Adım 4.2: Gram-Schmidt & W⊥ ===
  '8tq50VqeViw': {
    shortTab: 'Ortogonal Küme',
    html: `
      <p>Bir kümedeki farklı her iki vektörün iç çarpımı sıfırsa ($\\langle v_i, v_j\\rangle = 0$, $i \\neq j$) o kümeye <strong>ortogonal (dik) küme</strong> denir.</p>
      <div class="formula-box">$\\langle v_i, v_j\\rangle = 0 \\quad (\\forall i \\neq j)$ — Sıfır vektörü içermeyen her ortogonal küme otomatik olarak lineer bağımsızdır.</div>
    `
  },
  'ZifHTgyw_us': {
    shortTab: 'Ortogonal Baz',
    html: `
      <p>Hem <strong>ortogonal küme</strong> olan hem de uzayı geren (taban şartlarını sağlayan) kümeye <strong>ortogonal baz (dik taban)</strong> denir.</p>
      <div class="formula-box">Ortogonal Baz $=$ Taban (gerer + bağımsız) $+$ İkişer ikişer diklik ($\\langle v_i, v_j\\rangle = 0$).</div>
    `
  },
  'fCG7lo3wVsc': {
    shortTab: 'Ortonormal Küme',
    html: `
      <p>Bir ortogonal kümedeki her vektörün uzunluğu (normu) ayrıca $1$'e eşitse bu kümeye <strong>ortonormal küme</strong> denir.</p>
      <div class="formula-box">$$\\langle q_i, q_j\\rangle = \\begin{cases} 0, & i \\neq j \\\\ 1, & i = j \\end{cases}$$</div>
    `
  },
  'MpQ0GXEZh4A': {
    shortTab: 'Ortonormal Baz',
    html: `
      <p>Hem uzayın <strong>tabanı</strong> hem de <strong>ortonormal küme</strong> olan yapıya <strong>ortonormal baz</strong> denir. İzdüşüm formüllerinde tüm paydalar $1$ olduğu için en konforlu tabandır.</p>
      <div class="formula-box">Ortogonal bazdan ortonormal baza geçiş: $q_i = \\dfrac{v_i}{\\|v_i\\|}$.</div>
    `
  },
  'tZpr56ZlsPo': {
    shortTab: 'Gram-Schmidt',
    html: `
      <p>Gram-Schmidt yöntemi herhangi bir $\\{u_1, u_2, u_3\\}$ tabanından önceki vektörler üzerindeki izdüşümleri çıkararak <strong>dik taban</strong> $\\{v_1, v_2, v_3\\}$ üretir.</p>
      <div class="formula-box formula-stack">
        <div>$$v_1 = u_1, \\qquad v_2 = u_2 - \\frac{\\langle u_2, v_1\\rangle}{\\langle v_1, v_1\\rangle} v_1$$</div>
        <div>$$v_3 = u_3 - \\frac{\\langle u_3, v_1\\rangle}{\\langle v_1, v_1\\rangle} v_1 - \\frac{\\langle u_3, v_2\\rangle}{\\langle v_2, v_2\\rangle} v_2$$</div>
      </div>
      <p>Ortonormal taban isteniyorsa en sonda $q_i = v_i / \\|v_i\\|$ ile birimleştir.</p>
    `
  },
  '4rWTpLg-Ssk': {
    shortTab: 'Dik Tümleyen W⊥',
    html: `
      <p><strong>Ortogonal tümleyen ($W^\\perp$)</strong>, $W$ alt uzayındaki her vektöre dik olan tüm vektörlerin oluşturduğu alt uzaydır.</p>
      <div class="formula-box formula-stack">
        <div>$x \\in W^\\perp \\iff \\langle x, w_i\\rangle = 0$ ($W$'nin her taban vektörü $w_i$ için).</div>
        <div><strong>Boyut kuralı:</strong> $\\dim(W) + \\dim(W^\\perp) = \\dim(V)$.</div>
      </div>
    `
  },

  // === Adım 4.4: A = QR Ayrışımı ===
  'qgmAODrVqXw': {
    shortTab: 'Ortogonal Matris',
    html: `
      <p>Sütunları <strong>ortonormal</strong> vektörlerden oluşan kare $Q$ matrisine <strong>ortogonal matris</strong> denir. En kritik özelliği, tersinin doğrudan transpozuna eşit olmasıdır.</p>
      <div class="formula-box formula-stack">
        <div>$$Q^T Q = I \\implies Q^{-1} = Q^T$$</div>
        <div>$\\det(Q) = \\pm 1$ ve ortogonal matrisler vektör uzunluğunu korur ($\\|Qx\\| = \\|x\\|$).</div>
      </div>
    `
  },
  'OsH8jWm4tyk': {
    shortTab: 'A = QR Temel',
    html: `
      <p>Sütunları lineer bağımsız bir $A$ matrisi, sütunları Gram-Schmidt ile ortonormalleştirilmiş $Q$ ve üst üçgensel $R$ matrislerinin çarpımı ($A = QR$) olarak yazılır.</p>
      <div class="formula-box formula-stack">
        <div>$$A = Q R, \\qquad R_{ij} = \\langle q_i, a_j\\rangle \\; (i \\le j)$$</div>
        <div>$i > j$ için $R_{ij} = 0$ olduğundan $R$ daima üst üçgenseldir.</div>
      </div>
    `
  },
  'k-bhAxIAOc8': {
    shortTab: 'R = QᵀA Kısayol',
    html: `
      <p>$Q$'yu Gram-Schmidt ile bulduktan sonra $R$'nin elemanlarını tek tek iç çarpımla yazmak yerine $A = QR$ eşitliğini soldan $Q^T$ ile çarparak tek matris çarpımında $R$'yi bulabilirsin.</p>
      <div class="formula-box">$$Q^T A = Q^T Q R = I R \\implies R = Q^T A$$</div>
    `
  },

  // === Adım 5.1: En Küçük Kareler ===
  'CXk30OZwK-Y': {
    shortTab: 'Normal Denklemler',
    html: `
      <p>$Ax = b$ tutarsız (çözümsüz) olduğunda $\\|b - Ax\\|$ hatasını en küçükleyen $\\hat{x}$ çözümü <strong>normal denklemler</strong> çözülerek bulunur.</p>
      <div class="formula-box formula-stack">
        <div>$$A^T A \\hat{x} = A^T b$$</div>
        <div><strong>Hata vektörü:</strong> $e = b - A\\hat{x}$ ve en küçük kareler hatası $\\|e\\|$ (sağlama: $A^T e = \\mathbf{0}$).</div>
      </div>
    `
  },
  'XBG2ZQCpm9k': {
    shortTab: 'Doğru / Eğri Uydurma',
    html: `
      <p>$(x_i, y_i)$ veri noktalarına en iyi uyan doğruyu ($y = c_0 + c_1 x$) veya parabolü ($y = c_0 + c_1 x + c_2 x^2$) bulmak için noktaları denklemde yerine koyup tutarsız $A\\hat{x} = b$ sistemine normal denklemler uygulanır.</p>
      <div class="formula-box">Doğru uydurmada $A$'nın 1. sütunu hep $1$, 2. sütunu $x_i$ değerleri, $b$ ise $y_i$ değerleridir.</div>
    `
  },

  // === Adım 6.1: Özdeğer ve Özvektör Temelleri ===
  'M7_Uj42CDq4': {
    shortTab: 'Temel Kavram',
    html: `
      <p>$Ax = \\lambda x$ ($x \\neq \\mathbf{0}$) eşitliğini sağlayan $\\lambda$ sayısına <strong>özdeğer</strong>, $x$'e <strong>özvektör</strong> denir.</p>
      <div class="formula-box formula-stack">
        <div><strong>1)</strong> $\\det(A - \\lambda I) = 0$ denkleminden $\\lambda$ değerlerini bul.</div>
        <div><strong>2)</strong> Her $\\lambda$ için $(A - \\lambda I)x = \\mathbf{0}$ homojen sistemini çöz.</div>
      </div>
    `
  },
  '0b8QoN_26jk': {
    shortTab: '2×2 (3 Durum)',
    html: `
      <p>$2\\times 2$ karakteristik denklemde üç durum oluşabilir: iki farklı reel kök (iki bağımsız özvektör), çift katlı reel kök (1 veya 2 özvektör) veya eşlenik karmaşık kökler.</p>
      <div class="formula-box"><strong>Hızlı formül ($2\\times 2$):</strong> $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$</div>
    `
  },
  'v9GpJSlQqHY': {
    shortTab: 'Özdeğer Özellikleri',
    html: `
      <p>Matrisi bilmeden yalnızca özdeğerlerinden yeni matrislerin determinantını, izini ve özdeğerlerini saniyeler içinde bulabilirsin.</p>
      <div class="formula-box formula-stack">
        <div>$\\sum \\lambda_i = \\operatorname{tr}(A), \\qquad \\prod \\lambda_i = \\det(A)$</div>
        <div>$A \\to \\lambda$ ise: $A^T \\to \\lambda$, &nbsp; $A^k \\to \\lambda^k$, &nbsp; $A^{-1} \\to \\frac{1}{\\lambda}$, &nbsp; $cA \\to c\\lambda$, &nbsp; $A + cI \\to \\lambda + c$</div>
      </div>
    `
  },

  // === Adım 6.2: 3×3 & Katlılık ===
  '-8x1TmGxXic': {
    shortTab: '3×3 Farklı Kök',
    html: `
      <p>$3\\times 3$ matriste üç farklı özdeğer çıktığında her biri için $(A - \\lambda I)x = \\mathbf{0}$ sisteminden en az bir özvektör gelir ve bu 3 özvektör otomatik olarak lineer bağımsızdır.</p>
      <div class="formula-box">3 farklı özdeğer $\\implies$ 3 bağımsız özvektör $\\implies$ matris <strong>kesinlikle köşegenleştirilebilir</strong>.</div>
    `
  },
  'QnIBq-VsSc8': {
    shortTab: '3×3 Çift Katlı',
    html: `
      <p>Tekrarlı kök çıkan $3\\times 3$ matriste $(A - \\lambda I)x = \\mathbf{0}$ sisteminden kaç serbest değişken (bağımsız özvektör) çıktığını RREF ile bulursun.</p>
      <div class="formula-box formula-stack">
        <div>2 satır sıfırlanırsa $\\implies$ 2 serbest değişken $\\implies$ 2 bağımsız özvektör çıkar.</div>
        <div>Yalnızca 1 satır sıfırlanırsa $\\implies$ 1 serbest değişken $\\implies$ 1 özvektör çıkar.</div>
      </div>
    `
  },
  'EjC5cfOV4WA': {
    shortTab: 'Cebirsel Katlılık (CK)',
    html: `
      <p><strong>Cebirsel Katlılık (Algebraic Multiplicity — CK)</strong>, bir $\\lambda$ özdeğerinin karakteristik denklemde kaç kez kök olarak tekrar ettiğini (çarpanının üssünü) gösterir.</p>
      <div class="formula-box formula-stack">
        <div>Örnek: $(\\lambda - 3)^2(\\lambda - 5)(\\lambda + 2) = 0$ ise $\\text{CK}(3) = 2$, $\\text{CK}(5) = 1$, $\\text{CK}(-2) = 1$.</div>
        <div>$n\\times n$ bir matriste tüm özdeğerlerin CK toplamı her zaman $n$'e eşittir.</div>
      </div>
    `
  },
  '41Jn56uyho4': {
    shortTab: 'Geometrik Katlılık (GK)',
    html: `
      <p><strong>Geometrik Katlılık (Geometric Multiplicity — GK)</strong>, bir $\\lambda$ özdeğerine karşılık çıkan lineer bağımsız özvektör (serbest değişken) sayısıdır.</p>
      <div class="formula-box formula-stack">
        <div>$$1 \\le \\text{GK}(\\lambda) = \\dim(\\operatorname{Null}(A - \\lambda I)) = n - \\operatorname{rank}(A - \\lambda I) \\le \\text{CK}(\\lambda)$$</div>
        <div>$\\text{CK}(\\lambda) = 1$ olan her özdeğerde otomatik olarak $\\text{GK}(\\lambda) = 1$ çıkar; tekrarlı köklerde her özdeğer için $\\text{GK} = \\text{CK}$ sağlanması bir sonraki adım olan köşegenleştirmenin ana şartıdır.</div>
      </div>
    `
  },

  // === Adım 6.3: Köşegenleştirme & Cayley-Hamilton ===
  '2IPZa7o8_8c': {
    shortTab: 'Köşegenleştirme',
    html: `
      <p>$n$ tane bağımsız özvektör $P$'nin sütunlarına, karşılık gelen özdeğerler aynı sırayla $D$'nin köşegenine yazıldığında $A = P D P^{-1}$ ayrışımı elde edilir.</p>
      <div class="formula-box formula-stack">
        <div>$$P^{-1} A P = D \\iff A = P D P^{-1}$$</div>
        <div><strong>Sıra kuralı:</strong> $P$'deki $j$. sütun, $D$'deki $(j,j)$ özdeğerinin özvektörü olmak zorundadır.</div>
      </div>
    `
  },
  'G3sDSRsCKco': {
    shortTab: '3×3 Detaylı',
    html: `
      <p>$3\\times 3$ köşegenleştirmede sırasıyla: 3 özdeğeri bul → 3 bağımsız özvektörü çıkar → $P$ ve $D$'yi aynı sırayla kur → gerekirse $P^{-1}$ hesaplayıp $P^{-1}AP = D$ sağlamasını yap.</p>
      <div class="formula-box"><strong>Unutma:</strong> $\\lambda = 0$ özdeğeri olan (tersi olmayan) bir matris bile 3 bağımsız özvektörü varsa köşegenleştirilebilir!</div>
    `
  },
  'wrztfXIBZrM': {
    shortTab: 'Büyük Üs (Aᵏ)',
    html: `
      <p>Köşegen matrisin $k$. kuvveti yalnızca köşegen elemanlarının $k$. kuvveti alınarak bulunur; bu sayede $A^{100}$ gibi büyük üsler saniyeler içinde hesaplanır.</p>
      <div class="formula-box">$$A^k = P D^k P^{-1}, \\qquad D^k = \\operatorname{diag}(\\lambda_1^k, \\lambda_2^k, \\dots, \\lambda_n^k)$$</div>
    `
  },
  'JJQA3ZeyLJM': {
    shortTab: 'Cayley–Hamilton',
    html: `
      <p><strong>Cayley–Hamilton Teoremi:</strong> Her $n\\times n$ kare matris kendi karakteristik denklemini sağlar. $p(\\lambda) = \\det(A - \\lambda I)$ polinomunda $\\lambda$ yerine $A$ (sabit $c$ yerine $cI$) yazıldığında sıfır matrisi çıkar.</p>
      <div class="formula-box">$$p(\\lambda) = 0 \\implies p(A) = \\mathbf{0}$$</div>
    `
  },
  'KbjZwkMY1So': {
    shortTab: 'CH: Ters & Üs Düşürme',
    html: `
      <p>Karakteristik polinomda sabit terim sıfırdan farklıysa ($\\det A \\neq 0$), $p(A) = \\mathbf{0}$ denkleminde $I$ matrisini yalnız bırakıp her iki tarafı $A^{-1}$ ile çarparak $A^{-1}$ doğrudan bulunur. Aynı denklemden en yüksek $A^n$ üssünü yalnız bırakarak <strong>yüksek üsler ($A^3, A^4$)</strong> de indirgenebilir.</p>
      <div class="formula-box formula-stack">
        <div><strong>Ters alma örneği:</strong> $A^2 - 5A + 4I = \\mathbf{0} \\implies 4I = 5A - A^2 \\implies A^{-1} = \\frac{1}{4}(5I - A)$</div>
        <div><strong>Üs düşürme örneği:</strong> $A^2 = 5A - 4I \\implies A^3 = 5A^2 - 4A = 5(5A - 4I) - 4A = 21A - 20I$</div>
        <div><strong>Tuzak:</strong> Karakteristik polinomda sabit terim yoksa $\\lambda = 0$ köktür ve $A^{-1}$ <strong>yoktur</strong>.</div>
      </div>
    `
  }
};
