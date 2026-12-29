/**
 * MAT105 — Olasılık ve İstatistik - Final: Ders Bazlı Alıştırmalar ("Soru Çöz")
 * Tüm sayısal sonuçlar Python ile doğrulanmıştır.
 */
window.MAT105_PRACTICE = {
  'mat105-1-1': [
    {
      id: 'mp-1-1-1',
      level: 'Sınav Kalıbı',
      topic: 'Doğru / Yanlış (Ayrık vs Bağımsız & Hata Türleri)',
      question:
        'Aşağıdaki ifadelerin <strong>Doğru (D)</strong> veya <strong>Yanlış (Y)</strong> olduğunu gerekçesiyle belirtin:<br>a) Pozitif olasılıklı iki ayrık (bağdaşmayan) olay aynı zamanda bağımsızdır.<br>b) Gerçekte doğru olan $H_0$ hipotezini reddetmek Tip I hata ($\\alpha$) olarak adlandırılır.<br>c) Örneklem hacmi $n$ arttıkça örneklem ortalamasının standart hatası büyür.',
      solution: `
        <p><strong>a) YANLIŞ:</strong> Ayrık olaylarda $P(A \\cap B) = 0$'dır; oysa bağımsızlık için $P(A \\cap B) = P(A)P(B) > 0$ gerekir. İkisi aynı anda olamaz.<br>
        <strong>b) DOĞRU:</strong> Tip I hata ($\\alpha$) doğru $H_0$'ı reddetme olasılığıdır.<br>
        <strong>c) YANLIŞ:</strong> $SE = \\sigma/\\sqrt{n}$ olduğundan $n$ büyüdükçe standart hata <strong>küçülür</strong>.</p>
      `
    },
    {
      id: 'mp-1-1-2',
      level: 'Sınav Kalıbı',
      topic: 'Özel Dağılım Eşleştirme',
      question:
        'Her senaryoyu doğru dağılımla eşleştirin (Binom, Geometrik, Hipergeometrik, Poisson, Üstel):<br>a) Bir çağrı merkezine 1 saatte gelen ortalama çağrı sayısı<br>b) İki çağrı arasında geçen bekleme süresi<br>c) 10 kusurlu ve 40 sağlam üründen <strong>iadesiz</strong> çekilen 5 üründe kusurlu sayısı<br>d) İlk kez 6 gelene kadar zar atma sayısı',
      solution: `
        <p><strong>a)</strong> Poisson &nbsp; · &nbsp; <strong>b)</strong> Üstel (Exponential) &nbsp; · &nbsp; <strong>c)</strong> Hipergeometrik (iadesiz çekim!) &nbsp; · &nbsp; <strong>d)</strong> Geometrik (ilk başarıya kadar deneme).</p>
      `
    },
    {
      id: 'mp-1-1-3',
      level: 'Temel',
      topic: 'Örnekleme Türleri Eşleştirme',
      question:
        'Bir üniversitede öğrencileri fakültelerine göre gruplayıp her fakülteden öğrenci sayısına orantılı rastgele örnek seçmek hangi örnekleme türüdür? Rastgele 3 fakülte seçip o 3 fakültedeki tüm öğrencileri incelemek hangisidir?',
      solution: `
        <p>• Her fakülteden (homojen alt gruptan) rastgele örnek çekmek: <strong>Tabakalı Örnekleme</strong>.<br>
        • Rastgele seçilen 3 fakültenin <strong>tamamını</strong> incelemek: <strong>Küme Örnekleme</strong>.</p>
      `
    }
  ],

  'mat105-2-1': [
    {
      id: 'mp-2-1-1',
      level: 'Temel',
      topic: 'Ham Veriden Varyans & Standart Sapma',
      question:
        'Bir örneklemde ölçülen 5 değer <code>10, 12, 14, 16, 18</code> olarak verilmiştir. Örneklem ortalamasını ($\\bar{x}$), örneklem varyansını ($s^2$) ve standart sapmasını ($s$) hesaplayın.',
      solution: `
        <p>1) $\\bar{x} = (10+12+14+16+18)/5 = \\mathbf{14}$.<br>
        2) Sapma kareleri: $(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2 = 16 + 4 + 0 + 4 + 16 = 40$.<br>
        3) $s^2 = \\dfrac{40}{5 - 1} = \\mathbf{10}$ &nbsp; (payda $n - 1 = 4$!), &nbsp; $s = \\sqrt{10} \\approx \\mathbf{3.1623}$.</p>
      `
    },
    {
      id: 'mp-2-1-2',
      level: 'Sınav Kalıbı',
      topic: 'Serpme Diyagramı & Kuyruk Yorumu',
      question:
        'a) Bir regresyon probleminde noktalar serpme diyagramında soldan sağa aşağı doğru doğrusal bir bant çiziyorsa $r$ ve $\\hat{\\beta}_1$\'in işareti ne olur?<br>b) $H_1: \\mu \\neq 50$ testi için $\\alpha = 0.05$ düzeyinde kritik değer $Z_{0.05}$ mi yoksa $Z_{0.025}$ mi okunur?',
      solution: `
        <p><strong>a)</strong> $X$ artarken $Y$ azaldığı için hem korelasyon $r$ hem de eğim $\\hat{\\beta}_1$ <strong>negatif</strong> olur.<br>
        <strong>b)</strong> $\\neq$ çift kuyruklu test olduğundan $\\alpha$ iki kuyruğa bölünür ve <strong>$Z_{\\alpha/2} = Z_{0.025} = \\pm 1.96$</strong> okunur.</p>
      `
    }
  ],

  'mat105-3-1': [
    {
      id: 'mp-3-1-1',
      level: 'Sınav Kalıbı',
      topic: 'Tek Kitle t-Testi (Varyans Verili — Q9 Kalıbı)',
      question:
        'Yeni bir pompa sisteminin saatte ortalama <strong>13 tondan fazla</strong> su boşaltması halinde tesisat kurulacaktır. $n = 16$ yeni makine denenmiş, örneklem ortalaması $\\bar{x} = 13.4$ ton ve örneklem <strong>varyansı $s^2 = 0.64$</strong> bulunmuştur. $\\alpha = 0.05$ düzeyinde ($t_{0.05,\\; 15} = 1.753$) yeni tesisat kurulmalı mıdır? 5 adımda çözün.',
      solution: `
        <p><strong>1) Hipotezler:</strong> $H_0: \\mu \\le 13$ &nbsp; vs &nbsp; $H_1: \\mu > 13$ (sağ tek kuyruk).<br>
        <strong>2) Test seçimi:</strong> $\\sigma$ bilinmiyor, $n = 16 < 30$ $\\implies$ <strong>$t$-testi</strong> ($sd = n - 1 = 15$). Dikkat: $s^2 = 0.64 \\implies s = \\sqrt{0.64} = 0.8$.<br>
        <strong>3) Test istatistiği (Formül Kâğıdı 4. satır):</strong></p>
        <div>$$t_H = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}} = \\frac{13.4 - 13.0}{0.8 / \\sqrt{16}} = \\frac{0.4}{0.2} = \\mathbf{2.00}$$</div>
        <p><strong>4) Kritik değer:</strong> $t_{0.05,\\; 15} = 1.753$.<br>
        <strong>5) Karar ve Yorum:</strong> $t_H = 2.00 > 1.753$ olduğundan <strong>$H_0$ reddedilir</strong>. $\\alpha = 0.05$ anlamlılık düzeyinde pompaların 13 tondan fazla su boşalttığı söylenebilir; yeni tesisat kurulması <strong>uygundur</strong>.</p>
      `
    },
    {
      id: 'mp-3-1-2',
      level: 'Temel',
      topic: 'Tek Kitle Z-Testi (σ Biliniyor)',
      question:
        'Kitle standart sapması $\\sigma = 8$ olan bir süreçte $n = 64$ örneklemin ortalaması $\\bar{x} = 52.5$ bulunmuştur. $\\alpha = 0.05$ düzeyinde ($Z_{0.025} = 1.96$) $H_0: \\mu = 50$ hipotezini $H_1: \\mu \\neq 50$\'ye karşı test edin.',
      solution: `
        <div>$$Z_H = \\frac{52.5 - 50}{8 / \\sqrt{64}} = \\frac{2.5}{1} = \\mathbf{2.50}$$</div>
        <p>$|Z_H| = 2.50 > 1.96$ olduğundan <strong>$H_0$ reddedilir</strong>; ortalama $50$'den istatistiksel olarak anlamlı biçimde farklıdır.</p>
      `
    },
    {
      id: 'mp-3-1-3',
      level: 'Sınav Kalıbı',
      topic: 'Tek Kitle Oranı Z-Testi',
      question:
        'Bir yazılım güncellemesini kullanıcıların %40\'ından fazlasının beğendiği iddia edilmektedir ($P_0 = 0.40$). $n = 100$ kişilik örneklemde $48$ kişi beğendiğini belirtmiştir ($\\hat{p} = 0.48$). $\\alpha = 0.05$ ($Z_{0.05} = 1.645$) düzeyinde testi yapın.',
      solution: `
        <p>$H_0: P \\le 0.40$, $H_1: P > 0.40$. Formül Kâğıdı 4. satır (paydada $P_0 = 0.40$!):</p>
        <div>$$Z_H = \\frac{0.48 - 0.40}{\\sqrt{0.40 \\cdot 0.60 / 100}} = \\frac{0.08}{0.0490} \\approx \\mathbf{1.633}$$</div>
        <p>$Z_H = 1.633 < 1.645$ olduğundan <strong>$H_0$ reddedilemez</strong>; oranın %40'tan fazla olduğunu söylemek için yeterli kanıt yoktur.</p>
      `
    }
  ],

  'mat105-3-2': [
    {
      id: 'mp-3-2-1',
      level: 'Sınav Kalıbı',
      topic: 'İki Bağımsız Ortalama t-Testi (Sp²)',
      question:
        'İki farklı algoritma (bağımsız gruplar, varyanslar eşit) karşılaştırılıyor: Grup 1 ($n_1 = 10,\\; \\bar{x}_1 = 82,\\; s_1^2 = 16$) ve Grup 2 ($n_2 = 12,\\; \\bar{x}_2 = 76,\\; s_2^2 = 20$). $\\alpha = 0.05$ ($t_{0.025,\\; 20} = 2.086$) düzeyinde $H_0: \\mu_1 = \\mu_2$ hipotezini test edin.',
      solution: `
        <p><strong>1) Birleştirilmiş varyans (2. satır):</strong> $S_p^2 = \\dfrac{9(16) + 11(20)}{10 + 12 - 2} = \\dfrac{364}{20} = 18.2 \\implies S_p = \\sqrt{18.2} \\approx 4.2661$.</p>
        <p><strong>2) Test istatistiği (5. satır):</strong></p>
        <div>$$t_H = \\frac{82 - 76}{4.2661\\sqrt{\\frac{1}{10} + \\frac{1}{12}}} = \\frac{6}{1.8267} \\approx \\mathbf{3.285}$$</div>
        <p><strong>3) Karar:</strong> $|t_H| = 3.285 > 2.086$ olduğundan <strong>$H_0$ reddedilir</strong>; iki algoritmanın ortalamaları arasında anlamlı fark vardır.</p>
      `
    },
    {
      id: 'mp-3-2-2',
      level: 'Sınav Kalıbı',
      topic: 'Bağımlı (Eşleştirilmiş) t-Testi',
      question:
        'Aynı $n = 5$ öğrencinin eğitim sonrası–öncesi puan farkları $D = \\{3, 5, 2, 6, 4\\}$ olarak ölçülmüştür. $\\alpha = 0.05$ ($t_{0.05,\\; 4} = 2.132$) düzeyinde eğitimin puanları artırdığını ($H_1: \\mu_D > 0$) test edin.',
      solution: `
        <p>1) $\\bar{D} = (3+5+2+6+4)/5 = 4$, &nbsp; $s_D^2 = \\dfrac{1+1+4+4+0}{4} = 2.5 \\implies s_D = \\sqrt{2.5} \\approx 1.5811$.<br>
        2) Formül Kâğıdı 5. satır (sağdaki):</p>
        <div>$$t_H = \\frac{\\bar{D}}{S_D / \\sqrt{n}} = \\frac{4}{1.5811 / \\sqrt{5}} \\approx \\mathbf{5.657}$$</div>
        <p>3) $t_H = 5.657 > 2.132$ olduğundan <strong>$H_0$ reddedilir</strong>; eğitim puanları istatistiksel olarak anlamlı biçimde artırmıştır.</p>
      `
    },
    {
      id: 'mp-3-2-3',
      level: 'Sınav Kalıbı',
      topic: 'İki Oran Karşılaştırması (Q15 Kalıbı)',
      question:
        'A yönteminde $n_1 = 100$ denemeden $60$ ($p_1 = 0.60$), B yönteminde $n_2 = 100$ denemeden $44$ ($p_2 = 0.44$) başarı alınmıştır. $\\alpha = 0.05$ ($Z_{0.025} = 1.96$) düzeyinde $H_0: p_1 = p_2$ hipotezini test edin.',
      solution: `
        <p>1) Ortak oran: $\\bar{p} = \\dfrac{60 + 44}{100 + 100} = 0.52$.<br>
        2) Formül Kâğıdı 6. satır:</p>
        <div>$$Z_H = \\frac{0.60 - 0.44}{\\sqrt{0.52 \\cdot 0.48 \\left(\\frac{1}{100} + \\frac{1}{100}\\right)}} = \\frac{0.16}{0.0707} \\approx \\mathbf{2.265}$$</div>
        <p>3) $|Z_H| = 2.265 > 1.96$ olduğundan <strong>$H_0$ reddedilir</strong>; iki yöntemin başarı oranları anlamlı derecede farklıdır.</p>
      `
    }
  ],

  'mat105-4-1': [
    {
      id: 'mp-4-1-1',
      level: 'Sınav Kalıbı',
      topic: 'Sxx, Syy, Sxy, Korelasyon r & tr Testi',
      question:
        '$n = 5$ veri çifti: $x = [1, 2, 3, 4, 5]$ ve $y = [3, 5, 7, 8, 12]$ verilsin. a) $S_{xx}, S_{yy}, S_{xy}$ ve korelasyon katsayısı $r$\'yi bulun. b) $R^2$\'yi hesaplayıp 1 cümleyle yorumlayın. c) $t_r$ istatistiğini hesaplayın ($t_{0.025,\\; 3} = 3.182$).',
      solution: `
        <p><strong>Toplamlar:</strong> $\\sum x = 15,\\; \\sum y = 35,\\; \\sum x^2 = 55,\\; \\sum y^2 = 291,\\; \\sum xy = 126$ ($\\bar{x}=3,\\; \\bar{y}=7$).</p>
        <p><strong>a)</strong> $S_{xx} = 55 - 15^2/5 = \\mathbf{10}$, &nbsp; $S_{yy} = 291 - 35^2/5 = \\mathbf{46}$, &nbsp; $S_{xy} = 126 - (15\\cdot 35)/5 = \\mathbf{21}$.<br>
        $r = \\dfrac{21}{\\sqrt{10 \\cdot 46}} = \\dfrac{21}{\\sqrt{460}} \\approx \\mathbf{0.9791}$ (çok güçlü pozitif doğrusal ilişki).</p>
        <p><strong>b)</strong> $R^2 = r^2 = \\dfrac{21^2}{460} \\approx \\mathbf{0.9587}$ (%95.87). <em>Yorum:</em> $Y$\'deki toplam değişimin %95.87\'si $X$ tarafından açıklanmaktadır.</p>
        <p><strong>c)</strong> $t_r = \\dfrac{0.9791\\sqrt{3}}{\\sqrt{1 - 0.9587}} \\approx \\mathbf{8.345} > 3.182 \\implies H_0: \\rho = 0$ reddedilir; korelasyon anlamlıdır.</p>
      `
    }
  ],

  'mat105-4-2': [
    {
      id: 'mp-4-2-1',
      level: 'Sınav Kalıbı',
      topic: 'Tam Regresyon + ANOVA Tablosu + F & t Testi',
      question:
        'Bir önceki $n = 5$ verisi ($S_{xx}=10,\\; S_{yy}=46,\\; S_{xy}=21,\\; \\bar{x}=3,\\; \\bar{y}=7$) için:<br>a) Regresyon denklemini ($\\hat{y} = A + Bx$) bulup $B$\'yi yorumlayın.<br>b) <strong>ANOVA tablosunu</strong> kurup $F$ değerini hesaplayın ($F_{0.05,\\; 1,\\; 3} = 10.13$).<br>c) $s_{\\hat{\\beta}_1}$ ve $t_{\\hat{\\beta}_1}$ değerlerini bulup $t_{\\hat{\\beta}_1}^2 = F$ sağlamasını görün.',
      solution: `
        <p><strong>a) Katsayılar:</strong> $B = \\hat{\\beta}_1 = 21/10 = \\mathbf{2.1}$, &nbsp; $A = \\hat{\\beta}_0 = 7 - 2.1(3) = \\mathbf{0.7} \\implies \\hat{y} = 0.7 + 2.1x$.<br>
        <em>Yorum:</em> $X$ 1 birim arttığında $Y$ ortalama <strong>2.1 birim artar</strong>.</p>
        <p><strong>b) ANOVA Tablosu:</strong> $SST = 46$, $SSR = B\\cdot S_{xy} = 2.1(21) = \\mathbf{44.1}$, $SSE = 46 - 44.1 = \\mathbf{1.9}$.<br>
        $MSR = 44.1 / 1 = 44.1$, &nbsp; $MSE = 1.9 / 3 \\approx \\mathbf{0.6333}$, &nbsp; $F = 44.1 / 0.6333 \\approx \\mathbf{69.63} > 10.13 \\implies$ <strong>Model anlamlıdır!</strong></p>
        <p><strong>c) Katsayı testi:</strong> $s = \\sqrt{0.6333} \\approx 0.7958$, &nbsp; $s_{\\hat{\\beta}_1} = 0.7958/\\sqrt{10} \\approx 0.2517$, &nbsp; $t_{\\hat{\\beta}_1} = 2.1 / 0.2517 \\approx \\mathbf{8.345}$.<br>
        <em>Sağlama:</em> $8.345^2 \\approx 69.63 = F$ (tam tuttu!).</p>
      `
    }
  ]
};
