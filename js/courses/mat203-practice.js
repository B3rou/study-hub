/**
 * MAT203 — Lineer Cebir - Final: Ders Bazlı Alıştırma Soruları ("Soru Çöz")
 * 17 ana dersin tamamı için 3'er kademeli soru (Temel, Sınav Kalıbı, Tuzak/Ayırt Edici).
 * Tüm sayısal çözümler tam kesir aritmetiğiyle doğrulanmıştır.
 */
window.MAT203_PRACTICE = {
  'mat203-0-1': [
    {
      id: 'p-0-1-1',
      level: 'Temel',
      topic: 'Kofaktör Açılımı (3×3)',
      question:
        '$$A = \\begin{bmatrix} 3 & 0 & -1 \\\\ 2 & 4 & 1 \\\\ 0 & 0 & 5 \\end{bmatrix}$$ matrisinin determinantını en uygun satır veya sütundan kofaktör açarak bulun.',
      solution: `
        <p>En çok sıfır 3. satırda olduğu için 3. satırdan kofaktör açalım ($C_{33}$ işareti $(-1)^{3+3} = +$):</p>
        <div>$$\\det(A) = 0 - 0 + 5 \\cdot \\det\\begin{bmatrix} 3 & 0 \\\\ 2 & 4 \\end{bmatrix} = 5 \\cdot (3\\cdot 4 - 0) = 60$$</div>
      `
    },
    {
      id: 'p-0-1-2',
      level: 'Sınav Kalıbı',
      topic: 'Minör ve Kofaktör',
      question:
        '$$B = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 1 & 0 & 6 \\end{bmatrix}$$ matrisinin $M_{23}$ minörünü ve $C_{23}$ kofaktörünü hesaplayın.',
      solution: `
        <p>2. satır ve 3. sütunu sildiğimizde kalan $2\\times 2$ matrisin determinantı minörü verir:</p>
        <div>$$M_{23} = \\det\\begin{bmatrix} 1 & 2 \\\\ 1 & 0 \\end{bmatrix} = 1\\cdot 0 - 2\\cdot 1 = -2$$</div>
        <div>$$C_{23} = (-1)^{2+3} M_{23} = -(-2) = 2$$</div>
      `
    },
    {
      id: 'p-0-1-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Karakteristik Polinom & Kofaktör',
      question:
        '$$A = \\begin{bmatrix} 2 & 0 & 0 \\\\ 1 & 3 & 1 \\\\ 0 & 2 & 4 \\end{bmatrix}$$ için $\\det(A - \\lambda I) = 0$ denklemini dağıtmadan kofaktör açarak çözün.',
      solution: `
        <p>1. satırda iki sıfır olduğundan doğrudan 1. satırdan açarsak çarpan dışarıda kalır:</p>
        <div>$$\\det(A - \\lambda I) = (2 - \\lambda)\\det\\begin{bmatrix} 3-\\lambda & 1 \\\\ 2 & 4-\\lambda \\end{bmatrix} = (2 - \\lambda)\\bigl((3-\\lambda)(4-\\lambda) - 2\\bigr)$$</div>
        <div>$$(2 - \\lambda)(\\lambda^2 - 7\\lambda + 10) = (2 - \\lambda)(\\lambda - 5)(\\lambda - 2) = 0 \\implies \\lambda = 2,\\; 2,\\; 5$$</div>
      `
    },
    {
      id: 'p-0-1-4',
      level: 'Uygulama Kalıbı',
      topic: '4×4 Determinant Açılımı',
      question:
        '$$A = \\begin{bmatrix} 2 & 0 & 1 & 0 \\\\ 0 & 3 & 0 & 1 \\\\ 1 & 0 & 2 & 0 \\\\ 0 & 2 & 0 & 4 \\end{bmatrix}$$ $4\\times 4$ matrisinin determinantını kofaktör açılımıyla hesaplayın.',
      solution: `
        <p>1. satırdan kofaktör açalım ($a_{11}=2$ artı, $a_{13}=1$ artı):</p>
        <div>$$\\det(A) = 2\\det\\begin{bmatrix} 3 & 0 & 1 \\\\ 0 & 2 & 0 \\\\ 2 & 0 & 4 \\end{bmatrix} + 1\\det\\begin{bmatrix} 0 & 3 & 1 \\\\ 1 & 0 & 0 \\\\ 0 & 2 & 4 \\end{bmatrix}$$</div>
        <p>Her iki $3\\times 3$ matrisi de 2. satırından açarsak:<br>
        1. minör $= +2(3\\cdot 4 - 1\\cdot 2) = 20$, &nbsp; 2. minör $= -1(3\\cdot 4 - 1\\cdot 2) = -10$.</p>
        <div>$$\\det(A) = 2(20) + 1(-10) = 30$$</div>
      `
    }
  ],

  'mat203-0-2': [
    {
      id: 'p-0-2-1',
      level: 'Temel',
      topic: '2×2 Ters Matris Kısayolu',
      question:
        '$$A = \\begin{bmatrix} 5 & 2 \\\\ 7 & 3 \\end{bmatrix}$$ matrisinin tersini ($A^{-1}$) bulun ve $A \\cdot A^{-1} = I$ sağlamasını yapın.',
      solution: `
        <p>$\\det(A) = 5\\cdot 3 - 2\\cdot 7 = 1$ olduğundan:</p>
        <div>$$A^{-1} = \\frac{1}{1}\\begin{bmatrix} 3 & -2 \\\\ -7 & 5 \\end{bmatrix} = \\begin{bmatrix} 3 & -2 \\\\ -7 & 5 \\end{bmatrix}$$</div>
        <p>Kontrol: $5\\cdot 3 + 2\\cdot(-7) = 1$ ve $5\\cdot(-2) + 2\\cdot 5 = 0$ (doğru).</p>
      `
    },
    {
      id: 'p-0-2-2',
      level: 'Sınav Kalıbı',
      topic: 'Ek Matris (Adjoint) Tek Eleman',
      question:
        '$$A = \\begin{bmatrix} 1 & 0 & 1 \\\\ 2 & 1 & 0 \\\\ 0 & 1 & 3 \\end{bmatrix}$$ matrisi için tüm tersi bulmadan yalnızca $(A^{-1})_{31}$ elemanını ek matris yöntemiyle hesaplayın.',
      solution: `
        <p><strong>1) Determinant (1. satırdan):</strong> $\\det(A) = 1(3 - 0) - 0 + 1(2 - 0) = 5$.</p>
        <p><strong>2) Ek matris transpoz kuralı:</strong> $(A^{-1})_{31} = \\dfrac{(\\operatorname{adj} A)_{31}}{\\det(A)} = \\dfrac{C_{13}}{\\det(A)}$:</p>
        <div>$$C_{13} = (-1)^{1+3}\\det\\begin{bmatrix} 2 & 1 \\\\ 0 & 1 \\end{bmatrix} = +2 \\implies (A^{-1})_{31} = \\frac{2}{5}$$</div>
      `
    },
    {
      id: 'p-0-2-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Tekillik Şartı (det = 0)',
      question:
        '$$A = \\begin{bmatrix} 1 & a \\\\ 2 & 6 \\end{bmatrix}$$ matrisinin hangi $a$ değeri için tersi <strong>yoktur</strong>?',
      solution: `
        <p>Bir kare matrisin tersinin olmaması $\\det(A) = 0$ şartına eşdeğerdir:</p>
        <div>$$\\det(A) = 6 - 2a = 0 \\implies a = 3$$</div>
      `
    },
    {
      id: 'p-0-2-4',
      level: 'Uygulama Kalıbı',
      topic: 'Ek Matris & Determinant Özellikleri',
      question:
        'Teorik kontrol: a) $A$ simetrik bir matris ise $\\operatorname{adj}(A)$ (ek matrisi) de simetrik midir?<br>b) Bir kare matrisin her elemanına $3$ eklenerek $B$ elde edilirse $\\det(B) = \\det(A) + 3$ olur mu?',
      solution: `
        <p><strong>a) Evet, simetriktir:</strong> $A = A^T$ ise her $(i,j)$ için $M_{ij}$ alt matrisi $M_{ji}$ alt matrisinin transpozudur; transpoz determinantı değiştirmediğinden $C_{ij} = C_{ji}$, dolayısıyla $\\operatorname{adj}(A) = C^T = C$ simetrik olur.</p>
        <p><strong>b) Hayır, doğru DEĞİLDİR:</strong> Karşı örnek: $A = \\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$ için $\\det(A) = 1$, ama her elemana $3$ ekleyince $B = \\begin{bmatrix}4&3\\\\3&4\\end{bmatrix}$ ve $\\det(B) = 16 - 9 = 7 \\neq 1 + 3$.</p>
      `
    }
  ],

  'mat203-1-2': [
    {
      id: 'p-1-2-1',
      level: 'Temel',
      topic: 'R³ Doğrusal Denklem Alt Uzayı',
      question:
        '$W = \\{(x, y, z) \\in \\mathbb{R}^3 : 2x - y + 4z = 0\\}$ kümesi $\\mathbb{R}^3$\'ün bir alt uzayı mıdır?',
      solution: `
        <p><strong>Evet, alt uzaydır:</strong></p>
        <p>1) $(0,0,0)$ için $2(0) - 0 + 4(0) = 0 \\implies \\mathbf{0} \\in W$.<br>
        2) $u = (x_1,y_1,z_1),\\; v = (x_2,y_2,z_2) \\in W$ ise $2(x_1+x_2) - (y_1+y_2) + 4(z_1+z_2) = 0 + 0 = 0 \\implies u+v \\in W$.<br>
        3) $k \\in \\mathbb{R}$ için $2(kx_1) - (ky_1) + 4(kz_1) = k(0) = 0 \\implies ku \\in W$.</p>
      `
    },
    {
      id: 'p-1-2-2',
      level: 'Sınav Kalıbı',
      topic: 'Polinomda Sıfır Vektörü Kontrolü',
      question:
        '$W = \\{p \\in P_3 : p(0) = 2\\}$ kümesi $P_3$\'ün alt uzayı mıdır?',
      solution: `
        <p><strong>Hayır, alt uzay DEĞİLDİR.</strong></p>
        <p>Sıfır polinomu $z(x) = 0$ için $z(0) = 0 \\neq 2$ olduğundan sıfır vektörü $W$'nin içinde değildir ($\\mathbf{0} \\notin W$).</p>
      `
    },
    {
      id: 'p-1-2-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Toplamaya Kapalılık Testi',
      question:
        '$W = \\{(x, y) \\in \\mathbb{R}^2 : xy = 0\\}$ (koordinat eksenlerinin birleşimi) kümesi $\\mathbb{R}^2$\'nin alt uzayı mıdır?',
      solution: `
        <p><strong>Hayır, alt uzay DEĞİLDİR.</strong></p>
        <p>Sıfır vektörü içindedir ve skaler çarpmaya kapalıdır; ancak <strong>toplamaya kapalı değildir</strong>: $u = (1, 0) \\in W$ ve $v = (0, 1) \\in W$ iken $u + v = (1, 1)$ için $1 \\cdot 1 = 1 \\neq 0 \\implies u + v \\notin W$.</p>
      `
    },
    {
      id: 'p-1-2-4',
      level: 'Uygulama Kalıbı',
      topic: 'Matris Alt Uzayı (Az = 0)',
      question:
        'Sabit $z = \\begin{bmatrix}1\\\\1\\end{bmatrix}$ vektörü için $W = \\{A \\in M_{2\\times 2} : Az = \\mathbf{0}\\}$ kümesi $M_{2\\times 2}$ uzayının bir alt uzayı mıdır?',
      solution: `
        <p><strong>Evet, alt uzaydır:</strong></p>
        <p>1) Sıfır matrisi $0 \\cdot z = \\mathbf{0} \\implies 0 \\in W$.<br>
        2) $A, B \\in W$ ise $(A + B)z = Az + Bz = \\mathbf{0} + \\mathbf{0} = \\mathbf{0} \\implies A + B \\in W$.<br>
        3) $k \\in \\mathbb{R}$ için $(kA)z = k(Az) = k\\mathbf{0} = \\mathbf{0} \\implies kA \\in W$.</p>
      `
    },
    {
      id: 'p-1-2-5',
      level: 'Uygulama Kalıbı',
      topic: 'Özel Matris Kümeleri (Alt Uzay)',
      question:
        '$M_{n\\times n}$ uzayında a) Üst üçgensel matrisler, b) Ters simetrik matrisler ($A^T = -A$), c) Tekil matrisler ($\\det A = 0$) kümelerinden hangileri alt uzaydır?',
      solution: `
        <p><strong>a) Üst üçgensel matrisler:</strong> Alt uzaydır (sıfır matrisi üst üçgenseldir; toplam ve skaler katı da köşegen altını sıfır bırakır).<br>
        <strong>b) Ters simetrik matrisler:</strong> Alt uzaydır ($0^T=-0$, $(A+B)^T = -(A+B)$, $(kA)^T = -(kA)$).<br>
        <strong>c) Tekil matrisler:</strong> Alt uzay <strong>DEĞİLDİR</strong> (toplamaya kapalı değil: $\\det\\begin{bmatrix}1&0\\\\0&0\\end{bmatrix}=0$ ve $\\det\\begin{bmatrix}0&0\\\\0&1\\end{bmatrix}=0$ iken toplamları $I$'dır ve $\\det(I)=1$).</p>
      `
    }
  ],

  'mat203-1-1': [
    {
      id: 'p-1-1-1',
      level: 'Temel',
      topic: 'Birim Skaler Aksiyomu (1⊙u)',
      question:
        '$\\mathbb{R}^2$ üzerinde standart toplama ve $k \\odot (x, y) = (kx, 2ky)$ skaler çarpması tanımlansın. Bu yapı neden reel vektör uzayı değildir?',
      solution: `
        <p><strong>Birim skaler aksiyomu ($1 \\odot u = u$)</strong> bozulur:</p>
        <div>$u = (1, 1)$ için $1 \\odot (1, 1) = (1, 2) \\neq (1, 1)$.</div>
      `
    },
    {
      id: 'p-1-1-2',
      level: 'Sınav Kalıbı',
      topic: 'Skaler Dağılma Aksiyomu',
      question:
        '$\\mathbb{R}^2$ üzerinde standart toplama ve $k \\odot (x, y) = (k^2 x, k^2 y)$ skaler çarpması tanımlansın. Bozulan bir aksiyomu sayısal örnekle gösterin.',
      solution: `
        <p><strong>Vektör dağılma aksiyomu ($(k + m) \\odot u = k \\odot u + m \\odot u$)</strong> bozulur:</p>
        <p>$k = 1,\\; m = 1,\\; u = (1, 1)$ alalım:<br>
        Sol taraf: $(1 + 1) \\odot (1, 1) = 2 \\odot (1, 1) = (4, 4)$.<br>
        Sağ taraf: $1 \\odot (1, 1) + 1 \\odot (1, 1) = (1, 1) + (1, 1) = (2, 2) \\neq (4, 4)$.</p>
      `
    },
    {
      id: 'p-1-1-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Skaler Çarpmada Kapalılık (K₂)',
      question:
        '$V = \\{(x, y) \\in \\mathbb{R}^2 : y \\ge 0\\}$ (üst yarı düzlem) kümesi standart toplama ve skaler çarpma altında reel vektör uzayı mıdır?',
      solution: `
        <p><strong>Hayır, reel vektör uzayı DEĞİLDİR.</strong></p>
        <p><strong>Skaler çarpmaya kapalılık ($K_2$)</strong> bozulur: $u = (0, 2) \\in V$ ve $k = -1$ için $(-1)(0, 2) = (0, -2) \\notin V$ (çünkü $-2 < 0$). Ayrıca toplamsal ters de kümede yoktur.</p>
      `
    },
    {
      id: 'p-1-1-4',
      level: 'Uygulama Kalıbı',
      topic: 'Polinom Derecesi & Kapalılık',
      question:
        'Derecesi <strong>tam olarak 2</strong> olan polinomların kümesi $V = \\{ax^2 + bx + c : a \\neq 0\\}$ standart toplama ve skaler çarpma altında kapalı mıdır? Vektör uzayı mıdır?',
      solution: `
        <p><strong>Hayır, ikisine de kapalı değildir ve vektör uzayı DEĞİLDİR:</strong></p>
        <p>• <strong>Toplama kapalılığı ($K_1$) bozulur:</strong> $p(x) = x^2 + 1 \\in V$ ve $q(x) = -x^2 + 2 \\in V$ iken $p(x) + q(x) = 3 \\notin V$ (derecesi 0'a düştü).<br>
        • <strong>Skaler kapalılık ($K_2$) bozulur:</strong> $k = 0$ için $0 \\cdot (x^2) = 0 \\notin V$.</p>
      `
    },
    {
      id: 'p-1-1-5',
      level: 'Uygulama Kalıbı',
      topic: 'Özel İşlemler (⊕, ⊙) & Kapalılık',
      question:
        'Pozitif reel sayılar $V = \\mathbb{R}^+$ üzerinde $u \\oplus v = uv - 1$ ve $k \\odot v = v$ işlemleri tanımlansın. Bu yapı reel vektör uzayı mıdır?',
      solution: `
        <p><strong>Hayır, vektör uzayı DEĞİLDİR.</strong></p>
        <p><strong>Toplamaya kapalılık ($K_1$)</strong> bile bozulur: $u = 1 \\in \\mathbb{R}^+$ ve $v = 1 \\in \\mathbb{R}^+$ seçildiğinde $1 \\oplus 1 = 1\\cdot 1 - 1 = 0 \\notin \\mathbb{R}^+$. (Ayrıca dağılma aksiyomu da bozulur.)</p>
      `
    }
  ],

  'mat203-2-0': [
    {
      id: 'p-2-0-1',
      level: 'Temel',
      topic: 'R² Lineer Birleşim Sistemi',
      question:
        '$b = (5, 7)$ vektörü $v_1 = (1, 2)$ ve $v_2 = (2, 1)$ vektörlerinin bir lineer birleşimi midir? Evetse katsayıları bulun.',
      solution: `
        <p>$c_1(1, 2) + c_2(2, 1) = (5, 7)$ sistemini yazalım:<br>
        $c_1 + 2c_2 = 5$ ve $2c_1 + c_2 = 7$.</p>
        <p>Çözümden $c_1 = 3,\\; c_2 = 1$ elde edilir: $3(1, 2) + 1(2, 1) = (5, 7)$. <strong>Evet, lineer birleşimidir.</strong></p>
      `
    },
    {
      id: 'p-2-0-2',
      level: 'Sınav Kalıbı',
      topic: 'P₂ Polinomunda Lineer Birleşim',
      question:
        '$P_2$ uzayında $p(x) = 3 + 4x + x^2$ polinomu, $p_1(x) = 1 + x$ ve $p_2(x) = 1 + 2x + x^2$ polinomlarının bir lineer birleşimi midir?',
      solution: `
        <p>$c_1(1 + x) + c_2(1 + 2x + x^2) = 3 + 4x + x^2$ eşitliğinde aynı dereceli terimleri eşitleyelim:</p>
        <p>• $x^2$ katsayısı: $c_2 = 1$<br>
        • Sabit terim: $c_1 + c_2 = 3 \\implies c_1 = 2$<br>
        • $x$ katsayısı kontrolü: $c_1 + 2c_2 = 2 + 2(1) = 4$ (sağlandı!).</p>
        <p><strong>Evet, lineer birleşimidir:</strong> $p(x) = 2p_1(x) + p_2(x)$.</p>
      `
    },
    {
      id: 'p-2-0-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Tutarsız Lineer Birleşim Kontrolü',
      question:
        '$b = (1, 2, 5)$ vektörü $v_1 = (1, 0, 1)$ ve $v_2 = (0, 1, 1)$ vektörlerinin bir lineer birleşimi midir?',
      solution: `
        <p>$c_1(1, 0, 1) + c_2(0, 1, 1) = (1, 2, 5)$ eşitliğinden 1. ve 2. bileşenler $c_1 = 1,\\; c_2 = 2$ verir.</p>
        <p>3. bileşen kontrolünde $c_1 + c_2 = 1 + 2 = 3 \\neq 5$ çelişkisi çıkar. Sistem tutarsız olduğundan <strong>lineer birleşimi DEĞİLDİR</strong>.</p>
      `
    }
  ],

  'mat203-2-1': [
    {
      id: 'p-2-1-1',
      level: 'Temel',
      topic: 'R² Germe & Determinant Testi',
      question:
        '$S = \\{(1, 2),\\; (3, 5)\\}$ kümesi $\\mathbb{R}^2$\'yi gerer mi?',
      solution: `
        <p>Kare matris kurup determinantına bakalım:</p>
        <div>$$\\det\\begin{bmatrix} 1 & 3 \\\\ 2 & 5 \\end{bmatrix} = 5 - 6 = -1 \\neq 0$$</div>
        <p>Determinant sıfırdan farklı olduğu için $S$ kümesi $\\mathbb{R}^2$\'yi <strong>gerer</strong>.</p>
      `
    },
    {
      id: 'p-2-1-2',
      level: 'Sınav Kalıbı',
      topic: 'P₂ Polinom Uzayında Germe',
      question:
        '$P_2$ polinom uzayında $S = \\{1 + x,\\; 2 + x^2,\\; 1 - x + x^2\\}$ kümesi $P_2$\'yi gerer mi?',
      solution: `
        <p>Polinomları $\\{1, x, x^2\\}$ standart tabanına göre sütun vektörüne çevirelim:</p>
        <div>$$A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 1 & 0 & -1 \\\\ 0 & 1 & 1 \\end{bmatrix} \\implies \\det(A) = 1(0 - (-1)) - 2(1 - 0) + 1(1 - 0) = 1 - 2 + 1 = 0$$</div>
        <p>$\\det(A) = 0$ (3. polinom = 2. polinom $-$ 1. polinom) olduğundan $S$ kümesi $P_2$\'yi <strong>GERMEZ</strong>.</p>
      `
    },
    {
      id: 'p-2-1-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Boyut & Minimum Vektör Sayısı',
      question:
        '$\\mathbb{R}^4$ uzayından seçilen $3$ tane lineer bağımsız vektör $\\mathbb{R}^4$\'ü gerebilir mi?',
      solution: `
        <p><strong>Hayır, asla geremez.</strong></p>
        <p>$n$ boyutlu bir uzayı germek için <strong>en az $n$ vektör</strong> gerekir. $3$ vektör en fazla $3$ boyutlu bir alt uzayı gerebilir.</p>
      `
    },
    {
      id: 'p-2-1-4',
      level: 'Uygulama Kalıbı',
      topic: 'M₂ₓ₂ Matris Uzayında Span',
      question:
        '$M_{2\\times 2}$ uzayında $A_1 = \\begin{bmatrix}1&0\\\\0&1\\end{bmatrix},\\; A_2 = \\begin{bmatrix}1&1\\\\0&0\\end{bmatrix},\\; A_3 = \\begin{bmatrix}0&0\\\\1&1\\end{bmatrix}$ verilsin. $B = \\begin{bmatrix}3&1\\\\1&2\\end{bmatrix}$ matrisi $\\operatorname{Span}\\{A_1, A_2, A_3\\}$ içinde midir?',
      solution: `
        <p>$c_1 A_1 + c_2 A_2 + c_3 A_3 = B$ eşitliğini eleman bazında yazalım:</p>
        <p>• $(1,2)$ elemanı: $c_2 = 1$<br>
        • $(2,1)$ elemanı: $c_3 = 1$<br>
        • $(1,1)$ elemanı: $c_1 + c_2 = 3 \\implies c_1 = 2$<br>
        • $(2,2)$ kontrolü: $c_1 + c_3 = 2 + 1 = 3 \\neq 2$ (çelişki!).</p>
        <p>Sistem tutarsız olduğundan $B \\notin \\operatorname{Span}\\{A_1, A_2, A_3\\}$.</p>
      `
    }
  ],

  'mat203-2-2': [
    {
      id: 'p-2-2-1',
      level: 'Temel',
      topic: 'R³ Bağımsızlık & Determinant',
      question:
        '$S = \\{(1, 2, 1),\\; (2, 1, 0),\\; (1, -1, -1)\\} \\subseteq \\mathbb{R}^3$ kümesi lineer bağımsız mıdır?',
      solution: `
        <p>Vektörleri sütunlara yazıp determinantına bakalım (veya dikkat edersek $v_3 = v_2 - v_1$):</p>
        <div>$$\\det\\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 1 & -1 \\\\ 1 & 0 & -1 \\end{bmatrix} = 0$$</div>
        <p>Determinant $0$ olduğundan küme <strong>lineer bağımlıdır</strong>.</p>
      `
    },
    {
      id: 'p-2-2-2',
      level: 'Sınav Kalıbı',
      topic: 'Wronskian Determinantı',
      question:
        '$\\{e^x,\\; e^{2x}\\}$ fonksiyonlarının lineer bağımsız olduğunu Wronskian ile gösterin.',
      solution: `
        <div>$$W(x) = \\det\\begin{bmatrix} e^x & e^{2x} \\\\ e^x & 2e^{2x} \\end{bmatrix} = 2e^{3x} - e^{3x} = e^{3x}$$</div>
        <p>Her $x \\in \\mathbb{R}$ için $e^{3x} \\neq 0$ olduğundan fonksiyonlar <strong>lineer bağımsızdır</strong>.</p>
      `
    },
    {
      id: 'p-2-2-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'P₂ Polinomlarında Bağımsızlık',
      question:
        '$P_2$ uzayında $S = \\{1 + x,\\; 1 - x,\\; x^2\\}$ kümesi lineer bağımsız mıdır?',
      solution: `
        <p>Katsayı matrisini $\\{1, x, x^2\\}$ tabanına göre yazalım:</p>
        <div>$$\\det\\begin{bmatrix} 1 & 1 & 0 \\\\ 1 & -1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = 1 \\cdot (-1 - 1) = -2 \\neq 0$$</div>
        <p>$\\det \\neq 0$ olduğu için $S$ <strong>lineer bağımsızdır</strong> (hatta $P_2$ için bir tabandır).</p>
      `
    },
    {
      id: 'p-2-2-4',
      level: 'Uygulama Kalıbı',
      topic: 'Parametreli Bağımsızlık Koşulu',
      question:
        '$P_1$ uzayındaki $\\{t + 2,\\; 3t + c^2 - 3\\}$ kümesinin hangi $c \\in \\mathbb{R}$ değerleri için <strong>lineer bağımsız</strong> olduğunu bulun.',
      solution: `
        <p>Standart $\\{1, t\\}$ tabanına göre katsayı matrisinin determinantı sıfırdan farklı olmalıdır:</p>
        <div>$$\\det\\begin{bmatrix} 2 & c^2 - 3 \\\\ 1 & 3 \\end{bmatrix} = 6 - (c^2 - 3) = 9 - c^2 \\neq 0 \\implies c \\neq 3 \\text{ ve } c \\neq -3$$</div>
      `
    }
  ],

  'mat203-2-3': [
    {
      id: 'p-2-3-1',
      level: 'Temel',
      topic: 'Standart Uzay Boyutları',
      question:
        '$P_4$, $M_{2\\times 4}$ ve $2\\times 2$ simetrik matrisler uzaylarının boyutlarını sırasıyla yazın.',
      solution: `
        <p>• $\\dim(P_4) = 4 + 1 = 5$<br>
        • $\\dim(M_{2\\times 4}) = 2 \\cdot 4 = 8$<br>
        • $\\dim(\\text{Simetrik } M_{2\\times 2}) = 3$ (genel formül $\\begin{bmatrix}a&b\\\\b&c\\end{bmatrix}$, 3 bağımsız parametre).</p>
      `
    },
    {
      id: 'p-2-3-2',
      level: 'Sınav Kalıbı',
      topic: 'P₂ Alt Uzay Tabanı & Boyutu',
      question:
        '$W = \\{p(x) = a + bx + cx^2 \\in P_2 : p(1) = 0\\}$ alt uzayının tabanını ve boyutunu bulun.',
      solution: `
        <p>$p(1) = a + b + c = 0 \\implies a = -b - c$.</p>
        <div>$$p(x) = (-b - c) + bx + cx^2 = b(x - 1) + c(x^2 - 1)$$</div>
        <p><strong>Taban:</strong> $\\{x - 1,\\; x^2 - 1\\}$, <strong>Boyut:</strong> $\\dim(W) = 2$.</p>
      `
    },
    {
      id: 'p-2-3-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Tabana Tamamlama (R³)',
      question:
        '$\\mathbb{R}^3$ uzayındaki $\\{(1, 1, 0),\\; (0, 1, 1)\\}$ bağımsız kümesini $\\mathbb{R}^3$\'ün bir tabanına tamamlayın.',
      solution: `
        <p>Yanına standart taban vektörü $e_1 = (1, 0, 0)$ (veya $e_3 = (0, 0, 1)$) ekleyip determinantı kontrol edelim:</p>
        <div>$$\\det\\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{bmatrix} = 1 \\neq 0$$</div>
        <p>Dolayısıyla $\\{(1, 1, 0),\\; (0, 1, 1),\\; (0, 0, 1)\\}$ kümesi $\\mathbb{R}^3$ için bir tabandır.</p>
      `
    },
    {
      id: 'p-2-3-4',
      level: 'Uygulama Kalıbı',
      topic: 'P₃ Parametreli Alt Uzay Tabanı',
      question:
        '$P_3$ uzayında $b = 2a + d$ ve $c = a - b$ şartlarını sağlayan tüm $a t^3 + b t^2 + c t + d$ polinomlarının alt uzayı için taban ve boyut bulun.',
      solution: `
        <p>$b = 2a + d$ ifadesini $c$'de yerine yazalım: $c = a - (2a + d) = -a - d$.</p>
        <div>$$p(t) = a t^3 + (2a + d)t^2 + (-a - d)t + d = a(t^3 + 2t^2 - t) + d(t^2 - t + 1)$$</div>
        <p>İki polinom birbirinin katı olmadığından bağımsızdır; <strong>Taban:</strong> $\\{t^3 + 2t^2 - t,\\; t^2 - t + 1\\}$, <strong>Boyut:</strong> $2$.</p>
      `
    },
    {
      id: 'p-2-3-5',
      level: 'Uygulama Kalıbı',
      topic: 'R⁴ Bağımlı Üreteç Eleme',
      question:
        '$W = \\{(a + c,\\; a - b,\\; b + c,\\; -a + b)^T : a, b, c \\in \\mathbb{R}\\} \\subseteq \\mathbb{R}^4$ alt uzayının tabanını ve boyutunu bulun. (Dikkat: çıkan vektörlerin bağımsızlığını kontrol et!)',
      solution: `
        <p>Parametrelere göre parçalayalım:</p>
        <div>$$v = a\\begin{bmatrix}1\\\\1\\\\0\\\\-1\\end{bmatrix} + b\\begin{bmatrix}0\\\\-1\\\\1\\\\1\\end{bmatrix} + c\\begin{bmatrix}1\\\\0\\\\1\\\\0\\end{bmatrix}$$</div>
        <p><strong>Tuzak kontrolü:</strong> $v_1 + v_2 = (1, 0, 1, 0)^T = v_3$! Yani $v_3$ gereksiz (bağımlı) vektördür.<br>
        <strong>Taban:</strong> $\\{(1, 1, 0, -1)^T,\\; (0, -1, 1, 1)^T\\}$, <strong>Boyut:</strong> $\\dim(W) = 2$ (3 değil!).</p>
      `
    }
  ],

  'mat203-3-1': [
    {
      id: 'p-3-1-1',
      level: 'Temel',
      topic: 'RREF & Satır Uzayı Tabanı',
      question:
        '$$A = \\begin{bmatrix} 1 & 3 & 2 \\\\ 2 & 6 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$$ matrisinin RREF formunu bularak $\\operatorname{Row}(A)$ için bir taban yazın.',
      solution: `
        <p>$R_2 \\leftarrow R_2 - 2R_1$ ve $R_1 \\leftarrow R_1 - 2R_3$ ile:</p>
        <div>$$\\operatorname{RREF}(A) = \\begin{bmatrix} 1 & 3 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$$</div>
        <p><strong>$\\operatorname{Row}(A)$ tabanı:</strong> $\\{(1, 3, 0),\\; (0, 0, 1)\\}$, $\\operatorname{rank}(A) = 2$.</p>
      `
    },
    {
      id: 'p-3-1-2',
      level: 'Sınav Kalıbı',
      topic: 'Orijinal Sütunlardan Col(A)',
      question:
        'Yukarıdaki aynı $A = \\begin{bmatrix} 1 & 3 & 2 \\\\ 2 & 6 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$ matrisinin <strong>orijinal sütun vektörlerinden</strong> $\\operatorname{Col}(A)$ tabanını yazın.',
      solution: `
        <p>RREF'te pivotlar <strong>1. ve 3. sütundadır</strong>. Sütun uzayı tabanı için RREF'i değil <strong>orijinal $A$</strong>'nın 1. ve 3. sütunlarını seçeriz:</p>
        <div>$$\\operatorname{Col}(A) \\text{ tabanı} = \\left\\{ \\begin{bmatrix} 1 \\\\ 2 \\\\ 0 \\end{bmatrix},\\; \\begin{bmatrix} 2 \\\\ 4 \\\\ 1 \\end{bmatrix} \\right\\}$$</div>
      `
    },
    {
      id: 'p-3-1-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Satır İşlemleri & Sütun Uzayı',
      question:
        'Bir matrisin sütun uzayının tabanını alırken neden RREF matrisinin pivot sütunları olan $\\begin{bmatrix}1\\\\0\\\\0\\end{bmatrix}$ ve $\\begin{bmatrix}0\\\\1\\\\0\\end{bmatrix}$ vektörlerini alamayız?',
      solution: `
        <p>Çünkü satır işlemleri satır uzayını korur ama <strong>sütun uzayını değiştirir</strong>. Örneğin orijinal $A$'nın tüm sütunlarının 2. bileşeni 1. bileşeninin 2 katıyken, RREF sütunlarında bu özellik kaybolmuştur.</p>
      `
    }
  ],

  'mat203-3-2': [
    {
      id: 'p-3-2-1',
      level: 'Temel',
      topic: 'Serbest Değişken & Null(A)',
      question:
        'RREF formu $\\begin{bmatrix} 1 & -2 & 0 & 3 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}$ olan bir $A$ matrisinin $\\operatorname{Null}(A)$ tabanını ve boyutunu bulun.',
      solution: `
        <p>Pivot değişkenler $x_1, x_3$; serbest değişkenler $x_2 = s,\\; x_4 = t$:<br>
        $x_1 = 2s - 3t$ ve $x_3 = t$.</p>
        <div>$$x = s\\begin{bmatrix} 2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} + t\\begin{bmatrix} -3 \\\\ 0 \\\\ 1 \\\\ 1 \\end{bmatrix} \\implies \\dim(\\operatorname{Null} A) = 2$$</div>
      `
    },
    {
      id: 'p-3-2-2',
      level: 'Sınav Kalıbı',
      topic: 'Sol Sıfır Uzayı Null(Aᵀ)',
      question:
        '$$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\\\ -1 & -2 \\end{bmatrix}$$ matrisinin <strong>sol sıfır uzayı</strong> ($\\operatorname{Null}(A^T)$) için bir taban ve boyut bulun.',
      solution: `
        <p>$A^T y = \\mathbf{0}$ sistemini yazalım:</p>
        <div>$$A^T = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 4 & -2 \\end{bmatrix} \\longrightarrow \\begin{bmatrix} 1 & 2 & -1 \\\\ 0 & 0 & 0 \\end{bmatrix}$$</div>
        <p>$y_1 = -2y_2 + y_3$ ($y_2, y_3$ serbest) olduğundan taban $\\left\\{\\begin{bmatrix}-2\\\\1\\\\0\\end{bmatrix}, \\begin{bmatrix}1\\\\0\\\\1\\end{bmatrix}\\right\\}$ ve $\\dim(\\operatorname{Null} A^T) = 2$.</p>
      `
    },
    {
      id: 'p-3-2-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Rank-Sıfırlık Teoremi',
      question:
        '$5\\times 8$ boyutlu bir $A$ matrisinde $\\dim(\\operatorname{Null} A) = 4$ ise $\\dim(\\operatorname{Null} A^T)$ kaçtır?',
      solution: `
        <p>Önce Rank-Sıfırlık Teoremi'nden rankı bulalım: $r = n - \\dim(\\operatorname{Null} A) = 8 - 4 = 4$.</p>
        <p>Sonra sol sıfır uzayı boyutu: $\\dim(\\operatorname{Null} A^T) = m - r = 5 - 4 = 1$.</p>
      `
    },
    {
      id: 'p-3-2-4',
      level: 'Sınav Kalıbı',
      topic: 'Tek Matriste 4 Temel Alt Uzay',
      question:
        '$$A = \\begin{bmatrix} 1 & 2 & 1 & 0 \\\\ 2 & 4 & 3 & 1 \\\\ 1 & 2 & 2 & 1 \\end{bmatrix}$$ matrisinin <strong>dört temel alt uzayının tamamı</strong> ($\\operatorname{Row}(A)$, orijinal sütunlardan $\\operatorname{Col}(A)$, $\\operatorname{Null}(A)$ ve sol sıfır uzayı $\\operatorname{Null}(A^T)$) için tabanlarını ve boyutlarını bulun.',
      solution: `
        <p><strong>1) RREF:</strong> $R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - R_1$, ardından $R_3 \\leftarrow R_3 - R_2$ ve $R_1 \\leftarrow R_1 - R_2$ ile:</p>
        <div>$$\\operatorname{RREF}(A) = \\begin{bmatrix} 1 & 2 & 0 & -1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix} \\implies r = 2$$</div>
        <p><strong>2) $\\operatorname{Row}(A)$ ($\\dim = 2$):</strong> RREF'in sıfır olmayan satırları $\\{(1, 2, 0, -1),\\; (0, 0, 1, 1)\\}$.</p>
        <p><strong>3) $\\operatorname{Col}(A)$ ($\\dim = 2$):</strong> Pivot sütunları 1 ve 3 olduğundan <em>orijinal $A$'nın</em> 1. ve 3. sütunları: $\\left\\{\\begin{bmatrix}1\\\\2\\\\1\\end{bmatrix}, \\begin{bmatrix}1\\\\3\\\\2\\end{bmatrix}\\right\\}$.</p>
        <p><strong>4) $\\operatorname{Null}(A)$ ($\\dim = 4 - 2 = 2$):</strong> $x_1 = -2x_2 + x_4,\\; x_3 = -x_4$ ($x_2, x_4$ serbest) $\\implies \\left\\{\\begin{bmatrix}-2\\\\1\\\\0\\\\0\\end{bmatrix}, \\begin{bmatrix}1\\\\0\\\\-1\\\\1\\end{bmatrix}\\right\\}$.</p>
        <p><strong>5) Sol Sıfır Uzayı $\\operatorname{Null}(A^T)$ ($\\dim = 3 - 2 = 1$):</strong> $A^T y = \\mathbf{0}$ sisteminden $y_1 + 2y_2 + y_3 = 0$ ve $y_1 + 3y_2 + 2y_3 = 0 \\implies y_2 = -y_3,\\; y_1 = y_3 \\implies \\left\\{\\begin{bmatrix}1\\\\-1\\\\1\\end{bmatrix}\\right\\}$.</p>
        <p><em>Diklik sağlaması:</em> $\\operatorname{Row}(A) \\perp \\operatorname{Null}(A)$ ve $\\operatorname{Col}(A) \\perp \\operatorname{Null}(A^T)$ her vektör çiftinde iç çarpım $0$ verir.</p>
      `
    },
    {
      id: 'p-3-2-5',
      level: 'Sınav Kalıbı',
      topic: 'Ax = b Tutarlılığı & Sol Sıfır Uzayı',
      question:
        '$$A = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 2 & 1 \\end{bmatrix}$$ matrisi için $Ax = b$ sisteminin ($b = (b_1, b_2, b_3)^T$) tutarlı olma şartını <strong>sol sıfır uzayı</strong> ($b \\perp \\operatorname{Null}(A^T)$) kullanarak bulun. $b = (2, 3, 5)^T$ ve $b = (2, 3, 4)^T$ için tutarlı mıdır?',
      solution: `
        <p><strong>1) Sol sıfır uzayı ($A^T y = \\mathbf{0}$):</strong></p>
        <div>$$A^T = \\begin{bmatrix} 1 & 1 & 2 \\\\ 0 & 1 & 1 \\end{bmatrix} \\implies y_2 = -y_3,\\; y_1 = -y_3 \\implies \\operatorname{Null}(A^T) = \\operatorname{span}\\left\\{\\begin{bmatrix}-1\\\\-1\\\\1\\end{bmatrix}\\right\\}$$</div>
        <p><strong>2) Tutarlılık şartı ($y^T b = 0$):</strong></p>
        <div>$$-b_1 - b_2 + b_3 = 0 \\iff b_3 = b_1 + b_2$$</div>
        <p>• $b = (2, 3, 5)^T$: $5 = 2 + 3$ sağlandığından <strong>tutarlıdır</strong> ($x = (2, 1)^T$).<br>
        • $b = (2, 3, 4)^T$: $4 \\neq 2 + 3$ olduğundan <strong>tutarsızdır</strong>.</p>
      `
    },
    {
      id: 'p-3-2-6',
      level: 'Sınav Kalıbı',
      topic: 'Parametreli Ax = b Tutarlılık Analizi',
      question:
        '$$\\begin{cases} x + 2y + z = 3 \\\\ 2x + 5y + 3z = 7 \\\\ x + y + k z = m \\end{cases}$$ sisteminin hangi $k, m \\in \\mathbb{R}$ değerleri için a) <strong>tek çözümü</strong>, b) <strong>sonsuz çözümü</strong> vardır ve c) <strong>tutarsızdır (çözümsüz)</strong>?',
      solution: `
        <p>Genişletilmiş matriste $R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - R_1$ ve ardından $R_3 \\leftarrow R_3 + R_2$ yapalım:</p>
        <div>$$\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\\\ 0 & 1 & 1 & 1 \\\\ 0 & 0 & k & m - 2 \\end{array}\\right]$$</div>
        <p><strong>a) Tek çözüm:</strong> $k \\neq 0$ (her $m \\in \\mathbb{R}$ için tutarlı ve tek çözümlü).<br>
        <strong>b) Sonsuz çözüm:</strong> $k = 0$ ve $m = 2$ (tutarlı, son satır tamamen $0$).<br>
        <strong>c) Tutarsız (çözüm yok):</strong> $k = 0$ ve $m \\neq 2$ ($0 = m - 2 \\neq 0$ çelişkisi).</p>
      `
    }
  ],

  'mat203-4-1': [
    {
      id: 'p-4-1-1',
      level: 'Temel',
      topic: 'Polinom İntegral İç Çarpımı & Norm',
      question:
        '$P_2$ üzerinde $\\langle p(t), q(t)\\rangle = \\int_0^1 p(t)q(t)\\,dt$ iç çarpımı için $\\langle t, t^2\\rangle$, $\\|t\\|$ ve $\\|t^2\\|$ değerlerini hesaplayın.',
      solution: `
        <div>$$\\langle t, t^2\\rangle = \\int_0^1 t^3\\,dt = \\frac{1}{4}$$</div>
        <div>$$\\|t\\| = \\sqrt{\\int_0^1 t^2\\,dt} = \\frac{1}{\\sqrt{3}}, \\qquad \\|t^2\\| = \\sqrt{\\int_0^1 t^4\\,dt} = \\frac{1}{\\sqrt{5}}$$</div>
      `
    },
    {
      id: 'p-4-1-2',
      level: 'Sınav Kalıbı',
      topic: 'Polinomlarda Diklik (⟨p, q⟩ = 0)',
      question:
        '$\\langle p(t), q(t)\\rangle = \\int_0^1 p(t)q(t)\\,dt$ iç çarpımında $p(t) = 1 + 2t$ ile $q(t) = a - t$ polinomlarının dik olması için $a$ kaç olmalıdır?',
      solution: `
        <div>$$\\int_0^1 (1 + 2t)(a - t)\\,dt = \\int_0^1 \\bigl(a + (2a - 1)t - 2t^2\\bigr)\\,dt = a + \\frac{2a - 1}{2} - \\frac{2}{3}$$</div>
        <div>$$2a - \\frac{7}{6} = 0 \\implies a = \\frac{7}{12}$$</div>
      `
    },
    {
      id: 'p-4-1-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Pozitif Tanımlılık Aksiyomu',
      question:
        '$\\mathbb{R}^2$ üzerinde $\\langle (x_1, y_1), (x_2, y_2)\\rangle = x_1 x_2 - 2 y_1 y_2$ formülü bir iç çarpım mıdır?',
      solution: `
        <p><strong>Hayır, iç çarpım DEĞİLDİR.</strong></p>
        <p><strong>Pozitif tanımlılık (4. aksiyom)</strong> bozulur: $u = (0, 1)$ için $\\langle u, u\\rangle = 0 - 2(1)^2 = -2 < 0$.</p>
      `
    },
    {
      id: 'p-4-1-4',
      level: 'Uygulama Kalıbı',
      topic: 'C[0,1] Açı (cos θ) & Uzaklık',
      question:
        '$C[0,1]$ uzayında $\\langle f, g\\rangle = \\int_0^1 f(t)g(t)\\,dt$ iç çarpımı için $f(t) = 1$ ve $g(t) = 2t + 1$ fonksiyonları arasındaki <strong>açının kosinüsünü ($\\cos\\theta$)</strong> ve <strong>uzaklığı ($d(f,g)$)</strong> bulun.',
      solution: `
        <p>1) İç çarpım ve normlar:<br>
        $\\langle f, g\\rangle = \\int_0^1 (2t + 1)\\,dt = 1 + 1 = 2$, &nbsp; $\\|f\\| = 1$,<br>
        $\\|g\\|^2 = \\int_0^1 (4t^2 + 4t + 1)\\,dt = \\frac{4}{3} + 2 + 1 = \\frac{13}{3} \\implies \\|g\\| = \\sqrt{\\frac{13}{3}}$.</p>
        <div>$$\\cos\\theta = \\frac{2}{1 \\cdot \\sqrt{13/3}} = \\frac{2\\sqrt{3}}{\\sqrt{13}}, \\qquad d(f, g) = \\|g - f\\| = \\|2t\\| = \\sqrt{\\int_0^1 4t^2\\,dt} = \\frac{2}{\\sqrt{3}}$$</div>
      `
    },
    {
      id: 'p-4-1-5',
      level: 'Uygulama Kalıbı',
      topic: 'Ortonormal Küme Şartları',
      question:
        '$\\mathbb{R}^3$\'te $u = \\left(\\frac{1}{\\sqrt{2}},\\; 0,\\; \\frac{1}{\\sqrt{2}}\\right)^T$ ve $v = \\left(a,\\; \\frac{1}{\\sqrt{2}},\\; b\\right)^T$ vektörlerinin <strong>ortonormal (birim dik)</strong> bir küme oluşturması için $a$ ve $b$ değerlerini bulun.',
      solution: `
        <p>1) Diklik şartı $\\langle u, v\\rangle = 0$: $\\frac{a}{\\sqrt{2}} + 0 + \\frac{b}{\\sqrt{2}} = 0 \\implies b = -a$.<br>
        2) Birim uzunluk şartı $\\|v\\|^2 = 1$:</p>
        <div>$$a^2 + \\frac{1}{2} + (-a)^2 = 1 \\implies 2a^2 = \\frac{1}{2} \\implies a = \\pm\\frac{1}{2},\\; b = \\mp\\frac{1}{2}$$</div>
      `
    }
  ],

  'mat203-4-3': [
    {
      id: 'p-4-3-1',
      level: 'Temel',
      topic: 'Vektöre Dik İzdüşüm & Hata',
      question:
        '$b = (4, 2)$ vektörünün $v = (1, 1)$ vektörü üzerindeki dik izdüşümünü ($w$) ve dik hata vektörünü ($u = b - w$) bulun.',
      solution: `
        <p>$\\langle b, v\\rangle = 4 + 2 = 6$ ve $\\langle v, v\\rangle = 1 + 1 = 2$:</p>
        <div>$$w = \\frac{6}{2}(1, 1) = (3, 3), \\qquad u = b - w = (1, -1)$$</div>
        <p>Kontrol: $\\langle w, u\\rangle = 3 - 3 = 0$ (dik).</p>
      `
    },
    {
      id: 'p-4-3-2',
      level: 'Sınav Kalıbı',
      topic: 'Alt Uzaya İzdüşüm & En Kısa Uzaklık',
      question:
        '$W = \\operatorname{span}\\{(1, 0, 1),\\; (0, 1, 0)\\} \\subseteq \\mathbb{R}^3$ alt uzayı için $b = (3, 5, 1)$ vektörünün $w = \\operatorname{izd}_W(b)$ izdüşümünü ve $W$\'ye en kısa uzaklığını bulun.',
      solution: `
        <p>Önce tabanın dik olduğunu kontrol edelim: $\\langle (1,0,1), (0,1,0)\\rangle = 0$ (dik! Doğrudan formül uygulanır).</p>
        <div>$$w = \\frac{3\\cdot 1 + 5\\cdot 0 + 1\\cdot 1}{2}(1, 0, 1) + \\frac{5}{1}(0, 1, 0) = 2(1, 0, 1) + 5(0, 1, 0) = (2, 5, 2)$$</div>
        <p>$u = b - w = (1, 0, -1)$ ve en kısa uzaklık $\\|u\\| = \\sqrt{1^2 + 0 + (-1)^2} = \\sqrt{2}$.</p>
      `
    },
    {
      id: 'p-4-3-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Dik Ayrışım & Pisagor Teoremi',
      question:
        '$b = w + u$ ($w \\in W,\\; u \\in W^\\perp$) ayrışımında $\\|w\\| = 3$ ve $\\|u\\| = 4$ verilmişse $\\|b\\|$ kaçtır?',
      solution: `
        <p>$w \\perp u$ olduğundan Pisagor Teoremi geçerlidir:</p>
        <div>$$\\|b\\|^2 = \\|w\\|^2 + \\|u\\|^2 = 3^2 + 4^2 = 25 \\implies \\|b\\| = 5$$</div>
      `
    }
  ],

  'mat203-4-2': [
    {
      id: 'p-4-2-1',
      level: 'Temel',
      topic: 'R² Gram-Schmidt & Normalleştirme',
      question:
        '$\\mathbb{R}^2$ tabanı $\\{(1, 1),\\; (1, 3)\\}$ kümesini Gram-Schmidt ile <strong>ortonormal</strong> tabana çevirin.',
      solution: `
        <p>1) $v_1 = (1, 1)$, $\\langle v_1, v_1\\rangle = 2$.<br>
        2) $v_2 = (1, 3) - \\frac{1+3}{2}(1, 1) = (1, 3) - (2, 2) = (-1, 1)$.</p>
        <p>3) Birimleştirme ($\\|v_1\\| = \\|v_2\\| = \\sqrt{2}$):</p>
        <div>$$q_1 = \\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right), \\qquad q_2 = \\left(-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$$</div>
      `
    },
    {
      id: 'p-4-2-2',
      level: 'Sınav Kalıbı',
      topic: 'P₁ İntegral Gram-Schmidt',
      question:
        '$P_1$ polinom uzayında $\\langle p, q\\rangle = \\int_0^1 p(t)q(t)\\,dt$ iç çarpımı için $\\{1, t\\}$ tabanına Gram-Schmidt uygulayarak dik taban bulun.',
      solution: `
        <p>1) $v_1(t) = 1$, $\\langle v_1, v_1\\rangle = \\int_0^1 1\\,dt = 1$.<br>
        2) $\\langle t, 1\\rangle = \\int_0^1 t\\,dt = \\frac{1}{2}$ olduğundan:</p>
        <div>$$v_2(t) = t - \\frac{1/2}{1}\\cdot 1 = t - \\frac{1}{2}$$</div>
        <p>Dik taban: $\\left\\{1,\\; t - \\frac{1}{2}\\right\\}$.</p>
      `
    },
    {
      id: 'p-4-2-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'P₂ Ortogonal Tümleyen (W⊥)',
      question:
        '$P_2$ uzayında $\\langle p, q\\rangle = \\int_0^1 p(t)q(t)\\,dt$ iç çarpımı için $W = \\operatorname{span}\\{1\\}$ alt uzayının dik tümleyeni $W^\\perp$ için taban ve boyut bulun.',
      solution: `
        <p>$p(t) = a + bt + ct^2 \\in W^\\perp \\iff \\langle p, 1\\rangle = 0$:</p>
        <div>$$\\int_0^1 (a + bt + ct^2)\\,dt = a + \\frac{b}{2} + \\frac{c}{3} = 0 \\implies a = -\\frac{b}{2} - \\frac{c}{3}$$</div>
        <div>$$p(t) = b\\left(t - \\frac{1}{2}\\right) + c\\left(t^2 - \\frac{1}{3}\\right)$$</div>
        <p><strong>Taban:</strong> $\\left\\{t - \\frac{1}{2},\\; t^2 - \\frac{1}{3}\\right\\}$, <strong>Boyut:</strong> $\\dim(W^\\perp) = 2$ (kontrol: $1 + 2 = 3 = \\dim P_2$).</p>
      `
    },
    {
      id: 'p-4-2-4',
      level: 'Uygulama Kalıbı',
      topic: 'R³ Alt Uzayda Ortonormal Taban',
      question:
        '$W = \\{(a,\\; a + b,\\; b)^T : a, b \\in \\mathbb{R}\\} \\subseteq \\mathbb{R}^3$ alt uzayı için standart iç çarpımla bir <strong>ortonormal taban</strong> bulun.',
      solution: `
        <p>1) Önce $W$ için taban çıkaralım: $u_1 = (1, 1, 0)^T,\\; u_2 = (0, 1, 1)^T$.<br>
        2) Gram-Schmidt: $v_1 = (1, 1, 0)^T$ ($\\|v_1\\| = \\sqrt{2}$),<br>
        $v_2 = (0, 1, 1)^T - \\frac{1}{2}(1, 1, 0)^T = (-\\frac{1}{2}, \\frac{1}{2}, 1)^T$ (kesirsiz hali $(-1, 1, 2)^T$, normu $\\sqrt{6}$).</p>
        <div>$$q_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}1\\\\1\\\\0\\end{bmatrix}, \\qquad q_2 = \\frac{1}{\\sqrt{6}}\\begin{bmatrix}-1\\\\1\\\\2\\end{bmatrix}$$</div>
      `
    },
    {
      id: 'p-4-2-5',
      level: 'Uygulama Kalıbı',
      topic: 'P₂ İntegral Ortonormal Taban',
      question:
        '$P_2$ uzayında $\\langle p, q\\rangle = \\int_0^1 p(t)q(t)\\,dt$ iç çarpımı için $W = \\operatorname{Span}\\{t + 1,\\; t - 1\\}$ alt uzayına bir <strong>ortonormal taban</strong> bulun.',
      solution: `
        <p>1) $v_1(t) = t + 1$: $\\langle v_1, v_1\\rangle = \\int_0^1 (t^2 + 2t + 1)\\,dt = \\frac{7}{3} \\implies \\|v_1\\| = \\sqrt{\\frac{7}{3}}$.<br>
        2) $\\langle t - 1, t + 1\\rangle = \\int_0^1 (t^2 - 1)\\,dt = -\\frac{2}{3}$:</p>
        <div>$$v_2(t) = (t - 1) - \\frac{-2/3}{7/3}(t + 1) = \\frac{9t - 5}{7}$$</div>
        <p>Kesirsiz $v_2'(t) = 9t - 5$ için $\\|v_2'\\|^2 = \\int_0^1 (81t^2 - 90t + 25)\\,dt = 27 - 45 + 25 = 7 \\implies \\|v_2'\\| = \\sqrt{7}$.</p>
        <div>$$q_1(t) = \\sqrt{\\frac{3}{7}}(t + 1), \\qquad q_2(t) = \\frac{9t - 5}{\\sqrt{7}}$$</div>
      `
    },
    {
      id: 'p-4-2-6',
      level: 'Sınav Kalıbı',
      topic: 'P₃ Polinomda 2 Koşullu W⊥',
      question:
        '$P_3$ polinom uzayında $\\langle p, q\\rangle = \\int_0^1 p(t)q(t)\\,dt$ iç çarpımı verilsin. $W = \\operatorname{span}\\{1,\\; t\\}$ alt uzayının dik tümleyeni $W^\\perp$ için bir <strong>taban ve boyut</strong> bulun.',
      solution: `
        <p>$p(t) = a + bt + ct^2 + dt^3 \\in W^\\perp$ olması için hem $1$'e hem $t$'ye dik olmalıdır:</p>
        <div>$$\\langle p, 1\\rangle = a + \\frac{b}{2} + \\frac{c}{3} + \\frac{d}{4} = 0 \\implies 6a + 3b = -2c - \\frac{3}{2}d$$</div>
        <div>$$\\langle p, t\\rangle = \\frac{a}{2} + \\frac{b}{3} + \\frac{c}{4} + \\frac{d}{5} = 0 \\implies 6a + 4b = -3c - \\frac{12}{5}d$$</div>
        <p>İki denklemi çıkararak pivotları serbest değişkenler ($c, d$) cinsinden yazalım:<br>
        $b = -c - \\frac{9}{10}d$ ve $a = \\frac{1}{6}c + \\frac{1}{5}d$.</p>
        <p>Kesirsiz iki bağımsız taban vektörü için $(c, d) = (6, 0)$ ve $(c, d) = (0, 10)$ seçelim:</p>
        <div>$$\\text{Taban}(W^\\perp) = \\{1 - 6t + 6t^2,\\; 2 - 9t + 10t^3\\}, \\qquad \\dim(W^\\perp) = 2$$</div>
        <p><em>Kontrol:</em> $\\dim(W) + \\dim(W^\\perp) = 2 + 2 = 4 = \\dim(P_3)$.</p>
      `
    }
  ],

  'mat203-4-4': [
    {
      id: 'p-4-4-1',
      level: 'Temel',
      topic: '2×2 A = QR Ayrışımı',
      question:
        '$$A = \\begin{bmatrix} 1 & 2 \\\\ 1 & 0 \\end{bmatrix}$$ matrisinin $A = QR$ ayrışımını bulun.',
      solution: `
        <p>1) Gram-Schmidt: $u_1 = (1, 1)^T \\implies q_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}1\\\\1\\end{bmatrix}$.<br>
        $\\langle u_2, q_1\\rangle = \\frac{2}{\\sqrt{2}} = \\sqrt{2} \\implies v_2 = \\begin{bmatrix}2\\\\0\\end{bmatrix} - \\begin{bmatrix}1\\\\1\\end{bmatrix} = \\begin{bmatrix}1\\\\-1\\end{bmatrix} \\implies q_2 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}1\\\\-1\\end{bmatrix}$.</p>
        <p>2) $R = Q^T A$:</p>
        <div>$$Q = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}, \\qquad R = \\sqrt{2}\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$$</div>
      `
    },
    {
      id: 'p-4-4-2',
      level: 'Sınav Kalıbı',
      topic: 'R Üst Üçgensellik Mantığı',
      question:
        '$A = QR$ ayrışımında $Q$ ($3\\times 2$) ve $R$ ($2\\times 2$) matrisleri verildiğinde $R$\'nin alt üçgenindeki eleman neden daima sıfırdır?',
      solution: `
        <p>$R_{ij} = \\langle q_i, a_j\\rangle$ eşitliğinde $a_j$ sütunu yalnızca ilk $j$ ortonormal vektörün ($q_1, \\dots, q_j$) lineer birleşimidir. $i > j$ iken $q_i$ bu vektörlerin tamamına dik olduğundan $\\langle q_i, a_j\\rangle = 0$ çıkar.</p>
      `
    },
    {
      id: 'p-4-4-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Ortogonal Matris Determinantı',
      question:
        'Kare ve ortogonal bir $Q$ matrisi için $\\det(Q)$ hangi değerleri alabilir?',
      solution: `
        <p>$Q^T Q = I$ olduğundan $\\det(Q^T)\\det(Q) = (\\det Q)^2 = 1 \\implies \\det(Q) = +1$ veya $-1$ olabilir.</p>
      `
    },
    {
      id: 'p-4-4-4',
      level: 'Sınav Kalıbı',
      topic: '3×3 Çok Sütunlu A = QR Ayrışımı',
      question:
        '$$A = \\begin{bmatrix} 1 & 1 & 2 \\\\ 0 & 1 & 1 \\\\ 1 & 1 & 0 \\end{bmatrix}$$ $3\\times 3$ matrisinin $A = QR$ ayrışımını Gram-Schmidt ve $R = Q^T A$ kullanarak bulun.',
      solution: `
        <p><strong>1) Gram-Schmidt ($u_1=(1,0,1)^T,\\; u_2=(1,1,1)^T,\\; u_3=(2,1,0)^T$):</strong><br>
        • $v_1 = (1, 0, 1)^T$, $\\langle v_1, v_1\\rangle = 2 \\implies \\|v_1\\| = \\sqrt{2}$.<br>
        • $v_2 = (1, 1, 1)^T - \\frac{2}{2}(1, 0, 1)^T = (0, 1, 0)^T \\implies \\|v_2\\| = 1$.<br>
        • $v_3 = (2, 1, 0)^T - \\frac{2}{2}(1, 0, 1)^T - \\frac{1}{1}(0, 1, 0)^T = (1, 0, -1)^T \\implies \\|v_3\\| = \\sqrt{2}$.</p>
        <p><strong>2) $Q$ (birimleştirilmiş sütunlar) ve $R = Q^T A$:</strong></p>
        <div>$$Q = \\begin{bmatrix} 1/\\sqrt{2} & 0 & 1/\\sqrt{2} \\\\ 0 & 1 & 0 \\\\ 1/\\sqrt{2} & 0 & -1/\\sqrt{2} \\end{bmatrix}, \\qquad R = Q^T A = \\begin{bmatrix} \\sqrt{2} & \\sqrt{2} & \\sqrt{2} \\\\ 0 & 1 & 1 \\\\ 0 & 0 & \\sqrt{2} \\end{bmatrix}$$</div>
      `
    }
  ],

  'mat203-5-1': [
    {
      id: 'p-5-1-1',
      level: 'Temel',
      topic: 'Normal Denklem (AᵀAx̂ = Aᵀb)',
      question:
        '$x = 2,\\; x = 4,\\; x = 9$ çözümsüz sisteminin ($A = [1, 1, 1]^T,\\; b = [2, 4, 9]^T$) en küçük kareler çözümü $\\hat{x}$ kaçtır?',
      solution: `
        <div>$$A^T A = [3], \\qquad A^T b = [2 + 4 + 9] = [15] \\implies 3\\hat{x} = 15 \\implies \\hat{x} = 5$$</div>
        <p>(Tek sabit uydurmanın en küçük kareler çözümü her zaman verilerin aritmetik ortalamasıdır.)</p>
      `
    },
    {
      id: 'p-5-1-2',
      level: 'Sınav Kalıbı',
      topic: 'Doğru Uydurma (y = c₀ + c₁x)',
      question:
        '$(0, 0),\\; (1, 1),\\; (2, 4)$ noktalarına en küçük kareler yöntemiyle en iyi uyan $y = c_0 + c_1 x$ doğrusunu bulun.',
      solution: `
        <p>$A = \\begin{bmatrix}1&0\\\\1&1\\\\1&2\\end{bmatrix}$, $b = \\begin{bmatrix}0\\\\1\\\\4\\end{bmatrix}$ için:</p>
        <div>$$A^T A = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}, \\qquad A^T b = \\begin{bmatrix} 5 \\\\ 9 \\end{bmatrix}$$</div>
        <div>$$\\hat{x} = \\frac{1}{6}\\begin{bmatrix} 5 & -3 \\\\ -3 & 3 \\end{bmatrix}\\begin{bmatrix} 5 \\\\ 9 \\end{bmatrix} = \\begin{bmatrix} -1/3 \\\\ 2 \\end{bmatrix} \\implies \\hat{y} = -\\frac{1}{3} + 2x$$</div>
      `
    },
    {
      id: 'p-5-1-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Parabol Uydurma Matris Kurulumu',
      question:
        '$(0, 1),\\; (1, 2),\\; (2, 5),\\; (3, 10)$ noktalarına <strong>parabol</strong> ($y = c_0 + c_1 x + c_2 x^2$) uydurmak için $A$ ve $b$ matrislerini yalnızca kurun (çözmeniz gerekmez).',
      solution: `
        <p>Her nokta için $[1,\\; x_i,\\; x_i^2]$ satırlarını yazarız:</p>
        <div>$$A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & 9 \\end{bmatrix}, \\qquad \\hat{x} = \\begin{bmatrix} c_0 \\\\ c_1 \\\\ c_2 \\end{bmatrix}, \\qquad b = \\begin{bmatrix} 1 \\\\ 2 \\\\ 5 \\\\ 10 \\end{bmatrix}$$</div>
      `
    },
    {
      id: 'p-5-1-4',
      level: 'Sınav Kalıbı',
      topic: 'En Küçük Kareler Hata Vektörü & Normu',
      question:
        '$(-1, 0),\\; (0, 4),\\; (1, 2)$ noktalarına en küçük kareler yöntemiyle en iyi uyan $y = c_0 + c_1 x$ doğrusunu, <strong>hata vektörünü ($e = b - A\\hat{x}$)</strong> ve <strong>en küçük kareler hatasını ($\\|e\\|$)</strong> bulun.',
      solution: `
        <p><strong>1) Normal Denklemler:</strong> $A = \\begin{bmatrix}1&-1\\\\1&0\\\\1&1\\end{bmatrix}$, $b = \\begin{bmatrix}0\\\\4\\\\2\\end{bmatrix}$ için:</p>
        <div>$$A^T A = \\begin{bmatrix} 3 & 0 \\\\ 0 & 2 \\end{bmatrix}, \\qquad A^T b = \\begin{bmatrix} 6 \\\\ 2 \\end{bmatrix} \\implies \\hat{x} = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} \\implies \\hat{y} = 2 + x$$</div>
        <p><strong>2) Hata Vektörü ve Normu:</strong> $A\\hat{x} = (1, 2, 3)^T$ olduğundan:</p>
        <div>$$e = b - A\\hat{x} = \\begin{bmatrix} 0 - 1 \\\\ 4 - 2 \\\\ 2 - 3 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 2 \\\\ -1 \\end{bmatrix}, \\qquad \\|e\\| = \\sqrt{(-1)^2 + 2^2 + (-1)^2} = \\sqrt{6}$$</div>
        <p><em>Sağlama:</em> $A^T e = \\mathbf{0}$ (hata vektörü $A$'nın sütun uzayına diktir).</p>
      `
    }
  ],

  'mat203-6-1': [
    {
      id: 'p-6-1-1',
      level: 'Temel',
      topic: 'Üçgensel Matris Özdeğer & Özvektör',
      question:
        '$$A = \\begin{bmatrix} 3 & 1 \\\\ 0 & 5 \\end{bmatrix}$$ matrisinin özdeğerlerini ve özvektörlerini bulun.',
      solution: `
        <p>Üst üçgensel matris olduğundan özdeğerler doğrudan köşegendedir: $\\lambda_1 = 3,\\; \\lambda_2 = 5$.</p>
        <p>• $\\lambda_1 = 3$: $\\begin{bmatrix}0&1\\\\0&2\\end{bmatrix}x = 0 \\implies y = 0 \\implies v_1 = \\begin{bmatrix}1\\\\0\\end{bmatrix}$.<br>
        • $\\lambda_2 = 5$: $\\begin{bmatrix}-2&1\\\\0&0\\end{bmatrix}x = 0 \\implies y = 2x \\implies v_2 = \\begin{bmatrix}1\\\\2\\end{bmatrix}$.</p>
      `
    },
    {
      id: 'p-6-1-2',
      level: 'Sınav Kalıbı',
      topic: 'λ = 0 Özdeğeri & Tekillik',
      question:
        '$$A = \\begin{bmatrix} 2 & 4 \\\\ 1 & 2 \\end{bmatrix}$$ matrisinin özdeğerlerini, özvektörlerini bulun ve tersinin alınıp alınamayacağını özdeğerlerden yorumlayın.',
      solution: `
        <p>$\\operatorname{tr}(A) = 4,\\; \\det(A) = 0 \\implies \\lambda^2 - 4\\lambda = 0 \\implies \\lambda_1 = 4,\\; \\lambda_2 = 0$.</p>
        <p>• $\\lambda_1 = 4 \\implies v_1 = \\begin{bmatrix}2\\\\1\\end{bmatrix}$, &nbsp; $\\lambda_2 = 0 \\implies v_2 = \\begin{bmatrix}-2\\\\1\\end{bmatrix}$.</p>
        <p>$\\lambda = 0$ bir özdeğer olduğu için $A$ matrisinin <strong>tersi alınamaz</strong>.</p>
      `
    },
    {
      id: 'p-6-1-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'İz (tr) & Determinant Özdeğer İlişkisi',
      question:
        'Bir $3\\times 3$ matrisin iki özdeğeri $2$ ve $-3$, matrisin izi (köşegen toplamı) $\\operatorname{tr}(A) = 4$ ise 3. özdeğer ve $\\det(A)$ kaçtır?',
      solution: `
        <p>$\\lambda_1 + \\lambda_2 + \\lambda_3 = \\operatorname{tr}(A) \\implies 2 + (-3) + \\lambda_3 = 4 \\implies \\lambda_3 = 5$.</p>
        <p>$\\det(A) = \\lambda_1 \\lambda_2 \\lambda_3 = 2 \\cdot (-3) \\cdot 5 = -30$.</p>
      `
    },
    {
      id: 'p-6-1-4',
      level: 'Sınav Kalıbı',
      topic: 'Özdeğer Özellikleri (A + I, A², cA⁻¹)',
      question:
        '$3\\times 3$ boyutlu bir $A$ matrisinin özdeğerleri $\\lambda_1 = 2,\\; \\lambda_2 = -1,\\; \\lambda_3 = 3$ olsun. Matrisi bilmeden a) $\\det(A)$, b) $\\det(A + I)$, c) $\\operatorname{tr}(A^2)$ ve d) $\\det(2A^{-1})$ değerlerini bulun.',
      solution: `
        <p><strong>a)</strong> $\\det(A) = \\lambda_1 \\lambda_2 \\lambda_3 = 2 \\cdot (-1) \\cdot 3 = -6$.<br>
        <strong>b)</strong> $A + I$ matrisinin özdeğerleri $\\lambda_i + 1 = 3,\\; 0,\\; 4$ olduğundan $\\det(A + I) = 3 \\cdot 0 \\cdot 4 = 0$.<br>
        <strong>c)</strong> $A^2$'nin özdeğerleri $\\lambda_i^2 = 4,\\; 1,\\; 9$ olduğundan $\\operatorname{tr}(A^2) = 4 + 1 + 9 = 14$.<br>
        <strong>d)</strong> $3\\times 3$ matriste $\\det(2A^{-1}) = 2^3 \\cdot \\det(A^{-1}) = \\dfrac{8}{\\det(A)} = \\dfrac{8}{-6} = -\\dfrac{4}{3}$.</p>
      `
    }
  ],

  'mat203-6-2': [
    {
      id: 'p-6-2-1',
      level: 'Temel',
      topic: 'Cebirsel vs Geometrik Katlılık',
      question:
        '$$A = \\begin{bmatrix} 3 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$$ matrisinde $\\lambda = 3$ özdeğerinin cebirsel ve geometrik katlılıklarını bulun.',
      solution: `
        <p>Karakteristik polinom $(3 - \\lambda)^2(1 - \\lambda) = 0$ olduğundan $\\text{CK}(3) = 2$.</p>
        <p>$(A - 3I)x = \\begin{bmatrix}0&0&0\\\\0&0&0\\\\0&0&-2\\end{bmatrix}x = 0 \\implies z = 0$, $x$ ve $y$ serbest (2 serbest değişken) $\\implies \\text{GK}(3) = 2$.</p>
      `
    },
    {
      id: 'p-6-2-2',
      level: 'Sınav Kalıbı',
      topic: '4×4 Üçgensel Matris Özdeğer & Katlılık',
      question:
        '$$B = \\begin{bmatrix} 1 & 2 & 5 & 0 \\\\ 0 & 4 & 1 & 3 \\\\ 0 & 0 & 2 & 1 \\\\ 0 & 0 & 0 & 7 \\end{bmatrix}$$ $4\\times 4$ matrisinin tüm özdeğerlerini ve her bir özdeğerin cebirsel (CK) ile geometrik (GK) katlılığını yazın.',
      solution: `
        <p>Üst üçgensel matris olduğu için özdeğerler doğrudan köşegen elemanlarıdır: $\\lambda = 1,\\; 4,\\; 2,\\; 7$.</p>
        <p>4 özdeğerin tamamı birbirinden farklı olduğu için her birinin cebirsel katlılığı $\\text{CK} = 1$ olur; $1 \\le \\text{GK} \\le \\text{CK} = 1$ eşitsizliğinden her biri için $\\text{GK} = 1$ (toplam 4 bağımsız özvektör) elde edilir.</p>
      `
    },
    {
      id: 'p-6-2-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Rank ile GK Hesabı & Özuzay Boyutu',
      question:
        'Bir $3\\times 3$ matrisin karakteristik polinomu $(\\lambda - 4)^2(\\lambda + 2) = 0$ olsun. $(A - 4I)$ matrisinin rankı $2$ çıkarsa $\\lambda = 4$ özdeğerinin <strong>cebirsel katlılığı (CK)</strong>, <strong>geometrik katlılığı (GK)</strong> ve bu özdeğerden çıkacak bağımsız özvektör sayısı kaçtır?',
      solution: `
        <p>• <strong>Cebirsel Katlılık:</strong> $(\\lambda - 4)^2$ çarpanının üssü $2$ olduğundan $\\text{CK}(4) = 2$.</p>
        <p>• <strong>Geometrik Katlılık (Özuzay Boyutu):</strong> $\\text{GK}(4) = \\dim(\\operatorname{Null}(A - 4I)) = 3 - \\operatorname{rank}(A - 4I) = 3 - 2 = 1$.</p>
        <p>Dolayısıyla $\\lambda = 4$ özdeğerinden yalnızca <strong>1 tane</strong> lineer bağımsız özvektör çıkar ($\\text{GK} < \\text{CK}$).</p>
      `
    },
    {
      id: 'p-6-2-4',
      level: 'Sınav Kalıbı',
      topic: '4×4 Blok Üçgensel Matris Özdeğerleri',
      question:
        '$$A = \\begin{bmatrix} 2 & 1 & 5 & -1 \\\\ 1 & 2 & 0 & 3 \\\\ 0 & 0 & 4 & 2 \\\\ 0 & 0 & 0 & 5 \\end{bmatrix}$$ $4\\times 4$ blok üçgensel matrisinin tüm özdeğerlerini ve $\\det(A)$ değerini blok determinant kısayoluyla bulun.',
      solution: `
        <p>Sol alt $2\\times 2$ blok sıfır olduğundan karakteristik determinant iki $2\\times 2$ bloğun determinantlarının çarpımına ayrılır:</p>
        <div>$$\\det(A - \\lambda I) = \\det\\begin{bmatrix} 2-\\lambda & 1 \\\\ 1 & 2-\\lambda \\end{bmatrix} \\cdot \\det\\begin{bmatrix} 4-\\lambda & 2 \\\\ 0 & 5-\\lambda \\end{bmatrix} = \\bigl((2-\\lambda)^2 - 1\\bigr)(4-\\lambda)(5-\\lambda)$$</div>
        <div>$$(\\lambda - 1)(\\lambda - 3)(\\lambda - 4)(\\lambda - 5) = 0 \\implies \\lambda = 1,\\; 3,\\; 4,\\; 5 \\quad (\\text{her biri } \\text{CK} = 1)$$</div>
        <p>$\\det(A) = 1 \\cdot 3 \\cdot 4 \\cdot 5 = 60$.</p>
      `
    }
  ],

  'mat203-6-3': [
    {
      id: 'p-6-3-1',
      level: 'Temel',
      topic: 'A = PDP⁻¹ & Matris Kuvveti (A⁴)',
      question:
        '$$A = \\begin{bmatrix} 1 & 0 \\\\ 2 & 3 \\end{bmatrix}$$ matrisini $A = P D P^{-1}$ biçiminde köşegenleştirin ve bunu kullanarak $A^4$ matrisini bulun.',
      solution: `
        <p>$\\lambda_1 = 1 \\implies v_1 = \\begin{bmatrix}1\\\\-1\\end{bmatrix}$, &nbsp; $\\lambda_2 = 3 \\implies v_2 = \\begin{bmatrix}0\\\\1\\end{bmatrix}$.</p>
        <div>$$P = \\begin{bmatrix} 1 & 0 \\\\ -1 & 1 \\end{bmatrix}, \\quad D = \\begin{bmatrix} 1 & 0 \\\\ 0 & 3 \\end{bmatrix}, \\quad P^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix}$$</div>
        <div>$$A^4 = P D^4 P^{-1} = \\begin{bmatrix} 1 & 0 \\\\ -1 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 0 \\\\ 0 & 81 \\end{bmatrix}\\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 80 & 81 \\end{bmatrix}$$</div>
      `
    },
    {
      id: 'p-6-3-2',
      level: 'Sınav Kalıbı',
      topic: 'Tekil Matrisin Köşegenleştirilmesi',
      question:
        'Tersi olmayan (tekil) $A = \\begin{bmatrix} 2 & 4 \\\\ 1 & 2 \\end{bmatrix}$ matrisi köşegenleştirilebilir mi? Evetse $P$ ve $D$\'yi yazın.',
      solution: `
        <p><strong>Evet, köşegenleştirilebilir!</strong> Özdeğerler $\\lambda_1 = 4,\\; \\lambda_2 = 0$ birbirinden farklıdır.</p>
        <div>$$P = \\begin{bmatrix} 2 & -2 \\\\ 1 & 1 \\end{bmatrix}, \\qquad D = \\begin{bmatrix} 4 & 0 \\\\ 0 & 0 \\end{bmatrix}$$</div>
        <p>$A$'nın tersi yoktur ama $P$'nin tersi vardır ($\\det P = 4 \\neq 0$).</p>
      `
    },
    {
      id: 'p-6-3-3',
      level: 'Tuzak / Ayırt Edici',
      topic: 'P ve D Sıralama Eşleşmesi',
      question:
        '$P = \\begin{bmatrix} v_1 & v_2 \\end{bmatrix}$ yazıp $D = \\begin{bmatrix} \\lambda_2 & 0 \\\\ 0 & \\lambda_1 \\end{bmatrix}$ (sırayı ters) yazarsan $P^{-1} A P = D$ sağlanır mı?',
      solution: `
        <p><strong>Hayır, sağlanmaz!</strong> $A P = \\begin{bmatrix} \\lambda_1 v_1 & \\lambda_2 v_2 \\end{bmatrix}$ olurken $P D = \\begin{bmatrix} \\lambda_2 v_1 & \\lambda_1 v_2 \\end{bmatrix}$ çıkar. $P$'nin sütun sırası ile $D$'nin köşegen sırası <strong>birebir aynı</strong> olmak zorundadır.</p>
      `
    },
    {
      id: 'p-6-3-4',
      level: 'Sınav Kalıbı',
      topic: 'Tam 3×3 Köşegenleştirme (λ = 0 Dahil)',
      question:
        '$$A = \\begin{bmatrix} 1 & 1 & -1 \\\\ -1 & 3 & 1 \\\\ -2 & 2 & 2 \\end{bmatrix}$$ $3\\times 3$ matrisinin özdeğerlerini, özvektörlerini bulun ve $P^{-1} A P = D$ olacak şekilde $P$ ile $D$ matrislerini yazın.',
      solution: `
        <p><strong>1) Karakteristik Denklem:</strong> $\\det(A - \\lambda I) = -\\lambda^3 + 6\\lambda^2 - 8\\lambda = -\\lambda(\\lambda - 2)(\\lambda - 4) = 0 \\implies \\lambda_1 = 0,\\; \\lambda_2 = 2,\\; \\lambda_3 = 4$.</p>
        <p><strong>2) Özvektörler ($(A - \\lambda I)x = \\mathbf{0}$):</strong><br>
        • $\\lambda_1 = 0$: $v_1 = (1, 0, 1)^T$<br>
        • $\\lambda_2 = 2$: $v_2 = (1, 1, 0)^T$<br>
        • $\\lambda_3 = 4$: $v_3 = (0, 1, 1)^T$</p>
        <p><strong>3) Köşegenleştirme ($\\lambda = 0$ olsa bile 3 farklı özdeğer olduğu için köşegenleştirilebilir):</strong></p>
        <div>$$P = \\begin{bmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{bmatrix}, \\qquad D = \\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 4 \\end{bmatrix}, \\qquad P^{-1} = \\frac{1}{2}\\begin{bmatrix} 1 & -1 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 1 \\end{bmatrix}$$</div>
      `
    },
    {
      id: 'p-6-3-5',
      level: 'Sınav Kalıbı',
      topic: 'Cayley–Hamilton (A⁻¹ ve A³)',
      question:
        '$$A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$$ matrisinin karakteristik polinomunu yazın; yalnızca <strong>Cayley–Hamilton Teoremini</strong> kullanarak a) $A^{-1}$ ve b) $A^3$ matrislerini bulun.',
      solution: `
        <p><strong>1) Karakteristik denklem ve Cayley–Hamilton:</strong></p>
        <div>$$p(\\lambda) = \\det(A - \\lambda I) = (2 - \\lambda)(3 - \\lambda) - 1 = \\lambda^2 - 5\\lambda + 5 = 0 \\implies A^2 - 5A + 5I = \\mathbf{0}$$</div>
        <p><strong>a) $A^{-1}$ bulma:</strong> Eşitliği $A(5I - A) = 5I$ şeklinde düzenleyip $5$'e bölersek:</p>
        <div>$$A^{-1} = \\frac{1}{5}(5I - A) = \\frac{1}{5}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}$$</div>
        <p><strong>b) $A^3$ bulma:</strong> $A^2 = 5A - 5I$ olduğundan:</p>
        <div>$$A^3 = A \\cdot A^2 = 5A^2 - 5A = 5(5A - 5I) - 5A = 20A - 25I = \\begin{bmatrix} 15 & 20 \\\\ 20 & 35 \\end{bmatrix}$$</div>
      `
    },
    {
      id: 'p-6-3-6',
      level: 'Uygulama Kalıbı',
      topic: '3×3 Cayley–Hamilton ile Ters Matris',
      question:
        '$$A = \\begin{bmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 2 \\end{bmatrix}$$ $3\\times 3$ matrisinin tersini ($A^{-1}$) yalnızca <strong>Cayley–Hamilton Teoremini</strong> kullanarak bulun.',
      solution: `
        <p><strong>1) Karakteristik denklem (üst üçgensel olduğu için köşegen çarpımı):</strong></p>
        <div>$$p(\\lambda) = (1 - \\lambda)^2(2 - \\lambda) = -\\lambda^3 + 4\\lambda^2 - 5\\lambda + 2 = 0 \\implies A^3 - 4A^2 + 5A - 2I = \\mathbf{0}$$</div>
        <p><strong>2) $I$'yı yalnız bırakıp $A^{-1}$ ile çarpalım:</strong> $2I = A^3 - 4A^2 + 5A \\implies A^{-1} = \\frac{1}{2}(A^2 - 4A + 5I)$.</p>
        <p><strong>3) $A^2 = \\begin{bmatrix}1&2&1\\\\0&1&3\\\\0&0&4\\end{bmatrix}$ yerine konulursa:</strong></p>
        <div>$$A^{-1} = \\frac{1}{2}\\left(\\begin{bmatrix}1&2&1\\\\0&1&3\\\\0&0&4\\end{bmatrix} - \\begin{bmatrix}4&4&0\\\\0&4&4\\\\0&0&8\\end{bmatrix} + \\begin{bmatrix}5&0&0\\\\0&5&0\\\\0&0&5\\end{bmatrix}\\right) = \\begin{bmatrix} 1 & -1 & 1/2 \\\\ 0 & 1 & -1/2 \\\\ 0 & 0 & 1/2 \\end{bmatrix}$$</div>
      `
    },
    {
      id: 'p-6-3-7',
      level: 'Tuzak / Ayırt Edici',
      topic: 'Rank & Katlılıkla Köşegenleştirilebilirlik Testi',
      question:
        'Bir $3\\times 3$ matrisin karakteristik polinomu $(\\lambda - 4)^2(\\lambda + 2) = 0$ olsun. a) $\\operatorname{rank}(A - 4I) = 2$ ise $A$ köşegenleştirilebilir mi? b) $\\operatorname{rank}(A - 4I) = 1$ ise köşegenleştirilebilir mi?',
      solution: `
        <p>$\\text{CK}(4) = 2$ olduğundan köşegenleştirilebilirlik için $\\text{GK}(4) = 3 - \\operatorname{rank}(A - 4I) = 2$ şartı gerekir:</p>
        <p><strong>a)</strong> $\\operatorname{rank}(A - 4I) = 2 \\implies \\text{GK}(4) = 3 - 2 = 1 < 2 \\implies$ <strong>Köşegenleştirilemez.</strong><br>
        <strong>b)</strong> $\\operatorname{rank}(A - 4I) = 1 \\implies \\text{GK}(4) = 3 - 1 = 2 = \\text{CK}(4) \\implies$ <strong>Köşegenleştirilebilir.</strong></p>
      `
    }
  ]
};
