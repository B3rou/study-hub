/**
 * MAT203 — Lineer Cebir - Final: Konu Özeti (Okuma Notları)
 * Her dersin video izlemeden veya video sonrası hızlıca okunabilecek
 * öz, anlaşılır, KaTeX destekli metin özetini içerir.
 */
window.MAT203_NOTES = {
  'mat203-0-1': `
    <h4>Determinant Neyi Ölçer?</h4>
    <p>Kare bir $A$ matrisinin determinantı $\\det(A)$, bu matrisin tanımladığı lineer dönüşümün alanı (2B'de) veya hacmi (3B'de) kaç kat büyüttüğünü gösteren tek bir sayıdır. Eğer $\\det(A) = 0$ çıkarsa dönüşüm uzayı daha düşük bir boyuta ezer ve bu yüzden matrisin tersi yoktur.</p>

    <h4>Minör ve Kofaktör Nasıl Çalışır?</h4>
    <p>Büyük bir matrisin determinantını bulmanın en genel yolu kofaktör açılımıdır. Herhangi bir $a_{ij}$ elemanı için $i$. satır ve $j$. sütun silindiğinde kalan alt matrisin determinantına <strong>minör ($M_{ij}$)</strong> denir. Buna dama tahtası işareti $(-1)^{i+j}$ eklendiğinde <strong>kofaktör ($C_{ij}$)</strong> elde edilir.</p>
    <p>Seçtiğin herhangi bir satır veya sütundaki her elemanı kendi kofaktörüyle çarpıp topladığında $\\det(A)$ değerini bulursun. Sıfır sayısı en fazla olan satır veya sütunu seçmek hem hız kazandırır hem de işaret hatasını azaltır.</p>

    <h4>Sarrus Ne Zaman Kullanılır?</h4>
    <p>Sarrus kuralı yalnızca $3\\times 3$ matrislerde geçerlidir. Sayısal ve sıfırsız $3\\times 3$ matrislerde pratiktir; ancak içinde $\\lambda$ bulunan karakteristik denklemlerde ve $4\\times 4$ matrislerde mutlaka kofaktör açılımı kullanılmalıdır.</p>
  `,

  'mat203-0-2': `
    <h4>Ters Matris Ne İşe Yarar?</h4>
    <p>Bir $A$ matrisinin tersi $A^{-1}$, $A \\cdot A^{-1} = A^{-1} \\cdot A = I$ eşitliğini sağlayan matristir. Yalnızca $\\det(A) \\neq 0$ olan kare matrislerin tersi vardır.</p>

    <h4>Ek Matris (Adjoint) Yöntemi</h4>
    <p>Matrisin tüm elemanlarının $C_{ij} = (-1)^{i+j} M_{ij}$ kofaktörleri hesaplanıp kofaktör matrisi $C$ kurulur. Ardından bu matrisin <strong>transpozu</strong> alınarak ek matris elde edilir: $\\operatorname{adj}(A) = C^T$. Son adımda her eleman $\\det(A)$'ya bölünerek $A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A)$ bulunur.</p>

    <h4>Gauss-Jordan Yöntemi</h4>
    <p>Alternatif olarak $[A \\mid I]$ genişletilmiş matrisi kurulur ve elementer satır işlemleriyle sol taraf birim matris $I$ haline getirilir. Sol taraf $I$ olduğunda sağ tarafta oluşan matris doğrudan $A^{-1}$ olur. İşlem sonunda $A \\cdot A^{-1}$ çarpımının ilk satırını kontrol etmek olası bir işaret hatasını anında yakalar.</p>
  `,

  'mat203-1-1': `
    <h4>Vektör Uzayı Kavramı</h4>
    <p>Lineer cebirde vektör uzayı yalnızca $\\mathbb{R}^2$ veya $\\mathbb{R}^3$'teki oklarla sınırlı değildir. Üzerinde bir toplama ve bir reel sayıyla çarpma kuralı tanımlı olan ve <strong>2 kapalılık + 8 işlem kuralı olmak üzere toplam 10 aksiyomu</strong> sağlayan her küme bir reel vektör uzayıdır.</p>
    <p>Bu nedenle $n$. dereceden polinomlar kümesi $P_n$ ve $m\\times n$ matrisler kümesi $M_{m\\times n}$ standart toplama ve skaler çarpma işlemleriyle birer reel vektör uzayıdır.</p>

    <h4>Sınavda Karşılaşılan Tipik Soru</h4>
    <p>Sınavda genellikle standart dışı bir toplama ya da skaler çarpma kuralı (örneğin $k(x,y) = (kx, 0)$ veya $(x_1,y_1)+(x_2,y_2)=(x_1+x_2, y_1+y_2+1)$) verilir ve bu yapının neden vektör uzayı <em>olmadığı</em> sorulur. Bir yapının vektör uzayı olmadığını göstermek için 10 aksiyomun tümünü incelemeye gerek yoktur; bozulan tek bir aksiyomu tespit edip bunu çürüten <strong>tek bir sayısal karşı örnek</strong> vermek tam ispat için yeterlidir.</p>
  `,

  'mat203-1-2': `
    <h4>Alt Uzay Nedir?</h4>
    <p>Bir $V$ vektör uzayının boş olmayan bir $W$ alt kümesi, $V$'nin kendi toplama ve skaler çarpma işlemleri altında tek başına bir vektör uzayı oluşturuyorsa $W$'ye $V$'nin <strong>alt uzayı</strong> denir.</p>

    <h4>Neden 3 Şart Yeterlidir?</h4>
    <p>$W$ kümesi $V$'nin işlemlerini miras aldığı için değişme, birleşme ve dağılma gibi kurallar kendiliğinden geçerlidir. Kontrol edilmesi gereken yalnızca üç durum vardır: sıfır vektörü $W$'de bulunmalıdır ($\\mathbf{0} \\in W$), $W$'den alınan iki elemanın toplamı yine $W$'de olmalıdır ve $W$'den alınan bir elemanın herhangi bir reel sayı katı yine $W$'de olmalıdır.</p>

    <h4>Hızlı Sezgi</h4>
    <p>Geometrik olarak $\\mathbb{R}^3$'ün alt uzayları yalnızca orijinden geçen doğrular, orijinden geçen düzlemler, $\\{\\mathbf{0}\\}$ ve $\\mathbb{R}^3$'ün kendisidir. Homojen lineer denklemler ($ax+by+cz=0$) daima alt uzay tanımlar; sabit terimli, kareli veya eşitsizlik içeren koşullar ise alt uzaylığı bozar.</p>
  `,

  'mat203-2-1': `
    <h4>Lineer Birleşim ve Germe (Span)</h4>
    <p>Verilen $S = \\{v_1, v_2, \\dots, v_k\\}$ vektörlerinin reel katsayılarla çarpılıp toplanmasıyla elde edilebilen tüm vektörlerin kümesine $S$'nin <strong>gerdiği uzay</strong> denir ve $\\operatorname{span}(S)$ şeklinde gösterilir.</p>
    <p>Eğer $\\operatorname{span}(S) = V$ ise, yani uzaydaki her keyfi $b \\in V$ vektörü $c_1 v_1 + \\dots + c_k v_k = b$ biçiminde yazılabiliyorsa, $S$ kümesi $V$'yi gerer.</p>

    <h4>Pratik Test Yöntemi</h4>
    <p>Verilen vektörleri (polinom veya matris ise standart tabana göre katsayı vektörlerini) bir $A$ matrisinin sütunlarına yerleştir. $[A \\mid b]$ sistemi her $b$ için tutarlıysa, yani $A$'nın eşelon formunda <strong>her satırda pivot bulunuyorsa</strong> küme uzayı gerer. Sıfır satırı oluşursa her $b$ için çözüm bulunamayacağından uzayı germez.</p>
  `,

  'mat203-2-2': `
    <h4>Lineer Bağımsızlık Nedir?</h4>
    <p>Bir $S = \\{v_1, \\dots, v_k\\}$ kümesindeki hiçbir vektör diğerlerinin lineer birleşimi olarak yazılamıyorsa bu küme <strong>lineer bağımsızdır</strong>. Matematiksel testi $c_1 v_1 + \\dots + c_k v_k = \\mathbf{0}$ homojen sisteminin yalnızca aşikar çözüme ($c_1 = \\dots = c_k = 0$) sahip olmasıdır.</p>
    <p>Vektörler sütunlara yazılıp RREF alındığında her sütunda pivot varsa (serbest değişken yoksa) küme bağımsızdır; en az bir serbest değişken varsa küme lineer bağımlıdır.</p>

    <h4>Wronskian ile Bağımsızlık</h4>
    <p>Türevlenebilir fonksiyonların veya polinomların bağımsızlığını kontrol etmek için fonksiyonların kendisi ve ardışık türevlerinden oluşan $W(x)$ determinantı (Wronskian) kurulur. Tanım aralığında en az bir noktada $W(x_0) \\neq 0$ elde edilmesi fonksiyonların lineer bağımsız olduğunu kanıtlar.</p>
  `,

  'mat203-2-3': `
    <h4>Taban (Baz) ve Boyut</h4>
    <p>Bir $V$ vektör uzayının <strong>tabanı</strong>, hem lineer bağımsız olan hem de $V$'yi geren en sade vektör kümesidir. Uzaydaki her vektör seçilen taban cinsinden <strong>tek bir şekilde</strong> yazılabilir. Bir uzayın tüm tabanları aynı sayıda eleman içerir ve bu eleman sayısına uzayın <strong>boyutu ($\\dim V$)</strong> denir.</p>

    <h4>Sık Kullanılan Standart Boyutlar</h4>
    <p>$\\mathbb{R}^n$ uzayının boyutu $n$, en fazla $n$. dereceden polinomlar uzayı $P_n$'in boyutu sabit terim nedeniyle $n + 1$, $m\\times n$ matrisler uzayı $M_{m\\times n}$'in boyutu $m \\cdot n$ olur. $n\\times n$ simetrik matrislerin boyutu ise $\\frac{n(n+1)}{2}$ değerine eşittir ($3\\times 3$ için $6$).</p>

    <h4>Tabana Tamamlama ve Kısayol</h4>
    <p>Boyutu $n$ olan bir uzayda elinde tam $n$ vektör varsa, yalnızca lineer bağımsızlığı (veya kare matriste $\\det(A) \\neq 0$ şartını) göstermek taban olması için yeterlidir. Eksik sayıdaki bağımsız vektörü tabana tamamlamak için yanlarına standart taban vektörleri eklenip RREF'teki pivot sütunları seçilir.</p>
  `,

  'mat203-3-1': `
    <h4>Satır Uzayı ve Sütun Uzayı</h4>
    <p>Bir $A$ matrisinin satırlarının gerdiği uzaya <strong>satır uzayı ($\\operatorname{Row}(A)$)</strong>, sütunlarının gerdiği uzaya ise <strong>sütun uzayı ($\\operatorname{Col}(A)$)</strong> denir. Her iki uzayın boyutu her zaman birbirine eşittir ve matrisin <strong>rankı ($r$)</strong> olarak adlandırılır.</p>

    <h4>Orijinal Sütun Seçme Kuralı</h4>
    <p>Elementer satır işlemleri satırların lineer birleşimlerini oluşturduğu için $\\operatorname{Row}(A)$'yı değiştirmez; bu nedenle RREF'teki sıfır olmayan satırlar doğrudan $\\operatorname{Row}(A)$ için bir taban verir.</p>
    <p>Buna karşın satır işlemleri $\\operatorname{Col}(A)$'yı değiştirir, ancak sütunlar arasındaki bağımlılık ilişkilerini korur. Dolayısıyla $\\operatorname{Col}(A)$ tabanı oluşturmak için RREF'te pivot bulunan sütun indeksleri belirlenir ve <strong>orijinal $A$ matrisindeki</strong> karşılık gelen sütunlar seçilir.</p>
  `,

  'mat203-3-2': `
    <h4>Sıfır Uzayı ve Sol Sıfır Uzayı</h4>
    <p>$Ax = \\mathbf{0}$ homojen sisteminin çözüm kümesi <strong>sıfır uzayı ($\\operatorname{Null}(A)$)</strong> olarak adlandırılır ve $\\mathbb{R}^n$ içinde yaşar. Boyutu serbest değişken sayısına, yani $n - r$ değerine eşittir (Rank-Sıfırlık Teoremi: $\\operatorname{rank}(A) + \\operatorname{nullity}(A) = n$).</p>
    <p>Benzer biçimde $A^T y = \\mathbf{0}$ sisteminin çözüm kümesine <strong>sol sıfır uzayı ($\\operatorname{Null}(A^T)$)</strong> denir; $\\mathbb{R}^m$ içinde yaşar ve boyutu $m - r$ olur.</p>

    <h4>4 Temel Alt Uzayın Diklik Yapısı</h4>
    <p>$Ax = \\mathbf{0}$ ifadesi, $x$ vektörünün $A$'nın tüm satırlarına dik olduğunu gösterir; dolayısıyla $\\operatorname{Row}(A) \\perp \\operatorname{Null}(A)$ ve $\\operatorname{Row}(A) \\oplus \\operatorname{Null}(A) = \\mathbb{R}^n$ elde edilir. Aynı mantıkla $A^T y = \\mathbf{0}$ eşitliği $\\operatorname{Col}(A) \\perp \\operatorname{Null}(A^T)$ ve $\\operatorname{Col}(A) \\oplus \\operatorname{Null}(A^T) = \\mathbb{R}^m$ ilişkisini verir.</p>
  `,

  'mat203-4-1': `
    <h4>İç Çarpım Uzayı Nedir?</h4>
    <p>İç çarpım, $\\mathbb{R}^n$'deki standart nokta çarpımın soyut vektör uzaylarına (özellikle polinomlara ve fonksiyonlara) genelleştirilmiş halidir. Bir $\\langle u, v\\rangle$ eşlemesinin iç çarpım sayılması için simetri, toplamsallık, homojenlik ve pozitif tanımlılık ($\\langle u,u\\rangle \\ge 0$ ve $\\langle u,u\\rangle = 0 \\iff u=\\mathbf{0}$) aksiyomlarını sağlaması gerekir.</p>

    <h4>Uzunluk, Açı ve Diklik</h4>
    <p>İç çarpım tanımlandığı anda uzayda geometri yapılabilir: bir vektörün uzunluğu (normu) $\\|u\\| = \\sqrt{\\langle u, u\\rangle}$, iki vektör arası uzaklık $\\|u-v\\|$ ve aralarındaki açı $\\cos\\theta = \\frac{\\langle u, v\\rangle}{\\|u\\|\\|v\\|}$ ile hesaplanır. İki vektörün veya polinomun dik olması ise $\\langle u, v\\rangle = 0$ demektir.</p>

    <h4>Polinomlarda İntegral İç Çarpımı</h4>
    <p>$P_n$ polinom uzayında en sık kullanılan iç çarpım $\\langle p(t), q(t)\\rangle = \\int_0^1 p(t)q(t)\\,dt$ integralidir. İki polinomun dikliği veya bir polinomun normu doğrudan bu belirli integral hesaplanarak bulunur.</p>
  `,

  'mat203-4-2': `
    <h4>Gram-Schmidt Dikleştirme Süreci</h4>
    <p>Herhangi bir lineer bağımsız $\\{u_1, u_2, \\dots, u_k\\}$ tabanını, aynı alt uzayı geren <strong>dik (ortogonal)</strong> bir $\\{v_1, v_2, \\dots, v_k\\}$ tabanına dönüştürmek için Gram-Schmidt algoritması kullanılır. İlk vektör olduğu gibi alınır ($v_1 = u_1$); sonraki her vektörden, kendisinden önce bulunan dik vektörler üzerindeki izdüşümleri çıkarılır.</p>
    <p>Eğer <strong>ortonormal</strong> (birim dik) taban isteniyorsa, işlem bittikten sonra her dik vektör kendi normuna bölünür: $q_i = v_i / \\|v_i\\|$.</p>

    <h4>Dik Tümleyen ($W^\\perp$)</h4>
    <p>Bir $W$ alt uzayındaki tüm vektörlere dik olan vektörlerin kümesine $W$'nin <strong>dik tümleyeni ($W^\\perp$)</strong> denir. $W^\\perp$ tabanını bulmak için genel bir $v$ vektörünün $W$'nin her taban vektörüyle iç çarpımı sıfıra eşitlenir ve elde edilen homojen sistem çözülür. Boyut sağlaması daima $\\dim(W) + \\dim(W^\\perp) = \\dim(V)$ olmalıdır.</p>
  `,

  'mat203-4-3': `
    <h4>Bir Alt Uzaya Dik İzdüşüm</h4>
    <p>Bir $b$ vektörünün bir $W$ alt uzayına dik izdüşümü $\\operatorname{izd}_W(b)$, $W$ içinde $b$'ye en yakın olan vektördür. Eğer $W$'nin <strong>dik bir tabanı</strong> $\\{v_1, \\dots, v_k\\}$ biliniyorsa, $b$'nin her taban vektörü üzerindeki izdüşümleri toplanarak $\\operatorname{izd}_W(b)$ tek adımda bulunur.</p>
    <p>Taban dik değilse bu toplama formülü geçersizdir; önce Gram-Schmidt ile dik tabana geçilmelidir.</p>

    <h4>Dik Ayrışım Teoremi ($b = w + u$)</h4>
    <p>Her $b \\in V$ vektörü tek bir biçimde $b = w + u$ olarak yazılabilir; burada $w = \\operatorname{izd}_W(b) \\in W$ ve $u = b - w \\in W^\\perp$ olur. $u$ vektörünün normu $\\|u\\|$, $b$ noktasının $W$ alt uzayına olan en kısa (dik) uzaklığını verir.</p>
  `,

  'mat203-4-4': `
    <h4>A = QR Ayrışımı Nedir?</h4>
    <p>Sütunları lineer bağımsız olan her $m\\times n$ boyutlu $A$ matrisi, $A = QR$ biçiminde iki özel matrisin çarpımı olarak yazılabilir. Burada $Q$ ($m\\times n$), sütunları $A$'nın sütunlarına Gram-Schmidt uygulanarak elde edilmiş <strong>ortonormal</strong> vektörlerden oluşan matristir; $R$ ($n\\times n$) ise köşegen elemanları pozitif, <strong>üst üçgensel</strong> ve tersinir bir matristir.</p>

    <h4>R Matrisini Bulmanın En Hızlı Yolu</h4>
    <p>$Q$ matrisinin sütunları ortonormal olduğundan $Q^T Q = I$ eşitliği sağlanır. $A = QR$ ifadesi soldan $Q^T$ ile çarpıldığında doğrudan $R = Q^T A$ elde edilir. Çarpım sonucunda köşegen altının tamamen sıfır çıkması, Gram-Schmidt hesabının doğru yapıldığını teyit eder.</p>
  `,

  'mat203-5-1': `
    <h4>Çözümsüz Sistemlere En İyi Yaklaşım</h4>
    <p>Gerçek verilerle kurulan $Ax = b$ sistemlerinde genellikle denklem sayısı bilinmeyen sayısından fazladır ve tam çözüm yoktur ($b \\notin \\operatorname{Col}(A)$). En Küçük Kareler yöntemi, $\\|b - Ax\\|^2$ hata karesini en küçük yapan $\\hat{x}$ çözümünü bulur.</p>

    <h4>Normal Denklemleri</h4>
    <p>Hata vektörü $e = b - A\\hat{x}$ sütun uzayına dik olacağından $A^T(b - A\\hat{x}) = \\mathbf{0}$, yani $A^T A \\hat{x} = A^T b$ normal denklemleri elde edilir. $A$'nın sütunları bağımsızsa $A^T A$ simetrik ve tersinirdir; sistem tek bir $\\hat{x}$ çözümü verir.</p>

    <h4>Veri Noktalarına Doğru ve Eğri Uydurma</h4>
    <p>Verilen $(x_i, y_i)$ noktalarına $y = c_0 + c_1 x$ doğrusu uydurmak için her nokta denklemde yerine yazılarak $A$ (1. sütunu $1$, 2. sütunu $x_i$) ve $b$ ($y_i$ değerleri) kurulur; ardından $A^T A \\hat{x} = A^T b$ çözülerek $c_0$ ve $c_1$ katsayıları bulunur.</p>
  `,

  'mat203-6-1': `
    <h4>Özdeğer ve Özvektörün Anlamı</h4>
    <p>Kare bir $A$ matrisi sıradan vektörlerin yönünü değiştirir. Ancak $Ax = \\lambda x$ ($x \\neq \\mathbf{0}$) eşitliğini sağlayan özel vektörlerin doğrultusu değişmez; yalnızca $\\lambda$ skaler katı kadar uzar, kısalır veya ters yöne döner. Bu özel vektöre <strong>özvektör</strong>, $\\lambda$ sayısına <strong>özdeğer</strong> denir.</p>

    <h4>Hesaplama Adımları</h4>
    <p>Önce $\\det(A - \\lambda I) = 0$ karakteristik denklemi çözülerek özdeğerler bulunur. Ardından bulunan her $\\lambda$ için $(A - \\lambda I)x = \\mathbf{0}$ homojen sistemi çözülerek o özdeğere ait özuzay (eigenspace) tabanı elde edilir.</p>
    <p>Sıfırın bir özdeğer olması $\\det(A) = 0$ anlamına gelir; dolayısıyla $A$ tersinirdir $\\iff$ $\\lambda = 0$ özdeğer değildir.</p>
  `,

  'mat203-6-2': `
    <h4>3×3 Matrislerde Özdeğerler</h4>
    <p>$3\\times 3$ matrislerde karakteristik polinom 3. derecedendir. Dağıtıp kübik denklem çözmeye çalışmak yerine, sıfır içeren bir satır veya sütundan kofaktör açmak çarpanlardan birini doğrudan yakalamanı sağlar.</p>

    <h4>Cebirsel Katlılık vs. Geometrik Katlılık</h4>
    <p>Bir $\\lambda$ özdeğerinin karakteristik polinomda kök olarak tekrar etme sayısına <strong>Cebirsel Katlılık (CK)</strong>, $(A - \\lambda I)x = \\mathbf{0}$ özuzayının boyutuna (yani o özdeğerden çıkan bağımsız özvektör sayısına) <strong>Geometrik Katlılık (GK)</strong> denir.</p>
    <p>Her özdeğer için $1 \\le \\text{GK} \\le \\text{CK}$ eşitsizliği geçerlidir. Çift katlı bir özdeğerde ($\\text{CK} = 2$) sistem 2 serbest değişken veriyorsa $\\text{GK} = 2$, tek serbest değişken veriyorsa $\\text{GK} = 1$ olur.</p>
  `,

  'mat203-6-3': `
    <h4>Köşegenleştirme Ne Demektir?</h4>
    <p>Kare bir $A$ matrisi, tersinir bir $P$ matrisi ve köşegen bir $D$ matrisi için $P^{-1} A P = D$ (eşdeğer olarak $A = P D P^{-1}$) biçiminde yazılabiliyorsa <strong>köşegenleştirilebilir</strong> denir. Bu form sayesinde $A$'nın yüksek kuvvetleri $A^k = P D^k P^{-1}$ ile yalnızca köşegen elemanlarının $k$. kuvveti alınarak hesaplanır.</p>

    <h4>Ne Zaman Köşegenleştirilebilir?</h4>
    <p>$n\\times n$ bir matrisin köşegenleştirilebilir olması için toplamda $n$ tane lineer bağımsız özvektöre sahip olması (yani her özdeğer için $\\text{GK} = \\text{CK}$ olması) gerek ve yeter şarttır. Tüm özdeğerleri birbirinden farklı olan her matris otomatik olarak köşegenleştirilebilir.</p>
    <p>$P$'nin sütunlarına özvektörler hangi sırayla yerleştirildiyse, $D$'nin köşegenine ilgili özdeğerler aynı sırayla yazılır. $\\lambda = 0$ özdeğerinin varlığı matrisin tersinin olmadığını gösterir ama köşegenleştirilmesine engel değildir.</p>
  `
};
