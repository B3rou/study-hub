/**
 * MAT105 — Olasılık ve İstatistik - Final: Karma Sınav Simülatörü (Set A & Set B)
 * Tüm sayısal çözümler Python ile doğrulanmıştır.
 */
window.MAT105_EXAM = {
  disclaimer:
    'Bu bölümdeki sorular ve çözümler yapay zeka desteğiyle hazırlanmıştır. Bir çözümde hata olduğunu düşünüyorsan lütfen ayrıca kontrol et.',
  sets: [
    {
      id: 'set-a',
      title: 'Set A — 1. Tur (Final Provası)',
      subtitle: 'Sözel D/Y–Eşleştirme + Tek/İki Kitle Hipotez Testleri + Tam Regresyon & ANOVA içeren 4 büyük soru.',
      questions: [
        {
          id: 'ma-1',
          topic: 'Sözel D/Y & Eşleştirme (Dağılım, Hata, Örnekleme)',
          lessonId: 'mat105-1-1',
          question:
            'a) <strong>D/Y:</strong> "Yanlış olan $H_0$ hipotezini reddetmemek Tip II hata ($\\beta$) olarak adlandırılır."<br>b) <strong>D/Y:</strong> "İki olay ayrık ($A \\cap B = \\emptyset$) ise mutlaka bağımsızdır."<br>c) <strong>Eşleştir:</strong> (i) 1 dakikada gelen ağ paketi sayısı, (ii) 5. arızayı bulana kadar kontrol edilen cihaz sayısı, (iii) Kitleden iadesiz çekilen 6 üründeki hatalı sayısı.',
          solution: `
            <p><strong>a) DOĞRU</strong> ($\\beta$ = yanlış $H_0$'ı reddetmeme).<br>
            <strong>b) YANLIŞ</strong> (Pozitif olasılıklı ayrık olaylar bağımlıdır).<br>
            <strong>c)</strong> (i) <strong>Poisson</strong>, (ii) <strong>Negatif Binom</strong> ($k=5$. başarıya kadar deneme), (iii) <strong>Hipergeometrik</strong> (iadesiz çekim).</p>
          `
        },
        {
          id: 'ma-2',
          topic: 'Tek Kitle t-Testi (5 Adım)',
          lessonId: 'mat105-3-1',
          question:
            'Bir sunucunun ortalama yanıt süresinin $13$ ms\'den fazla olup olmadığı test ediliyor. $n = 16$ ölçümde $\\bar{x} = 13.4$ ms ve varyans $s^2 = 0.64$ bulunmuştur. $\\alpha = 0.05$ ($t_{0.05,\\; 15} = 1.753$) düzeyinde 5 adımda test edin.',
          solution: `
            <p>1) $H_0: \\mu \\le 13$, $H_1: \\mu > 13$. &nbsp; 2) $s = \\sqrt{0.64} = 0.8$, $sd = 15$.<br>
            3) $t_H = \\dfrac{13.4 - 13}{0.8/\\sqrt{16}} = \\mathbf{2.00}$. &nbsp; 4) $t_{0.05,\\; 15} = 1.753$.<br>
            5) $2.00 > 1.753 \\implies$ <strong>$H_0$ reddedilir</strong>; yanıt süresinin 13 ms'den fazla olduğu söylenebilir.</p>
          `
        },
        {
          id: 'ma-3',
          topic: 'Bağımlı (Eşleştirilmiş) t-Testi',
          lessonId: 'mat105-3-2',
          question:
            'Aynı $n = 5$ makinede optimizasyon sonrası–öncesi hız artışları $D = \\{3, 5, 2, 6, 4\\}$ olarak ölçülmüştür. $\\alpha = 0.05$ ($t_{0.05,\\; 4} = 2.132$) düzeyinde optimizasyonun hızı artırdığını ($H_1: \\mu_D > 0$) test edin.',
          solution: `
            <p>1) $\\bar{D} = 4$, $s_D^2 = 2.5 \\implies s_D = 1.5811$, $sd = 4$.<br>
            2) $t_H = \\dfrac{4}{1.5811/\\sqrt{5}} \\approx \\mathbf{5.657} > 2.132 \\implies$ <strong>$H_0$ reddedilir</strong>; optimizasyon anlamlı hız artışı sağlamıştır.</p>
          `
        },
        {
          id: 'ma-4',
          topic: 'Tam Regresyon, R², ANOVA & F/t Testi',
          lessonId: 'mat105-4-2',
          question:
            '$n = 5$ gözlem: $x = [2, 4, 6, 8, 10]$ ve $y = [5, 8, 11, 16, 20]$ verilsin.<br>a) Serpme diyagramı eğilimini belirtin, $S_{xx}, S_{yy}, S_{xy}$ ve regresyon denklemini ($\\hat{y} = A + Bx$) bulup $B$\'yi yorumlayın.<br>b) $r$ ve $R^2$\'yi hesaplayıp yorumlayın.<br>c) <strong>ANOVA tablosunu</strong> kurup $\\alpha = 0.05$ ($F_{0.05,\\; 1,\\; 3} = 10.13$) düzeyinde model anlamlılığını test edin.',
          solution: `
            <p><strong>Toplamlar:</strong> $\\sum x=30,\\; \\sum y=60,\\; \\sum x^2=220,\\; \\sum y^2=866,\\; \\sum xy=436$ ($\\bar{x}=6,\\; \\bar{y}=12$).</p>
            <p><strong>a)</strong> $S_{xx} = 220 - 900/5 = \\mathbf{40}$, &nbsp; $S_{yy} = 866 - 3600/5 = \\mathbf{146}$, &nbsp; $S_{xy} = 436 - 1800/5 = \\mathbf{76}$.<br>
            $B = 76/40 = \\mathbf{1.9}$, &nbsp; $A = 12 - 1.9(6) = \\mathbf{0.6} \\implies \\hat{y} = 0.6 + 1.9x$. <em>Yorum:</em> $X$ 1 birim arttığında $Y$ ortalama 1.9 birim artar (güçlü pozitif doğrusal eğilim).</p>
            <p><strong>b)</strong> $r = 76/\\sqrt{40\\cdot 146} \\approx \\mathbf{0.9945}$, &nbsp; $R^2 = \\mathbf{0.9890}$ (%98.90 — $Y$\'deki değişimin %98.9\'u $X$ ile açıklanır).</p>
            <p><strong>c) ANOVA:</strong> $SST = 146$, $SSR = 1.9(76) = \\mathbf{144.4}$ ($sd=1, MSR=144.4$), $SSE = 146 - 144.4 = \\mathbf{1.6}$ ($sd=3, MSE=0.5333$).<br>
            $F = 144.4 / 0.5333 = \\mathbf{270.75} > 10.13 \\implies H_0$ reddedilir; <strong>model istatistiksel olarak anlamlıdır</strong>.</p>
          `
        }
      ]
    },
    {
      id: 'set-b',
      title: 'Set B — 2. Tur (Farklı Sayılar & İki Oran / İki Kitle)',
      subtitle: 'İki bağımsız kitle, iki oran testi ve yeni regresyon–ANOVA verisiyle 2. tur.',
      questions: [
        {
          id: 'mb-1',
          topic: 'Sözel D/Y & Örnekleme',
          lessonId: 'mat105-1-1',
          question:
            'a) <strong>D/Y:</strong> "Örneklem genişliği $n$ arttıkça güven aralığı daralır."<br>b) <strong>D/Y:</strong> "Üstel dağılım kesikli bir olasılık dağılımıdır."<br>c) Listeden rastgele bir başlangıç seçip her 15. ürünü kontrol etmek hangi örnekleme türüdür?',
          solution: `
            <p><strong>a) DOĞRU</strong> ($SE = \\sigma/\\sqrt{n}$ küçülür).<br>
            <strong>b) YANLIŞ</strong> (Üstel dağılım bekleme süresini modelleyen <strong>sürekli</strong> bir dağılımdır).<br>
            <strong>c) Sistematik Örnekleme.</strong></p>
          `
        },
        {
          id: 'mb-2',
          topic: 'İki Oran Karşılaştırması Z-Testi',
          lessonId: 'mat105-3-2',
          question:
            'İki farklı arayüzde dönüşüm oranları: Tasarım 1 ($n_1=100, x_1=60$) ve Tasarım 2 ($n_2=100, x_2=44$). $\\alpha = 0.05$ ($Z_{0.025} = 1.96$) düzeyinde $H_0: p_1 = p_2$ testini yapın.',
          solution: `
            <p>$\\bar{p} = 104/200 = 0.52$, &nbsp; $Z_H = \\dfrac{0.60 - 0.44}{\\sqrt{0.52(0.48)(1/100 + 1/100)}} \\approx \\mathbf{2.265} > 1.96 \\implies$ <strong>$H_0$ reddedilir</strong>; iki tasarımın oranları anlamlı derecede farklıdır.</p>
          `
        },
        {
          id: 'mb-3',
          topic: 'İki Bağımsız Ortalama t-Testi',
          lessonId: 'mat105-3-2',
          question:
            'Grup 1 ($n_1=10, \\bar{x}_1=82, s_1^2=16$) ve Grup 2 ($n_2=12, \\bar{x}_2=76, s_2^2=20$) için eşit varyans varsayımıyla $S_p^2$ ve $t_H$ değerlerini bulun ($t_{0.025,\\; 20} = 2.086$).',
          solution: `
            <p>$S_p^2 = 364/20 = 18.2$ ($S_p = 4.2661$), &nbsp; $t_H = \\dfrac{6}{4.2661\\sqrt{1/10 + 1/12}} \\approx \\mathbf{3.285} > 2.086 \\implies$ <strong>$H_0$ reddedilir</strong>.</p>
          `
        },
        {
          id: 'mb-4',
          topic: 'Tam Regresyon, ANOVA & Eğim Güven Aralığı',
          lessonId: 'mat105-4-2',
          question:
            '$n = 5$ gözlem: $x = [1, 2, 3, 4, 5]$ ve $y = [4, 6, 9, 10, 11]$.<br>a) $\\hat{y} = A + Bx$, $r$ ve $R^2$ değerlerini bulun.<br>b) ANOVA tablosunu kurup $F$ değerini hesaplayın ($F_{0.05,\\; 1,\\; 3} = 10.13$).<br>c) $\\hat{\\beta}_1$ için %95 güven aralığını yazın ($t_{0.025,\\; 3} = 3.182$).',
          solution: `
            <p><strong>Toplamlar:</strong> $\\sum x=15,\\; \\sum y=40,\\; \\sum x^2=55,\\; \\sum y^2=354,\\; \\sum xy=138$ ($\\bar{x}=3,\\; \\bar{y}=8$).</p>
            <p><strong>a)</strong> $S_{xx} = 10,\\; S_{yy} = 34,\\; S_{xy} = 18 \\implies B = \\mathbf{1.8},\\; A = 8 - 1.8(3) = \\mathbf{2.6} \\implies \\hat{y} = 2.6 + 1.8x$.<br>
            $r = 18/\\sqrt{340} \\approx \\mathbf{0.9762}$, &nbsp; $R^2 = \\mathbf{0.9529}$ (%95.29).</p>
            <p><strong>b) ANOVA:</strong> $SST = 34$, $SSR = 1.8(18) = \\mathbf{32.4}$ ($MSR=32.4$), $SSE = \\mathbf{1.6}$ ($MSE = 1.6/3 = 0.5333$).<br>
            $F = 32.4 / 0.5333 = \\mathbf{60.75} > 10.13 \\implies$ <strong>Model anlamlıdır</strong>.</p>
            <p><strong>c) %95 GA:</strong> $s = \\sqrt{0.5333} \\approx 0.7303$, &nbsp; $s_{\\hat{\\beta}_1} = 0.7303/\\sqrt{10} \\approx 0.2309$.<br>
            $1.8 \\pm 3.182(0.2309) = 1.8 \\pm 0.735 \\implies \\mathbf{[1.065,\\; 2.535]}$ (0\'ı içermediği için eğim anlamlıdır).</p>
          `
        }
      ]
    }
  ]
};
