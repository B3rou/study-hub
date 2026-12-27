/**
 * MAT203 — Lineer Cebir - Final: Konu Özeti (Okuma Notları)
 * Ders notları ile video anlatımlarının sentezlenmiş, KaTeX destekli
 * metin özetlerini ve Classroom takip yönlendirmelerini içerir.
 */
window.MAT203_NOTES = {
  'mat203-0-1': `
    <h4>Determinant, Minör ve Kofaktör</h4>
    <p>Kare bir $A$ matrisinin determinantı $\\det(A)$, dönüşümün alan/hacim ölçeğini verir; $\\det(A) = 0$ ise matrisin tersi yoktur. Herhangi bir $a_{ij}$ elemanı için $i$. satır ve $j$. sütun silindiğinde kalan alt matrisin determinantına <strong>minör ($M_{ij}$)</strong>, buna $(-1)^{i+j}$ dama tahtası işareti eklendiğinde ise <strong>kofaktör ($C_{ij}$)</strong> denir.</p>
    <p>Seçilen herhangi bir satır veya sütundaki elemanları kendi kofaktörleriyle çarpıp topladığında $\\det(A)$ elde edilir. En çok sıfır içeren satır/sütundan açmak işlemi büyük ölçüde kısaltır.</p>

    <h4>Sarrus vs. Kofaktör</h4>
    <p>Sarrus kuralı yalnızca $3\\times 3$ matrislerde geçerlidir ve sıfırsız sayısal matrislerde pratiktir. Ancak özdeğer bulurken ($\\det(A - \\lambda I) = 0$) ve $4\\times 4$ matrislerde sıfırlı satır/sütundan kofaktör açmak çarpanı doğrudan görmeni sağlar. Cramer kuralı sınav kapsamı dışındadır.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Temel determinant özellikleri için <code>Uygulama 5.pdf</code>, kofaktör açılımı alıştırmaları için <code>Uygulama 6.pdf</code> (Cramer soruları hariç) dosyalarını inceleyebilirsin.</p>
  `,

  'mat203-0-2': `
    <h4>Ek Matris (Adjoint) ile Ters Alma</h4>
    <p>$\\det(A) \\neq 0$ olan bir kare matrisin tersi iki aşamada kurulur: önce her elemanın kofaktörü hesaplanıp kofaktör matrisi $C$ yazılır, ardından bu matrisin <strong>transpozu</strong> alınarak ek matris elde edilir ($\\operatorname{adj}(A) = C^T$). Son olarak $A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A)$ hesaplanır.</p>
    <p>Sınavda $2\\times 2$ matrisler için köşegenlerin yerini değiştirip yan köşegenin işaretini tersine çevirerek $\\det(A)$'ya bölmek en hızlı yoldur.</p>

    <h4>Gauss-Jordan Yöntemi ve Sağlama</h4>
    <p>$3\\times 3$ matrislerde $[A \\mid I]$ genişletilmiş matrisini elementer satır işlemleriyle $[I \\mid A^{-1}]$ formuna getirmek de eşdeğer bir yöntemdir. İşlem bitince $A \\cdot A^{-1} = I$ çarpımının en azından ilk satırını kontrol ederek hatasızlığından emin olabilirsin.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Gauss-Jordan ve RREF pratiği için <code>Uygulama 3.pdf</code> ve <code>Uygulama 4.pdf</code>, ek matrisle ters alma soruları için <code>Uygulama 6.pdf</code> dosyalarına bakabilirsin.</p>
  `,

  'mat203-1-2': `
    <h4>Alt Uzay Nedir?</h4>
    <p>Bir $V$ vektör uzayının boş olmayan bir $W$ alt kümesi, $V$'nin toplama ve skaler çarpma işlemleri altında tek başına bir vektör uzayı oluşturuyorsa $W$'ye $V$'nin <strong>alt uzayı</strong> denir.</p>

    <h4>3 Şart Testi ve Geometri</h4>
    <p>$W$, büyük uzay $V$'deki işlem kurallarını miras aldığı için 10 aksiyomun tümünü kontrol etmeye gerek yoktur. Yalnızca şu 3 şartın sağlanması yeterlidir: sıfır vektörü kümede olmalıdır ($\\mathbf{0} \\in W$), toplamaya kapalı olmalıdır ($u, v \\in W \\implies u+v \\in W$) ve skaler çarpmaya kapalı olmalıdır ($u \\in W, k \\in \\mathbb{R} \\implies ku \\in W$).</p>
    <p>Geometrik olarak $\\mathbb{R}^2$ ve $\\mathbb{R}^3$'te yalnızca orijinden geçen doğrular ve düzlemler alt uzaydır. Sabit terimli denklemler ($x+y=1$), kareli terimler ($x^2$) veya eşitsizlikler ($x \\ge 0$) alt uzaylığı bozar.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Alt uzay örnekleri için <code>9 Kas — Lineer bilgisayar.pdf</code> (s. 5–10) ve polinom/matris alt uzay soruları için <code>Uygulama 7.pdf</code> dosyalarını çözebilirsin.</p>
  `,

  'mat203-1-1': `
    <h4>Reel Vektör Uzayı: Neden Bazen 8, Bazen 10 Aksiyom Denir?</h4>
    <p>Üzerinde toplama ve reel skalerle çarpma tanımlı olan bir $V$ kümesinin reel vektör uzayı sayılması için <strong>+2 kapalılık şartını</strong> (toplama ve skaler çarpma kümenin dışına taşmamalı) ve <strong>8 işlem aksiyomunu</strong> (değişme, birleşme, sıfır elemanı, ters eleman, iki dağılma, skaler birleşme, $1\\cdot u = u$) sağlaması gerekir. Bazı kaynaklar 2 kapalılık şartını baştan ön koşul sayıp sadece 8 aksiyomdan söz ederken, derste bu +2 şart da listeye eklenerek toplam <strong>10 aksiyom</strong> olarak öğretilir — yani ikisi birebir aynı şartları anlatır.</p>
    <p>Standart işlemlerle $\\mathbb{R}^n$, $P_n$ polinom uzayı ve $M_{m\\times n}$ matris uzayı birer reel vektör uzayıdır. Ayrıca her vektör uzayında şu 3 temel teorem geçerlidir: $0 \\cdot u = \\mathbf{0}$, $k \\cdot \\mathbf{0} = \\mathbf{0}$ ve $(-1)u = -u$.</p>

    <h4>Ne Sorulur, Ne Sorulmaz? (4 Klasik "Olmayan Uzay" Kalıbı)</h4>
    <p>Bir yapının vektör uzayı <strong>olduğunu</strong> göstermek 10 aksiyomun tamamını tek tek ispatlamayı gerektirdiği için sınavda nadiren sorulur. Buna karşılık vektör uzayı <strong>olmadığını</strong> göstermek yalnızca 1 bozulan aksiyom ve 1 sayısal karşı örnekle 30 saniyede çözüldüğünden sınav ve uygulama sorularında çok sık gelir. Ders notlarında (<code>9 Kas</code>) $\\mathbb{R}^2$ üzerinde aksiyom testleri, <code>Uygulama 7.pdf</code> içinde ise polinom, matris ve $\\mathbb{R}^2/\\mathbb{R}^3$ kümelerinde aksiyom/kapalılık soruları işlenmiştir.</p>
    <p><strong>Sınavda en sık çıkan 4 bozulma kalıbı:</strong><br>
    1) <strong>Birim skaler ($1 \\odot u = u$):</strong> $k \\odot (x, y) = (kx, 0)$ veya $(kx, 2ky)$ verilmişse $u = (1, 1)$ için $1 \\odot u \\neq u$ olur.<br>
    2) <strong>Skaler kapalılık ($K_2$):</strong> $y \\ge 0$ veya $x > 0$ gibi eşitsizlik içeren kümelerde $k = -1$ ile çarpınca kümeden çıkılır.<br>
    3) <strong>Vektör dağılma ($(k+m)\\odot u = k\\odot u \\oplus m\\odot u$):</strong> $k \\odot (x, y) = (k^2 x, k^2 y)$ veya $(kx, y)$ gibi lineer olmayan skaler çarpmalarda $k=1, m=1, u=(1,1)$ seçilince sol ve sağ taraf eşit çıkmaz.<br>
    4) <strong>Toplama kapalılığı ($K_1$) veya sıfır elemanı:</strong> Örneğin $\\det(A) = 0$ olan matrislerin toplamı tersinir çıkabilir; pozitif sayılar kümesinde ise toplamsal sıfır veya ters eleman bulunmaz.</p>

    <h4>$\\oplus$ ve $\\odot$ Notasyonu Nedir?</h4>
    <p>Bazı kitaplar (örneğin Kolman &amp; Hill) ve sınav soruları, standart dışı yeni bir toplama veya skaler çarpma kuralı tanımlarken bunu bildiğimiz reel sayı toplama/çarpmasıyla ($+, \\cdot$) karıştırmamak için <strong>$\\oplus$</strong> (tanımlı vektör toplaması) ve <strong>$\\odot$</strong> (tanımlı skaler çarpma) sembolleriyle gösterir. Ayrı bir konu değildir, yalnızca o soruya özel verilen işlem kuralının işaretidir.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Aksiyom kontrolleri için <code>9 Kas — Lineer bilgisayar.pdf</code> ve <code>copy.pdf</code>, temel teorem ispatları için <code>18 Kas — Lineer bilgisayar 1.pdf</code>, soru pratiği için <code>Uygulama 7.pdf</code> dosyalarına bakabilirsin.</p>
  `,

  'mat203-2-0': `
    <h4>Lineer Birleşim Nedir?</h4>
    <p>Verilen $v_1, v_2, \\dots, v_k$ vektörlerini herhangi $c_1, c_2, \\dots, c_k \\in \\mathbb{R}$ reel sayılarıyla çarpıp toplayarak oluşturulan $c_1 v_1 + c_2 v_2 + \\dots + c_k v_k$ ifadesine bu vektörlerin <strong>lineer birleşimi</strong> denir.</p>

    <h4>Test Etme Yöntemi</h4>
    <p>Bir $b$ vektörünün (veya polinom/matrisin) verilen vektörlerin lineer birleşimi olup olmadığını bulmak için $c_1 v_1 + \\dots + c_k v_k = b$ lineer denklem sistemi kurulur ve $[v_1 \\; \\dots \\; v_k \\mid b]$ matrisi eşelon forma getirilir. Sistemin <strong>en az bir çözümü varsa</strong> (tek ya da sonsuz çözüm fark etmez) $b$ bir lineer birleşimdir; tutarsız satır ($[0 \\; \\dots \\; 0 \\mid \\text{sıfır olmayan}]$) çıkarsa değildir.</p>

    <h4>Span ile Farkı Nedir?</h4>
    <p><strong>Lineer birleşim</strong> tek bir somut $b$ vektörüne ulaşılıp ulaşılamadığını sorar; <strong>Germe (Span)</strong> ise uzaydaki <em>tüm</em> keyfi $b$ vektörlerine ulaşılıp ulaşılamadığını sorar.</p>
  `,

  'mat203-2-1': `
    <h4>Lineer Birleşim ve Uzayı Germe (Span)</h4>
    <p>$S = \\{v_1, v_2, \\dots, v_k\\}$ kümesinin elemanlarını reel katsayılarla çarpıp toplayarak elde edilen tüm vektörlerin kümesine $S$'nin <strong>gerdiği uzay</strong> denir ve $\\operatorname{span}(S)$ ile gösterilir. Uzaydaki keyfi her $b \\in V$ vektörü $c_1 v_1 + \\dots + c_k v_k = b$ biçiminde yazılabiliyorsa $S$ kümesi $V$'yi gerer.</p>

    <h4>RREF ve Determinant Testi</h4>
    <p>Vektörleri (polinom veya matris ise katsayı vektörlerini) bir $A$ matrisinin sütunlarına yazıp $[A \\mid b]$ sistemini eşelon forma getir. $A$'nın <strong>her satırında pivot varsa</strong> (sıfır satırı oluşmuyorsa) sistem her $b$ için tutarlıdır ve küme uzayı gerer. $n$ boyutlu uzayda tam $n$ vektör varsa kare matriste $\\det(A) \\neq 0$ şartı germe için tek başına yeterlidir.</p>

    <h4>Classroom Takip Notu</h4>
    <p>$M_{2\\times 3}$ üzerinde germe örneği için <code>24 Kas — Lineer bilgisayar.pdf</code> ve alıştırmalar için <code>Uygulama 8.pdf</code> dosyalarını inceleyebilirsin.</p>
  `,

  'mat203-2-2': `
    <h4>Lineer Bağımlılık ve Bağımsızlık</h4>
    <p>Bir $S = \\{v_1, \\dots, v_k\\}$ kümesinde hiçbir vektör diğerlerinin lineer birleşimi olarak yazılamıyorsa küme <strong>lineer bağımsızdır</strong>. Testi $c_1 v_1 + \\dots + c_k v_k = \\mathbf{0}$ homojen sisteminin yalnızca $c_1 = \\dots = c_k = 0$ çözümüne sahip olmasıdır.</p>
    <p>Vektörler sütunlara yazılıp RREF alındığında her sütunda pivot varsa (serbest değişken yoksa) küme bağımsızdır; serbest değişken çıkarsa bağımlıdır. Ayrıca $n$ boyutlu bir uzayda $n$'den fazla vektör varsa işlem yapmadan doğrudan lineer bağımlı olduğu söylenebilir.</p>

    <h4>Wronskian Yöntemi</h4>
    <p>Polinomlar ve türevlenebilir fonksiyonlar için fonksiyonların kendisi, 1. türevleri, 2. türevleri... satırlara yazılarak $W(x)$ determinantı (Wronskian) kurulur. En az bir noktada $W(x_0) \\neq 0$ elde edilmesi kümenin lineer bağımsız olduğunu kanıtlar.</p>

    <h4>Classroom Takip Notu</h4>
    <p>$P_3$'te Wronskian uygulaması için <code>24 Kas — Lineer bilgisayar 2.pdf</code> (s. 1–2) ve $P_3, P_2, \\mathbb{R}^4, M_{2\\times 2}$ soruları için <code>Uygulama 8.pdf</code> dosyalarına bakabilirsin.</p>
  `,

  'mat203-2-3': `
    <h4>Taban (Baz) ve Boyut</h4>
    <p>Bir $V$ uzayının <strong>tabanı</strong>, hem lineer bağımsız olan hem de $V$'yi geren vektör kümesidir. Uzayın tüm tabanları aynı sayıda eleman taşır ve bu sayıya <strong>boyut ($\\dim V$)</strong> denir.</p>

    <h4>Standart Tabanlar ve Boyutlar</h4>
    <p>$\\mathbb{R}^n$ için standart taban $\\{e_1,\\dots,e_n\\}$ ($\\dim = n$), polinom uzayı $P_n$ için standart taban $\\{1, x, x^2, \\dots, x^n\\}$ ($\\dim = n + 1$), $M_{m\\times n}$ matris uzayı için standart taban tek bir elemanı $1$ diğerleri $0$ olan matrislerdir ($\\dim = m \\cdot n$). $3\\times 3$ simetrik matrislerin boyutu ise $6$'dır.</p>

    <h4>Kısayol Teoremi ve Tabana Tamamlama</h4>
    <p>Boyutu $n$ olan bir uzayda elinde tam $n$ vektör varsa yalnızca lineer bağımsız olduğunu göstermek taban olması için yeterlidir. Eksik sayıdaki bağımsız vektörü tabana tamamlamak için yanlarına standart taban vektörleri eklenip RREF'teki pivot sütunları seçilir.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Standart tabanlar için <code>18 Kas — Lineer bilgisayar 2.pdf</code> (s. 1), $M_{2\\times 3}$ taban/boyut için <code>24 Kas — Lineer bilgisayar.pdf</code> ve $P_3$ tabana tamamlama ile simetrik $M_{3\\times 3}$ soruları için <code>Uygulama 9.pdf</code> dosyalarını çözebilirsin.</p>
  `,

  'mat203-3-1': `
    <h4>Satır Uzayı ve Sütun Uzayı</h4>
    <p>Bir $A$ matrisinin satırlarının gerdiği uzaya <strong>satır uzayı ($\\operatorname{Row}(A)$)</strong>, sütunlarının gerdiği uzaya ise <strong>sütun uzayı ($\\operatorname{Col}(A)$)</strong> denir. İki uzayın boyutu her zaman birbirine eşittir ve matrisin <strong>rankı ($r$)</strong> olarak adlandırılır.</p>

    <h4>Orijinal Sütun Kuralı</h4>
    <p>Elementer satır işlemleri satır uzayını değiştirmez; dolayısıyla RREF'teki sıfır olmayan satırlar doğrudan $\\operatorname{Row}(A)$ tabanı oluşturur. Buna karşılık satır işlemleri sütun uzayını değiştirir ancak sütunlar arasındaki bağımlılık ilişkilerini korur. Bu yüzden $\\operatorname{Col}(A)$ için <strong>orijinal vektörlerden taban</strong> bulurken RREF'te pivot bulunan sütun indeksleri tespit edilir ve <strong>orijinal $A$ matrisindeki</strong> o sütunlar alınır.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Satır ve sütun uzayı örnekleri için <code>30 Kas — Lineer bilgisayar.pdf</code>, <code>30 Kas — Lineer bilgisayar 2.pdf</code> ve <code>14 Ara — Lineer bilgisayar 2.pdf</code> notlarına bakabilirsin.</p>
  `,

  'mat203-3-2': `
    <h4>Sıfır Uzayı ve Sol Sıfır Uzayı</h4>
    <p>$Ax = \\mathbf{0}$ homojen sisteminin çözüm uzayına <strong>sıfır uzayı ($\\operatorname{Null}(A)$)</strong> denir; $\\mathbb{R}^n$ içinde yaşar ve boyutu $n - r$ (serbest değişken sayısı) olur. Benzer şekilde $A^T y = \\mathbf{0}$ sisteminin çözüm uzayı <strong>sol sıfır uzayı ($\\operatorname{Null}(A^T)$)</strong> olarak adlandırılır; $\\mathbb{R}^m$ içinde yaşar ve boyutu $m - r$ değerine eşittir.</p>

    <h4>4 Temel Alt Uzayın Diklik ve Direkt Toplam Yapısı</h4>
    <p>$Ax = \\mathbf{0}$ olması $x$'in $A$'nın her satırına dik olduğunu gösterir; dolayısıyla $\\operatorname{Row}(A) \\perp \\operatorname{Null}(A)$ ve $\\operatorname{Row}(A) \\oplus \\operatorname{Null}(A) = \\mathbb{R}^n$ elde edilir. Aynı mantıkla $A^T y = \\mathbf{0}$ eşitliği $\\operatorname{Col}(A) \\perp \\operatorname{Null}(A^T)$ ve $\\operatorname{Col}(A) \\oplus \\operatorname{Null}(A^T) = \\mathbb{R}^m$ sonucunu verir.</p>

    <h4>$Ax = b$ Sisteminin Tutarlılığı (Fredholm Alternatifi)</h4>
    <p>$Ax = b$ sisteminin en az bir çözüme sahip (tutarlı) olması şu üç eşdeğer şarta bağlıdır: $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid b])$, $b \\in \\operatorname{Col}(A)$ ve <strong>$b \\perp \\operatorname{Null}(A^T)$</strong> (yani $A^T y = \\mathbf{0}$ olan her $y$ için $y^T b = 0$). Sınavda "hangi $b$ vektörleri için $Ax = b$ tutarlıdır?" sorusunda ya $[A \\mid b]$'yi RREF yapıp sıfır satır karşısını sıfıra eşitlersin ya da sol sıfır uzayı taban vektörleriyle $y^T b = 0$ denklemlerini yazarsın.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Dört temel alt uzay, sol sıfır uzayı ve direkt toplam ($V = U \\oplus W$) için <code>30 Kas — Lineer bilgisayar.pdf</code> ile <code>30 Kas — Lineer bilgisayar 2.pdf</code> (s. 1–4), homojen çözüm uzayı soruları için <code>Uygulama 9.pdf</code> dosyalarına bakabilirsin.</p>
  `,

  'mat203-4-1': `
    <h4>İç Çarpım Uzayı ve 4 Aksiyom</h4>
    <p>İç çarpım, $\\mathbb{R}^n$'deki nokta çarpımın soyut uzaylara (özellikle polinomlara) genelleştirilmiş halidir. Bir $\\langle u, v\\rangle$ işleminin iç çarpım olması için simetri, toplamsallık, homojenlik ve pozitif tanımlılık ($\\langle u, u\\rangle \\ge 0$ ve $\\langle u, u\\rangle = 0 \\iff u = \\mathbf{0}$) aksiyomlarını sağlaması gerekir.</p>

    <h4>Norm, Uzaklık, Açı ve Polinomlarda Diklik</h4>
    <p>İç çarpım tanımlandığında uzunluk $\\|u\\| = \\sqrt{\\langle u, u\\rangle}$, uzaklık $d(u,v) = \\|u-v\\|$, açı $\\cos\\theta = \\frac{\\langle u,v\\rangle}{\\|u\\|\\|v\\|}$ ve diklik $\\langle u, v\\rangle = 0$ ile hesaplanır. Ders kapsamındaki en önemli uygulama $P_n$ polinom uzayında tanımlanan $\\langle p(t), q(t)\\rangle = \\int_0^1 p(t)q(t)\\,dt$ integral iç çarpımıdır. Matrislerin iç çarpımı ders kapsamı dışındadır.</p>

    <h4>Classroom Takip Notu</h4>
    <p>İç çarpım ve diklik teorisi için <code>30 Kas — Lineer bilgisayar.pdf</code>, polinom integral iç çarpımı için <code>14 Ara — Lineer bilgisayar.pdf</code> (s. 10) ve <code>Uygulama 10.pdf</code> ($M_{nn}$ sorusu hariç) dosyalarına bakabilirsin.</p>
  `,

  'mat203-4-3': `
    <h4>Vektöre ve Alt Uzaya Dik İzdüşüm</h4>
    <p>Bir $b$ vektörünün bir $v$ vektörü üzerindeki izdüşümü $\\operatorname{izd}_v(b) = \\frac{\\langle b, v\\rangle}{\\langle v, v\\rangle} v$ formülüyle bulunur. Bir $W$ alt uzayının <strong>dik tabanı</strong> $\\{v_1, \\dots, v_k\\}$ biliniyorsa $b$'nin $W$ üzerindeki dik izdüşümü, her taban vektörü üzerindeki izdüşümlerinin toplamıdır.</p>
    <p>Taban dik değilse bu formül doğrudan uygulanamaz; önce bir sonraki dersteki Gram-Schmidt yöntemiyle dik taban oluşturulmalıdır.</p>

    <h4>Dik Ayrışım Teoremi ($b = w + u$)</h4>
    <p>Her $b \\in V$ vektörü tek bir biçimde $b = w + u$ olarak parçalanır; burada $w = \\operatorname{izd}_W(b) \\in W$ ve $u = b - w \\in W^\\perp$ olur. $u$'nun normu $\\|u\\|$, $b$'nin $W$'ye en kısa uzaklığını verir.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Vektöre izdüşüm için <code>30 Kas — Lineer bilgisayar 2.pdf</code> (s. 4–5), alt uzaya dik izdüşüm ve $b = w + u$ ayrışımı için <code>14 Ara — Lineer bilgisayar.pdf</code> (s. 3) sayfalarına bakabilirsin.</p>
  `,

  'mat203-4-2': `
    <h4>Gram-Schmidt Dikleştirme Yöntemi</h4>
    <p>Lineer bağımsız $\\{u_1, u_2, \\dots, u_k\\}$ tabanını dik (ortogonal) bir $\\{v_1, v_2, \\dots, v_k\\}$ tabanına çevirmek için ilk vektör aynen alınır ($v_1 = u_1$), ardından her yeni vektörden önceki dik vektörler üzerindeki izdüşümleri çıkarılır. Ortonormal (birim dik) taban isteniyorsa en sonda her vektör kendi normuna bölünür: $q_i = v_i / \\|v_i\\|$.</p>

    <h4>Dik Tümleyen ($W^\\perp$) — Özellikle $P_3$ Polinomları</h4>
    <p>$W$'deki tüm vektörlere dik vektörlerin kümesine $W^\\perp$ denir. $P_3$ gibi bir polinom uzayında $W^\\perp$ tabanı bulmak için genel polinom $p(t) = a + bt + ct^2 + dt^3$'ün $W$'nin her taban elemanıyla integral iç çarpımı sıfıra eşitlenir ve elde edilen homojen sistem RREF ile çözülür. Boyut sağlaması daima $\\dim(W) + \\dim(W^\\perp) = \\dim(V)$ olmalıdır.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Gram-Schmidt ve $P_3$ içinde $W^\\perp$ örnekleri için <code>14 Ara — Lineer bilgisayar.pdf</code> (s. 6–7, 10) ile <code>14 Ara — Lineer bilgisayar 2.pdf</code> (s. 1–3) ve <code>Uygulama 10.pdf</code> dosyalarına bakabilirsin.</p>
  `,

  'mat203-4-4': `
    <h4>A = QR Ayrışımı</h4>
    <p>Sütunları lineer bağımsız olan $m\\times n$ boyutlu her $A$ matrisi $A = QR$ biçiminde ayrıştırılabilir. $Q$ ($m\\times n$) matrisinin sütunları $A$'nın sütunlarına Gram-Schmidt uygulanarak elde edilmiş <strong>ortonormal</strong> vektörlerdir; $R$ ($n\\times n$) ise köşegen elemanları pozitif, <strong>üst üçgensel</strong> ve tersinir bir matristir.</p>

    <h4>R = QᵀA Kısayolu ve Kontrol</h4>
    <p>$Q$'nun sütunları ortonormal olduğundan $Q^T Q = I$ eşitliği sağlanır ve $A = QR$ ifadesi soldan $Q^T$ ile çarpıldığında doğrudan $R = Q^T A$ elde edilir. Çarpım sonucunda köşegen altındaki tüm elemanların $0$ çıkması Gram-Schmidt işlemlerinin doğruluğunu teyit eder.</p>

    <h4>Classroom Takip Notu</h4>
    <p>QR ayrışımı tanımı, ortogonal matris ($Q^{-1}=Q^T$) özelliği ve $4\\times 3$ çözümlü örnek için <code>14 Ara — Lineer bilgisayar.pdf</code> (s. 8) sayfasını inceleyebilirsin.</p>
  `,

  'mat203-5-1': `
    <h4>Çözümsüz Sistemler ve Normal Denklemleri</h4>
    <p>Ölçüm verileriyle kurulan $Ax = b$ sistemlerinde genellikle tam çözüm yoktur ($b \\notin \\operatorname{Col}(A)$). En Küçük Kareler yöntemi, $\\|b - Ax\\|^2$ hata karesini en küçükleyen $\\hat{x}$ vektörünü bulur. Hata vektörü $b - A\\hat{x}$ sütun uzayına dik olacağından $A^T A \\hat{x} = A^T b$ normal denklemleri elde edilir.</p>

    <h4>Veri Setine Doğru / Model Uydurma</h4>
    <p>Verilen $(x_i, y_i)$ noktalarına $y = c_0 + c_1 x$ doğrusu uydurmak için $A$ matrisinin 1. sütunu hep $1$, 2. sütunu $x_i$ değerleri ve $b$ vektörü $y_i$ değerleri olacak şekilde sistem kurulur. Parabol ($y = c_0 + c_1 x + c_2 x^2$) istendiğinde $A$'ya $x_i^2$ değerlerinden oluşan 3. bir sütun eklenir; ardından normal denklem çözülür.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Normal denklemler ve veri setine doğrusal model uydurma örneği için <code>16 Ara — Lineer bilgisayar.pdf</code> dosyasına ve Classroom Akış'taki <code>16 Ara</code> ders video kaydına bakabilirsin.</p>
  `,

  'mat203-6-1': `
    <h4>Özdeğer, Özvektör ve Karakteristik Polinom</h4>
    <p>Kare bir $A$ matrisi için $Ax = \\lambda x$ ($x \\neq \\mathbf{0}$) eşitliğini sağlayan $\\lambda$ sayısına <strong>özdeğer</strong>, $x$ vektörüne ise <strong>özvektör</strong> denir. Özdeğerler $\\det(A - \\lambda I) = 0$ karakteristik denkleminden bulunur; her $\\lambda$ için $(A - \\lambda I)x = \\mathbf{0}$ homojen sistemi çözülerek o özdeğerin <strong>özuzay</strong> tabanı çıkarılır.</p>

    <h4>Ters Alınabilirlik, Özdeğer Özellikleri ve Hızlı Sağlama</h4>
    <p>$A$ matrisinin tersinin alınabilmesi için $\\lambda = 0$ sayısının özdeğer olmaması gerek ve yeter şarttır ($\\det A \\neq 0$). $A$'nın özdeğeri $\\lambda$ ise: $A^T$'nin özdeğeri yine $\\lambda$, $A^k$'nın özdeğeri $\\lambda^k$, $A^{-1}$'in özdeğeri $1/\\lambda$, $cA$'nın özdeğeri $c\\lambda$ ve $A + cI$'nın özdeğeri $\\lambda + c$ olur (özvektörler aynı kalır). İşlem sonunda $\\sum \\lambda_i = \\operatorname{tr}(A)$ ve $\\prod \\lambda_i = \\det(A)$ sağlaması hataları anında yakalar.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Özdeğer, özuzay ve ters alınabilirlik teoremi için <code>16 Ara — Lineer bilgisayar 2.pdf</code> ve <code>20 Ara — Lineer bilgisayar 1.pdf</code> dosyalarını inceleyebilirsin.</p>
  `,

  'mat203-6-2': `
    <h4>3×3 Matrisler ve Blok Matris Kısayolu</h4>
    <p>$3\\times 3$ matrislerde karakteristik polinomu dağıtmadan, sıfır içeren bir satır veya sütundan kofaktör açmak çarpanlardan birini doğrudan dışarıda yakalamanı sağlar. Üçgensel veya blok üçgensel ($4\\times 4$ gibi) matrislerde ise özdeğerler doğrudan köşegendeki alt blokların özdeğerlerinin birleşimidir.</p>

    <h4>Cebirsel Katlılık (CK) vs. Geometrik Katlılık (GK)</h4>
    <p>Bir $\\lambda$ kökünün karakteristik polinomdaki tekrar sayısına <strong>Cebirsel Katlılık (CK)</strong>, $(A - \\lambda I)x = \\mathbf{0}$ sisteminden çıkan bağımsız özvektör (serbest değişken) sayısına <strong>Geometrik Katlılık (GK)</strong> denir. Daima $1 \\le \\text{GK} \\le \\text{CK}$ geçerlidir.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Cebirsel/geometrik katlılık ve $3\\times 3$–$4\\times 4$ blok matris örnekleri için <code>16 Ara — Lineer bilgisayar 2.pdf</code> ve <code>20 Ara — Lineer bilgisayar 1.pdf</code> notlarına bakabilirsin.</p>
  `,

  'mat203-6-3': `
    <h4>Köşegenleştirme ($P^{-1} A P = D$)</h4>
    <p>Bir $n\\times n$ matris, sütunları lineer bağımsız özvektörlerden oluşan tersinir $P$ matrisi ve köşegeninde aynı sırayla özdeğerlerin bulunduğu $D$ matrisi için $P^{-1} A P = D$ (yani $A = P D P^{-1}$) şeklinde yazılabiliyorsa <strong>köşegenleştirilebilir</strong>. Bu form sayesinde $A^k = P D^k P^{-1}$ ile matris kuvvetleri kolayca alınır.</p>

    <h4>Köşegenleştirilebilirlik Şartı ve $\\lambda = 0$ Tuzağı</h4>
    <p>Bir matrisin köşegenleştirilebilmesi için toplamda $n$ tane lineer bağımsız özvektöre sahip olması (her özdeğer için $\\text{GK} = \\text{CK}$) şarttır. Tüm özdeğerleri farklı olan her matris köşegenleştirilebilir. $\\lambda = 0$ özdeğerine sahip bir matrisin tersi yoktur, ancak özvektör matrisi $P$ tersinir olduğu sürece <strong>yine de köşegenleştirilebilir</strong>.</p>

    <h4>Cayley–Hamilton Teoremi ($p(A) = \\mathbf{0}$)</h4>
    <p>Her kare matris kendi karakteristik denklemini sağlar: $p(\\lambda) = \\det(A - \\lambda I) = 0$ polinomunda $\\lambda$ yerine $A$ ve sabit terim $c$ yerine $cI$ yazıldığında sıfır matrisi çıkar ($p(A) = \\mathbf{0}$). Bu sayede köşegenleştirilemeyen matrislerde bile $A^{-1}$ (eşitliği $A^{-1}$ ile çarparak) ve yüksek kuvvetler ($A^3, A^4$ için en yüksek dereceli $A^n$ terimini yalnız bırakarak) birkaç satırda hesaplanabilir.</p>

    <h4>Classroom Takip Notu</h4>
    <p>Köşegenleştirme adımları ve $\\lambda = 0$ içeren çözümlü örnek için son hafta notu olan <code>20 Ara — Lineer bilgisayar 2.pdf</code> (s. 1) dosyasına bakabilirsin.</p>
  `
};
