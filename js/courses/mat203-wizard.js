/**
 * MAT203 — İnteraktif Takılma Teşhis Sihirbazı Veri Tabanı
 * Her dersin kavramlarını yapıtaşlarına ayırır; adım adım sorarak
 * nokta atışı derin anlatım ve kişisel AI promptları sunar.
 */
window.MAT203_WIZARD = {
  'mat203-0-1': [
    {
      topic: 'Minör (Mᵢⱼ) Kavramı',
      desc: 'Satır-sütun silme ve alt matris mantığı',
      issues: [
        {
          q: 'Minör tam olarak nedir, mantığını çözemedim',
          answer: `
            <p>Bir $n\\times n$ matriste $M_{ij}$ minörü, <strong>$i$. satırı ve $j$. sütunu tamamen sildiğinde</strong> geriye kalan $(n-1)\\times(n-1)$ boyutlu küçük matrisin determinantıdır.</p>
            <div class="formula-box">$$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{bmatrix} \\implies M_{12} = \\det\\begin{bmatrix} 4 & 6 \\\\ 7 & 9 \\end{bmatrix} = 4\\cdot 9 - 6\\cdot 7 = -6$$</div>
            <p><strong>Önemli:</strong> Minörde işaret ($+$ veya $-$) <strong>yoktur</strong>; işaret yalnızca kofaktörde gelir.</p>
          `,
          aiPrompt: 'Lineer cebirde matris minörü (M_ij) kavramını hiç bilmeyen birine görsel mantığıyla anlat. 3x3 bir matriste 3 farklı elemanın minörünü adım adım hesapla, sonra bana 1 soru sorup kontrol et.'
        },
        {
          q: '2×2 matriste minör nasıl alınır?',
          answer: `
            <p>$2\\times 2$ matriste $i$. satır ve $j$. sütunu silince geriye <strong>tek bir sayı</strong> ($1\\times 1$ matris) kalır. Tek sayının determinantı da kendisidir.</p>
            <div class="formula-box">$$A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\implies M_{11} = d,\\quad M_{12} = c,\\quad M_{21} = b,\\quad M_{22} = a$$</div>
            <p>Yani $2\\times 2$'de her elemanın minörü doğrudan <strong>çaprazındaki elemandır</strong>.</p>
          `,
          aiPrompt: '2x2 bir matriste tüm minörleri ve kofaktörleri tek tek çıkararak bunun bilinen 2x2 ters matris kısayolunu nasıl verdiğini adım adım göster.'
        }
      ]
    },
    {
      topic: 'Kofaktör (Cᵢⱼ) ve İşaretler',
      desc: 'İşaret tablosu, 2×2, 3×3 ve n×n açılımı',
      issues: [
        {
          q: 'Neden (-1)^(i+j) işareti var, mantığını çözemedim',
          answer: `
            <p>Determinant geometrik olarak hacim ve <strong>yönelim (oryantasyon)</strong> ölçer. İki satır veya sütun yer değiştirdiğinde işaret tersine döner. $a_{ij}$ elemanını sol üst köşeye $(1,1)$ taşımak için $(i-1) + (j-1) = i + j - 2$ kez komşu takası yaparsın; bu yüzden işaret $(-1)^{i+j}$ olur.</p>
            <div class="formula-box">$$C_{ij} = (-1)^{i+j} M_{ij}, \\qquad \\text{İşaret tablosu: } \\begin{pmatrix} + & - & + & - \\\\ - & + & - & + \\\\ + & - & + & - \\\\ - & + & - & + \\end{pmatrix}$$</div>
            <p><strong>Pratik kural:</strong> $i+j$ çiftse <strong>$+$</strong>, tekse <strong>$-$</strong> koy.</p>
          `,
          aiPrompt: 'Kofaktördeki (-1)^(i+j) işaret kuralının nereden geldiğini sezgisel olarak anlat ve sınavda işaret hatası yapmamak için en pratik kontrol yöntemini göster.'
        },
        {
          q: 'n×n (4×4 ve üzeri) matriste kofaktör açılımı nasıl yapılır?',
          answer: `
            <p>Kofaktör açılımı özyinelemelidir (recursive): $4\\times 4$ bir determinantı, en çok sıfırı olan satır veya sütundan açarak <strong>$3\\times 3$ determinantlara</strong> indirgersin. Sıfır olan terimler $0 \\cdot C_{ij} = 0$ olduğu için hiç hesaplanmaz.</p>
            <div class="formula-box">$$\\det(A_{4\\times 4}) = a_{i1}C_{i1} + a_{i2}C_{i2} + a_{i3}C_{i3} + a_{i4}C_{i4}$$</div>
            <p><strong>Altın taktik:</strong> Açmadan önce satır işlemleriyle ($R_k \\leftarrow R_k + c R_m$, determinantı değiştirmez!) bir sütunda 3 tane sıfır oluşturursan tek bir $3\\times 3$ determinant kalır.</p>
          `,
          aiPrompt: '4x4 bir matrisin determinantını önce satır işlemiyle sıfır üreterek, ardından kofaktör açılımıyla 3x3\'e indirgeyerek adım adım çöz. Her adımda işaretin neden öyle olduğunu vurgula.'
        },
        {
          q: 'Satırdan mı sütundan mı açmalıyım, fark eder mi?',
          answer: `
            <p><strong>Hiç fark etmez!</strong> Hangi satırı veya hangi sütunu seçersen seç sonuç birebir aynı çıkar. Bu yüzden her zaman <strong>en çok sıfır (ve 1) içeren</strong> satır veya sütunu seçmelisin.</p>
            <p>Üst veya alt üçgensel bir matriste ise kofaktör açmaya bile gerek yoktur: determinant doğrudan <strong>köşegen elemanlarının çarpımıdır</strong>.</p>
          `,
          aiPrompt: 'Aynı 3x3 matrisin determinantını hem 1. satırdan hem 2. sütundan kofaktörle açarak sonucun aynı çıktığını göster ve sınavda hangi satır/sütunu seçmenin en hızlı olduğunu örnekle anlat.'
        }
      ]
    },
    {
      topic: 'Sarrus vs. Kofaktör & Özdeğer Bağlantısı',
      desc: 'Ne zaman hangisi seçilir, λ içeren determinant',
      issues: [
        {
          q: '3×3 matriste Sarrus mu Kofaktör mü kullanmalıyım?',
          answer: `
            <p>İki basit kural yeterlidir:</p>
            <div class="formula-box">1) Matriste hiç sıfır yoksa (sayısal 3×3) → <strong>Sarrus</strong> daha hızlıdır.<br>
2) En az bir sıfır varsa veya içinde $\\lambda$ (özdeğer) varsa → <strong>Kofaktör</strong> çok daha güvenlidir.</div>
            <p><strong>Dikkat:</strong> Sarrus kuralı <strong>sadece $3\\times 3$</strong> matrislerde çalışır; $4\\times 4$'te kesinlikle uygulanmaz!</p>
          `,
          aiPrompt: 'Sarrus kuralının neden sadece 3x3 matrislerde çalıştığını ve det(A - λI) = 0 çözerken sıfırlı satırdan kofaktör açmanın çarpanlara ayırmayı nasıl kolaylaştırdığını bir örnekle göster.'
        }
      ]
    }
  ],

  'mat203-0-2': [
    {
      topic: 'Ek Matris (Adjoint) & Transpoz',
      desc: 'Kofaktör matrisi ile adj(A) farkı',
      issues: [
        {
          q: 'Kofaktör matrisinin neden transpozunu alıyoruz?',
          answer: `
            <p>Bir satırı kendi kofaktörleriyle çarparsan $\\det(A)$ verir; ama bir satırı <strong>başka bir satırın</strong> kofaktörleriyle çarparsan sonuç hep <strong>$0$</strong> çıkar. $A \\cdot C^T$ çarpımında $A$'nın $i$. satırı ile $C^T$'nin $j$. sütunu (yani $C$'nin $j$. satırı!) çarpılır.</p>
            <div class="formula-box">$$A \\cdot C^{T} = \\det(A)\\,I \\implies A^{-1} = \\frac{1}{\\det(A)} C^{T}$$</div>
            <p>Transpozu almasaydın satırla sütun eşleşmezdi ve birim matris $I$ çıkmazdı.</p>
          `,
          aiPrompt: 'A * adj(A) = det(A) * I eşitliğinin neden sağlandığını ve kofaktör matrisinin transpozunu almayı unutursak neyin bozulduğunu 2x2 ve 3x3 örnekle net şekilde anlat.'
        },
        {
          q: '3×3 matriste ek matrisle ters alırken adım sırasını karıştırıyorum',
          answer: `
            <p>Şu 4 adımı sırayla uygula:</p>
            <div class="formula-box">1) $\\det(A)$'yı bul ($0$ ise tersi yoktur, dur).<br>
2) 9 elemanın tamamının $C_{ij} = (-1)^{i+j} M_{ij}$ kofaktörünü bulup $C$ matrisine yaz.<br>
3) $C$'nin <strong>transpozunu</strong> al: $\\operatorname{adj}(A) = C^T$.<br>
4) Her elemanı $\\det(A)$'ya böl: $A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A)$.</div>
          `,
          aiPrompt: '3x3 basit bir matrisin tersini ek matris (kofaktör) yöntemiyle tüm 9 kofaktörü tek tek yazarak adım adım bul. Ardından bana pratik için benzer bir 3x3 matris ver.'
        }
      ]
    },
    {
      topic: 'Gauss-Jordan vs. Ek Matris Seçimi',
      desc: 'Hangi yöntem daha hızlı ve güvenli?',
      issues: [
        {
          q: 'Sınavda hangi ters alma yöntemini seçmeliyim?',
          answer: `
            <p>Soru özel bir yöntem dayatmıyorsa:</p>
            <div class="formula-box">• $2\\times 2$ matris → Doğrudan kısayol formülü.<br>
• $3\\times 3$ matriste tek bir eleman (ör. $(A^{-1})_{23}$) isteniyorsa → <strong>Ek matris</strong> (sadece $C_{32}$ ve $\\det(A)$ yeter!).<br>
• $3\\times 3$ tam ters ve bol 0/1 varsa → <strong>Gauss-Jordan</strong> $[A \\mid I] \\to [I \\mid A^{-1}]$ genelde daha az işaret hatası yaptırır.</div>
          `,
          aiPrompt: 'Aynı 3x3 matrisin tersini hem Gauss-Jordan hem Ek Matris yöntemiyle çözerek iki yöntemin hız ve hata riskini karşılaştır.'
        }
      ]
    }
  ],

  'mat203-1-1': [
    {
      topic: 'Soyut Vektör & Standart Dışı İşlemler',
      desc: 'Polinom, matris ve farklı toplama/çarpma kuralları',
      issues: [
        {
          q: 'Polinom veya matris nasıl "vektör" oluyor, kafamda oturmuyor',
          answer: `
            <p>Lineer cebirde "vektör" sadece ok demek değildir; <strong>toplanabilen ve sayıyla çarpılabilen</strong> ve bu işlemler 10 temel aksiyoma uyan her nesne vektördür.</p>
            <p>Örneğin $p(x) = 3 + 2x - x^2$ polinomunu katsayılarından dolayı $(3, 2, -1)$ vektörü gibi düşünebilirsin; toplarken aynı dereceli terimler toplanır, sayıyla çarparken tüm katsayılar çarpılır.</p>
          `,
          aiPrompt: 'Polinomların (P_n) ve matrislerin (M_mxn) neden birer vektör uzayı sayıldığını günlük hayattan bir benzetmeyle ve somut örneklerle anlat.'
        },
        {
          q: 'Soruda ⊕ ve ⊙ sembollerini görürsem ne anlama gelir?',
          answer: `
            <p>Bunlar ayrı bir konu değil, yalnızca <strong>notasyon</strong> işaretleridir. Bir soruda alışılmışın dışında yeni bir toplama veya skaler çarpma kuralı tanımlandığında, normal reel sayı toplaması ($+$) ve çarpmasıyla ($\\cdot$) karışmasın diye <strong>$\\oplus$</strong> (yeni toplama) ve <strong>$\\odot$</strong> (yeni skaler çarpma) yazılır.</p>
            <div class="formula-box">Örnek: $(x_1, y_1) \\oplus (x_2, y_2) = (x_1 + x_2 + 1,\\, y_1 + y_2)$ ve $k \\odot (x, y) = (kx, 0)$.<br>
Sıfır vektörü bulurken $u \\oplus \\mathbf{0} = u$ yazarsın: $(x, y) \\oplus (z_1, z_2) = (x + z_1 + 1,\\, y + z_2) = (x, y) \\implies \\mathbf{0} = (-1, 0)$ çıkar!</div>
          `,
          aiPrompt: 'Vektör uzayı sorularında kullanılan ⊕ (özel toplama) ve ⊙ (özel skaler çarpma) notasyonunu 2 somut örnekle anlat: birinde sıfır vektörünü bulalım, diğerinde hangi aksiyomun bozulduğunu gösterelim.'
        }
      ]
    },
    {
      topic: 'Bozulan Aksiyomu Yakalama (10 Aksiyom)',
      desc: 'Sınavda en sık çıkan "vektör uzayı değildir" soruları',
      issues: [
        {
          q: '10 aksiyomun hepsini tek tek denemek çok uzun, kısayolu yok mu?',
          answer: `
            <p>Vektör uzayı <strong>olmayan</strong> sınav sorularının %90'ı şu 4 yerden birinde patlar — bunları en önce kontrol et:</p>
            <div class="formula-box">1) <strong>Kapalılık (Aksiyom 1 &amp; 6):</strong> İki elemanı toplayınca veya negatif skalerle ($k=-1$) çarpınca kümeden çıkıyor mu? (Örn. $x>0$ kümesi).<br>
2) <strong>Birim skaler (Aksiyom 10):</strong> $1 \\cdot u = u$ sağlanıyor mu? (Örn. $k(x,y)=(kx,0)$ ise $1(x,y)=(x,0)\\neq(x,y)$).<br>
3) <strong>Dağılma (Aksiyom 7 &amp; 8):</strong> $(k+m)u = ku + mu$ veya $k(u+v) = ku + kv$ bozuluyor mu?<br>
4) <strong>Sıfır / Ters eleman (Aksiyom 4 &amp; 5):</strong> $u + \\mathbf{0} = u$ ve $u + (-u) = \\mathbf{0}$ sağlanıyor mu?</div>
            <p>Bir aksiyomun bozulduğunu göstermek için harflerle uğraşmak yerine <strong>$u=(1,2)$, $k=2, m=3$ gibi somut sayılar koy</strong>; sol taraf $\\neq$ sağ taraf çıkınca ispat biter.</p>
          `,
          aiPrompt: 'Reel vektör uzayı OLMAYAN 4 farklı sınav sorusu örneği yaz (biri kapalılık, biri 1·u=u, biri dağılma, biri ters eleman aksiyomunu bozsun) ve her birini tek somut karşı örnekle nasıl hızlıca çürüteceğimi göster.'
        }
      ]
    }
  ],

  'mat203-1-2': [
    {
      topic: 'Alt Uzay 3 Şart Testi',
      desc: 'Neden 10 değil 3 şart yetiyor ve nasıl uygulanır?',
      issues: [
        {
          q: 'Neden 10 aksiyom yerine sadece 3 şarta bakıyoruz?',
          answer: `
            <p>Çünkü $W$ zaten büyük bir vektör uzayı $V$'nin (ör. $\\mathbb{R}^3$ veya $P_3$) içindedir ve aynı toplama-çarpma işlemlerini miras alır. Değişme, birleşme, dağılma gibi 8 kural büyük uzayda zaten doğrudur; tek risk <strong>$W$'nin dışına taşmaktır</strong>. Sıfır vektörü ve iki kapalılık şartı bunu garantiler.</p>
          `,
          aiPrompt: 'Alt uzay testinde neden 10 aksiyom yerine sadece 0∈W, toplama kapalılığı ve skaler çarpma kapalılığına bakmanın yeterli olduğunu sezgisel olarak anlat.'
        },
        {
          q: 'Bir kümenin alt uzay olmadığını ilk bakışta nasıl anlarım?',
          answer: `
            <p>Hızlı eleme radarın şu olsun:</p>
            <div class="formula-box">• <strong>Sıfır testi:</strong> $(0,0,0)$ veya $p(x)=0$ şartı sağlamıyorsa (ör. $x + 2y = 5$ veya $p(1)=2$) → <strong>DEĞİLDİR.</strong><br>
• <strong>Kare / çarpım varsa:</strong> $y = x^2$ veya $xy = 0$ → toplamaya kapalı olmaz → <strong>DEĞİLDİR.</strong><br>
• <strong>Eşitsizlik varsa:</strong> $x \\ge 0$ → $k = -1$ ile çarpınca bozulur → <strong>DEĞİLDİR.</strong><br>
• <strong>Homojen lineer denklemse:</strong> $2x - y + 3z = 0$ → <strong>ALT UZAYDIR.</strong></div>
          `,
          aiPrompt: 'R^3, P_2 ve M_{2x2} uzaylarından toplam 6 alt küme örneği ver (3 tanesi alt uzay olsun, 3 tanesi olmasın). Önce ben tahmin edeyim, sonra sen kontrol et.'
        }
      ]
    },
    {
      topic: 'Polinom & Matris Alt Uzayları',
      desc: 'p(1)=0, türev şartı, simetrik/tekil matrisler',
      issues: [
        {
          q: 'Polinom ve matris sorularında alt uzay ispatını kağıda nasıl düzgün yazarım?',
          answer: `
            <p>Örneğin $W = \\{p \\in P_2 : p(1) = 0\\}$ kümesi için kağıda tam olarak şu 3 satırı yazarsın:</p>
            <div class="formula-box">1) Sıfır polinomu $z(x) = 0$ için $z(1) = 0$ olduğundan $0 \\in W$.<br>
2) $p, q \\in W$ olsun ($p(1)=0, q(1)=0$). $(p+q)(1) = p(1) + q(1) = 0 + 0 = 0 \\implies p+q \\in W$.<br>
3) $k \\in \\mathbb{R}$ için $(kp)(1) = k\\cdot p(1) = k\\cdot 0 = 0 \\implies kp \\in W$. Sonuç: Alt uzaydır.</div>
            <p><strong>Tuzak:</strong> $\\det(A) = 0$ olan (tekil) matrisler alt uzay <strong>DEĞİLDİR</strong>, çünkü iki tekil matrisin toplamı tersinir olabilir: $\\begin{bmatrix}1&0\\\\0&0\\end{bmatrix} + \\begin{bmatrix}0&0\\\\0&1\\end{bmatrix} = I$.</p>
          `,
          aiPrompt: 'Polinomlar (P_3) ve 2x2 matrisler üzerinde sınavda çıkabilecek 3 farklı alt uzay sorusunu tam puan alacak akademik ispat formatıyla yaz.'
        }
      ]
    }
  ],

  'mat203-2-0': [
    {
      topic: 'Lineer Birleşim vs. Uzayı Germe (Span)',
      desc: 'İki kavram arasındaki temel fark ve denklem kurma',
      issues: [
        {
          q: 'Lineer birleşim ile Span (germe) arasındaki farkı karıştırıyorum',
          answer: `
            <p>Çok net bir fark vardır:</p>
            <div class="formula-box">• <strong>Lineer Birleşim:</strong> Sana verilen <strong>tek bir somut $b$ vektörü</strong> (ör. $(5, 7)$) için $c_1 v_1 + c_2 v_2 = b$ sisteminin çözümü var mı?<br>
• <strong>Uzayı Germe (Span):</strong> Aklına gelebilecek <strong>HER keyfi $b = (x, y, z)$</strong> için çözüm var mı?</div>
            <p>Yani Span, "tüm olası lineer birleşimlerin oluşturduğu küme" demektir.</p>
          `,
          aiPrompt: 'Lineer birleşim ile Span (uzayı germe) kavramları arasındaki farkı R^2 ve R^3 üzerinden somut birer örnekle karşılaştırmalı olarak anlat.'
        },
        {
          q: 'Sistem sonsuz çözüm verirse yine de lineer birleşim olur mu?',
          answer: `
            <p><strong>Evet!</strong> Lineer birleşim sorusu "en az bir $(c_1, \\dots, c_k)$ katsayı grubu var mı?" diye sorar. İster tek çözüm ister sonsuz çözüm çıksın, çözüm varsa lineer birleşimidir. Yalnızca <strong>çözüm yoksa (tutarsız sistem)</strong> lineer birleşim değildir.</p>
          `,
          aiPrompt: 'Bir vektörün diğerlerinin lineer birleşimi olup olmadığını incelerken tek çözüm, sonsuz çözüm ve çözümsüz durumlarının ne anlama geldiğini 1\'er mini örnekle göster.'
        }
      ]
    }
  ],

  'mat203-2-1': [
    {
      topic: 'Germe (Span) Mantığı ve Hesabı',
      desc: 'Sütun vektörüne çevirme ve çözüm kontrolü',
      issues: [
        {
          q: 'Bir kümenin uzayı germesi tam olarak ne demek?',
          answer: `
            <p>Elindeki vektörleri istediğin sayılarla çarpıp toplayarak hedef uzaydaki <strong>herhangi bir noktaya ulaşabiliyorsan</strong>, o küme uzayı gerer.</p>
            <p>Örneğin $\\mathbb{R}^3$'te sadece 2 vektörün varsa en fazla bir düzlem oluşturabilirsin; düzlemin dışındaki noktalara asla ulaşamazsın, yani $\\mathbb{R}^3$'ü geremez.</p>
          `,
          aiPrompt: 'Lineer cebirde Span (uzayı germe) kavramını R^2 ve R^3 üzerinden geometrik olarak anlat ve neden n boyutlu uzayı germek için en az n vektör gerektiğini açıkla.'
        },
        {
          q: 'Polinom veya matris kümesinin uzayı gerip germediğini nasıl test ederim?',
          answer: `
            <p>Her polinomu (veya matrisi) standart tabana göre <strong>sütun vektörüne</strong> çevir ve $[A \\mid b]$ genişletilmiş matrisini eşelon forma getir:</p>
            <div class="formula-box">Örn. $P_2$'de $1 + 2x - x^2 \\longrightarrow \\begin{bmatrix}1\\\\2\\\\-1\\end{bmatrix}$</div>
            <p><strong>Karar kuralı:</strong> $A$'nın <strong>her satırında pivot varsa</strong> (sıfır satırı yoksa) her $b$ için çözüm vardır → <strong>GERER</strong>. Tamamen sıfır olan bir satır çıkarsa bazı $b$'ler için tutarsızlık olur → <strong>GERMEZ</strong>.</p>
          `,
          aiPrompt: 'P_2 polinom uzayında verilen 3 polinomun P_2\'yi gerip germediğini katsayı matrisi kurarak adım adım test et ve sonucu yorumla.'
        }
      ]
    }
  ],

  'mat203-2-2': [
    {
      topic: 'Lineer Bağımsızlık & RREF Kararı',
      desc: 'Homojen sistem ve serbest değişken yorumu',
      issues: [
        {
          q: 'RREF bulduktan sonra bağımlı mı bağımsız mı olduğunu karıştırıyorum',
          answer: `
            <p>Vektörleri matrisin <strong>sütunlarına</strong> yazıp $Ax = 0$ sistemini RREF'e getirdiğinde tek bakacağın yer <strong>sütunlarda pivot olup olmadığıdır</strong>:</p>
            <div class="formula-box">• Her sütunda pivot var (serbest değişken YOK) → Tek çözüm $x = 0$ → <strong>LİNEER BAĞIMSIZ</strong>.<br>
• En az bir sütunda pivot yok (serbest değişken VAR) → Sonsuz çözüm → <strong>LİNEER BAĞIMLI</strong>.</div>
            <p><strong>Kare matris kısayolu:</strong> $n$ vektör ve $\\mathbb{R}^n$ varsa sadece $\\det(A) \\neq 0$ bakmak yeterlidir.</p>
          `,
          aiPrompt: 'RREF formuna getirilmiş 3 farklı matris üzerinden (biri bağımsız, biri bağımlı, biri dikdörtgen) lineer bağımsızlık kararının nasıl verildiğini göster.'
        }
      ]
    },
    {
      topic: 'Wronskian Yöntemi',
      desc: 'Fonksiyon ve polinomlarda türev determinantı',
      issues: [
        {
          q: 'Wronskian matrisi nasıl kurulur ve sonucu nasıl yorumlanır?',
          answer: `
            <p>Elinde $k$ tane fonksiyon $f_1, f_2, \\dots, f_k$ varsa $k\\times k$ boyutlu bir matris kurarsın: 1. satıra fonksiyonların kendisini, 2. satıra 1. türevlerini, ..., $k$. satıra $(k-1)$. türevlerini yazıp determinantını alırsın.</p>
            <div class="formula-box">$$W(x) = \\det\\begin{bmatrix} f_1(x) & f_2(x) & f_3(x) \\\\ f_1'(x) & f_2'(x) & f_3'(x) \\\\ f_1''(x) & f_2''(x) & f_3''(x) \\end{bmatrix}$$</div>
            <p><strong>Kritik kural:</strong> Herhangi bir $x_0$ noktasında $W(x_0) \\neq 0$ çıkarsa fonksiyonlar <strong>kesinlikle lineer bağımsızdır</strong>. (Polinomlarda $W(x) \\equiv 0$ ise bağımlıdırlar.)</p>
          `,
          aiPrompt: 'P_3 polinom uzayından 3 polinom seçerek Wronskian determinantı ile lineer bağımsızlığını adım adım test et.'
        }
      ]
    }
  ],

  'mat203-2-3': [
    {
      topic: 'Taban (Baz) ve Boyut Mantığı',
      desc: 'P_n boyutu, simetrik matris boyutu, taban testi',
      issues: [
        {
          q: 'P_3 uzayının boyutu neden 3 değil 4?',
          answer: `
            <p>Çünkü derece en fazla $3$ olan bir polinomda <strong>sabit terim ($1 = x^0$)</strong> de vardır:</p>
            <div class="formula-box">$$p(x) = a_0 \\cdot 1 + a_1 \\cdot x + a_2 \\cdot x^2 + a_3 \\cdot x^3$$</div>
            <p>Standart taban $\\{1, x, x^2, x^3\\}$ tam <strong>4 elemanlı</strong> olduğu için $\\dim(P_3) = 4$, genel olarak $\\dim(P_n) = n + 1$'dir.</p>
          `,
          aiPrompt: 'P_n polinom uzayı, M_{mxn} matris uzayı ve simetrik matrislerin standart tabanlarını ve boyutlarını tek bir özet tabloda örneklerle anlat.'
        },
        {
          q: 'Denklemle verilen bir alt uzayın taban ve boyutunu nasıl bulurum?',
          answer: `
            <p>Verilen kısıt denklemini çözüp bir değişkeni diğerleri cinsinden yaz, sonra <strong>her serbest parametreye göre vektörü parçala</strong>:</p>
            <div class="formula-box">Örn. $W = \\{(x,y,z) : x - 2y + z = 0\\} \\implies x = 2y - z$<br>
$(x,y,z) = (2y-z,\\, y,\\, z) = y(2,1,0) + z(-1,0,1)$<br>
Taban $= \\{(2,1,0), (-1,0,1)\\}$, Boyut $= 2$.</div>
            <p>Aynı taktik simetrik matrislerde ve polinomlarda da birebir çalışır!</p>
          `,
          aiPrompt: 'Hem R^4 içinde bir denklemle verilen alt uzayın, hem de 3x3 simetrik matrislerin taban ve boyutunu parametre ayırma yöntemiyle adım adım bul.'
        }
      ]
    },
    {
      topic: 'Tabana Tamamlama (Extending to a Basis)',
      desc: 'Uygulama 9\'daki P_3 tabana tamamlama sorusu',
      issues: [
        {
          q: 'Elimdeki 2 vektörü 4 boyutlu uzayın (ör. P_3) tabanına nasıl tamamlarım?',
          answer: `
            <p>Çok temiz bir algoritması vardır:</p>
            <div class="formula-box">1) Önce elindeki vektörleri matrisin <strong>ilk sütunlarına</strong> yaz.<br>
2) Yanlarına standart taban vektörlerini ($e_1, e_2, e_3, e_4$) ekle.<br>
3) Matrisi RREF'e getir ve <strong>pivot çıkan sütunların orijinal vektörlerini</strong> al!</div>
            <p>Böylece mevcut vektörlerin korunur ve eksik kalan kadar standart taban vektörü otomatik olarak eklenmiş olur.</p>
          `,
          aiPrompt: 'P_3 uzayında verilen 2 lineer bağımsız polinomu P_3\'ün bir tabanına nasıl tamamlayacağımı standart tabanı yanına ekleyip RREF alarak adım adım göster.'
        }
      ]
    }
  ],

  'mat203-3-1': [
    {
      topic: 'Orijinal Vektörlerden Sütun Uzayı Tabanı',
      desc: 'Satır işlemleri neden Col(A)\'yı değiştirir?',
      issues: [
        {
          q: 'Neden Col(A) için RREF sütunlarını değil ORİJİNAL A sütunlarını alıyoruz?',
          answer: `
            <p>Satır işlemleri satırların lineer birleşimlerini aldığı için satır uzayını değiştirmez; <strong>ama sütun uzayını değiştirir!</strong> (Örneğin bir sütun $(1,2)^T$ iken RREF'te $(1,0)^T$ olur — tamamen farklı bir doğrultudur!)</p>
            <p>Buna karşın satır işlemleri <strong>sütunlar arasındaki bağımlılık ilişkilerini korur</strong> (ör. 3. sütun = 1. sütun + 2. sütun ilişkisi RREF'te de bozulmaz). Bu yüzden RREF bize sadece <strong>hangi numaralı sütunların</strong> bağımsız olduğunu (pivot sütunlarını) söyler; vektörlerin kendisini mutlaka <strong>orijinal $A$'dan</strong> alırız.</p>
          `,
          aiPrompt: '3x4 bir matris üzerinde satır işlemlerinin sütun uzayını nasıl değiştirdiğini ama sütunlar arası bağımlılık ilişkisini nasıl koruduğunu somut sayılarla kanıtlayarak anlat.'
        }
      ]
    }
  ],

  'mat203-3-2': [
    {
      topic: 'Sıfır Uzayı & Sol Sıfır Uzayı',
      desc: 'Serbest değişkenlerle taban çıkarma ve Null(Aᵀ)',
      issues: [
        {
          q: 'Sol sıfır uzayı (Left Nullspace) nedir ve nasıl bulunur?',
          answer: `
            <p>$y^T A = 0^T$ denkleminin çözümlerine "soldan çarpıldığı için" <strong>sol sıfır uzayı</strong> denir. İki tarafın transpozunu alırsan bildiğin homojen sisteme dönüşür:</p>
            <div class="formula-box">$$y^{T} A = \\mathbf{0}^{T} \\iff A^{T} y = \\mathbf{0} \\implies \\operatorname{Left\\,Null}(A) = \\operatorname{Null}(A^{T})$$</div>
            <p>Yani tek yapman gereken $A$'nın transpozunu ($A^T$) yazıp onun sıfır uzayını ($A^T y = 0$) normal RREF ile çözmektir.</p>
          `,
          aiPrompt: '3x2 boyutlu somut bir A matrisinin 4 temel alt uzayını (Row, Col, Null, Left Null) tek tek tabanları ve boyutlarıyla birlikte bul.'
        },
        {
          q: 'Row(A) ⊥ Null(A) ve Col(A) ⊥ Left Null(A) nereden geliyor?',
          answer: `
            <p>$Ax = \\mathbf{0}$ matris çarpımına yakından bak: $A$'nın <strong>her bir satırı ile $x$'in iç çarpımı $0$'dır!</strong></p>
            <div class="formula-box">$$Ax = \\mathbf{0} \\iff \\langle \\text{satır}_i, x \\rangle = 0 \\quad (\\forall i) \\implies x \\perp \\operatorname{Row}(A)$$</div>
            <p>Aynı mantığı $A^T y = \\mathbf{0}$ için yazarsan ($A^T$'nin satırları = $A$'nın sütunları), $y$ vektörü $A$'nın tüm sütunlarına diktir; yani $\\operatorname{Col}(A) \\perp \\operatorname{Null}(A^T)$.</p>
          `,
          aiPrompt: '4 temel alt uzay arasındaki diklik ilişkilerini (Row ⊥ Null ve Col ⊥ Left Null) 2x3 bir matris üzerinde sayısal iç çarpımlar alarak doğrula.'
        }
      ]
    }
  ],

  'mat203-4-1': [
    {
      topic: 'Genel İç Çarpım & 4 Aksiyom',
      desc: 'İç çarpım testi ve standart nokta çarpımdan farkı',
      issues: [
        {
          q: 'Verilen bir formülün iç çarpım olup olmadığını nasıl test ederim?',
          answer: `
            <p>Şu <strong>4 aksiyomu</strong> kontrol edersin (sınavda genellikle <strong>4. aksiyom — pozitif tanımlılık</strong> bozulur!):</p>
            <div class="formula-box">1) Simetri: $\\langle u, v\\rangle = \\langle v, u\\rangle$<br>
2) Toplamsallık: $\\langle u+v, w\\rangle = \\langle u, w\\rangle + \\langle v, w\\rangle$<br>
3) Homojenlik: $\\langle ku, v\\rangle = k\\langle u, v\\rangle$<br>
4) Pozitif tanımlılık: $\\langle u, u\\rangle \\ge 0$ ve $\\langle u, u\\rangle = 0 \\iff u = \\mathbf{0}$</div>
            <p><strong>Tuzak:</strong> $\\langle (x_1,y_1), (x_2,y_2)\\rangle = x_1 x_2 - y_1 y_2$ veya $x_1 x_2$ (eksik bileşen!) 4. aksiyomu bozar çünkü sıfır olmayan $(0,1)$ için $\\langle u,u\\rangle \\le 0$ çıkar.</p>
          `,
          aiPrompt: 'İç çarpım OLMAYAN 3 farklı formül örneği ver (biri negatif katsayılı, biri eksik bileşenli, biri simetriyi bozan) ve hangi aksiyomu bozduklarını sayısal örnekle göster.'
        }
      ]
    },
    {
      topic: 'Polinomlarda İntegral İç Çarpımı ve Diklik',
      desc: '∫₀¹ p(t)q(t)dt hesabı, norm, açı ve diklik',
      issues: [
        {
          q: 'Polinomlarda integral iç çarpımıyla norm ve diklik nasıl hesaplanır?',
          answer: `
            <p>Hiç korkma — yaptığın tek şey iki polinomu çarpıp temel polinom integrali ($\\int_0^1 t^n\\,dt = \\frac{1}{n+1}$) almaktır!</p>
            <div class="formula-box">Örnek: $p(t) = 1$, $q(t) = t - \\frac{1}{2}$ dik midir?<br>
$$\\langle p, q\\rangle = \\int_0^1 1\\cdot\\left(t - \\frac{1}{2}\\right)dt = \\left[\\frac{t^2}{2} - \\frac{t}{2}\\right]_0^1 = \\frac{1}{2} - \\frac{1}{2} = 0 \\implies p \\perp q$$</div>
            <p>Norm için de kendisiyle iç çarpıp karekök alırsın: $\\|t\\| = \\sqrt{\\int_0^1 t^2\\,dt} = \\sqrt{\\frac{1}{3}} = \\frac{1}{\\sqrt{3}}$.</p>
          `,
          aiPrompt: 'P_2 polinom uzayında <p,q> = ∫_0^1 p(t)q(t)dt iç çarpımıyla p(t)=1+t ve q(t)=a+bt polinomlarının dik olması için a ve b arasındaki ilişkiyi ve p(t)\'nin normunu adım adım hesapla.'
        }
      ]
    }
  ],

  'mat203-4-2': [
    {
      topic: 'Gram-Schmidt Mantığı & Polinom Uygulaması',
      desc: 'Neden çıkarma yapıyoruz ve polinomlarda nasıl işler?',
      issues: [
        {
          q: 'Gram-Schmidt formülü neden öyle, ezberlemeden mantığını nasıl hatırlarım?',
          answer: `
            <p>Mantığı tek bir cümledir: <strong>"Yeni vektörden, önceki dik vektörlerin yönündeki gölgesini (izdüşümünü) çıkar!"</strong></p>
            <div class="formula-box">$$v_2 = u_2 - \\underbrace{\\frac{\\langle u_2, v_1\\rangle}{\\langle v_1, v_1\\rangle} v_1}_{u_2\\text{'nin } v_1 \\text{ üzerindeki gölgesi}}$$</div>
            <p>Gölgesini çıkardığında geriye sadece $v_1$'e <strong>tam $90^\\circ$ dik</strong> kısım kalır. Her adımda kontrol etmek için $\\langle v_2, v_1\\rangle = 0$ mı diye 5 saniyede sağlama yapabilirsin.</p>
          `,
          aiPrompt: 'Gram-Schmidt dikleştirme sürecini P_2 polinom uzayında {1, t, t^2} kümesine <p,q>=∫_0^1 p(t)q(t)dt iç çarpımıyla adım adım uygula ve her adımda diklik sağlamasını yap.'
        },
        {
          q: 'Kesirlerle boğuşmamak için bir kısayol var mı?',
          answer: `
            <p><strong>Evet, harika bir hile var!</strong> Bir dik vektörü sıfır olmayan herhangi bir sayıyla çarpsan da yönü ve dikliği değişmez. Yani ara adımda $v_2 = (\\frac{1}{3}, -\\frac{2}{3}, \\frac{1}{3})$ çıktıysa, devam etmeden önce $3$ ile çarpıp $v_2' = (1, -2, 1)$ kullanabilirsin!</p>
            <p>Eğer soru <strong>ortonormal</strong> taban istiyorsa, birimleştirme ($q_i = v_i / \\|v_i\\|$) işlemini mutlaka <strong>en sona</strong> bırak.</p>
          `,
          aiPrompt: 'Gram-Schmidt sırasında kesirlerden kurtulmak için ara dik vektörleri ölçekleme taktiğini 3 vektörlü bir R^3 örneğinde göster.'
        }
      ]
    },
    {
      topic: 'Dik Tümleyen (W⊥) Bulma (Özellikle P₃)',
      desc: '14 Aralık notundaki P₃ içinde W⊥ tabanı',
      issues: [
        {
          q: 'P₃ polinom uzayında W⊥ tabanını adım adım nasıl bulurum?',
          answer: `
            <p>Diyelim $W = \\operatorname{span}\\{1, t^2\\} \\subseteq P_3$ ve iç çarpım $\\int_0^1 p(t)q(t)\\,dt$ olsun. $W^\\perp$'nin genel elemanı $p(t) = a + bt + ct^2 + dt^3$ ise $W$'nin <strong>her taban vektörüne dik</strong> olmalıdır:</p>
            <div class="formula-box">1) $\\langle p(t), 1\\rangle = \\int_0^1 (a + bt + ct^2 + dt^3)\\,dt = a + \\frac{b}{2} + \\frac{c}{3} + \\frac{d}{4} = 0$<br>
2) $\\langle p(t), t^2\\rangle = \\int_0^1 (at^2 + bt^3 + ct^4 + dt^5)\\,dt = \\frac{a}{3} + \\frac{b}{4} + \\frac{c}{5} + \\frac{d}{6} = 0$</div>
            <p>Elinde 4 bilinmeyenli 2 homojen denklem var! Bunu RREF ile çözüp 2 serbest değişkene göre parçaladığında $W^\\perp$'nin 2 elemanlı tabanını bulursun ($\\dim W + \\dim W^\\perp = 2 + 2 = 4 = \\dim P_3$).</p>
          `,
          aiPrompt: 'P_3 polinom uzayında <p,q>=∫_0^1 p(t)q(t)dt iç çarpımı için W = span{1, t^2} alt uzayının dik tümleyeni W^⊥ için taban ve boyutu tüm integral ve RREF adımlarıyla eksiksiz çöz.'
        }
      ]
    }
  ],

  'mat203-4-3': [
    {
      topic: 'Altuzaya Dik İzdüşüm & b = w + u',
      desc: 'Dik taban şartı ve en kısa uzaklık',
      issues: [
        {
          q: 'Taban dik değilse izdüşüm formülünü direkt uygularsam ne olur?',
          answer: `
            <p><strong>Yanlış çıkar!</strong> $\\operatorname{izd}_W(b) = \\sum \\frac{\\langle b, v_i\\rangle}{\\langle v_i, v_i\\rangle} v_i$ formülü ancak $\\{v_1,\\dots,v_k\\}$ <strong>dik (ortogonal)</strong> olduğunda geçerlidir; çünkü dik olmayan vektörlerin gölgeleri birbirinin üstüne biner ve aynı bileşeni iki kez sayarsın.</p>
            <p>Taban dik değilse iki yolun vardır: ya önce <strong>Gram-Schmidt</strong> ile dikleştirirsin, ya da $A$ sütunları taban olmak üzere $w = A(A^T A)^{-1}A^T b$ (normal denklem) kullanırsın.</p>
          `,
          aiPrompt: 'Dik olmayan bir tabana doğrudan izdüşüm formülü uygulandığında sonucun neden bozulduğunu ve Gram-Schmidt sonrası nasıl düzeldiğini somut bir R^3 örneğiyle göster.'
        },
        {
          q: 'b = w + u ayrışımını ve uzaklığı nasıl bulurum?',
          answer: `
            <p>İki adımlık çok temiz bir işlemdir:</p>
            <div class="formula-box">1) $w = \\operatorname{izd}_W(b)$ hesapla (bu $W$'nin içindeki bileşendir).<br>
2) $u = b - w$ çıkar (bu otomatik olarak $W^\\perp$'nin içindedir; $u \\perp w$ sağlaması yap!).<br>
3) $b$'nin $W$'ye en kısa uzaklığı doğrudan $\\|u\\| = \\|b - w\\|$ olur.</div>
          `,
          aiPrompt: 'R^3 içinde 2 boyutlu bir W alt uzayı ve bir b vektörü için b = w + u (w∈W, u∈W^⊥) ayrışımını ve b\'nin W\'ye en kısa uzaklığını adım adım hesapla.'
        }
      ]
    }
  ],

  'mat203-4-4': [
    {
      topic: 'A = QR Ayrışımı (Q ve R Kurulumu)',
      desc: 'Gram-Schmidt bağlantısı ve R = QᵀA kısayolu',
      issues: [
        {
          q: 'Q matrisi hazır, R matrisini en hatasız nasıl bulurum?',
          answer: `
            <p>$Q$'nun sütunları <strong>ortonormal</strong> olduğu için $Q^T Q = I$ özelliğini sağlar. $A = QR$ eşitliğinin iki tarafını soldan $Q^T$ ile çarp:</p>
            <div class="formula-box">$$Q^{T} A = Q^{T} Q R = I R \\implies R = Q^{T} A$$</div>
            <p><strong>Sağlama:</strong> $R = Q^T A$ çarpımının <strong>köşegen altı elemanları hep $0$</strong> (üst üçgensel) ve köşegen elemanları <strong>pozitif</strong> çıkmalıdır. Sıfır çıkmıyorsa Gram-Schmidt'te hata yapmışsındır!</p>
          `,
          aiPrompt: '3x2 veya 3x3 bir A matrisinin QR ayrışımını önce Gram-Schmidt ile Q bularak, sonra R = Q^T A kısayoluyla R bularak adım adım çöz ve A = Q*R sağlamasını yap.'
        }
      ]
    }
  ],

  'mat203-5-1': [
    {
      topic: 'Normal Denklemlerin Mantığı',
      desc: 'Ax = b çözümsüzken AᵀAx̂ = Aᵀb neden çalışır?',
      issues: [
        {
          q: 'AᵀA x̂ = Aᵀb formülü nereden geliyor, mantığını anlamadım',
          answer: `
            <p>$Ax = b$ sisteminin çözümü yoksa $b$ vektörü $\\operatorname{Col}(A)$'nın dışındadır. Yapabileceğimiz en iyi şey $b$'ye en yakın nokta olan <strong>dik izdüşüm</strong> $A\\hat{x} = \\operatorname{izd}_{\\operatorname{Col}(A)}(b)$'yi bulmaktır.</p>
            <p>Hata vektörü $e = b - A\\hat{x}$, $\\operatorname{Col}(A)$'ya dik (yani $A$'nın her sütununa dik) olmalıdır:</p>
            <div class="formula-box">$$A^{T}(b - A\\hat{x}) = \\mathbf{0} \\implies A^{T} A \\hat{x} = A^{T} b$$</div>
          `,
          aiPrompt: 'En Küçük Kareler yöntemindeki A^T A x̂ = A^T b normal denklemlerinin dik izdüşüm ile olan geometrik bağlantısını sade şekilde anlat ve 3 denklemli çözümsüz bir sistemi çöz.'
        }
      ]
    },
    {
      topic: 'Veri Noktalarına Doğru / Parabol Uydurma',
      desc: '(xᵢ, yᵢ) tablosundan A ve b matrislerini kurma',
      issues: [
        {
          q: 'Verilen (x, y) noktalarından A ve b matrislerini nasıl kuracağım?',
          answer: `
            <p>İstenen model denklemine her veri noktasını sırayla yerine yaz:</p>
            <div class="formula-box">Doğru modeli $y = c_0 + c_1 x$ ise:<br>
$$A = \\begin{bmatrix} 1 & x_1 \\\\ 1 & x_2 \\\\ \\vdots & \\vdots \\\\ 1 & x_m \\end{bmatrix}, \\qquad \\hat{x} = \\begin{bmatrix} c_0 \\\\ c_1 \\end{bmatrix}, \\qquad b = \\begin{bmatrix} y_1 \\\\ y_2 \\\\ \\vdots \\\\ y_m \\end{bmatrix}$$</div>
            <p>Parabol modeli $y = c_0 + c_1 x + c_2 x^2$ istenirse $A$'ya sadece bir 3. sütun olarak $x_i^2$ değerlerini eklersin!</p>
          `,
          aiPrompt: '4 tane (x, y) veri noktası verip hem en iyi doğruyu (y = c0 + c1*x) hem de en iyi parabolü (y = c0 + c1*x + c2*x^2) uydurmak için A ve b matrislerinin nasıl kurulduğunu göster; doğru örneğini sonuna kadar çöz.'
        }
      ]
    }
  ],

  'mat203-6-1': [
    {
      topic: 'Karakteristik Polinom & Özvektör',
      desc: 'det(A - λI) = 0 ve (A - λI)x = 0 çözümü',
      issues: [
        {
          q: 'A - λI yerine λI - A yazsam sonuç değişir mi?',
          answer: `
            <p><strong>Özdeğerler ve özvektörler hiç değişmez!</strong> Sadece karakteristik polinom $(-1)^n$ ile çarpılır; kökleri birebir aynıdır. $3\\times 3$ matriste $\\lambda^3$'ün önündeki eksiyle uğraşmamak için $\\det(\\lambda I - A) = 0$ yazmak bazen daha rahattır.</p>
          `,
          aiPrompt: '2x2 ve 3x3 bir matrisin özdeğer ve özvektörlerini det(A - λI) = 0 ile adım adım bul ve iz(A) ile det(A) sağlamasını yap.'
        },
        {
          q: 'Özvektör bulurken sıfır vektörü neden kabul edilmiyor?',
          answer: `
            <p>$A\\mathbf{0} = \\lambda \\mathbf{0}$ eşitliği <strong>her $\\lambda$ sayısı için</strong> zaten $0 = 0$ diye sağlanır; yani sıfır vektörü matrisin özel doğrultuları hakkında hiçbir bilgi vermez. Bu yüzden özvektör tanım gereği <strong>$x \\neq \\mathbf{0}$</strong> olmak zorundadır.</p>
            <p><strong>İpucu:</strong> $(A - \\lambda I)x = \\mathbf{0}$ çözerken sadece $x = \\mathbf{0}$ çıkıyorsa, bulduğun $\\lambda$ değeri <strong>kesinlikle yanlıştır</strong> — karakteristik denklemi tekrar kontrol et!</p>
          `,
          aiPrompt: 'Özdeğer bulduktan sonra (A - λI)x = 0 sisteminin neden mutlaka serbest değişken (sonsuz çözüm) vermek zorunda olduğunu anlat ve bir 2x2 örnekle özuzay tabanını çıkar.'
        }
      ]
    }
  ],

  'mat203-6-2': [
    {
      topic: '3. Dereceden Kök Bulma & Katlılık',
      desc: 'Kübiği çarpanlara ayırma, CK vs GK',
      issues: [
        {
          q: '3×3 matriste 3. dereceden karakteristik polinomu nasıl çarpanlara ayırırım?',
          answer: `
            <p>İki altın taktik:</p>
            <div class="formula-box">1) <strong>Önce sıfırlı satır/sütundan kofaktör aç</strong> — çoğu sınav sorusunda $(2 - \\lambda)$ gibi bir çarpan zaten dışarıda kalır, dağıtma!<br>
2) Dağıtmak zorunda kaldıysan <strong>sabit terimin tam bölenlerini</strong> ($\\pm 1, \\pm 2, \\pm 3, \\dots$) yerine koyup bir kök $\\lambda_1$ yakala, sonra polinom bölmesiyle 2. dereceye indir.</div>
          `,
          aiPrompt: '3x3 bir matriste karakteristik polinomun sıfırlı satırdan kofaktörle dağıtmadan nasıl çarpanlara ayrıldığını ve tam bölenlerle kök bulma taktiğini örnekle göster.'
        },
        {
          q: 'Cebirsel Katlılık (CK) ile Geometrik Katlılık (GK) farkını karıştırıyorum',
          answer: `
            <p>Çok basit bir ayrım:</p>
            <div class="formula-box">• <strong>Cebirsel Katlılık (CK):</strong> Kökün karakteristik polinomdaki <strong>üssüdür</strong>. Örn. $(\\lambda - 2)^2(\\lambda + 1) = 0$ için $\\lambda = 2$'nin CK'si $2$'dir.<br>
• <strong>Geometrik Katlılık (GK):</strong> $(A - \\lambda I)x = \\mathbf{0}$ sisteminden çıkan <strong>serbest değişken (bağımsız özvektör) sayısıdır</strong>.</div>
            <p>Her zaman $1 \\le \\text{GK} \\le \\text{CK}$ geçerlidir. Köşegenleştirme için her özdeğerde <strong>$\\text{GK} = \\text{CK}$</strong> şarttır.</p>
          `,
          aiPrompt: 'İkisi de çift katlı özdeğere (CK=2) sahip iki 3x3 matris örneği ver: birinde GK=2 (köşegenleştirilebilir), diğerinde GK=1 (köşegenleştirilemez) çıksın ve farkı net göster.'
        }
      ]
    }
  ],

  'mat203-6-3': [
    {
      topic: 'Köşegenleştirme (P⁻¹AP = D) Kurulumu',
      desc: 'Sıralama, λ=0 tuzağı ve Aᵏ hesabı',
      issues: [
        {
          q: 'P ve D matrislerini kurarken nelere dikkat etmeliyim?',
          answer: `
            <p>İki kuralı asla bozma:</p>
            <div class="formula-box">1) Toplamda $n$ tane <strong>lineer bağımsız özvektör</strong> bulabildiysen $P$ tersinirdir ve matris köşegenleştirilebilir.<br>
2) $P$'nin $j$. sütununa koyduğun özvektör hangi özdeğere aitse, $D$'nin $(j,j)$ köşegenine <strong>aynı özdeğeri</strong> yaz!</div>
            <p><strong>Sağlama:</strong> Sınavda $P^{-1}$ bulmadan bile $A P = P D$ eşitliğini kontrol edebilirsin — çok daha hızlıdır!</p>
          `,
          aiPrompt: '3x3 bir matrisi adım adım köşegenleştir (P ve D matrislerini kur), P^(-1) hesaplamadan AP = PD ile sağlama yap ve ardından A^5 matrisini P D^5 P^(-1) ile nasıl kolayca bulacağımızı göster.'
        },
        {
          q: 'λ = 0 özdeğeri çıkarsa matris köşegenleştirilemez mi?',
          answer: `
            <p><strong>Yanlış — köşegenleştirilebilir!</strong> Bu çok sevilen bir sınav tuzağıdır:</p>
            <div class="formula-box">• $\\lambda = 0$ olması <strong>$A$'nın tersinin olmadığını</strong> ($\\det A = 0$) gösterir.<br>
• Köşegenleştirme için gereken şey $A$'nın değil, özvektörlerden kurulan <strong>$P$'nin tersinin olmasıdır</strong>!</div>
            <p>$D$ matrisinin köşegeninde $0$ bulunması hiçbir sorun çıkarmaz.</p>
          `,
          aiPrompt: 'λ = 0 özdeğerine sahip (yani tersi olmayan) 2x2 bir matrisin yine de nasıl köşegenleştirilebildiğini (P tersinir, D köşegeninde 0 var) somut bir örnekle göster.'
        }
      ]
    }
  ]
};
