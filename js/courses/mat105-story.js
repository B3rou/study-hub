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
       * BÖLÜM 4 — FORMÜL 1/8: ÖRNEKLEME DAĞILIMLARI, SE & Sp² (ÇALIŞMA SORULARI 1, 2, 3, 11, 12)
       * ===================================================================== */
      {
        lessonId: 'mat105-2-1',
        shortTitle: 'Formül 1/8',
        moduleLabel: 'Standart Hata & Sp²',
        scenes: [
          {
            tag: 'Formül Planı',
            title: 'Final Formül Kâğıdı — Tüm 25 Çalışma Sorusu Parsellenerek',
            visual: 'mat-intro',
            intro: {
              lead: 'Buradan itibaren çözeceğin tüm sorular doğrudan <strong>Final Çalışma Soruları (1–25)</strong> setindendir. Derste çözülen kritik sorular (9, 13, 15, 16, 17) ayrıca işaretlenmiştir; sağdaki tam formül kâğıdından istediğin bloğa tıklayıp yakınlaştırabilirsin.',
              fullSheet: true,
              points: [
                'Formül 1/8: Çalışma Sorusu 1, 2, 3 + 11 ve 12\'nin Sp² parselleri.',
                'Formül 2/8: Çalışma Sorusu 4, 5, 6, 7, 8 ve ★ 9 (Derste Çözüldü).',
                'Formül 3/8 & 4/8: Çalışma Sorusu 10, 11, 12, ★ 13 (Derste Çözüldü), 14 ve ★ 15.',
                'Formül 5/8 – 8/8: ★ Çalışma Sorusu 16–17 (Derste Çözüldü) + 18, 19, 20, 21, 22, 23, 24 ve 25.'
              ]
            }
          },
          {
            tag: 'Tanıtım',
            title: 'Formül 1/8 — Standart Hata (σ/√n, σ_p, σ_x̄₁−x̄₂) ve Sp²',
            visual: 'mat-intro',
            intro: {
              name: 'Standart Hata & Sp²',
              lead: 'Kâğıdın en üstündeki bu blok, örnekleme dağılımlarında standart hatayı (ortalama, oran veya iki ortalama farkı için) ve iki küçük grubun birleştirilmiş varyansını ($S_p^2$) hesaplamak için kullanılır.',
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              points: [
                'Çalışma Sorusu 1: Kitle varyansı biliniyor → σ_x̄ = σ / √n ve Z = (x̄ − μ) / σ_x̄.',
                'Çalışma Sorusu 2: Örneklem oranı olasılığı → σ_p = √(P(1−P)/n).',
                'Çalışma Sorusu 3: İki ortalama farkı olasılığı → σ_(x̄₁−x̄₂) = √(σ₁²/n₁ + σ₂²/n₂).'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 1 · Örnek',
            title: 'Çalışma Sorusu 1 — Pompalar: P(x̄ > 15) Olasılığı',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: '<strong>[Çalışma Sorusu 1]</strong> Bir fabrikada üretilen pompalar saatte <mark data-hl="mu">ortalama 13 ton</mark> su boşaltıyor. <mark data-hl="var">Varyansın önceden 2 olduğu</mark> biliniyor. <mark data-hl="n">14 yeni makine</mark> deneniyor. Denenen makinelerin boşalttıkları suyun <mark data-hl="ask">ortalama 15 tondan fazla olma olasılığı</mark> nedir?',
              steps: [
                {
                  highlights: ['mu', 'var', 'ask'],
                  text: 'Soruda kitle ortalaması ($\\mu = 13$) ve kitle varyansı ($\\sigma^2 = 2$) verilmiş, örneklem ortalamasının 15\'ten büyük olma olasılığı soruluyor → Formül 1/8\'deki $\\sigma_{\\bar{X}}$ ve $Z$ standardizasyonu kullanılır.'
                },
                {
                  highlights: ['var', 'n'],
                  showSheet: true,
                  text: 'Dikkat: Soruda standart sapma değil <strong>varyans $\\sigma^2 = 2$</strong> verilmiş! Yani $\\sigma = \\sqrt{2}$ ve $\\sigma_{\\bar{X}} = \\sqrt{\\sigma^2 / n} = \\sqrt{2 / 14}$:'
                },
                {
                  highlights: ['mu', 'var', 'n'],
                  text: 'Parselleyerek hesapla:',
                  calc: 'SE = √(2 / 14) = √0.1429 = 0.3780\nZ  = (15 - 13) / 0.3780 = 2 / 0.3780 = 5.29'
                },
                {
                  highlights: ['ask'],
                  text: 'Z tablosunda $Z = 5.29$ tablo sınırının çok ötesindedir ($P(Z > 5.29) \\approx 0$):',
                  table: 'Z tablosu: Z = 5.29 > 3.49 → P(Z > 5.29) ≈ 0',
                  verdict: 'P(x̄ > 15) ≈ 0 (neredeyse imkânsızdır).'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 2 · Sen Çöz',
            title: 'Çalışma Sorusu 2 — Oran Olasılığı: P(0.2 < p̂ < 0.6)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: '<strong>[Çalışma Sorusu 2]</strong> Bir fabrikada üretilen ürünlerde A maddesinin yüksek çıkma olasılığı <mark data-hl="p">P = 0.5</mark> olarak veriliyor. Bu ürünlerden <mark data-hl="n">40 tanesi</mark> rasgele seçiliyor. A maddesinin yüksek çıkma oranının <mark data-hl="ask">0.2 ile 0.6 arasında olma olasılığı</mark> nedir?',
              tasks: [
                {
                  prompt: '1. Parsel: Formül 1/8 (1. satır sağ) ile oran standart hatası $\\sigma_p = \\sqrt{P(1-P)/n}$ bul:',
                  fields: [
                    { label: 'σ_p', answer: 0.0791, tol: 0.003, hl: 'p', wrongHint: '√(0.5 × 0.5 / 40) = √0.00625 = 0.0791.' }
                  ],
                  okMsg: 'Doğru! σ_p = 0.0791.'
                },
                {
                  prompt: '2. Parsel: İki sınır için $Z_1 = (0.2 - 0.5)/0.0791$ ve $Z_2 = (0.6 - 0.5)/0.0791$ hesapla:',
                  fields: [
                    { label: 'Z₁', answer: -3.79, tol: 0.05, hl: 'ask', wrongHint: '(0.2 − 0.5) / 0.0791 = −3.79.' },
                    { label: 'Z₂', answer: 1.26, tol: 0.04, hl: 'ask', wrongHint: '(0.6 − 0.5) / 0.0791 = +1.26.' }
                  ],
                  okMsg: 'Harika! Z tablosundan P(−3.79 < Z < 1.26) = 0.8970 − 0.0001 ≈ 0.897.',
                  work: 'σ_p = √(0.25/40) = 0.0791  |  Z₁ = -3.79, Z₂ = 1.26  |  P ≈ 0.897 (%89.7)'
                }
              ],
              verdict: 'P(0.2 < p̂ < 0.6) = P(−3.79 < Z < 1.26) ≈ 0.897.'
            }
          },
          {
            tag: 'Çalışma Sorusu 3 · Sen Çöz',
            title: 'Çalışma Sorusu 3 — İki Ortalama Farkı: P(x̄_B > x̄_A)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: '<strong>[Çalışma Sorusu 3]</strong> <mark data-hl="a">A marka: σ_A² = 1.44, n_A = 50, μ_A = 23.8</mark>. <mark data-hl="b">B marka: σ_B² = 1.64, n_B = 40, μ_B = 24.1</mark>. Seçilen B marka örneklem ortalamasının A marka örneklem ortalamasından büyük olma olasılığı $P(\\bar{X}_B > \\bar{X}_A)$ nedir?',
              tasks: [
                {
                  prompt: '1. Parsel: Formül 1/8 (2. satır sol) ile $\\sigma_{\\bar{X}_B - \\bar{X}_A} = \\sqrt{1.64/40 + 1.44/50}$ hesapla:',
                  fields: [
                    { label: 'SE', answer: 0.2642, tol: 0.005, hl: 'a', wrongHint: '1.64/40 = 0.041, 1.44/50 = 0.0288 → √(0.041 + 0.0288) = √0.0698 = 0.2642.' }
                  ],
                  okMsg: 'Doğru! SE = 0.2642.'
                },
                {
                  prompt: '2. Parsel: $P(\\bar{X}_B - \\bar{X}_A > 0)$ için $Z = (0 - (24.1 - 23.8)) / 0.2642$ hesapla:',
                  fields: [
                    { label: 'Z', answer: -1.14, tol: 0.04, hl: 'b', wrongHint: '−0.3 / 0.2642 = −1.1355.' }
                  ],
                  okMsg: 'Süper! P(Z > −1.14) = P(Z < +1.14) = 0.8729 (tam değer 0.8719).',
                  work: 'SE = √(1.64/40 + 1.44/50) = 0.2642  |  Z = -0.3/0.2642 = -1.14  |  P(Z > -1.14) = 0.872'
                }
              ],
              verdict: 'P(x̄_B > x̄_A) = P(Z > −1.14) ≈ 0.872 (%87.2).'
            }
          },
          {
            tag: 'Çalışma Sorusu 12 · Sp²',
            title: 'Çalışma Sorusu 12 (Ön Parsel) — Pil Ömürleri Sp² Hesabı',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: '<strong>[Çalışma Sorusu 12 — Sp² Parseli]</strong> A markasından <mark data-hl="g1">n₁ = 12 pil, s₁ = 3.8 saat</mark>; B markasından <mark data-hl="g2">n₂ = 15 pil, s₂ = 4.4 saat</mark>. İki bağımsız t testinden önce birleştirilmiş varyans $S_p^2$ değerini hesaplayınız.',
              tasks: [
                {
                  prompt: 'Serbestlik derecesi $sd = n_1 + n_2 - 2$ ve $S_p^2$ değerini bul (dikkat: $s_1, s_2$\'nin karesini al!):',
                  formula: '$S_p^2 = \\dfrac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2}$',
                  fields: [
                    { label: 'sd', answer: 25, tol: 0.01, hl: 'g1', wrongHint: '12 + 15 − 2 = 25.' },
                    { label: 'Sp²', answer: 17.20, tol: 0.08, hl: 'g2', wrongHint: '(11 × 3.8² + 14 × 4.4²) / 25 = (158.84 + 271.04) / 25 = 429.88 / 25 = 17.195.' }
                  ],
                  okMsg: 'Harika! Sp² = 17.20 → Sp = √17.20 = 4.147 (Formül 3/8\'de bu soruyu tamamlayacağız!).',
                  work: 'Sp² = (11×14.44 + 14×19.36) / 25 = 429.88 / 25 = 17.1952'
                }
              ],
              verdict: 'Çalışma Sorusu 12 ön parseli tamam: Sp² = 17.20 (sd = 25).'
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
            title: 'Hipotez Testi Nedir? (Başlamadan Önce 5 Adım)',
            visual: 'mat-intro',
            intro: {
              lead: 'Hipotez testi bir mahkeme gibidir: Elinde "değişiklik yok / iddia edilen değer doğrudur" diyen bir başlangıç iddiası ($H_0$) ve senin sınamak istediğin karşı iddia ($H_1$) vardır. Örneklemden tek bir test sayısı ($Z_H$ veya $t_H$) hesaplar, tablodaki kritik sınırla karşılaştırır ve yeterli kanıt varsa $H_0$\'ı reddedersin.',
              points: [
                '<strong>1. Sıfır Hipotezi ($H_0$ — "Fark yok / Eşit"):</strong> Daima eşittir ($=$) işareti taşır (ör. $H_0: \\mu = 80$ veya $H_0: \\mu_1 = \\mu_2$). Aksi kanıtlanana kadar doğru kabul edilir.',
                '<strong>2. Alternatif Hipotez ($H_1$ — Sorunun Sorduğu Yön):</strong> Soruda "farklı mı / değişmiş mi" diyorsa $H_1: \\mu \\neq \\mu_0$ (çift kuyruk), "büyük / artmış / fazla" diyorsa $H_1: \\mu > \\mu_0$ (sağ kuyruk), "küçük / azalmış / düşük" diyorsa $H_1: \\mu < \\mu_0$ (sol kuyruk) yazılır.',
                '<strong>3. Anlamlılık Düzeyi ($\\alpha$) ve Kritik Değer:</strong> Genelde $\\alpha = 0.05$ verilir. Z tablosunda çift kuyruk $\\pm 1.96$, tek kuyruk $\\pm 1.645$; t tablosunda ise $sd = n - 1$ (veya $n_1 + n_2 - 2$) ile sınır okunur.',
                '<strong>4. Test İstatistiği ($Z_H$ veya $t_H$):</strong> Formül kâğıdından soruya uygun formülü seçip hesap makinesiyle tek bir sayı bulursun.',
                '<strong>5. Karar ($H_0$ RED / REDDEDİLEMEZ):</strong> Hesapladığın sayı tablodaki sınırı aşıp red bölgesine düşerse <strong>$H_0$ RED</strong> (fark vardır); sınırın içinde kalırsa <strong>$H_0$ REDDEDİLEMEZ</strong> (fark olduğuna dair yeterli kanıt yoktur) yazıp bitirirsin.'
              ]
            }
          },
          {
            tag: 'Önbilgi · Red Bölgesi',
            title: 'Hipotez Testi Red Bölgesi Çan Eğrisi Nasıl Çizilir?',
            visual: 'mat-graph',
            graph: {
              kind: 'bell',
              prompt: 'Az önce gördüğün 3 kuyruk yönünü (çift / sağ / sol) her hipotez testinin sonuna çan eğrisiyle böyle çizip tara:',
              steps: [
                { text: '<strong>Çift Kuyruk ($H_1: \\mu \\neq \\mu_0$):</strong> $\\alpha = 0.05$ iki uca bölünür ($\\alpha/2 = 0.025$). Hem sol ($-1.96$) hem sağ ($+1.96$) ucu tara (t testinde $t_{\\alpha/2, sd}$ yazılır). Hesapladığın değer taralı alana düşerse <strong>$H_0$ RED</strong>, ortadaki beyaz alanda kalırsa <strong>$H_0$ REDDEDİLEMEZ</strong>.' },
                { text: '<strong>Sağ Kuyruk ($H_1: \\mu > \\mu_0$):</strong> "Büyük, artmış, fazla" diyorsa sadece sağ ucu ($+1.645$ veya $+t_{\\alpha, sd}$) tara. Test değeri bu sınırın sağındaysa <strong>$H_0$ RED</strong>.' },
                { text: '<strong>Sol Kuyruk ($H_1: \\mu < \\mu_0$):</strong> "Küçük, azalmış, düşük" diyorsa sadece sol ucu ($-1.645$ veya $-t_{\\alpha, sd}$) tara. Test değeri bu sınırın solundaysa <strong>$H_0$ RED</strong>.' }
              ]
            }
          },
          {
            tag: 'Tanıtım',
            title: 'Formül 2/8 — Tek Örneklem Hipotez Testleri (Çalışma Sorusu 4–9)',
            visual: 'mat-intro',
            intro: {
              name: 'Tek Örneklem Hipotez Testi',
              lead: 'Kâğıttaki bu satır, elimizde tek bir grup varken ortalamasının ($\\mu_0$) veya oranının ($P_0$) iddia edilen değere eşit olup olmadığını test eder. Çalışma Soruları 4, 5, 6, 7, 8 ve derste çözülen <strong>★ 9. soru</strong> tamamen bu satırdan çözülür.',
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              points: [
                'Çalışma Sorusu 5 & 7: Kitle σ biliniyor → Soldaki Z_H formülü.',
                '★ Çalışma Sorusu 9 (Derste Çözüldü) & 4: Kitle σ bilinmiyor, küçük n → Ortadaki t_H (sd = n − 1).',
                'Çalışma Sorusu 6 & 8: Büyük örneklem (n ≥ 30) → Z tablosu (veya t tablosu).'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 5 · Örnek',
            title: 'Çalışma Sorusu 5 — Bilim Sınavı (Tek Örneklem Z Testi)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: '<strong>[Çalışma Sorusu 5]</strong> Bir standart bilim sınavında geçmiş yıllara dayanarak <mark data-hl="mu0">ortalama puan 80</mark>, <mark data-hl="sig">standart sapma 7</mark>\'dir. <mark data-hl="n">25 öğrencilik</mark> bir grubun sınavdaki <mark data-hl="xbar">ortalaması 83</mark> bulunmuş ise, <mark data-hl="h1">sonuçları değiştirmek için bir neden var mıdır?</mark> ($\\alpha = 0.05$)',
              steps: [
                {
                  highlights: ['sig', 'h1'],
                  text: 'Geçmiş yıllardan bilinen kitle $\\sigma = 7$ var ve yön belirtmeden "değiştirmek için neden var mı" diyor ($H_1: \\mu \\neq 80$, çift kuyruk) → Tek örneklem <strong>Z testi</strong>!'
                },
                {
                  highlights: ['mu0', 'n', 'xbar'],
                  showSheet: true,
                  text: 'Formül 2/8 en sol satır: $Z_H = (\\bar{X} - \\mu_0) / (\\sigma / \\sqrt{n})$. Veriler: $\\bar{X} = 83, \\mu_0 = 80, \\sigma = 7, n = 25$.'
                },
                {
                  highlights: ['mu0', 'sig', 'n', 'xbar'],
                  text: 'Parselleyerek hesapla:',
                  calc: 'SE  = 7 / √25 = 7 / 5 = 1.40\nZ_H = (83 - 80) / 1.40 = 3 / 1.40 = 2.14'
                },
                {
                  highlights: ['h1'],
                  text: 'Çift kuyruk Z kritik değeriyle karşılaştır:',
                  table: 'Z tablosu (α = 0.05 çift kuyruk) → ±1.96',
                  verdict: '|2.14| > 1.96 → H₀ RED! Ortalama 80\'den anlamlı biçimde farklıdır; sonuçları değiştirmek için istatistiksel neden vardır.'
                }
              ]
            }
          },
          {
            tag: '★ Çalışma Sorusu 9 · Derste Çözüldü',
            title: '★ Çalışma Sorusu 9 (Derste Çözüldü!) — Pompalar t-Testi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: '<strong>[★ Çalışma Sorusu 9 — Derste Çözüldü + 19 Ara Düzeltmesi]</strong> Pompalar saatte ortalama <mark data-hl="mu0">13 tondan fazla</mark> su boşaltabilirse yeni tesisat yapılacaktır. <mark data-hl="n">n = 14</mark> yeni makine deneniyor; <mark data-hl="xbar">x̄ = 13.3 ton</mark> ve <mark data-hl="s2">varyans s² = 0.64</mark> bulunuyor. $\\alpha = 0.25$ anlamlılık düzeyinde ($t_{0.25,\\; 13} = 0.694$) yeni tesisat yapılması uygun mudur?',
              tasks: [
                {
                  prompt: '1. Parsel: Formüle girecek $s$ (dikkat: $s^2 = 0.64$!) ve serbestlik derecesi $sd = n - 1$ değerlerini yaz:',
                  fields: [
                    { label: 's', answer: 0.8, tol: 0.01, hl: 's2', traps: [{ val: 0.64, msg: '0.64 varyanstır (s²)! Formüle s = √0.64 = 0.80 yazmalısın!' }], wrongHint: 's = √0.64 = 0.80.' },
                    { label: 'sd', answer: 13, tol: 0.01, hl: 'n', wrongHint: 'sd = n − 1 = 14 − 1 = 13.' }
                  ],
                  choice: { options: ['Sağ kuyruk (μ > 13)', 'Çift kuyruk (μ ≠ 13)', 'Sol kuyruk (μ < 13)'], answer: 'Sağ kuyruk (μ > 13)', wrongHint: '"13 tondan fazla" → H₁: μ > 13 (sağ kuyruk)!' },
                  okMsg: 'Doğru! s = 0.80, sd = 13, sağ kuyruk.'
                },
                {
                  prompt: '2. Parsel: $SE = 0.80 / \\sqrt{14}$ ve $t_H = (13.3 - 13) / SE$ hesaplayıp kararını ver:',
                  fields: [
                    { label: 'SE', answer: 0.2138, tol: 0.005, wrongHint: '0.80 / √14 = 0.80 / 3.7417 = 0.2138.' },
                    { label: 't_H', answer: 1.40, tol: 0.04, wrongHint: '0.30 / 0.2138 = 1.403.' }
                  ],
                  choice: { options: ['H₀ RED (Tesisat uygun)', 'H₀ REDDEDİLEMEZ (Uygun değil)'], answer: 'H₀ RED (Tesisat uygun)', wrongHint: '1.403 > 0.694 → H₀ RED! Yeni tesisat yapılması uygundur.' },
                  okMsg: 'Derste çözülen 9. soru tam isabet!',
                  work: 's = √0.64 = 0.80  |  SE = 0.80/√14 = 0.2138  |  t_H = 0.30/0.2138 = 1.403 > 0.694 → H₀ RED'
                }
              ],
              verdict: 't_H = 1.403 > 0.694 → H₀ RED! α = 0.25 düzeyinde yeni tesisat yapılması uygundur.'
            }
          },
          {
            tag: 'Çalışma Sorusu 4 · Ham Veri',
            title: 'Çalışma Sorusu 4 — Sigara Katranı (Ham Veriden t-Testi)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: '<strong>[Çalışma Sorusu 4]</strong> Beş ölçüm: <mark data-hl="raw">14.5, 14.2, 14.4, 14.3, 14.6</mark> mg. $\\alpha = 0.05$ düzeyinde ortalamanın <mark data-hl="mu0">14.0 mg\'den farklı</mark> olup olmadığını araştırınız ($t_{0.025,\\; 4} = 2.776$).',
              tasks: [
                {
                  prompt: '1. Parsel: Ham 5 veriden $\\bar{x}$ ve standart sapma $s$ (payda $n - 1 = 4$!) bul:',
                  fields: [
                    { label: 'x̄', answer: 14.4, tol: 0.01, hl: 'raw', wrongHint: '(14.5+14.2+14.4+14.3+14.6) / 5 = 72.0 / 5 = 14.4.' },
                    { label: 's', answer: 0.1581, tol: 0.006, hl: 'raw', wrongHint: 'Sapmalar: +0.1, −0.2, 0, −0.1, +0.2 → kareler toplamı 0.10 → s² = 0.10/4 = 0.025 → s = √0.025 = 0.1581.' }
                  ],
                  okMsg: 'Doğru! x̄ = 14.4, s² = 0.025, s = 0.1581.'
                },
                {
                  prompt: '2. Parsel: $t_H = (14.4 - 14.0) / (0.1581 / \\sqrt{5})$ hesaplayıp kararını ver:',
                  fields: [
                    { label: 't_H', answer: 5.66, tol: 0.08, wrongHint: 'SE = 0.1581 / 2.2361 = 0.0707 → t_H = 0.40 / 0.0707 = 5.657.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|5.66| > 2.776 → H₀ RED!' },
                  okMsg: 'Kusursuz!',
                  work: 'x̄ = 14.4, s = 0.1581  |  t_H = 0.40 / (0.1581/√5) = 5.66 > 2.776 → H₀ RED'
                }
              ],
              verdict: '|t_H| = 5.66 > 2.776 → H₀ RED! Ortalama katran miktarı 14.0 mg\'den anlamlı biçimde farklıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 7 · α = 0.01',
            title: 'Çalışma Sorusu 7 — Bisküvi Paketi (Z Testi, α = 0.01)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: '<strong>[Çalışma Sorusu 7]</strong> 8 onsluk bisküvi ağırlıklarının kitle standart sapması <mark data-hl="sig">σ = 0.16 ons</mark>. <mark data-hl="n">25 paketlik</mark> örneklemde <mark data-hl="xbar">x̄ = 8.091 ons</mark>. $\\alpha = 0.01$ düzeyinde ($Z_{0.005} = 2.576$) üretimin denetim altında ($\\mu = 8$) olup olmadığını sınayınız.',
              tasks: [
                {
                  prompt: '$SE = 0.16 / \\sqrt{25}$ ve $Z_H = (8.091 - 8) / SE$ hesaplayıp karar ver:',
                  fields: [
                    { label: 'SE', answer: 0.032, tol: 0.002, hl: 'sig', wrongHint: '0.16 / 5 = 0.032.' },
                    { label: 'Z_H', answer: 2.84, tol: 0.04, hl: 'xbar', wrongHint: '0.091 / 0.032 = 2.8438.' }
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
            tag: 'Çalışma Sorusu 8 · Sol Kuyruk',
            title: 'Çalışma Sorusu 8 — Araba Lastikleri (n = 100, Sol Kuyruk)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: '<strong>[Çalışma Sorusu 8]</strong> Denenen <mark data-hl="n">100 lastik</mark> ortalama <mark data-hl="xbar">21819 mil</mark> dayanmış, <mark data-hl="s">s = 1295 mil</mark> bulunmuştur. Ortalama dayanma süresinin <mark data-hl="mu0">22000 milden az</mark> olduğu iddiasını $\\alpha = 0.05$ düzeyinde araştırınız ($Z_{0.05} = -1.645$).',
              tasks: [
                {
                  prompt: '$n = 100 \\ge 30$ olduğu için $SE = 1295 / \\sqrt{100}$ ve $Z_H$ hesaplayıp sol kuyruk kararını ver:',
                  fields: [
                    { label: 'SE', answer: 129.5, tol: 0.2, hl: 's', wrongHint: '1295 / 10 = 129.5.' },
                    { label: 'Z_H', answer: -1.40, tol: 0.04, hl: 'xbar', traps: [{ val: 1.40, msg: 'İşarete dikkat! 21819 − 22000 = −181 → Z_H = −1.40 (eksi!).' }], wrongHint: '(21819 − 22000) / 129.5 = −181 / 129.5 = −1.398.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: 'Sol kuyrukta red için −1.645\'ten küçük olmalı; −1.40 > −1.645 olduğundan H₀ REDDEDİLEMEZ!' },
                  okMsg: 'Harika! (Not: Çalışma Sorusu 6 da aynı kalıp: n=30, (9.32−7.49)/(5.66/√30) = 1.77 < 2.756 → H₀ REDDEDİLEMEZ.)',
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
              options: ['1/8 · Standart Hata / Örnekleme Dağılımı', '2/8 · Tek Örneklem Z / t / Oran'],
              items: [
                { prompt: '[Q1 kalıbı] μ = 13, σ² = 2, n = 14 iken örneklem ortalamasının 15\'ten büyük olma olasılığı nedir?', answer: '1/8 · Standart Hata / Örnekleme Dağılımı', hint: 'Hipotez testi değil, doğrudan olasılık P(x̄ > 15) soruluyor → Formül 1/8.', sheetBox: BOX.f1, zoomImg: IMG.f1 },
                { prompt: '[Q9 kalıbı] n = 14, x̄ = 13.3, s² = 0.64 iken μ > 13 iddiasını α = 0.25 ile sınayınız.', answer: '2/8 · Tek Örneklem Z / t / Oran', hint: 'Tek örneklem hipotez testi (σ bilinmiyor) → Formül 2/8 (t_H).', sheetBox: BOX.f2, zoomImg: IMG.f2 }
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
            tag: 'Tanıtım',
            title: 'Formül 3/8 — İki Örneklem Testleri (Çalışma Sorusu 10–14)',
            visual: 'mat-intro',
            intro: {
              name: 'İki Örneklem Testleri',
              lead: 'Çalışma Sorusu 10 (iki bağımsız Z), 11 ve 12 (iki bağımsız $S_p^2$ ile t) ile derste çözülen <strong>★ 13. soru</strong> ve 14. soru (bağımlı $\\bar{D}$ t-testi) tamamen bu bloktan çözülür.',
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              points: [
                'Çalışma Sorusu 10: İki bağımsız makine, kitle σ = 4.5 biliniyor → Sol üst Z_H.',
                'Çalışma Sorusu 11 & 12: İki bağımsız küçük grup, σ bilinmiyor → Sp² + sağ üst t_H (sd = n₁ + n₂ − 2).',
                '★ Çalışma Sorusu 13 (Derste Çözüldü) & 14: Aynı kişilerin öncesi/sonrası → Sağdaki bağımlı D̄ testi (sd = n − 1).'
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 10 · Örnek',
            title: 'Çalışma Sorusu 10 — İki Makine (İki Bağımsız Z Testi)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<strong>[Çalışma Sorusu 10]</strong> <mark data-hl="g1">1. makineden 40 parça, x̄₁ = 82.4 mm</mark>; <mark data-hl="g2">2. makineden 50 parça, x̄₂ = 79.1 mm</mark>. Her iki makine için <mark data-hl="sig">kitle standart sapması σ = 4.5 mm</mark> biliniyor. <mark data-hl="ask">α = 0.05 düzeyinde ortalama uzunluklar arasında fark var mıdır?</mark>',
              steps: [
                {
                  highlights: ['g1', 'g2', 'sig', 'ask'],
                  text: 'İki bağımsız makine var, kitle $\\sigma = 4.5$ biliniyor ve "fark var mı" ($\\neq$, çift kuyruk) soruluyor → Formül 3/8 sol üst <strong>İki Bağımsız Z Testi</strong>.'
                },
                {
                  highlights: ['sig'],
                  showSheet: true,
                  text: 'Formülde $\\sigma_1^2 = \\sigma_2^2 = 4.5^2 = 20.25$ koyacağız:'
                },
                {
                  highlights: ['g1', 'g2', 'sig'],
                  text: 'Parselleyerek hesapla:',
                  calc: 'SE  = √(20.25/40 + 20.25/50) = √(0.50625 + 0.405) = √0.91125 = 0.9546\nZ_H = (82.4 - 79.1) / 0.9546 = 3.3 / 0.9546 = 3.46',
                  table: 'Z tablosu (α = 0.05 çift kuyruk) → ±1.96',
                  verdict: '|3.46| > 1.96 → H₀ RED! İki makinenin ortalama uzunlukları arasında anlamlı fark vardır.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 12 · Sen Çöz',
            title: 'Çalışma Sorusu 12 — İki Marka Pil (Sp² + t Testi, α = 0.01)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<strong>[Çalışma Sorusu 12]</strong> <mark data-hl="g1">A markası: n₁ = 12, x̄₁ = 46.5, s₁ = 3.8</mark>. <mark data-hl="g2">B markası: n₂ = 15, x̄₂ = 43.2, s₂ = 4.4</mark>. $\\alpha = 0.01$ düzeyinde ($t_{0.005,\\; 25} = 2.787$) ortalama ömürler arasında fark var mıdır?',
              tasks: [
                {
                  prompt: '1. Parsel: Formül 1/8\'den $S_p^2$ (önce bulmuştuk: 17.20) ve $SE = \\sqrt{S_p^2(1/12 + 1/15)}$ hesapla:',
                  fields: [
                    { label: 'Sp²', answer: 17.20, tol: 0.08, hl: 'g1', wrongHint: '(11×3.8² + 14×4.4²) / 25 = 17.195.' },
                    { label: 'SE', answer: 1.606, tol: 0.02, hl: 'g2', wrongHint: '√(17.195 × (1/12 + 1/15)) = √(17.195 × 0.15) = √2.579 = 1.606.' }
                  ],
                  okMsg: 'Doğru! SE = 1.606.'
                },
                {
                  prompt: '2. Parsel: $t_H = (46.5 - 43.2) / 1.606$ hesaplayıp $\\alpha = 0.01$ kararını ver:',
                  fields: [
                    { label: 't_H', answer: 2.05, tol: 0.04, wrongHint: '3.3 / 1.606 = 2.055.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: '|2.05| < 2.787 → α = 0.01 düzeyinde H₀ REDDEDİLEMEZ!' },
                  okMsg: 'Harika! α = 0.05 olsaydı kıl payı olacaktı ama α = 0.01\'de (2.787) reddedilemez!',
                  work: 'Sp² = 17.195  |  SE = 1.606  |  t_H = 3.3 / 1.606 = 2.055 < 2.787 → H₀ REDDEDİLEMEZ'
                }
              ],
              verdict: '|t_H| = 2.055 < 2.787 → H₀ REDDEDİLEMEZ. α = 0.01 düzeyinde iki marka pil arasında anlamlı fark yoktur.'
            }
          },
          {
            tag: 'Çalışma Sorusu 11 · Sen Çöz',
            title: 'Çalışma Sorusu 11 — Yöntem A vs B (Ham Veriden Sp² + t)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<strong>[Çalışma Sorusu 11]</strong> <mark data-hl="g1">Yöntem A (n₁ = 8): 72, 68, 75, 80, 66, 74, 71, 77</mark> ($\\bar{x}_1 = 72.875, s_1^2 = 21.268$). <mark data-hl="g2">Yöntem B (n₂ = 9): 65, 70, 63, 72, 60, 68, 66, 64, 69</mark> ($\\bar{x}_2 = 66.333, s_2^2 = 14.25$). $\\alpha = 0.05$ düzeyinde ($t_{0.05,\\; 15} = 1.753$) Yöntem A daha yüksek midir?',
              tasks: [
                {
                  prompt: '1. Parsel: $S_p^2$ ($sd = 8 + 9 - 2 = 15$) ve $SE = \\sqrt{S_p^2(1/8 + 1/9)}$ hesapla:',
                  fields: [
                    { label: 'Sp²', answer: 17.53, tol: 0.08, hl: 'g1', wrongHint: '(7×21.268 + 8×14.25) / 15 = (148.875 + 114) / 15 = 17.525.' },
                    { label: 'SE', answer: 2.034, tol: 0.03, hl: 'g2', wrongHint: '√(17.525 × (1/8 + 1/9)) = √(17.525 × 0.2361) = 2.034.' }
                  ],
                  okMsg: 'Doğru! Sp² = 17.525, SE = 2.034.'
                },
                {
                  prompt: '2. Parsel: $t_H = (72.875 - 66.333) / 2.034$ hesaplayıp sağ kuyruk kararını ver:',
                  fields: [
                    { label: 't_H', answer: 3.22, tol: 0.05, wrongHint: '6.542 / 2.034 = 3.216.' }
                  ],
                  choice: { options: ['H₀ RED (Yöntem A yüksek)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Yöntem A yüksek)', wrongHint: '3.22 > 1.753 → H₀ RED!' },
                  okMsg: 'Tam puan!',
                  work: 'Sp² = 17.525  |  SE = 2.034  |  t_H = 6.542 / 2.034 = 3.22 > 1.753 → H₀ RED'
                }
              ],
              verdict: 't_H = 3.22 > 1.753 → H₀ RED! Yöntem A\'nın ortalaması anlamlı düzeyde daha yüksektir.'
            }
          },
          {
            tag: '★ Çalışma Sorusu 13 · Derste Çözüldü',
            title: '★ Çalışma Sorusu 13 (Derste Çözüldü!) — Diyet Programı (Bağımlı D̄)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<strong>[★ Çalışma Sorusu 13 — Derste Çözüldü]</strong> Aynı <mark data-hl="dep">8 kişi</mark> diyetten önce ve sonra tartıldı (kg). Önce: <code>82, 90, 76, 88, 95, 79, 85, 91</code> · Sonra: <code>78, 86, 75, 83, 90, 80, 81, 85</code>. Farklar ($D = \\text{Önce} - \\text{Sonra}$): <mark data-hl="d">4, 4, 1, 5, 5, −1, 4, 6</mark>. $\\alpha = 0.05$ düzeyinde ($t_{0.05,\\; 7} = 1.895$) diyet ağırlığı azaltmış mıdır?',
              tasks: [
                {
                  prompt: '1. Parsel: Fark dizisi {4, 4, 1, 5, 5, −1, 4, 6} için $\\bar{D}$ ve $s_D$ (payda $n - 1 = 7$!) hesapla:',
                  fields: [
                    { label: 'D̄', answer: 3.5, tol: 0.02, hl: 'd', wrongHint: '(4+4+1+5+5−1+4+6) / 8 = 28 / 8 = 3.5.' },
                    { label: 's_D', answer: 2.33, tol: 0.04, hl: 'd', wrongHint: 's_D² = 38 / 7 = 5.4286 → s_D = √5.4286 = 2.330.' }
                  ],
                  okMsg: 'Doğru! D̄ = 3.5, s_D = 2.33.'
                },
                {
                  prompt: '2. Parsel: $t_H = \\bar{D} / (s_D / \\sqrt{8})$ hesaplayıp kararını ver:',
                  fields: [
                    { label: 't_H', answer: 4.25, tol: 0.06, wrongHint: 'SE = 2.33 / √8 = 0.8238 → t_H = 3.5 / 0.8238 = 4.249.' }
                  ],
                  choice: { options: ['H₀ RED (Diyet azalttı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Diyet azalttı)', wrongHint: '4.25 > 1.895 → H₀ RED! Diyet ağırlığı anlamlı biçimde azaltmıştır.' },
                  okMsg: 'Derste çözülen 13. soru cepte!',
                  work: 'D̄ = 28/8 = 3.5  |  s_D = √(38/7) = 2.33  |  t_H = 3.5 / (2.33/√8) = 4.25 > 1.895 → H₀ RED'
                }
              ],
              verdict: 't_H = 4.25 > 1.895 → H₀ RED! α = 0.05 düzeyinde diyet programı ağırlığı anlamlı biçimde azaltmıştır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 14 · Bağımlı',
            title: 'Çalışma Sorusu 14 — Kafein Tepki Süresi (Bağımlı D̄, α = 0.01)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<strong>[Çalışma Sorusu 14]</strong> Aynı <mark data-hl="dep">10 gönüllünün</mark> kafeinsiz − kafeinli tepki süresi farkları (ms): <mark data-hl="d">12, 5, 8, 4, 15, 5, 9, 7, 3, 15</mark>. $\\alpha = 0.01$ düzeyinde ($t_{0.005,\\; 9} = 3.250$) kafein ortalama tepki süresini değiştirmiş midir?',
              tasks: [
                {
                  prompt: 'Farklar için $\\bar{D}$, $s_D$ ve $t_H$ hesaplayıp çift kuyruk kararını ver:',
                  fields: [
                    { label: 'D̄', answer: 8.3, tol: 0.02, hl: 'd', wrongHint: '83 / 10 = 8.3.' },
                    { label: 's_D', answer: 4.40, tol: 0.05, hl: 'd', wrongHint: 's_D² = 174.1 / 9 = 19.344 → s_D = 4.398.' },
                    { label: 't_H', answer: 5.97, tol: 0.08, wrongHint: '8.3 / (4.398 / √10) = 8.3 / 1.3908 = 5.968.' }
                  ],
                  choice: { options: ['H₀ RED (Değiştirdi)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Değiştirdi)', wrongHint: '|5.97| > 3.250 → H₀ RED!' },
                  okMsg: 'Kusursuz! (a şıkkı sözel: Aynı 10 kişi iki kez ölçüldüğü için veriler eşleştirilmiştir → Bağımlı t-testi!)',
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
                { prompt: '[Q13 kalıbı] Aynı 8 kişinin diyet öncesi ve sonrası ağırlıkları ölçüldü. Diyet ağırlığı azalttı mı?', answer: '3/8 · İki Örneklem (Z / t / D̄)', hint: 'Aynı kişilerin öncesi/sonrası → Bağımlı D̄ testi (Formül 3/8).', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: '[Q7 kalıbı] Kitle σ = 0.16 iken 25 bisküvi paketinin ortalaması 8.091. Üretim denetim altında mı?', answer: '2/8 · Tek Örneklem', hint: 'Tek grup + kitle σ biliniyor → Tek Örneklem Z_H (Formül 2/8).', sheetBox: BOX.f2, zoomImg: IMG.f2 },
                { prompt: '[Q10 kalıbı] İki makineden n₁=40 ve n₂=50 parça seçildi, σ=4.5 biliniyor. Ortalamalar farklı mı?', answer: '3/8 · İki Örneklem (Z / t / D̄)', hint: 'İki bağımsız grup ortalaması → Formül 3/8 (Z_H).', sheetBox: BOX.f3, zoomImg: IMG.f3 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 7 — FORMÜL 4/8: İKİ ORAN TESTİ (★ ÇALIŞMA SORUSU 15 + 3 PRATİK)
       * ===================================================================== */
      {
        lessonId: 'mat105-3-2',
        shortTitle: 'Formül 4/8',
        moduleLabel: 'İki Oran Testi',
        scenes: [
          {
            tag: 'Tanıtım',
            title: 'Formül 4/8 — İki Kitle Oranı Karşılaştırma (★ Çalışma Sorusu 15)',
            visual: 'mat-intro',
            intro: {
              name: 'İki Oran Testi',
              lead: 'Hocanın özellikle <strong>"15. soruyu $p_1 = p_2$ iki oran karşılaştırması ile çözebilirsiniz"</strong> diye not düştüğü formüldür. Paydadaki birleştirilmiş oran $\\bar{p} = (X_1 + X_2)/(n_1 + n_2)$ şeklinde hesaplanır ve daima Z tablosu kullanılır.',
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              points: [
                '★ Çalışma Sorusu 15: Uyku hapı (44 iyi, 10 değil → n₁ = 54) vs Şekerli hap (81 iyi, 35 değil → n₂ = 116).',
                'Dikkat tuzağı: Tabloda toplam n₁, n₂ hazır verilmez — satırları toplayıp n₁ = 54 ve n₂ = 116 bulmalısın!'
              ]
            }
          },
          {
            tag: '★ Çalışma Sorusu 15 · Örnek',
            title: '★ Çalışma Sorusu 15 (Hoca Notlu!) — Uyku Hapı vs Şekerli Hap',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<strong>[★ Çalışma Sorusu 15 — Hoca Notlu]</strong> <mark data-hl="g1">Uyku hapı alanlar: 44 iyi geldi, 10 iyi gelmedi</mark>. <mark data-hl="g2">Şekerli hap alanlar: 81 iyi geldi, 35 iyi gelmedi</mark>. <mark data-hl="ask">Uyku hapları ile şekerli haplar arasında fark olmadığı hipotezini ($p_1 = p_2$)</mark> $\\alpha = 0.05$ için inceleyiniz.',
              steps: [
                {
                  highlights: ['g1', 'g2'],
                  text: 'Önce her iki grubun toplam sayısını ($n_1, n_2$) ve iyileşme oranlarını ($p_1, p_2$) çıkar:',
                  calc: 'Uyku hapı:    X₁ = 44, n₁ = 44 + 10 = 54   → p₁ = 44 / 54  = 0.8148\nŞekerli hap:  X₂ = 81, n₂ = 81 + 35 = 116  → p₂ = 81 / 116 = 0.6983'
                },
                {
                  highlights: ['ask'],
                  showSheet: true,
                  text: 'Formül 4/8: Önce birleştirilmiş oran $\\bar{p} = (X_1 + X_2) / (n_1 + n_2)$, sonra $Z_H$ hesaplanır:'
                },
                {
                  highlights: ['g1', 'g2'],
                  text: 'Parselleyerek hesapla:',
                  calc: 'p̄  = (44 + 81) / (54 + 116) = 125 / 170 = 0.7353\nSE = √(0.7353 × 0.2647 × (1/54 + 1/116)) = √(0.1946 × 0.02714) = 0.0727\nZ_H = (0.8148 - 0.6983) / 0.0727 = 0.1165 / 0.0727 = 1.60'
                },
                {
                  highlights: ['ask'],
                  text: 'Çift kuyruk Z kritik değeriyle karşılaştır:',
                  table: 'Z tablosu (α = 0.05 çift kuyruk) → ±1.96',
                  verdict: '|1.60| < 1.96 → H₀ REDDEDİLEMEZ! Uyku hapı ile şekerli hap arasında α = 0.05 düzeyinde anlamlı fark yoktur.'
                }
              ]
            }
          },
          {
            tag: 'Q15 Pratik 1 · Sen Çöz',
            title: 'Sen Çöz: Eşit Olmayan Örneklem (n₁ ≠ n₂) İki Oran',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">1. şubede n₁ = 60 müşteriden 42\'si</mark>, <mark data-hl="g2">2. şubede n₂ = 40 müşteriden 18\'i</mark> memnun kalmıştır. Memnuniyet oranları farklı mı? ($Z_{0.025} = 1.96$)',
              tasks: [
                {
                  prompt: 'Ağırlıklı $\\bar{p} = (X_1 + X_2) / (n_1 + n_2)$ ve $Z_H$ hesaplayıp karar ver:',
                  fields: [
                    { label: 'p̄', answer: 0.6, tol: 0.01, hl: 'g1', traps: [{ val: 0.575, msg: 'Basit ortalama alma! (42+18)/(60+40) = 0.60.' }], wrongHint: '(42 + 18) / (60 + 40) = 0.60.' },
                    { label: 'Z_H', answer: 2.5, tol: 0.04, hl: 'g2', wrongHint: 'SE = √(0.6×0.4×(1/60+1/40)) = 0.10 → (0.70−0.45)/0.10 = 2.50.' }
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
            tag: 'Q15 Pratik 2 · Sen Çöz',
            title: 'Sen Çöz: Yüzde (%) Verilen İki Oran Testi',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">Gündüz n₁ = 200 üründen %50\'si</mark>, <mark data-hl="g2">gece n₂ = 200 üründen %40\'ı</mark> A sınıfıdır. Gündüz oranı daha yüksek mi ($p_1 > p_2$)? ($Z_{0.05} = 1.645$)',
              tasks: [
                {
                  prompt: 'Adetlerden $\\bar{p}$ ve $Z_H$ hesaplayıp sağ kuyruk kararını ver:',
                  fields: [
                    { label: 'p̄', answer: 0.45, tol: 0.01, hl: 'g1', wrongHint: 'X₁=100, X₂=80 → 180/400 = 0.45.' },
                    { label: 'Z_H', answer: 2.01, tol: 0.05, hl: 'g2', wrongHint: 'SE = √(0.45×0.55×0.01) = 0.0497 → 0.10 / 0.0497 = 2.01.' }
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
                { prompt: '[Q15] Uyku hapı (44/54) ile şekerli hap (81/116) iyileşme oranları arasında fark var mı?', answer: '4/8 · İki Oran (p̄)', hint: 'İki grupta başarı oranı karşılaştırması → Formül 4/8.', sheetBox: BOX.f4, zoomImg: IMG.f4 },
                { prompt: '[Q12] A pil (n₁=12, x̄₁=46.5, s₁=3.8) ile B pil (n₂=15, x̄₂=43.2, s₂=4.4) ömürleri farklı mı?', answer: '3/8 · İki Örneklem Ort.', hint: 'İki bağımsız küçük grup ortalaması → Formül 1/8 Sp² + Formül 3/8 t_H.', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: '[Q4] 5 sigaradaki katran ölçümlerinin ortalaması 14.0\'ten farklı mı?', answer: '2/8 · Tek Örneklem', hint: 'Tek örneklem ham veri → Formül 2/8 (t_H).', sheetBox: BOX.f2, zoomImg: IMG.f2 }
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
            tag: 'Tanıtım',
            title: 'Formül 5/8 — Sxx, Syy, Sxy & Korelasyon (★ Çalışma Sorusu 16, 19, 22, 24)',
            visual: 'mat-intro',
            intro: {
              name: 'Kareler Toplamı & Korelasyon',
              lead: 'Derste çözülen <strong>★ 16. soru</strong> ile 19, 22 ve 24. soruların hepsi bu blokla başlar. Burada çıkardığın $S_{xx}, S_{yy}, S_{xy}$ değerleri 17. sorudaki Regresyon, ANOVA ve Güven Aralığı adımlarının tamamını besler.',
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              points: [
                '★ Çalışma Sorusu 16 (Derste Çözüldü): Sertlik (X) ve Dayanıklılık (Y) (n = 10) → r = 0.9449, t_r = 8.165.',
                'Çalışma Sorusu 24: Hazır 5 toplam (negatif ∑x = −50, ∑xy = −1743!) → negatif r = −0.8419.',
                'Çalışma Sorusu 22 & 19: Matematik–İstatistik (n = 8) ve Kayın Tomruk (n = 10) tam korelasyon testleri.'
              ]
            }
          },
          {
            tag: '★ Çalışma Sorusu 16 · Örnek',
            title: '★ Çalışma Sorusu 16 (Derste Çözüldü!) — Sertlik & Dayanıklılık',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<strong>[★ Çalışma Sorusu 16 — Derste Çözüldü]</strong> <mark data-hl="n">n = 10</mark> ölçüm: X = <code>7,9,5,8,6,9,7,4,8,7</code>, Y = <code>10,12,6,9,8,11,10,5,10,9</code>. Toplamlar: <mark data-hl="sums">∑X = 70, ∑Y = 90, ∑X² = 514, ∑Y² = 852, ∑XY = 660</mark>. <mark data-hl="ask">a) Korelasyon r\'yi bulunuz. b) %95 güvenle anlamlı mıdır?</mark> ($t_{0.025,\\; 8} = 2.306$)',
              steps: [
                {
                  highlights: ['n', 'sums'],
                  showSheet: true,
                  text: '1. Parsel — Formül 5/8\'den $S_{xx}, S_{yy}, S_{xy}$ hesapla (sayılar tam sayı çıkıyor!):',
                  calc: 'Sxx = 514 - 70²/10     = 514 - 490 = 24\nSyy = 852 - 90²/10     = 852 - 810 = 42\nSxy = 660 - (70×90)/10 = 660 - 630 = 30'
                },
                {
                  highlights: ['ask'],
                  text: '2. Parsel — Korelasyon $r$ ve $R^2$ (çalışma kağıdındaki <code>0,944911183</code> cevabıyla birebir tutar!):',
                  calc: 'r  = 30 / √(24 × 42) = 30 / √1008 = 30 / 31.749 = 0.9449\nR² = 0.9449² = 0.8929 (%89.3)'
                },
                {
                  highlights: ['n', 'ask'],
                  text: '3. Parsel — Anlamlılık testi $t_r$ ($sd = n - 2 = 8$):',
                  calc: 't_r = 0.9449 × √(8 / (1 - 0.8929)) = 0.9449 × √74.667 = 8.165',
                  table: 't tablosu (α/2 = 0.025, sd = 8) → 2.306',
                  verdict: 't_r = 8.165 > 2.306 → H₀ RED! Sertlik ile dayanıklılık arasında %95 güvenle çok güçlü pozitif anlamlı ilişki vardır.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 24-a/c · Sen Çöz',
            title: 'Çalışma Sorusu 24 — Akaryakıt (Negatif ∑X ve ∑XY Tuzağı!)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<strong>[Çalışma Sorusu 24 — a & c]</strong> Günlük sıcaklık (X) ve gaz satışı (Y) için <mark data-hl="n">n = 10</mark>, <mark data-hl="sums">∑x = −50, ∑x² = 626, ∑y = 222, ∑y² = 6432, ∑xy = −1743</mark>. $S_{xx}, S_{yy}, S_{xy}$, korelasyon $r$ ve $R^2$ değerlerini bulunuz.',
              tasks: [
                {
                  prompt: '1. Parsel: $S_{xx}, S_{yy}, S_{xy}$ hesapla (işaretlere dikkat: $(−50)^2 = +2500$ ve $−(−50 \\times 222)/10 = +1110$!):',
                  fields: [
                    { label: 'Sxx', answer: 376, tol: 0.2, hl: 'sums', wrongHint: '626 − (−50)²/10 = 626 − 250 = 376.' },
                    { label: 'Syy', answer: 1503.6, tol: 0.5, hl: 'sums', wrongHint: '6432 − 222²/10 = 6432 − 4928.4 = 1503.6.' },
                    { label: 'Sxy', answer: -633, tol: 0.5, hl: 'sums', traps: [{ val: -2853, msg: 'İşaret tuzağı! −1743 − (−50×222)/10 = −1743 + 1110 = −633!' }], wrongHint: '−1743 − (−1110) = −633.' }
                  ],
                  okMsg: 'Eksi-eksi tuzağını geçtin! Sxx=376, Syy=1503.6, Sxy=−633.'
                },
                {
                  prompt: '2. Parsel: $r$ ve $R^2$ değerlerini hesapla:',
                  fields: [
                    { label: 'r', answer: -0.8419, tol: 0.015, wrongHint: '−633 / √(376 × 1503.6) = −633 / 751.90 = −0.8419.' },
                    { label: 'R²', answer: 0.7087, tol: 0.015, wrongHint: '(−0.8419)² = 0.7087 (%70.9).' }
                  ],
                  okMsg: 'Süper! Sıcaklık düştükçe gaz satışı artar (güçlü negatif ilişki).',
                  work: 'Sxx=376, Syy=1503.6, Sxy=-633  |  r = -0.8419  |  R² = 0.7087 (%70.9)'
                }
              ],
              verdict: 'r = −0.842 (güçlü negatif ilişki), R² = 0.709 (gaz satışındaki değişimin %70.9\'u sıcaklıkla açıklanır).'
            }
          },
          {
            tag: 'Çalışma Sorusu 22-b/f · Sen Çöz',
            title: 'Çalışma Sorusu 22 — Matematik & İstatistik Notları (r ve t_r)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<strong>[Çalışma Sorusu 22 — b & f]</strong> <mark data-hl="n">n = 8</mark> öğrencinin Matematik (X) ve İstatistik (Y) notlarından: <mark data-hl="sums">∑X = 48, ∑Y = 40, ∑X² = 336, ∑Y² = 252, ∑XY = 285</mark>. $S_{xx}, S_{yy}, S_{xy}$, $r$, $R^2$ ve $t_r$ ($t_{0.025,\\; 6} = 2.447$) değerlerini bulunuz.',
              tasks: [
                {
                  prompt: '1. Parsel: $S_{xx}, S_{yy}, S_{xy}$ hesapla:',
                  fields: [
                    { label: 'Sxx', answer: 48, tol: 0.1, hl: 'sums', wrongHint: '336 − 48²/8 = 336 − 288 = 48.' },
                    { label: 'Syy', answer: 52, tol: 0.1, hl: 'sums', wrongHint: '252 − 40²/8 = 252 − 200 = 52.' },
                    { label: 'Sxy', answer: 45, tol: 0.1, hl: 'sums', wrongHint: '285 − (48×40)/8 = 285 − 240 = 45.' }
                  ],
                  okMsg: 'Üçü de tam sayı: 48, 52, 45!'
                },
                {
                  prompt: '2. Parsel: $r$, $R^2$ ve $t_r$ ($sd = 6$) hesaplayıp kararını ver:',
                  fields: [
                    { label: 'r', answer: 0.9007, tol: 0.015, wrongHint: '45 / √(48×52) = 45 / 49.96 = 0.9007.' },
                    { label: 't_r', answer: 5.08, tol: 0.08, wrongHint: '0.9007 × √(6 / (1 − 0.8113)) = 5.079.' }
                  ],
                  choice: { options: ['H₀ RED (Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Anlamlı)', wrongHint: '5.08 > 2.447 → H₀ RED!' },
                  okMsg: 'Tam puan! R² = 0.811 (%81.1).',
                  work: 'Sxx=48, Syy=52, Sxy=45  |  r = 0.9007, R² = 0.811  |  t_r = 5.08 > 2.447 → H₀ RED'
                }
              ],
              verdict: 'r = 0.901, R² = %81.1, t_r = 5.08 > 2.447 → H₀ RED! İlişki anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 19-a · Sen Çöz',
            title: 'Çalışma Sorusu 19 — Kayın Tomruk Kalınlık & Buharlanma (r & t_r)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<strong>[Çalışma Sorusu 19 — a]</strong> <mark data-hl="n">n = 10</mark> tomruk için <mark data-hl="ss">Sxx = 5690, Syy = 22406.1, Sxy = 10923</mark> bulunmuştur. Korelasyon $r$ ve anlamlılık testi $t_r$ değerlerini hesaplayınız ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: '$r$ ve $t_r$ ($sd = 8$) hesaplayıp kararını ver:',
                  fields: [
                    { label: 'r', answer: 0.9674, tol: 0.015, hl: 'ss', wrongHint: '10923 / √(5690 × 22406.1) = 10923 / 11291.18 = 0.9674.' },
                    { label: 't_r', answer: 10.80, tol: 0.15, wrongHint: '0.9674 × √(8 / (1 − 0.9358)) = 10.803.' }
                  ],
                  choice: { options: ['H₀ RED (Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Anlamlı)', wrongHint: '10.80 > 2.306 → H₀ RED!' },
                  okMsg: 'Kusursuz! Formül 5/8 tamamen bitti.',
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
            tag: 'Tanıtım',
            title: 'Formül 6/8 — Basit Doğrusal Regresyon (★ Çalışma Sorusu 17-a, 18, 22, 23)',
            visual: 'mat-intro',
            intro: {
              name: 'Regresyon Katsayıları (B ve A)',
              lead: 'Kâğıtta eğim $B = \\hat{\\beta}_1 = S_{xy}/S_{xx}$ ve kesişim $A = \\hat{\\beta}_0 = \\bar{Y} - B\\bar{X}$ olarak verilir. Derste çözülen <strong>★ 17-a</strong> ve çalışma soruları <strong>18/24, 22, 23</strong>\'ü doğrudan buradan çözeceğiz.',
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              points: [
                '★ Çalışma Sorusu 17-a (Derste Çözüldü): Q16 verisinden Ŷ = 0.25 + 1.25X ve X = 10, X = 5 tahminleri.',
                'Çalışma Sorusu 18 & 24: Negatif eğimli akaryakıt denklemi (X = −5 ve X = 10 tahminleri).',
                'Çalışma Sorusu 22 & 23: Matematik → İstatistik ve Yağmur → Hava Kirliliği denklemleri.'
              ]
            }
          },
          {
            tag: '★ Çalışma Sorusu 17-a · Örnek',
            title: '★ Çalışma Sorusu 17-a (Derste Çözüldü!) — Denklem & Tahmin',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '<strong>[★ Çalışma Sorusu 17-a — Derste Çözüldü]</strong> 16. sorudan <mark data-hl="ss">Sxx = 24, Sxy = 30</mark> ve <mark data-hl="means">x̄ = 70/10 = 7, ȳ = 90/10 = 9</mark> bulmuştuk. <mark data-hl="ask">Regresyon denklemini bulup x = 10 ve x = 5 için y değerlerini tahmin ediniz.</mark>',
              steps: [
                {
                  highlights: ['ss', 'means'],
                  showSheet: true,
                  text: 'Formül 6/8: Önce eğim $B = S_{xy}/S_{xx}$, sonra kesişim $A = \\bar{Y} - B\\bar{X}$:'
                },
                {
                  highlights: ['ss', 'means'],
                  text: 'Katsayıları hesapla:',
                  calc: 'B = 30 / 24 = 1.25\nA = 9 - 1.25 × 7 = 9 - 8.75 = 0.25\nDenklem: Ŷ = 0.25 + 1.25X'
                },
                {
                  highlights: ['ask'],
                  text: 'İstenen $x = 10$ ve $x = 5$ tahminlerini yaz:',
                  calc: 'Ŷ(10) = 0.25 + 1.25 × 10 = 12.75\nŶ(5)  = 0.25 + 1.25 × 5  = 6.50',
                  verdict: 'Ŷ = 0.25 + 1.25X · Ŷ(10) = 12.75 · Ŷ(5) = 6.50 · Yorum: Sertlik 1 birim arttığında dayanıklılık ortalama 1.25 birim artar.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 18 & 24 · Sen Çöz',
            title: 'Çalışma Sorusu 18 & 24-b/d — Akaryakıt (Negatif Eğim!)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '<strong>[Çalışma Sorusu 18 & 24]</strong> Akaryakıt verisinden <mark data-hl="ss">Sxx = 376, Sxy = −633</mark> ve <mark data-hl="means">x̄ = −5, ȳ = 22.2</mark>. Regresyon katsayıları $B, A$ ile <mark data-hl="pred">X = −5</mark> (Q18) tahminini bulunuz.',
              tasks: [
                {
                  prompt: '$B = S_{xy}/S_{xx}$ ve $A = \\bar{Y} - B\\bar{X}$ hesapla (işarete dikkat: $(-1.6835) \\times (-5) = +8.4175$!):',
                  fields: [
                    { label: 'B', answer: -1.6835, tol: 0.02, hl: 'ss', wrongHint: '−633 / 376 = −1.6835.' },
                    { label: 'A', answer: 13.78, tol: 0.06, hl: 'means', wrongHint: '22.2 − (−1.6835)(−5) = 22.2 − 8.4175 = 13.782.' }
                  ],
                  okMsg: 'Doğru! Ŷ = 13.78 − 1.6835X.'
                },
                {
                  prompt: 'Q18 tahmini $\\hat{Y}(-5)$ kaçtır? (İpucu: $-5 = \\bar{x}$ olduğuna göre doğrudan $\\bar{y}$ çıkar!)',
                  fields: [
                    { label: 'Ŷ(−5)', answer: 22.2, tol: 0.08, hl: 'pred', wrongHint: '13.7824 − 1.6835×(−5) = 22.20 (= ȳ!).' }
                  ],
                  okMsg: 'Süper! (Q24-d için X = 10 koyunca 13.78 − 16.84 = −3.05 çıkar; veri aralığı dışına çıktığı için pratikte 0 olarak yorumlanır.)',
                  work: 'B = -1.6835, A = 13.782  |  Ŷ(-5) = 22.20  |  Ŷ(10) = -3.05'
                }
              ],
              verdict: 'Ŷ = 13.78 − 1.6835X · Ŷ(−5) = 22.20 bin litre.'
            }
          },
          {
            tag: 'Çalışma Sorusu 22-c/e · Sen Çöz',
            title: 'Çalışma Sorusu 22-c/e — Matematik → İstatistik Tahmini',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '<strong>[Çalışma Sorusu 22 — c & e]</strong> Q22\'den <mark data-hl="ss">Sxx = 48, Sxy = 45</mark> ve <mark data-hl="means">x̄ = 6, ȳ = 5</mark>. Denklem katsayılarını ($B, A$) ve Matematik notu <mark data-hl="pred">X = 9</mark> olan öğrencinin İstatistik notunu bulunuz.',
              tasks: [
                {
                  prompt: '$B, A$ ve $\\hat{Y}(9)$ değerlerini hesapla:',
                  fields: [
                    { label: 'B', answer: 0.9375, tol: 0.015, hl: 'ss', wrongHint: '45 / 48 = 0.9375.' },
                    { label: 'A', answer: -0.625, tol: 0.02, hl: 'means', wrongHint: '5 − 0.9375 × 6 = 5 − 5.625 = −0.625.' },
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
            tag: 'Çalışma Sorusu 23-c/e · Sen Çöz',
            title: 'Çalışma Sorusu 23-c/e — Yağmur → Hava Kirliliği Tahmini',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '<strong>[Çalışma Sorusu 23 — c & e]</strong> $n = 9$ gün için <mark data-hl="ss">Sxx = 19.26, Sxy = −121.8</mark> ve <mark data-hl="means">x̄ = 5.0, ȳ = 121.556</mark>. $B, A$ ve yağmur <mark data-hl="pred">X = 8.2</mark> için parçacık miktarını tahmin ediniz.',
              tasks: [
                {
                  prompt: '$B, A$ ve $\\hat{Y}(8.2)$ hesapla:',
                  fields: [
                    { label: 'B', answer: -6.324, tol: 0.03, hl: 'ss', wrongHint: '−121.8 / 19.26 = −6.324.' },
                    { label: 'A', answer: 153.18, tol: 0.15, hl: 'means', wrongHint: '121.556 − (−6.324)×5 = 121.556 + 31.62 = 153.18.' },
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
            tag: 'Tanıtım',
            title: 'Formül 7/8 — ANOVA Tablosu ve F Testi (★ Çalışma Sorusu 17-b/c & ★ 25)',
            visual: 'mat-intro',
            intro: {
              name: 'Regresyon ANOVA & F Testi',
              lead: 'Derste çözülen <strong>★ 17-b/c</strong> ile eksik tablolu <strong>★ 25. soru</strong> birebir aynı ANOVA sayılarıyla gelir ($SST = 42, SSR = 37.5, n = 10$). Ek olarak 20 ve 21. soruları da burada parselleyeceğiz.',
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              points: [
                '★ Çalışma Sorusu 17-b/c (Derste Çözüldü): SST=42, SSR=37.5, SSE=4.5, MSE=0.5625, F=66.67.',
                '★ Çalışma Sorusu 25: 3 modelden en yüksek R² (Model 1: 0.89) seçimi + eksik ANOVA tablosu doldurma.',
                'Çalışma Sorusu 20 & 21: Sıcaklık–Verim (n = 12) ve Banka Çağrı Merkezi (n = 14) ANOVA testleri.'
              ]
            }
          },
          {
            tag: '★ Çalışma Sorusu 17-b/c · Örnek',
            title: '★ Çalışma Sorusu 17-b/c (Derste Çözüldü!) — Tam ANOVA Tablosu',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<strong>[★ Çalışma Sorusu 17-b/c — Derste Çözüldü]</strong> Q16–17 verisinden <mark data-hl="n">n = 10</mark>, <mark data-hl="ss">Sxx = 24, Syy = 42, Sxy = 30 (B = 1.25)</mark>. <mark data-hl="ask">ANOVA tablosunu kurup modelin anlamlılığını test ediniz ve R²\'yi yorumlayınız.</mark>',
              steps: [
                {
                  highlights: ['n', 'ss'],
                  showSheet: true,
                  text: '1. Parsel — Formül 7/8 ile Kareler Toplamlarını ($SST, SSR, SSE$) çıkar ($sd_{\\text{hata}} = n - 2 = 8$):',
                  calc: 'SST = GKT = Syy = 42.0\nSSR = RKT = B × Sxy = 1.25 × 30 = 37.5\nSSE = HKT = SST - SSR = 42.0 - 37.5 = 4.5'
                },
                {
                  highlights: ['n', 'ss'],
                  text: '2. Parsel — Kareler Ortalamaları ($MSR, MSE$) ve $F$:',
                  calc: 'MSR = 37.5 / 1 = 37.5\nMSE = 4.5 / 8  = 0.5625\nF   = 37.5 / 0.5625 = 66.67'
                },
                {
                  highlights: ['ask'],
                  text: '3. Parsel — F tablosundan $(1, 8)$ hücresini oku ve $R^2 = SSR/SST$ yorumla:',
                  calc: 'R² = SSR / SST = 37.5 / 42.0 = 0.8929 (%89.3)',
                  table: 'F tablosu (α = 0.05; sd₁ = 1, sd₂ = 8) → F_tablo = 5.32',
                  verdict: 'F = 66.67 > 5.32 → H₀ RED! Model anlamlıdır; dayanıklılıktaki değişimin %89.3\'ü sertlik ile açıklanır.'
                }
              ]
            }
          },
          {
            tag: '★ Çalışma Sorusu 25 · Sen Çöz',
            title: '★ Çalışma Sorusu 25 — Model R² Seçimi & Eksik ANOVA Tablosu',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<strong>[★ Çalışma Sorusu 25]</strong> 3 modelin $R^2$ değerleri: <mark data-hl="m">Model 1 = 0.89, Model 2 = 0.82, Model 3 = 0.85</mark> (her biri <mark data-hl="n">n = 10</mark>). Eksik ANOVA tablosunda <mark data-hl="ss">Regresyon SS = 37.5, Genel Toplam SS = 42</mark>. a) Hangi model seçilir? b–c) Tabloyu tamamlayıp modeli test ediniz ($F_{0.05;\\; 1,\\; 8} = 5.32$).',
              tasks: [
                {
                  prompt: 'a) En uygun model hangisidir? (En yüksek $R^2$ en fazla varyansı açıklar!)',
                  choice: { options: ['Model 1 (R² = 0.89)', 'Model 2 (R² = 0.82)', 'Model 3 (R² = 0.85)'], answer: 'Model 1 (R² = 0.89)', wrongHint: 'R² en yüksek olan Model 1 (%89 açıklama gücü) seçilir!' },
                  okMsg: 'Doğru! Model 1 en yüksek belirlilik katsayısına (0.89) sahiptir.'
                },
                {
                  prompt: 'b–c) Eksik hücreleri ($df_{\\text{hata}}$, $SSE$, $MSE$, $F$) doldurup karar ver:',
                  fields: [
                    { label: 'df_hata', answer: 8, tol: 0.01, hl: 'n', wrongHint: 'n − 2 = 10 − 2 = 8.' },
                    { label: 'SSE', answer: 4.5, tol: 0.05, hl: 'ss', wrongHint: '42 − 37.5 = 4.5.' },
                    { label: 'MSE', answer: 0.5625, tol: 0.01, wrongHint: '4.5 / 8 = 0.5625.' },
                    { label: 'F', answer: 66.67, tol: 0.15, wrongHint: '37.5 / 0.5625 = 66.67.' }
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
            tag: 'Çalışma Sorusu 20-b · Sen Çöz',
            title: 'Çalışma Sorusu 20 — Sıcaklık & Verim ANOVA Testi (n = 12)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<strong>[Çalışma Sorusu 20 — b]</strong> <mark data-hl="n">n = 12</mark> ölçüm için <mark data-hl="ss">Sxx = 37500, Syy = 513.12, Sxy = 4370</mark> ($B = 0.1165$). $SSR, SSE, MSE$ ve $F$ hesaplayıp modeli test ediniz ($F_{0.05;\\; 1,\\; 10} = 4.96$).',
              tasks: [
                {
                  prompt: '$SSR = S_{xy}^2/S_{xx}$, $SSE$, $MSE$ ($sd = 10$) ve $F$ değerlerini hesapla:',
                  fields: [
                    { label: 'SSR', answer: 509.25, tol: 0.4, hl: 'ss', wrongHint: '4370² / 37500 = 509.25.' },
                    { label: 'SSE', answer: 3.87, tol: 0.1, hl: 'ss', wrongHint: '513.12 − 509.25 = 3.87.' },
                    { label: 'MSE', answer: 0.387, tol: 0.015, hl: 'n', wrongHint: '3.87 / 10 = 0.3866.' },
                    { label: 'F', answer: 1317.25, tol: 8, wrongHint: '509.25 / 0.3866 = 1317.25.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Model Anlamlı)', wrongHint: '1317.25 > 4.96 → H₀ RED!' },
                  okMsg: 'Mükemmel!',
                  work: 'SSR = 509.25, SSE = 3.87, MSE = 0.3866  |  F = 1317.25 > 4.96 → H₀ RED'
                }
              ],
              verdict: 'F = 1317.25 > 4.96 → H₀ RED! Sıcaklık–Verim regresyon modeli güçlü biçimde anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 21 · Sen Çöz',
            title: 'Çalışma Sorusu 21 — Banka Çağrı Merkezi ANOVA (n = 14)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<strong>[Çalışma Sorusu 21]</strong> <mark data-hl="n">n = 14</mark> temsilci için <mark data-hl="ss">Sxx = 114, Syy = 27459.43, Sxy = 1758</mark> ($B = 15.421$). $SSR, SSE, MSE$ ($sd = 12$) ve $F$ hesaplayınız ($F_{0.05;\\; 1,\\; 12} = 4.75$).',
              tasks: [
                {
                  prompt: '$SSR, SSE, MSE$ ve $F$ değerlerini bul:',
                  fields: [
                    { label: 'SSR', answer: 27110.2, tol: 3, hl: 'ss', wrongHint: '1758² / 114 = 27110.21.' },
                    { label: 'SSE', answer: 349.22, tol: 1.5, hl: 'ss', wrongHint: '27459.43 − 27110.21 = 349.22.' },
                    { label: 'MSE', answer: 29.10, tol: 0.2, hl: 'n', wrongHint: '349.22 / 12 = 29.10.' },
                    { label: 'F', answer: 931.6, tol: 4, wrongHint: '27110.21 / 29.10 = 931.57.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Model Anlamlı)', wrongHint: '931.6 > 4.75 → H₀ RED!' },
                  okMsg: 'Tam puan! Formül 7/8 bitti.',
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
            tag: 'Tanıtım',
            title: 'Formül 8/8 — Katsayı t-Testi & %95 GA (★ Çalışma Sorusu 17-d/e, 18, 19-b, 22)',
            visual: 'mat-intro',
            intro: {
              name: 'Regresyon Katsayı Testi & Güven Aralığı',
              lead: 'Kâğıdın en alt bloğudur. Derste çözülen <strong>★ 17-d ve 17-e</strong> şıklarının birebir formülüdür: önce $s = \\sqrt{MSE}$, sonra $s_{\\hat{\\beta}_1} = s/\\sqrt{S_{xx}}$, sonra $t_{\\hat{\\beta}_1} = B/s_{\\hat{\\beta}_1}$ ($t^2 = F$!) ve %95 Güven Aralığı ($B \\pm t \\cdot s_{\\hat{\\beta}_1}$) hesaplanır.',
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              points: [
                '★ Çalışma Sorusu 17-d/e (Derste Çözüldü): β̂₁ için t = 8.165 (8.165² = 66.67 = F!) ve %95 GA [0.90, 1.60].',
                'Çalışma Sorusu 18, 19-b ve 22: Negatif ve pozitif eğimlerin katsayı testleri ile güven aralıkları.'
              ]
            }
          },
          {
            tag: '★ Çalışma Sorusu 17-d/e · Örnek',
            title: '★ Çalışma Sorusu 17-d/e (Derste Çözüldü!) — Katsayı Testi & %95 GA',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<strong>[★ Çalışma Sorusu 17-d/e — Derste Çözüldü]</strong> Q17\'den <mark data-hl="all">n = 10 (sd = 8), B = 1.25, A = 0.25, Sxx = 24, ∑X² = 514, MSE = 0.5625 (F = 66.67)</mark>. <mark data-hl="ask">d) Katsayıların anlamlılığını test ediniz. e) %95 güven aralığını bulunuz</mark> ($t_{0.025,\\; 8} = 2.306$).',
              steps: [
                {
                  highlights: ['all'],
                  showSheet: true,
                  text: '1. Parsel — Formül 8/8 ile $s$, $s_{\\hat{\\beta}_1}$ ve $t_{\\hat{\\beta}_1}$ hesapla ($8.165^2 = 66.67 = F$ sağlamasını gör!):',
                  calc: 's    = √MSE = √0.5625 = 0.75\ns_β1 = 0.75 / √24 = 0.75 / 4.899 = 0.1531\nt_β1 = 1.25 / 0.1531 = 8.165   (Sağlama: 8.165² = 66.67 = F ✓)'
                },
                {
                  highlights: ['ask'],
                  text: '2. Parsel — Eğim $\\hat{\\beta}_1$ için %95 Güven Aralığı:',
                  calc: 'GA(β₁) = 1.25 ± 2.306 × 0.1531 = 1.25 ± 0.353 = [0.90, 1.60]',
                  table: 't tablosu (α/2 = 0.025, sd = 8) → 2.306'
                },
                {
                  highlights: ['all', 'ask'],
                  text: '3. Parsel — Kesişim $\\hat{\\beta}_0$ ($A = 0.25$) için kontrol:',
                  calc: 's_β0   = 0.75 × √(514 / (10×24)) = 0.75 × 1.4634 = 1.0976\nt_β0   = 0.25 / 1.0976 = 0.228 (< 2.306 → β₀ anlamsız!)\nGA(β₀) = 0.25 ± 2.306 × 1.0976 = [-2.28, 2.78] (0 içeride!)',
                  verdict: 'β₁ anlamlıdır (t = 8.165 > 2.306 ve GA = [0.90, 1.60] 0\'ı içermez). β₀ anlamsızdır (GA = [−2.28, 2.78] 0\'ı içerir).'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 18 · Sen Çöz',
            title: 'Çalışma Sorusu 18 — Akaryakıt Negatif Eğim t-Testi & %95 GA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<strong>[Çalışma Sorusu 18 — Katsayı Testi & GA]</strong> <mark data-hl="all">n = 10 (sd = 8), B = −1.6835, Sxx = 376, MSE = 54.742</mark>. $s, s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 GA hesaplayınız ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: '1. Parsel: $s = \\sqrt{54.742}$, $s_{\\hat{\\beta}_1} = s/\\sqrt{376}$ ve $t_{\\hat{\\beta}_1} = B/s_{\\hat{\\beta}_1}$:',
                  fields: [
                    { label: 's', answer: 7.40, tol: 0.05, hl: 'all', wrongHint: '√54.742 = 7.399.' },
                    { label: 's_β1', answer: 0.3816, tol: 0.01, hl: 'all', wrongHint: '7.399 / √376 = 7.399 / 19.391 = 0.3816.' },
                    { label: 't_β1', answer: -4.41, tol: 0.06, wrongHint: '−1.6835 / 0.3816 = −4.412.' }
                  ],
                  okMsg: 'Doğru! t = −4.412 (|t| > 2.306, t² = 19.47 = F!).'
                },
                {
                  prompt: '2. Parsel: %95 GA ($-1.6835 \\pm 2.306 \\times 0.3816$) hesapla ve 0 içeriyor mu söyle:',
                  fields: [
                    { label: 'GA Alt', answer: -2.56, tol: 0.05, wrongHint: '−1.6835 − 0.880 = −2.563.' },
                    { label: 'GA Üst', answer: -0.80, tol: 0.05, wrongHint: '−1.6835 + 0.880 = −0.804.' }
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
            tag: 'Çalışma Sorusu 19-b · Sen Çöz',
            title: 'Çalışma Sorusu 19-b — Kayın Tomruk Eğim Testi & %95 GA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<strong>[Çalışma Sorusu 19 — b]</strong> <mark data-hl="all">n = 10 (sd = 8), B = 1.9197, Sxx = 5690, MSE = 179.674</mark>. $s, s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 GA hesaplayınız ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: '$s, s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 GA alt/üst sınırlarını bul:',
                  fields: [
                    { label: 's_β1', answer: 0.1777, tol: 0.008, hl: 'all', wrongHint: 's = √179.674 = 13.404 → s_β1 = 13.404 / √5690 = 0.1777.' },
                    { label: 't_β1', answer: 10.80, tol: 0.15, wrongHint: '1.9197 / 0.1777 = 10.803.' },
                    { label: 'GA Alt', answer: 1.51, tol: 0.05, wrongHint: '1.9197 − 2.306 × 0.1777 = 1.510.' },
                    { label: 'GA Üst', answer: 2.33, tol: 0.05, wrongHint: '1.9197 + 2.306 × 0.1777 = 2.330.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[1.51, 2.33] 0\'ı içermez → RED!' },
                  okMsg: 'Tam puan!',
                  work: 's = 13.404, s_β1 = 0.1777, t = 10.80  |  GA = [1.51, 2.33] → H₀ RED'
                }
              ],
              verdict: 't = 10.80 > 2.306 ve %95 GA = [1.51, 2.33] → H₀ RED! Eğim anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 22 · Sen Çöz',
            title: 'Çalışma Sorusu 22 — Matematik → İstatistik Eğim Testi & GA',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<strong>[Çalışma Sorusu 22 — Eğim Testi & GA]</strong> <mark data-hl="all">n = 8 (sd = 6), B = 0.9375, Sxx = 48, MSE = 1.6354</mark>. $s, s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 GA hesaplayınız ($t_{0.025,\\; 6} = 2.447$).',
              tasks: [
                {
                  prompt: '$s_{\\hat{\\beta}_1}, t_{\\hat{\\beta}_1}$ ve %95 GA sınırlarını bul:',
                  fields: [
                    { label: 's_β1', answer: 0.1846, tol: 0.008, hl: 'all', wrongHint: 's = √1.6354 = 1.2788 → s_β1 = 1.2788 / √48 = 0.1846.' },
                    { label: 't_β1', answer: 5.08, tol: 0.08, wrongHint: '0.9375 / 0.1846 = 5.079 (t² = 25.80 = F!).' },
                    { label: 'GA Alt', answer: 0.49, tol: 0.04, wrongHint: '0.9375 − 2.447 × 0.1846 = 0.486.' },
                    { label: 'GA Üst', answer: 1.39, tol: 0.04, wrongHint: '0.9375 + 2.447 × 0.1846 = 1.389.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[0.49, 1.39] 0\'ı içermez → RED!' },
                  okMsg: 'Tüm 8 formülde gerçek çalışma soruları tamam!',
                  work: 's = 1.2788, s_β1 = 0.1846, t = 5.08  |  GA = [0.49, 1.39] → H₀ RED'
                }
              ],
              verdict: 't = 5.08 > 2.447 ve %95 GA = [0.49, 1.39] → H₀ RED!'
            }
          },
          {
            tag: 'Büyük Karma (1–8/8)',
            title: 'Büyük Karma Kontrol: Çalışma Sorularından Hangisi Hangi Formül?',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · SE / Örnekleme Dağ.', '2/8 · Tek Örneklem', '3/8 · İki Örneklem', '4/8 · İki Oran', '5/8 · Korelasyon', '6/8 · Regresyon B/A', '7/8 · ANOVA (F)', '8/8 · Eğim t & GA'],
              items: [
                { prompt: '[Q17-e] Sertlik–Dayanıklılık eğimi β₁ için %95 güven aralığını kurup 0 içeriyor mu yorumlayınız.', answer: '8/8 · Eğim t & GA', hint: 'Eğim güven aralığı → Formül 8/8.', sheetBox: BOX.f8, zoomImg: IMG.f8 },
                { prompt: '[Q25] 3 modelden en yüksek R² olanı seçip eksik ANOVA tablosundaki F değerini bulunuz.', answer: '7/8 · ANOVA (F)', hint: 'ANOVA tablosu & F → Formül 7/8.', sheetBox: BOX.f7, zoomImg: IMG.f7 },
                { prompt: '[Q15] Uyku hapı (44/54) ile şekerli hap (81/116) iyileşme oranları farklı mı?', answer: '4/8 · İki Oran', hint: 'İki grup başarı oranı → Formül 4/8.', sheetBox: BOX.f4, zoomImg: IMG.f4 },
                { prompt: '[Q13] Aynı 8 kişinin diyet öncesi ve sonrası kiloları ölçüldü. Diyet ağırlığı azalttı mı?', answer: '3/8 · İki Örneklem', hint: 'Aynı kişilerin farkı → Bağımlı D̄ (Formül 3/8).', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: '[Q9] n = 14 makine, x̄ = 13.3, s² = 0.64. Ortalamanın 13\'ten büyük olduğunu α = 0.25 ile test ediniz.', answer: '2/8 · Tek Örneklem', hint: 'Tek örneklem + s² verilmiş → Formül 2/8 (t_H).', sheetBox: BOX.f2, zoomImg: IMG.f2 }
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
            tag: 'Plan',
            title: 'Hesap Makineni Al — En Ağır 4 Çalışma Sorusunu Parselle!',
            visual: 'mat-intro',
            intro: {
              lead: 'Sınavda en çok işlem/parantez hatası yapılan <strong>4 gerçek çalışma sorusunu (Q12, Q15, Q16–17, Q24)</strong> şimdi elindeki fiziksel hesap makinesiyle parça parça tuşlayıp hız kazanacaksın.',
              points: [
                'Ara adımlarda en az 4 ondalık basamak tut; erken yuvarlama yapma.',
                'Q16–17 parselinde bulacağın t değerinin karesi (8.165²) tam olarak F = 66.67 çıkmalı!'
              ]
            }
          },
          {
            tag: 'Parsel 1/4 · Q12 (Sp² & t)',
            title: 'Hesap Makinesi Testi 1 — Çalışma Sorusu 12 (Pil Ömürleri)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<strong>[Çalışma Sorusu 12 Makine Parseli]</strong> $n_1=12, \\bar{x}_1=46.5, s_1=3.8$ ve $n_2=15, \\bar{x}_2=43.2, s_2=4.4$. Makinenle parselleyip $t_H$ değerini çıkar:',
              tasks: [
                {
                  prompt: '1) $S_p^2 = (11 \\times 3.8^2 + 14 \\times 4.4^2)/25$, 2) $SE = \\sqrt{S_p^2(1/12+1/15)}$, 3) $t_H = (46.5-43.2)/SE$:',
                  fields: [
                    { label: 'Sp²', answer: 17.20, tol: 0.08, wrongHint: '429.88 / 25 = 17.195.' },
                    { label: 'SE', answer: 1.606, tol: 0.02, wrongHint: '√(17.195 × 0.15) = 1.606.' },
                    { label: 't_H', answer: 2.055, tol: 0.04, wrongHint: '3.3 / 1.606 = 2.055.' }
                  ],
                  okMsg: 'Q12 makine parseli kusursuz!',
                  work: 'Sp² = 17.195  →  SE = 1.606  →  t_H = 2.055'
                }
              ],
              verdict: 'Parsel 1 (Q12) geçti: t_H = 2.055.'
            }
          },
          {
            tag: 'Parsel 2/4 · ★ Q15 (İki Oran)',
            title: 'Hesap Makinesi Testi 2 — ★ Çalışma Sorusu 15 (Uyku Hapı)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<strong>[★ Çalışma Sorusu 15 Makine Parseli]</strong> $p_1 = 44/54$, $p_2 = 81/116$, $\\bar{p} = 125/170$. Makinenle parselleyerek $Z_H$ hesapla:',
              tasks: [
                {
                  prompt: '1) $\\bar{p}$, 2) $SE = \\sqrt{\\bar{p}(1-\\bar{p})(1/54+1/116)}$, 3) $Z_H = (p_1 - p_2)/SE$:',
                  fields: [
                    { label: 'p̄', answer: 0.7353, tol: 0.004, wrongHint: '125 / 170 = 0.7353.' },
                    { label: 'SE', answer: 0.0727, tol: 0.003, wrongHint: '√(0.7353×0.2647×0.02714) = 0.0727.' },
                    { label: 'Z_H', answer: 1.60, tol: 0.04, wrongHint: '(0.8148 − 0.6983) / 0.0727 = 1.603.' }
                  ],
                  okMsg: 'Q15 makine parseli tam isabet!',
                  work: 'p̄ = 0.7353  →  SE = 0.0727  →  Z_H = 1.603'
                }
              ],
              verdict: 'Parsel 2 (Q15) geçti: Z_H = 1.603.'
            }
          },
          {
            tag: 'Parsel 3/4 · ★ Q16–17 (t² = F)',
            title: 'Hesap Makinesi Testi 3 — ★ Çalışma Sorusu 16–17 Tam Zincir',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '<strong>[★ Çalışma Sorusu 16–17 Makine Parseli]</strong> $n=10, S_{xx}=24, S_{yy}=42, S_{xy}=30$. Makinenle tek nefeste $r$, $F$ ve $t_{\\hat{\\beta}_1}$ çıkarıp <strong>$t^2 = F$</strong> sağlamasını gör:',
              tasks: [
                {
                  prompt: '1) $r = 30/\\sqrt{24\\times 42}$, 2) $F = 37.5 / (4.5/8)$, 3) $t_{\\hat{\\beta}_1} = 1.25 / (\\sqrt{0.5625}/\\sqrt{24})$:',
                  fields: [
                    { label: 'r', answer: 0.9449, tol: 0.01, wrongHint: '30 / √1008 = 0.9449.' },
                    { label: 'F', answer: 66.67, tol: 0.15, wrongHint: '37.5 / 0.5625 = 66.67.' },
                    { label: 't_β1', answer: 8.165, tol: 0.06, wrongHint: '1.25 / 0.1531 = 8.165 → 8.165² = 66.67 == F!' }
                  ],
                  okMsg: '8.165² = 66.67 == F! Q16–17 zinciri makinede kusursuz!',
                  work: 'r = 0.9449  |  F = 66.67  |  t_β1 = 8.165  →  8.165² = 66.67 == F ✓'
                }
              ],
              verdict: 'Parsel 3 (★ Q16–17) geçti: t² = F sağlaması %100 tuttu!'
            }
          },
          {
            tag: 'Parsel 4/4 · Q24 (Negatif Parantez)',
            title: 'Hesap Makinesi Testi 4 — Çalışma Sorusu 24 (Negatif ∑X & ∑XY)',
            visual: 'mat-practice',
            practice: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<strong>[Çalışma Sorusu 24 Makine Parseli]</strong> $n=10, \\sum x=-50, \\sum x^2=626, \\sum y=222, \\sum xy=-1743$. Negatif işaretlerde parantezi kaçırmadan $S_{xx}, S_{xy}, B$ çıkar:',
              tasks: [
                {
                  prompt: '1) $S_{xx} = 626 - (-50)^2/10$, 2) $S_{xy} = -1743 - (-50 \\times 222)/10$, 3) $B = S_{xy}/S_{xx}$:',
                  fields: [
                    { label: 'Sxx', answer: 376, tol: 0.2, wrongHint: '626 − 250 = 376.' },
                    { label: 'Sxy', answer: -633, tol: 0.5, wrongHint: '−1743 + 1110 = −633.' },
                    { label: 'B', answer: -1.6835, tol: 0.02, wrongHint: '−633 / 376 = −1.6835.' }
                  ],
                  okMsg: 'Tüm gerçek çalışma soruları ve makine parselleri bitti — Final Provasına hazırsın!',
                  work: 'Sxx = 376  |  Sxy = -633  |  B = -1.6835'
                }
              ],
              verdict: 'Tüm çalışma soruları eritildi! Şimdi "Final Provasına Geç →" butonuna basabilirsin.'
            }
          }
        ]
      }
    ]
  };
})();
