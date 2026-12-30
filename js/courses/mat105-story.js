/**
 * MAT105 — Adım Adım Sınav & Formül Simülatörü
 * 1) Vize (Dağılımlar) · 2) Bilinmesi Gerekenler (sade + ★ Önemli etiketli) ·
 * 3) Grafikler · 4–11) Formül 1/8 → 8/8 (her biri 5 soru = 40 soru + 7 Karma Kontrol) ·
 * 12) Hesap Makinesi (4 parsel) → Final Provası.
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
    unif:   { sheetImg: MSHEET, left: '3.6%', top: '25.7%', width: '72.3%', height: '8.0%',  label: 'Vize · Düzgün' },
    exp:    { sheetImg: MSHEET, left: '3.6%', top: '33.7%', width: '65.7%', height: '7.7%',  label: 'Vize · Üstel' },
    bern:   { sheetImg: MSHEET, left: '3.6%', top: '41.6%', width: '67.3%', height: '5.1%',  label: 'Vize · Bernoulli' },
    binom:  { sheetImg: MSHEET, left: '3.6%', top: '46.5%', width: '81.4%', height: '7.3%',  label: 'Vize · Binom' },
    negbin: { sheetImg: MSHEET, left: '3.6%', top: '53.6%', width: '81.4%', height: '9.1%',  label: 'Vize · Negatif Binom' },
    geom:   { sheetImg: MSHEET, left: '3.6%', top: '63.6%', width: '75.6%', height: '5.6%',  label: 'Vize · Geometrik' },
    hyper:  { sheetImg: MSHEET, left: '3.6%', top: '69.0%', width: '89.6%', height: '11.9%', label: 'Vize · Hipergeometrik' },
    pois:   { sheetImg: MSHEET, left: '3.6%', top: '80.9%', width: '61.6%', height: '7.3%',  label: 'Vize · Poisson' },
    z:      { sheetImg: MSHEET, left: '3.6%', top: '88.7%', width: '22.8%', height: '7.5%',  label: 'Vize · Normal (Z)' }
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
    formulaDock: {
      defaultSheetId: 'final',
      sheets: [
        {
          id: 'final',
          label: 'Final Kâğıdı',
          img: 'assets/mat105/sheet.png',
          zones: [
            { id: 'f1', ...BOX.f1, zoomImg: IMG.f1 },
            { id: 'f2', ...BOX.f2, zoomImg: IMG.f2 },
            { id: 'f3', ...BOX.f3, zoomImg: IMG.f3 },
            { id: 'f4', ...BOX.f4, zoomImg: IMG.f4 },
            { id: 'f5', ...BOX.f5, zoomImg: IMG.f5 },
            { id: 'f6', ...BOX.f6, zoomImg: IMG.f6 },
            { id: 'f7', ...BOX.f7, zoomImg: IMG.f7 },
            { id: 'f8', ...BOX.f8, zoomImg: IMG.f8 }
          ]
        },
        {
          id: 'midterm',
          label: 'Vize Kâğıdı',
          img: MSHEET,
          zones: [
            { id: 'm-desc',   ...MBOX.desc,   zoomImg: MIMG.desc },
            { id: 'm-unif',   ...MBOX.unif,   zoomImg: MIMG.unif },
            { id: 'm-exp',    ...MBOX.exp,    zoomImg: MIMG.exp },
            { id: 'm-bern',   ...MBOX.bern,   zoomImg: MIMG.bern },
            { id: 'm-binom',  ...MBOX.binom,  zoomImg: MIMG.binom },
            { id: 'm-negbin', ...MBOX.negbin, zoomImg: MIMG.negbin },
            { id: 'm-geom',   ...MBOX.geom,   zoomImg: MIMG.geom },
            { id: 'm-hyper',  ...MBOX.hyper,  zoomImg: MIMG.hyper },
            { id: 'm-pois',   ...MBOX.pois,   zoomImg: MIMG.pois },
            { id: 'm-z',      ...MBOX.z,      zoomImg: MIMG.z }
          ]
        }
      ]
    },
    chapters: [
      /* =====================================================================
       * BÖLÜM 1 — VİZE (SADECE 9 DAĞILIM · KISA, NET, ★ ÖNEMLİ ETİKETLİ)
       * ===================================================================== */
      {
        lessonId: 'mat105-1-1',
        shortTitle: 'Vize (Dağılımlar)',
        moduleLabel: 'Vize Hatırlatma',
        defaultSheetId: 'midterm',
        scenes: [
          {
            tag: 'Başlangıç',
            title: 'Önce Kısa Vize Hatırlatması (Dağılımlar)',
            visual: 'mat-intro',
            intro: {
              lead: 'Sözel kısımda boğulmamak için vize dağılımlarını ve güncel sözel bilgileri iki kısa bölüme ayırdık. Önce vize kâğıdındaki 9 isimsiz dağılımı tek tek hızlıca hatırlayıp 6 soruda pekiştireceğiz, sonra hemen güncel bilgilere ve bol soru çözmeli final formüllerine geçeceğiz.',
              points: [
                'Sınavda özellikle vurgulanan başlıkların yanında ★ Önemli etiketi göreceksin.',
                'Bildiğin bir turu veya eşleştirmeyi istersen alttaki "Bu kısmı geç" linkiyle tek tıkla atlayabilirsin.'
              ]
            }
          },
          {
            tag: 'Vize Kâğıdı',
            title: 'Vize Kâğıdındaki 9 Dağılım',
            visual: 'mat-sheet-tour',
            tour: {
              sheetImg: MSHEET,
              items: [
                {
                  name: '1. Sürekli Düzgün (Uniform)',
                  zoomImg: MIMG.unif,
                  sheetBox: MBOX.unif,
                  body: 'Bir olay belirli bir [a, b] aralığındaki her noktada tamamen eşit olasılıkla gerçekleşiyorsa Düzgün dağılım kullanılır.',
                  examples: ['"Otobüs durağa 0 ile 15 dakika arasında her an eşit olasılıkla gelmektedir."']
                },
                {
                  name: '2. Üstel (Exponential)',
                  zoomImg: MIMG.exp,
                  sheetBox: MBOX.exp,
                  body: 'İki Poisson olayı arasındaki bekleme süresini veya cihaz ömrünü (belleksizlik özelliğiyle) modeller. Bu kâğıtta ortalama doğrudan μ = λ olarak alınır.',
                  examples: ['"Bankaya ardışık gelen iki müşteri arasında geçen bekleme süresi."']
                },
                {
                  name: '3. Bernoulli',
                  important: true,
                  zoomImg: MIMG.bern,
                  sheetBox: MBOX.bern,
                  body: 'Tek bir deneme yapılır ve yalnızca iki olası sonuç (başarı = 1, başarısızlık = 0) vardır.',
                  examples: ['"Seçilen tek bir ürünün sağlam veya kusurlu çıkması."']
                },
                {
                  name: '4. Binom',
                  important: true,
                  zoomImg: MIMG.binom,
                  sheetBox: MBOX.binom,
                  body: 'Deneme sayısı n sabittir; birbirinden bağımsız (iadeli) n denemede toplam x başarı gelme olasılığını verir.',
                  examples: ['"50 bağımsız atışta toplam 3 isabet gelme olasılığı."']
                },
                {
                  name: '5. Negatif Binom',
                  important: true,
                  zoomImg: MIMG.negbin,
                  sheetBox: MBOX.negbin,
                  body: 'Binomdan farkı hedef başarı sayısı k\'nın sabit olmasıdır; k. başarının tam x. denemede gerçekleşme olasılığını verir (son deneme başarıya kilitlendiği için kombinasyonda (x−1, k−1) yazar).',
                  examples: ['"3. başarının tam 50. denemede gerçekleşme olasılığı."']
                },
                {
                  name: '6. Geometrik',
                  important: true,
                  zoomImg: MIMG.geom,
                  sheetBox: MBOX.geom,
                  body: 'Negatif Binom\'un k = 1 özel halidir; ilk başarının tam x. denemede gerçekleşme olasılığını verir.',
                  examples: ['"Zar atıldığında ilk 6\'nın tam 4. atışta gelme olasılığı."']
                },
                {
                  name: '7. Hipergeometrik',
                  important: true,
                  zoomImg: MIMG.hyper,
                  sheetBox: MBOX.hyper,
                  body: 'Sonlu bir topluluktan geri koymadan (iadesiz) çekim yapıldığında elde edilen başarı sayısını verir.',
                  examples: ['"10 sağlam, 4 bozuk ampulden iadesiz 3 tane çekildiğinde bozuk sayısı."']
                },
                {
                  name: '8. Poisson',
                  important: true,
                  zoomImg: MIMG.pois,
                  sheetBox: MBOX.pois,
                  body: 'Belirli bir zaman, alan veya hacimde gerçekleşen nadir olay sayısını modeller; ortalama ve varyansı birbirine (λ) eşittir.',
                  examples: ['"Bir çağrı merkezine 1 saatte gelen ortalama acil arama sayısı."']
                },
                {
                  name: '9. Normal (Z)',
                  zoomImg: MIMG.z,
                  sheetBox: MBOX.z,
                  body: 'Ortalama = medyan = mod olan simetrik çan eğrisidir; Z = (x − μ)/σ ile standartlaştırılır.',
                  examples: ['"Boy, ağırlık ve sınav notları gibi çan eğrisine uyan sürekli ölçümler."']
                }
              ]
            }
          },
          {
            tag: 'Hızlı Kontrol',
            title: 'Vize Dağılımları — 6 Hızlı Eşleştirme',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['Binom', 'Negatif Binom', 'Geometrik', 'Hipergeometrik', 'Poisson', 'Üstel'],
              items: [
                { important: true, prompt: '10 sağlam, 4 bozuk ampulden iadesiz 3 tane çekildiğinde bozuk sayısı:', answer: 'Hipergeometrik', hint: 'İadesiz çekim = Hipergeometrik.', sheetBox: MBOX.hyper, zoomImg: MIMG.hyper },
                { important: true, prompt: '3. başarının tam 50. denemede gerçekleşme olasılığı:', answer: 'Negatif Binom', hint: 'Hedef başarı k sabit; 3. başarının tam 50. denemede gelmesi = Negatif Binom.', sheetBox: MBOX.negbin, zoomImg: MIMG.negbin },
                { important: true, prompt: '50 bağımsız denemede toplam 3 başarı gelme olasılığı:', answer: 'Binom', hint: 'Deneme sayısı n sabit = Binom.', sheetBox: MBOX.binom, zoomImg: MIMG.binom },
                { important: true, prompt: 'Zar atıldığında ilk 6\'nın tam 4. atışta gelmesi:', answer: 'Geometrik', hint: 'İlk başarının tam x. denemede gelmesi = Geometrik.', sheetBox: MBOX.geom, zoomImg: MIMG.geom },
                { important: true, prompt: 'Bir çağrı merkezine 1 saatte gelen ortalama acil arama sayısı:', answer: 'Poisson', hint: 'Belirli zaman aralığında nadir olay sayısı = Poisson.', sheetBox: MBOX.pois, zoomImg: MIMG.pois },
                { prompt: 'Bankaya ardışık gelen iki müşteri arasındaki bekleme süresi (belleksiz):', answer: 'Üstel', hint: 'İki olay arası bekleme süresi = Üstel.', sheetBox: MBOX.exp, zoomImg: MIMG.exp }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 2 — BİLİNMESİ GEREKENLER (GÜNCEL SÖZEL KURALLAR · 2 KART + KISA TEST)
       * ===================================================================== */
      {
        lessonId: 'mat105-1-1',
        shortTitle: 'Bilinmesi Gerekenler',
        moduleLabel: 'Güncel Sözel Bilgiler',
        scenes: [
          {
            tag: 'Örnekleme',
            title: '4 Örnekleme Türü (Tek Bakışta Farkları)',
            visual: 'mat-intro',
            intro: {
              lead: 'Sınavda eşleştirme olarak özellikle vurgulanan 4 örnekleme türünü tek ekranda karşılaştır: Tabakalıda her gruptan birkaç kişi seçersin, Kümede ise birkaç grubu seçip içindeki herkesi alırsın.',
              pointsTitle: '★ Sınavda Önemli · 4 Örnekleme Türü',
              points: [
                'Basit Rastgele: Gruplama yoktur; kitledeki herkesin seçilme şansı eşittir (torbadan kura çekmek gibi).',
                'Tabakalı: Önce benzer gruplara (bölüm, yaş vb.) ayrılır, ardından HER gruptan oranlı olarak birkaç kişi çekilir.',
                'Küme: Doğal gruplardan (mahalle, il, okul) birkaç tanesi seçilir ve o seçilen grupların TAMAMI incelenir.',
                'Sistematik: Rastgele başlanıp sabit aralıkla her k. birim seçilir (üretim bandında her 20. ürün gibi).'
              ]
            }
          },
          {
            tag: 'Sınav Kuralları',
            title: 'Doğru / Yanlış İçin 4 Altın Kural',
            visual: 'mat-intro',
            intro: {
              lead: 'Finalin Doğru/Yanlış bloğunda özellikle sorulan 4 sözel kural bunlardır:',
              pointsTitle: '★ Sınavda Önemli · 4 Altın Kural',
              points: [
                'Ayrık ≠ Bağımsız ve Koşullu Olasılık: Boş olmayan iki ayrık olay aynı anda olamayacağı için asla bağımsız olamaz. Bağımsızsa P(A | B) = P(A) ve P(A ∩ B) = P(A)·P(B) olur.',
                'Tip I (α) ve Tip II (β) Hata: Doğru H₀\'ı reddetmek Tip I (α), yanlış H₀\'ı reddedememek Tip II (β) hatasıdır. İkisini birden azaltmanın yolu örneklem büyüklüğü n\'yi arttırmaktır.',
                'Örneklem Genişliği (n) ve CLT: n arttıkça standart hata (σ/√n) küçülür, güven aralığı daralır ve n ≥ 30 olduğunda örneklem ortalaması yaklaşık normal dağılır.',
                'Çarpıklık ve Korelasyon: Sağa çarpık dağılımda Ortalama > Medyan olur. r = −0.90 çok güçlü negatif ilişkidir; R² = r² her zaman pozitiftir.'
              ]
            }
          },
          {
            tag: 'Örnekleme Testi',
            title: '4 Örnekleme Türü — Hızlı Eşleştirme',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['Basit Rastgele', 'Tabakalı', 'Küme', 'Sistematik'],
              items: [
                { important: true, prompt: 'Üniversitedeki her bölümden kendi öğrenci oranına göre rastgele seçim yapmak:', answer: 'Tabakalı', hint: 'Her gruptan oranlı çekim = Tabakalı.' },
                { important: true, prompt: 'Şehirdeki mahallelerden 5 mahalle seçip o mahallelerdeki TÜM evleri incelemek:', answer: 'Küme', hint: 'Seçilen grupların tamamını inceleme = Küme.' },
                { important: true, prompt: 'Üretim bandından rastgele başlayıp her 20. ürünü kontrole almak:', answer: 'Sistematik', hint: 'Sabit aralıkla her k. birim = Sistematik.' },
                { important: true, prompt: 'Sınıftaki tüm öğrencilerin isimlerini torbaya atıp eşit şansla 10 kişi çekmek:', answer: 'Basit Rastgele', hint: 'Gruplama yok, herkes eşit şanslı = Basit Rastgele.' }
              ]
            }
          },
          {
            tag: 'Doğru / Yanlış',
            title: 'Sınav Tuzakları — 6 Hızlı D/Y',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'tf',
              options: ['Doğru', 'Yanlış'],
              items: [
                { important: true, prompt: 'A ve B boş olmayan iki ayrık olaysa aynı zamanda bağımsızdırlar.', answer: 'Yanlış', hint: 'Boş olmayan iki ayrık olay asla bağımsız olamaz.' },
                { important: true, prompt: 'A ve B bağımsız olaylar ise P(A | B) = P(A) olur.', answer: 'Doğru', hint: 'Bağımsızlıkta B\'nin gerçekleşmesi A\'nın olasılığını değiştirmez.' },
                { important: true, prompt: 'Gerçekte doğru olan H₀ hipotezini yanlışlıkla reddetmek Tip I Hata (α) olarak adlandırılır.', answer: 'Doğru', hint: 'Doğru H₀ reddi = Tip I Hata (α).' },
                { important: true, prompt: 'Hem Tip I (α) hem Tip II (β) hata olasılıklarını aynı anda azaltmanın yolu örneklem büyüklüğünü (n) arttırmaktır.', answer: 'Doğru', hint: 'Büyük n ile hem α hem β aynı anda küçültülebilir.' },
                { important: true, prompt: 'Örneklem büyüklüğü n arttıkça standart hata büyür ve güven aralığı genişler.', answer: 'Yanlış', hint: 'SE = σ/√n — n büyüdükçe standart hata KÜÇÜLÜR, güven aralığı DARALIR.' },
                { prompt: 'Sağa çarpık bir dağılımda Ortalama, Medyandan daha büyüktür.', answer: 'Doğru', hint: 'Sağdaki büyük uç değerler ortalamayı sağa çeker: Ortalama > Medyan.' }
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
            title: 'Sınavda Çizilebilecek 3 Grafik',
            visual: 'mat-intro',
            intro: {
              lead: 'Formül hesaplarına geçmeden önce sınav kâğıdında çizmeyi bilmen gereken 3 temel grafiği sırayla göreceğiz. (Hipotez testinin red bölgesi çan eğrisini ise birazdan hipotez testine girerken göreceğiz.)',
              points: [
                'Histogram ve Frekans Poligonu: Sınıflanmış veriyi bitişik çubuklarla ve orta noktaları birleştiren çizgiyle gösterme.',
                'Kutu Grafiği (Box-Plot): Çeyrekleri ve aykırı değer sınırını bulup kutu ve bıyıkları çizme (ardından senin hesaplayacağın bir alıştırma).',
                'Serpilme Diyagramı: X ve Y ikililerini düzleme yerleştirip regresyon doğrusunu çizme ve yorumlama.'
              ]
            }
          },
          {
            tag: 'Grafik 1/4 · Histogram',
            title: 'Histogram & Frekans Poligonu Nasıl Çizilir?',
            visual: 'mat-graph',
            graph: {
              kind: 'histogram',
              prompt: 'Sınıflanmış veri: 0–10 (f=4), 10–20 (f=8), 20–30 (f=12), 30–40 (f=6), 40–50 (f=2).',
              steps: [
                { text: 'Yatay eksene <strong>sınıf aralıklarını</strong> (0–10, 10–20...), dikey eksene <strong>frekansları (f)</strong> eşit aralıklarla yerleştir.' },
                { text: '<strong>Histogram:</strong> Çubukları <strong>bitişik</strong> çiz (boşluk bırakırsan sütun grafiği olur). Her çubuğun yüksekliği o sınıfın frekansı kadardır.' },
                { text: '<strong>Frekans Poligonu:</strong> Her sınıfın orta noktasını <strong>(Alt + Üst) / 2</strong> ile bul (5, 15, 25, 35, 45), üst orta noktaları düz çizgiyle birleştir ve iki ucu eksene (0\'a) indir.' }
              ]
            }
          },
          {
            tag: 'Grafik 2/4 · Box-Plot',
            title: 'Kutu Grafiği (Box-Plot) & Aykırı Değer Nasıl Çizilir?',
            visual: 'mat-graph',
            graph: {
              kind: 'boxplot',
              prompt: 'Sıralı veri (n = 9): <strong>10, 12, 14, 16, 18, 20, 22, 24, 42</strong>.',
              steps: [
                { text: 'Önce veriyi küçükten büyüğe sırala ve yatay bir <strong>sayı doğrusu</strong> çiz.' },
                { text: '<strong>Kutuyu çiz:</strong> Ortadaki sayı $Q_2 = 18$ (medyan). Alt yarının [10,12,14,16] medyanı $Q_1 = 13$, üst yarının [20,22,24,42] medyanı $Q_3 = 23$. Kutuyu $Q_1$\'den $Q_3$\'e çizip içine $Q_2$ çizgisini at.' },
                { text: '<strong>Bıyıklar & Sınırlar:</strong> $IQR = Q_3 - Q_1 = 10$. Alt sınır $= Q_1 - 1.5 \\cdot IQR = -2$, üst sınır $= Q_3 + 1.5 \\cdot IQR = 38$. Sol bıyık sınır içindeki en küçük veriye (10), sağ bıyık sınır içindeki en büyük veriye (<strong>24</strong>) uzatılır.' },
                { text: '<strong>Aykırı Değer:</strong> $42 > 38$ olduğu için bıyığı asla 42\'ye uzatma — <strong>42\'yi ayrı bir nokta veya yıldız (*)</strong> olarak işaretle.' }
              ]
            }
          },
          {
            tag: 'Grafik 3/4 · Sen Çöz',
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
            tag: 'Grafik 4/4 · Serpilme',
            title: 'Serpilme Diyagramı (Scatter Plot) & Regresyon Doğrusu Çizimi',
            visual: 'mat-graph',
            graph: {
              kind: 'scatter',
              prompt: 'Örnek veri: (1, 2), (2, 3), (3, 5), (4, 6) ve regresyon doğrusu $\\hat{Y} = 0.5 + 1.4X$. Sınav kâğıdında 4 adımda çiz:',
              steps: [
                { text: '<strong>Eksenleri eşit ölçekle:</strong> Yataya bağımsız ($X$), dikeye bağımlı ($Y$) yaz. Sayıları tablodaki gibi gelişigüzel değil, en küçükten en büyüğe eşit adımlarla böl (veriler 50–90 gibi büyükse sıfırın yanına küçük bir zikzak koyup atlayabilirsin).' },
                { text: '<strong>Çiftleri nokta olarak koy (birleştirme!):</strong> Her $(x_i, y_i)$ çiftini kesişim yerine nokta (veya ×) olarak işaretle. Noktaları asla sırayla birbirine bağlama; dağınık hâlde kalacaklar.' },
                { text: '<strong>Regresyon doğrusunu ekle (istenirse):</strong> $\\hat{Y} = 0.5 + 1.4X$ denklemine iki uç $X$ değeri ver: $X = 1 \\Rightarrow \\hat{Y} = 1.9$ ve $X = 4 \\Rightarrow \\hat{Y} = 6.1$. Bu iki noktadan tek düz çizgi çek — <strong>sağlama:</strong> doğru mutlaka ortalama noktası $(\\bar{x}, \\bar{y}) = (2.5, 4)$ üzerinden geçmelidir!' },
                { text: '<strong>Tek cümleyle yorumla:</strong> Noktalar sağa yukarı ve çizgiye yakın gittiği için "güçlü pozitif doğrusal ilişki ($r > 0$)" yaz. Sağa aşağı inseydi negatif ($r < 0$, $B$ de eksi), dağınık kalsaydı ilişki yok ($r \\approx 0$) derdin.' }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 3 — FORMÜL 1/8: STANDART HATA (σ/√n, S/√n) & Sp² (GİRİŞ + 5 SORU)
      /* =====================================================================
       * BÖLÜM 4 — FORMÜL 1/8: ÖRNEKLEME DAĞILIMLARI, SE & Sp² (ÇALIŞMA SORULARI 1, 2, 3, 12)
       * ===================================================================== */
      {
        lessonId: 'mat105-2-1',
        shortTitle: 'Formül 1/8',
        moduleLabel: 'Standart Hata & Sp²',
        scenes: [
          {
            tag: 'Başlangıç',
            title: 'Final Kâğıdını Baştan Sona Bitiriyoruz',
            visual: 'mat-intro',
            intro: {
              lead: 'Önündeki final formül kâğıdı toplam <strong>8 bloktan</strong> oluşuyor. En üstten başlayıp tek tek hepsini bitireceğiz: önce o bloğu ne zaman açtığımızı konuşacağız, hemen arkasından gerçek bir çalışma sorusunu birlikte çözeceğiz, sonra kalan soruları sen kendin çözeceksin.',
              fullSheet: true,
              points: [
                'Formülleri ezberlemene gerek yok — sağdaki kâğıt hep açık, bloğa tıklayıp büyütebilirsin.',
                '<strong>İlk 4 blok (1/8 – 4/8):</strong> Olasılık ve Hipotez Testleri (Çalışma Soruları 1–15).',
                '<strong>Son 4 blok (5/8 – 8/8):</strong> Korelasyon, Regresyon, ANOVA ve Güven Aralığı (Çalışma Soruları 16–25).'
              ]
            }
          },
          {
            tag: 'Formül 1/8',
            title: '1. Blok — Standart Hata ve Birleştirilmiş Varyans',
            visual: 'mat-intro',
            intro: {
              name: '1. Blok: Standart Hata & Sp²',
              lead: 'Kâğıdın en üst bloğuyla başlıyoruz. Sınavda sana hipotez testi sormayıp düz <strong>"seçilen makinelerin ortalamasının 15\'ten büyük olma olasılığı nedir?"</strong> ya da <strong>"oranın 0.2 ile 0.6 arasında çıkma olasılığı nedir?"</strong> derse hemen buraya bakıyorsun.',
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> μ kitle ortalaması, x̄ senin seçtiğin grubun ortalaması, n kaç tane seçtiğin, σ kitle standart sapması (kareli gelirse varyans!), P kitle oranı, p̂ örneklem oranı. Başı σ ile başlayanların hepsi kısaca <em>standart hata</em> demek.',
                '<strong>Üstteki 3 formülden hangisi?</strong> Soruda <em>ortalama</em> olasılığı soruyorsa ilkine, <em>yüzde/oran</em> olasılığı soruyorsa ikincisine, <em>iki farklı markanın ortalamasını</em> kıyaslama olasılığı soruyorsa üçüncüsüne bakıyorsun. Hepsinde standart hatayı bulup Z tablosuna gidiyorsun.',
                '<strong>Ufak ama kritik not:</strong> Hoca genelde standart sapma yerine "varyans = 2" verir; zaten karekökünü alacaksın, sakın 2\'yi olduğu gibi yazma.',
                '<strong>En alttaki Sp² şimdilik aklında dursun:</strong> İki küçük grubun varyanslarını tek havuzda birleştirmeye yarıyor, 3. blokta işimize yarayacak. Gel şimdi 1. çalışma sorusu üzerinden tek tek görelim.'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 1 · Birlikte Çözelim',
            title: 'Çalışma Sorusu 1 — Gel Birlikte Bakalım',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'Bir fabrikada üretilen pompalar saatte <mark data-hl="mu">ortalama 13 ton</mark> su boşaltıyor. <mark data-hl="var">Varyansın önceden 2 olduğu</mark> biliniyor. <mark data-hl="n">14 yeni makine</mark> deneniyor. Denenen makinelerin boşalttıkları suyun <mark data-hl="ask">ortalama 15 tondan fazla olma olasılığı</mark> nedir?',
              steps: [
                {
                  highlights: ['mu', 'var', 'ask'],
                  text: 'Bak karşına böyle bir soru geldi. İlk dikkatini çeken şey ne? Anlamlılık düzeyi (α) yok, hipotez testi demiyor — dümdüz <strong>"15 tondan fazla olma olasılığı nedir?"</strong> diyor. Demek ki 1. bloktayız.'
                },
                {
                  highlights: ['var', 'n'],
                  showSheet: true,
                  text: 'Hemen tuzağı yakalayalım: soruda standart sapma değil <strong>varyans 2</strong> demiş. O yüzden 2\'yi n = 14\'e bölüp karekökünü alıyoruz; standart hatamız böyle çıkıyor:'
                },
                {
                  highlights: ['mu', 'var', 'n'],
                  text: 'Standart hatayı (SE) bulduktan sonra sorunun istediği 15 ile ortalama 13\'ün farkını buna bölüp Z\'yi çıkarıyoruz:',
                  calc: 'SE = √(2 / 14) = √0.1429 = 0.3780\nZ  = (15 - 13) / 0.3780 = 2 / 0.3780 = 5.29'
                },
                {
                  highlights: ['ask'],
                  text: 'Z = 5.29 çıktı. Z tablosu zaten 3.49\'da bitiyor, 5.29 onun çok ötesinde — yani 15\'ten büyük gelme ihtimali neredeyse sıfır. Gördün mü ne kadar düz? Şimdi 2. soruyu aynı kafayla sen dene.',
                  table: 'Z tablosu: Z = 5.29 > 3.49 → P(Z > 5.29) ≈ 0',
                  verdict: 'P(x̄ > 15) ≈ 0 (neredeyse imkânsızdır).'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 2 · Sen Çöz',
            title: 'Çalışma Sorusu 2 — A Maddesi Oranı',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'Bir fabrikada üretilen ürünlerde A maddesinin yüksek çıkma olasılığı <mark data-hl="p">P = 0.5</mark> olarak veriliyor. Bu ürünlerden <mark data-hl="n">40 tanesi</mark> rasgele seçiliyor. A maddesinin yüksek çıkma oranının <mark data-hl="ask">0.2 ile 0.6 arasında olma olasılığı</mark> nedir?',
              tasks: [
                {
                  prompt: '1. Adım: Kâğıttan uygun standart hata formülünü seçip hesapla:',
                  fields: [
                    { label: 'SE', answer: 0.0791, tol: 0.003, hl: 'p', wrongHint: 'Oran standart hatası: σ_p = √(P(1−P)/n) = √(0.5 × 0.5 / 40) = 0.0791.' }
                  ],
                  okMsg: 'Doğru! σ_p = 0.0791.'
                },
                {
                  prompt: '2. Adım: Alt sınır (0.2) ve üst sınır (0.6) için Z değerlerini hesapla:',
                  fields: [
                    { label: 'Z₁', answer: -3.79, tol: 0.05, hl: 'ask', wrongHint: 'Z₁ = (0.2 − 0.5) / 0.0791 = −3.79.' },
                    { label: 'Z₂', answer: 1.26, tol: 0.04, hl: 'ask', wrongHint: 'Z₂ = (0.6 − 0.5) / 0.0791 = +1.26.' }
                  ],
                  okMsg: 'Doğru! Z tablosundan P(−3.79 < Z < 1.26) = 0.8970 − 0.0001 ≈ 0.897.',
                  work: 'σ_p = √(0.25/40) = 0.0791  |  Z₁ = -3.79, Z₂ = 1.26  |  P ≈ 0.897 (%89.7)'
                }
              ],
              verdict: 'P(0.2 < p̂ < 0.6) = P(−3.79 < Z < 1.26) ≈ 0.897.'
            }
          },
          {
            tag: 'Çalışma Sorusu 3 · Sen Çöz',
            title: 'Çalışma Sorusu 3 — A ve B Marka Ürünler',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'A marka ürünün varyansı <mark data-hl="a">σ_A² = 1.44, ortalaması μ_A = 23.8</mark> ve seçilen örneklem hacmi <mark data-hl="a">n_A = 50</mark>\'dir. B marka ürünün varyansı <mark data-hl="b">σ_B² = 1.64, ortalaması μ_B = 24.1</mark> ve seçilen örneklem hacmi <mark data-hl="b">n_B = 40</mark>\'tır. Seçilen B marka ürünlerin örneklem ortalamasının, A marka ürünlerin örneklem ortalamasından büyük olma olasılığı nedir?',
              tasks: [
                {
                  prompt: '1. Adım: İki ortalama farkının standart hatasını hesapla:',
                  fields: [
                    { label: 'SE', answer: 0.2642, tol: 0.005, hl: 'a', wrongHint: 'SE = √(σ_B²/n_B + σ_A²/n_A) = √(1.64/40 + 1.44/50) = √0.0698 = 0.2642.' }
                  ],
                  okMsg: 'Doğru! SE = 0.2642.'
                },
                {
                  prompt: '2. Adım: $P(\\bar{X}_B - \\bar{X}_A > 0)$ için Z değerini hesapla:',
                  fields: [
                    { label: 'Z', answer: -1.14, tol: 0.04, hl: 'b', traps: [{ val: 1.14, msg: 'İşarete dikkat! (0 − (24.1 − 23.8)) / 0.2642 = −0.3 / 0.2642 = −1.14.' }], wrongHint: 'Z = (0 − (μ_B − μ_A)) / SE = −0.3 / 0.2642 = −1.1355.' }
                  ],
                  okMsg: 'Doğru! Z tablosundan P(Z > −1.14) = P(Z < +1.14) ≈ 0.872.',
                  work: 'SE = √(1.64/40 + 1.44/50) = 0.2642  |  Z = -0.3/0.2642 = -1.14  |  P(Z > -1.14) ≈ 0.872'
                }
              ],
              verdict: 'P(x̄_B > x̄_A) = P(Z > −1.14) ≈ 0.872 (%87.2).'
            }
          },
          {
            tag: 'Çalışma Sorusu 12 · Ön Adım',
            title: 'Çalışma Sorusu 12 (Ön Adım) — İki Marka Pil',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'A markasından <mark data-hl="g1">n₁ = 12 pil, s₁ = 3.8 saat</mark>; B markasından <mark data-hl="g2">n₂ = 15 pil, s₂ = 4.4 saat</mark> ölçülmüştür. İki grubun ortak (birleştirilmiş) varyansı $S_p^2$ ve serbestlik derecesi $sd$ kaçtır?',
              tasks: [
                {
                  prompt: 'Kâğıttaki $S_p^2$ formülünü kullanarak serbestlik derecesini ve $S_p^2$ değerini hesapla:',
                  fields: [
                    { label: 'sd', answer: 25, tol: 0.01, hl: 'g1', wrongHint: 'İki bağımsız örneklemde sd = n₁ + n₂ − 2 = 12 + 15 − 2 = 25.' },
                    { label: 'Sp²', answer: 17.20, tol: 0.08, hl: 'g2', wrongHint: 's₁ ve s₂ standart sapmadır, karesini al: (11×3.8² + 14×4.4²) / 25 = 429.88 / 25 = 17.195.' }
                  ],
                  okMsg: 'Doğru! Sp² = 17.20 (3. blokta bu sorunun hipotez testini tamamlayacağız).',
                  work: 'Sp² = (11×14.44 + 14×19.36) / 25 = 429.88 / 25 = 17.1952'
                }
              ],
              verdict: 'sd = 25 ve Sp² = 17.20.'
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 5 — FORMÜL 2/8: TEK ÖRNEKLEM (ÇALIŞMA SORULARI 4, 5, 6, 7, 8, ★ 9)
       * ===================================================================== */
      {
        lessonId: 'mat105-3-1',
        shortTitle: 'Formül 2/8',
        moduleLabel: 'Tek Örneklem Testi',
        scenes: [
          {
            tag: 'Önbilgi · Hipotez',
            title: 'Hipotez Testi Nedir? (Önce Mantığını Kapalım)',
            visual: 'mat-intro',
            intro: {
              lead: 'Şimdi 2., 3. ve 4. blokların tamamı <strong>hipotez testi</strong>. Olay aslında bir mahkeme gibi: ortada "bir değişiklik yok, iddia edilen sayı doğrudur" diyen bir başlangıç iddiası (H₀) var, bir de sorunun sınamak istediği karşı iddia (H₁). Sen elindeki veriden tek bir sayı çıkarıp tablodaki sınırla kıyaslıyorsun, bu kadar.',
              points: [
                '<strong>1. H₀ hep "eşittir" der:</strong> Mesela "ortalama 80\'dir". Aksi kanıtlanana kadar bunu doğru kabul ediyoruz.',
                '<strong>2. H₁\'i sorunun son cümlesinden okuyorsun:</strong> "Farklı mı, değişmiş mi?" diyorsa iki uca birden bakarız (çift kuyruk). "Fazla mı, artmış mı?" diyorsa sadece sağ uca (sağ kuyruk). "Az mı, düşmüş mü?" diyorsa sadece sol uca (sol kuyruk).',
                '<strong>3. Tablo sınırı (α):</strong> Hoca α = 0.05 verdiyse Z tablosunda çift kuyruk sınırı ±1.96, tek kuyruk sınırı ±1.645\'tir. Eğer t kullanıyorsak t tablosundan serbestlik derecesine göre sınırı okuyoruz.',
                '<strong>4. Karar cümlesi:</strong> Hesapladığın sayı tablo sınırını aşıp dışarı taşıyorsa <strong>"H₀ RED"</strong> (yani gerçekten fark var); sınırın içinde kalıyorsa <strong>"H₀ REDDEDİLEMEZ"</strong> (yeterli kanıt yok) yazıp soruyu kapatıyorsun.'
              ]
            }
          },
          {
            tag: 'Önbilgi · Red Bölgesi',
            title: 'Red Bölgesini Çan Eğrisinde Görelim',
            visual: 'mat-graph',
            graph: {
              kind: 'bell',
              prompt: 'Sınavda her hipotez testinin sonuna 5 saniyede şu çan eğrisini çizip taralı bölgeyi gösterirsen hem yönü şaşırmazsın hem tam puanı garantilersin:',
              steps: [
                { text: '<strong>Çift Kuyruk (farklı mı?):</strong> α = 0.05 iki uca bölünür. Hem sol (−1.96) hem sağ (+1.96) ucu tara. Hesapladığın sayı taralı alana düşerse <strong>H₀ RED</strong>, ortada kalırsa <strong>H₀ REDDEDİLEMEZ</strong>.' },
                { text: '<strong>Sağ Kuyruk (büyük / fazla mı?):</strong> Sadece sağ ucu (+1.645 veya t tablo değeri) tara. Test değeri bu sınırın sağındaysa <strong>H₀ RED</strong>.' },
                { text: '<strong>Sol Kuyruk (küçük / az mı?):</strong> Sadece sol ucu (−1.645 veya −t tablo değeri) tara. Test değeri bu sınırın solundaysa <strong>H₀ RED</strong>.' }
              ]
            }
          },
          {
            tag: 'Formül 2/8',
            title: '2. Blok — Tek Örneklem Hipotez Testleri',
            visual: 'mat-intro',
            intro: {
              name: '2. Blok: Tek Örneklem Testi',
              lead: 'Şimdi 2. bloktayız. Soruda <strong>tek bir grup</strong> var ve hoca "bu grubun ortalaması 80\'den farklı mı?", "13\'ten fazla mı?" ya da "üretim denetim altında mı?" diye soruyor. Kâğıtta yan yana 3 formül göreceksin — hangisini seçeceğin çok basit:',
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> x̄ senin elindeki grubun ortalaması, μ₀ sorunun iddia ettiği sayı (mesela 80), n kişi veya parça sayısı. σ kitle sapması, s örneklem sapması (kareli verilirse karekökünü al!). Oran sorusunda p̂ gözlenen oran, P₀ iddia edilen oran.',
                '<strong>Z mi, t mi?</strong> Hoca geçmişten bilinen kitle sapmasını (σ) verdiyse <strong>veya</strong> elinde 30 ve üstü veri varsa en soldaki Z\'ye gidiyorsun. Kitle sapması yok, sadece küçük grubun sapması (s) ya da ham birkaç sayı varsa ortadaki t\'ye geçiyorsun — t tablosunda satır numaran n − 1.',
                '<strong>En sağdaki ne zaman?</strong> Ortalama yerine tek bir grubun başarı yüzdesi/oranı test ediliyorsa ona bakıyorsun.',
                '<strong>Gel 5. çalışma sorusu üzerinden hemen birlikte bakalım.</strong>'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 5 · Birlikte Çözelim',
            title: 'Çalışma Sorusu 5 — Gel Birlikte Bakalım',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir standart bilim sınavında geçmiş yıllara dayanarak <mark data-hl="mu0">ortalama puan 80</mark>, <mark data-hl="sig">standart sapma 7</mark>\'dir. <mark data-hl="n">25 öğrencilik</mark> bir grubun sınavdaki <mark data-hl="xbar">ortalaması 83</mark> bulunmuş ise, <mark data-hl="h1">sonuçları değiştirmek için bir neden var mıdır?</mark> ($\\alpha = 0.05$)',
              steps: [
                {
                  highlights: ['sig', 'h1'],
                  text: 'Soruyu okur okumaz iki şeyi yakaladık: birincisi, "geçmiş yıllara dayanarak standart sapma 7" diyor — yani kitle sapması (σ) biliniyor! 25 kişi küçük olsa bile σ bilindiği için <strong>Z testi</strong> yapacağız. İkincisi, "artmış mı azalmış mı" demiyor, "değiştirmek için neden var mı?" diyor → demek ki <strong>çift kuyruk</strong>.'
                },
                {
                  highlights: ['mu0', 'n', 'xbar'],
                  showSheet: true,
                  text: 'Kâğıtta 2. bloğun en solundaki Z formülüne bakıyoruz. Elimizdeki sayılar belli: grubun ortalaması 83, iddia 80, sapma 7, kişi sayısı 25.'
                },
                {
                  highlights: ['mu0', 'sig', 'n', 'xbar'],
                  text: 'Önce paydayı (standart hatayı) çıkarıp sonra iki ortalamanın farkını bölüyoruz:',
                  calc: 'SE  = 7 / √25 = 7 / 5 = 1.40\nZ_H = (83 - 80) / 1.40 = 3 / 1.40 = 2.14'
                },
                {
                  highlights: ['h1'],
                  text: '2.14 çıktı. α = 0.05 çift kuyrukta Z sınırımız ±1.96. Bizim 2.14 sınırı aşıp dışarı taştı → <strong>H₀ RED!</strong> Yani ortalama 80\'den anlamlı biçimde farklı. Şimdi derste çözülen 9. soruyla sıra sende.',
                  table: 'Z tablosu (α = 0.05 çift kuyruk) → ±1.96',
                  verdict: '|2.14| > 1.96 → H₀ RED! Ortalama 80\'den anlamlı biçimde farklıdır; sonuçları değiştirmek için istatistiksel neden vardır.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 9 · ★ Derste Çözüldü',
            title: 'Çalışma Sorusu 9 ★ — Pompalar',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Pompalar saatte ortalama <mark data-hl="mu0">13 tondan fazla</mark> su boşaltabilirse yeni tesisat yapılacaktır. <mark data-hl="n">14 yeni makine</mark> deneniyor; ortalama <mark data-hl="xbar">13.3 ton</mark> ve <mark data-hl="s2">varyans 0.64</mark> bulunuyor. $\\alpha = 0.25$ anlamlılık düzeyinde ($t_{0.25,\\; 13} = 0.694$) yeni tesisat yapılması uygun mudur?',
              tasks: [
                {
                  prompt: '1. Adım: Kuyruk yönünü seç; formüle girecek standart sapma ($s$) ve serbestlik derecesini ($sd$) yaz:',
                  fields: [
                    { label: 's', answer: 0.8, tol: 0.01, hl: 's2', traps: [{ val: 0.64, msg: '0.64 varyanstır (s²)! Formüle s = √0.64 = 0.80 yazmalısın.' }], wrongHint: 'Varyans s² = 0.64 olduğundan s = √0.64 = 0.80.' },
                    { label: 'sd', answer: 13, tol: 0.01, hl: 'n', wrongHint: 'Tek örneklem t testinde sd = n − 1 = 14 − 1 = 13.' }
                  ],
                  choice: { options: ['Sağ kuyruk (μ > 13)', 'Çift kuyruk (μ ≠ 13)', 'Sol kuyruk (μ < 13)'], answer: 'Sağ kuyruk (μ > 13)', wrongHint: '"13 tondan fazla" → H₁: μ > 13 (sağ kuyruk).' },
                  okMsg: 'Doğru! s = 0.80, sd = 13, sağ kuyruk.'
                },
                {
                  prompt: '2. Adım: Standart hatayı ve test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'SE', answer: 0.2138, tol: 0.005, wrongHint: 'SE = s / √n = 0.80 / √14 = 0.2138.' },
                    { label: 'Test Değeri', answer: 1.40, tol: 0.04, wrongHint: 't_H = (13.3 − 13) / 0.2138 = 1.403.' }
                  ],
                  choice: { options: ['H₀ RED (Tesisat uygun)', 'H₀ REDDEDİLEMEZ (Uygun değil)'], answer: 'H₀ RED (Tesisat uygun)', wrongHint: '1.403 > 0.694 → H₀ RED! Yeni tesisat yapılması uygundur.' },
                  okMsg: 'Doğru! Derste çözülen 9. soru tam isabet.',
                  work: 's = √0.64 = 0.80  |  SE = 0.80/√14 = 0.2138  |  t_H = 0.30/0.2138 = 1.403 > 0.694 → H₀ RED'
                }
              ],
              verdict: 't_H = 1.403 > 0.694 → H₀ RED! α = 0.25 düzeyinde yeni tesisat yapılması uygundur.'
            }
          },
          {
            tag: 'Çalışma Sorusu 4 · Sen Çöz',
            title: 'Çalışma Sorusu 4 — Sigara Katranı',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir sigara markasından rastgele seçilen beş sigaradaki katran miktarları <mark data-hl="raw">14.5, 14.2, 14.4, 14.3, 14.6</mark> mg olarak ölçülmüştür. $\\alpha = 0.05$ anlamlılık düzeyinde ortalama katran miktarının <mark data-hl="mu0">14.0 mg\'den farklı</mark> olup olmadığını araştırınız ($t_{0.025,\\; 4} = 2.776$).',
              tasks: [
                {
                  prompt: '1. Adım: Verilen 5 ölçümden örneklem ortalaması ($\\bar{x}$) ve standart sapmasını ($s$) hesapla:',
                  fields: [
                    { label: 'x̄', answer: 14.4, tol: 0.01, hl: 'raw', wrongHint: '(14.5+14.2+14.4+14.3+14.6) / 5 = 72.0 / 5 = 14.4.' },
                    { label: 's', answer: 0.1581, tol: 0.006, hl: 'raw', wrongHint: 'Sapmaların kareleri toplamı 0.10 → s² = 0.10/(5−1) = 0.025 → s = √0.025 = 0.1581.' }
                  ],
                  okMsg: 'Doğru! x̄ = 14.4, s = 0.1581.'
                },
                {
                  prompt: '2. Adım: Test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'Test Değeri', answer: 5.66, tol: 0.08, wrongHint: 'SE = 0.1581 / √5 = 0.0707 → t_H = (14.4 − 14.0) / 0.0707 = 5.657.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|5.66| > 2.776 → H₀ RED.' },
                  okMsg: 'Kusursuz!',
                  work: 'x̄ = 14.4, s = 0.1581  |  t_H = 0.40 / (0.1581/√5) = 5.66 > 2.776 → H₀ RED'
                }
              ],
              verdict: '|t_H| = 5.66 > 2.776 → H₀ RED! Ortalama katran miktarı 14.0 mg\'den anlamlı biçimde farklıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 7 · Sen Çöz',
            title: 'Çalışma Sorusu 7 — Bisküvi Paketleri',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: '8 onsluk paketlerde satılan bisküvilerin ağırlıklarının standart sapması <mark data-hl="sig">0.16 ons</mark> olarak bilinmektedir. <mark data-hl="n">25 paketlik</mark> bir örneklemde ortalama ağırlık <mark data-hl="xbar">8.091 ons</mark> bulunmuştur. $\\alpha = 0.01$ anlamlılık düzeyinde ($Z_{0.005} = 2.576$) üretimin denetim altında ($\\mu = 8$) olup olmadığını sınayınız.',
              tasks: [
                {
                  prompt: 'Uygun testi seç; standart hatayı ve test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'SE', answer: 0.032, tol: 0.002, hl: 'sig', wrongHint: 'SE = σ / √n = 0.16 / √25 = 0.032.' },
                    { label: 'Test Değeri', answer: 2.84, tol: 0.04, hl: 'xbar', wrongHint: 'Z_H = (8.091 − 8) / 0.032 = 2.844.' }
                  ],
                  choice: { options: ['H₀ RED (Denetim altında değil)', 'H₀ REDDEDİLEMEZ (Denetim altında)'], answer: 'H₀ RED (Denetim altında değil)', wrongHint: '|2.84| > 2.576 → H₀ RED! Üretim denetim altında değildir.' },
                  okMsg: 'Tam puan!',
                  work: 'SE = 0.16/5 = 0.032  |  Z_H = 0.091/0.032 = 2.84 > 2.576 → H₀ RED'
                }
              ],
              verdict: '|Z_H| = 2.84 > 2.576 → H₀ RED! α = 0.01 düzeyinde üretim denetim altında değildir.'
            }
          },
          {
            tag: 'Çalışma Sorusu 8 · Sen Çöz',
            title: 'Çalışma Sorusu 8 — Araba Lastikleri',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Denenen <mark data-hl="n">100 araba lastiği</mark> ortalama <mark data-hl="xbar">21819 mil</mark> dayanmış, standart sapma <mark data-hl="s">1295 mil</mark> bulunmuştur. Lastiklerin ortalama dayanma süresinin <mark data-hl="mu0">22000 milden az</mark> olduğu iddiasını $\\alpha = 0.05$ düzeyinde araştırınız ($Z_{0.05} = 1.645$).',
              tasks: [
                {
                  prompt: 'Standart hatayı ve test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'SE', answer: 129.5, tol: 0.2, hl: 's', wrongHint: 'SE = 1295 / √100 = 129.5.' },
                    { label: 'Test Değeri', answer: -1.40, tol: 0.04, hl: 'xbar', traps: [{ val: 1.40, msg: 'İşarete dikkat! 21819 − 22000 = −181 → Z_H = −1.40 (eksi).' }], wrongHint: 'Z_H = (21819 − 22000) / 129.5 = −1.398.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: 'Sol kuyruk kritik sınır −1.645\'tir. −1.40 > −1.645 olduğundan red bölgesine düşmez → H₀ REDDEDİLEMEZ.' },
                  okMsg: 'Doğru! (Not: Çalışma Sorusu 6 da aynı kalıptır: n=30, (9.32−7.49)/(5.66/√30) = 1.77 < 2.756 → H₀ REDDEDİLEMEZ.)',
                  work: 'SE = 129.5  |  Z_H = -181 / 129.5 = -1.40 > -1.645 → H₀ REDDEDİLEMEZ'
                }
              ],
              verdict: 'Z_H = −1.40 > −1.645 → H₀ REDDEDİLEMEZ. Lastik ömrünün 22000 milden az olduğuna dair yeterli kanıt yoktur.'
            }
          },
          {
            tag: 'Karma (1–2/8)',
            title: 'Karma Kontrol: 1/8 ve 2/8 Arasından Hangisi?',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · Standart Hata / Örnekleme Dağılımı', '2/8 · Tek Örneklem Hipotez Testi'],
              items: [
                { prompt: 'μ = 13, σ² = 2, n = 14 iken örneklem ortalamasının 15\'ten büyük olma olasılığı nedir?', answer: '1/8 · Standart Hata / Örnekleme Dağılımı', hint: 'Hatırlarsan 1. blokta şöyle demiştik: hipotez testi sormadan düz "ortalama 15\'ten büyük olma olasılığı nedir?" diyorsa (α yoksa) direkt 1. bloğa gidiyoruz.', sheetBox: BOX.f1, zoomImg: IMG.f1 },
                { prompt: 'n = 14, x̄ = 13.3, s² = 0.64 iken μ > 13 iddiasını α = 0.25 ile sınayınız.', answer: '2/8 · Tek Örneklem Hipotez Testi', hint: 'Hatırlarsan 2. blokta konuşmuştuk: tek grup + α var + kitle sapması yok (varyans s² verilmiş, karekökünü alıyoruz!) → 2. blok t testi.', sheetBox: BOX.f2, zoomImg: IMG.f2 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 6 — FORMÜL 3/8: İKİ ÖRNEKLEM (ÇALIŞMA SORULARI 10, 11, 12, ★ 13, 14)
       * ===================================================================== */
      {
        lessonId: 'mat105-3-2',
        shortTitle: 'Formül 3/8',
        moduleLabel: 'İki Örneklem Testi',
        scenes: [
          {
            tag: 'Formül 3/8',
            title: '3. Blok — İki Grubu Kıyaslama',
            visual: 'mat-intro',
            intro: {
              name: '3. Blok: İki Örneklem Testi',
              lead: 'Şimdi soruda tek grup değil <strong>iki grup</strong> (A makinesi vs B makinesi, diyet öncesi vs sonrası gibi) var. Kâğıtta yine 3 formül göreceksin — hangisini seçeceğini bulmak için kendine sadece <strong>iki soru</strong> soruyorsun:',
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> 1 ve 2 numaralı harfler birinci ve ikinci grubu gösterir (ortalamalar, kişi sayıları, sapmalar). Sp² iki grubun havuzlanmış ortak varyansıdır. En sağdaki D ise aynı kişilerin <em>Önce − Sonra</em> farkı; D̄ bu farkların ortalaması, s_D de sapması.',
                '<strong>İlk soru: "Aynı kişilerin öncesi–sonrası mı?"</strong> Evetse iki ayrı ortalama almıyorsun! Her kişi için farkı çıkarıp tek liste yapıyorsun ve en sağdaki D̄ formülüne (satır n − 1) gidiyorsun.',
                '<strong>Farklı gruplarsa ikinci soru: "Kitle sapması (σ) biliniyor mu, ya da gruplar kalabalık mı?"</strong> Evetse sol üstteki Z formülünden bitiriyorsun. Değilse (iki küçük grup) 1. bloktan Sp² bulup buradaki sağ üst t formülüne koyuyorsun; tablo satırın bu kez n₁ + n₂ − 2.',
                '<strong>Gel 10. çalışma sorusu üzerinden hemen birlikte bakalım.</strong>'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 10 · Birlikte Çözelim',
            title: 'Çalışma Sorusu 10 — Gel Birlikte Bakalım',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<mark data-hl="g1">1. makineden 40 parça seçiliyor ve ortalama 82.4 mm</mark>; <mark data-hl="g2">2. makineden 50 parça seçiliyor ve ortalama 79.1 mm</mark> bulunuyor. Her iki makine için <mark data-hl="sig">kitle standart sapması σ = 4.5 mm</mark> biliniyor. <mark data-hl="ask">α = 0.05 düzeyinde ortalama uzunluklar arasında fark var mıdır?</mark>',
              steps: [
                {
                  highlights: ['g1', 'g2', 'sig', 'ask'],
                  text: 'İki sorumuzu hemen soralım: aynı parçalar mı? Hayır, 1. makine ayrı 2. makine ayrı → <strong>bağımsız</strong>. Kitle sapması biliniyor mu? Evet, 4.5 verilmiş (üstelik 40 ve 50 parça zaten kalabalık) → direkt sol üst <strong>Z testi</strong>! "Fark var mı" dediği için de çift kuyruk.'
                },
                {
                  highlights: ['sig'],
                  showSheet: true,
                  text: 'Kâğıtta paydada kitle varyansları isteniyor; iki makinenin de sapması 4.5 olduğuna göre karesi 20.25 koyuyoruz:'
                },
                {
                  highlights: ['g1', 'g2', 'sig'],
                  text: 'Paydayı çıkarıp iki ortalamanın farkını böldük: 3.46 geldi, ±1.96 sınırını rahatça geçti → <strong>H₀ RED!</strong> Yani iki makine arasında anlamlı fark var. Şimdi 12, 11, ★ 13 ve 14. sorular sende.',
                  calc: 'SE  = √(20.25/40 + 20.25/50) = √(0.50625 + 0.405) = √0.91125 = 0.9546\nZ_H = (82.4 - 79.1) / 0.9546 = 3.3 / 0.9546 = 3.46',
                  table: 'Z tablosu (α = 0.05 çift kuyruk) → ±1.96',
                  verdict: '|3.46| > 1.96 → H₀ RED! İki makinenin ortalama uzunlukları arasında anlamlı fark vardır.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 12 · Sen Çöz',
            title: 'Çalışma Sorusu 12 — İki Marka Pil',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<mark data-hl="g1">A markasından 12 pilin ortalama ömrü 46.5 saat, standart sapması 3.8 saat</mark>; <mark data-hl="g2">B markasından 15 pilin ortalama ömrü 43.2 saat, standart sapması 4.4 saat</mark> bulunmuştur. $\\alpha = 0.01$ anlamlılık düzeyinde ($t_{0.005,\\; 25} = 2.787$) iki marka pilin ortalama ömürleri arasında fark var mıdır?',
              tasks: [
                {
                  prompt: '1. Adım: Birleştirilmiş varyansı ($S_p^2$) ve standart hatayı ($SE$) hesapla:',
                  fields: [
                    { label: 'Sp²', answer: 17.20, tol: 0.08, hl: 'g1', wrongHint: 'Sp² = (11×3.8² + 14×4.4²) / (12+15−2) = 429.88 / 25 = 17.195.' },
                    { label: 'SE', answer: 1.606, tol: 0.02, hl: 'g2', wrongHint: 'SE = √(Sp² × (1/12 + 1/15)) = √(17.195 × 0.15) = 1.606.' }
                  ],
                  okMsg: 'Doğru! Sp² = 17.20, SE = 1.606.'
                },
                {
                  prompt: '2. Adım: Test istatistiğini hesaplayıp $\\alpha = 0.01$ düzeyinde kararını ver:',
                  fields: [
                    { label: 'Test Değeri', answer: 2.05, tol: 0.04, wrongHint: 't_H = (46.5 − 43.2) / 1.606 = 2.055.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: '|2.055| < 2.787 → α = 0.01 düzeyinde H₀ REDDEDİLEMEZ.' },
                  okMsg: 'Doğru! α = 0.01 sınırını (2.787) aşamadığı için H₀ reddedilemez.',
                  work: 'Sp² = 17.195  |  SE = 1.606  |  t_H = 3.3 / 1.606 = 2.055 < 2.787 → H₀ REDDEDİLEMEZ'
                }
              ],
              verdict: '|t_H| = 2.055 < 2.787 → H₀ REDDEDİLEMEZ. α = 0.01 düzeyinde iki marka pil arasında anlamlı fark yoktur.'
            }
          },
          {
            tag: 'Çalışma Sorusu 11 · Sen Çöz',
            title: 'Çalışma Sorusu 11 — Yöntem A ve Yöntem B',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'İki farklı eğitim yöntemi ayrı öğrenci gruplarına uygulanmıştır. <mark data-hl="g1">Yöntem A (8 öğrenci): 72, 68, 75, 80, 66, 74, 71, 77</mark> ($\\bar{x}_1 = 72.875, s_1^2 = 21.268$). <mark data-hl="g2">Yöntem B (9 öğrenci): 65, 70, 63, 72, 60, 68, 66, 64, 69</mark> ($\\bar{x}_2 = 66.333, s_2^2 = 14.25$). $\\alpha = 0.05$ düzeyinde ($t_{0.05,\\; 15} = 1.753$) Yöntem A ortalamasının daha yüksek olup olmadığını test ediniz.',
              tasks: [
                {
                  prompt: '1. Adım: Birleştirilmiş varyansı ($S_p^2$) ve standart hatayı ($SE$) hesapla:',
                  fields: [
                    { label: 'Sp²', answer: 17.53, tol: 0.08, hl: 'g1', wrongHint: 'Sp² = (7×21.268 + 8×14.25) / (8+9−2) = 262.875 / 15 = 17.525.' },
                    { label: 'SE', answer: 2.034, tol: 0.03, hl: 'g2', wrongHint: 'SE = √(17.525 × (1/8 + 1/9)) = 2.034.' }
                  ],
                  okMsg: 'Doğru! Sp² = 17.525, SE = 2.034.'
                },
                {
                  prompt: '2. Adım: Test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'Test Değeri', answer: 3.22, tol: 0.05, wrongHint: 't_H = (72.875 − 66.333) / 2.034 = 3.216.' }
                  ],
                  choice: { options: ['H₀ RED (Yöntem A yüksek)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Yöntem A yüksek)', wrongHint: '3.22 > 1.753 → H₀ RED.' },
                  okMsg: 'Tam puan!',
                  work: 'Sp² = 17.525  |  SE = 2.034  |  t_H = 6.542 / 2.034 = 3.22 > 1.753 → H₀ RED'
                }
              ],
              verdict: 't_H = 3.22 > 1.753 → H₀ RED! Yöntem A\'nın ortalaması anlamlı düzeyde daha yüksektir.'
            }
          },
          {
            tag: 'Çalışma Sorusu 13 · ★ Derste Çözüldü',
            title: 'Çalışma Sorusu 13 ★ — Diyet Programı',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'Aynı <mark data-hl="dep">8 kişi</mark> bir diyet programından önce ve sonra tartılmıştır (kg). Önce: <code>82, 90, 76, 88, 95, 79, 85, 91</code> · Sonra: <code>78, 86, 75, 83, 90, 80, 81, 85</code>. Farklar ($D = \\text{Önce} - \\text{Sonra}$): <mark data-hl="d">4, 4, 1, 5, 5, −1, 4, 6</mark>. $\\alpha = 0.05$ anlamlılık düzeyinde ($t_{0.05,\\; 7} = 1.895$) diyet programının ağırlığı azaltıp azaltmadığını test ediniz.',
              tasks: [
                {
                  prompt: '1. Adım: Fark dizisinden $\\bar{D}$ ve $s_D$ değerlerini hesapla:',
                  fields: [
                    { label: 'D̄', answer: 3.5, tol: 0.02, hl: 'd', wrongHint: '(4+4+1+5+5−1+4+6) / 8 = 28 / 8 = 3.5.' },
                    { label: 's_D', answer: 2.33, tol: 0.04, hl: 'd', wrongHint: 's_D² = ∑(D_i − 3.5)² / (8−1) = 38 / 7 = 5.4286 → s_D = 2.330.' }
                  ],
                  okMsg: 'Doğru! D̄ = 3.5, s_D = 2.33.'
                },
                {
                  prompt: '2. Adım: Test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'Test Değeri', answer: 4.25, tol: 0.06, wrongHint: 't_H = D̄ / (s_D / √n) = 3.5 / (2.33 / √8) = 4.249.' }
                  ],
                  choice: { options: ['H₀ RED (Diyet azalttı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Diyet azalttı)', wrongHint: '4.25 > 1.895 → H₀ RED.' },
                  okMsg: 'Doğru! Derste çözülen 13. soru cepte.',
                  work: 'D̄ = 28/8 = 3.5  |  s_D = √(38/7) = 2.33  |  t_H = 3.5 / (2.33/√8) = 4.25 > 1.895 → H₀ RED'
                }
              ],
              verdict: 't_H = 4.25 > 1.895 → H₀ RED! α = 0.05 düzeyinde diyet programı ağırlığı anlamlı biçimde azaltmıştır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 14 · Sen Çöz',
            title: 'Çalışma Sorusu 14 — Kafein ve Tepki Süresi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'Aynı <mark data-hl="dep">10 gönüllünün</mark> kafeinli ve kafeinsiz tepki süreleri (ms) ölçülmüş; farklar ($D = \\text{Kafeinsiz} - \\text{Kafeinli}$): <mark data-hl="d">12, 5, 8, 4, 15, 5, 9, 7, 3, 15</mark> bulunmuştur. $\\alpha = 0.01$ anlamlılık düzeyinde ($t_{0.005,\\; 9} = 3.250$) kafeinin ortalama tepki süresini değiştirip değiştirmediğini test ediniz.',
              tasks: [
                {
                  prompt: 'Fark ortalaması ($\\bar{D}$), standart sapması ($s_D$) ve test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'D̄', answer: 8.3, tol: 0.02, hl: 'd', wrongHint: '83 / 10 = 8.3.' },
                    { label: 's_D', answer: 4.40, tol: 0.05, hl: 'd', wrongHint: 's_D² = 174.1 / 9 = 19.344 → s_D = 4.398.' },
                    { label: 'Test Değeri', answer: 5.97, tol: 0.08, wrongHint: 't_H = 8.3 / (4.398 / √10) = 5.968.' }
                  ],
                  choice: { options: ['H₀ RED (Değiştirdi)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Değiştirdi)', wrongHint: '|5.97| > 3.250 → H₀ RED.' },
                  okMsg: 'Kusursuz! (a şıkkı sözel: Aynı 10 kişi iki koşulda ölçüldüğü için veriler bağımlıdır → Bağımlı t-testi.)',
                  work: 'D̄ = 8.3, s_D = 4.398  |  t_H = 8.3 / (4.398/√10) = 5.97 > 3.250 → H₀ RED'
                }
              ],
              verdict: '|t_H| = 5.97 > 3.250 → H₀ RED! Kafein ortalama tepki süresini anlamlı biçimde değiştirmiştir.'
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
                { prompt: 'Aynı 8 kişinin diyet öncesi ve sonrası ağırlıkları ölçüldü. Diyet ağırlığı azalttı mı?', answer: '3/8 · İki Örneklem (Z / t / D̄)', hint: 'Hatırlarsan 3. blokta ilk sorduğumuz soru "aynı kişilerin öncesi–sonrası mı?" idi. Evetse fark listesi yapıp sağdaki D̄ testine (3. blok) gidiyoruz.', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: 'Kitle σ = 0.16 iken 25 bisküvi paketinin ortalaması 8.091. Üretim denetim altında mı?', answer: '2/8 · Tek Örneklem', hint: 'Hatırlarsan 2. blokta şöyle demiştik: tek grup var ve kitle sapması (σ) biliniyorsa kişi sayısı 30\'dan küçük olsa bile direkt Z testi (2. blok) yapıyoruz.', sheetBox: BOX.f2, zoomImg: IMG.f2 },
                { prompt: 'İki makineden n₁=40 ve n₂=50 parça seçildi, σ=4.5 biliniyor. Ortalamalar farklı mı?', answer: '3/8 · İki Örneklem (Z / t / D̄)', hint: 'Hatırlarsan 3. blokta konuşmuştuk: iki farklı grup var ve kitle sapması biliniyorsa (üstelik gruplar kalabalık) direkt sol üst Z testi (3. blok).', sheetBox: BOX.f3, zoomImg: IMG.f3 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 7 — FORMÜL 4/8: İKİ ORAN TESTİ (★ ÇALIŞMA SORUSU 15 + 2 PRATİK)
       * ===================================================================== */
      {
        lessonId: 'mat105-3-2',
        shortTitle: 'Formül 4/8',
        moduleLabel: 'İki Oran Testi',
        scenes: [
          {
            tag: 'Formül 4/8',
            title: '4. Blok — İki Grubun Oranını Kıyaslamak',
            visual: 'mat-intro',
            intro: {
              name: '4. Blok: İki Oran Testi',
              lead: 'Bu blok çok kısa ve net: elinde yine iki grup var ama bu sefer <strong>ortalama değil, başarı oranı</strong> kıyaslıyorsun (mesela uyku hapı alanlarda iyileşme oranı vs şekerli hap alanlarda iyileşme oranı). Oran testinde t tablosu yok, <strong>her zaman Z tablosu</strong> kullanıyorsun.',
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> X₁ ve X₂ gruplarda başarılı (iyi gelen) kişi sayısı, n₁ ve n₂ o gruplardaki toplam kişi sayısı. p₁ ve p₂ iki grubun kendi oranı; üst çizgili p̄ ise iki grubu tek havuzda toplayınca çıkan ortak oran.',
                '<strong>Nasıl çözüyoruz?</strong> Önce iki grubun kendi oranını çıkarıyorsun. Tabloda "44 iyi geldi, 10 iyi gelmedi" diye ayrı verildiyse satırı toplayıp toplam kişi sayısını (54) bulmayı unutma.',
                '<strong>Tek tuzak:</strong> Ortak oranı (p̄) bulurken iki oranın düz ortalamasını alma — toplam başarılı kişiyi toplam kişi sayısına bölüyorsun. Sonra Z\'yi bulup Z tablosundan bitiriyorsun. Gel 15. çalışma sorusunda birlikte görelim.'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 15 · ★ Birlikte Çözelim',
            title: 'Çalışma Sorusu 15 ★ — Gel Birlikte Bakalım',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">Uyku hapı alanlar: 44 iyi geldi, 10 iyi gelmedi</mark>. <mark data-hl="g2">Şekerli hap alanlar: 81 iyi geldi, 35 iyi gelmedi</mark>. <mark data-hl="ask">Uyku hapları ile şekerli haplar arasında fark olmadığı hipotezini ($p_1 = p_2$)</mark> $\\alpha = 0.05$ için inceleyiniz.',
              steps: [
                {
                  highlights: ['g1', 'g2'],
                  text: 'Soruda ortalamadan hiç bahsetmiyor, "kaç kişiye iyi geldi, kaçına gelmedi" diyor → direkt 4. bloktayız. İlk iş satırları toplayıp toplam kişi sayılarını ve iki grubun kendi oranını çıkarıyoruz:',
                  calc: 'Uyku hapı:    X₁ = 44, n₁ = 44 + 10 = 54   → p₁ = 44 / 54  = 0.8148\nŞekerli hap:  X₂ = 81, n₂ = 81 + 35 = 116  → p₂ = 81 / 116 = 0.6983'
                },
                {
                  highlights: ['ask'],
                  showSheet: true,
                  text: 'Şimdi kâğıttaki 4. bloğa bak: toplam iyi gelenleri toplam kişi sayısına bölüp ortak oranı (p̄) çıkaracağız, sonra onu paydaya yazıp Z bulacağız:'
                },
                {
                  highlights: ['g1', 'g2'],
                  text: 'Toplam 125 iyi gelen, toplam 170 kişi var → ortak oran 0.7353. Paydaya koyup iki oranın farkını bölelim:',
                  calc: 'p̄  = (44 + 81) / (54 + 116) = 125 / 170 = 0.7353\nSE = √(0.7353 × 0.2647 × (1/54 + 1/116)) = √(0.1946 × 0.02714) = 0.0727\nZ_H = (0.8148 - 0.6983) / 0.0727 = 0.1165 / 0.0727 = 1.60'
                },
                {
                  highlights: ['ask'],
                  text: '1.60 çıktı. Çift kuyruk sınırımız ±1.96; 1.60 içeride kaldı → <strong>H₀ REDDEDİLEMEZ!</strong> Yani aradaki fark istatistiksel olarak anlamlı değil. Şimdi 2 hızlı alıştırma sende.',
                  table: 'Z tablosu (α = 0.05 çift kuyruk) → ±1.96',
                  verdict: '|1.60| < 1.96 → H₀ REDDEDİLEMEZ! Uyku hapı ile şekerli hap arasında α = 0.05 düzeyinde anlamlı fark yoktur.'
                }
              ]
            }
          },
          {
            tag: 'Ek Alıştırma 1 · Sen Çöz',
            title: 'İki Şubede Müşteri Memnuniyeti',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">1. şubede 60 müşteriden 42\'si</mark>, <mark data-hl="g2">2. şubede 40 müşteriden 18\'i</mark> hizmetten memnun kalmıştır. $\\alpha = 0.05$ anlamlılık düzeyinde ($Z_{0.025} = 1.96$) iki şubenin memnuniyet oranları farklı mıdır?',
              tasks: [
                {
                  prompt: 'Birleştirilmiş oranı ($\\bar{p}$) ve test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'p̄', answer: 0.6, tol: 0.01, hl: 'g1', traps: [{ val: 0.575, msg: 'Basit ortalama alma! p̄ = (X₁+X₂)/(n₁+n₂) = (42+18)/(60+40) = 0.60.' }], wrongHint: 'p̄ = (42 + 18) / (60 + 40) = 0.60.' },
                    { label: 'Z_H', answer: 2.5, tol: 0.04, hl: 'g2', wrongHint: 'SE = √(0.6×0.4×(1/60+1/40)) = 0.10 → Z_H = (0.70 − 0.45) / 0.10 = 2.50.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|2.50| > 1.96 → H₀ RED.' },
                  okMsg: 'Tam isabet!',
                  work: 'p̄ = 0.60  |  SE = 0.10  |  Z_H = 0.25 / 0.10 = 2.50 > 1.96 → H₀ RED'
                }
              ],
              verdict: '|Z_H| = 2.50 > 1.96 → H₀ RED!'
            }
          },
          {
            tag: 'Ek Alıştırma 2 · Sen Çöz',
            title: 'Gündüz ve Gece Vardiyası',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">Gündüz vardiyasında incelenen 200 üründen %50\'si</mark>, <mark data-hl="g2">gece vardiyasında incelenen 200 üründen %40\'ı</mark> A sınıfıdır. $\\alpha = 0.05$ düzeyinde ($Z_{0.05} = 1.645$) gündüz A sınıfı oranının daha yüksek olup olmadığını test ediniz.',
              tasks: [
                {
                  prompt: 'Birleştirilmiş oranı ($\\bar{p}$) ve test istatistiğini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'p̄', answer: 0.45, tol: 0.01, hl: 'g1', wrongHint: 'X₁ = 100, X₂ = 80 → p̄ = 180 / 400 = 0.45.' },
                    { label: 'Z_H', answer: 2.01, tol: 0.05, hl: 'g2', wrongHint: 'SE = √(0.45×0.55×(1/200+1/200)) = 0.0497 → Z_H = 0.10 / 0.0497 = 2.01.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '2.01 > 1.645 → H₀ RED.' },
                  okMsg: 'Harika!',
                  work: 'p̄ = 0.45  |  SE = 0.0497  |  Z_H = 2.01 > 1.645 → H₀ RED'
                }
              ],
              verdict: 'Z_H = 2.01 > 1.645 → H₀ RED!'
            }
          },
          {
            tag: 'Karma (1–4/8)',
            title: 'Karma Kontrol: Tüm Hipotez Testleri (1/8 – 4/8)',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · SE / Örnekleme Dağ.', '2/8 · Tek Örneklem', '3/8 · İki Örneklem Ort.', '4/8 · İki Oran (p̄)'],
              items: [
                { prompt: 'Uyku hapı (44/54) ile şekerli hap (81/116) iyileşme oranları arasında fark var mı?', answer: '4/8 · İki Oran (p̄)', hint: 'Hatırlarsan 4. blokta şöyle demiştik: ortalama değil de iki grubun başarı oranı kıyaslanıyorsa ortak p̄ çıkarıp Z tablosuna gidiyoruz (4. blok).', sheetBox: BOX.f4, zoomImg: IMG.f4 },
                { prompt: 'A pil (n₁=12, x̄₁=46.5, s₁=3.8) ile B pil (n₂=15, x̄₂=43.2, s₂=4.4) ömürleri farklı mı?', answer: '3/8 · İki Örneklem Ort.', hint: 'Hatırlarsan 3. blokta konuşmuştuk: iki küçük bağımsız grup + kitle sapması yok → önce 1. bloktan Sp², sonra 3. blok sağ üst t testi.', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: '5 sigaradaki katran ölçümlerinin ortalaması 14.0\'ten farklı mı?', answer: '2/8 · Tek Örneklem', hint: 'Hatırlarsan 2. blokta demiştik: tek grup + ham veri listesi + kitle sapması yok → önce x̄ ve s bulup 2. blok t testi yapıyoruz.', sheetBox: BOX.f2, zoomImg: IMG.f2 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 8 — FORMÜL 5/8: KORELASYON (★ ÇALIŞMA SORUSU 16, 19, 22, 24)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-1',
        shortTitle: 'Formül 5/8',
        moduleLabel: 'Korelasyon',
        scenes: [
          {
            tag: 'Formül 5/8',
            title: '5. Blok — Kâğıdın İkinci Yarısı (Korelasyon)',
            visual: 'mat-intro',
            intro: {
              name: '5. Blok: Sxx, Syy, Sxy & Korelasyon',
              lead: 'Hipotez testleri bitti! Şimdi kâğıdın <strong>ikinci yarısına (5, 6, 7 ve 8. bloklar)</strong> geçiyoruz ve güzel haber şu: bu 4 blok tek bir zincir. İlk bulduğun 3 temel sayı (Sxx, Syy, Sxy) bundan sonraki bütün blokları taşıyacak.',
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> n elindeki ikili veri sayısı. ∑ işareti "hepsini topla" demek (X\'lerin toplamı, karelerinin toplamı, çarpımlarının toplamı). Sxx ve Syy değişkenlerin kendi yayılımı, Sxy ikisinin birlikte hareketi. r korelasyon gücü, R² açıklama yüzdesi, t_r de "bu ilişki tesadüf mü?" testi.',
                '<strong>Kendini nasıl kontrol edersin?</strong> Sxx ve Syy asla eksi çıkmaz; sadece Sxy eksi çıkabilir. Korelasyon r de her zaman −1 ile +1 arasında kalır (+1\'e yakınsa güçlü pozitif, −1\'e yakınsa güçlü negatif).',
                '<strong>Anlamlılık testinde tek detay:</strong> Korelasyonun t testinde serbestlik derecesi n − 1 değil, <strong>n − 2</strong>\'dir. Gel derste çözülen ★ 16. soruda hepsini birlikte görelim.'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 16 · ★ Birlikte Çözelim',
            title: 'Çalışma Sorusu 16 ★ — Gel Birlikte Bakalım',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 10</mark> ölçüm: X = <code>7,9,5,8,6,9,7,4,8,7</code>, Y = <code>10,12,6,9,8,11,10,5,10,9</code>. Toplamlar: <mark data-hl="sums">∑X = 70, ∑Y = 90, ∑X² = 514, ∑Y² = 852, ∑XY = 660</mark>. <mark data-hl="ask">a) Korelasyon katsayısını bulunuz. b) %95 güvenle anlamlı mıdır?</mark> ($t_{0.025,\\; 8} = 2.306$)',
              steps: [
                {
                  highlights: ['n', 'sums'],
                  showSheet: true,
                  text: '10 tane (X, Y) çifti ve 5 toplam elimizde. Hiç düşünmeden 5. bloğun en üstünden Sxx, Syy ve Sxy çıkararak başlıyoruz — sayılar tertemiz tam sayı geliyor:',
                  calc: 'Sxx = 514 - 70²/10     = 514 - 490 = 24\nSyy = 852 - 90²/10     = 852 - 810 = 42\nSxy = 660 - (70×90)/10 = 660 - 630 = 30'
                },
                {
                  highlights: ['ask'],
                  text: 'Bu 3 sayıyı kâğıttaki r formülüne atıyoruz. 0.9449 çıktı — neredeyse +1, yani sertlik arttıkça dayanıklılık çok güçlü biçimde artıyor:',
                  calc: 'r  = 30 / √(24 × 42) = 30 / √1008 = 30 / 31.749 = 0.9449\nR² = 0.9449² = 0.8929 (%89.3)'
                },
                {
                  highlights: ['n', 'ask'],
                  text: 'b şıkkı "anlamlı mı?" diyor. n = 10 olduğu için satırımız n − 2 = 8. Çıkan sayı 8.165, sınır 2.306\'yı çok rahat geçti → <strong>H₀ RED!</strong> (Bu 8.165 sayısı aklında kalsın, 8. blokta karşımıza bir daha çıkacak.) Şimdi 24, 22 ve 19. sorular sende.',
                  calc: 't_r = 0.9449 × √(8 / (1 - 0.8929)) = 0.9449 × √74.667 = 8.165',
                  table: 't tablosu (α/2 = 0.025, sd = 8) → 2.306',
                  verdict: 't_r = 8.165 > 2.306 → H₀ RED! Sertlik ile dayanıklılık arasında %95 güvenle çok güçlü pozitif anlamlı ilişki vardır.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 24 (a & c) · Sen Çöz',
            title: 'Çalışma Sorusu 24 — Akaryakıt Satışı',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: 'Günlük ortalama sıcaklık (X) ve gaz satışı (Y) için <mark data-hl="n">n = 10</mark> gün ölçülmüş ve şu toplamlar elde edilmiştir: <mark data-hl="sums">∑x = −50, ∑x² = 626, ∑y = 222, ∑y² = 6432, ∑xy = −1743</mark>. $S_{xx}, S_{yy}, S_{xy}$, korelasyon katsayısı $r$ ve belirlilik katsayısı $R^2$ değerlerini bulunuz.',
              tasks: [
                {
                  prompt: '1. Adım: $S_{xx}, S_{yy}$ ve $S_{xy}$ değerlerini hesapla:',
                  fields: [
                    { label: 'Sxx', answer: 376, tol: 0.2, hl: 'sums', wrongHint: 'Sxx = 626 − (−50)²/10 = 626 − 250 = 376.' },
                    { label: 'Syy', answer: 1503.6, tol: 0.5, hl: 'sums', wrongHint: 'Syy = 6432 − 222²/10 = 6432 − 4928.4 = 1503.6.' },
                    { label: 'Sxy', answer: -633, tol: 0.5, hl: 'sums', traps: [{ val: -2853, msg: 'İşaret tuzağı! −1743 − (−50×222)/10 = −1743 − (−1110) = −1743 + 1110 = −633.' }], wrongHint: 'Sxy = −1743 − (−50×222)/10 = −1743 + 1110 = −633.' }
                  ],
                  okMsg: 'Doğru! Sxx = 376, Syy = 1503.6, Sxy = −633.'
                },
                {
                  prompt: '2. Adım: $r$ ve $R^2$ değerlerini hesapla:',
                  fields: [
                    { label: 'r', answer: -0.8419, tol: 0.015, wrongHint: 'r = −633 / √(376 × 1503.6) = −633 / 751.90 = −0.8419.' },
                    { label: 'R²', answer: 0.7087, tol: 0.015, wrongHint: 'R² = (−0.8419)² = 0.7087 (%70.9).' }
                  ],
                  okMsg: 'Doğru! Sıcaklık düştükçe gaz satışı artar (güçlü negatif ilişki).',
                  work: 'Sxx=376, Syy=1503.6, Sxy=-633  |  r = -0.8419  |  R² = 0.7087 (%70.9)'
                }
              ],
              verdict: 'r = −0.842 (güçlü negatif ilişki), R² = 0.709 (gaz satışındaki değişimin %70.9\'u sıcaklıkla açıklanır).'
            }
          },
          {
            tag: 'Çalışma Sorusu 22 (b & f) · Sen Çöz',
            title: 'Çalışma Sorusu 22 — Matematik ve İstatistik Notları',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 8</mark> öğrencinin Matematik (X) ve İstatistik (Y) notlarından şu toplamlar bulunmuştur: <mark data-hl="sums">∑X = 48, ∑Y = 40, ∑X² = 336, ∑Y² = 252, ∑XY = 285</mark>. Korelasyon katsayısını bulup $\\alpha = 0.05$ düzeyinde anlamlılığını test ediniz ($t_{0.025,\\; 6} = 2.447$).',
              tasks: [
                {
                  prompt: '1. Adım: $S_{xx}, S_{yy}$ ve $S_{xy}$ değerlerini hesapla:',
                  fields: [
                    { label: 'Sxx', answer: 48, tol: 0.1, hl: 'sums', wrongHint: '336 − 48²/8 = 336 − 288 = 48.' },
                    { label: 'Syy', answer: 52, tol: 0.1, hl: 'sums', wrongHint: '252 − 40²/8 = 252 − 200 = 52.' },
                    { label: 'Sxy', answer: 45, tol: 0.1, hl: 'sums', wrongHint: '285 − (48×40)/8 = 285 − 240 = 45.' }
                  ],
                  okMsg: 'Doğru! Sxx = 48, Syy = 52, Sxy = 45.'
                },
                {
                  prompt: '2. Adım: $r$ ve $t_r$ değerlerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'r', answer: 0.9007, tol: 0.015, wrongHint: 'r = 45 / √(48×52) = 45 / 49.96 = 0.9007.' },
                    { label: 't_r', answer: 5.08, tol: 0.08, wrongHint: 't_r = 0.9007 × √(6 / (1 − 0.8113)) = 5.079.' }
                  ],
                  choice: { options: ['H₀ RED (Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Anlamlı)', wrongHint: '5.08 > 2.447 → H₀ RED.' },
                  okMsg: 'Tam puan! R² = 0.811 (%81.1).',
                  work: 'Sxx=48, Syy=52, Sxy=45  |  r = 0.9007, R² = 0.811  |  t_r = 5.08 > 2.447 → H₀ RED'
                }
              ],
              verdict: 'r = 0.901, R² = %81.1, t_r = 5.08 > 2.447 → H₀ RED! İlişki anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 19 (a) · Sen Çöz',
            title: 'Çalışma Sorusu 19 — Kayın Tomrukları',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 10</mark> kayın tomruğunun kalınlık (X) ve buharlaştırma süresi (Y) ölçümlerinden <mark data-hl="ss">Sxx = 5690, Syy = 22406.1, Sxy = 10923</mark> bulunmuştur. Korelasyon katsayısını hesaplayıp $\\alpha = 0.05$ düzeyinde anlamlılığını test ediniz ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: '$r$ ve $t_r$ değerlerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'r', answer: 0.9674, tol: 0.015, hl: 'ss', wrongHint: 'r = 10923 / √(5690 × 22406.1) = 0.9674.' },
                    { label: 't_r', answer: 10.80, tol: 0.15, wrongHint: 't_r = 0.9674 × √(8 / (1 − 0.9358)) = 10.803.' }
                  ],
                  choice: { options: ['H₀ RED (Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Anlamlı)', wrongHint: '10.80 > 2.306 → H₀ RED.' },
                  okMsg: 'Kusursuz!',
                  work: 'r = 0.9674 (R² = %93.6)  |  t_r = 10.80 > 2.306 → H₀ RED'
                }
              ],
              verdict: 'r = 0.9674, t_r = 10.80 > 2.306 → H₀ RED! Kalınlık ile buharlaşma süresi arasında çok güçlü anlamlı ilişki vardır.'
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 9 — FORMÜL 6/8: REGRESYON DENKLEMİ (★ ÇALIŞMA SORUSU 17-a, 18/24, 22, 23)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Formül 6/8',
        moduleLabel: 'Regresyon Denklemi',
        scenes: [
          {
            tag: 'Formül 6/8',
            title: '6. Blok — Doğruyu Kur ve Tahmin Et',
            visual: 'mat-intro',
            intro: {
              name: '6. Blok: Regresyon Denklemi',
              lead: 'Bu blok kâğıdın en rahat bloğu! Az önce 5. blokta Sxx ve Sxy\'yi zaten buldun. Şimdi hoca "regresyon denklemini kur ve X = 10 için Y\'yi tahmin et" diyor — toplam iki satır işlem:',
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> X bildiğimiz değişken, Y tahmin edeceğimiz değişken, şapkalı Ŷ de doğrumuzun ürettiği tahmin. Kâğıtta B (veya β̂₁) doğrunun eğimi, A (veya β̂₀) y-eksenini kestiği sabit sayı, x̄ ve ȳ de ortalamalar.',
                '<strong>Sıra hep aynı:</strong> Önce Sxy\'yi Sxx\'e bölüp eğimi (B) buluyorsun. Sonra ȳ\'den B çarpı x̄ çıkarıp kesişimi (A) buluyorsun. Yorumu da sınavda puan getirir: "X bir birim arttığında Y ortalama B birim artar (eksiyse azalır)."',
                '<strong>Ücretsiz sağlama:</strong> Kurduğun denkleme X yerine ortalamayı (x̄) koyduğunda sonuç tam ȳ çıkıyorsa işlemin kesin doğrudur. Gel 17-a üzerinde hemen görelim.'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 17-a · ★ Birlikte Çözelim',
            title: 'Çalışma Sorusu 17-a ★ — Gel Birlikte Bakalım',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '16. sorudan <mark data-hl="ss">Sxx = 24, Sxy = 30</mark> ve <mark data-hl="means">x̄ = 7, ȳ = 9</mark> elde edilmişti. <mark data-hl="ask">Regresyon denklemini bulup x = 10 ve x = 5 için y değerlerini tahmin ediniz.</mark>',
              steps: [
                {
                  highlights: ['ss', 'means'],
                  showSheet: true,
                  text: '16. sorudan gelen sayılar zaten elimizde. Yeni tablo yapmadan direkt 6. bloğa giriyoruz:'
                },
                {
                  highlights: ['ss', 'means'],
                  text: 'Önce eğim (30 / 24 = 1.25), sonra kesişim (9 − 1.25 × 7 = 0.25). Denklem 10 saniyede çıktı:',
                  calc: 'B = 30 / 24 = 1.25\nA = 9 - 1.25 × 7 = 9 - 8.75 = 0.25\nDenklem: Ŷ = 0.25 + 1.25X'
                },
                {
                  highlights: ['ask'],
                  text: 'Şimdi x = 10 ve x = 5\'i yerine koyuyoruz, bir de "Sertlik 1 birim arttığında dayanıklılık ortalama 1.25 birim artar" diye yorumu ekliyoruz. Bu kadar! Şimdi 18/24, 22 ve 23 sende.',
                  calc: 'Ŷ(10) = 0.25 + 1.25 × 10 = 12.75\nŶ(5)  = 0.25 + 1.25 × 5  = 6.50',
                  verdict: 'Ŷ = 0.25 + 1.25X · Ŷ(10) = 12.75 · Ŷ(5) = 6.50.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 18 & 24 (b, d) · Sen Çöz',
            title: 'Çalışma Sorusu 18 & 24 — Akaryakıt Tahmini',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: 'Akaryakıt verilerinden <mark data-hl="ss">Sxx = 376, Sxy = −633</mark> ve <mark data-hl="means">x̄ = −5, ȳ = 22.2</mark> bulunmuştur. Regresyon denklemini kurup ortalama sıcaklığın <mark data-hl="pred">X = −5°C</mark> olduğu gün için gaz satışını tahmin ediniz.',
              tasks: [
                {
                  prompt: '1. Adım: Eğim ($B$) ve kesişim ($A$) katsayılarını hesapla:',
                  fields: [
                    { label: 'B', answer: -1.6835, tol: 0.02, hl: 'ss', wrongHint: 'B = Sxy / Sxx = −633 / 376 = −1.6835.' },
                    { label: 'A', answer: 13.78, tol: 0.06, hl: 'means', wrongHint: 'A = ȳ − B·x̄ = 22.2 − (−1.6835)(−5) = 22.2 − 8.4175 = 13.782.' }
                  ],
                  okMsg: 'Doğru! Ŷ = 13.78 − 1.6835X.'
                },
                {
                  prompt: '2. Adım: $X = -5$ için tahmini gaz satışını hesapla:',
                  fields: [
                    { label: 'Ŷ(−5)', answer: 22.2, tol: 0.08, hl: 'pred', wrongHint: '13.7824 − 1.6835×(−5) = 22.20.' }
                  ],
                  okMsg: 'Doğru! (X = 10°C için 13.78 − 16.84 = −3.05 çıkar; veri aralığı dışına çıktığı için pratikte 0 yorumlanır.)',
                  work: 'B = -1.6835, A = 13.782  |  Ŷ(-5) = 22.20  |  Ŷ(10) = -3.05'
                }
              ],
              verdict: 'Ŷ = 13.78 − 1.6835X · Ŷ(−5) = 22.20 bin litre.'
            }
          },
          {
            tag: 'Çalışma Sorusu 22 (c & e) · Sen Çöz',
            title: 'Çalışma Sorusu 22 — İstatistik Notu Tahmini',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: 'Matematik (X) ve İstatistik (Y) verilerinden <mark data-hl="ss">Sxx = 48, Sxy = 45</mark> ve <mark data-hl="means">x̄ = 6, ȳ = 5</mark> bulunmuştur. Regresyon denklemini kurup Matematik notu <mark data-hl="pred">X = 9</mark> olan öğrencinin İstatistik notunu tahmin ediniz.',
              tasks: [
                {
                  prompt: '$B$, $A$ ve $\\hat{Y}(9)$ değerlerini hesapla:',
                  fields: [
                    { label: 'B', answer: 0.9375, tol: 0.015, hl: 'ss', wrongHint: 'B = 45 / 48 = 0.9375.' },
                    { label: 'A', answer: -0.625, tol: 0.02, hl: 'means', wrongHint: 'A = 5 − 0.9375 × 6 = −0.625.' },
                    { label: 'Ŷ(9)', answer: 7.81, tol: 0.05, hl: 'pred', wrongHint: '−0.625 + 0.9375 × 9 = 7.8125.' }
                  ],
                  okMsg: 'Tam puan! (Diğer şıklar: Ŷ(7) = 5.94, Ŷ(1) = 0.31.)',
                  work: 'B = 0.9375, A = -0.625  |  Ŷ(9) = 7.81, Ŷ(7) = 5.94, Ŷ(1) = 0.31'
                }
              ],
              verdict: 'Ŷ = −0.625 + 0.9375X · Ŷ(9) = 7.81.'
            }
          },
          {
            tag: 'Çalışma Sorusu 23 (c & e) · Sen Çöz',
            title: 'Çalışma Sorusu 23 — Yağmur ve Hava Kirliliği',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '$n = 9$ günlük yağmur (X) ve hava kirliliği (Y) verisinden <mark data-hl="ss">Sxx = 19.26, Sxy = −121.8</mark> ve <mark data-hl="means">x̄ = 5.0, ȳ = 121.556</mark> bulunmuştur. Regresyon denklemini kurup yağmur miktarı <mark data-hl="pred">X = 8.2</mark> olduğunda parçacık miktarını tahmin ediniz.',
              tasks: [
                {
                  prompt: '$B$, $A$ ve $\\hat{Y}(8.2)$ değerlerini hesapla:',
                  fields: [
                    { label: 'B', answer: -6.324, tol: 0.03, hl: 'ss', wrongHint: 'B = −121.8 / 19.26 = −6.324.' },
                    { label: 'A', answer: 153.18, tol: 0.15, hl: 'means', wrongHint: 'A = 121.556 − (−6.324)×5 = 153.18.' },
                    { label: 'Ŷ(8.2)', answer: 101.32, tol: 0.25, hl: 'pred', wrongHint: '153.18 − 6.324 × 8.2 = 101.32.' }
                  ],
                  okMsg: 'Kusursuz! Yağmur 1 birim (0.1 mm) arttıkça kirlilik ortalama 6.32 mikrogram azalır.',
                  work: 'B = -6.324, A = 153.18  |  Ŷ(8.2) = 101.32, Ŷ(5) = 121.56'
                }
              ],
              verdict: 'Ŷ = 153.18 − 6.324X · Ŷ(8.2) = 101.32 mikrogram.'
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 10 — FORMÜL 7/8: ANOVA & F TESTİ (★ ÇALIŞMA SORUSU 17-b/c, ★ 25, 20, 21)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Formül 7/8',
        moduleLabel: 'ANOVA & F Testi',
        scenes: [
          {
            tag: 'Formül 7/8',
            title: '7. Blok — ANOVA Tablosu ve F Testi',
            visual: 'mat-intro',
            intro: {
              name: '7. Blok: ANOVA & F Testi',
              lead: 'Şimdi 7. bloktayız. Hoca "kurduğun bu regresyon modeli gerçekten işe yarıyor mu, ANOVA tablosuyla test et" der — ya da 25. sorudaki gibi boş hücreli bir tablo verip doldurmanı ister. Tablo kocaman görünür ama aslında <strong>basit bir toplama–bölme bulmacası</strong>:',
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              points: [
                '<strong>Kâğıttaki kısaltmalar ne demek?</strong> SS (Türkçesi KT) kareler toplamı demek: SST toplam değişkenlik, SSR modelin açıkladığı kısım, SSE açıklayamadığı hata. df serbestlik derecesi, MS (veya KO) kareler ortalaması. F de modelin açıkladığının hataya oranı — ne kadar büyükse model o kadar güçlü.',
                '<strong>Tablo nasıl doluyor?</strong> En alttaki toplam (SST) zaten 5. bloktaki Syy! Modelin açıkladığı kısım (SSR) = B çarpı Sxy. İkisinin farkı da hata (SSE). Orta sütunda serbestlik dereceleri hep sabit: Regresyon 1, Hata n − 2, Toplam n − 1.',
                '<strong>Sağ sütun ve karar:</strong> Soldakini ortadakine bölüyorsun (MSR ve MSE çıkıyor), sonra üsttekini alttakine bölünce F geliyor. F tablosundaki (1, n − 2) değerinden büyükse <strong>H₀ RED (Model anlamlı!)</strong>. Birden fazla model verilirse en yüksek R² olanı seçiyorsun. Gel 17-b/c üzerinde tabloyu birlikte dolduralım.'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 17-b/c · ★ Birlikte Çözelim',
            title: 'Çalışma Sorusu 17-b/c ★ — Gel Birlikte Bakalım',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '16–17. soru verisinden <mark data-hl="n">n = 10</mark>, <mark data-hl="ss">Sxx = 24, Syy = 42, Sxy = 30, B = 1.25</mark>. <mark data-hl="ask">ANOVA tablosunu kurup modelin anlamlılığını test ediniz ve R²\'yi yorumlayınız.</mark>',
              steps: [
                {
                  highlights: ['n', 'ss'],
                  showSheet: true,
                  text: 'Yeni hiçbir şey hesaplamıyoruz: toplam değişkenlik zaten Syy = 42. Modelin açıkladığı kısım 1.25 çarpı 30 = 37.5. Geriye kalan 4.5 de hatamız:',
                  calc: 'SST = GKT = Syy = 42.0\nSSR = RKT = B × Sxy = 1.25 × 30 = 37.5\nSSE = HKT = SST - SSR = 42.0 - 37.5 = 4.5'
                },
                {
                  highlights: ['n', 'ss'],
                  text: 'Şimdi her satırı kendi serbestlik derecesine (1 ve n − 2 = 8) bölüyoruz, sonra üstü alta bölüp F\'yi çıkarıyoruz:',
                  calc: 'MSR = 37.5 / 1 = 37.5\nMSE = 4.5 / 8  = 0.5625\nF   = 37.5 / 0.5625 = 66.67'
                },
                {
                  highlights: ['ask'],
                  text: 'F tablosunda (1, 8) hücresi 5.32. Bizim 66.67 kat kat üstünde → <strong>H₀ RED (Model anlamlı!)</strong>. Bir de R² = 37.5 / 42 = %89.3 yazıp bitiriyoruz. (Bak 16. soruda bulduğumuz 8.165\'in karesi tam 66.67!) Şimdi ★ 25, 20 ve 21 sende.',
                  calc: 'R² = SSR / SST = 37.5 / 42.0 = 0.8929 (%89.3)',
                  table: 'F tablosu (α = 0.05; sd₁ = 1, sd₂ = 8) → F_tablo = 5.32',
                  verdict: 'F = 66.67 > 5.32 → H₀ RED! Model anlamlıdır; dayanıklılıktaki değişimin %89.3\'ü sertlik ile açıklanır.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 25 · ★ Sen Çöz',
            title: 'Çalışma Sorusu 25 ★ — Model Seçimi ve Eksik ANOVA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: 'Üç farklı regresyon modelinin belirlilik katsayıları <mark data-hl="m">Model 1: R² = 0.89, Model 2: R² = 0.82, Model 3: R² = 0.85</mark> olarak hesaplanmıştır (<mark data-hl="n">n = 10</mark>). Eksik ANOVA tablosunda <mark data-hl="ss">Regresyon SS = 37.5, Genel Toplam SS = 42</mark> verilmiştir. a) Hangi model seçilmelidir? b–c) Tabloyu tamamlayıp modelin geçerliliğini test ediniz ($F_{0.05;\\; 1,\\; 8} = 5.32$).',
              tasks: [
                {
                  prompt: 'a) En uygun modeli seç:',
                  choice: { options: ['Model 1 (R² = 0.89)', 'Model 2 (R² = 0.82)', 'Model 3 (R² = 0.85)'], answer: 'Model 1 (R² = 0.89)', wrongHint: 'En yüksek belirlilik katsayısına (R²) sahip model en fazla varyansı açıklar → Model 1.' },
                  okMsg: 'Doğru! Model 1 en yüksek R² değerine sahiptir.'
                },
                {
                  prompt: 'b–c) Eksik ANOVA hücrelerini doldurup modeli test et:',
                  fields: [
                    { label: 'df_hata', answer: 8, tol: 0.01, hl: 'n', wrongHint: 'df_hata = n − 2 = 10 − 2 = 8.' },
                    { label: 'SSE', answer: 4.5, tol: 0.05, hl: 'ss', wrongHint: 'SSE = SST − SSR = 42 − 37.5 = 4.5.' },
                    { label: 'MSE', answer: 0.5625, tol: 0.01, hl: 'ss', wrongHint: 'MSE = SSE / df_hata = 4.5 / 8 = 0.5625.' },
                    { label: 'F', answer: 66.67, tol: 0.15, wrongHint: 'F = MSR / MSE = 37.5 / 0.5625 = 66.67.' }
                  ],
                  choice: { options: ['H₀ RED (Model Geçerli)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Model Geçerli)', wrongHint: '66.67 > 5.32 → H₀ RED! Model geçerlidir.' },
                  okMsg: '25. soru eksiksiz bitti!',
                  work: 'df_hata = 8, SSE = 4.5, MSE = 0.5625, F = 66.67 > 5.32 → H₀ RED'
                }
              ],
              verdict: 'Model 1 seçilir · SSE = 4.5, MSE = 0.5625, F = 66.67 > 5.32 → H₀ RED! Model geçerlidir.'
            }
          },
          {
            tag: 'Çalışma Sorusu 20 (b) · Sen Çöz',
            title: 'Çalışma Sorusu 20 — Sıcaklık ve Verim',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<mark data-hl="n">n = 12</mark> ölçüm için <mark data-hl="ss">Sxx = 37500, Syy = 513.12, Sxy = 4370</mark> bulunmuştur. ANOVA tablosunu kurup modelin anlamlılığını $\\alpha = 0.05$ düzeyinde test ediniz ($F_{0.05;\\; 1,\\; 10} = 4.96$).',
              tasks: [
                {
                  prompt: 'ANOVA değerlerini ($SSR, SSE, MSE, F$) hesaplayıp kararını ver:',
                  fields: [
                    { label: 'SSR', answer: 509.25, tol: 0.4, hl: 'ss', wrongHint: 'SSR = Sxy² / Sxx = 4370² / 37500 = 509.25.' },
                    { label: 'SSE', answer: 3.87, tol: 0.1, hl: 'ss', wrongHint: 'SSE = Syy − SSR = 513.12 − 509.25 = 3.87.' },
                    { label: 'MSE', answer: 0.387, tol: 0.015, hl: 'n', wrongHint: 'MSE = SSE / (n−2) = 3.87 / 10 = 0.3866.' },
                    { label: 'F', answer: 1317.25, tol: 8, wrongHint: 'F = 509.25 / 0.3866 = 1317.25.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Model Anlamlı)', wrongHint: '1317.25 > 4.96 → H₀ RED.' },
                  okMsg: 'Mükemmel!',
                  work: 'SSR = 509.25, SSE = 3.87, MSE = 0.3866  |  F = 1317.25 > 4.96 → H₀ RED'
                }
              ],
              verdict: 'F = 1317.25 > 4.96 → H₀ RED! Sıcaklık–Verim regresyon modeli anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 21 · Sen Çöz',
            title: 'Çalışma Sorusu 21 — Banka Çağrı Merkezi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<mark data-hl="n">n = 14</mark> temsilci için <mark data-hl="ss">Sxx = 114, Syy = 27459.43, Sxy = 1758</mark> bulunmuştur. ANOVA tablosunu kurup modelin anlamlılığını $\\alpha = 0.05$ düzeyinde test ediniz ($F_{0.05;\\; 1,\\; 12} = 4.75$).',
              tasks: [
                {
                  prompt: '$SSR, SSE, MSE$ ve $F$ değerlerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'SSR', answer: 27110.2, tol: 3, hl: 'ss', wrongHint: 'SSR = 1758² / 114 = 27110.21.' },
                    { label: 'SSE', answer: 349.22, tol: 1.5, hl: 'ss', wrongHint: 'SSE = 27459.43 − 27110.21 = 349.22.' },
                    { label: 'MSE', answer: 29.10, tol: 0.2, hl: 'n', wrongHint: 'MSE = 349.22 / (14−2) = 29.10.' },
                    { label: 'F', answer: 931.6, tol: 4, wrongHint: 'F = 27110.21 / 29.10 = 931.57.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Model Anlamlı)', wrongHint: '931.6 > 4.75 → H₀ RED.' },
                  okMsg: 'Tam puan!',
                  work: 'SSR = 27110.21, SSE = 349.22, MSE = 29.10  |  F = 931.57 > 4.75 → H₀ RED'
                }
              ],
              verdict: 'F = 931.57 > 4.75 → H₀ RED! Model anlamlıdır.'
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 11 — FORMÜL 8/8: KATSAYI t-TESTİ & %95 GA (★ ÇALIŞMA SORUSU 17-d/e, 18, 19-b, 22)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Formül 8/8',
        moduleLabel: 'Katsayı Testi & GA',
        scenes: [
          {
            tag: 'Formül 8/8',
            title: '8. ve Son Blok — Katsayı Testi ve %95 Güven Aralığı',
            visual: 'mat-intro',
            intro: {
              name: '8. Blok: Katsayı Testi & GA',
              lead: 'Geldik kâğıdın en son bloğuna! Az önce 7. blokta MSE\'yi buldun ya — burası onun devamı. Hoca "eğim ve kesişim katsayıları tek tek anlamlı mı, %95 güven aralığını yaz" dediğinde bu bloğu açıyorsun:',
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> s, az önce bulduğun MSE\'nin karekökü (hata standart sapması). Altında β₁ yazan s eğimin standart hatası, altında β₀ yazan da kesişimin standart hatası — yani o katsayının ne kadar oynak olduğunu ölçer. GA da güven aralığı.',
                '<strong>Sınavda hayat kurtaran sağlama:</strong> Eğimi kendi standart hatasına bölüp bulduğun t değeri, 5. bloktaki korelasyon t\'siyle <strong>birebir aynı</strong> ve karesi de 7. bloktaki <strong>F\'ye eşit</strong> çıkmak zorunda! Tutmuyorsa bir yerde işlem hatası vardır.',
                '<strong>Güven aralığında "0 kuralı":</strong> Eğim artı–eksi tablo değeri çarpı standart hata deyip bir aralık çıkarıyorsun. Aralık <strong>0\'ı içermiyorsa</strong> (ikisi de artı ya da ikisi de eksi) katsayı anlamlıdır; <strong>0 içerideyse</strong> anlamsızdır. Gel 17-d/e üzerinde bitirici vuruşu birlikte görelim.'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 17-d/e · ★ Birlikte Çözelim',
            title: 'Çalışma Sorusu 17-d/e ★ — Gel Birlikte Bakalım',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '17. sorudan <mark data-hl="all">n = 10, B = 1.25, A = 0.25, Sxx = 24, ∑X² = 514, MSE = 0.5625 (F = 66.67)</mark>. <mark data-hl="ask">d) Katsayıların anlamlılığını test ediniz. e) %95 güven aralığını bulunuz</mark> ($t_{0.025,\\; 8} = 2.306$).',
              steps: [
                {
                  highlights: ['all'],
                  showSheet: true,
                  text: '7. bloktan MSE = 0.5625 gelmişti. Karekökünü alıyoruz: 0.75. Onu √24\'e bölüp eğimin standart hatasını çıkarıyoruz, sonra eğimi buna bölüyoruz — çıkan sayıya bak: <strong>8.165!</strong> Hem 16. sorudaki t ile aynı, hem de karesi tam F = 66.67!',
                  calc: 's    = √MSE = √0.5625 = 0.75\ns_β1 = 0.75 / √24 = 0.75 / 4.899 = 0.1531\nt_β1 = 1.25 / 0.1531 = 8.165   (Sağlama: 8.165² = 66.67 = F ✓)'
                },
                {
                  highlights: ['ask'],
                  text: 'Şimdi %95 güven aralığı: eğim artı–eksi tablo değeri (2.306) çarpı standart hata → [0.90, 1.60]. İki uç da pozitif, yani <strong>0 dışarıda</strong> → eğim kesinlikle anlamlı:',
                  calc: 'GA(β₁) = 1.25 ± 2.306 × 0.1531 = 1.25 ± 0.353 = [0.90, 1.60]',
                  table: 't tablosu (α/2 = 0.025, sd = 8) → 2.306'
                },
                {
                  highlights: ['all', 'ask'],
                  text: 'Bir de kesişim (0.25) için bakalım: t = 0.228 sınırın çok altında kaldı, aralık da [−2.28, 2.78] — <strong>0 içeride!</strong> Yani eğim anlamlı, kesişim anlamsız. Şimdi son 3 çalışma sorusuyla (18, 19-b, 22) bu işi tamamen kapat.',
                  calc: 's_β0   = 0.75 × √(514 / (10×24)) = 0.75 × 1.4634 = 1.0976\nt_β0   = 0.25 / 1.0976 = 0.228 (< 2.306 → β₀ anlamsız!)\nGA(β₀) = 0.25 ± 2.306 × 1.0976 = [-2.28, 2.78] (0 içeride!)',
                  verdict: 'β₁ anlamlıdır (t = 8.165 > 2.306 ve GA = [0.90, 1.60] 0\'ı içermez). β₀ anlamsızdır (GA = [−2.28, 2.78] 0\'ı içerir).'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 18 · Sen Çöz',
            title: 'Çalışma Sorusu 18 — Akaryakıt Eğim Testi ve GA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'Akaryakıt regresyonundan <mark data-hl="all">n = 10, B = −1.6835, Sxx = 376, MSE = 54.742</mark> elde edilmiştir. Eğim katsayısının anlamlılığını test edip %95 güven aralığını bulunuz ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: '1. Adım: Hata standart sapması ($s$), eğim standart hatası ($s_{\\hat{\\beta}_1}$) ve $t_{\\hat{\\beta}_1}$ değerini hesapla:',
                  fields: [
                    { label: 's', answer: 7.40, tol: 0.05, hl: 'all', wrongHint: 's = √MSE = √54.742 = 7.399.' },
                    { label: 's_β1', answer: 0.3816, tol: 0.01, hl: 'all', wrongHint: 's_β1 = s / √Sxx = 7.399 / √376 = 0.3816.' },
                    { label: 't_β1', answer: -4.41, tol: 0.06, wrongHint: 't_β1 = B / s_β1 = −1.6835 / 0.3816 = −4.412.' }
                  ],
                  okMsg: 'Doğru! t = −4.412 (|t| > 2.306).'
                },
                {
                  prompt: '2. Adım: Eğim için %95 güven aralığını hesaplayıp kararını ver:',
                  fields: [
                    { label: 'GA Alt', answer: -2.56, tol: 0.05, wrongHint: '−1.6835 − 2.306 × 0.3816 = −2.563.' },
                    { label: 'GA Üst', answer: -0.80, tol: 0.05, wrongHint: '−1.6835 + 2.306 × 0.3816 = −0.804.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[−2.56, −0.80] iki ucu da eksi → 0 dışarıda!' },
                  okMsg: 'Harika!',
                  work: 's = 7.40, s_β1 = 0.3816, t = -4.41  |  GA = [-2.56, -0.80] → 0 dışarıda → H₀ RED'
                }
              ],
              verdict: '|t| = 4.41 > 2.306 ve %95 GA = [−2.56, −0.80] (0 yok) → H₀ RED! Negatif eğim anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 19 (b) · Sen Çöz',
            title: 'Çalışma Sorusu 19-b — Kayın Tomruk Eğim Testi ve GA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'Kayın tomruk regresyonundan <mark data-hl="all">n = 10, B = 1.9197, Sxx = 5690, MSE = 179.674</mark> elde edilmiştir. Eğim için $s_{\\hat{\\beta}_1}$, $t_{\\hat{\\beta}_1}$ ve %95 güven aralığını hesaplayınız ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: '$s_{\\hat{\\beta}_1}$, $t_{\\hat{\\beta}_1}$ ve %95 GA sınırlarını hesaplayıp kararını ver:',
                  fields: [
                    { label: 's_β1', answer: 0.1777, tol: 0.008, hl: 'all', wrongHint: 's = √179.674 = 13.404 → s_β1 = 13.404 / √5690 = 0.1777.' },
                    { label: 't_β1', answer: 10.80, tol: 0.15, wrongHint: 't_β1 = 1.9197 / 0.1777 = 10.803.' },
                    { label: 'GA Alt', answer: 1.51, tol: 0.05, wrongHint: '1.9197 − 2.306 × 0.1777 = 1.510.' },
                    { label: 'GA Üst', answer: 2.33, tol: 0.05, wrongHint: '1.9197 + 2.306 × 0.1777 = 2.330.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[1.51, 2.33] 0\'ı içermez → H₀ RED.' },
                  okMsg: 'Tam puan!',
                  work: 's = 13.404, s_β1 = 0.1777, t = 10.80  |  GA = [1.51, 2.33] → H₀ RED'
                }
              ],
              verdict: 't = 10.80 > 2.306 ve %95 GA = [1.51, 2.33] → H₀ RED! Eğim anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 22 · Sen Çöz',
            title: 'Çalışma Sorusu 22 — Matematik & İstatistik Eğim Testi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'Matematik–İstatistik regresyonundan <mark data-hl="all">n = 8, B = 0.9375, Sxx = 48, MSE = 1.6354</mark> elde edilmiştir. Eğim için $s_{\\hat{\\beta}_1}$, $t_{\\hat{\\beta}_1}$ ve %95 güven aralığını hesaplayınız ($t_{0.025,\\; 6} = 2.447$).',
              tasks: [
                {
                  prompt: '$s_{\\hat{\\beta}_1}$, $t_{\\hat{\\beta}_1}$ ve %95 GA sınırlarını hesaplayıp kararını ver:',
                  fields: [
                    { label: 's_β1', answer: 0.1846, tol: 0.008, hl: 'all', wrongHint: 's = √1.6354 = 1.2788 → s_β1 = 1.2788 / √48 = 0.1846.' },
                    { label: 't_β1', answer: 5.08, tol: 0.08, wrongHint: 't_β1 = 0.9375 / 0.1846 = 5.079 (t² = 25.80 = F).' },
                    { label: 'GA Alt', answer: 0.49, tol: 0.04, wrongHint: '0.9375 − 2.447 × 0.1846 = 0.486.' },
                    { label: 'GA Üst', answer: 1.39, tol: 0.04, wrongHint: '0.9375 + 2.447 × 0.1846 = 1.389.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[0.49, 1.39] 0\'ı içermez → H₀ RED.' },
                  okMsg: 'Tüm 8 formüldeki çalışma soruları tamam!',
                  work: 's = 1.2788, s_β1 = 0.1846, t = 5.08  |  GA = [0.49, 1.39] → H₀ RED'
                }
              ],
              verdict: 't = 5.08 > 2.447 ve %95 GA = [0.49, 1.39] → H₀ RED!'
            }
          },
          {
            tag: 'Büyük Karma (1–8/8)',
            title: 'Büyük Karma Kontrol: Hangisi Hangi Formül?',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · SE / Örnekleme Dağ.', '2/8 · Tek Örneklem', '3/8 · İki Örneklem', '4/8 · İki Oran', '5/8 · Korelasyon', '6/8 · Regresyon B/A', '7/8 · ANOVA (F)', '8/8 · Eğim t & GA'],
              items: [
                { prompt: 'Sertlik–Dayanıklılık eğimi β₁ için %95 güven aralığını kurup 0 içeriyor mu yorumlayınız.', answer: '8/8 · Eğim t & GA', hint: 'Hatırlarsan 8. blokta şöyle demiştik: MSE\'nin kökünden standart hatayı bulup güven aralığı kuruyoruz; 0 dışarıdaysa eğim anlamlıdır (8. blok).', sheetBox: BOX.f8, zoomImg: IMG.f8 },
                { prompt: '3 modelden en yüksek R² olanı seçip eksik ANOVA tablosundaki F değerini bulunuz.', answer: '7/8 · ANOVA (F)', hint: 'Hatırlarsan 7. blokta konuşmuştuk: en yüksek R² seçilir, ANOVA da soldakini ortadakine bölüp F bulma bulmacasıdır (7. blok).', sheetBox: BOX.f7, zoomImg: IMG.f7 },
                { prompt: 'Uyku hapı (44/54) ile şekerli hap (81/116) iyileşme oranları farklı mı?', answer: '4/8 · İki Oran', hint: 'Hatırlarsan 4. blokta demiştik: iki grubun başarı oranı kıyaslanıyorsa ortak p̄ ve her zaman Z tablosu (4. blok).', sheetBox: BOX.f4, zoomImg: IMG.f4 },
                { prompt: 'Aynı 8 kişinin diyet öncesi ve sonrası kiloları ölçüldü. Diyet ağırlığı azalttı mı?', answer: '3/8 · İki Örneklem', hint: 'Hatırlarsan 3. blokta ilk sorumuz "aynı kişilerin öncesi–sonrası mı?" idi → fark dizisi D̄ testi (3. blok).', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: 'n = 14 makine, x̄ = 13.3, s² = 0.64. Ortalamanın 13\'ten büyük olduğunu α = 0.25 ile test ediniz.', answer: '2/8 · Tek Örneklem', hint: 'Hatırlarsan 2. blokta konuşmuştuk: tek grup + varyans verilmiş (karekökünü alıyoruz!) → 2. blok t testi.', sheetBox: BOX.f2, zoomImg: IMG.f2 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 12 — HESAP MAKİNESİ PARSELLEME (GERÇEK ÇALIŞMA SORULARI 12, 15, 16-17, 24)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Hesap Makinesi',
        moduleLabel: 'Hesap Makinesi Testi',
        scenes: [
          {
            tag: 'Son Prova',
            title: 'Hesap Makineni Al — En Ağır 4 Soruyu Tuşlayalım',
            visual: 'mat-intro',
            intro: {
              lead: 'Bütün blokları bitirdin! Şimdi sınavda en çok parantez ve yuvarlama hatası yapılan <strong>4 gerçek çalışma sorusunu (Q12, ★ Q15, ★ Q16–17, Q24)</strong> elindeki fiziksel hesap makinesiyle baştan sona tuşlayıp elini alıştıracaksın.',
              points: [
                'Ara adımlarda en az 4 ondalık tut; erken yuvarlama yapma.',
                '★ Q16–17 zincirinde bulduğun t değerinin karesi tam olarak F çıkmalı.'
              ]
            }
          },
          {
            tag: 'Makine Testi 1/4 · Q12',
            title: 'Çalışma Sorusu 12 — Pil Ömürleri (Makine Pratiği)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '$n_1=12, \\bar{x}_1=46.5, s_1=3.8$ ve $n_2=15, \\bar{x}_2=43.2, s_2=4.4$. Formül kâğıdından bakarak elindeki hesap makinesiyle sırayla $S_p^2$, $SE$ ve $t_H$ değerlerini çıkar:',
              tasks: [
                {
                  prompt: 'Hesap makinenle $S_p^2$, $SE$ ve $t_H$ değerlerini bul:',
                  fields: [
                    { label: 'Sp²', answer: 17.20, tol: 0.08, wrongHint: '(11×3.8² + 14×4.4²) / 25 = 429.88 / 25 = 17.195.' },
                    { label: 'SE', answer: 1.606, tol: 0.02, wrongHint: '√(17.195 × (1/12 + 1/15)) = 1.606.' },
                    { label: 't_H', answer: 2.055, tol: 0.04, wrongHint: '(46.5 − 43.2) / 1.606 = 2.055.' }
                  ],
                  okMsg: 'Q12 makine pratiği kusursuz!',
                  work: 'Sp² = 17.195  →  SE = 1.606  →  t_H = 2.055'
                }
              ],
              verdict: 'Makine Testi 1 (Q12) geçti: t_H = 2.055.'
            }
          },
          {
            tag: 'Makine Testi 2/4 · ★ Q15',
            title: 'Çalışma Sorusu 15 ★ — Uyku Hapı (Makine Pratiği)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: 'Uyku hapı: $X_1 = 44, n_1 = 54$; Şekerli hap: $X_2 = 81, n_2 = 116$. Formül kâğıdından bakarak $\\bar{p}$, $SE$ ve $Z_H$ değerlerini hesapla:',
              tasks: [
                {
                  prompt: 'Hesap makinenle $\\bar{p}$, $SE$ ve $Z_H$ değerlerini bul:',
                  fields: [
                    { label: 'p̄', answer: 0.7353, tol: 0.004, wrongHint: '(44 + 81) / (54 + 116) = 125 / 170 = 0.7353.' },
                    { label: 'SE', answer: 0.0727, tol: 0.003, wrongHint: '√(0.7353×0.2647×(1/54+1/116)) = 0.0727.' },
                    { label: 'Z_H', answer: 1.60, tol: 0.04, wrongHint: '(44/54 − 81/116) / 0.0727 = 1.603.' }
                  ],
                  okMsg: 'Q15 makine pratiği tam isabet!',
                  work: 'p̄ = 0.7353  →  SE = 0.0727  →  Z_H = 1.603'
                }
              ],
              verdict: 'Makine Testi 2 (★ Q15) geçti: Z_H = 1.603.'
            }
          },
          {
            tag: 'Makine Testi 3/4 · ★ Q16–17',
            title: 'Çalışma Sorusu 16–17 ★ — Tam Zincir (Makine Pratiği)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '$n=10, S_{xx}=24, S_{yy}=42, S_{xy}=30$. Hesap makinenle $r$, $F$ ve $t_{\\hat{\\beta}_1}$ değerlerini çıkarıp $t^2 = F$ sağlamasını kendin doğrula:',
              tasks: [
                {
                  prompt: 'Hesap makinenle $r$, $F$ ve $t_{\\hat{\\beta}_1}$ değerlerini bul:',
                  fields: [
                    { label: 'r', answer: 0.9449, tol: 0.01, wrongHint: '30 / √(24×42) = 0.9449.' },
                    { label: 'F', answer: 66.67, tol: 0.15, wrongHint: 'SSR = 30²/24 = 37.5, SSE = 4.5, MSE = 4.5/8 = 0.5625 → F = 37.5/0.5625 = 66.67.' },
                    { label: 't_β1', answer: 8.165, tol: 0.06, wrongHint: 'B = 1.25, s_β1 = √0.5625/√24 = 0.1531 → t_β1 = 8.165 (8.165² = 66.67).' }
                  ],
                  okMsg: '8.165² = 66.67 == F! Q16–17 zinciri makinede kusursuz!',
                  work: 'r = 0.9449  |  F = 66.67  |  t_β1 = 8.165  →  8.165² = 66.67 == F ✓'
                }
              ],
              verdict: 'Makine Testi 3 (★ Q16–17) geçti: t² = F sağlaması %100 tuttu!'
            }
          },
          {
            tag: 'Makine Testi 4/4 · Q24',
            title: 'Çalışma Sorusu 24 — Akaryakıt (Makine Pratiği)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '$n=10, \\sum x=-50, \\sum x^2=626, \\sum y=222, \\sum xy=-1743$. Hesap makinenle $S_{xx}$, $S_{xy}$ ve eğim $B$ değerlerini hesapla:',
              tasks: [
                {
                  prompt: 'Hesap makinenle $S_{xx}$, $S_{xy}$ ve $B$ değerlerini bul:',
                  fields: [
                    { label: 'Sxx', answer: 376, tol: 0.2, wrongHint: '626 − (−50)²/10 = 626 − 250 = 376.' },
                    { label: 'Sxy', answer: -633, tol: 0.5, traps: [{ val: -2853, msg: 'İşaret hatası! −1743 − (−50×222)/10 = −1743 + 1110 = −633.' }], wrongHint: '−1743 − (−50×222)/10 = −633.' },
                    { label: 'B', answer: -1.6835, tol: 0.02, wrongHint: '−633 / 376 = −1.6835.' }
                  ],
                  okMsg: 'Tüm çalışma soruları ve makine pratikleri bitti — Final Provasına hazırsın!',
                  work: 'Sxx = 376  |  Sxy = -633  |  B = -1.6835'
                }
              ],
              verdict: 'Tüm çalışma soruları tamamlandı! Şimdi "Final Provasına Geç →" butonuna basabilirsin.'
            }
          }
        ]
      }
    ]
  };
})();
