/**
 * MAT203 — Lineer Cebir - Final
 * Açık erişimli YouTube ders videoları resmi embed oynatıcısı ile listelenmiştir.
 */
window.COURSE_MAT203 = {
  id: 'mat203',
  code: 'MAT203',
  shortTitle: 'Lineer Cebir - Final',
  title: 'MAT203 — Lineer Cebir - Final',
  term: 'Final Hazırlık',
  description: 'Lineer Cebir final müfredatını sıralı konu videoları, soru çözümleri ve temel formüllerle takip etmeni sağlar.',
  classroomUrl: 'https://classroom.google.com/',
  modules: [
    {
      id: 'step-pre',
      stepLabel: 'Başlangıç',
      title: 'Derse Hazırlık',
      priority: 'base',
      priorityLabel: 'Genel Bakış',
      lessons: [
        {
          id: 'mat203-pre-1',
          title: 'Bu Kursta Ne Var?',
          subtitle: 'İzleme hızını seçerek toplam süreni ve günlük çalışma temponu hemen görebilirsin.',
          priority: 'base',
          priorityLabel: 'Hızlı Özet',
          isOverviewWidget: true,
          estimatedPracticeHours: 14,
          targetDays: 7,
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Çalışma düzeni:</strong> Her adımda ana videoyu izle, soru çözümlerinden 1–2 örnek seç ve ilgili Uygulama PDF\'inden birkaç soru çözerek ilerle.',
            '<strong>En yüksek puan getirisi:</strong> En Küçük Kareler, Özdeğer–Köşegenleştirme ve Polinomlarda İç Çarpım–Gram-Schmidt konuları sınavın ana omurgasını oluşturur.',
            '<strong>Kapsam dışı bırakılanlar:</strong> Cramer kuralı, matrislerin iç çarpımı ve işlenmeyen SVD/PCA konuları rotadan çıkarılmıştır.'
          ],
          resources: [
            { name: 'Teorik Ders Notları (9 Kas – 20 Ara)', tag: 'Teorik' },
            { name: 'Uygulama 3, 4, 6 (Temel) + Uygulama 7–10 (Final)', tag: 'Uygulama' }
          ],
          summary: ''
        }
      ]
    },
    {
      id: 'step-0',
      stepLabel: 'Adım 0',
      title: 'Alet Çantası (Hızlı Temel)',
      priority: 'base',
      priorityLabel: 'Ön Hazırlık',
      lessons: [
        {
          id: 'mat203-0-1',
          title: 'Minör, Kofaktör ve Determinant (Sarrus + Kofaktör)',
          subtitle: 'Özdeğer ve ters alma sorularında sürekli kullanacağın determinant hesabını hızlıca pekiştireceksin.',
          priority: 'high',
          priorityLabel: 'Aktif Kullanım',
          mainVideo: {
            id: 'xGv8hngB6tY',
            title: 'Lineer Cebir : Kofaktör ile Determinant Hesaplama',
            duration: '29:30'
          },
          extraVideos: [
            { id: 'h4cCHKI-e8k', title: 'Ön Bilgi: Minör ve Kofaktör Hesaplama', duration: '9:42', type: 'lecture', placement: 'before' },
            { id: 'DlwYWA0P7lY', title: 'Devam Dersi: Determinant Özellikleri', duration: '27:37', type: 'lecture', placement: 'after' }
          ],
          hints: [
            'Sol menüdeki izleme sırasını takip ederek önce 9 dakikalık <strong>Ön Bilgi: Minör ve Kofaktör</strong> videosunu izle, ardından ana determinant dersine geç.',
            '<strong>Cramer kuralı sınavda yoktur;</strong> bu konuya vakit ayırmana gerek yok.',
            '<strong>Sarrus ($3\\times 3$)</strong> ve <strong>Kofaktör açılımı</strong>, özdeğer bulurken $\\det(A - \\lambda I) = 0$ denkleminde doğrudan kullanılır.',
            'En çok sıfır bulunan satır veya sütundan kofaktör açmak işlem hatasını ciddi ölçüde azaltır.'
          ],
          resources: [
            { name: 'Uygulama 5.pdf — Determinant & Özellikler', tag: 'Uygulama' },
            { name: 'Uygulama 6.pdf — Kofaktör Açılımı (Cramer hariç)', tag: 'Uygulama' }
          ],
          summary: `
            <p>Kofaktör işaretleri dama tahtası düzenindedir ve $C_{ij} = (-1)^{i+j} M_{ij}$ formülüyle hesaplanır.</p>
            <div class="formula-box">$$\\det(A) = a_{i1}C_{i1} + a_{i2}C_{i2} + \\dots + a_{in}C_{in}$$</div>
            <p>$3\\times 3$ matriste sıfır yoksa Sarrus hızlıdır; ancak içinde $\\lambda$ bulunan karakteristik polinomda sıfırlı satırdan kofaktör açmak çarpanı doğrudan görmeni sağlar.</p>
          `
        },
        {
          id: 'mat203-0-2',
          title: 'Ek Matris (Kofaktör) ve Gauss-Jordan ile Ters Alma',
          subtitle: 'Köşegenleştirme ve normal denklemlerde gereken matris tersini hatasız bulmayı öğreneceksin.',
          priority: 'high',
          priorityLabel: 'Aktif Kullanım',
          mainVideo: {
            id: 'R0NibwbtJJ0',
            title: 'Lineer Cebir : Ek Matris (Adjoint Matrix)',
            duration: '13:20'
          },
          extraVideos: [
            { id: 'KDyx1gmX9c8', title: 'Ön Bilgi: Tersin Var Olma Şartları (Tekil / Tekil Olmayan)', duration: '10:09', type: 'lecture', placement: 'before' },
            { id: 'EW5bi6tQtqk', title: 'Kısayol: 2×2 Matrislerin Tersini Hızlı Bulma', duration: '6:25', type: 'lecture', placement: 'before' },
            { id: 'EWqj9telgQ8', title: 'Devam Dersi: Ek Matris Yardımıyla Ters Matris Bulma', duration: '14:48', type: 'lecture', placement: 'after' },
            { id: 'LJ3WzHna3SM', title: 'Devam Dersi: Elementer Satır İşlemleri (Gauss-Jordan) ile Ters Bulma', duration: '22:39', type: 'lecture', placement: 'after' },
            { id: 'eoEA6KMc6Xw', title: 'Ek Matris ile Ters Matris Bulma Örnek Soru-1', duration: '6:38', type: 'practice' }
          ],
          hints: [
            'Sol menüdeki izleme sırasını takip et: önce <strong>Tersin Var Olma Şartları</strong> ve <strong>2×2 Kısayol</strong>, ardından <strong>Ek Matris</strong> ve <strong>Ek Matris ile Ters Alma</strong> videolarını izle.',
            'Kofaktör matrisi $C$\'yi bulduktan sonra <strong>transpozunu ($C^T$) almayı unutma;</strong> en sık yapılan hata budur.',
            '$2\\times 2$ matrisin tersini ezbere ve tereddütsüz yazabilmelisin.'
          ],
          resources: [
            { name: 'Uygulama 3.pdf — Gauss & Gauss-Jordan (RREF)', tag: 'Uygulama' },
            { name: 'Uygulama 4.pdf — Matrisin Tersi & Homojen Sistemler', tag: 'Uygulama' },
            { name: 'Uygulama 6.pdf — Ek Matris ile Ters Alma', tag: 'Uygulama' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div>$$A^{-1} = \\frac{1}{\\det(A)}\\,\\operatorname{adj}(A)$$</div>
              <div>$$\\operatorname{adj}(A) = C^{T}$$</div>
              <div>$$\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$$</div>
            </div>
            <p>Sınavda $A \\cdot A^{-1} = I$ çarpımının ilk satırını kontrol ederek sonucunu saniyeler içinde doğrulayabilirsin.</p>
          `
        }
      ]
    },
    {
      id: 'step-1',
      stepLabel: 'Adım 1',
      title: 'Alt Uzaylar & Reel Vektör Uzayları',
      priority: 'high',
      priorityLabel: 'Yüksek Olasılık',
      lessons: [
        {
          id: 'mat203-1-2',
          title: 'Alt Uzay (Subspace) Testi ve Örnekler',
          subtitle: 'R², R³, polinom ve matris uzaylarında bir alt kümenin alt uzay olup olmadığını test etmeyi öğreneceksin.',
          priority: 'high',
          priorityLabel: 'Kesin Tip',
          mainVideo: {
            id: 'Fs_XgJQSnJ4',
            title: 'Lineer Cebir : Alt Uzay (Subspace)',
            duration: '14:42'
          },
          extraVideos: [
            { id: 'ht4-4K-JjII', title: 'Alt Uzay Örnek Sorular (Kapsamlı)', duration: '15:59', type: 'practice' },
            { id: 'hHl2E4537uA', title: 'Alt Uzay Örnek Soru-1', duration: '7:51', type: 'practice' },
            { id: 'HY0jlrEnMXQ', title: 'Alt Uzay Örnek Soru-5', duration: '7:49', type: 'practice' }
          ],
          hints: [
            'Her zaman önce <strong>sıfır vektörünün kümede olup olmadığına</strong> bak; kümede yoksa tek satırda alt uzay değildir diyebilirsin.',
            'Kareli terimler ($x^2$), sıfırdan farklı sabitler ($x + y = 1$) veya eşitsizlikler ($x \\ge 0$) neredeyse her zaman alt uzaylığı bozar.'
          ],
          resources: [
            { name: '9 Kas — Lineer bilgisayar.pdf (Alt uzay örnekleri)', tag: 'Teorik' },
            { name: 'Uygulama 7.pdf — Polinom, Matris ve Rⁿ Alt Uzayları', tag: 'Uygulama' }
          ],
          summary: `
            <p>$W \\subseteq V$ alt kümesinin alt uzay olması için şu <strong>3 şartı</strong> sağlaması gerekir:</p>
            <div class="formula-box formula-stack">
              <div><strong>1)</strong> $\\mathbf{0} \\in W$ (sıfır vektörü kümededir)</div>
              <div><strong>2)</strong> $u, v \\in W \\implies u + v \\in W$ (toplamaya kapalıdır)</div>
              <div><strong>3)</strong> $u \\in W,\\; k \\in \\mathbb{R} \\implies k u \\in W$ (skaler çarpmaya kapalıdır)</div>
            </div>
          `
        },
        {
          id: 'mat203-1-1',
          title: 'Reel Vektör Uzayı ve 10 Aksiyom Testi',
          subtitle: 'Vektör uzayı olmayan bir yapı verildiğinde hangi aksiyomun bozulduğunu hızlıca tespit edeceksin.',
          priority: 'high',
          priorityLabel: 'Kesin Tip',
          mainVideo: {
            id: '-z3hEh5HwRg',
            title: 'Lineer Cebir : Vektör Uzayı (Vector Space)',
            duration: '28:56'
          },
          extraVideos: [
            { id: 'GukeUgYcfGQ', title: 'Vektör Uzayları Finallere Hazırlık Soru Çözümü 1 (Balkan Matematik)', duration: '16:35', type: 'practice' },
            { id: '8top7bhzPPs', title: 'Vektör Uzayları ve Alt Uzaylar Soru Çözümü 1 (EmirMath)', duration: '17:16', type: 'practice' },
            { id: 'VJChbHP6CM8', title: 'Vektör Uzayları ve Alt Uzaylar Soru Çözümü 2 (EmirMath)', duration: '18:45', type: 'practice' }
          ],
          hints: [
            '<strong>Ne sorulur, ne sorulmaz?</strong> 10 aksiyomun tamamını tek tek ispatlamak çok uzun sürdüğü için genelde <em>"vektör uzayıdır"</em> yerine, <strong>vektör uzayı olmayan</strong> bir yapı verilip <strong>hangi aksiyomun bozulduğu</strong> (tek somut sayısal karşı örnekle) sorulur.',
            'Soruda alışılmışın dışında bir toplama veya çarpma kuralı (bazı kaynaklarda standart $+$ ve $\\cdot$ ile karışmasın diye <strong>$\\oplus$</strong> ve <strong>$\\odot$</strong> sembolleriyle gösterilir; örneğin $k \\odot (x,y) = (kx, 0)$) verilirse önce <strong>kapalılık</strong>, <strong>$1 \\odot u = u$</strong>, <strong>dağılma</strong> ve <strong>sıfır vektörü</strong> aksiyomlarını kontrol et.'
          ],
          resources: [
            { name: '9 Kas — Lineer bilgisayar.pdf (s. 5–10) & copy.pdf', tag: 'Teorik' },
            { name: '18 Kas — Lineer bilgisayar 1.pdf (Temel teoremler)', tag: 'Teorik' },
            { name: 'Uygulama 7.pdf — Vektör Uzayları Soruları', tag: 'Uygulama' }
          ],
          summary: `
            <p>Bir $V$ kümesinin reel vektör uzayı olması için <strong>2 kapalılık şartını</strong> ve <strong>8 temel işlem aksiyomunu</strong> (toplam <strong>10 aksiyom</strong>) sağlaması gerekir.</p>
            <div class="formula-box formula-stack">
              <div><strong>+2 Kapalılık Şartı (Ön Koşul):</strong></div>
              <div><strong>K1) Toplamaya kapalılık:</strong> $u, v \\in V \\implies u + v \\in V$</div>
              <div><strong>K2) Skaler çarpmaya kapalılık:</strong> $u \\in V,\\; k \\in \\mathbb{R} \\implies k u \\in V$</div>
              <div style="margin-top:6px;"><strong>8 Temel İşlem Aksiyomu:</strong></div>
              <div><strong>1) Değişme:</strong> $u + v = v + u$</div>
              <div><strong>2) Birleşme:</strong> $(u + v) + w = u + (v + w)$</div>
              <div><strong>3) Sıfır elemanı:</strong> $u + \\mathbf{0} = u$</div>
              <div><strong>4) Toplamsal ters:</strong> $u + (-u) = \\mathbf{0}$</div>
              <div><strong>5) Skaler dağılma:</strong> $k(u + v) = ku + kv$</div>
              <div><strong>6) Vektör dağılma:</strong> $(k + m)u = ku + mu$</div>
              <div><strong>7) Skaler birleşme:</strong> $k(mu) = (km)u$</div>
              <div><strong>8) Birim skaler:</strong> $1 \\cdot u = u$</div>
            </div>
            <p><strong>Neden bazı kaynaklar 8, bazıları 10 aksiyom diyor?</strong> Bazı kaynaklar K1 ve K2 kapalılık şartlarını "işlemlerin tanımlı olması" ön koşulu kabul edip geriye kalan 8 kurala <em>8 aksiyom</em> der; ders anlatımında ise bu +2 kapalılık şartı da listeye eklenerek toplam <em>10 aksiyom</em> sayılır. İkisi tamamen aynı tanımı ifade eder.</p>
            <p>Vektör uzayı olmadığını göstermek için bu şartlardan herhangi birini bozan <strong>tek bir somut sayısal örnek</strong> vermek yeterlidir.</p>
          `
        }
      ]
    },
    {
      id: 'step-2',
      stepLabel: 'Adım 2',
      title: 'Lineer Birleşim, Germe, Bağımsızlık, Taban & Boyut',
      priority: 'critical',
      priorityLabel: 'Çok Yüksek',
      lessons: [
        {
          id: 'mat203-2-0',
          title: 'Lineer Birleşim (Span Öncesi Temel)',
          subtitle: 'Bir vektörün veya polinomun verilen vektörlerin lineer birleşimi olup olmadığını belirlemeyi öğreneceksin.',
          priority: 'high',
          priorityLabel: 'Ön Bilgi',
          mainVideo: {
            id: 'n_y-c671Yjk',
            title: 'Lineer Cebir : Lineer Birleşim (Linear Combination)',
            duration: '14:45'
          },
          extraVideos: [],
          hints: [
            'Lineer birleşim, hemen ardından gelen <strong>Uzayı Germe (Span)</strong>, <strong>Lineer Bağımsızlık</strong> ve <strong>Taban</strong> konularının doğrudan yapıtaşıdır — 1.5x hızda sadece 10 dakikada biter.',
            'Soru kalıbı nettir: $c_1 v_1 + c_2 v_2 + \\dots + c_k v_k = b$ denklem sistemini kur; çözüm varsa lineer birleşimidir, tutarsızsa ($0 = 5$ gibi) değildir.'
          ],
          resources: [
            { name: 'Uygulama 8.pdf — Lineer Birleşim & Germe Soruları', tag: 'Uygulama' }
          ],
          summary: `
            <p>Bir $b$ vektörünün $v_1, v_2, \\dots, v_k$ vektörlerinin <strong>lineer birleşimi</strong> olması için en az bir $(c_1, c_2, \\dots, c_k)$ reel katsayı grubunun aşağıdaki eşitliği sağlaması gerekir:</p>
            <div class="formula-box">$$c_1 v_1 + c_2 v_2 + \\dots + c_k v_k = b$$</div>
            <p>Bu eşitlik $[v_1 \\; v_2 \\; \\dots \\; v_k \\mid b]$ genişletilmiş matrisiyle çözülür; sistem <strong>tutarlıysa</strong> (tek veya sonsuz çözüm varsa) $b$ bir lineer birleşimdir.</p>
          `
        },
        {
          id: 'mat203-2-1',
          title: 'Uzayı Germe (Span)',
          subtitle: 'Verilen vektörlerin veya polinomların hedef uzayı gerip germediğini belirleyeceksin.',
          priority: 'high',
          priorityLabel: 'Temel Kavram',
          mainVideo: {
            id: '-IxyoTxze3E',
            title: 'Lineer Cebir : Uzayı Germe (Span)',
            duration: '18:34'
          },
          extraVideos: [
            { id: 'J4lua43M0ac', title: 'Uzayı Germe (Span) Örnek Soru-1', duration: '5:59', type: 'practice' },
            { id: '2-ZXocK5yeA', title: 'Uzayı Germe (Span) Örnek Soru-2', duration: '8:39', type: 'practice' },
            { id: 'GKgPODiexTg', title: 'Uzayı Germe (Span) Örnek Soru-3', duration: '7:32', type: 'practice' },
            { id: 'Ev_k3GuuYTk', title: 'Uzayı Germe (Span) Örnek Soru-6', duration: '11:46', type: 'practice' }
          ],
          hints: [
            'Germe ve lineer bağımsızlık, <strong>"Taban mıdır?"</strong> sorusunun iki temel bileşenidir.',
            'Polinom veya matris sorulduğunda katsayıları sütun vektörüne çevirerek klasik denklem sistemi çöz.'
          ],
          resources: [
            { name: '24 Kas — Lineer bilgisayar.pdf (M₂ₓ₃ içinde span)', tag: 'Teorik' },
            { name: 'Uygulama 8.pdf — Germe Soruları', tag: 'Uygulama' }
          ],
          summary: `
            <p>$S = \\{v_1, \\dots, v_k\\}$ kümesinin $V$ uzayını germesi için keyfi her $b \\in V$ vektöründe $c_1 v_1 + \\dots + c_k v_k = b$ sisteminin çözümü bulunmalıdır.</p>
            <div class="formula-box">Kare matriste ($n$ vektör, $\\mathbb{R}^n$): $\\det(A) \\neq 0 \\iff$ Hem gerer hem lineer bağımsızdır (tabandır).</div>
          `
        },
        {
          id: 'mat203-2-2',
          title: 'Lineer Bağımsızlık ve Wronskian',
          subtitle: 'Vektör, polinom ve fonksiyon kümelerinin lineer bağımsızlığını iki farklı yöntemle test edeceksin.',
          priority: 'high',
          priorityLabel: 'Çok Önemli',
          mainVideo: {
            id: 'Vil1SIL95CQ',
            title: 'Lineer Cebir : Lineer Bağımlılık ve Lineer Bağımsızlık',
            duration: '32:22'
          },
          extraVideos: [
            { id: 'Ou3XFGNG42M', title: 'Devam Dersi: Wronskian Nedir? (24 Kas Notundaki Konu)', duration: '17:16', type: 'lecture', placement: 'after' },
            { id: 'LVOEIluhJzE', title: 'Lineer Bağımsızlık Örnek Soru-1', duration: '13:06', type: 'practice' },
            { id: '4Jfbq3fZWd0', title: 'Lineer Bağımsızlık Örnek Soru-4', duration: '3:35', type: 'practice' },
            { id: 'Un44xnmxZww', title: 'Lineer Bağımsızlık Örnek Soru-5', duration: '6:16', type: 'practice' }
          ],
          hints: [
            '24 Kasım ders notunda <strong>Wronskian</strong> ile $P_3$ içinde lineer bağımsızlık işlenmiştir; determinantın sıfırdan farklı olması bağımsızlık için yeterlidir.',
            'Boyutu $n$ olan bir uzayda $n$\'den fazla vektör varsa işlem yapmadan <strong>lineer bağımlıdır</strong> diyebilirsin.'
          ],
          resources: [
            { name: '24 Kas — Lineer bilgisayar 2.pdf (Wronskian & P₃)', tag: 'Teorik' },
            { name: 'Uygulama 8.pdf — P₃, P₂, R⁴, M₂₂ Bağımsızlık', tag: 'Uygulama' }
          ],
          summary: `
            <div class="formula-box">$c_1 v_1 + c_2 v_2 + \\dots + c_k v_k = \\mathbf{0} \\implies$ yalnızca $c_1 = c_2 = \\dots = c_k = 0$ ise küme lineer bağımsızdır.</div>
            <p>Fonksiyonların kendisi ve ardışık türevleriyle kurulan Wronskian determinantı $W(x) \\not\\equiv 0$ ise fonksiyonlar lineer bağımsızdır.</p>
          `
        },
        {
          id: 'mat203-2-3',
          title: 'Taban (Baz) ve Boyut (Polinom, Matris, Rⁿ)',
          subtitle: 'Polinom, matris ve Rⁿ uzaylarında taban bulmayı, tabana tamamlamayı ve boyut hesaplamayı öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Kritik',
          mainVideo: {
            id: 'Dyf1kVI1pY4',
            title: 'Lineer Cebir : Baz (Basis / Taban)',
            duration: '27:39'
          },
          extraVideos: [
            { id: 'Dy-x_fBTCBc', title: 'Devam Dersi: Boyut (Dimension) — Kısa Özet', duration: '3:42', type: 'lecture', placement: 'after' },
            { id: 'ULmwu9zsdmo', title: 'Baz (Taban) Örnek Soru-1', duration: '6:46', type: 'practice' },
            { id: '0ZkCTlaJF_A', title: 'Baz (Taban) Örnek Soru-5', duration: '10:01', type: 'practice' }
          ],
          hints: [
            'Polinomlar ($P_n$), matrisler ($M_{m\\times n}$) ve $\\mathbb{R}^n$ dahil her tür uzayda taban ve boyut bulma sorulabilir.',
            'Standart boyutları ezbere bil: $\\dim(\\mathbb{R}^n) = n$, <strong>$\\dim(P_n) = n + 1$</strong> ($P_3$\'ün boyutu 4\'tür) ve $\\dim(M_{m\\times n}) = m \\cdot n$.'
          ],
          resources: [
            { name: '18 Kas — Lineer bilgisayar 2.pdf (s. 1: Standart Tabanlar)', tag: 'Teorik' },
            { name: '24 Kas — Lineer bilgisayar.pdf (M₂ₓ₃ Taban & Boyut)', tag: 'Teorik' },
            { name: 'Uygulama 9.pdf — R⁴, Simetrik M₃₃, P₃ Taban Tamamlama', tag: 'Uygulama' }
          ],
          summary: `
            <p>Bir kümenin taban olması için hem lineer bağımsız olması hem de uzayı germesi gerekir.</p>
            <div class="formula-box formula-stack">
              <div>$\\dim(\\mathbb{R}^n) = n$</div>
              <div>$\\dim(P_n) = n + 1$</div>
              <div>$\\dim(M_{m\\times n}) = m \\cdot n$</div>
              <div>$\\dim(\\text{Simetrik } M_{3\\times 3}) = 6$</div>
            </div>
            <p>Boyutu $n$ olan bir uzayda elinde tam $n$ vektör varsa, yalnızca lineer bağımsız olduğunu göstermek taban olması için yeterlidir.</p>
          `
        }
      ]
    },
    {
      id: 'step-3',
      stepLabel: 'Adım 3',
      title: '4 Temel Alt Uzay ve Diklik İlişkileri',
      priority: 'high',
      priorityLabel: 'Yüksek Olasılık',
      lessons: [
        {
          id: 'mat203-3-1',
          title: 'Satır Uzayı & Sütun Uzayı (Orijinal Vektörlerden Taban)',
          subtitle: 'RREF pivot sütunlarını kullanarak orijinal vektörlerden sütun uzayı tabanı seçmeyi öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Kesin Tip',
          mainVideo: {
            id: 'AJwXf8STtmI',
            title: 'Lineer Cebir : Bir Matrisin Satır Uzayının Bazı (Row Space)',
            duration: '12:36'
          },
          extraVideos: [
            { id: 'YfS5_dOEI0M', title: 'Devam Dersi: Bir Matrisin Sütun Uzayının Bazı (Column Space)', duration: '11:38', type: 'lecture', placement: 'after' },
            { id: 'ULVz61wZ-Lo', title: 'Devam Dersi: Bir Matrisin Rankını Bulma ve Yorumlama', duration: '7:38', type: 'lecture', placement: 'after' },
            { id: '49dAoVf28_8', title: 'Sütun Uzayının Boyutu & Determinant Örnek Soru', duration: '2:56', type: 'practice' }
          ],
          hints: [
            'Sol menüdeki sırayla önce <strong>Satır Uzayı</strong>, ardından <strong>Sütun Uzayı</strong> ve <strong>Rank</strong> videolarını izle.',
            'Orijinal vektörlerden taban bulma soruları doğrudan sütun uzayı ($\\operatorname{Col}(A)$) ile ilgilidir.',
            'Satır uzayı tabanı için RREF\'teki sıfır olmayan satırları alabilirsin; ancak <strong>sütun uzayı tabanı için RREF\'te pivot bulunan sütunların orijinal $A$ matrisindeki hallerini seçmelisin.</strong>'
          ],
          resources: [
            { name: '30 Kas — Lineer bilgisayar.pdf & 2.pdf', tag: 'Teorik' },
            { name: '14 Ara — Lineer bilgisayar 2.pdf', tag: 'Teorik' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div><strong>Satır Uzayı:</strong> $\\operatorname{Row}(A)$ tabanı = RREF'in sıfır olmayan satırları ($\\dim = r$)</div>
              <div><strong>Sütun Uzayı:</strong> $\\operatorname{Col}(A)$ tabanı = RREF'te pivot bulunan sütunların <strong>orijinal $A$</strong> matrisindeki halleri ($\\dim = r$)</div>
            </div>
          `
        },
        {
          id: 'mat203-3-2',
          title: 'Sıfır Uzayı, 4 Temel Alt Uzay ve Ax = b Tutarlılığı',
          subtitle: 'Ax = 0 ve Aᵀy = 0 çözüm uzaylarını, dört temel alt uzay dikliğini ve Ax = b tutarlılık şartını kavrayacaksın.',
          priority: 'high',
          priorityLabel: 'Sınav Odağı',
          mainVideo: {
            id: '3q2BW-CGoE0',
            title: 'Lineer Cebir : Boş Uzayın Bazı ve Boyutu (Nullspace and Nullity)',
            duration: '26:48'
          },
          extraVideos: [
            { id: 'NZIoSgAPLKE', title: 'Devam: Ax = b Tutarlı / Tutarsız Sistem Çözüm Durumları', duration: '24:01', type: 'lecture', placement: 'after' }
          ],
          hints: [
            'Bir $A$ matrisinin 4 temel alt uzayı $\\operatorname{Row}(A)$, $\\operatorname{Col}(A)$, $\\operatorname{Null}(A)$ ve <strong>$\\operatorname{Left\\,Null}(A) = \\operatorname{Null}(A^T)$</strong> olarak adlandırılır.',
            'Sol sıfır uzayı yalnızca $A^T$ matrisinin sıfır uzayıdır ($A^T y = \\mathbf{0}$) ve aynı RREF yöntemiyle çözülür.',
            'Diklik ve direkt toplam ilişkilerini ezbere bil: <strong>$\\operatorname{Row}(A) \\perp \\operatorname{Null}(A)$</strong> ve <strong>$\\operatorname{Col}(A) \\perp \\operatorname{Null}(A^T)$</strong>.',
            '<strong>$Ax = b$ Tutarlılık Şartı:</strong> $Ax = b$ sisteminin çözümü vardır $\\iff b \\in \\operatorname{Col}(A) \\iff b \\perp \\operatorname{Null}(A^T)$ (yani $A^T y = \\mathbf{0}$ olan her $y$ için $y^T b = 0$).'
          ],
          resources: [
            { name: '30 Kas — Lineer bilgisayar.pdf (Row ⊥ Null)', tag: 'Teorik' },
            { name: '30 Kas — Lineer bilgisayar 2.pdf (Sol Sıfır Uzayı & Col ⊥ LeftNull)', tag: 'Teorik' },
            { name: 'Uygulama 9.pdf — Homojen Sistem Çözüm Uzayı', tag: 'Uygulama' }
          ],
          summary: `
            <p>$m \\times n$ boyutlu ve rankı $r$ olan bir $A$ matrisi için dört temel alt uzay iki dik çift oluşturur:</p>
            <div class="formula-box formula-stack">
              <div><strong>$\\mathbb{R}^n$ içinde:</strong> $\\operatorname{Row}(A)\\;(\\dim = r) \\;\\perp\\; \\operatorname{Null}(A)\\;(\\dim = n - r)$</div>
              <div><strong>$\\mathbb{R}^m$ içinde:</strong> $\\operatorname{Col}(A)\\;(\\dim = r) \\;\\perp\\; \\operatorname{Null}(A^T)\\;(\\dim = m - r)$</div>
              <div><strong>$Ax = b$ Tutarlılık Teoremi:</strong> $Ax = b$ tutarlıdır $\\iff \\operatorname{rank}(A) = \\operatorname{rank}([A \\mid b]) \\iff b \\in \\operatorname{Col}(A) \\iff b \\perp \\operatorname{Null}(A^T)$</div>
            </div>
            <div class="diagram-box">
              <svg viewBox="0 0 540 190" width="520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4 Temel Alt Uzay Diyagramı">
                <rect x="20" y="20" width="175" height="66" rx="6" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.5"/>
                <text x="107" y="47" text-anchor="middle" fill="var(--text-main)" font-size="13" font-weight="700">Row(A) ⊆ Rⁿ</text>
                <text x="107" y="68" text-anchor="middle" fill="var(--text-secondary)" font-size="11">dim = r</text>

                <rect x="20" y="104" width="175" height="66" rx="6" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="107" y="131" text-anchor="middle" fill="var(--text-main)" font-size="13" font-weight="700">Null(A) ⊆ Rⁿ</text>
                <text x="107" y="152" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Ax = 0 · dim = n - r</text>

                <text x="107" y="99" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">⊥</text>

                <line x1="205" y1="53" x2="328" y2="53" stroke="var(--primary)" stroke-width="2"/>
                <polygon points="335,53 324,47 324,59" fill="var(--primary)"/>
                <text x="270" y="44" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">A · x</text>

                <line x1="205" y1="137" x2="328" y2="137" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
                <text x="270" y="128" text-anchor="middle" fill="var(--text-muted)" font-size="11">A · x = 0</text>

                <rect x="345" y="20" width="175" height="66" rx="6" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.5"/>
                <text x="432" y="47" text-anchor="middle" fill="var(--text-main)" font-size="13" font-weight="700">Col(A) ⊆ Rᵐ</text>
                <text x="432" y="68" text-anchor="middle" fill="var(--text-secondary)" font-size="11">dim = r</text>

                <rect x="345" y="104" width="175" height="66" rx="6" fill="var(--bg-page)" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="432" y="131" text-anchor="middle" fill="var(--text-main)" font-size="13" font-weight="700">Null(Aᵀ) ⊆ Rᵐ</text>
                <text x="432" y="152" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Aᵀy = 0 · dim = m - r</text>

                <text x="432" y="99" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">⊥</text>
              </svg>
              <div class="diagram-caption">4 Temel Alt Uzay: Rⁿ ve Rᵐ içindeki iki dik tümleyen çifti ve boyut ilişkileri.</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'step-4',
      stepLabel: 'Adım 4',
      title: 'İç Çarpım, İzdüşüm, Gram-Schmidt, W⊥ & QR',
      priority: 'critical',
      priorityLabel: 'Vurucu Bölüm',
      lessons: [
        {
          id: 'mat203-4-1',
          title: 'İç Çarpım Uzayları, Uzunluk, Açı ve Polinomlarda Diklik',
          subtitle: 'İç çarpım aksiyomlarını, norm ve diklik kavramlarını özellikle polinom uzayındaki integral iç çarpımıyla uygulayacaksın.',
          priority: 'critical',
          priorityLabel: 'Buradan Vurabilir',
          mainVideo: {
            id: '99G79Qqvjt8',
            title: 'Lineer Cebir : İç Çarpım Uzayları (Inner Product Spaces)',
            duration: '25:34'
          },
          extraVideos: [
            { id: 'gqIYDLcnKkw', title: 'Devam: Standart İç Çarpım (Dot Product)', duration: '6:01', type: 'lecture', placement: 'after' },
            { id: 'vyIQa7N7KtU', title: 'Devam: İç Çarpım Uzaylarında Uzunluk ve Birim Vektör', duration: '12:42', type: 'lecture', placement: 'after' },
            { id: 'Z7aCN5dl1Ag', title: 'Devam: İç Çarpım Uzaylarında Diklik (Orthogonality)', duration: '5:38', type: 'lecture', placement: 'after' },
            { id: 'Q-Yt4z1siGc', title: 'Devam: İki Girdi Arasındaki Açı', duration: '7:36', type: 'lecture', placement: 'after' },
            { id: 'jvsZN6dLhKo', title: 'İç Çarpım Uzayları Örnek Soru-1', duration: '10:29', type: 'practice' },
            { id: '_O6ocC54VY0', title: 'İç Çarpıma Ait Ek Özellikler', duration: '4:22', type: 'practice' }
          ],
          hints: [
            '<strong>Çok kritik:</strong> Polinomlarda iç çarpım ve diklik soruları finalin en ayırt edici bölümünü oluşturur.',
            'Matrislerin iç çarpımı bu kapsamda yer almadığı için polinom ve $\\mathbb{R}^n$ iç çarpımlarına odaklan.',
            '$\\langle p(t), q(t)\\rangle = \\int_0^1 p(t)\\,q(t)\\,dt$ integral iç çarpımını hızlı hesaplayabilmelisin.'
          ],
          resources: [
            { name: '30 Kas — Lineer bilgisayar.pdf (İç çarpım & Diklik)', tag: 'Teorik' },
            { name: '14 Ara — Lineer bilgisayar.pdf (s. 10: P₃ İntegral İç Çarpımı)', tag: 'Teorik' },
            { name: 'Uygulama 10.pdf — C[0,1] İntegral İç Çarpımı (M_nn hariç)', tag: 'Uygulama' }
          ],
          summary: `
            <p>Bir $\\langle u, v\\rangle$ işleminin iç çarpım olması için şu <strong>4 aksiyomu</strong> sağlaması gerekir:</p>
            <div class="formula-box formula-stack">
              <div><strong>1) Simetri:</strong> $\\langle u, v\\rangle = \\langle v, u\\rangle$</div>
              <div><strong>2) Toplamsallık:</strong> $\\langle u + v, w\\rangle = \\langle u, w\\rangle + \\langle v, w\\rangle$</div>
              <div><strong>3) Homojenlik:</strong> $\\langle ku, v\\rangle = k\\langle u, v\\rangle$</div>
              <div><strong>4) Pozitif tanımlılık:</strong> $\\langle u, u\\rangle \\ge 0$ ve $\\langle u, u\\rangle = 0 \\iff u = \\mathbf{0}$</div>
            </div>
            <div class="formula-box formula-stack">
              <div><strong>Norm (Uzunluk):</strong> $\\|u\\| = \\sqrt{\\langle u, u\\rangle}$</div>
              <div><strong>Uzaklık:</strong> $d(u, v) = \\|u - v\\|$</div>
              <div><strong>Diklik:</strong> $u \\perp v \\iff \\langle u, v\\rangle = 0$</div>
              <div><strong>Açı:</strong> $\\cos\\theta = \\dfrac{\\langle u, v\\rangle}{\\|u\\|\\,\\|v\\|}$</div>
              <div><strong>Polinom İntegral İç Çarpımı:</strong> $\\langle p(t), q(t)\\rangle = \\displaystyle\\int_{0}^{1} p(t)\\,q(t)\\,dt$</div>
            </div>
          `
        },
        {
          id: 'mat203-4-3',
          title: 'Dik İzdüşüm (Vektöre ve Altuzaya İzdüşüm)',
          subtitle: 'Gram-Schmidt öncesi izdüşüm mantığını kavrayacak ve b = w + u dik ayrışımını yazacaksın.',
          priority: 'high',
          priorityLabel: 'Yüksek Olasılık',
          mainVideo: {
            id: 'NP0EKtfs8qI',
            title: 'Lineer Cebir : Altuzay Üzerine Dik İzdüşüm Vektörü Bulma',
            duration: '10:22'
          },
          extraVideos: [
            { id: 'TR_h4Rs4T-4', title: 'Ön Bilgi: Bir Vektörün Diğer Vektöre Dik İzdüşümü', duration: '7:27', type: 'lecture', placement: 'before' },
            { id: 'rBgEACmyi84', title: 'Dik İzdüşüm Yardımıyla Katsayı Bulma Örnek', duration: '12:56', type: 'practice' }
          ],
          hints: [
            'Vektörün vektöre izdüşümünü hatırlamıyorsan önce 7 dakikalık <strong>Ön Bilgi</strong> videosunu aç; bir sonraki Gram-Schmidt adımı doğrudan bu formülü kullanır.',
            'Alt uzaya izdüşüm formülünü uygulamadan önce elindeki tabanın <strong>dik</strong> olduğundan emin ol; dik değilse bir sonraki dersteki Gram-Schmidt yöntemini uygula.',
            '$b = w + u$ ayrışımında $w = \\operatorname{izd}_W(b) \\in W$ ve $u = b - w \\in W^\\perp$ olarak elde edilir.'
          ],
          resources: [
            { name: '30 Kas — Lineer bilgisayar 2.pdf (s. 4–5: İzdüşüm)', tag: 'Teorik' },
            { name: '14 Ara — Lineer bilgisayar.pdf (s. 3: izd_W(b) ve b = w + u)', tag: 'Teorik' }
          ],
          summary: `
            <p>$W$ alt uzayının <strong>dik tabanı</strong> $\\{v_1, \\dots, v_k\\}$ ise dik izdüşüm şu şekilde hesaplanır:</p>
            <div class="formula-box">$$\\operatorname{izd}_W(b) = \\frac{\\langle b, v_1\\rangle}{\\langle v_1, v_1\\rangle} v_1 + \\dots + \\frac{\\langle b, v_k\\rangle}{\\langle v_k, v_k\\rangle} v_k$$</div>
            <p>Taban <strong>ortonormal</strong> $\\{q_1, \\dots, q_k\\}$ ise paydalar $1$ olur ve formül $\\operatorname{izd}_W(b) = \\langle b, q_1\\rangle q_1 + \\dots + \\langle b, q_k\\rangle q_k$ haline gelir.</p>
            <div class="diagram-box">
              <svg viewBox="0 0 420 185" width="400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dik İzdüşüm Diyagramı">
                <polygon points="45,145 140,95 375,95 280,145" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.3"/>
                <text x="340" y="114" fill="var(--primary)" font-size="13" font-weight="700">W</text>
                <!-- Origin -->
                <circle cx="135" cy="128" r="3.5" fill="var(--text-main)"/>
                <!-- Vector w (projection) -->
                <line x1="135" y1="128" x2="262" y2="128" stroke="var(--primary)" stroke-width="2.5"/>
                <polygon points="270,128 259,123 259,133" fill="var(--primary)"/>
                <text x="200" y="146" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">w = izd_W(b)</text>
                <!-- Vector b -->
                <line x1="135" y1="128" x2="263" y2="38" stroke="var(--text-main)" stroke-width="2.4"/>
                <polygon points="270,33 258,36 264,44" fill="var(--text-main)"/>
                <text x="190" y="72" fill="var(--text-main)" font-size="13" font-weight="700">b</text>
                <!-- Perpendicular u = b - w -->
                <line x1="270" y1="128" x2="270" y2="41" stroke="var(--success)" stroke-width="2.2" stroke-dasharray="5 3"/>
                <polygon points="270,33 265,44 275,44" fill="var(--success)"/>
                <text x="282" y="84" fill="var(--success)" font-size="12" font-weight="700">u = b - w ∈ W⊥</text>
                <!-- Right angle square -->
                <polyline points="258,128 258,116 270,116" fill="none" stroke="var(--success)" stroke-width="1.5"/>
              </svg>
              <div class="diagram-caption">Dik Ayrışım: b vektörü, W içindeki izdüşümü (w) ve W'ye dik hata bileşeni (u) olarak ayrılır.</div>
            </div>
          `
        },
        {
          id: 'mat203-4-2',
          title: 'Gram-Schmidt Yöntemi ve Dik Tümleyen (W⊥)',
          subtitle: 'Rⁿ ve polinom uzaylarında ortogonal/ortonormal taban kurmayı ve W⊥ tabanı bulmayı öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Kritik',
          mainVideo: {
            id: 'tZpr56ZlsPo',
            title: 'Lineer Cebir : Gram-Schmidt Metodu',
            duration: '35:00'
          },
          extraVideos: [
            { id: '8tq50VqeViw', title: 'Ön Bilgi: Ortogonal Küme Nedir?', duration: '3:22', type: 'lecture', placement: 'before' },
            { id: 'ZifHTgyw_us', title: 'Ön Bilgi: Ortogonal Baz (Taban) Nedir?', duration: '4:54', type: 'lecture', placement: 'before' },
            { id: 'fCG7lo3wVsc', title: 'Ön Bilgi: Ortonormal Küme Nedir?', duration: '5:55', type: 'lecture', placement: 'before' },
            { id: 'MpQ0GXEZh4A', title: 'Ön Bilgi: Ortonormal Baz (Taban) Nedir?', duration: '3:56', type: 'lecture', placement: 'before' },
            { id: '4rWTpLg-Ssk', title: 'Devam: Ortogonal Tümleyen (W⊥) Konu & Örnek', duration: '15:19', type: 'lecture', placement: 'after' },
            { id: 'a2NhOg5j6as', title: 'Gram-Schmidt Metodu Örnek Soru-1', duration: '14:55', type: 'practice' }
          ],
          hints: [
            '14 Aralık ders notlarındaki <strong>$P_3$ polinom uzayında $W^\\perp$ tabanı bulma</strong> örneklerini mutlaka elinle çöz.',
            'Ortonormal taban istendiğinde son adımda her dik vektörü kendi normuna ($q_i = v_i / \\|v_i\\|$) bölmeyi unutma.'
          ],
          resources: [
            { name: '14 Ara — Lineer bilgisayar.pdf (s. 6–7 & 10: Gram-Schmidt & W⊥)', tag: 'Teorik' },
            { name: '14 Ara — Lineer bilgisayar 2.pdf (s. 1–3: P₃ içinde W⊥)', tag: 'Teorik' },
            { name: 'Uygulama 10.pdf — Gram-Schmidt Soruları', tag: 'Uygulama' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div>$$v_1 = u_1$$</div>
              <div>$$v_2 = u_2 - \\frac{\\langle u_2, v_1\\rangle}{\\langle v_1, v_1\\rangle} v_1$$</div>
              <div>$$v_3 = u_3 - \\frac{\\langle u_3, v_1\\rangle}{\\langle v_1, v_1\\rangle} v_1 - \\frac{\\langle u_3, v_2\\rangle}{\\langle v_2, v_2\\rangle} v_2$$</div>
              <div><strong>Ortonormalleştirme:</strong> $q_i = \\dfrac{v_i}{\\|v_i\\|}$</div>
            </div>
          `
        },
        {
          id: 'mat203-4-4',
          title: 'A = QR Ayrışımı',
          subtitle: 'Gram-Schmidt çıktısından Q ve üst üçgensel R matrisini hızlıca kurmayı öğreneceksin.',
          priority: 'high',
          priorityLabel: '%70 İhtimal',
          mainVideo: {
            id: 'OsH8jWm4tyk',
            title: 'Lineer Cebir : QR Ayrışımı (QR Factorization)',
            duration: '24:43'
          },
          extraVideos: [
            { id: 'qgmAODrVqXw', title: 'Ön Bilgi: Ortogonal Matrisler ve Özellikleri (Q⁻¹ = Qᵀ)', duration: '21:43', type: 'lecture', placement: 'before' },
            { id: 'k-bhAxIAOc8', title: 'Kısayol: QR Ayrışımında R Bulmada Qᵀ Kullanma', duration: '26:33', type: 'lecture', placement: 'after' },
            { id: 'pwnjWSY0b1c', title: 'QR Ayrışımı Örnek Soru-1', duration: '7:51', type: 'practice' },
            { id: 'BaE5LPtiaqs', title: 'QR Ayrışımı Örnek Soru-2', duration: '7:42', type: 'practice' }
          ],
          hints: [
            '$A = QR$ ayrışımı tek soruda hem Gram-Schmidt hem dik taban hem matris ayrışımı ölçtüğü için orta düzeyde sorulabilir.',
            '$Q$ matrisini Gram-Schmidt ile bulduktan sonra $R = Q^T A$ çarpımıyla $R$\'yi saniyeler içinde hesaplayabilirsin.'
          ],
          resources: [
            { name: '14 Ara — Lineer bilgisayar.pdf (s. 8: QR Tanımı & 4×3 Örnek)', tag: 'Teorik' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div>$$A = Q R$$</div>
              <div><strong>$Q$ matrisi:</strong> Sütunları Gram-Schmidt ile elde edilen ortonormal vektörlerdir.</div>
              <div><strong>$R$ matrisi:</strong> $R = Q^{T} A$ (üst üçgensel matristir).</div>
            </div>
            <p>$Q$ kare ortogonal bir matris ise $Q^{-1} = Q^{T}$ eşitliği geçerlidir.</p>
          `
        }
      ]
    },
    {
      id: 'step-5',
      stepLabel: 'Adım 5',
      title: 'En Küçük Kareler Yöntemi (Least Squares)',
      priority: 'guaranteed',
      priorityLabel: 'Garanti Puan',
      lessons: [
        {
          id: 'mat203-5-1',
          title: 'Normal Denklemleri (AᵀA x̂ = Aᵀb) ve Doğru/Model Uydurma',
          subtitle: 'Çözümü olmayan Ax = b sistemine en küçük kareler yöntemiyle en iyi yaklaşımı bulacaksın.',
          priority: 'guaranteed',
          priorityLabel: 'Garanti Puan',
          mainVideo: {
            id: 'CXk30OZwK-Y',
            title: 'Lineer Cebir : En Küçük Kareler Metodu (Least Squares Method)',
            duration: '35:37'
          },
          extraVideos: [
            { id: 'XBG2ZQCpm9k', title: 'Devam Dersi: En Küçük Kareler ile Eğri/Doğru Uydurma', duration: '20:23', type: 'lecture', placement: 'after' },
            { id: 'XdNG8yo-rOA', title: 'En Küçük Kareler Metodu Örnek Soru-1', duration: '14:16', type: 'practice' },
            { id: 'h4UDhBKX6Ls', title: 'En Küçük Kareler Metodu Örnek Soru-2', duration: '5:16', type: 'practice' },
            { id: 'YdJQRr_lUv8', title: 'En Küçük Kareler Metodu Örnek Soru-3', duration: '7:11', type: 'practice' }
          ],
          hints: [
            'Sınavda yüksek olasılıkla sorulan, mekaniği net ve puan getiren bir konudur; kesinlikle kaçırma.',
            '16 Aralık ders notundaki veri setine doğru uydurma ($y = c_0 + c_1 t$) örneğini mutlaka incele.',
            'Adımlar sabittir: $A$ ve $b$\'yi yaz, $A^T A$ ile $A^T b$\'yi hesapla ve oluşan küçük sistemi çöz.'
          ],
          resources: [
            { name: '16 Ara — Teorik Ders Notu (Normal Denklemler & Veri Uydurma)', tag: 'Teorik' },
            { name: '16 Ara — Ders Video Kaydı (Classroom Akış üzerinden eriş)', tag: 'Ders Kaydı' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div>$$A^{T} A \\hat{x} = A^{T} b$$</div>
              <div>$$\\hat{x} = (A^{T} A)^{-1} A^{T} b$$</div>
            </div>
            <p>Doğru uydurmada ($y = c_0 + c_1 x$), $A$ matrisinin 1. sütunu hep $1$, 2. sütunu $x_i$ değerleri, $b$ vektörü ise $y_i$ değerleridir.</p>
            <div class="diagram-box">
              <svg viewBox="0 0 400 175" width="380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="En Küçük Kareler Doğru Uydurma Diyagramı">
                <!-- Axes -->
                <line x1="45" y1="145" x2="365" y2="145" stroke="var(--border-strong)" stroke-width="1.5"/>
                <line x1="45" y1="145" x2="45" y2="20" stroke="var(--border-strong)" stroke-width="1.5"/>
                <text x="360" y="160" fill="var(--text-muted)" font-size="11">x</text>
                <text x="32" y="28" fill="var(--text-muted)" font-size="11">y</text>
                <!-- Best-fit line -->
                <line x1="65" y1="130" x2="345" y2="38" stroke="var(--primary)" stroke-width="2.4"/>
                <text x="275" y="34" fill="var(--primary)" font-size="12" font-weight="700">ŷ = c₀ + c₁x</text>
                <!-- Vertical residuals (e_i) -->
                <line x1="100" y1="95" x2="100" y2="118" stroke="var(--danger)" stroke-width="1.8" stroke-dasharray="3 2"/>
                <line x1="170" y1="115" x2="170" y2="95" stroke="var(--danger)" stroke-width="1.8" stroke-dasharray="3 2"/>
                <line x1="240" y1="54" x2="240" y2="72" stroke="var(--danger)" stroke-width="1.8" stroke-dasharray="3 2"/>
                <line x1="310" y1="74" x2="310" y2="50" stroke="var(--danger)" stroke-width="1.8" stroke-dasharray="3 2"/>
                <!-- Data points -->
                <circle cx="100" cy="95" r="4.5" fill="var(--text-main)"/>
                <circle cx="170" cy="115" r="4.5" fill="var(--text-main)"/>
                <circle cx="240" cy="54" r="4.5" fill="var(--text-main)"/>
                <circle cx="310" cy="74" r="4.5" fill="var(--text-main)"/>
                <text x="178" y="114" fill="var(--danger)" font-size="11" font-weight="600">eᵢ</text>
              </svg>
              <div class="diagram-caption">Amaç, veri noktalarının doğruya olan düşey hata kareleri toplamını (∑ eᵢ²) en küçüklemektir.</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'step-6',
      stepLabel: 'Adım 6',
      title: 'Özdeğerler, Özvektörler & Köşegenleştirme',
      priority: 'critical',
      priorityLabel: 'Son Hafta / Kesin',
      lessons: [
        {
          id: 'mat203-6-1',
          title: 'Özdeğer ve Özvektör Temelleri (2×2 ve Karakteristik Polinom)',
          subtitle: 'det(A - λI) = 0 denklemini çözerek özdeğer ve özvektörleri bulmayı öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Kesin Soru',
          mainVideo: {
            id: 'M7_Uj42CDq4',
            title: 'Lineer Cebir : Özdeğerler ve Özvektörler',
            duration: '25:33'
          },
          extraVideos: [
            { id: '0b8QoN_26jk', title: 'Devam Dersi: 2×2 Matrislerde 3 Farklı Özdeğer Durumu', duration: '19:58', type: 'lecture', placement: 'after' },
            { id: 'v9GpJSlQqHY', title: 'Devam Dersi: Özdeğer Özellikleri (det, tr, I + A, cA⁻¹)', duration: '5:56', type: 'lecture', placement: 'after' },
            { id: 'JVJToGdbBoI', title: 'Özdeğer ve Özvektör Örnek Soru-1', duration: '9:26', type: 'practice' },
            { id: 'd59Y4684dr4', title: 'Özdeğer ve Özvektör Örnek Soru-3', duration: '4:09', type: 'practice' }
          ],
          hints: [
            'Bir $A$ matrisinin tersinin alınabilmesi için <strong>$\\lambda = 0$</strong> sayısının özdeğer olmaması gerekir.',
            'Hızlı sağlama yap: Özdeğerlerin toplamı <strong>$\\operatorname{tr}(A)$</strong> (köşegen toplamı), çarpımı ise <strong>$\\det(A)$</strong> değerine eşittir.'
          ],
          resources: [
            { name: '16 Ara — Lineer bilgisayar 2.pdf (Özdeğer, Özuzay, Katlılık)', tag: 'Teorik' },
            { name: '20 Ara — Lineer bilgisayar 1.pdf (3×3, 4×4 Blok Matris)', tag: 'Teorik' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div><strong>1) Karakteristik denklem:</strong> $\\det(A - \\lambda I) = 0$ denkleminden $\\lambda$ değerlerini bul.</div>
              <div><strong>2) Özvektör sistemi:</strong> Her $\\lambda$ için $(A - \\lambda I)x = \\mathbf{0}$ sistemini çözerek özvektörleri bul.</div>
              <div><strong>3) Özdeğer Özellikleri:</strong> $A$ için özdeğer $\\lambda$ ise; $A^T \\to \\lambda$, &nbsp; $A^k \\to \\lambda^k$, &nbsp; $A^{-1} \\to \\frac{1}{\\lambda}$, &nbsp; $cA \\to c\\lambda$, &nbsp; $A + cI \\to \\lambda + c$</div>
            </div>
            <p>Sağlama için $\\sum \\lambda_i = \\operatorname{tr}(A)$ ve $\\prod \\lambda_i = \\det(A)$ eşitliklerini kontrol edebilirsin.</p>
            <div class="diagram-box">
              <svg viewBox="0 0 420 155" width="400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Özvektör Geometrik Anlamı">
                <!-- Left: Regular vector rotates -->
                <text x="100" y="22" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-weight="600">Sıradan vektör yön değiştirir</text>
                <circle cx="55" cy="122" r="3" fill="var(--text-main)"/>
                <line x1="55" y1="122" x2="128" y2="100" stroke="var(--text-muted)" stroke-width="2"/>
                <polygon points="135,98 124,96 127,105" fill="var(--text-muted)"/>
                <text x="138" y="103" fill="var(--text-muted)" font-size="11">v</text>
                <line x1="55" y1="122" x2="106" y2="52" stroke="var(--danger)" stroke-width="2"/>
                <polygon points="111,45 101,51 109,57" fill="var(--danger)"/>
                <text x="114" y="49" fill="var(--danger)" font-size="11" font-weight="700">Av</text>

                <line x1="205" y1="18" x2="205" y2="140" stroke="var(--border)" stroke-width="1"/>

                <!-- Right: Eigenvector stays on same line -->
                <text x="315" y="22" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">Özvektör aynı doğrultuda kalır</text>
                <line x1="235" y1="128" x2="390" y2="50" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="4 3"/>
                <circle cx="255" cy="118" r="3" fill="var(--text-main)"/>
                <line x1="255" y1="118" x2="365" y2="63" stroke="var(--primary)" stroke-width="2.4"/>
                <polygon points="373,59 361,59 365,68" fill="var(--primary)"/>
                <text x="366" y="80" fill="var(--primary)" font-size="12" font-weight="700">Ax = λx</text>
                <line x1="255" y1="118" x2="309" y2="91" stroke="var(--text-main)" stroke-width="2.8"/>
                <polygon points="316,87 305,87 309,96" fill="var(--text-main)"/>
                <text x="295" y="112" fill="var(--text-main)" font-size="12" font-weight="700">x</text>
              </svg>
              <div class="diagram-caption">Geometrik Anlam: A dönüşümü özvektörü döndürmez, yalnızca λ katı kadar uzatır veya kısaltır.</div>
            </div>
          `
        },
        {
          id: 'mat203-6-2',
          title: '3×3 Matrisler: Farklı & Çift Katlı Özdeğerler (Katlılık)',
          subtitle: 'Cebirsel katlılık (CK) ile geometrik katlılık (GK) arasındaki farkı 3×3 örneklerle kavrayacaksın.',
          priority: 'critical',
          priorityLabel: 'Sınav Odağı',
          mainVideo: {
            id: '-8x1TmGxXic',
            title: 'Lineer Cebir : 3×3 Matrislerde 3 Farklı Özdeğer İçin Özvektörleri Bulma',
            duration: '22:20'
          },
          extraVideos: [
            { id: 'QnIBq-VsSc8', title: 'Devam Dersi: 3×3 Matrislerde Çift Katlı Özdeğer İçin Özvektörler', duration: '25:29', type: 'lecture', placement: 'after' },
            { id: 'EjC5cfOV4WA', title: 'Devam Dersi: Cebirsel Katlılık (Algebraic Multiplicity — CK)', duration: '4:20', type: 'lecture', placement: 'after' },
            { id: '41Jn56uyho4', title: 'Devam Dersi: Geometrik Katlılık (Geometric Multiplicity — GK)', duration: '6:25', type: 'lecture', placement: 'after' }
          ],
          hints: [
            'Videoda "çift katlı kök" ve "çıkan özvektör sayısı" olarak geçen kavramlar sınavda <strong>Cebirsel Katlılık (CK = kökün üssü)</strong> ve <strong>Geometrik Katlılık (GK = serbest değişken / bağımsız özvektör sayısı)</strong> adıyla sorulur.',
            'Çift katlı özdeğer ($\\text{CK} = 2$) için $(A - \\lambda I)x = \\mathbf{0}$ sisteminden 2 serbest değişken çıkarsa $\\text{GK} = 2$, yalnızca 1 serbest değişken çıkarsa $\\text{GK} = 1$ olur.'
          ],
          resources: [
            { name: '16 Ara — Lineer bilgisayar 2.pdf (CK & GK)', tag: 'Teorik' },
            { name: '20 Ara — Lineer bilgisayar 1.pdf (3×3 Örnekler)', tag: 'Teorik' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div>$$1 \\le \\text{GK}(\\lambda) = n - \\operatorname{rank}(A - \\lambda I) \\le \\text{CK}(\\lambda)$$</div>
              <div><strong>Blok Üçgensel Matris Kısayolu:</strong> $A = \\begin{bmatrix} B & C \\\\ \\mathbf{0} & D \\end{bmatrix} \\implies \\det(A - \\lambda I) = \\det(B - \\lambda I)\\cdot\\det(D - \\lambda I)$</div>
            </div>
            <p>Sol alt (veya sağ üst) blok sıfırsa $A$'nın özdeğerleri doğrudan $B$ ve $D$ alt bloklarının özdeğerlerinin birleşimidir.</p>
          `
        },
        {
          id: 'mat203-6-3',
          title: 'Köşegenleştirme (P⁻¹ A P = D) ve Cayley–Hamilton',
          subtitle: 'P ve D matrislerini kurmayı, köşegenleştirilebilirlik testini ve Cayley–Hamilton teoremiyle A⁻¹ / Aᵏ bulmayı öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Son Hafta / Kesin',
          mainVideo: {
            id: '2IPZa7o8_8c',
            title: 'Lineer Cebir : Köşegenleştirme (Diagonalization)',
            duration: '19:58'
          },
          extraVideos: [
            { id: 'G3sDSRsCKco', title: 'Devam Dersi: 3×3 Matrisin Köşegenleştirilmesi (Detaylı)', duration: '30:02', type: 'lecture', placement: 'after' },
            { id: 'wrztfXIBZrM', title: 'Devam Dersi: Köşegenleştirme ile Büyük Matris Üsleri (A¹⁰⁰)', duration: '18:58', type: 'lecture', placement: 'after' },
            { id: 'JJQA3ZeyLJM', title: 'Devam Dersi: Cayley–Hamilton Teoremi Nedir?', duration: '10:47', type: 'lecture', placement: 'after' },
            { id: 'KbjZwkMY1So', title: 'Devam Dersi: Cayley–Hamilton ile Ters Matris Bulma (2×2 & 3×3)', duration: '17:38', type: 'lecture', placement: 'after' },
            { id: 'vsJO4KT8lKk', title: 'Köşegenleştirme Örnek Soru-1', duration: '5:11', type: 'practice' },
            { id: 'YsLyxiWcSNY', title: 'Köşegenleştirme Örnek Soru-2', duration: '8:19', type: 'practice' },
            { id: 'tce77OF-bkI', title: 'Köşegenleştirme Örnek Soru-3', duration: '4:19', type: 'practice' },
            { id: 'sSLolGKwe7M', title: 'Köşegenleştirme Örnek Soru-4', duration: '7:01', type: 'practice' }
          ],
          hints: [
            'Köşegenleştirme son haftanın ana konusudur ve finalde doğrudan soru olarak gelebilir.',
            '$P$\'nin sütunlarına özvektörleri hangi sırayla koyduysan, $D$\'nin köşegenine özdeğerleri de <strong>aynı sırayla</strong> yerleştirmelisin.',
            '<strong>$\\lambda = 0$</strong> özdeğerine sahip (tersi olmayan) bir matris yine de köşegenleştirilebilir.',
            '<strong>Cayley–Hamilton Teoremi:</strong> Her kare matris kendi karakteristik denklemini sağlar ($p(A) = \\mathbf{0}$); köşegenleştirilemeyen matrislerde bile $A^{-1}$ ve $A^k$ bulmak için 2 satırda kullanılır.'
          ],
          resources: [
            { name: '20 Ara — Lineer bilgisayar 2.pdf (Köşegenleştirme & λ=0 örneği)', tag: 'Teorik' }
          ],
          summary: `
            <div class="formula-box formula-stack">
              <div>$$P = \\begin{bmatrix} v_1 & v_2 & \\dots & v_n \\end{bmatrix}$$</div>
              <div>$$D = \\operatorname{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_n)$$</div>
              <div>$$P^{-1} A P = D \\iff A = P D P^{-1}$$</div>
              <div>$$A^{k} = P D^{k} P^{-1}$$</div>
              <div><strong>Cayley–Hamilton Teoremi:</strong> $p(\\lambda) = \\det(A - \\lambda I) = 0 \\implies p(A) = \\mathbf{0}$ &nbsp; (sabitte $c \\to cI$ yazılır)</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'step-7',
      stepLabel: 'Adım 7',
      title: 'Final Provası & Karma Soru Tekrarı',
      priority: 'guaranteed',
      priorityLabel: 'Son Cila',
      lessons: [
        {
          id: 'mat203-7-1',
          title: 'Final Provası — Karma Soru Simülatörü (Set A & Set B)',
          subtitle: 'Uygulama ve sınav kalıplarına benzer soruları önce kendin çöz, cevabı açıp kontrol et ve eksik konularını anında gör.',
          priority: 'guaranteed',
          priorityLabel: 'Sınav Provası',
          isPracticeExam: true,
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Her soruyu kağıt-kalemle çözdükten sonra <strong>Cevabı Göster</strong> butonuna bas ve dürüstçe <strong>Doğru / Yanlış</strong> işaretle.',
            'Set bittiğinde aşağıda eksik olduğun konular listelenir ve tek tıkla ilgili derse dönebilirsin.',
            '1. turu bitirdiğinde <strong>Set B (2. Tur)</strong> sekmesine geçip benzer soru tiplerini farklı sayılarla tekrar deneyebilirsin.'
          ],
          resources: [
            { name: 'Uygulama 7, 8, 9, 10 — Tüm Sorular (Bakmadan Tekrar)', tag: 'Prova' },
            { name: '14 Ara, 16 Ara ve 20 Ara Teorik Ders Örnekleri', tag: 'Prova' }
          ],
          summary: ''
        }
      ]
    }
  ]
};
