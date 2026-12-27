/**
 * MAT203 — Lineer Cebir - Final: İnteraktif Final Provası (Set A & Set B)
 * Tüm sayısal çözümler tam kesir aritmetiğiyle doğrulanmıştır.
 */
window.MAT203_EXAM = {
  disclaimer:
    'Bu bölümdeki sorular ve çözümler yapay zeka desteğiyle hazırlanmıştır. Bir çözümde hata olduğunu düşünüyorsan lütfen ayrıca kontrol et.',
  sets: [
    {
      id: 'set-a',
      title: 'Set A — 1. Tur (Final Provası)',
      subtitle: 'Tüm final konularını kapsayan 11 soruluk ana deneme seti.',
      questions: [
        {
          id: 'a-1',
          topic: 'Kofaktör & Ek Matris ile Ters Alma',
          lessonId: 'mat203-0-2',
          question:
            '$$A = \\begin{bmatrix} 1 & 0 & 2 \\\\ -1 & 3 & 1 \\\\ 0 & 2 & 1 \\end{bmatrix}$$ matrisinin determinantını bulun ve yalnızca ek matris (kofaktör) yöntemini kullanarak $(A^{-1})_{23}$ elemanını hesaplayın.',
          solution: `
            <p><strong>1) Determinant (1. satırdan kofaktör açılımı):</strong></p>
            <div>$$\\det(A) = 1\\cdot(3\\cdot 1 - 1\\cdot 2) - 0 + 2\\cdot((-1)\\cdot 2 - 3\\cdot 0) = 1 - 4 = -3$$</div>
            <p><strong>2) $(A^{-1})_{23}$ elemanı:</strong> $\\operatorname{adj}(A) = C^T$ olduğundan $(A^{-1})_{23} = \\dfrac{C_{32}}{\\det(A)}$ olur (satır ve sütun yer değiştirir!).</p>
            <div>$$C_{32} = (-1)^{3+2}\\det\\begin{bmatrix} 1 & 2 \\\\ -1 & 1 \\end{bmatrix} = -(1 - (-2)) = -3$$</div>
            <div>$$(A^{-1})_{23} = \\frac{-3}{-3} = 1$$</div>
          `
        },
        {
          id: 'a-2',
          topic: 'Reel Vektör Uzayı (10 Aksiyom)',
          lessonId: 'mat203-1-1',
          question:
            '$\\mathbb{R}^2$ üzerinde standart toplama ile birlikte $k \\odot (x, y) = (kx, 0)$ skaler çarpma işlemi tanımlansın. Bu yapı bir reel vektör uzayı mıdır? Değilse bozulan bir aksiyomu somut örnekle gösterin.',
          solution: `
            <p><strong>Reel vektör uzayı DEĞİLDİR.</strong></p>
            <p><strong>10. Aksiyom ($1 \\odot u = u$)</strong> bozulur:</p>
            <div>$u = (2, 5)$ seçilirse $1 \\odot (2, 5) = (1\\cdot 2,\\, 0) = (2, 0) \\neq (2, 5)$.</div>
            <p>Tek bir somut karşı örnek ispat için yeterlidir.</p>
          `
        },
        {
          id: 'a-3',
          topic: 'Alt Uzay Testi (Polinom & R³)',
          lessonId: 'mat203-1-2',
          question:
            '$W_1 = \\{p \\in P_2 : p(1) = 0\\}$ ve $W_2 = \\{(x, y, z) \\in \\mathbb{R}^3 : x + 2y - z = 3\\}$ kümelerinden hangileri alt uzaydır? Gerekçesiyle belirtin.',
          solution: `
            <p><strong>$W_1$ alt uzaydır:</strong></p>
            <p>1) Sıfır polinomu $z(x) = 0$ için $z(1) = 0 \\implies 0 \\in W_1$.<br>
            2) $p, q \\in W_1$ ise $(p+q)(1) = p(1)+q(1) = 0+0 = 0 \\implies p+q \\in W_1$.<br>
            3) $k \\in \\mathbb{R}$ için $(kp)(1) = k\\cdot p(1) = 0 \\implies kp \\in W_1$.</p>
            <p><strong>$W_2$ alt uzay DEĞİLDİR:</strong> Sıfır vektörü $(0,0,0)$ için $0 + 0 - 0 = 0 \\neq 3$ olduğundan $\\mathbf{0} \\notin W_2$.</p>
          `
        },
        {
          id: 'a-4',
          topic: 'Lineer Bağımsızlık & Wronskian',
          lessonId: 'mat203-2-2',
          question:
            '$P_3$ uzayındaki $S = \\{1,\\; x - 1,\\; x^2\\}$ kümesinin lineer bağımsız olduğunu Wronskian determinantı ile gösterin.',
          solution: `
            <p>Fonksiyonların kendisi, 1. ve 2. türevleriyle Wronskian matrisini kuralım:</p>
            <div>$$W(x) = \\det\\begin{bmatrix} 1 & x-1 & x^2 \\\\ 0 & 1 & 2x \\\\ 0 & 0 & 2 \\end{bmatrix} = 1 \\cdot 1 \\cdot 2 = 2$$</div>
            <p>Her $x \\in \\mathbb{R}$ için $W(x) = 2 \\neq 0$ olduğundan $S$ kümesi <strong>lineer bağımsızdır</strong>.</p>
          `
        },
        {
          id: 'a-5',
          topic: 'Taban ve Boyut (Polinom / Denklem Alt Uzayı)',
          lessonId: 'mat203-2-3',
          question:
            '$W = \\{(x, y, z, t) \\in \\mathbb{R}^4 : x - 2y + z = 0 \\text{ ve } y + t = 0\\}$ alt uzayının bir tabanını ve boyutunu bulun.',
          solution: `
            <p>Kısıt denklemlerinden pivot değişkenleri serbestler ($y$ ve $z$) cinsinden yazalım: $x = 2y - z$ ve $t = -y$.</p>
            <div>$$(x, y, z, t) = (2y - z,\\; y,\\; z,\\; -y) = y(2, 1, 0, -1) + z(-1, 0, 1, 0)$$</div>
            <p><strong>Taban:</strong> $\\{(2, 1, 0, -1),\\; (-1, 0, 1, 0)\\}$, <strong>Boyut:</strong> $\\dim(W) = 2$.</p>
          `
        },
        {
          id: 'a-6',
          topic: '4 Temel Alt Uzay (Orijinal Sütunlar & Nullspace)',
          lessonId: 'mat203-3-1',
          question:
            '$$A = \\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 1 & 4 \\\\ 1 & 2 & 0 & 1 \\end{bmatrix}$$ matrisinin $\\operatorname{Col}(A)$ (orijinal vektörlerden) ve $\\operatorname{Null}(A)$ uzayları için taban ile boyutlarını bulun.',
          solution: `
            <p>Satır indirgeme (RREF) uygulandığında:</p>
            <div>$$\\operatorname{RREF}(A) = \\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 0 & 1 & 2 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$$</div>
            <p><strong>$\\operatorname{Col}(A)$ tabanı</strong> (pivot sütunları 1 ve 3; <em>orijinal $A$'dan</em> alınır): $\\left\\{\\begin{bmatrix}1\\\\2\\\\1\\end{bmatrix}, \\begin{bmatrix}1\\\\1\\\\0\\end{bmatrix}\\right\\}$, $\\dim = 2$.</p>
            <p><strong>$\\operatorname{Null}(A)$ tabanı</strong> ($x_1 = -2x_2 - x_4,\\; x_3 = -2x_4$): $\\left\\{\\begin{bmatrix}-2\\\\1\\\\0\\\\0\\end{bmatrix}, \\begin{bmatrix}-1\\\\0\\\\-2\\\\1\\end{bmatrix}\\right\\}$, $\\dim = 2$.</p>
          `
        },
        {
          id: 'a-7',
          topic: 'Polinomlarda İntegral İç Çarpımı & Diklik',
          lessonId: 'mat203-4-1',
          question:
            '$P_1$ uzayında $\\langle p(t), q(t)\\rangle = \\int_0^1 p(t)q(t)\\,dt$ iç çarpımı verilsin. $p(t) = 1 + t$ ile $q(t) = k - 2t$ polinomlarının dik ($p \\perp q$) olması için $k$ kaç olmalıdır?',
          solution: `
            <p>Diklik şartı $\\langle p, q\\rangle = 0$ demektir:</p>
            <div>$$\\int_0^1 (1+t)(k - 2t)\\,dt = \\int_0^1 \\bigl(k + (k-2)t - 2t^2\\bigr)\\,dt = \\left[kt + \\frac{k-2}{2}t^2 - \\frac{2}{3}t^3\\right]_0^1$$</div>
            <div>$$k + \\frac{k-2}{2} - \\frac{2}{3} = 0 \\implies \\frac{3k}{2} = \\frac{5}{3} \\implies k = \\frac{10}{9}$$</div>
          `
        },
        {
          id: 'a-8',
          topic: 'Gram-Schmidt & Altuzaya Dik İzdüşüm',
          lessonId: 'mat203-4-2',
          question:
            '$W = \\operatorname{span}\\{(1, 1, 0),\\; (1, 0, 1)\\} \\subseteq \\mathbb{R}^3$ alt uzayı için önce Gram-Schmidt ile bir <strong>dik taban</strong> bulun, ardından $b = (2, 1, 2)$ vektörünün $W$ üzerindeki dik izdüşümünü ($\\operatorname{izd}_W b$) hesaplayın.',
          solution: `
            <p><strong>1) Gram-Schmidt:</strong> $v_1 = (1, 1, 0)$, $\\langle v_1, v_1\\rangle = 2$, $\\langle u_2, v_1\\rangle = 1$:</p>
            <div>$$v_2 = (1, 0, 1) - \\frac{1}{2}(1, 1, 0) = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)$$</div>
            <p>(İster $v_2$, ister $2v_2 = (1, -1, 2)$ kullanılabilir; burada $\\langle 2v_2, 2v_2\\rangle = 6$.)</p>
            <p><strong>2) Dik İzdüşüm:</strong> $\\langle b, v_1\\rangle = 3$ ve $\\langle b, (1,-1,2)\\rangle = 2 - 1 + 4 = 5$:</p>
            <div>$$\\operatorname{izd}_W(b) = \\frac{3}{2}(1, 1, 0) + \\frac{5}{6}(1, -1, 2) = \\left(\\frac{7}{3},\\; \\frac{2}{3},\\; \\frac{5}{3}\\right)$$</div>
          `
        },
        {
          id: 'a-9',
          topic: 'En Küçük Kareler (Doğru Uydurma)',
          lessonId: 'mat203-5-1',
          question:
            '$(0, 1),\\; (1, 3),\\; (2, 4)$ veri noktalarına en küçük kareler yöntemiyle en iyi uyan $y = c_0 + c_1 x$ doğrusunu bulun.',
          solution: `
            <p><strong>1) $A$ ve $b$ matrisleri:</strong> $A = \\begin{bmatrix}1&0\\\\1&1\\\\1&2\\end{bmatrix}$, $b = \\begin{bmatrix}1\\\\3\\\\4\\end{bmatrix}$.</p>
            <p><strong>2) Normal Denklemleri ($A^T A \\hat{x} = A^T b$):</strong></p>
            <div>$$A^T A = \\begin{bmatrix} 3 & 3 \\\\ 3 & 5 \\end{bmatrix}, \\qquad A^T b = \\begin{bmatrix} 8 \\\\ 11 \\end{bmatrix}$$</div>
            <div>$$\\det(A^T A) = 6 \\implies \\hat{x} = \\frac{1}{6}\\begin{bmatrix} 5 & -3 \\\\ -3 & 3 \\end{bmatrix}\\begin{bmatrix} 8 \\\\ 11 \\end{bmatrix} = \\begin{bmatrix} 7/6 \\\\ 3/2 \\end{bmatrix}$$</div>
            <p><strong>En iyi doğru:</strong> $\\hat{y} = \\dfrac{7}{6} + \\dfrac{3}{2}x$.</p>
          `
        },
        {
          id: 'a-10',
          topic: 'Özdeğer, Özvektör ve Köşegenleştirme',
          lessonId: 'mat203-6-3',
          question:
            '$$A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$$ matrisinin özdeğerlerini, özvektörlerini bulun ve $P^{-1} A P = D$ olacak şekilde $P$ ve $D$ matrislerini yazın.',
          solution: `
            <p><strong>1) Özdeğerler:</strong> $\\det(A - \\lambda I) = (4-\\lambda)(3-\\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0 \\implies \\lambda_1 = 5,\\; \\lambda_2 = 2$.</p>
            <p><strong>2) Özvektörler:</strong><br>
            $\\lambda_1 = 5$ için $(A - 5I)x = 0 \\implies -x_1 + x_2 = 0 \\implies v_1 = \\begin{bmatrix}1\\\\1\\end{bmatrix}$.<br>
            $\\lambda_2 = 2$ için $(A - 2I)x = 0 \\implies 2x_1 + x_2 = 0 \\implies v_2 = \\begin{bmatrix}1\\\\-2\\end{bmatrix}$.</p>
            <p><strong>3) Köşegenleştirme:</strong></p>
            <div>$$P = \\begin{bmatrix} 1 & 1 \\\\ 1 & -2 \\end{bmatrix}, \\qquad D = \\begin{bmatrix} 5 & 0 \\\\ 0 & 2 \\end{bmatrix}$$</div>
          `
        },
        {
          id: 'a-11',
          topic: 'Ax = b Tutarlılığı & Sol Sıfır Uzayı',
          lessonId: 'mat203-3-2',
          question:
            '$$A = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\\\ 1 & 2 \\end{bmatrix}$$ matrisi için $Ax = b$ ($b = (b_1, b_2, b_3)^T$) sisteminin tutarlı olma şartını bulun ve $b = (3, -1, 2)^T$ için sistemin tutarlı olup olmadığını belirtin.',
          solution: `
            <p><strong>1) Sol sıfır uzayı ($A^T y = \\mathbf{0}$):</strong> $A^T = \\begin{bmatrix}1&0&1\\\\1&1&2\\end{bmatrix} \\implies y_1 = -y_3,\\; y_2 = -y_3 \\implies y = (-1, -1, 1)^T$.</p>
            <p><strong>2) Tutarlılık şartı ($y^T b = 0$):</strong> $-b_1 - b_2 + b_3 = 0 \\iff b_3 = b_1 + b_2$.</p>
            <p><strong>3) Kontrol ($b = (3, -1, 2)^T$):</strong> $3 + (-1) = 2 = b_3$ sağlandığından sistem <strong>tutarlıdır</strong> ($x = (4, -1)^T$).</p>
          `
        }
      ]
    },
    {
      id: 'set-b',
      title: 'Set B — 2. Tur (Benzer Soru Tipleri)',
      subtitle: 'Farklı sayılar ve QR / Çift Katlı Özdeğer / Cayley–Hamilton varyasyonlarıyla 11 soruluk 2. deneme.',
      questions: [
        {
          id: 'b-1',
          topic: 'Kofaktör & Ek Matris ile Ters Alma',
          lessonId: 'mat203-0-2',
          question:
            '$$B = \\begin{bmatrix} 2 & 1 & 0 \\\\ 0 & 1 & 3 \\\\ 1 & 0 & 2 \\end{bmatrix}$$ matrisinin determinantını ve ek matris yöntemiyle $(B^{-1})_{12}$ elemanını bulun.',
          solution: `
            <p><strong>1) Determinant (1. satırdan):</strong></p>
            <div>$$\\det(B) = 2(1\\cdot 2 - 3\\cdot 0) - 1(0\\cdot 2 - 3\\cdot 1) + 0 = 4 + 3 = 7$$</div>
            <p><strong>2) $(B^{-1})_{12} = \\dfrac{C_{21}}{\\det(B)}$:</strong></p>
            <div>$$C_{21} = (-1)^{2+1}\\det\\begin{bmatrix} 1 & 0 \\\\ 0 & 2 \\end{bmatrix} = -2 \\implies (B^{-1})_{12} = -\\frac{2}{7}$$</div>
          `
        },
        {
          id: 'b-2',
          topic: 'Reel Vektör Uzayı (10 Aksiyom)',
          lessonId: 'mat203-1-1',
          question:
            '$V = \\{(x, y) \\in \\mathbb{R}^2 : x > 0,\\; y > 0\\}$ (birinci bölge) kümesi standart toplama ve skaler çarpma altında reel vektör uzayı mıdır? Neden?',
          solution: `
            <p><strong>Reel vektör uzayı DEĞİLDİR.</strong></p>
            <p><strong>6. Aksiyom (Skaler çarpmaya kapalılık)</strong> bozulur: $u = (1, 1) \\in V$ ve $k = -1 \\in \\mathbb{R}$ için $(-1)(1, 1) = (-1, -1) \\notin V$. (Ayrıca sıfır vektörü $(0,0)$ de kümede değildir.)</p>
          `
        },
        {
          id: 'b-3',
          topic: 'Alt Uzay Testi (Matris Uzayı)',
          lessonId: 'mat203-1-2',
          question:
            '$M_{2\\times 2}$ uzayında $W_1 = \\{A \\in M_{2\\times 2} : A = A^T\\}$ (simetrik matrisler) ve $W_2 = \\{A \\in M_{2\\times 2} : \\det(A) = 0\\}$ kümeleri alt uzay mıdır?',
          solution: `
            <p><strong>$W_1$ alt uzaydır:</strong> $0^T = 0$; $A, B$ simetrik ise $(A+B)^T = A^T+B^T = A+B$ ve $(kA)^T = kA^T = kA$.</p>
            <p><strong>$W_2$ alt uzay DEĞİLDİR:</strong> Toplamaya kapalı değildir. $A = \\begin{bmatrix}1&0\\\\0&0\\end{bmatrix}$ ve $B = \\begin{bmatrix}0&0\\\\0&1\\end{bmatrix}$ için $\\det(A)=\\det(B)=0$, fakat $\\det(A+B) = \\det(I) = 1 \\neq 0$.</p>
          `
        },
        {
          id: 'b-4',
          topic: 'Uzayı Germe & Taban Kontrolü',
          lessonId: 'mat203-2-1',
          question:
            '$P_2$ uzayında $S = \\{1 + x,\\; x + x^2,\\; 1 + x^2\\}$ kümesi $P_2$\'nin bir tabanı mıdır?',
          solution: `
            <p>$\\dim(P_2) = 3$ ve elimizde $3$ polinom olduğundan katsayı matrisinin determinantına bakmak yeterlidir:</p>
            <div>$$A = \\begin{bmatrix} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{bmatrix} \\implies \\det(A) = 1(1-0) - 0 + 1(1-0) = 2 \\neq 0$$</div>
            <p>$\\det(A) \\neq 0$ olduğu için $S$ hem lineer bağımsızdır hem de $P_2$\'yi gerer; dolayısıyla <strong>tabandır</strong>.</p>
          `
        },
        {
          id: 'b-5',
          topic: 'Taban ve Boyut (Simetrik Matrisler)',
          lessonId: 'mat203-2-3',
          question:
            '$3\\times 3$ simetrik matrisler alt uzayının ($A = A^T$) boyutunu bulun ve $P_3$ uzayındaki $\\{1, x\\}$ bağımsız kümesini $P_3$\'ün bir tabanına tamamlayın.',
          solution: `
            <p><strong>1) Simetrik $M_{3\\times 3}$ boyutu:</strong> Köşegende $3$, üst üçgende $3$ bağımsız eleman vardır (alt üçgen simetriden sabitlenir); dolayısıyla $\\dim = 6$.</p>
            <p><strong>2) $P_3$ tabana tamamlama:</strong> $\\dim(P_3) = 4$ ve standart taban $\\{1, x, x^2, x^3\\}$ olduğundan $x^2$ ve $x^3$ eklenerek $\\{1, x, x^2, x^3\\}$ tabanı elde edilir.</p>
          `
        },
        {
          id: 'b-6',
          topic: '4 Temel Alt Uzay Boyut & Diklik',
          lessonId: 'mat203-3-2',
          question:
            '$4\\times 6$ boyutlu bir $A$ matrisinin rankı $r = 3$ olsun. 4 temel alt uzayın her birinin boyutunu ve hangi uzayın hangisine dik olduğunu yazın.',
          solution: `
            <p>$m = 4,\\; n = 6,\\; r = 3$ için:</p>
            <p>• $\\dim(\\operatorname{Row} A) = r = 3$ ve $\\dim(\\operatorname{Null} A) = n - r = 6 - 3 = 3$ &nbsp; ($\\operatorname{Row} A \\perp \\operatorname{Null} A$ içinde $\\mathbb{R}^6$).</p>
            <p>• $\\dim(\\operatorname{Col} A) = r = 3$ ve $\\dim(\\operatorname{Null} A^T) = m - r = 4 - 3 = 1$ &nbsp; ($\\operatorname{Col} A \\perp \\operatorname{Null} A^T$ içinde $\\mathbb{R}^4$).</p>
          `
        },
        {
          id: 'b-7',
          topic: 'Polinomlarda İntegral İç Çarpımı & Norm',
          lessonId: 'mat203-4-1',
          question:
            '$P_2$ üzerinde $\\langle p(t), q(t)\\rangle = \\int_0^1 p(t)q(t)\\,dt$ iç çarpımı için:<br>a) $p(t) = 3t$ polinomunun normunu ($\\|p\\|$) bulun.<br>b) $1$ polinomunun $t^2 - k$ polinomuna dik olması için $k$ kaç olmalıdır?',
          solution: `
            <p><strong>a) Norm:</strong> $\\langle 3t, 3t\\rangle = \\int_0^1 9t^2\\,dt = \\left[3t^3\\right]_0^1 = 3 \\implies \\|3t\\| = \\sqrt{3}$.</p>
            <p><strong>b) Diklik:</strong> $\\langle 1, t^2 - k\\rangle = \\int_0^1 (t^2 - k)\\,dt = \\frac{1}{3} - k = 0 \\implies k = \\dfrac{1}{3}$.</p>
          `
        },
        {
          id: 'b-8',
          topic: 'A = QR Ayrışımı',
          lessonId: 'mat203-4-4',
          question:
            '$$A = \\begin{bmatrix} 3 & 1 \\\\ 4 & 2 \\end{bmatrix}$$ matrisinin $A = QR$ ayrışımını bulun.',
          solution: `
            <p><strong>1) Gram-Schmidt ile $Q$:</strong> $u_1 = (3, 4)^T$, $\\|u_1\\| = 5 \\implies q_1 = \\begin{bmatrix}3/5\\\\4/5\\end{bmatrix}$.</p>
            <p>$\\langle u_2, q_1\\rangle = \\frac{3}{5} + \\frac{8}{5} = \\frac{11}{5} \\implies v_2 = \\begin{bmatrix}1\\\\2\\end{bmatrix} - \\frac{11}{5}\\begin{bmatrix}3/5\\\\4/5\\end{bmatrix} = \\begin{bmatrix}-8/25\\\\6/25\\end{bmatrix}$, $\\|v_2\\| = \\frac{2}{5} \\implies q_2 = \\begin{bmatrix}-4/5\\\\3/5\\end{bmatrix}$.</p>
            <p><strong>2) $R = Q^T A$:</strong></p>
            <div>$$Q = \\frac{1}{5}\\begin{bmatrix} 3 & -4 \\\\ 4 & 3 \\end{bmatrix}, \\qquad R = Q^T A = \\begin{bmatrix} 5 & 11/5 \\\\ 0 & 2/5 \\end{bmatrix}$$</div>
          `
        },
        {
          id: 'b-9',
          topic: 'En Küçük Kareler (Doğru Uydurma)',
          lessonId: 'mat203-5-1',
          question:
            '$(-1, 0),\\; (0, 1),\\; (1, 3),\\; (2, 4)$ noktalarına en küçük kareler yöntemiyle en iyi uyan $y = c_0 + c_1 x$ doğrusunu bulun.',
          solution: `
            <p><strong>1) $A$ ve $b$:</strong> $A = \\begin{bmatrix}1&-1\\\\1&0\\\\1&1\\\\1&2\\end{bmatrix}$, $b = \\begin{bmatrix}0\\\\1\\\\3\\\\4\\end{bmatrix}$.</p>
            <p><strong>2) Normal Denklemleri:</strong></p>
            <div>$$A^T A = \\begin{bmatrix} 4 & 2 \\\\ 2 & 6 \\end{bmatrix}, \\qquad A^T b = \\begin{bmatrix} 8 \\\\ 11 \\end{bmatrix}$$</div>
            <div>$$\\det(A^T A) = 20 \\implies \\hat{x} = \\frac{1}{20}\\begin{bmatrix} 6 & -2 \\\\ -2 & 4 \\end{bmatrix}\\begin{bmatrix} 8 \\\\ 11 \\end{bmatrix} = \\begin{bmatrix} 13/10 \\\\ 7/5 \\end{bmatrix}$$</div>
            <p><strong>En iyi doğru:</strong> $\\hat{y} = \\dfrac{13}{10} + \\dfrac{7}{5}x$.</p>
          `
        },
        {
          id: 'b-10',
          topic: 'Çift Katlı Özdeğer & Köşegenleştirilebilirlik',
          lessonId: 'mat203-6-2',
          question:
            '$$M = \\begin{bmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 5 \\end{bmatrix}$$ matrisinin özdeğerlerinin cebirsel ve geometrik katlılıklarını bulun; matris köşegenleştirilebilir mi?',
          solution: `
            <p>Üst üçgensel matris olduğu için özdeğerler doğrudan köşegendedir: $\\lambda_1 = 2$ ($\\text{CK} = 2$) ve $\\lambda_2 = 5$ ($\\text{CK} = 1$).</p>
            <p><strong>$\\lambda_1 = 2$ için özuzay:</strong></p>
            <div>$$(M - 2I)x = \\begin{bmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}\\begin{bmatrix}x\\\\y\\\\z\\end{bmatrix} = \\mathbf{0} \\implies y = 0,\\; z = 0,\\; x \\text{ serbest}$$</div>
            <p>Yalnızca 1 serbest değişken çıktığı için $\\text{GK}(2) = 1 < \\text{CK}(2) = 2$. Bu nedenle matris <strong>köşegenleştirilemez</strong>.</p>
          `
        },
        {
          id: 'b-11',
          topic: 'Cayley–Hamilton (A⁻¹ ve A³)',
          lessonId: 'mat203-6-3',
          question:
            '$$B = \\begin{bmatrix} 3 & 2 \\\\ 1 & 2 \\end{bmatrix}$$ matrisinin karakteristik polinomunu yazarak yalnızca <strong>Cayley–Hamilton Teoremi</strong> ile a) $B^{-1}$ ve b) $B^3$ matrislerini bulun.',
          solution: `
            <p><strong>1) Karakteristik denklem:</strong> $p(\\lambda) = (3-\\lambda)(2-\\lambda) - 2 = \\lambda^2 - 5\\lambda + 4 = 0 \\implies B^2 - 5B + 4I = \\mathbf{0}$.</p>
            <p><strong>a) $B^{-1}$:</strong> $4I = 5B - B^2 \\implies B^{-1} = \\dfrac{1}{4}(5I - B) = \\dfrac{1}{4}\\begin{bmatrix} 2 & -2 \\\\ -1 & 3 \\end{bmatrix}$.</p>
            <p><strong>b) $B^3$:</strong> $B^2 = 5B - 4I \\implies B^3 = 5B^2 - 4B = 5(5B - 4I) - 4B = 21B - 20I = \\begin{bmatrix} 43 & 42 \\\\ 21 & 22 \\end{bmatrix}$.</p>
          `
        }
      ]
    }
  ]
};
