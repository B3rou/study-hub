/**
 * MAT105 — Adım Adım Sınav & Formül Simülatörü
 * Ultra-sade akış: Vize Quick-Recap · Grafikler · Formül 1/8 → 8/8 (her biri: Tanıtım + 1 Highlightlı Örnek + 4 İnteraktif Asistanlı Soru = 5 Soru).
 * Tüm 40 sayısal soru Python ile tek tek doğrulanmıştır.
 */
window.MAT105_STORY = (() => {
  const BOX = {
    f1: { left: '2.0%', top: '4.8%', width: '85.7%', height: '16.2%', label: 'Formül 1/8 · Standart Hata & Sp²' },
    f2: { left: '2.0%', top: '21.0%', width: '63.3%', height: '5.5%', label: 'Formül 2/8 · Tek Örneklem' },
    f3: { left: '2.0%', top: '26.2%', width: '66.3%', height: '8.0%', label: 'Formül 3/8 · İki Örneklem' },
    f4: { left: '2.0%', top: '34.6%', width: '34.2%', height: '7.3%', label: 'Formül 4/8 · İki Oran' },
    f5: { left: '2.0%', top: '41.9%', width: '89.8%', height: '19.8%', label: 'Formül 5/8 · Sxx, Syy, Sxy & Korelasyon' },
    f6: { left: '2.0%', top: '61.5%', width: '81.1%', height: '5.3%', label: 'Formül 6/8 · Regresyon B ve A' },
    f7: { left: '2.0%', top: '66.6%', width: '81.1%', height: '17.1%', label: 'Formül 7/8 · ANOVA & F Testi' },
    f8: { left: '2.0%', top: '83.6%', width: '96.4%', height: '15.5%', label: 'Formül 8/8 · Katsayı t-Testi & GA' }
  };

  const IMG = {
    f1: 'assets/mat105/zoom_se.png',
    f2: 'assets/mat105/zoom_hyp_one.png',
    f3: 'assets/mat105/zoom_hyp_two.png',
    f4: 'assets/mat105/zoom_hyp_prop2.png',
    f5: 'assets/mat105/zoom_ss_corr.png',
    f6: 'assets/mat105/zoom_reg_coef.png',
    f7: 'assets/mat105/zoom_anova.png',
    f8: 'assets/mat105/zoom_reg_inf.png'
  };

  const MSHEET = 'assets/mat105/sheet_midterm.png';
  const MBOX = {
    desc:   { sheetImg: MSHEET, left: '3.0%', top: '8.0%',  width: '94.1%', height: '17.5%', label: 'Vize · Ortalama, Varyans (s²) & E(X)' },
    unif:   { sheetImg: MSHEET, left: '3.6%', top: '25.7%', width: '72.3%', height: '8.0%',  label: 'Vize · 1) Sürekli Düzgün' },
    exp:    { sheetImg: MSHEET, left: '3.6%', top: '33.7%', width: '65.7%', height: '7.7%',  label: 'Vize · 2) Üstel Dağılım' },
    bern:   { sheetImg: MSHEET, left: '3.6%', top: '41.6%', width: '67.3%', height: '5.1%',  label: 'Vize · 3) Bernoulli' },
    binom:  { sheetImg: MSHEET, left: '3.6%', top: '46.5%', width: '81.4%', height: '7.3%',  label: 'Vize · 4) Binom Dağılımı' },
    negbin: { sheetImg: MSHEET, left: '3.6%', top: '53.6%', width: '81.4%', height: '9.1%',  label: 'Vize · 5) Negatif Binom' },
    geom:   { sheetImg: MSHEET, left: '3.6%', top: '63.6%', width: '75.6%', height: '5.6%',  label: 'Vize · 6) Geometrik Dağılım' },
    hyper:  { sheetImg: MSHEET, left: '3.6%', top: '69.0%', width: '89.6%', height: '11.9%', label: 'Vize · 7) Hipergeometrik' },
    pois:   { sheetImg: MSHEET, left: '3.6%', top: '80.9%', width: '61.6%', height: '7.3%',  label: 'Vize · 8) Poisson Dağılımı' },
    z:      { sheetImg: MSHEET, left: '3.6%', top: '88.7%', width: '22.8%', height: '7.5%',  label: 'Vize · 9) Normal (Z)' }
  };

  const MIMG = {
    desc:   'assets/mat105/mid_desc.png',
    unif:   'assets/mat105/mid_unif.png',
    exp:    'assets/mat105/mid_exp.png',
    bern:   'assets/mat105/mid_bern.png',
    binom:  'assets/mat105/mid_binom.png',
    negbin: 'assets/mat105/mid_negbin.png',
    geom:   'assets/mat105/mid_geom.png',
    hyper:  'assets/mat105/mid_hyper.png',
    pois:   'assets/mat105/mid_pois.png',
    z:      'assets/mat105/mid_z.png'
  };

  return {
    courseId: 'mat105',
    title: 'MAT105 — Adım Adım Sınav & Formül Simülatörü',
    badge: 'Formül & Sınav Simülatörü',
    launchLabel: 'Adım Adım Soru Simülatörü',
    finalExamLessonId: 'mat105-5-1',
    minimalMode: true,
    chapters: [
      /* =====================================================================
       * BÖLÜM 1 — VİZE QUICK RECAP & SÖZEL EZBERLER
       * ===================================================================== */
      {
        lessonId: 'mat105-1-1',
        shortTitle: 'Vize & Ezber',
        moduleLabel: 'Sözel Ezberler',
        scenes: [
          {
            tag: 'Başlangıç',
            title: 'Bu Çalışmada Ne Yapacağız?',
            visual: 'mat-intro',
            intro: {
              lead: 'Sınavda elinde Z, t, F tabloları, vize ve final formül kâğıtları ile hesap makinen olacak. Önce vize kâğıdındaki isimsiz 9 dağılımı tek tek hatırlayıp eşleştireceğiz; sonra çizilecek 4 grafiği görecek, ardından final kâğıdındaki 8 formülü sırayla örnek ve uygulamalarla bitireceğiz. En sonda hesap makinenle parça parça tuşlama pratiği yapıp Final Provasına geçeceksin.',
              points: [
                'Vize konuları için bu tekrar yeterlidir; çünkü finalde vizeden uzun olasılık hesabı yerine dağılım tanımları, örnekleme türleri, ayrık ve bağımsız olay ayrımı ile hata türleri sorulur.',
                'Her ekranda yalnızca sıradaki konuya odaklanacağız. Hazır olduğunda alttaki Devam Et butonuna basarak vize kâğıdındaki ilk dağılımla başlayabilirsin.'
              ]
            }
          },
          {
            tag: 'Vize Kâğıdı Turu',
            title: 'Vize Formül Kâğıdı',
            visual: 'mat-sheet-tour',
            tour: {
              sheetImg: MSHEET,
              items: [
                {
                  name: 'Sürekli Düzgün (Uniform) Dağılım',
                  zoomImg: MIMG.unif,
                  sheetBox: MBOX.unif,
                  body: 'Vize kâğıdında 1/(b−a) şeklinde yer alan bu formül, bir olayın belirli bir [a, b] aralığındaki her noktada tamamen eşit olasılıkla gerçekleştiği durumlarda kullanılır. Ortalaması (a+b)/2, varyansı ise (b−a)²/12 olarak verilir.',
                  examples: [
                    '"Bir otobüs durağa 0 ile 15 dakika arasında her an eşit olasılıkla gelmektedir."',
                    '"Bir bilgisayar programı 0 ile 1 arasında tamamen rastgele bir gerçel sayı üretmektedir."'
                  ]
                },
                {
                  name: 'Üstel (Exponential) Dağılım',
                  zoomImg: MIMG.exp,
                  sheetBox: MBOX.exp,
                  body: 'Kâğıtta (1/λ)·e^(−x/λ) biçiminde görünen bu formül, iki Poisson olayı arasında geçen bekleme süresini veya bir cihazın arızalanmadan çalışma ömrünü modellemek için kullanılır. Bu kâğıttaki yazıma göre ortalama doğrudan μ = λ, varyans ise σ² = λ² olur ve en ayırt edici özelliği belleksiz olmasıdır (geçmişte geçen süre gelecekteki olasılığı etkilemez).',
                  examples: [
                    '"Bankaya ardışık gelen iki müşteri arasında geçen bekleme süresi kaç dakikadır?"',
                    '"Bir elektronik parçanın bozulmadan çalışma ömrü (belleksizlik özelliğiyle) hangi dağılıma uyar?"'
                  ]
                },
                {
                  name: 'Bernoulli Dağılımı',
                  zoomImg: MIMG.bern,
                  sheetBox: MBOX.bern,
                  body: 'Kâğıttaki en kısa kesikli formül olan ve yalnızca x = 0 ile x = 1 değerlerini alan bu dağılım, tek bir deneme yapıldığında ve sadece iki olası sonuç (başarı = 1 veya başarısızlık = 0) bulunduğunda kullanılır.',
                  examples: [
                    '"Üretim bandından seçilen tek bir ürünün sağlam (1) veya kusurlu (0) çıkması."',
                    '"Bir öğrencinin tek bir soruyu doğru ya da yanlış cevaplaması."'
                  ]
                },
                {
                  name: 'Binom Dağılımı',
                  zoomImg: MIMG.binom,
                  sheetBox: MBOX.binom,
                  body: 'Başında (n, x) kombinasyonu bulunan ve ortalaması np olan bu formülde deneme sayısı n sabittir. Birbirinden bağımsız (veya iadeli) n deneme yapıldığında toplam x tane başarı gelme olasılığını hesaplamak için kullanılır; örneğin "50 denemede 3 başarı" sorusu Binom dağılımıdır.',
                  examples: [
                    '"50 bağımsız atışta (her atışta isabet olasılığı p = 0.3) toplam 3 isabet gelme olasılığı."',
                    '"Hilesiz bir madeni para 15 kez atıldığında toplam 7 kez yazı gelme olasılığı."'
                  ]
                },
                {
                  name: 'Negatif Binom Dağılımı',
                  zoomImg: MIMG.negbin,
                  sheetBox: MBOX.negbin,
                  body: 'Binomdan farkı şudur: burada deneme sayısı değil, hedef başarı sayısı k sabittir. k. başarının tam x. denemede gerçekleşme olasılığını bulmak için kullanılır (örneğin "3. başarının tam 50. denemede gelmesi"). Son deneme başarıya kilitlendiği için ilk x−1 denemede k−1 başarı aranır; bu yüzden kombinasyonda (x−1, k−1) yazar ve bu kâğıtta beklenen toplam deneme sayısı μ = k/p olarak alınır.',
                  examples: [
                    '"Bir deneyde 3. başarının tam 50. denemede gerçekleşme olasılığı nedir?"',
                    '"Bir basketbolcunun 3. isabetli şutunu tam 8. atışında yakalama olasılığı nedir?"'
                  ]
                },
                {
                  name: 'Geometrik Dağılım',
                  zoomImg: MIMG.geom,
                  sheetBox: MBOX.geom,
                  body: 'Önünde kombinasyon olmadan sadece p(1−p)^(x−1) şeklinde yazılan bu formül, Negatif Binom dağılımının k = 1 olduğu özel halidir. İlk başarının tam x. denemede gerçekleşme olasılığını (ilk x−1 denemenin başarısız, x. denemenin başarılı olmasını) bulmak için kullanılır; beklenen deneme sayısı μ = 1/p olur.',
                  examples: [
                    '"Hilesiz bir zar atıldığında ilk 6\'nın tam 4. atışta gelme olasılığı nedir?"',
                    '"İş başvurularında ilk kabul yanıtının 5. mülakatta gelme olasılığı nedir?"'
                  ]
                },
                {
                  name: 'Hipergeometrik Dağılım',
                  zoomImg: MIMG.hyper,
                  sheetBox: MBOX.hyper,
                  body: 'Kâğıtta üç kombinasyonlu büyük kesir olarak duran bu formül, sonlu bir topluluktan geri koymadan (iadesiz) çekim yapıldığında elde edilen başarı sayısını bulmak için kullanılır. İadesiz çekim yapıldığı için olasılık her çekimde değişir.',
                  examples: [
                    '"10 sağlam ve 4 bozuk ampul bulunan bir kutudan iadesiz 3 ampul çekildiğinde bozuk sayısı."',
                    '"52 kartlık desteden geri koymadan çekilen 5 kartın içindeki as sayısı."'
                  ]
                },
                {
                  name: 'Poisson Dağılımı',
                  zoomImg: MIMG.pois,
                  sheetBox: MBOX.pois,
                  body: 'İçinde e^(−λ)·λ^x / x! ifadesi yer alan bu formül, belirli bir zaman aralığında, alanda veya hacimde gerçekleşen nadir olayların sayısını modellemek için kullanılır. Sınavda sık sorulan özelliği, ortalama ile varyansının birbirine (λ) eşit olmasıdır.',
                  examples: [
                    '"Bir çağrı merkezine 1 saat içinde gelen ortalama acil arama sayısı."',
                    '"Bir kitabın her 10 sayfasında karşılaşılan baskı hatası sayısı."'
                  ]
                },
                {
                  name: 'Normal Dağılım ve Z Standardizasyonu',
                  zoomImg: MIMG.z,
                  sheetBox: MBOX.z,
                  body: 'Vize kâğıdının en altındaki Z = (x − μ) / σ formülü, simetrik çan eğrisine uyan sürekli verileri standart normal dağılıma çevirip Z tablosundan olasılık okumak için kullanılır. Bu dağılımda ortalama, medyan ve mod birbirine eşittir.',
                  examples: [
                    '"Ortalaması 70, standart sapması 10 olan sınav notları çan eğrisine göre dağılmaktadır."',
                    '"Bir kitlede ortalama = medyan = mod olan simetrik sürekli dağılım hangisidir?"'
                  ]
                }
              ]
            }
          },
          {
            tag: 'Eşleştirme 1/3 · Formül Tanı',
            title: 'Kâğıttaki İsimsiz Formülü Gör, Adını Seç! (9 Soru)',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['Düzgün', 'Üstel', 'Bernoulli', 'Binom', 'Negatif Binom', 'Geometrik', 'Hipergeometrik', 'Poisson', 'Normal (Z)'],
              items: [
                { prompt: 'Vize kâğıdındaki bu formül hangi dağılıma aittir?', promptImg: MIMG.pois, answer: 'Poisson', hint: 'e^(−λ)·λ^x / x! ve μ = σ² = λ → Poisson.', sheetBox: MBOX.pois, zoomImg: MIMG.pois },
                { prompt: 'Vize kâğıdındaki bu 3 kombinasyonlu formül hangisidir?', promptImg: MIMG.hyper, answer: 'Hipergeometrik', hint: 'C(m,x)C(N−m, n−x) / C(N,n) → İadesiz çekim = Hipergeometrik.', sheetBox: MBOX.hyper, zoomImg: MIMG.hyper },
                { prompt: 'Vize kâğıdındaki bu formül hangi dağılımdır?', promptImg: MIMG.geom, answer: 'Geometrik', hint: 'p(1−p)^(x−1) ve μ = 1/p → İlk başarıya kadar = Geometrik.', sheetBox: MBOX.geom, zoomImg: MIMG.geom },
                { prompt: 'Vize kâğıdındaki bu formül hangi dağılıma aittir?', promptImg: MIMG.binom, answer: 'Binom', hint: 'C(n,x)p^x(1−p)^(n−x) ve μ = np → Sabit n deneme = Binom.', sheetBox: MBOX.binom, zoomImg: MIMG.binom },
                { prompt: 'Vize kâğıdındaki bu sürekli dağılım hangisidir?', promptImg: MIMG.exp, answer: 'Üstel', hint: '(1/λ)e^(−x/λ) ve μ = λ, σ² = λ² → Bekleme süresi = Üstel.', sheetBox: MBOX.exp, zoomImg: MIMG.exp },
                { prompt: 'Vize kâğıdındaki bu formül hangi dağılımdır?', promptImg: MIMG.negbin, answer: 'Negatif Binom', hint: 'C(x−1, k−1) ve μ = k/p → k. başarıya kadar = Negatif Binom.', sheetBox: MBOX.negbin, zoomImg: MIMG.negbin },
                { prompt: 'Vize kâğıdındaki bu formül hangisidir?', promptImg: MIMG.unif, answer: 'Düzgün', hint: '1/(b−a) ve E(X) = (a+b)/2 → [a,b] aralığında eşit olasılık = Düzgün.', sheetBox: MBOX.unif, zoomImg: MIMG.unif },
                { prompt: 'Vize kâğıdındaki bu tek denemelik formül hangisidir?', promptImg: MIMG.bern, answer: 'Bernoulli', hint: 'x = 0, 1 ve μ = p → Tek deneme = Bernoulli.', sheetBox: MBOX.bern, zoomImg: MIMG.bern },
                { prompt: 'Kâğıdın en altındaki bu standardizasyon formülü hangisidir?', promptImg: MIMG.z, answer: 'Normal (Z)', hint: 'Z = (x − μ)/σ → Normal dağılım standardizasyonu.', sheetBox: MBOX.z, zoomImg: MIMG.z }
              ]
            }
          },
          {
            tag: 'Eşleştirme 2/3 · Kesikli',
            title: 'Sözel Senaryodan Kesikli Dağılımı Bul (12 Soru)',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['Bernoulli', 'Binom', 'Geometrik', 'Negatif Binom', 'Hipergeometrik', 'Poisson'],
              items: [
                { prompt: 'Bir kutudaki 10 sağlam, 4 bozuk ampulden iadesiz 3 tane çekildiğinde çıkan bozuk sayısı:', answer: 'Hipergeometrik', hint: 'İadesiz çekim = Hipergeometrik.', sheetBox: MBOX.hyper, zoomImg: MIMG.hyper },
                { prompt: 'Bir çağrı merkezine 1 saatte gelen ortalama acil arama sayısı:', answer: 'Poisson', hint: 'Belirli zaman aralığında nadir olay sayısı = Poisson.', sheetBox: MBOX.pois, zoomImg: MIMG.pois },
                { prompt: 'Hilesiz zar atıldığında ilk kez 6\'nın tam 4. atışta gelmesi (ilk başarıya kadar deneme sayısı):', answer: 'Geometrik', hint: 'İlk başarının tam x. denemede gerçekleşmesi (k = 1) = Geometrik.', sheetBox: MBOX.geom, zoomImg: MIMG.geom },
                { prompt: 'Bir basketbolcunun 3. isabetli şutunu tam 10. atışında yakalaması (k. başarıya kadar deneme sayısı):', answer: 'Negatif Binom', hint: 'Hedef başarı sayısı k sabit; 3. başarının tam 10. denemede gelmesi = Negatif Binom.', sheetBox: MBOX.negbin, zoomImg: MIMG.negbin },
                { prompt: '20 bağımsız denemede (her birinde p = 0.3) elde edilen toplam başarı sayısı:', answer: 'Binom', hint: 'Sabit n bağımsız denemede toplam başarı = Binom.', sheetBox: MBOX.binom, zoomImg: MIMG.binom },
                { prompt: 'Tek bir ürünün banttan sağlam (1) veya kusurlu (0) çıkması:', answer: 'Bernoulli', hint: 'Tek deneme, 2 sonuç (0/1) = Bernoulli.', sheetBox: MBOX.bern, zoomImg: MIMG.bern },
                { prompt: '52\'lik iskambil destesinden geri koymadan (iadesiz) çekilen 5 karttaki as sayısı:', answer: 'Hipergeometrik', hint: 'Geri koymadan (iadesiz) çekim = Hipergeometrik.', sheetBox: MBOX.hyper, zoomImg: MIMG.hyper },
                { prompt: 'Bir kitabın her 10 sayfasında ortalama 2 baskı hatası görülmesi:', answer: 'Poisson', hint: 'Belirli alan/sayfa biriminde olay sayısı = Poisson (μ = σ² = λ).', sheetBox: MBOX.pois, zoomImg: MIMG.pois },
                { prompt: 'İş başvurusunda ilk kabul alana kadar girilen toplam mülakat sayısı:', answer: 'Geometrik', hint: 'İlk başarıya kadar bekleme (deneme) sayısı = Geometrik.', sheetBox: MBOX.geom, zoomImg: MIMG.geom },
                { prompt: 'Bir satışçı 5. satışını kapatana kadar aradığı toplam müşteri sayısı:', answer: 'Negatif Binom', hint: '5. başarıya (k=5) kadar toplam deneme = Negatif Binom.', sheetBox: MBOX.negbin, zoomImg: MIMG.negbin },
                { prompt: 'Hilesiz madeni paranın 15 kez atılmasında toplam yazı gelme sayısı:', answer: 'Binom', hint: 'Sabit n=15 bağımsız atışta toplam başarı = Binom.', sheetBox: MBOX.binom, zoomImg: MIMG.binom },
                { prompt: 'Bir öğrencinin tek bir çoktan seçmeli soruyu doğru (1) veya yanlış (0) işaretlemesi:', answer: 'Bernoulli', hint: 'Sadece 1 deneme (0 veya 1) = Bernoulli.', sheetBox: MBOX.bern, zoomImg: MIMG.bern }
              ]
            }
          },
          {
            tag: '4 Örnekleme Türü',
            title: '4 Örnekleme Türünü Hatırla',
            visual: 'mat-sheet-tour',
            tour: {
              items: [
                {
                  name: 'Basit Rastgele Örnekleme',
                  body: 'Kitledeki her birimin örnekleme seçilme şansının tamamen eşit olduğu en temel yöntemdir. Önceden gruplama veya sıralama yapılmaz; herkes tek bir havuzda toplanır ve rastgele çekilir.',
                  examples: [
                    '"Bir sınıftaki tüm öğrencilerin isimlerini torbaya atıp eşit şansla 10 kişi seçmek."',
                    '"Fabrikadaki 5000 ürünün numarasını listeye alıp rastgele sayı üreteciyle 50 ürün belirlemek."'
                  ]
                },
                {
                  name: 'Tabakalı Örnekleme',
                  body: 'Kitle önce kendi içinde benzer özellikli gruplara (tabakalara) ayrılır ve ardından her tabakadan kendi oranına göre rastgele örnek çekilir. Ayırt edici kelimesi "her gruptan / her bölümden / her sınıftan" ayrı ayrı seçim yapılmasıdır.',
                  examples: [
                    '"Üniversitedeki her bölümden kendi öğrenci sayısına oranlı olarak rastgele öğrenci seçmek."',
                    '"Bir şirketteki çalışanları yaş gruplarına bölüp her yaş grubundan %10 oranında kişi almak."'
                  ]
                },
                {
                  name: 'Küme Örneklemesi',
                  body: 'Kitle doğal gruplara (mahalle, il, okul, sınıf gibi kümelere) ayrılır; bu kümelerden sadece birkaç tanesi rastgele seçilir ve seçilen kümelerin içindeki tüm birimler eksiksiz incelenir. Tabakalıdan farkı şudur: tabakalıda her gruptan birkaç kişi alınır, kümede ise birkaç grup seçilip içindeki herkes alınır.',
                  examples: [
                    '"Şehirdeki mahallelerden rastgele 5 mahalle seçip o 5 mahalledeki tüm evleri incelemek."',
                    '"Türkiye\'deki 81 ilden 6 il seçip bu illerdeki tüm hastaneleri taramak."'
                  ]
                },
                {
                  name: 'Sistematik Örnekleme',
                  body: 'Birimler sıraya dizildikten sonra ilk birim rastgele seçilir ve sonrasında sabit bir aralıkla her k. birim örnekleme dahil edilir. Üretim bantları ve numaralı listeler için en pratik yöntemdir.',
                  examples: [
                    '"Üretim bandından rastgele bir üründen başlayıp sonraki her 20. ürünü kalite kontrole almak."',
                    '"Alfabetik öğrenci listesinde 3. sıradan başlayıp her 10. öğrenciyi ankete çağırmak."'
                  ]
                }
              ]
            }
          },
          {
            tag: 'Eşleştirme 3/3 · Sürekli & Örnekleme',
            title: 'Sürekli Dağılımlar & Örnekleme Türleri (10 Soru)',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['Düzgün', 'Üstel', 'Normal', 'Basit Rastgele', 'Tabakalı', 'Küme', 'Sistematik'],
              items: [
                { prompt: 'Bankaya ardışık gelen iki müşteri arasında geçen bekleme süresi (belleksizlik):', answer: 'Üstel', hint: 'İki Poisson olayı arası süre = Üstel dağılım.', sheetBox: MBOX.exp, zoomImg: MIMG.exp },
                { prompt: 'Otobüsün 0 ile 15 dk arasında her an eşit olasılıkla gelmesi:', answer: 'Düzgün', hint: '[a, b] aralığında eşit olasılık = Sürekli Düzgün.', sheetBox: MBOX.unif, zoomImg: MIMG.unif },
                { prompt: 'Üniversitedeki her bölümden kendi öğrenci oranına göre rastgele seçim yapmak:', answer: 'Tabakalı', hint: 'Homojen tabakaların HER BİRİNDEN oranlı çekim = Tabakalı.' },
                { prompt: 'Şehirdeki mahallelerden 5 mahalle seçip o mahallelerdeki TÜM evleri incelemek:', answer: 'Küme', hint: 'Seçilen kümelerin TAMAMINI inceleme = Küme.' },
                { prompt: 'Üretim bandından rastgele başlayıp her 20. ürünü kontrole almak:', answer: 'Sistematik', hint: 'Sabit aralıkla her k. birim = Sistematik.' },
                { prompt: 'Simetrik çan eğrisi: ortalama = medyan = mod olan sürekli dağılım:', answer: 'Normal', hint: 'Simetrik çan eğrisi = Normal dağılım (Z standardizasyonu).', sheetBox: MBOX.z, zoomImg: MIMG.z },
                { prompt: 'Bir elektronik bileşenin bozulmadan çalışma ömrü (geçmiş çalışma süresi geleceği etkilemiyor):', answer: 'Üstel', hint: 'Belleksizlik + ömür/süre = Üstel dağılım.', sheetBox: MBOX.exp, zoomImg: MIMG.exp },
                { prompt: 'Bir sınıftaki tüm öğrencilerin isimlerini torbaya atıp eşit şansla 10 kişi çekmek:', answer: 'Basit Rastgele', hint: 'Her birimin seçilme olasılığı tamamen eşit = Basit Rastgele.' },
                { prompt: '0 ile 1 arasında rastgele sayı üreten bilgisayar fonksiyonunun dağılımı:', answer: 'Düzgün', hint: '[0, 1] aralığında her nokta eşit olasılıklı = Düzgün.', sheetBox: MBOX.unif, zoomImg: MIMG.unif },
                { prompt: 'Bir ülkedeki 81 ilden 6 il seçip o 6 ildeki tüm hastaneleri taramak:', answer: 'Küme', hint: 'Doğal gruplardan birkaçını seçip içindeki HERKESİ almak = Küme.' }
              ]
            }
          },
          {
            tag: 'Sözel Kavramlar',
            title: 'Doğru / Yanlış Öncesi 4 Temel Kavram',
            visual: 'mat-sheet-tour',
            tour: {
              items: [
                {
                  name: 'Ayrık Olaylar ve Bağımsız Olaylar',
                  body: 'Ayrık (bağdaşmayan) olaylar aynı anda gerçekleşemez; yani $P(A \\cap B) = 0$ olur. Bağımsız olaylar ise birbirinin olasılığını etkilemez; yani $P(A \\cap B) = P(A)P(B)$ ve $P(A \\mid B) = P(A)$ sağlanır. Sınavdaki en klasik tuzak şudur: olasılıkları sıfırdan büyük olan iki ayrık olay asla bağımsız olamaz.',
                  examples: [
                    '"A ve B boş olmayan iki ayrık olaysa bağımsızdırlar." → Yanlış (biri olunca diğeri sıfırlanır, yani birbirini doğrudan etkilerler).',
                    '"A ve B bağımsızsa $P(A \\mid B) = P(A)$ olur." → Doğru.'
                  ]
                },
                {
                  name: 'Tip I Hata (α), Tip II Hata (β) ve Testin Gücü',
                  body: 'Gerçekte doğru olan $H_0$ hipotezini yanlışlıkla reddetmeye Tip I Hata ($\\alpha$) denir. Gerçekte yanlış olan $H_0$ hipotezini reddedememeye ise Tip II Hata ($\\beta$) denir. Testin gücü ($1 - \\beta$), yanlış olan $H_0$\'ı doğru biçimde reddedebilme olasılığıdır; hem $\\alpha$ hem $\\beta$\'yı aynı anda azaltmanın yolu örneklem büyüklüğü $n$\'yi arttırmaktır.',
                  examples: [
                    '"Doğru $H_0$\'ı reddetmek Tip I Hata ($\\alpha$) olarak adlandırılır." → Doğru.',
                    '"$n$ sabitken $\\alpha$ küçültülürse $\\beta$ büyür; ikisini birden küçültmek için $n$ arttırılır."'
                  ]
                },
                {
                  name: 'Örneklem Büyüklüğü (n) ve Merkezi Limit Teoremi',
                  body: 'Örneklem büyüklüğü $n$ arttıkça paydadaki $\\sqrt{n}$ büyüdüğü için standart hata ($\\sigma/\\sqrt{n}$) küçülür ve güven aralığı daralır. Merkezi Limit Teoremi\'ne göre ana kitlenin dağılımı ne olursa olsun $n \\ge 30$ olduğunda örneklem ortalaması $\\bar{X}$ yaklaşık normal dağılır.',
                  examples: [
                    '"$n$ arttıkça standart hata küçülür ve güven aralığı daralır." → Doğru.',
                    '"$n \\ge 30$ olduğunda örneklem ortalaması yaklaşık normal dağılır." → Doğru.'
                  ]
                },
                {
                  name: 'Çarpıklık ve Korelasyon (r ile R²)',
                  body: 'Sağa çarpık (pozitif çarpık) dağılımlarda sağdaki büyük uç değerler ortalamayı sağa çeker, bu yüzden Ortalama > Medyan > Mod olur. Korelasyon katsayısı $r$\'nin işareti yalnızca yönü gösterir; örneğin $r = -0.90$ çok güçlü bir negatif ilişkidir ve belirtme katsayısı $R^2 = r^2 = 0.81$ her zaman pozitiftir.',
                  examples: [
                    '"$r = -0.90$ ise X ile Y arasında çok zayıf ilişki vardır." → Yanlış (mutlak değeri 0.90 olduğu için çok güçlü negatif ilişkidir).',
                    '"Sağa çarpık dağılımda ortalama medyandan büyüktür." → Doğru.'
                  ]
                }
              ]
            }
          },
          {
            tag: 'Doğru / Yanlış 1/2',
            title: 'Olasılık & Tip I / Tip II Hata Tuzakları (6 Soru)',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'tf',
              options: ['Doğru', 'Yanlış'],
              items: [
                { prompt: 'A ve B boş olmayan iki ayrık (bağdaşmayan) olaysa aynı zamanda bağımsızdırlar.', answer: 'Yanlış', hint: 'Ayrık ise P(A∩B)=0 ama P(A)P(B)>0; asla bağımsız olamazlar.' },
                { prompt: 'Gerçekte doğru olan H₀ hipotezini yanlışlıkla reddetmek Tip I Hata (α) olarak adlandırılır.', answer: 'Doğru', hint: 'Doğru H₀ reddi = Tip I Hata (α).' },
                { prompt: 'Testin gücü (1 − β), gerçekte yanlış olan H₀ hipotezini doğru biçimde reddetme olasılığıdır.', answer: 'Doğru', hint: 'β = yanlış H₀\'ı kaçırma; 1 − β = yakalama gücü.' },
                { prompt: 'Hem Tip I (α) hem de Tip II (β) hata olasılıklarını aynı anda azaltmanın yolu örneklem büyüklüğünü (n) arttırmaktır.', answer: 'Doğru', hint: 'n sabitken α düşürülürse β artar; ikisini birden azaltmanın yolu örneklem büyüklüğü n\'yi büyütmektir.' },
                { prompt: 'A ve B bağımsız olaylar ise P(A | B) = P(A) + P(B) olur.', answer: 'Yanlış', hint: 'Bağımsızsa P(A | B) = P(A) ve P(A ∩ B) = P(A)·P(B) olur.' },
                { prompt: 'Poisson dağılımında ortalama (μ) ile varyans (σ²) birbirine eşittir.', answer: 'Doğru', hint: 'Vize kâğıdına bak: Poisson satırında μ = λ ve σ² = λ yazar!', sheetBox: MBOX.pois, zoomImg: MIMG.pois }
              ]
            }
          },
          {
            tag: 'Doğru / Yanlış 2/2',
            title: 'Örneklem Genişliği (n), Çarpıklık, CLT & Korelasyon (6 Soru)',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'tf',
              options: ['Doğru', 'Yanlış'],
              items: [
                { prompt: 'Örneklem büyüklüğü n arttıkça örneklem ortalamasının standart hatası büyür.', answer: 'Yanlış', hint: 'SE = σ/√n — payda büyüdükçe standart hata KÜÇÜLÜR.' },
                { prompt: 'Güven düzeyi sabitken örneklem büyüklüğü n artarsa güven aralığı daralır.', answer: 'Doğru', hint: 'Standart hata küçülür, aralık daralır.' },
                { prompt: 'Korelasyon katsayısı r = −0.90 ise X ile Y arasında çok zayıf bir ilişki vardır.', answer: 'Yanlış', hint: 'Eksi yönü gösterir; |−0.90| = 0.90 çok güçlü negatif ilişkidir.' },
                { prompt: 'Basit doğrusal regresyonda r = −0.80 ise R² = 0.64 (yani %64) olur.', answer: 'Doğru', hint: 'R² = (−0.80)² = 0.64; daima pozitiftir.' },
                { prompt: 'Sağa çarpık (pozitif çarpık) bir dağılımda Ortalama, Medyandan daha büyüktür.', answer: 'Doğru', hint: 'Sağdaki büyük uç değerler ortalamayı sağa çeker: Mod < Medyan < Ortalama.' },
                { prompt: 'Merkezi Limit Teoremi\'ne göre n ≥ 30 olduğunda örneklem ortalaması yaklaşık normal dağılır.', answer: 'Doğru', hint: 'Kitle şekli ne olursa olsun n ≥ 30 için X̄ ~ Normal.' }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 2 — ÇİZİLECEK GRAFİKLER (HİSTOGRAM · BOX-PLOT · SCATTER · ÇAN)
       * ===================================================================== */
      {
        lessonId: 'mat105-2-1',
        shortTitle: 'Grafikler',
        moduleLabel: 'Grafik Çizimi',
        scenes: [
          {
            tag: 'Plan',
            title: 'Sınavda Çizilebilecek 4 Grafik',
            visual: 'mat-intro',
            intro: {
              lead: 'Formül hesaplarına geçmeden önce sınav kâğıdında çizmeyi bilmen gereken 4 grafiği sırayla göreceğiz. Her grafikte eksenlere ne yazacağını ve çizimin püf noktasını göstereceğiz.',
              points: [
                'Histogram ve Frekans Poligonu: Sınıflanmış veriyi bitişik çubuklarla ve orta noktaları birleştiren çizgiyle gösterme.',
                'Kutu Grafiği (Box-Plot): Çeyrekleri ve aykırı değer sınırını bulup kutu ve bıyıkları çizme (ardından senin hesaplayacağın bir alıştırma).',
                'Serpilme Diyagramı: X ve Y ikililerini düzleme yerleştirip ilişkinin yönünü ve regresyon doğrusunu çizme.',
                'Red Bölgesi Çan Eğrisi: Hipotez testlerinin sonunda sol, sağ ve çift kuyruk red alanını tarama.'
              ]
            }
          },
          {
            tag: 'Grafik 1/5 · Histogram',
            title: 'Histogram & Frekans Poligonu Nasıl Çizilir?',
            visual: 'mat-graph',
            graph: {
              kind: 'histogram',
              prompt: 'Sınıflanmış veri: 0–10 (f=4), 10–20 (f=8), 20–30 (f=12), 30–40 (f=6), 40–50 (f=2).',
              steps: [
                { text: 'Yatay eksene <strong>sınıf aralıklarını</strong> (0–10, 10–20...), dikey eksene <strong>frekansları (f)</strong> yerleştir.' },
                { text: '<strong>Histogram:</strong> Çubukları <strong>bitişik</strong> çiz (arada boşluk bırakma — boşluk bırakırsan sütun grafiği olur!). Her çubuğun yüksekliği o sınıfın frekansı kadardır.' },
                { text: '<strong>Frekans Poligonu:</strong> Her çubuğun üst <strong>orta noktasına</strong> (5, 15, 25, 35, 45) nokta koy, çizgiyle birleştir ve iki ucu eksene (0\'a) indir.' }
              ]
            }
          },
          {
            tag: 'Grafik 2/5 · Box-Plot',
            title: 'Kutu Grafiği (Box-Plot) & Aykırı Değer Nasıl Çizilir?',
            visual: 'mat-graph',
            graph: {
              kind: 'boxplot',
              prompt: 'Sıralı veri (n = 9): <strong>10, 12, 14, 16, 18, 20, 22, 24, 42</strong>.',
              steps: [
                { text: 'Önce veriyi küçükten büyüğe sırala ve yatay bir <strong>sayı doğrusu</strong> çiz.' },
                { text: '<strong>Kutuyu çiz:</strong> Ortadaki sayı $Q_2 = 18$ (medyan). Alt yarının [10,12,14,16] medyanı $Q_1 = 13$, üst yarının [20,22,24,42] medyanı $Q_3 = 23$. Kutuyu $Q_1$\'den $Q_3$\'e çizip içine $Q_2$ çizgisini at.' },
                { text: '<strong>Bıyıklar & Sınırlar:</strong> $IQR = Q_3 - Q_1 = 23 - 13 = 10$. Alt sınır $= 13 - 1.5(10) = -2$, Üst sınır $= 23 + 1.5(10) = 38$. Bıyıkları sınırların içindeki en uç verilere (sol: 10, sağ: 24) uzat.' },
                { text: '<strong>Aykırı Değer:</strong> $42 > 38$ olduğu için bıyığı 42\'ye uzatma — <strong>42\'yi ayrı bir nokta (*)</strong> olarak işaretle!' }
              ]
            }
          },
          {
            tag: 'Grafik 3/5 · Sen Çöz',
            title: 'Kutu Grafiği (Box-Plot) Hesabını Sen Yap',
            visual: 'mat-practice',
            practice: {
              question: 'Sıralı veri ($n=9$): <mark data-hl="all">10, 12, 14, 16, 18, 20, 22, 24, 42</mark>. Kutu grafiğini çizmek için $Q_1, Q_2, Q_3$, $IQR$ ve üst aykırı sınırını hesapla.',
              tasks: [
                {
                  prompt: 'Ortanca ($Q_2$), alt çeyrek ($Q_1$) ve üst çeyreği ($Q_3$) bul:',
                  fields: [
                    { label: 'Q₁', answer: 13, tol: 0.05, hl: 'all', wrongHint: 'Alt yarı [10, 12, 14, 16] — ortadaki ikisinin ortalaması (12+14)/2 = 13.' },
                    { label: 'Q₂', answer: 18, tol: 0.05, hl: 'all', wrongHint: '9 sayının tam ortasındaki (5. sıradaki) sayı 18.' },
                    { label: 'Q₃', answer: 23, tol: 0.05, hl: 'all', wrongHint: 'Üst yarı [20, 22, 24, 42] — ortadaki ikisinin ortalaması (22+24)/2 = 23.' }
                  ],
                  okMsg: 'Doğru! Kutu 13 ile 23 arasında, ortanca çizgisi 18\'de.'
                },
                {
                  prompt: 'Çeyrekler açıklığı ($IQR = Q_3 - Q_1$) ve üst aykırı sınırını ($Q_3 + 1.5 \\cdot IQR$) hesapla:',
                  fields: [
                    { label: 'IQR', answer: 10, tol: 0.05, wrongHint: 'IQR = Q₃ − Q₁ = 23 − 13 = 10.' },
                    { label: 'Üst sınır', answer: 38, tol: 0.05, wrongHint: 'Üst sınır = Q₃ + 1.5 × IQR = 23 + 15 = 38.' }
                  ],
                  okMsg: 'Süper! 42 > 38 olduğu için 42 aykırı değerdir (ayrı nokta olarak çizilir).',
                  work: 'IQR = 23 - 13 = 10  |  Üst sınır = 23 + 1.5×10 = 38  →  42 > 38 (Aykırı!)'
                }
              ],
              verdict: 'Kutu [13, 23], Medyan = 18, Bıyıklar 10 ve 24\'e uzanır, 42 ayrı nokta (aykırı) olarak çizilir.'
            }
          },
          {
            tag: 'Grafik 4/5 · Serpilme',
            title: 'Serpilme Diyagramı (Scatter Plot) & r Yorumu',
            visual: 'mat-graph',
            graph: {
              kind: 'scatter',
              prompt: 'Regresyon veya korelasyon sorusunda "serpilme diyagramını çizip yorumlayın" denirse:',
              steps: [
                { text: 'Yatay eksene <strong>X (bağımsız)</strong>, dikey eksene <strong>Y (bağımlı)</strong> yazıp her $(x_i, y_i)$ çiftini nokta olarak koy. Noktalar sağa yukarı çıkıyorsa <strong>pozitif doğrusal ilişki ($r > 0$)</strong>.' },
                { text: 'Noktalar sağa aşağı iniyorsa <strong>negatif doğrusal ilişki ($r < 0$)</strong> — eğim $B$ de eksi çıkar.' },
                { text: 'Noktalar rastgele dağınıksa doğrusal ilişki yoktur ($r \\approx 0$). Sınavda regresyon doğrusu istenirse bulduğun $\\hat{Y} = A + BX$ doğrusunu iki noktadan geçirip noktaların üstüne çiz.' }
              ]
            }
          },
          {
            tag: 'Grafik 5/5 · Red Bölgesi',
            title: 'Hipotez Testi Red Bölgesi Çan Eğrisi Nasıl Çizilir?',
            visual: 'mat-graph',
            graph: {
              kind: 'bell',
              prompt: 'Her hipotez testi sorusunun sonuna bu basit çan eğrisini çizip tararsan hem hata yapmazsın hem tam puan alırsın:',
              steps: [
                { text: '<strong>Çift Kuyruk ($H_1: \\mu \\neq \\mu_0$):</strong> $\\alpha = 0.05$ iki uca bölünür ($\\alpha/2 = 0.025$). Hem sol ($-1.96$) hem sağ ($+1.96$) ucu tara. Hesapladığın $Z_H$ taralı alana düşerse <strong>$H_0$ RED</strong>!' },
                { text: '<strong>Sağ Kuyruk ($H_1: \\mu > \\mu_0$):</strong> "Büyük, artmış, fazla" diyorsa sadece sağ ucu ($+1.645$) tara. $Z_H > +1.645$ ise <strong>$H_0$ RED</strong>!' },
                { text: '<strong>Sol Kuyruk ($H_1: \\mu < \\mu_0$):</strong> "Küçük, azalmış, düşük" diyorsa sadece sol ucu ($-1.645$) tara. $Z_H < -1.645$ ise <strong>$H_0$ RED</strong>!' }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 3 — FORMÜL 1/8: STANDART HATA (σ/√n, S/√n) & Sp² (GİRİŞ + 5 SORU)
       * ===================================================================== */
      {
        lessonId: 'mat105-2-1',
        shortTitle: 'Formül 1/8',
        moduleLabel: 'Standart Hata & Sp²',
        scenes: [
          {
            tag: 'Formül Planı',
            title: 'Final Formül Kâğıdını Nasıl İşleyeceğiz?',
            visual: 'mat-intro',
            intro: {
              lead: 'Şimdi sınavda elinde olacak final formül kâğıdına geçiyoruz. Kâğıtta yukarıdan aşağıya 8 formül bloğu yer alır. Her bloğu aynı düzenli sırayla işleyeceğiz; bir konuyu bitirmeden diğerine geçmeyeceğiz.',
              fullSheet: true,
              points: [
                'Önce formülün kâğıttaki yerini ve hangi durumlarda kullanıldığını tam cümlelerle göreceğiz.',
                'İlk soruda sorudaki ipuçlarını işaretleyerek çözüm adımlarını birlikte izleyeceğiz.',
                'Sonraki 4 soruda verileri ve hesabı sen dolduracaksın; hata yaparsan sistem seni adım adım yönlendirecek.',
                'Yeni bir formülü bitirdiğinde o ana kadar öğrendiğin formüllerle kısa bir karma seçim yapıp bir sonraki bloğa geçeceğiz.'
              ]
            }
          },
          {
            tag: 'Tanıtım',
            title: 'Formül 1/8 — Standart Hata ve Birleştirilmiş Varyans (Sp²)',
            visual: 'mat-intro',
            intro: {
              name: 'Standart Hata & Sp²',
              lead: 'Kâğıdın en üstündeki bu blok, örneklem ortalamasının standart hatasını ve iki küçük grubun birleştirilmiş varyansını ($S_p^2$) hesaplamak için kullanılır. Soruda kitle standart sapması $\\sigma$ veriliyorsa $\\sigma/\\sqrt{n}$ formülüyle Z tablosuna, örneklem standart sapması $S$ veriliyorsa $S/\\sqrt{n}$ formülüyle t tablosuna gidilir.',
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              points: [
                '"Kitle standart sapması σ = 12 olan popülasyondan n = 36 örnek çekildiğinde standart hata kaçtır?"',
                '"Örneklem varyansı s² = 36 ve n = 9 iken örneklem ortalamasının standart hatasını bulunuz."',
                '"İki bağımsız küçük grubun varyansları verilmiş; birleştirilmiş varyans Sp² değerini hesaplayınız."'
              ]
            }
          },
          {
            tag: 'Soru 1/5 · Örnek',
            title: 'Örnek: Sorudan Standart Hatayı Çıkarma',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: '<mark data-hl="sig">Kitle standart sapması σ = 12</mark> olan bir popülasyondan <mark data-hl="n">n = 36</mark> büyüklüğünde rastgele örneklem çekiliyor. <mark data-hl="ask">Örneklem ortalamasının standart hatasını</mark> bulunuz.',
              steps: [
                {
                  highlights: ['sig', 'ask'],
                  text: 'Soruda <strong>"kitle standart sapması σ = 12"</strong> ve <strong>"standart hata"</strong> ifadelerini gördün → kitle σ bilindiği için Formül 1/8\'deki $\\sigma_{\\bar{X}}$ formülünü kullanacaksın.'
                },
                {
                  highlights: ['n'],
                  showSheet: true,
                  text: 'Kâğıdı aç, en üst sol satırdaki formülü gör: $\\sigma_{\\bar{X}} = \\dfrac{\\sigma}{\\sqrt{n}}$. Verilerimiz: $\\sigma = 12$, $n = 36$.'
                },
                {
                  highlights: ['sig', 'n'],
                  text: 'Sayıları yerine koyup hesapla:',
                  calc: 'σ_x̄ = 12 / √36 = 12 / 6 = 2.00',
                  verdict: 'Standart hata = 2.00 (kitle σ bilindiği için Z dağılımı kullanılır).'
                }
              ]
            }
          },
          {
            tag: 'Soru 2/5 · Sen Çöz',
            title: 'Sen Çöz: Kitle σ Verilince Standart Hata',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: '<mark data-hl="sig">Kitle standart sapması σ = 15</mark> olan bir kitleden <mark data-hl="n">n = 25</mark> birimlik örneklem seçiliyor. Örneklem ortalamasının standart hatasını ve kullanılacak tabloyu bulunuz.',
              tasks: [
                {
                  prompt: 'Verileri gir ve hangi tablonun kullanılacağını seç:',
                  fields: [
                    { label: 'σ', answer: 15, tol: 0.01, hl: 'sig', wrongHint: 'Kitle standart sapması σ = 15.' },
                    { label: 'n', answer: 25, tol: 0.01, hl: 'n', wrongHint: 'Örneklem sayısı n = 25.' }
                  ],
                  choice: { options: ['Z Tablosu', 't Tablosu'], answer: 'Z Tablosu', wrongHint: 'Kitle standart sapması σ verildiği için Z tablosu seçilir.' },
                  okMsg: 'Doğru! σ bilindiği için Z tablosu.'
                },
                {
                  prompt: 'Formülü uygula: $\\sigma_{\\bar{X}} = \\sigma / \\sqrt{n}$',
                  fields: [
                    { label: 'Standart Hata', answer: 3, tol: 0.02, wrongHint: '15 / √25 = 15 / 5 = 3.' }
                  ],
                  okMsg: 'Tam isabet!',
                  work: 'σ_x̄ = 15 / √25 = 15 / 5 = 3.00'
                }
              ],
              verdict: 'Standart hata = 3.00 (Z Tablosu).'
            }
          },
          {
            tag: 'Soru 3/5 · Sen Çöz',
            title: 'Sen Çöz: Varyans (s²) Tuzağı!',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'Kitle standart sapması bilinmiyor. <mark data-hl="n">n = 9</mark> kişilik bir örneklemin <mark data-hl="s2">varyansı s² = 36</mark> bulunmuştur. Örneklem ortalamasının standart hatasını ($S_{\\bar{X}}$) ve kullanılacak tabloyu bulunuz.',
              tasks: [
                {
                  prompt: 'Formüle girecek standart sapma $S$ ve örneklem $n$ değerlerini yaz:',
                  fields: [
                    {
                      label: 'S',
                      answer: 6,
                      tol: 0.01,
                      hl: 's2',
                      traps: [{ val: 36, msg: 'Dikkat! 36 varyanstır (s²). Formüle standart sapma S = √36 = 6 yazmalısın!' }],
                      wrongHint: 'Soruda varyans s² = 36 verilmiş, karekökünü al: S = √36 = 6.'
                    },
                    { label: 'n', answer: 9, tol: 0.01, hl: 'n', wrongHint: 'n = 9.' }
                  ],
                  choice: { options: ['Z Tablosu', 't Tablosu'], answer: 't Tablosu', wrongHint: 'Kitle σ bilinmiyor ve n = 9 < 30 → t Tablosu!' },
                  okMsg: 'Harika, varyans tuzağına düşmedin! S = 6 ve t Tablosu.'
                },
                {
                  prompt: 'Standart hatayı hesapla: $S_{\\bar{X}} = S / \\sqrt{n}$',
                  fields: [
                    { label: 'S_x̄', answer: 2, tol: 0.02, traps: [{ val: 12, msg: '36/3 yapmışsın — paya S = 6 koymalısın: 6 / √9 = 2.' }], wrongHint: '6 / √9 = 6 / 3 = 2.' }
                  ],
                  okMsg: 'Doğru!',
                  work: 'S = √36 = 6  |  S_x̄ = 6 / √9 = 6 / 3 = 2.00'
                }
              ],
              verdict: 'S_x̄ = 2.00 ve t Tablosu (sd = n − 1 = 8) kullanılır.'
            }
          },
          {
            tag: 'Soru 4/5 · Sen Çöz',
            title: 'Sen Çöz: Birleştirilmiş Varyans (Sp²)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'İki bağımsız örneklem: 1. grupta <mark data-hl="g1">n₁ = 10, s₁² = 20</mark>; 2. grupta <mark data-hl="g2">n₂ = 8, s₂² = 12</mark>. Kitle varyansları eşit kabul edildiğine göre birleştirilmiş varyansı ($S_p^2$) bulunuz.',
              tasks: [
                {
                  prompt: 'Payda olan serbestlik derecesini ($n_1 + n_2 - 2$) hesapla:',
                  formula: '$S_p^2 = \\dfrac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2}$',
                  fields: [
                    { label: 'sd = n₁+n₂−2', answer: 16, tol: 0.01, hl: 'g1', traps: [{ val: 18, msg: '2 çıkarmayı unuttun! n₁ + n₂ − 2 = 10 + 8 − 2 = 16.' }], wrongHint: '10 + 8 − 2 = 16.' }
                  ],
                  okMsg: 'Doğru! Payda 16.'
                },
                {
                  prompt: 'Şimdi $S_p^2$ değerini hesapla:',
                  fields: [
                    { label: 'Sp²', answer: 16.5, tol: 0.05, wrongHint: '[(10−1)×20 + (8−1)×12] / 16 = (180 + 84) / 16 = 264 / 16 = 16.5.' }
                  ],
                  okMsg: 'Kusursuz!',
                  work: 'Sp² = (9×20 + 7×12) / (10 + 8 - 2) = (180 + 84) / 16 = 264 / 16 = 16.5'
                }
              ],
              verdict: 'Birleştirilmiş varyans Sp² = 16.5 (sd = 16).'
            }
          },
          {
            tag: 'Soru 5/5 · Sen Çöz',
            title: 'Sen Çöz: Sp² (Standart Sapma s Verilirse Karesini Al!)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: '1. grupta <mark data-hl="g1">n₁ = 6 ve standart sapma s₁ = 4</mark>; 2. grupta <mark data-hl="g2">n₂ = 6 ve standart sapma s₂ = 2</mark>. Birleştirilmiş varyansı ($S_p^2$) hesaplayınız.',
              tasks: [
                {
                  prompt: 'Formülde $S_1^2$ ve $S_2^2$ (kareleri!) kullanılır. Önce karelerini yaz:',
                  fields: [
                    { label: 's₁²', answer: 16, tol: 0.01, hl: 'g1', traps: [{ val: 4, msg: '4 standart sapmadır (s₁) — karesini al: 4² = 16!' }], wrongHint: 's₁ = 4 → s₁² = 16.' },
                    { label: 's₂²', answer: 4, tol: 0.01, hl: 'g2', traps: [{ val: 2, msg: '2 standart sapmadır (s₂) — karesini al: 2² = 4!' }], wrongHint: 's₂ = 2 → s₂² = 4.' }
                  ],
                  okMsg: 'Doğru! s₁² = 16, s₂² = 4.'
                },
                {
                  prompt: '$S_p^2$ değerini hesapla:',
                  fields: [
                    { label: 'Sp²', answer: 10, tol: 0.05, wrongHint: '(5×16 + 5×4) / (6+6−2) = (80 + 20) / 10 = 10.' }
                  ],
                  okMsg: 'Mükemmel — Formül 1/8 tamamen oturdu!',
                  work: 'Sp² = (5×16 + 5×4) / (6 + 6 - 2) = 100 / 10 = 10'
                }
              ],
              verdict: 'Sp² = 10 (s verildiğinde mutlaka karesini alıp formüle koy!).'
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 4 — FORMÜL 2/8: TEK ÖRNEKLEM HİPOTEZ TESTİ (GİRİŞ + 5 SORU)
       * ===================================================================== */
      {
        lessonId: 'mat105-3-1',
        shortTitle: 'Formül 2/8',
        moduleLabel: 'Tek Örneklem Testi',
        scenes: [
          {
            tag: 'Tanıtım',
            title: 'Formül 2/8 — Tek Örneklem Hipotez Testleri (Z_H, t_H ve Oran)',
            visual: 'mat-intro',
            intro: {
              name: 'Tek Örneklem Hipotez Testi',
              lead: 'Kâğıttaki bu satır, elimizde tek bir grup varken bu grubun ortalamasının veya oranının iddia edilen bir değere ($\\mu_0$ ya da $P_0$) eşit olup olmadığını sınamak için kullanılır. Kitle $\\sigma$ biliniyorsa soldaki $Z_H$, bilinmiyorsa ortadaki $t_H$ ($sd = n - 1$), soru yüzde ya da oran soruyorsa sağdaki oran $Z_H$ formülü uygulanır.',
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              points: [
                '"Kitle standart sapması σ = 15 iken 36 öğrencinin ortalaması 85 çıktı; kitle ortalaması 80\'den farklı mıdır?"',
                '"16 örneklemin ortalaması 3.2 ve varyansı s² = 0.64 bulundu; ortalama 3.0\'ten farklı mıdır?"',
                '"100 seçmenden 60\'ı evet dedi; destek oranının %50\'den farklı olup olmadığını test ediniz."'
              ]
            }
          },
          {
            tag: 'Soru 1/5 · Örnek',
            title: 'Örnek: Tek Örneklem Z Testi (Çift Kuyruk)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: '<mark data-hl="sig">Kitle standart sapması σ = 15</mark> olan bir sınavda <mark data-hl="n">n = 36</mark> öğrencinin <mark data-hl="xbar">ortalaması x̄ = 85</mark> çıkmıştır. <mark data-hl="h1">Kitle ortalamasının μ₀ = 80\'den farklı olup olmadığını</mark> $\\alpha = 0.05$ anlamlılık düzeyinde test ediniz.',
              steps: [
                {
                  highlights: ['sig', 'h1'],
                  text: 'Soruda tek bir grup var, <strong>"kitle standart sapması σ = 15"</strong> verilmiş ve <strong>"80\'den farklı mı"</strong> (çift yönlü: $H_1: \\mu \\neq 80$) diye soruyor → Tek örneklem <strong>Z testi</strong>!'
                },
                {
                  highlights: ['n', 'xbar'],
                  showSheet: true,
                  text: 'Kâğıdı aç, Formül 2/8\'in en soluna bak: $Z_H = \\dfrac{\\bar{X} - \\mu_0}{\\sigma / \\sqrt{n}}$. Veriler: $\\bar{X} = 85$, $\\mu_0 = 80$, $\\sigma = 15$, $n = 36$.'
                },
                {
                  highlights: ['sig', 'n', 'xbar'],
                  text: 'Hipotezler $H_0: \\mu = 80$, $H_1: \\mu \\neq 80$. Sayıları yerine koy:',
                  calc: 'Z_H = (85 - 80) / (15 / √36) = 5 / 2.5 = 2.00'
                },
                {
                  highlights: ['h1'],
                  text: 'Çift kuyruk ($\\neq$) olduğu için $\\alpha/2 = 0.025$ kritik değerine bakılır:',
                  table: 'Z tablosu, α = 0.05 çift kuyruk → ±1.96',
                  verdict: '|2.00| > 1.96 → H₀ RED! Kitle ortalaması %95 güvenle 80\'den istatistiksel olarak farklıdır.'
                }
              ]
            }
          },
          {
            tag: 'Soru 2/5 · Sen Çöz',
            title: 'Sen Çöz: Tek Örneklem Z Testi (Sol Kuyruk)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir kargonun teslimat süresinin <mark data-hl="sig">kitle standart sapması σ = 10</mark> saattir. <mark data-hl="n">n = 25</mark> pakette <mark data-hl="xbar">ortalama x̄ = 47</mark> saat ölçülmüştür. Sürenin <mark data-hl="mu0">50 saatten az</mark> olduğunu $\\alpha = 0.05$ düzeyinde test ediniz ($Z_{0.05} = -1.645$).',
              tasks: [
                {
                  prompt: 'Sorudan verileri çıkar ve kuyruk yönünü seç:',
                  fields: [
                    { label: 'x̄', answer: 47, tol: 0.01, hl: 'xbar', wrongHint: 'Örneklem ortalaması x̄ = 47.' },
                    { label: 'μ₀', answer: 50, tol: 0.01, hl: 'mu0', wrongHint: 'İddia edilen değer μ₀ = 50.' },
                    { label: 'σ', answer: 10, tol: 0.01, hl: 'sig', wrongHint: 'σ = 10.' },
                    { label: 'n', answer: 25, tol: 0.01, hl: 'n', wrongHint: 'n = 25.' }
                  ],
                  choice: { options: ['Sol kuyruk (<)', 'Çift kuyruk (≠)', 'Sağ kuyruk (>)'], answer: 'Sol kuyruk (<)', wrongHint: '"50 saatten az" ifadesi sol kuyruktur (H₁: μ < 50).' },
                  okMsg: 'Doğru! H₀: μ = 50, H₁: μ < 50 (sol kuyruk).'
                },
                {
                  prompt: 'Test istatistiği $Z_H$\'yi hesapla:',
                  formula: '$Z_H = \\dfrac{\\bar{X} - \\mu_0}{\\sigma / \\sqrt{n}}$',
                  fields: [
                    { label: 'Z_H', answer: -1.5, tol: 0.03, traps: [{ val: 1.5, msg: 'İşarete dikkat! x̄ − μ₀ = 47 − 50 = −3, yani Z_H = −1.50 (eksi!).' }], wrongHint: '(47 − 50) / (10 / √25) = −3 / 2 = −1.50.' }
                  ],
                  okMsg: 'Doğru! Z_H = −1.50.',
                  work: 'Z_H = (47 - 50) / (10 / √25) = -3 / 2 = -1.50'
                },
                {
                  prompt: 'Sol kuyruk kritik değeri $Z_{0.05} = -1.645$. $Z_H = -1.50$ için kararın ne?',
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: 'Sol kuyrukta red için Z_H < −1.645 olmalı; −1.50 daha sağda (kabul bölgesinde) kalır!' },
                  okMsg: 'Tam doğru! −1.50 > −1.645 olduğu için kabul bölgesinde kalır.'
                }
              ],
              verdict: 'Z_H = −1.50 > −1.645 → H₀ REDDEDİLEMEZ. Sürenin 50 saatten az olduğuna dair yeterli kanıt yoktur.'
            }
          },
          {
            tag: 'Soru 3/5 · Sen Çöz',
            title: 'Sen Çöz: Tek Örneklem t Testi (s² Tuzağı!)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Kitle varyansı bilinmiyor. <mark data-hl="n">n = 16</mark> örneklemin <mark data-hl="xbar">ortalaması x̄ = 3.2</mark> ve <mark data-hl="s2">örneklem varyansı s² = 0.64</mark> bulunmuştur. Ortalamanın <mark data-hl="mu0">μ₀ = 3.0\'ten farklı</mark> olup olmadığını $\\alpha = 0.05$ düzeyinde test ediniz ($t_{0.025, 15} = 2.131$).',
              tasks: [
                {
                  prompt: 'Formüle girecek $s$ (dikkat: $s^2$ değil!) ve serbestlik derecesi $sd = n - 1$ değerlerini gir:',
                  fields: [
                    { label: 's', answer: 0.8, tol: 0.01, hl: 's2', traps: [{ val: 0.64, msg: '0.64 varyanstır (s²)! Formüle s = √0.64 = 0.80 yazmalısın.' }], wrongHint: 's = √0.64 = 0.80.' },
                    { label: 'sd (n−1)', answer: 15, tol: 0.01, hl: 'n', traps: [{ val: 16, msg: 'sd = n − 1 = 16 − 1 = 15.' }], wrongHint: 'sd = n − 1 = 15.' }
                  ],
                  okMsg: 'Tuzak geçildi! s = 0.80, sd = 15.'
                },
                {
                  prompt: '$t_H$ değerini hesapla:',
                  formula: '$t_H = \\dfrac{\\bar{X} - \\mu_0}{s / \\sqrt{n}}$',
                  fields: [
                    { label: 't_H', answer: 1.0, tol: 0.03, wrongHint: '(3.2 − 3.0) / (0.8 / √16) = 0.2 / 0.2 = 1.00.' }
                  ],
                  okMsg: 'Doğru! t_H = 1.00.',
                  work: 's = √0.64 = 0.80  |  t_H = (3.2 - 3.0) / (0.80 / 4) = 0.20 / 0.20 = 1.00'
                },
                {
                  prompt: 'Tablo değeri $t_{0.025, 15} = \\pm 2.131$. $t_H = 1.00$ için karar:',
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: '|1.00| < 2.131 olduğu için H₀ reddedilemez.' },
                  okMsg: 'Aynen öyle!'
                }
              ],
              verdict: '|t_H| = 1.00 < 2.131 → H₀ REDDEDİLEMEZ. Ortalama 3.0\'ten istatistiksel olarak farklı değildir.'
            }
          },
          {
            tag: 'Soru 4/5 · Sen Çöz',
            title: 'Sen Çöz: Ham Veriden Tek Örneklem t Testi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir makineden alınan 5 ölçüm: <mark data-hl="raw">10, 12, 14, 16, 18</mark>. Kitle ortalamasının <mark data-hl="mu0">10\'dan büyük</mark> olduğunu $\\alpha = 0.05$ düzeyinde test ediniz ($t_{0.05, 4} = 2.132$).',
              tasks: [
                {
                  prompt: 'Önce ham veriden $\\bar{x}$ ve $s^2$ (payda $n - 1 = 4$!) değerlerini bul:',
                  formula: '$s^2 = \\dfrac{\\sum x^2 - (\\sum x)^2 / n}{n - 1}$',
                  fields: [
                    { label: 'x̄', answer: 14, tol: 0.02, hl: 'raw', wrongHint: '(10+12+14+16+18) / 5 = 70 / 5 = 14.' },
                    { label: 's²', answer: 10, tol: 0.05, hl: 'raw', traps: [{ val: 8, msg: '5\'e (n\'ye) bölmüşsün! Örneklem varyansında payda n − 1 = 4 olmalıdır: 40/4 = 10.' }], wrongHint: 'Sapmalar: −4, −2, 0, +2, +4 → kareler toplamı 40 → 40 / 4 = 10.' }
                  ],
                  okMsg: 'Doğru! x̄ = 14, s² = 10 → s = √10 = 3.1623.',
                  work: 'x̄ = 70/5 = 14  |  s² = (16+4+0+4+16)/4 = 10  |  s = √10 = 3.1623'
                },
                {
                  prompt: 'Şimdi $t_H$\'yi hesapla ($n = 5, \\mu_0 = 10$):',
                  fields: [
                    { label: 't_H', answer: 2.83, tol: 0.05, wrongHint: '(14 − 10) / (3.1623 / √5) = 4 / 1.4142 = 2.83.' }
                  ],
                  okMsg: 'Harika! t_H = 2.83.',
                  work: 't_H = (14 - 10) / (3.1623 / √5) = 4 / 1.4142 = 2.8284'
                },
                {
                  prompt: 'Sağ kuyruk tablo değeri $t_{0.05, 4} = 2.132$. Kararın:',
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '2.83 > 2.132 → red bölgesinde (H₀ RED)!' },
                  okMsg: 'Süper!'
                }
              ],
              verdict: 't_H = 2.83 > 2.132 → H₀ RED! Kitle ortalaması 10\'dan anlamlı düzeyde büyüktür.'
            }
          },
          {
            tag: 'Soru 5/5 · Sen Çöz',
            title: 'Sen Çöz: Tek Oran Z Testi (Paydada P₀!)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir anket firması seçmenlerin <mark data-hl="p0">%50\'sinin</mark> projeyi desteklediğini iddia ediyor. <mark data-hl="n">n = 100</mark> kişiden <mark data-hl="x">60 kişi</mark> desteklediğini söylüyor. Destek oranının %50\'den farklı olup olmadığını $\\alpha = 0.05$ düzeyinde test ediniz ($Z_{0.025} = 1.96$).',
              tasks: [
                {
                  prompt: 'Örneklem oranı $\\hat{p} = x/n$ ve iddia edilen $P_0$ değerlerini ondalık yaz:',
                  fields: [
                    { label: 'p̂', answer: 0.6, tol: 0.01, hl: 'x', wrongHint: '60 / 100 = 0.60.' },
                    { label: 'P₀', answer: 0.5, tol: 0.01, hl: 'p0', wrongHint: '%50 = 0.50.' }
                  ],
                  okMsg: 'Doğru! Paydada p̂ değil P₀ = 0.50 kullanılır.'
                },
                {
                  prompt: 'Oran test istatistiği $Z_H$\'yi hesapla:',
                  formula: '$Z_H = \\dfrac{\\hat{p} - P_0}{\\sqrt{P_0(1 - P_0)/n}}$',
                  fields: [
                    { label: 'Z_H', answer: 2.0, tol: 0.04, wrongHint: '(0.60 − 0.50) / √(0.50×0.50 / 100) = 0.10 / 0.05 = 2.00.' }
                  ],
                  okMsg: 'Tam isabet! Z_H = 2.00.',
                  work: 'Z_H = (0.60 - 0.50) / √(0.50×0.50 / 100) = 0.10 / 0.05 = 2.00'
                },
                {
                  prompt: 'Çift kuyruk kritik değer $\\pm 1.96$. Kararın:',
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|2.00| > 1.96 → H₀ RED!' },
                  okMsg: 'Formül 2/8 tamamlandı!'
                }
              ],
              verdict: '|Z_H| = 2.00 > 1.96 → H₀ RED! Destek oranı %50\'den anlamlı biçimde farklıdır.'
            }
          },
          {
            tag: 'Karma (1–2/8)',
            title: 'Karma Kontrol: 1/8 ve 2/8 Arasından Hangisi?',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · Standart Hata / Sp²', '2/8 · Tek Örneklem Z / t / Oran'],
              items: [
                { prompt: 'n₁ = 10, s₁² = 18 ve n₂ = 12, s₂² = 14 için birleştirilmiş varyans Sp² kaçtır?', answer: '1/8 · Standart Hata / Sp²', hint: 'Sadece Sp² isteniyor → Formül 1/8.', sheetBox: BOX.f1, zoomImg: IMG.f1 },
                { prompt: 'n = 16 örneklemin ortalaması x̄ = 42, s = 6. Ortalamanın 40\'tan büyük olduğunu α = 0.05 ile test ediniz.', answer: '2/8 · Tek Örneklem Z / t / Oran', hint: 'Tek grup + hipotez testi (σ bilinmiyor) → Formül 2/8 (t_H).', sheetBox: BOX.f2, zoomImg: IMG.f2 },
                { prompt: 'Kitle σ = 20, n = 25 için örneklem ortalamasının standart hatasını bulunuz.', answer: '1/8 · Standart Hata / Sp²', hint: 'Sadece standart hata σ/√n soruluyor → Formül 1/8.', sheetBox: BOX.f1, zoomImg: IMG.f1 },
                { prompt: '100 seçmenden 58\'i evet dedi. Destek oranının %50\'den farklı olup olmadığını test ediniz.', answer: '2/8 · Tek Örneklem Z / t / Oran', hint: 'Tek örneklem oran testi (paydada P₀) → Formül 2/8.', sheetBox: BOX.f2, zoomImg: IMG.f2 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 5 — FORMÜL 3/8: İKİ ÖRNEKLEM TESTLERİ (GİRİŞ + 5 SORU)
       * ===================================================================== */
      {
        lessonId: 'mat105-3-2',
        shortTitle: 'Formül 3/8',
        moduleLabel: 'İki Örneklem Testi',
        scenes: [
          {
            tag: 'Tanıtım',
            title: 'Formül 3/8 — İki Örneklem Ortalaması (Bağımsız Z / t ve Bağımlı D̄)',
            visual: 'mat-intro',
            intro: {
              name: 'İki Örneklem Testleri',
              lead: 'Kâğıttaki bu blok, iki farklı grubun ortalamalarını karşılaştırırken veya aynı kişilerin öncesi ve sonrası ölçümlerini sınarken kullanılır. İki bağımsız grupta kitle $\\sigma$ biliniyorsa $Z_H$, bilinmiyorsa $S_p^2$ ile $t_H$ ($sd = n_1 + n_2 - 2$), aynı kişilerin farkı verilmişse alttaki bağımlı $\\bar{D}$ testi ($sd = n - 1$) seçilir.',
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              points: [
                '"A ve B fabrikalarından çekilen iki bağımsız örneklemin ortalamaları arasında anlamlı fark var mıdır?"',
                '"Kitle varyansları bilinmeyen 10\'ar kişilik iki grubun ortalamaları farklı mıdır?"',
                '"Aynı 9 öğrencinin kurs öncesi ve sonrası puan farklarına göre kurs etkili olmuş mudur?"'
              ]
            }
          },
          {
            tag: 'Soru 1/5 · Örnek',
            title: 'Örnek: İki Bağımsız Grup Z Testi',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<mark data-hl="g1">A grubu: n₁ = 40, x̄₁ = 78, σ₁² = 64</mark>. <mark data-hl="g2">B grubu: n₂ = 50, x̄₂ = 74, σ₂² = 45</mark>. <mark data-hl="ask">İki grubun kitle ortalamalarının farklı olup olmadığını</mark> $\\alpha = 0.05$ düzeyinde test ediniz.',
              steps: [
                {
                  highlights: ['g1', 'g2', 'ask'],
                  text: 'Soruda <strong>iki bağımsız grup</strong> var, ikisinin de kitle varyansları ($\\sigma_1^2, \\sigma_2^2$) biliniyor ve <strong>"farklı mı"</strong> diyor → İki bağımsız örneklem <strong>Z testi</strong> ($H_1: \\mu_1 \\neq \\mu_2$).'
                },
                {
                  highlights: ['g1', 'g2'],
                  showSheet: true,
                  text: 'Kâğıdı aç, Formül 3/8 üst sol satır: $Z_H = \\dfrac{(\\bar{X}_1 - \\bar{X}_2) - 0}{\\sqrt{\\sigma_1^2/n_1 + \\sigma_2^2/n_2}}$. Dikkat: Soruda doğrudan kareleri ($\\sigma_1^2=64, \\sigma_2^2=45$) verilmiş — tekrar kare alma!'
                },
                {
                  highlights: ['g1', 'g2'],
                  text: 'Sayıları yerine koyup hesapla:',
                  calc: 'SE = √(64/40 + 45/50) = √(1.6 + 0.9) = √2.5 = 1.5811\nZ_H = (78 - 74) / 1.5811 = 4 / 1.5811 = 2.53'
                },
                {
                  highlights: ['ask'],
                  text: 'Çift kuyruk kritik değeriyle karşılaştır:',
                  table: 'Z tablosu, α = 0.05 çift kuyruk → ±1.96',
                  verdict: '|2.53| > 1.96 → H₀ RED! İki grubun ortalamaları arasında anlamlı fark vardır.'
                }
              ]
            }
          },
          {
            tag: 'Soru 2/5 · Sen Çöz',
            title: 'Sen Çöz: İki Bağımsız Grup Z Testi (σ vs σ² Dikkat!)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '1. fabrika: <mark data-hl="g1">n₁ = 25, x̄₁ = 86, kitle standart sapması σ₁ = 10</mark>. 2. fabrika: <mark data-hl="g2">n₂ = 20, x̄₂ = 80, kitle varyansı σ₂² = 100</mark>. Ortalamalar farklı mıdır? ($\\alpha = 0.05, Z_{0.025} = 1.96$)',
              tasks: [
                {
                  prompt: 'Paydadaki standart hatayı $\\sqrt{\\sigma_1^2/n_1 + \\sigma_2^2/n_2}$ hesapla (1. grupta $\\sigma_1 = 10$, karesini al!):',
                  fields: [
                    { label: 'SE', answer: 3, tol: 0.03, hl: 'g1', wrongHint: 'σ₁²/n₁ = 100/25 = 4, σ₂²/n₂ = 100/20 = 5 → √(4 + 5) = √9 = 3.' }
                  ],
                  okMsg: 'Harika! SE = √(4 + 5) = 3.',
                  work: 'SE = √(10²/25 + 100/20) = √(4 + 5) = √9 = 3.00'
                },
                {
                  prompt: '$Z_H$ değerini hesapla ve kararını ver:',
                  fields: [
                    { label: 'Z_H', answer: 2, tol: 0.03, wrongHint: '(86 − 80) / 3 = 6 / 3 = 2.00.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|2.00| > 1.96 → H₀ RED.' },
                  okMsg: 'Doğru! Z_H = 2.00 > 1.96 → H₀ RED.',
                  work: 'Z_H = (86 - 80) / 3 = 2.00 > 1.96 → H₀ RED'
                }
              ],
              verdict: 'Z_H = 2.00 > 1.96 → H₀ RED! İki fabrikanın ortalamaları anlamlı şekilde farklıdır.'
            }
          },
          {
            tag: 'Soru 3/5 · Sen Çöz',
            title: 'Sen Çöz: İki Bağımsız Küçük Grup t Testi (Sp² ile)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'Kitle varyansları bilinmiyor (eşit varsayılıyor). <mark data-hl="g1">Grup 1: n₁ = 10, x̄₁ = 25, s₁² = 12</mark>. <mark data-hl="g2">Grup 2: n₂ = 10, x̄₂ = 21, s₂² = 8</mark>. İki ortalama farklı mı? ($\\alpha = 0.05, t_{0.025, 18} = 2.101$)',
              tasks: [
                {
                  prompt: 'Önce Formül 1/8\'den birleştirilmiş varyansı ($S_p^2$) bul:',
                  formula: '$S_p^2 = \\dfrac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}$',
                  fields: [
                    { label: 'Sp²', answer: 10, tol: 0.05, hl: 'g1', wrongHint: '(9×12 + 9×8) / 18 = (108 + 72) / 18 = 180 / 18 = 10.' }
                  ],
                  okMsg: 'Doğru! Sp² = 10.',
                  work: 'Sp² = (9×12 + 9×8) / (10 + 10 - 2) = 180 / 18 = 10'
                },
                {
                  prompt: 'Şimdi Formül 3/8\'den $t_H$\'yi hesapla ve karar ver:',
                  formula: '$t_H = \\dfrac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{S_p^2 (1/n_1 + 1/n_2)}}$',
                  fields: [
                    { label: 't_H', answer: 2.83, tol: 0.05, wrongHint: 'SE = √(10×(0.1+0.1)) = √2 = 1.4142 → t_H = (25 − 21) / 1.4142 = 2.83.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|2.83| > 2.101 → H₀ RED.' },
                  okMsg: 'Mükemmel! t_H = 2.83 > 2.101 → H₀ RED.',
                  work: 'SE = √(10 × (1/10 + 1/10)) = √2 = 1.4142  |  t_H = 4 / 1.4142 = 2.83'
                }
              ],
              verdict: 't_H = 2.83 > 2.101 → H₀ RED! İki grubun ortalamaları anlamlı olarak farklıdır.'
            }
          },
          {
            tag: 'Soru 4/5 · Sen Çöz',
            title: 'Sen Çöz: Bağımlı (Eşleştirilmiş) Örneklem D̄ t-Testi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<mark data-hl="dep">Aynı n = 9 öğrencinin</mark> kurs öncesi ve sonrası puan farkları alınmış: <mark data-hl="dbar">ortalama fark D̄ = 3</mark> ve <mark data-hl="sd">farkların standart sapması s_D = 4.5</mark>. Kursun puanları artırdığını $\\alpha = 0.05$ düzeyinde test ediniz ($t_{0.05, 8} = 1.860$).',
              tasks: [
                {
                  prompt: '"Aynı 9 öğrenci" dendiği için hangi test ve hangi serbestlik derecesi ($sd$)?',
                  fields: [
                    { label: 'sd', answer: 8, tol: 0.01, hl: 'dep', traps: [{ val: 16, msg: 'Bağımlı örneklemde tek bir fark dizisi vardır: sd = n − 1 = 9 − 1 = 8!' }], wrongHint: 'sd = n − 1 = 8.' }
                  ],
                  choice: { options: ['Bağımlı t-Testi (D̄)', 'İki Bağımsız t-Testi'], answer: 'Bağımlı t-Testi (D̄)', wrongHint: 'Aynı kişilerin öncesi/sonrası = Bağımlı (eşleştirilmiş) t-Testi!' },
                  okMsg: 'Doğru! Bağımlı t-testi, sd = 8.'
                },
                {
                  prompt: '$t_H = \\bar{D} / (s_D / \\sqrt{n})$ hesapla ve kararını seç:',
                  fields: [
                    { label: 't_H', answer: 2, tol: 0.03, hl: 'dbar', wrongHint: '3 / (4.5 / √9) = 3 / 1.5 = 2.00.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: 'Sağ kuyruk: 2.00 > 1.860 → H₀ RED.' },
                  okMsg: 'Tam puan!',
                  work: 't_H = 3 / (4.5 / √9) = 3 / 1.5 = 2.00 > 1.860 → H₀ RED'
                }
              ],
              verdict: 't_H = 2.00 > 1.860 → H₀ RED! Kurs öğrenci puanlarını anlamlı biçimde artırmıştır.'
            }
          },
          {
            tag: 'Soru 5/5 · Sen Çöz',
            title: 'Sen Çöz: Öncesi/Sonrası Ham Farklardan Bağımlı t-Testi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'Aynı 4 hastanın ilaç sonrası − öncesi değişimleri: <mark data-hl="d">d = {0, 4, 4, 4}</mark>. İlacın pozitif etki ($\\mu_D > 0$) yaptığını $\\alpha = 0.05$ düzeyinde test ediniz ($t_{0.05, 3} = 2.353$).',
              tasks: [
                {
                  prompt: 'Fark dizisi {0, 4, 4, 4} için $\\bar{D}$ ve $s_D$ değerlerini bul:',
                  fields: [
                    { label: 'D̄', answer: 3, tol: 0.02, hl: 'd', wrongHint: '(0 + 4 + 4 + 4) / 4 = 12 / 4 = 3.' },
                    { label: 's_D', answer: 2, tol: 0.03, hl: 'd', traps: [{ val: 4, msg: '4 varyans (s_D²)! Karekökünü al: s_D = √4 = 2.' }], wrongHint: 's_D² = [(0−3)² + 3×(4−3)²] / 3 = (9+3)/3 = 4 → s_D = 2.' }
                  ],
                  okMsg: 'Süper! D̄ = 3, s_D = 2.',
                  work: 'D̄ = 12/4 = 3  |  s_D² = (9 + 1 + 1 + 1)/3 = 4  |  s_D = 2'
                },
                {
                  prompt: '$t_H$ değerini hesapla ve kararını ver:',
                  fields: [
                    { label: 't_H', answer: 3, tol: 0.03, wrongHint: '3 / (2 / √4) = 3 / 1 = 3.00.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '3.00 > 2.353 → H₀ RED!' },
                  okMsg: 'Formül 3/8 tamamen cepte!',
                  work: 't_H = 3 / (2 / √4) = 3.00 > 2.353 → H₀ RED'
                }
              ],
              verdict: 't_H = 3.00 > 2.353 → H₀ RED! İlaç anlamlı bir pozitif değişim sağlamıştır.'
            }
          },
          {
            tag: 'Karma (1–3/8)',
            title: 'Karma Kontrol: 1/8 – 3/8 Arasından Hangisi?',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · Standart Hata / Sp²', '2/8 · Tek Örneklem', '3/8 · İki Örneklem (Z / t / D̄)'],
              items: [
                { prompt: 'Aynı 12 hastanın diyet öncesi ve sonrası kilo farkları ölçüldü. Diyetin kilo verdirdiğini test ediniz.', answer: '3/8 · İki Örneklem (Z / t / D̄)', hint: '"Aynı kişiler öncesi/sonrası" → Bağımlı D̄ testi (Formül 3/8).', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: 'Kitle σ = 8 bilinirken n = 64 ürünün ortalama ağırlığı 502 g. Ortalamanın 500 g\'den farklı olduğunu test ediniz.', answer: '2/8 · Tek Örneklem', hint: 'Tek grup + kitle σ biliniyor → Tek Örneklem Z_H (Formül 2/8).', sheetBox: BOX.f2, zoomImg: IMG.f2 },
                { prompt: 'İki farklı fabrikadan alınan n₁=40 ve n₂=50 ürünün ortalama ömürleri arasında fark var mıdır? (σ₁, σ₂ biliniyor)', answer: '3/8 · İki Örneklem (Z / t / D̄)', hint: 'İki bağımsız grup ortalaması karşılaştırması → Formül 3/8.', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: 's² = 49 ve n = 7 iken örneklem ortalamasının standart hatasını (S_x̄) bulunuz.', answer: '1/8 · Standart Hata / Sp²', hint: 'Sadece S/√n = 7/√7 isteniyor → Formül 1/8.', sheetBox: BOX.f1, zoomImg: IMG.f1 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 6 — FORMÜL 4/8: İKİ ORAN TESTİ (GİRİŞ + 5 SORU)
       * ===================================================================== */
      {
        lessonId: 'mat105-3-2',
        shortTitle: 'Formül 4/8',
        moduleLabel: 'İki Oran Testi',
        scenes: [
          {
            tag: 'Tanıtım',
            title: 'Formül 4/8 — İki Kitle Oranı Karşılaştırma (Z_H & p̄)',
            visual: 'mat-intro',
            intro: {
              name: 'İki Oran Testi',
              lead: 'Kâğıttaki bu formül, iki ayrı gruptaki başarı oranlarını veya yüzdelerini karşılaştırmak için kullanılır. Kâğıtta paydada yer alan birleştirilmiş oran $\\bar{p}$ değeri iki grubun başarı sayıları toplanarak $\\bar{p} = (X_1 + X_2)/(n_1 + n_2)$ şeklinde ayrıca hesaplanır ve daima Z tablosu ile test edilir.',
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              points: [
                '"A ilacında 100 hastadan 60\'ı, B ilacında 100 hastadan 40\'ı iyileşti; iyileşme oranları farklı mıdır?"',
                '"Gündüz vardiyasında %50, gece vardiyasında %40 olan kalite oranları arasında fark var mıdır?"'
              ]
            }
          },
          {
            tag: 'Soru 1/5 · Örnek',
            title: 'Örnek: İki Oran Z Testi',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">A ilacında 100 hastadan 60\'ı</mark>, <mark data-hl="g2">B ilacında 100 hastadan 40\'ı</mark> iyileşmiştir. <mark data-hl="ask">İki ilacın iyileşme oranlarının farklı olup olmadığını</mark> $\\alpha = 0.05$ düzeyinde test ediniz.',
              steps: [
                {
                  highlights: ['g1', 'g2', 'ask'],
                  text: 'İki ayrı grup ve her grupta <strong>başarı sayısı / toplam kişi</strong> verilmiş → <strong>İki Oran Z Testi</strong>! ($p_1 = 0.60$, $p_2 = 0.40$).'
                },
                {
                  highlights: ['g1', 'g2'],
                  showSheet: true,
                  text: 'Kâğıtta Formül 4/8\'i aç: paydada $\\bar{p}$ (birleştirilmiş oran) yazar. Önce $\\bar{p} = (X_1 + X_2)/(n_1 + n_2)$ değerini hesaplayıp $Z_H$ formülüne koyacağız.'
                },
                {
                  highlights: ['g1', 'g2'],
                  text: 'Sayıları yerine koy:',
                  calc: 'p̄ = (60 + 40) / (100 + 100) = 100 / 200 = 0.50\nSE = √(0.50 × 0.50 × (1/100 + 1/100)) = √0.005 = 0.0707\nZ_H = (0.60 - 0.40) / 0.0707 = 2.83'
                },
                {
                  highlights: ['ask'],
                  text: 'Çift kuyruk Z kritik değeriyle karşılaştır:',
                  table: 'Z tablosu, α = 0.05 çift kuyruk → ±1.96',
                  verdict: '|2.83| > 1.96 → H₀ RED! İki ilacın iyileşme oranları anlamlı olarak farklıdır.'
                }
              ]
            }
          },
          {
            tag: 'Soru 2/5 · Sen Çöz',
            title: 'Sen Çöz: İki Oran Z Testi (n₁ = n₂ = 50)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">Kadınların 50\'sinden 35\'i</mark>, <mark data-hl="g2">erkeklerin 50\'sinden 25\'i</mark> yeni tasarımı beğenmiştir. Beğenme oranları farklı mı? ($\\alpha = 0.05, Z_{0.025} = 1.96$)',
              tasks: [
                {
                  prompt: '$p_1, p_2$ ve birleştirilmiş oran $\\hat{p}$ değerlerini hesapla:',
                  fields: [
                    { label: 'p₁', answer: 0.7, tol: 0.01, hl: 'g1', wrongHint: '35 / 50 = 0.70.' },
                    { label: 'p₂', answer: 0.5, tol: 0.01, hl: 'g2', wrongHint: '25 / 50 = 0.50.' },
                    { label: 'p̂', answer: 0.6, tol: 0.01, wrongHint: '(35 + 25) / (50 + 50) = 60 / 100 = 0.60.' }
                  ],
                  okMsg: 'Doğru! p̂ = 0.60.'
                },
                {
                  prompt: '$Z_H$ değerini hesapla ve karar ver:',
                  fields: [
                    { label: 'Z_H', answer: 2.04, tol: 0.05, wrongHint: 'SE = √(0.6×0.4×(1/50+1/50)) = √0.0096 = 0.098 → Z_H = 0.20 / 0.098 = 2.04.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|2.04| > 1.96 → H₀ RED.' },
                  okMsg: 'Tam doğru!',
                  work: 'SE = √(0.6×0.4×0.04) = 0.0980  |  Z_H = (0.70 - 0.50) / 0.0980 = 2.04'
                }
              ],
              verdict: '|Z_H| = 2.04 > 1.96 → H₀ RED! Beğenme oranları anlamlı düzeyde farklıdır.'
            }
          },
          {
            tag: 'Soru 3/5 · Sen Çöz',
            title: 'Sen Çöz: İki Oran Testi (H₀ Reddedilemez Örneği)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">1. makinede 100 parçadan 24\'ü</mark>, <mark data-hl="g2">2. makinede 100 parçadan 16\'sı</mark> hatalıdır. Hata oranları arasında fark var mıdır? ($\\alpha = 0.05, Z_{0.025} = 1.96$)',
              tasks: [
                {
                  prompt: 'Birleştirilmiş oran $\\hat{p}$ değerini bul:',
                  fields: [
                    { label: 'p̂', answer: 0.2, tol: 0.01, hl: 'g1', wrongHint: '(24 + 16) / (100 + 100) = 40 / 200 = 0.20.' }
                  ],
                  okMsg: 'Doğru! p̂ = 0.20.'
                },
                {
                  prompt: '$Z_H$ değerini hesapla ve kararını seç:',
                  fields: [
                    { label: 'Z_H', answer: 1.41, tol: 0.05, wrongHint: 'SE = √(0.2×0.8×0.02) = √0.0032 = 0.0566 → Z_H = (0.24 − 0.16) / 0.0566 = 1.41.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: '|1.41| < 1.96 → H₀ REDDEDİLEMEZ.' },
                  okMsg: 'Doğru! |1.41| < 1.96 olduğu için fark istatistiksel olarak anlamlı değil.',
                  work: 'SE = √(0.20×0.80×0.02) = 0.0566  |  Z_H = 0.08 / 0.0566 = 1.41'
                }
              ],
              verdict: '|Z_H| = 1.41 < 1.96 → H₀ REDDEDİLEMEZ. Hata oranları arasında anlamlı fark yoktur.'
            }
          },
          {
            tag: 'Soru 4/5 · Sen Çöz',
            title: 'Sen Çöz: Yüzde (%) Verilirse X₁, X₂ Nasıl Bulunur?',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">Gündüz vardiyasında n₁ = 200 üründen %50\'si</mark>, <mark data-hl="g2">gece vardiyasında n₂ = 200 üründen %40\'ı</mark> A sınıfıdır. Gündüz oranının daha yüksek ($p_1 > p_2$) olduğunu $\\alpha = 0.05$ düzeyinde test ediniz ($Z_{0.05} = 1.645$).',
              tasks: [
                {
                  prompt: 'Yüzdeden adetleri çıkarıp ($X = n \\cdot p$) birleştirilmiş oran $\\hat{p}$ değerini bul:',
                  fields: [
                    { label: 'X₁', answer: 100, tol: 0.1, hl: 'g1', wrongHint: '200 × 0.50 = 100.' },
                    { label: 'X₂', answer: 80, tol: 0.1, hl: 'g2', wrongHint: '200 × 0.40 = 80.' },
                    { label: 'p̂', answer: 0.45, tol: 0.01, wrongHint: '(100 + 80) / 400 = 180 / 400 = 0.45.' }
                  ],
                  okMsg: 'Doğru! p̂ = 0.45.'
                },
                {
                  prompt: '$Z_H$ değerini hesapla ve sağ kuyruk ($Z_{0.05} = 1.645$) kararını ver:',
                  fields: [
                    { label: 'Z_H', answer: 2.01, tol: 0.05, wrongHint: 'SE = √(0.45×0.55×(1/200+1/200)) = 0.0497 → Z_H = 0.10 / 0.0497 = 2.01.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '2.01 > 1.645 → H₀ RED.' },
                  okMsg: 'Harika!',
                  work: 'SE = √(0.45×0.55×0.01) = 0.0497  |  Z_H = 0.10 / 0.0497 = 2.01 > 1.645'
                }
              ],
              verdict: 'Z_H = 2.01 > 1.645 → H₀ RED! Gündüz vardiyasında A sınıfı oranı anlamlı olarak daha yüksektir.'
            }
          },
          {
            tag: 'Soru 5/5 · Sen Çöz',
            title: 'Sen Çöz: Eşit Olmayan Örneklem (n₁ ≠ n₂) Tuzağı!',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">1. şubede n₁ = 60 müşteriden 42\'si</mark>, <mark data-hl="g2">2. şubede n₂ = 40 müşteriden 18\'i</mark> memnun kalmıştır. Memnuniyet oranları farklı mı? ($\\alpha = 0.05, Z_{0.025} = 1.96$)',
              tasks: [
                {
                  prompt: 'Dikkat: $n_1 \\neq n_2$ olduğu için $\\hat{p}$ basit ortalama DEĞİLDİR! $\\hat{p} = (X_1 + X_2) / (n_1 + n_2)$ hesapla:',
                  fields: [
                    { label: 'p₁', answer: 0.7, tol: 0.01, hl: 'g1', wrongHint: '42 / 60 = 0.70.' },
                    { label: 'p₂', answer: 0.45, tol: 0.01, hl: 'g2', wrongHint: '18 / 40 = 0.45.' },
                    { label: 'p̂', answer: 0.6, tol: 0.01, traps: [{ val: 0.575, msg: '(0.70+0.45)/2 yapmışsın! n₁ ≠ n₂ iken ağırlıklı hesapla: (42+18)/(60+40) = 0.60!' }], wrongHint: '(42 + 18) / (60 + 40) = 60 / 100 = 0.60.' }
                  ],
                  okMsg: 'Tuzak geçildi! p̂ = 0.60.'
                },
                {
                  prompt: '$Z_H$ değerini hesapla ve kararını ver:',
                  fields: [
                    { label: 'Z_H', answer: 2.5, tol: 0.04, wrongHint: 'SE = √(0.6×0.4×(1/60 + 1/40)) = √(0.24 × 1/24) = √0.01 = 0.10 → Z_H = (0.70−0.45)/0.10 = 2.50.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|2.50| > 1.96 → H₀ RED.' },
                  okMsg: 'Formül 4/8 tamam!',
                  work: 'SE = √(0.24 × (1/60 + 1/40)) = √0.01 = 0.10  |  Z_H = 0.25 / 0.10 = 2.50'
                }
              ],
              verdict: '|Z_H| = 2.50 > 1.96 → H₀ RED! İki şubenin memnuniyet oranları anlamlı düzeyde farklıdır.'
            }
          },
          {
            tag: 'Karma (1–4/8)',
            title: 'Karma Kontrol: Tüm Hipotez Testleri (1/8 – 4/8)',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · Standart Hata / Sp²', '2/8 · Tek Örneklem', '3/8 · İki Örneklem Ort.', '4/8 · İki Oran (p̂)'],
              items: [
                { prompt: 'A şehrinde 120 kişiden 72\'si, B şehrinde 80 kişiden 36\'sı destekliyor. Oranlar farklı mı?', answer: '4/8 · İki Oran (p̂)', hint: 'İki ayrı grupta başarı oranı/yüzdesi karşılaştırması → Formül 4/8 (önce p̂ bul!).', sheetBox: BOX.f4, zoomImg: IMG.f4 },
                { prompt: 'İki bağımsız sınıfta n₁=10, x̄₁=75, s₁²=16 ve n₂=12, x̄₂=70, s₂²=14. Sınıf ortalamaları farklı mı?', answer: '3/8 · İki Örneklem Ort.', hint: 'İki bağımsız küçük grup ortalaması → Formül 1/8\'den Sp² + Formül 3/8\'den t_H!', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: 'Bir şirkette çalışanların %40\'ının uzaktan çalıştığı iddia ediliyor; 200 kişiden 96\'sı uzaktan çalışıyor. Test ediniz.', answer: '2/8 · Tek Örneklem', hint: 'TEK grup + oran/yüzde → Formül 2/8 (Tek oran Z_H, paydada P₀!).', sheetBox: BOX.f2, zoomImg: IMG.f2 },
                { prompt: 'İki bağımsız grubun varyanslarını tek havuzda birleştiren Sp² değeri nedir?', answer: '1/8 · Standart Hata / Sp²', hint: 'Birleştirilmiş varyans Sp² → Formül 1/8.', sheetBox: BOX.f1, zoomImg: IMG.f1 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 7 — FORMÜL 5/8: Sxx, Syy, Sxy, r, R², t_r (GİRİŞ + 5 SORU)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-1',
        shortTitle: 'Formül 5/8',
        moduleLabel: 'Korelasyon',
        scenes: [
          {
            tag: 'Tanıtım',
            title: 'Formül 5/8 — Kareler Toplamı (Sxx, Syy, Sxy) & Korelasyon (r, R², t_r)',
            visual: 'mat-intro',
            intro: {
              name: 'Kareler Toplamı & Korelasyon',
              lead: 'Kâğıdın ortasındaki bu geniş blok, iki değişken (X ve Y) arasındaki doğrusal ilişkinin yönünü, gücünü ve anlamlılığını ölçmek için kullanılır. Burada hesaplanan $S_{xx}, S_{yy}$ ve $S_{xy}$ değerleri sonraki Regresyon, ANOVA ve Güven Aralığı formüllerinin de temelini oluşturur.',
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              points: [
                '"Verilen 5 toplamı kullanarak Sxx, Syy, Sxy değerlerini ve korelasyon katsayısı r\'yi bulunuz."',
                '"Y\'deki değişimin yüzde kaçının X tarafından açıklandığını (R²) hesaplayıp yorumlayınız."',
                '"Bulduğunuz korelasyon katsayısının α = 0.05 düzeyinde anlamlı olup olmadığını t_r testiyle sınayınız."'
              ]
            }
          },
          {
            tag: 'Soru 1/5 · Örnek',
            title: 'Örnek: 5 Toplamdan Sxx, Syy, Sxy ve r Hesabı',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 5</mark> çift gözlem için <mark data-hl="sums">∑X = 15, ∑Y = 35, ∑X² = 55, ∑Y² = 271, ∑XY = 121</mark> verilmiştir. <mark data-hl="ask">$S_{xx}, S_{yy}, S_{xy}$ ve korelasyon katsayısı $r$ ile $R^2$\'yi</mark> bulunuz.',
              steps: [
                {
                  highlights: ['n', 'sums', 'ask'],
                  text: 'Soruda <strong>5 toplam</strong> (veya X-Y tablosu) verilip <strong>korelasyon $r$</strong> soruluyor → doğrudan Formül 5/8\'e gidiyorsun.'
                },
                {
                  highlights: ['sums'],
                  showSheet: true,
                  text: 'Kâğıtta Formül 5/8\'e bak: üstte $S_{xx}, S_{yy}, S_{xy}$ kısayolları, altta $r$ ve $t_r$ formülleri durur.'
                },
                {
                  highlights: ['n', 'sums'],
                  text: 'Önce 3 büyük kareler toplamını çıkar:',
                  calc: 'Sxx = 55  - 15²/5    = 55  - 45  = 10\nSyy = 271 - 35²/5    = 271 - 245 = 26\nSxy = 121 - (15×35)/5 = 121 - 105 = 16'
                },
                {
                  highlights: ['ask'],
                  text: 'Şimdi $r$ ve $R^2$ değerlerini hesapla:',
                  calc: 'r  = 16 / √(10 × 26) = 16 / √260 = 16 / 16.1245 = 0.9923\nR² = (0.9923)² = 0.9846 (%98.5)',
                  verdict: 'r = +0.9923 → Çok güçlü pozitif doğrusal ilişki! Y\'deki değişimin %98.5\'i X ile açıklanır.'
                }
              ]
            }
          },
          {
            tag: 'Soru 2/5 · Sen Çöz',
            title: 'Sen Çöz: 5 Toplamdan Sxx, Syy, Sxy, r ve R²',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 5</mark> veri çifti için <mark data-hl="sums">∑X = 15, ∑Y = 25, ∑X² = 55, ∑Y² = 165, ∑XY = 93</mark>. $S_{xx}, S_{yy}, S_{xy}$, $r$ ve $R^2$ değerlerini hesaplayınız.',
              tasks: [
                {
                  prompt: 'Önce $S_{xx}, S_{yy}, S_{xy}$ değerlerini hesapla:',
                  fields: [
                    { label: 'Sxx', answer: 10, tol: 0.05, hl: 'sums', wrongHint: '55 − 15²/5 = 55 − 45 = 10.' },
                    { label: 'Syy', answer: 40, tol: 0.05, hl: 'sums', wrongHint: '165 − 25²/5 = 165 − 125 = 40.' },
                    { label: 'Sxy', answer: 18, tol: 0.05, hl: 'sums', wrongHint: '93 − (15×25)/5 = 93 − 75 = 18.' }
                  ],
                  okMsg: 'Üçü de tam doğru! Sxx=10, Syy=40, Sxy=18.',
                  work: 'Sxx = 55 - 45 = 10  |  Syy = 165 - 125 = 40  |  Sxy = 93 - 75 = 18'
                },
                {
                  prompt: 'Şimdi $r = S_{xy} / \\sqrt{S_{xx} S_{yy}}$ ve $R^2 = r^2$ değerlerini bul:',
                  fields: [
                    { label: 'r', answer: 0.9, tol: 0.02, wrongHint: '18 / √(10×40) = 18 / √400 = 18 / 20 = 0.90.' },
                    { label: 'R²', answer: 0.81, tol: 0.02, wrongHint: '0.90² = 0.81.' }
                  ],
                  okMsg: 'Süper! r = 0.90, R² = 0.81 (%81).',
                  work: 'r = 18 / √400 = 18 / 20 = 0.90  |  R² = 0.81 (%81)'
                }
              ],
              verdict: 'r = 0.90 (güçlü pozitif ilişki), R² = 0.81 (Y\'deki değişimin %81\'i X ile açıklanır).'
            }
          },
          {
            tag: 'Soru 3/5 · Sen Çöz',
            title: 'Sen Çöz: Negatif Sxy (Ters İlişki) Tuzağı!',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 4</mark> gözlem için <mark data-hl="sums">∑X = 10, ∑Y = 24, ∑X² = 30, ∑Y² = 190, ∑XY = 45</mark>. $S_{xx}, S_{yy}, S_{xy}$ ve $r$ değerini bulunuz.',
              tasks: [
                {
                  prompt: '$S_{xx}, S_{yy}, S_{xy}$ değerlerini hesapla (işarete dikkat!):',
                  fields: [
                    { label: 'Sxx', answer: 5, tol: 0.05, hl: 'sums', wrongHint: '30 − 10²/4 = 30 − 25 = 5.' },
                    { label: 'Syy', answer: 46, tol: 0.05, hl: 'sums', wrongHint: '190 − 24²/4 = 190 − 144 = 46.' },
                    { label: 'Sxy', answer: -15, tol: 0.05, hl: 'sums', traps: [{ val: 15, msg: 'İşareti atlamışsın! 45 − (10×24)/4 = 45 − 60 = −15 (eksi!).' }], wrongHint: '45 − 60 = −15.' }
                  ],
                  okMsg: 'Doğru! Sxy = −15 (negatif ilişki!).',
                  work: 'Sxx = 5  |  Syy = 46  |  Sxy = 45 - 60 = -15'
                },
                {
                  prompt: 'Korelasyon katsayısı $r$ değerini hesapla:',
                  fields: [
                    { label: 'r', answer: -0.99, tol: 0.03, traps: [{ val: 0.99, msg: 'Sxy negatif olduğu için r de NEGATİF (−0.989) olmalıdır!' }], wrongHint: '−15 / √(5×46) = −15 / √230 = −0.9891.' }
                  ],
                  okMsg: 'Tam isabet! r = −0.9891 (çok güçlü negatif ilişki).',
                  work: 'r = -15 / √230 = -15 / 15.1658 = -0.9891'
                }
              ],
              verdict: 'r = −0.989 → X arttıkça Y çok güçlü biçimde azalır (R² = 0.978 daima pozitif!).'
            }
          },
          {
            tag: 'Soru 4/5 · Sen Çöz',
            title: 'Sen Çöz: Ham 4 Noktadan (Tablo) Sxx, Syy, Sxy',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: 'Ham tablo ($n = 4$): <mark data-hl="xy">(1, 2), (2, 3), (3, 5), (4, 6)</mark>. Önce 5 toplamı çıkarıp $S_{xx}, S_{yy}, S_{xy}$ ve $r$ değerlerini bulunuz.',
              tasks: [
                {
                  prompt: '4 noktadan toplamları hesapla:',
                  fields: [
                    { label: '∑X', answer: 10, tol: 0.01, hl: 'xy', wrongHint: '1 + 2 + 3 + 4 = 10.' },
                    { label: '∑Y', answer: 16, tol: 0.01, hl: 'xy', wrongHint: '2 + 3 + 5 + 6 = 16.' },
                    { label: '∑XY', answer: 47, tol: 0.01, hl: 'xy', wrongHint: '1×2 + 2×3 + 3×5 + 4×6 = 2 + 6 + 15 + 24 = 47.' }
                  ],
                  okMsg: 'Doğru! ∑X² = 30 ve ∑Y² = 74.',
                  work: '∑X = 10, ∑Y = 16, ∑X² = 30, ∑Y² = 74, ∑XY = 47'
                },
                {
                  prompt: 'Şimdi $S_{xx}, S_{yy}, S_{xy}$ ve $r$ değerlerini bul:',
                  fields: [
                    { label: 'Sxx', answer: 5, tol: 0.05, wrongHint: '30 − 100/4 = 5.' },
                    { label: 'Syy', answer: 10, tol: 0.05, wrongHint: '74 − 256/4 = 74 − 64 = 10.' },
                    { label: 'Sxy', answer: 7, tol: 0.05, wrongHint: '47 − (10×16)/4 = 47 − 40 = 7.' },
                    { label: 'r', answer: 0.99, tol: 0.03, wrongHint: '7 / √(5×10) = 7 / √50 = 0.9899.' }
                  ],
                  okMsg: 'Kusursuz!',
                  work: 'Sxx = 5, Syy = 10, Sxy = 7  |  r = 7 / √50 = 0.9899'
                }
              ],
              verdict: 'Sxx = 5, Syy = 10, Sxy = 7, r = 0.99 (R² = 0.98).'
            }
          },
          {
            tag: 'Soru 5/5 · Sen Çöz',
            title: 'Sen Çöz: Korelasyon Anlamlılık Testi (t_r)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 11</mark> gözlemde korelasyon <mark data-hl="r">r = 0.60</mark> bulunmuştur. Bu korelasyonun $\\alpha = 0.05$ düzeyinde anlamlı ($H_1: \\rho \\neq 0$) olup olmadığını test ediniz ($t_{0.025, 9} = 2.262$).',
              tasks: [
                {
                  prompt: 'Serbestlik derecesi $sd = n - 2$ ve $t_r$ değerini hesapla:',
                  formula: '$t_r = r \\sqrt{\\dfrac{n - 2}{1 - r^2}}$',
                  fields: [
                    { label: 'sd', answer: 9, tol: 0.01, hl: 'n', traps: [{ val: 10, msg: 'Korelasyon/regresyonda sd = n − 2 = 11 − 2 = 9!' }], wrongHint: 'sd = n − 2 = 9.' },
                    { label: 't_r', answer: 2.25, tol: 0.04, hl: 'r', wrongHint: '0.60 × √(9 / (1 − 0.36)) = 0.60 × √(9 / 0.64) = 0.60 × (3 / 0.8) = 2.25.' }
                  ],
                  okMsg: 'Tam isabet! t_r = 2.25.',
                  work: 'sd = 11 - 2 = 9  |  t_r = 0.60 × √(9 / 0.64) = 0.60 × 3.75 = 2.25'
                },
                {
                  prompt: 'Tablo değeri $t_{0.025, 9} = 2.262$. $t_r = 2.25$ için kararın ne?',
                  choice: { options: ['H₀ RED (Anlamlı)', 'H₀ REDDEDİLEMEZ (Anlamlı Değil)'], answer: 'H₀ REDDEDİLEMEZ (Anlamlı Değil)', wrongHint: 'Kıl payı! 2.25 < 2.262 olduğu için H₀ reddedilemez.' },
                  okMsg: 'Süper — Formül 5/8 tamamen oturdu!'
                }
              ],
              verdict: 't_r = 2.25 < 2.262 → H₀ REDDEDİLEMEZ. Korelasyon %95 güvenle istatistiksel olarak anlamlı değildir.'
            }
          },
          {
            tag: 'Karma (1–5/8)',
            title: 'Karma Kontrol: 1/8 – 5/8 Arasından Seç',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['2/8 · Tek Örneklem', '3/8 · İki Örneklem Ort.', '4/8 · İki Oran', '5/8 · Sxx/Sxy & Korelasyon'],
              items: [
                { prompt: 'n = 10 için ∑X, ∑Y, ∑X², ∑Y², ∑XY verilmiş; X ile Y arasındaki doğrusal ilişkinin yönü ve gücü ile anlamlılığını test ediniz.', answer: '5/8 · Sxx/Sxy & Korelasyon', hint: '5 toplam + ilişki gücü/anlamlılığı → Formül 5/8 (Sxx, Syy, Sxy, r, t_r).', sheetBox: BOX.f5, zoomImg: IMG.f5 },
                { prompt: 'İki makinede 150 parçadan 18\'i ve 150 parçadan 9\'u kusurlu. Kusur oranları farklı mı?', answer: '4/8 · İki Oran', hint: 'İki grupta kusur oranı → Formül 4/8.', sheetBox: BOX.f4, zoomImg: IMG.f4 },
                { prompt: 'Aynı 8 sporcunun antrenman öncesi ve sonrası koşu süreleri verilmiş. Süre kısaldı mı?', answer: '3/8 · İki Örneklem Ort.', hint: 'Aynı kişilerin öncesi/sonrası → Bağımlı D̄ testi (Formül 3/8).', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: '5 ölçüm {12, 14, 15, 17, 17} verilmiş. Kitle ortalaması 13\'ten büyük müdür?', answer: '2/8 · Tek Örneklem', hint: 'Tek grup ham veri → x̄, s hesapla + Tek örneklem t_H (Formül 2/8).', sheetBox: BOX.f2, zoomImg: IMG.f2 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 8 — FORMÜL 6/8: REGRESYON DENKLEMİ B, A, TAHMİN (GİRİŞ + 5 SORU)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Formül 6/8',
        moduleLabel: 'Regresyon Denklemi',
        scenes: [
          {
            tag: 'Tanıtım',
            title: 'Formül 6/8 — Basit Doğrusal Regresyon (Ŷ = A + BX)',
            visual: 'mat-intro',
            intro: {
              name: 'Regresyon Katsayıları (B ve A)',
              lead: 'Kâğıttaki bu formül, X değerinden Y değerini tahmin eden basit doğrusal regresyon denklemini ($\\hat{Y} = A + BX$) kurmak için kullanılır. Kâğıtta eğim $B = \\hat{\\beta}_1 = S_{xy}/S_{xx}$, kesişim ise $A = \\hat{\\beta}_0 = \\bar{Y} - B\\bar{X}$ olarak gösterilir.',
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              points: [
                '"Çalışma saati (X) ile sınav notu (Y) arasındaki regresyon denklemini elde ediniz."',
                '"Kurduğunuz denklemi kullanarak X = 6 için Y tahminini yapınız ve eğim katsayısını yorumlayınız."'
              ]
            }
          },
          {
            tag: 'Soru 1/5 · Örnek',
            title: 'Örnek: Regresyon Doğrusu Kurma ve Tahmin',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: 'Çalışma saati ($X$) ile sınav notu ($Y$) için <mark data-hl="ss">Sxx = 10, Sxy = 16</mark> ve <mark data-hl="means">x̄ = 3, ȳ = 7</mark> bulunmuştur. <mark data-hl="ask">Regresyon denklemini kurup X = 6 için tahmin yapınız.</mark>',
              steps: [
                {
                  highlights: ['ss', 'ask'],
                  text: 'Soruda <strong>"regresyon denklemini kur"</strong> ve <strong>"X = 6 için tahmin"</strong> diyor → Formül 6/8!'
                },
                {
                  highlights: ['ss', 'means'],
                  showSheet: true,
                  text: 'Kâğıtta Formül 6/8\'e bak: önce $B = S_{xy}/S_{xx}$, sonra $A = \\bar{Y} - B\\bar{X}$.'
                },
                {
                  highlights: ['ss', 'means'],
                  text: 'Katsayıları hesapla:',
                  calc: 'B = 16 / 10 = 1.6\nA = 7 - 1.6 × 3 = 7 - 4.8 = 2.2\nDenklem: Ŷ = 2.2 + 1.6X'
                },
                {
                  highlights: ['ask'],
                  text: '$X = 6$ yerine koy ve eğimi yorumla:',
                  calc: 'Ŷ(6) = 2.2 + 1.6 × 6 = 11.8',
                  verdict: 'Ŷ = 2.2 + 1.6X · Ŷ(6) = 11.8 · Yorum: X bir saat artınca not ortalama 1.6 puan artar.'
                }
              ]
            }
          },
          {
            tag: 'Soru 2/5 · Sen Çöz',
            title: 'Sen Çöz: Pozitif Eğimli Regresyon & Tahmin',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '<mark data-hl="ss">Sxx = 20, Sxy = 50</mark> ve <mark data-hl="means">x̄ = 4, ȳ = 18</mark>. Regresyon katsayıları $B, A$ ve <mark data-hl="pred">X = 10 için $\\hat{Y}$</mark> tahminini bulunuz.',
              tasks: [
                {
                  prompt: 'Önce eğim $B = S_{xy}/S_{xx}$ ve kesişim $A = \\bar{Y} - B\\bar{X}$ hesapla:',
                  fields: [
                    { label: 'B', answer: 2.5, tol: 0.02, hl: 'ss', traps: [{ val: 0.4, msg: 'Ters bölmüşsün! B = Sxy / Sxx = 50 / 20 = 2.5.' }], wrongHint: '50 / 20 = 2.5.' },
                    { label: 'A', answer: 8, tol: 0.05, hl: 'means', wrongHint: 'A = 18 − 2.5 × 4 = 18 − 10 = 8.' }
                  ],
                  okMsg: 'Doğru! Denklem: Ŷ = 8 + 2.5X.'
                },
                {
                  prompt: '$X = 10$ için $\\hat{Y}$ tahmini kaçtır?',
                  fields: [
                    { label: 'Ŷ(10)', answer: 33, tol: 0.05, hl: 'pred', wrongHint: '8 + 2.5 × 10 = 33.' }
                  ],
                  okMsg: 'Tam isabet!',
                  work: 'B = 50/20 = 2.5  |  A = 18 - 2.5×4 = 8  |  Ŷ(10) = 8 + 25 = 33'
                }
              ],
              verdict: 'Ŷ = 8 + 2.5X ve Ŷ(10) = 33.'
            }
          },
          {
            tag: 'Soru 3/5 · Sen Çöz',
            title: 'Sen Çöz: Negatif Eğimde A Hesabı (Eksi-Eksi = Artı!)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '<mark data-hl="ss">Sxx = 5, Sxy = −15</mark> ve <mark data-hl="means">x̄ = 2.5, ȳ = 6</mark>. $B, A$ ve <mark data-hl="pred">X = 4 için $\\hat{Y}$</mark> değerini bulunuz.',
              tasks: [
                {
                  prompt: '$B$ ve $A$ değerlerini bul ($A = \\bar{Y} - B\\bar{X}$ işleminde $B$ eksi olduğu için toplama olur!):',
                  fields: [
                    { label: 'B', answer: -3, tol: 0.02, hl: 'ss', traps: [{ val: 3, msg: 'Sxy = −15 olduğu için eğim B = −3!' }], wrongHint: '−15 / 5 = −3.' },
                    { label: 'A', answer: 13.5, tol: 0.05, hl: 'means', traps: [{ val: -1.5, msg: 'İşaret tuzağı! A = 6 − (−3)(2.5) = 6 + 7.5 = 13.5!' }], wrongHint: '6 − (−3)×2.5 = 6 + 7.5 = 13.5.' }
                  ],
                  okMsg: 'Tuzak geçildi! Ŷ = 13.5 − 3X.'
                },
                {
                  prompt: '$X = 4$ için tahmin $\\hat{Y}(4)$ kaçtır?',
                  fields: [
                    { label: 'Ŷ(4)', answer: 1.5, tol: 0.05, hl: 'pred', wrongHint: '13.5 − 3 × 4 = 13.5 − 12 = 1.5.' }
                  ],
                  okMsg: 'Harika!',
                  work: 'B = -15/5 = -3  |  A = 6 - (-3)(2.5) = 13.5  |  Ŷ(4) = 13.5 - 12 = 1.5'
                }
              ],
              verdict: 'Ŷ = 13.5 − 3X · Ŷ(4) = 1.5 · X bir birim artınca Y ortalama 3 birim azalır.'
            }
          },
          {
            tag: 'Soru 4/5 · Sen Çöz',
            title: 'Sen Çöz: Toplamlardan Ortalama Çıkarıp Denklem Kur',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '<mark data-hl="n">n = 5</mark> veri için <mark data-hl="sums">∑X = 20, ∑Y = 50</mark> ve <mark data-hl="ss">Sxx = 25, Sxy = 30</mark>. $B, A$ ve <mark data-hl="pred">X = 5 için $\\hat{Y}$</mark> değerini bulunuz.',
              tasks: [
                {
                  prompt: 'Önce $\\bar{X}, \\bar{Y}$ ve eğim $B$ değerlerini hesapla:',
                  fields: [
                    { label: 'x̄', answer: 4, tol: 0.01, hl: 'sums', wrongHint: '20 / 5 = 4.' },
                    { label: 'ȳ', answer: 10, tol: 0.01, hl: 'sums', wrongHint: '50 / 5 = 10.' },
                    { label: 'B', answer: 1.2, tol: 0.02, hl: 'ss', wrongHint: '30 / 25 = 1.2.' }
                  ],
                  okMsg: 'Doğru! x̄ = 4, ȳ = 10, B = 1.2.'
                },
                {
                  prompt: 'Kesişim $A$ ve $\\hat{Y}(5)$ tahminini hesapla:',
                  fields: [
                    { label: 'A', answer: 5.2, tol: 0.05, wrongHint: '10 − 1.2 × 4 = 10 − 4.8 = 5.2.' },
                    { label: 'Ŷ(5)', answer: 11.2, tol: 0.05, hl: 'pred', wrongHint: '5.2 + 1.2 × 5 = 11.2.' }
                  ],
                  okMsg: 'Tam puan!',
                  work: 'B = 1.2  |  A = 10 - 1.2×4 = 5.2  |  Ŷ(5) = 5.2 + 6 = 11.2'
                }
              ],
              verdict: 'Ŷ = 5.2 + 1.2X ve Ŷ(5) = 11.2.'
            }
          },
          {
            tag: 'Soru 5/5 · Sen Çöz',
            title: 'Sen Çöz: Sıfırdan Toplamlarla Regresyon Denklemi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '<mark data-hl="n">n = 4</mark> için <mark data-hl="sums">∑X = 12, ∑Y = 28, ∑X² = 46, ∑XY = 98</mark>. $S_{xx}, S_{xy}, B, A$ ve $X = 5$ tahminini bulunuz.',
              tasks: [
                {
                  prompt: 'Önce $S_{xx}$ ve $S_{xy}$ hesapla:',
                  fields: [
                    { label: 'Sxx', answer: 10, tol: 0.05, hl: 'sums', wrongHint: '46 − 12²/4 = 46 − 36 = 10.' },
                    { label: 'Sxy', answer: 14, tol: 0.05, hl: 'sums', wrongHint: '98 − (12×28)/4 = 98 − 84 = 14.' }
                  ],
                  okMsg: 'Doğru! Sxx = 10, Sxy = 14.'
                },
                {
                  prompt: 'Şimdi $B, A$ ve $\\hat{Y}(5)$ değerlerini gir:',
                  fields: [
                    { label: 'B', answer: 1.4, tol: 0.02, wrongHint: '14 / 10 = 1.4.' },
                    { label: 'A', answer: 2.8, tol: 0.05, wrongHint: 'x̄ = 3, ȳ = 7 → A = 7 − 1.4×3 = 2.8.' },
                    { label: 'Ŷ(5)', answer: 9.8, tol: 0.05, wrongHint: '2.8 + 1.4 × 5 = 9.8.' }
                  ],
                  okMsg: 'Formül 6/8 tamamlandı!',
                  work: 'Sxx = 10, Sxy = 14  |  B = 1.4, A = 2.8  |  Ŷ(5) = 9.8'
                }
              ],
              verdict: 'Ŷ = 2.8 + 1.4X ve Ŷ(5) = 9.8.'
            }
          },
          {
            tag: 'Karma (1–6/8)',
            title: 'Karma Kontrol: 1/8 – 6/8 Arasından Seç',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['3/8 · İki Örneklem', '4/8 · İki Oran', '5/8 · Korelasyon (r, t_r)', '6/8 · Regresyon (B, A, Ŷ)'],
              items: [
                { prompt: 'Reklam harcaması (X) ile satış (Y) için en küçük kareler doğrusunu kurup X = 12 için satış tahmini yapınız.', answer: '6/8 · Regresyon (B, A, Ŷ)', hint: 'Doğru kurma ve X için tahmin → Formül 6/8 (B = Sxy/Sxx, A = ȳ − Bx̄).', sheetBox: BOX.f6, zoomImg: IMG.f6 },
                { prompt: 'X ile Y arasındaki korelasyon katsayısı r = 0.72 (n = 12). İlişki istatistiksel olarak anlamlı mı?', answer: '5/8 · Korelasyon (r, t_r)', hint: 'Korelasyon anlamlılık testi t_r → Formül 5/8.', sheetBox: BOX.f5, zoomImg: IMG.f5 },
                { prompt: 'Grup A (n=30, x̄=82, σ=6) ile Grup B (n=35, x̄=78, σ=7) ortalamaları arasında fark var mı?', answer: '3/8 · İki Örneklem', hint: 'İki bağımsız grup ortalaması + σ biliniyor → Formül 3/8 (Z_H).', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: 'İki ilaçta iyileşme yüzdeleri %65 (n=100) ve %50 (n=100). İyileşme oranları farklı mı?', answer: '4/8 · İki Oran', hint: 'İki grup yüzdesi → Formül 4/8 (İki Oran Z_H).', sheetBox: BOX.f4, zoomImg: IMG.f4 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 9 — FORMÜL 7/8: ANOVA TABLOSU & F TESTİ (GİRİŞ + 5 SORU)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Formül 7/8',
        moduleLabel: 'ANOVA & F Testi',
        scenes: [
          {
            tag: 'Tanıtım',
            title: 'Formül 7/8 — Regresyon ANOVA Tablosu ve F Testi',
            visual: 'mat-intro',
            intro: {
              name: 'Regresyon ANOVA & F Testi',
              lead: 'Kâğıttaki bu formüller, kurulan regresyon modelinin bir bütün olarak anlamlı olup olmadığını F tablosuyla test etmek için kullanılır. Kâğıtta Türkçe kısaltmalarla $SST = GKT = S_{yy}$, $SSR = RKT = B S_{xy}$ ve $SSE = HKT = SST - SSR$ şeklinde verilir; ardından $F = MSR / MSE$ değeri F tablosundaki $(1, n - 2)$ kritik değeriyle karşılaştırılır.',
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              points: [
                '"Regresyon ANOVA tablosunu oluşturarak modelin bütün olarak anlamlılığını α = 0.05 düzeyinde test ediniz."',
                '"Eksik hücreleri bulunan ANOVA tablosunu tamamlayıp F değerini hesaplayınız."'
              ]
            }
          },
          {
            tag: 'Soru 1/5 · Örnek',
            title: 'Örnek: Regresyon ANOVA Tablosu & F Tablosu Okuma',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<mark data-hl="n">n = 5</mark> veri için <mark data-hl="ss">Sxx = 10, Syy = 26, Sxy = 16 (B = 1.6)</mark> bulunmuştur. <mark data-hl="ask">Regresyon ANOVA tablosunu kurup modelin anlamlılığını F testiyle ($\\alpha = 0.05$) sınayınız.</mark>',
              steps: [
                {
                  highlights: ['ask'],
                  text: 'Soruda <strong>"ANOVA tablosu"</strong> veya <strong>"modelin anlamlılığını F testiyle sınayınız"</strong> gördün → Formül 7/8!'
                },
                {
                  highlights: ['n', 'ss'],
                  showSheet: true,
                  text: 'Kâğıtta Formül 7/8\'i aç: önce $SST, SSR, SSE$, ardından $MSR, MSE$ ve $F = MSR/MSE$.'
                },
                {
                  highlights: ['n', 'ss'],
                  text: 'Tablo değerlerini sırayla hesapla ($sd_{\\text{hata}} = n - 2 = 3$):',
                  calc: 'SST = Syy = 26\nSSR = B × Sxy = 1.6 × 16 = 25.6  →  MSR = 25.6 / 1 = 25.6\nSSE = 26 - 25.6 = 0.4            →  MSE = 0.4 / 3 = 0.1333\nF   = MSR / MSE = 25.6 / 0.1333 = 192.0'
                },
                {
                  highlights: ['ask'],
                  text: 'F tablosunda <strong>sütun (pay sd) = 1</strong>, <strong>satır (payda sd) = n − 2 = 3</strong> hücresini oku:',
                  table: 'F tablosu (α = 0.05, sd₁ = 1, sd₂ = 3) → F_tablo = 10.13',
                  verdict: 'F = 192.0 > 10.13 → H₀ RED! Regresyon modeli %95 güvenle istatistiksel olarak anlamlıdır.'
                }
              ]
            }
          },
          {
            tag: 'Soru 2/5 · Sen Çöz',
            title: 'Sen Çöz: SST ve SSR Verilince F Hesabı',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<mark data-hl="n">n = 12</mark> gözlemli regresyonda <mark data-hl="ss">SST = 100 ve SSR = 80</mark> bulunmuştur. $SSE, MSE, F$ değerlerini bulup modeli test ediniz ($F_{0.05; 1, 10} = 4.96$).',
              tasks: [
                {
                  prompt: '$SSE = SST - SSR$ ve $MSE = SSE / (n - 2)$ hesapla:',
                  fields: [
                    { label: 'SSE', answer: 20, tol: 0.05, hl: 'ss', wrongHint: '100 − 80 = 20.' },
                    { label: 'MSE', answer: 2, tol: 0.05, hl: 'n', wrongHint: 'sd = n − 2 = 10 → MSE = 20 / 10 = 2.' }
                  ],
                  okMsg: 'Doğru! SSE = 20, MSE = 2.'
                },
                {
                  prompt: '$F = MSR / MSE$ değerini bul ve kararını ver:',
                  fields: [
                    { label: 'F', answer: 40, tol: 0.1, wrongHint: 'MSR = SSR / 1 = 80 → F = 80 / 2 = 40.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ (Anlamsız)'], answer: 'H₀ RED (Model Anlamlı)', wrongHint: '40 > 4.96 → H₀ RED.' },
                  okMsg: 'Mükemmel!',
                  work: 'SSE = 20  |  MSE = 20/10 = 2  |  F = 80/2 = 40 > 4.96 → H₀ RED'
                }
              ],
              verdict: 'F = 40.0 > 4.96 → H₀ RED! Model istatistiksel olarak anlamlıdır.'
            }
          },
          {
            tag: 'Soru 3/5 · Sen Çöz',
            title: 'Sen Çöz: Sxx, Syy, Sxy\'den Tam ANOVA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<mark data-hl="n">n = 10</mark> veri için <mark data-hl="ss">Sxx = 20, Syy = 120, Sxy = 40</mark>. $SSR, SSE, MSE$ ve $F$ değerlerini hesaplayıp modeli sınayınız ($F_{0.05; 1, 8} = 5.32$).',
              tasks: [
                {
                  prompt: 'Önce $SSR = S_{xy}^2 / S_{xx}$ ve $SSE = S_{yy} - SSR$ değerlerini bul:',
                  fields: [
                    { label: 'SSR', answer: 80, tol: 0.1, hl: 'ss', wrongHint: 'B = 40/20 = 2 → SSR = 2 × 40 = 80.' },
                    { label: 'SSE', answer: 40, tol: 0.1, hl: 'ss', wrongHint: '120 − 80 = 40.' }
                  ],
                  okMsg: 'Doğru! SSR = 80, SSE = 40.'
                },
                {
                  prompt: 'Şimdi $MSE$ ($sd = n - 2 = 8$) ve $F$ değerini bulup karar ver:',
                  fields: [
                    { label: 'MSE', answer: 5, tol: 0.05, hl: 'n', wrongHint: '40 / 8 = 5.' },
                    { label: 'F', answer: 16, tol: 0.1, wrongHint: '80 / 5 = 16.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ (Anlamsız)'], answer: 'H₀ RED (Model Anlamlı)', wrongHint: '16 > 5.32 → H₀ RED.' },
                  okMsg: 'Tam puan!',
                  work: 'SSR = 80, SSE = 40  |  MSE = 40/8 = 5  |  F = 80/5 = 16 > 5.32'
                }
              ],
              verdict: 'F = 16.0 > 5.32 → H₀ RED! Regresyon modeli anlamlıdır.'
            }
          },
          {
            tag: 'Soru 4/5 · Sen Çöz',
            title: 'Sen Çöz: Anlamsız Model Örneği (F < F_tablo)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<mark data-hl="n">n = 7</mark> gözlem için <mark data-hl="ss">SST = 50 ve SSR = 15</mark> bulunmuştur. $F$ istatistiğini hesaplayıp modelin anlamlılığını test ediniz ($F_{0.05; 1, 5} = 6.61$).',
              tasks: [
                {
                  prompt: '$SSE, MSE$ ($sd = 7 - 2 = 5$) ve $F$ değerlerini hesapla:',
                  fields: [
                    { label: 'SSE', answer: 35, tol: 0.05, hl: 'ss', wrongHint: '50 − 15 = 35.' },
                    { label: 'MSE', answer: 7, tol: 0.05, hl: 'n', wrongHint: '35 / 5 = 7.' },
                    { label: 'F', answer: 2.14, tol: 0.05, wrongHint: '15 / 7 = 2.1429.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ (Anlamsız)'], answer: 'H₀ REDDEDİLEMEZ (Anlamsız)', wrongHint: '2.14 < 6.61 → H₀ REDDEDİLEMEZ!' },
                  okMsg: 'Aynen öyle! F = 2.14 < 6.61 → model anlamlı değil.',
                  work: 'SSE = 35  |  MSE = 35/5 = 7  |  F = 15/7 = 2.14 < 6.61 → H₀ REDDEDİLEMEZ'
                }
              ],
              verdict: 'F = 2.14 < 6.61 → H₀ REDDEDİLEMEZ. Model istatistiksel olarak anlamlı değildir.'
            }
          },
          {
            tag: 'Soru 5/5 · Sen Çöz',
            title: 'Sen Çöz: Klasik Sınav Kalıbı — Eksik ANOVA Tablosu Tamamlama',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: 'Eksik ANOVA tablosunda <mark data-hl="n">n = 14 (Hata sd = 12)</mark>, <mark data-hl="ssr">SSR = 60</mark> ve <mark data-hl="mse">MSE = 4</mark> verilmiş. Eksik olan $SSE, SST$ ve $F$ hücrelerini doldurunuz ($F_{0.05; 1, 12} = 4.75$).',
              tasks: [
                {
                  prompt: 'Tersten git: $SSE = MSE \\times (n - 2)$, $SST = SSR + SSE$ ve $F = SSR / MSE$:',
                  fields: [
                    { label: 'SSE', answer: 48, tol: 0.1, hl: 'mse', wrongHint: 'MSE × sd = 4 × 12 = 48.' },
                    { label: 'SST', answer: 108, tol: 0.1, hl: 'ssr', wrongHint: 'SSR + SSE = 60 + 48 = 108.' },
                    { label: 'F', answer: 15, tol: 0.1, wrongHint: '60 / 4 = 15.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ (Anlamsız)'], answer: 'H₀ RED (Model Anlamlı)', wrongHint: '15 > 4.75 → H₀ RED.' },
                  okMsg: 'Harika — Formül 7/8 tamamen bitti!',
                  work: 'SSE = 4×12 = 48  |  SST = 60 + 48 = 108  |  F = 60/4 = 15 > 4.75 → H₀ RED'
                }
              ],
              verdict: 'SSE = 48, SST = 108, F = 15.0 > 4.75 → H₀ RED! Model anlamlıdır.'
            }
          },
          {
            tag: 'Karma (1–7/8)',
            title: 'Karma Kontrol: 1/8 – 7/8 Arasından Seç',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['2/8 · Tek Örneklem', '5/8 · Korelasyon', '6/8 · Regresyon (B, A)', '7/8 · ANOVA & F Testi'],
              items: [
                { prompt: 'n = 10, SST = 120, SSR = 90 verilmiş. Regresyon modelinin bir bütün olarak anlamlılığını test ediniz.', answer: '7/8 · ANOVA & F Testi', hint: '"Modelin bütün olarak anlamlılığı / SST, SSR" → Formül 7/8 (ANOVA & F tablosu).', sheetBox: BOX.f7, zoomImg: IMG.f7 },
                { prompt: 'Sxx = 15, Sxy = 45, x̄ = 4, ȳ = 20 ise X bir birim arttığında Y ortalama kaç birim artar?', answer: '6/8 · Regresyon (B, A)', hint: 'X bir birim artınca Y değişimi = eğim B = Sxy/Sxx → Formül 6/8.', sheetBox: BOX.f6, zoomImg: IMG.f6 },
                { prompt: 'Y\'deki toplam değişimin yüzde kaçının X tarafından açıklandığını (R²) bulunuz.', answer: '5/8 · Korelasyon', hint: 'Belirlilik katsayısı R² = r² (veya SSR/SST) → Formül 5/8.', sheetBox: BOX.f5, zoomImg: IMG.f5 },
                { prompt: 'n = 16, x̄ = 5.4, s² = 0.36. Kitle ortalaması 5.0\'ten büyük mü?', answer: '2/8 · Tek Örneklem', hint: 'Tek örneklem + s² verilmiş → s = 0.6 alıp Formül 2/8 (t_H).', sheetBox: BOX.f2, zoomImg: IMG.f2 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 10 — FORMÜL 8/8: s, s_β1, t_β1 & %95 GÜVEN ARALIĞI (GİRİŞ + 5 SORU)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Formül 8/8',
        moduleLabel: 'Katsayı Testi & GA',
        scenes: [
          {
            tag: 'Tanıtım',
            title: 'Formül 8/8 — Eğim t-Testi (t_β₁) ve %95 Güven Aralığı',
            visual: 'mat-intro',
            intro: {
              name: 'Regresyon Katsayı Testi & Güven Aralığı',
              lead: 'Kâğıdın en altındaki bu blok, regresyon eğimi $\\beta_1$\'in istatistiksel olarak sıfırdan farklı olup olmadığını t testiyle sınamak ve %95 güven aralığını kurmak için kullanılır. Sırasıyla $s = \\sqrt{MSE}$, $s_{\\hat{\\beta}_1} = s/\\sqrt{S_{xx}}$ ve $t_{\\hat{\\beta}_1} = B/s_{\\hat{\\beta}_1}$ hesaplanır; sağlaması olarak daima $t_{\\hat{\\beta}_1}^2 = F$ çıkar.',
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              points: [
                '"Eğim katsayısı β₁ için t testini uygulayınız ve sonucun ANOVA F testiyle tutarlı olduğunu gösteriniz."',
                '"β₁ için %95 güven aralığını hesaplayıp aralığın 0 değerini içerip içermediğini yorumlayınız."'
              ]
            }
          },
          {
            tag: 'Soru 1/5 · Örnek',
            title: 'Örnek: Eğim t-Testi, t² = F Sağlaması & %95 GA',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'Az önceki modelde <mark data-hl="all">n = 5 (sd = 3), B = 1.6, Sxx = 10, SSE = 0.4</mark> idi. <mark data-hl="ask">Eğim için t-testini ve %95 güven aralığını hesaplayınız</mark> ($t_{0.025, 3} = 3.182$).',
              steps: [
                {
                  highlights: ['ask'],
                  text: 'Soruda <strong>"eğim (β₁) için t-testi"</strong> veya <strong>"β₁ için %95 güven aralığı"</strong> gördün → Kâğıdın en altına, Formül 8/8\'e git!'
                },
                {
                  highlights: ['all'],
                  showSheet: true,
                  text: 'Kâğıtta Formül 8/8\'deki 3 zincir formülü sırayla kullan: $s \\to s_{\\hat{\\beta}_1} \\to t_{\\hat{\\beta}_1}$ ve GA.'
                },
                {
                  highlights: ['all'],
                  text: 'Zinciri hesapla (sağlamaya dikkat: $13.856^2 = 192.0 = F$!):',
                  calc: 'MSE = 0.4 / 3 = 0.1333  →  s = √0.1333 = 0.3651\ns_β1 = 0.3651 / √10 = 0.1155\nt_β1 = 1.6 / 0.1155 = 13.86   (Sağlama: 13.856² = 192 = F ✓)'
                },
                {
                  highlights: ['ask'],
                  text: 'Şimdi %95 güven aralığını yaz ve 0 içeriyor mu kontrol et:',
                  calc: 'GA = 1.6 ± 3.182 × 0.1155 = 1.6 ± 0.3675 = [1.23, 1.97]',
                  table: 't tablosu (α/2 = 0.025, sd = 3) → 3.182',
                  verdict: 't = 13.86 > 3.182 → H₀ RED! %95 GA = [1.23, 1.97] 0\'ı içermediği için β₁ anlamlıdır.'
                }
              ]
            }
          },
          {
            tag: 'Soru 2/5 · Sen Çöz',
            title: 'Sen Çöz: Temiz Sayılarla s, s_β1, t_β1 & %95 GA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<mark data-hl="all">n = 12 (sd = 10), B = 3.0, Sxx = 16, SSE = 40</mark>. $s, s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 güven aralığını hesaplayınız ($t_{0.025, 10} = 2.228$).',
              tasks: [
                {
                  prompt: 'Adım 1: $s = \\sqrt{SSE/(n-2)}$ ve $s_{\\hat{\\beta}_1} = s / \\sqrt{S_{xx}}$ hesapla:',
                  fields: [
                    { label: 's', answer: 2, tol: 0.02, hl: 'all', traps: [{ val: 4, msg: '4 = MSE! Karekökünü al: s = √4 = 2.' }], wrongHint: 'MSE = 40/10 = 4 → s = √4 = 2.' },
                    { label: 's_β1', answer: 0.5, tol: 0.02, hl: 'all', wrongHint: '2 / √16 = 2 / 4 = 0.5.' }
                  ],
                  okMsg: 'Doğru! s = 2, s_β1 = 0.5.'
                },
                {
                  prompt: 'Adım 2: $t_{\\hat{\\beta}_1} = B / s_{\\hat{\\beta}_1}$ ve %95 GA alt/üst sınırlarını bul ($t = 2.228$):',
                  fields: [
                    { label: 't_β1', answer: 6, tol: 0.05, wrongHint: '3.0 / 0.5 = 6.00 (F = 36!).' },
                    { label: 'GA Alt', answer: 1.89, tol: 0.05, wrongHint: '3.0 − 2.228 × 0.5 = 3.0 − 1.114 = 1.886.' },
                    { label: 'GA Üst', answer: 4.11, tol: 0.05, wrongHint: '3.0 + 2.228 × 0.5 = 3.0 + 1.114 = 4.114.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[1.89, 4.11] aralığı 0\'ı içermez → eğim anlamlıdır!' },
                  okMsg: 'Süper!',
                  work: 't_β1 = 3/0.5 = 6.00  |  GA = 3 ± 2.228×0.5 = [1.886, 4.114] (0 yok → RED)'
                }
              ],
              verdict: 't = 6.00 > 2.228 ve %95 GA = [1.89, 4.11] (0 yok) → H₀ RED! Eğim anlamlıdır.'
            }
          },
          {
            tag: 'Soru 3/5 · Sen Çöz',
            title: 'Sen Çöz: Sınırda Anlamlı Eğim Testi & GA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<mark data-hl="all">n = 10 (sd = 8), B = 1.5, Sxx = 25, SSE = 72</mark>. $s, s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 GA bulunuz ($t_{0.025, 8} = 2.306$).',
              tasks: [
                {
                  prompt: '$s, s_{\\hat{\\beta}_1}$ ve $t_{\\hat{\\beta}_1}$ değerlerini hesapla:',
                  fields: [
                    { label: 's', answer: 3, tol: 0.02, hl: 'all', wrongHint: 'MSE = 72/8 = 9 → s = √9 = 3.' },
                    { label: 's_β1', answer: 0.6, tol: 0.02, hl: 'all', wrongHint: '3 / √25 = 3 / 5 = 0.6.' },
                    { label: 't_β1', answer: 2.5, tol: 0.04, wrongHint: '1.5 / 0.6 = 2.50.' }
                  ],
                  okMsg: 'Doğru! t_β1 = 2.50 > 2.306.'
                },
                {
                  prompt: '%95 Güven Aralığını hesapla ($1.5 \\pm 2.306 \\times 0.6$) ve yorumla:',
                  fields: [
                    { label: 'GA Alt', answer: 0.12, tol: 0.04, wrongHint: '1.5 − 1.3836 = 0.1164.' },
                    { label: 'GA Üst', answer: 2.88, tol: 0.04, wrongHint: '1.5 + 1.3836 = 2.8836.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[0.12, 2.88] iki ucu da pozitif — 0 dışarıda!' },
                  okMsg: 'Tam puan!',
                  work: 's = 3, s_β1 = 0.6, t = 2.50  |  GA = [0.116, 2.884] → 0 dışarıda (RED)'
                }
              ],
              verdict: 't = 2.50 > 2.306 ve %95 GA = [0.12, 2.88] (0 yok) → H₀ RED! Eğim anlamlıdır.'
            }
          },
          {
            tag: 'Soru 4/5 · Sen Çöz',
            title: 'Sen Çöz: Güven Aralığı 0\'ı İçerirse Ne Olur?',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<mark data-hl="all">n = 7 (sd = 5), B = 0.8, Sxx = 16, SSE = 80</mark>. $s, s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 GA hesaplayıp 0 içerip içermediğini yorumlayınız ($t_{0.025, 5} = 2.571$).',
              tasks: [
                {
                  prompt: '$s, s_{\\hat{\\beta}_1}$ ve $t_{\\hat{\\beta}_1}$ hesapla:',
                  fields: [
                    { label: 's', answer: 4, tol: 0.02, hl: 'all', wrongHint: 'MSE = 80/5 = 16 → s = 4.' },
                    { label: 's_β1', answer: 1, tol: 0.02, hl: 'all', wrongHint: '4 / √16 = 4 / 4 = 1.' },
                    { label: 't_β1', answer: 0.8, tol: 0.03, wrongHint: '0.8 / 1 = 0.80.' }
                  ],
                  okMsg: 'Doğru! t = 0.80 < 2.571.'
                },
                {
                  prompt: '%95 Güven Aralığını ($0.8 \\pm 2.571 \\times 1$) hesapla ve karar ver:',
                  fields: [
                    { label: 'GA Alt', answer: -1.77, tol: 0.04, wrongHint: '0.8 − 2.571 = −1.771.' },
                    { label: 'GA Üst', answer: 3.37, tol: 0.04, wrongHint: '0.8 + 2.571 = 3.371.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız (REDDEDİLEMEZ)'], answer: '0 içeride → Anlamsız (REDDEDİLEMEZ)', wrongHint: 'Alt sınır eksi (−1.77), üst sınır artı (+3.37) → 0 aralığın içinde!' },
                  okMsg: 'Doğru! Bir uç eksi bir uç artıysa 0 kesinlikle içeridedir → H₀ reddedilemez.',
                  work: 't = 0.80 < 2.571  |  GA = [-1.771, 3.371] → 0 içeride → H₀ REDDEDİLEMEZ'
                }
              ],
              verdict: 't = 0.80 < 2.571 ve %95 GA = [−1.77, 3.37] (0 içeride) → H₀ REDDEDİLEMEZ.'
            }
          },
          {
            tag: 'Soru 5/5 · Sen Çöz',
            title: 'Sen Çöz: Negatif Eğimde %95 GA (İki Uç da Eksi!)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<mark data-hl="all">n = 6 (sd = 4), B = −4.0, Sxx = 9, SSE = 36</mark>. $s, s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 GA hesaplayıp yorumlayınız ($t_{0.025, 4} = 2.776$).',
              tasks: [
                {
                  prompt: '$s, s_{\\hat{\\beta}_1}$ ve $t_{\\hat{\\beta}_1}$ değerlerini bul:',
                  fields: [
                    { label: 's', answer: 3, tol: 0.02, hl: 'all', wrongHint: 'MSE = 36/4 = 9 → s = 3.' },
                    { label: 's_β1', answer: 1, tol: 0.02, hl: 'all', wrongHint: '3 / √9 = 3 / 3 = 1.' },
                    { label: 't_β1', answer: -4, tol: 0.04, traps: [{ val: 4, msg: 'B = −4 olduğu için t_β1 = −4.00 (eksi!).' }], wrongHint: '−4.0 / 1 = −4.00.' }
                  ],
                  okMsg: 'Doğru! t = −4.00 (|−4| > 2.776, F = 16!).'
                },
                {
                  prompt: '%95 Güven Aralığını ($-4.0 \\pm 2.776 \\times 1$) bul ve 0 içeriyor mu söyle:',
                  fields: [
                    { label: 'GA Alt', answer: -6.78, tol: 0.04, wrongHint: '−4.0 − 2.776 = −6.776.' },
                    { label: 'GA Üst', answer: -1.22, tol: 0.04, wrongHint: '−4.0 + 2.776 = −1.224.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[−6.78, −1.22] iki ucu da eksi — 0 aralığın DIŞINDA, yani negatif eğim anlamlı!' },
                  okMsg: 'Tebrikler! 8/8 tüm formüller tamam — artık Final Provasına hazırsın!',
                  work: 't = -4.00 (|t| > 2.776)  |  GA = [-6.776, -1.224] → 0 dışarıda (RED)'
                }
              ],
              verdict: '|t| = 4.00 > 2.776 ve %95 GA = [−6.78, −1.22] (0 dışarıda) → H₀ RED! Negatif eğim anlamlıdır.'
            }
          },
          {
            tag: 'Büyük Karma (1–8/8)',
            title: 'Büyük Karma Kontrol: Tüm 8 Formülden Hangisi?',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · SE / Sp²', '2/8 · Tek Örneklem', '3/8 · İki Örneklem', '4/8 · İki Oran', '5/8 · Korelasyon', '6/8 · Regresyon B/A', '7/8 · ANOVA (F)', '8/8 · Eğim t & GA'],
              items: [
                { prompt: 'Regresyon eğimi β₁ için %95 güven aralığını hesaplayıp 0 içerip içermediğini yorumlayınız.', answer: '8/8 · Eğim t & GA', hint: 'Eğim güven aralığı B ± t·s_β1 → Formül 8/8 (kâğıdın en altı!).', sheetBox: BOX.f8, zoomImg: IMG.f8 },
                { prompt: 'Eksik ANOVA tablosunda MSE = 5, SSR = 75, n = 12. F değerini bulup modeli sınayınız.', answer: '7/8 · ANOVA (F)', hint: 'ANOVA tablosu & F = MSR/MSE → Formül 7/8.', sheetBox: BOX.f7, zoomImg: IMG.f7 },
                { prompt: 'A grubunda 80 kişiden 48\'i, B grubunda 120 kişiden 54\'ü evet dedi. Oranlar farklı mı?', answer: '4/8 · İki Oran', hint: 'İki grup başarı oranı → Formül 4/8 (p̂ + Z_H).', sheetBox: BOX.f4, zoomImg: IMG.f4 },
                { prompt: 'Aynı 10 öğrencinin vize ve final not farkları (D̄ = 6, s_D = 4). Notlar yükselmiş midir?', answer: '3/8 · İki Örneklem', hint: 'Aynı kişilerin farkı → Bağımlı D̄ testi (Formül 3/8).', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: '∑X, ∑Y, ∑X², ∑Y², ∑XY verilmiş; X = 8 için Y tahmini kaç olur?', answer: '6/8 · Regresyon B/A', hint: 'Tahmin Ŷ = A + BX → Formül 5/8\'den Sxx, Sxy + Formül 6/8\'den B, A!', sheetBox: BOX.f6, zoomImg: IMG.f6 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 11 — HESAP MAKİNESİ PARSELLEME PRATİĞİ (ELİNE MAKİNEYİ AL!)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Hesap Makinesi',
        moduleLabel: 'Hesap Makinesi Testi',
        scenes: [
          {
            tag: 'Plan',
            title: 'Son Adım: Hesap Makineni Al ve Parselleyerek Test Et!',
            visual: 'mat-intro',
            intro: {
              lead: 'Sınavda tüm uzun işlemleri elindeki bilimsel hesap makinesi yapacak; ancak karekök veya parantez sırası karışırsa doğru formülden yanlış sonuç çıkabilir. Şimdi hesap makineni eline al ve 4 temel sınav ifadesini parça parça tuşlayarak kendi makine kullanımını test et.',
              points: [
                'Ara adımlarda en az 4 ondalık basamak koru; erken yuvarlama yapma.',
                'Son soruda bulacağın t değerinin karesini aldığında tam olarak F değerini elde ederek makinenle kendi sağlamasını yapacaksın.'
              ]
            }
          },
          {
            tag: 'Parsel 1/4 · Çift Kök',
            title: 'Hesap Makinesi Testi 1: Kareköklü Çift Payda (Z_H)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'Makineni al ve şu ifadeyi parça parça tuşla: $$Z_H = \\dfrac{85 - 79}{\\sqrt{\\dfrac{64}{40} + \\dfrac{45}{50}}}$$',
              tasks: [
                {
                  prompt: '1. Parsel: Önce <strong>payı</strong> ve <strong>karekökün içini</strong> ayrı bul (<code>64 ÷ 40 + 45 ÷ 50 =</code>):',
                  fields: [
                    { label: 'Pay', answer: 6, tol: 0.01, wrongHint: '85 − 79 = 6.' },
                    { label: 'Kök içi', answer: 2.5, tol: 0.02, wrongHint: '64/40 = 1.6, 45/50 = 0.9 → 1.6 + 0.9 = 2.5.' }
                  ],
                  okMsg: 'Doğru! Kök içi = 2.5.'
                },
                {
                  prompt: '2. Parsel: Şimdi <code>√(2.5)</code> değerini al, sonra <code>6 ÷ SE</code> tuşla:',
                  fields: [
                    { label: 'SE = √2.5', answer: 1.5811, tol: 0.02, wrongHint: 'Makinede √(2.5) = 1.5811.' },
                    { label: 'Z_H', answer: 3.79, tol: 0.04, traps: [{ val: 2.4, msg: 'Karekök almadan bölmüşsün (6/2.5 = 2.4)! Paydada √2.5 = 1.5811 var!' }], wrongHint: '6 / 1.5811 = 3.7947.' }
                  ],
                  okMsg: 'Tam isabet! Karekök + parantez kusursuz.',
                  work: '64/40 + 45/50 = 2.5  →  √2.5 = 1.5811  →  6 / 1.5811 = 3.7947'
                }
              ],
              verdict: 'Parsel 1 geçti: Z_H = 3.79 (Kök içini önce hesaplayıp sonra √ almak hata riskini sıfırlar!).'
            }
          },
          {
            tag: 'Parsel 2/4 · İki Oran',
            title: 'Hesap Makinesi Testi 2: İki Oran Küçük Ondalık Payda',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: 'Makineni al ve parselleyerek hesapla: $$Z_H = \\dfrac{0.65 - 0.45}{\\sqrt{0.55 \\times 0.45 \\times \\left(\\dfrac{1}{80} + \\dfrac{1}{120}\\right)}}$$',
              tasks: [
                {
                  prompt: '1. Parsel: <code>0.55 × 0.45</code> ve <code>1 ÷ 80 + 1 ÷ 120</code> (en az 4 ondalık tut!):',
                  fields: [
                    { label: '0.55×0.45', answer: 0.2475, tol: 0.002, wrongHint: '0.55 × 0.45 = 0.2475.' },
                    { label: '1/80 + 1/120', answer: 0.0208, tol: 0.001, wrongHint: '0.0125 + 0.00833 = 0.02083.' }
                  ],
                  okMsg: 'Süper! İki parçayı çarpıp karekök alacağız.'
                },
                {
                  prompt: '2. Parsel: <code>√(0.2475 × 0.020833)</code> → sonra <code>0.20 ÷ SE</code>:',
                  fields: [
                    { label: 'SE', answer: 0.0718, tol: 0.003, wrongHint: '√(0.005156) = 0.0718.' },
                    { label: 'Z_H', answer: 2.79, tol: 0.05, wrongHint: '0.20 / 0.0718 = 2.785.' }
                  ],
                  okMsg: 'Harika — küçük ondalıkları hiç kaçırmadın!',
                  work: '0.2475 × 0.020833 = 0.005156  →  SE = √0.005156 = 0.0718  →  Z_H = 0.20 / 0.0718 = 2.79'
                }
              ],
              verdict: 'Parsel 2 geçti: SE = 0.0718, Z_H = 2.79.'
            }
          },
          {
            tag: 'Parsel 3/4 · r & t_r',
            title: 'Hesap Makinesi Testi 3: Sxx, Syy, Sxy → r → t_r Zinciri',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: 'Veriler: $n = 8, \\sum X = 32, \\sum Y = 48, \\sum X^2 = 160, \\sum Y^2 = 340, \\sum XY = 224$. Makinenle parselleyip $r$ ve $t_r$ değerlerini çıkar:',
              tasks: [
                {
                  prompt: '1. Parsel: $S_{xx}, S_{yy}, S_{xy}$ (makinede ör. <code>160 − 32² ÷ 8 =</code>):',
                  fields: [
                    { label: 'Sxx', answer: 32, tol: 0.05, wrongHint: '160 − 1024/8 = 160 − 128 = 32.' },
                    { label: 'Syy', answer: 52, tol: 0.05, wrongHint: '340 − 2304/8 = 340 − 288 = 52.' },
                    { label: 'Sxy', answer: 32, tol: 0.05, wrongHint: '224 − (32×48)/8 = 224 − 192 = 32.' }
                  ],
                  okMsg: 'Üçü de net: 32, 52, 32!'
                },
                {
                  prompt: '2. Parsel: $r = 32 / \\sqrt{32 \\times 52}$ ve $t_r = r \\sqrt{(8-2)/(1-r^2)}$ tuşla:',
                  fields: [
                    { label: 'r', answer: 0.7845, tol: 0.015, wrongHint: '32 / √1664 = 32 / 40.792 = 0.7845.' },
                    { label: 't_r', answer: 3.10, tol: 0.06, wrongHint: '0.7845 × √(6 / (1 − 0.7845²)) = 0.7845 × √(6 / 0.3846) = 3.098.' }
                  ],
                  okMsg: 'Kusursuz! t_r hesabındaki iç içe parantezi makinede eksiksiz çözdün.',
                  work: 'r = 32/√1664 = 0.7845  |  R² = 0.6154  |  t_r = 0.7845 × √(6/0.3846) = 3.10'
                }
              ],
              verdict: 'Parsel 3 geçti: r = 0.7845, t_r = 3.10.'
            }
          },
          {
            tag: 'Parsel 4/4 · t² = F',
            title: 'Hesap Makinesi Testi 4: ANOVA F ve Eğim t Sağlaması (t² = F)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'Veriler: $n = 10$ ($sd = 8$), $S_{xx} = 25, S_{yy} = 200, S_{xy} = 50$. Makinenle önce ANOVA\'dan $F$, sonra katsayı testinden $t_{\\hat{\\beta}_1}$ bulup <strong>$t^2 = F$</strong> sağlamasını gör!',
              tasks: [
                {
                  prompt: '1. Parsel (ANOVA): $B = 50/25$, $SSR = B \\cdot 50$, $MSE = (200 - SSR)/8$, $F = SSR/MSE$:',
                  fields: [
                    { label: 'MSE', answer: 12.5, tol: 0.05, wrongHint: 'B = 2, SSR = 100, SSE = 100 → MSE = 100 / 8 = 12.5.' },
                    { label: 'F', answer: 8, tol: 0.05, wrongHint: 'F = 100 / 12.5 = 8.00.' }
                  ],
                  okMsg: 'Doğru! F = 8.00.'
                },
                {
                  prompt: '2. Parsel (Eğim t): $s = \\sqrt{12.5}$, $s_{\\hat{\\beta}_1} = s / \\sqrt{25}$, $t_{\\hat{\\beta}_1} = 2 / s_{\\hat{\\beta}_1}$:',
                  fields: [
                    { label: 's_β1', answer: 0.7071, tol: 0.015, wrongHint: 's = √12.5 = 3.5355 → s_β1 = 3.5355 / 5 = 0.7071.' },
                    { label: 't_β1', answer: 2.8284, tol: 0.04, wrongHint: '2 / 0.7071 = 2.8284. Şimdi karesini al: 2.8284² = 8.00 == F!' }
                  ],
                  okMsg: '2.8284² = 8.00 == F! Makinen de elin de sınava 100% hazır — artık Final Provasına geçebilirsin!',
                  work: 's = √12.5 = 3.5355  |  s_β1 = 0.7071  |  t_β1 = 2.8284  →  2.8284² = 8.00 == F ✓'
                }
              ],
              verdict: 'Tüm hesap makinesi parselleri tamam! Şimdi "Son Adımı Tamamla & Final Provasına Geç →" butonuna bas.'
            }
          }
        ]
      }
    ]
  };
})();
