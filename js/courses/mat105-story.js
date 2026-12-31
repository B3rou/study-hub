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
        },
        {
          id: 'table-z',
          label: 'Z Tablosu',
          img: 'assets/mat105/table_z.png',
          zones: [
            { id: 'tz-full', left: '0%', top: '0%', width: '100%', height: '100%', label: 'Z Tablosu (0 → z) · Büyüt', zoomImg: 'assets/mat105/table_z.png' }
          ]
        },
        {
          id: 'table-t',
          label: 't Tablosu',
          img: 'assets/mat105/table_t.png',
          zones: [
            { id: 'tt-full', left: '0%', top: '0%', width: '100%', height: '100%', label: 'Tablo B · t-Dağılımı · Büyüt', zoomImg: 'assets/mat105/table_t.png' }
          ]
        },
        {
          id: 'table-f',
          label: 'F Tablosu',
          img: 'assets/mat105/table_f.png',
          zones: [
            { id: 'tf-full', left: '0%', top: '0%', width: '100%', height: '100%', label: 'F Tablosu (α = 0.05) · Büyüt', zoomImg: 'assets/mat105/table_f.png' }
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
       * BÖLÜM 4 — FORMÜL 1/8: ÖRNEKLEME DAĞILIMLARI & Sp²
       * Önce 4 alt formülün alternatif çözümlü örnekleri, sonra Çalışma Soruları 1, 2, 3, 12(ön)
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
              lead: 'Önündeki final formül kâğıdı <strong>8 bloktan</strong> oluşuyor. Her blokta önce o bloktaki <strong>her alt formülü</strong> ayrı bir alternatif örnek üzerinde tek tek göstereceğim; hepsi oturduktan sonra gerçek <strong>Çalışma Sorularını (1–25)</strong> sana bırakacağım, kendin çözeceksin.',
              fullSheet: true,
              points: [
                'Formülleri ezberlemene gerek yok — sağdaki kâğıt hep açık, bloğa tıklayıp büyütebilirsin.',
                '<strong>İlk 4 blok (1/8 – 4/8):</strong> Olasılık ve Hipotez Testleri (Çalışma Soruları 1–15).',
                '<strong>Son 4 blok (5/8 – 8/8):</strong> Korelasyon, Regresyon, ANOVA ve Güven Aralığı (Çalışma Soruları 16–25).'
              ]
            }
          },
          {
            tag: 'Tablo Okuma · Z, t, F',
            title: 'Başlamadan Önce: Z, t ve F Tablosu Nasıl Okunur?',
            visual: 'mat-intro',
            intro: {
              name: 'Z, t (Tablo B) ve F Tablo Rehberi',
              lead: 'Sağdaki panelde <strong>Z Tablosu</strong>, <strong>t Tablosu</strong> ve <strong>F Tablosu</strong> sekmelerini ekledim — tıpkı sınavda elinde olacak 3 kâğıt gibi istediğin zaman açıp büyütebilirsin. Her örnekte tekrar göstereceğim ama 3 tablonun okuma kuralı şöyle:',
              points: [
                '<strong>1. Z Tablosu (0 ile z arası alan!):</strong> Elindeki Z tablosu sadece pozitif Z\'leri ve <strong>0 ile z arasındaki alanı</strong> verir (en fazla 0.5000). Soldan ilk 2 basamağa (ör. <strong>1.4</strong>), üstten 2. ondalığa (ör. <strong>.01</strong>) git → 0.4207. <em>3 kural:</em> (a) <strong>P(Z &gt; +a)</strong> = 0.5000 − tablo(a). (b) <strong>P(−a &lt; Z &lt; +b)</strong> = tablo(a) + tablo(b). (c) <strong>P(Z &gt; −a)</strong> = 0.5000 + tablo(a).',
                '<strong>2. Z Tablosu (Hipotez testi kritik sınırı):</strong> α = 0.05 çift kuyruk için 0.5000 − 0.025 = 0.4750\'yi tabloda ara → <strong>±1.96</strong>. Tek kuyruk α = 0.05 için 0.5000 − 0.05 = 0.4500 → <strong>±1.645</strong>. Çift kuyruk α = 0.01 için 0.5000 − 0.005 = 0.4950 → <strong>±2.576</strong>.',
                '<strong>3. t Tablosu (Tablo B):</strong> Soldaki <strong>df</strong> sütunundan serbestlik derecesine in (tek örneklem ve bağımlı D̄ için n − 1, iki bağımsız grup için n₁ + n₂ − 2, korelasyon/regresyon için n − 2). Üstteki <strong>Üst Kuyruk Olasılığı p</strong> satırından tek kuyruksa <strong>α</strong>, çift kuyruksa <strong>α / 2</strong> sütununa git. (Güven aralığında en alttaki <strong>Güven Düzeyi C = %95</strong> sütunundan da direkt okuyabilirsin!)',
                '<strong>4. F Tablosu (α = 0.05):</strong> Üstteki <strong>v₁</strong> (Pay / Regresyon) satırından <strong>1</strong> sütununu tut, soldaki <strong>v₂</strong> (Payda / Hata) sütunundan <strong>n − 2</strong> satırına in → kesişim senin F sınırındır.'
              ]
            }
          },
          {
            tag: 'Formül 1/8',
            title: '1. Blok — Örnekleme Dağılımları ve Birleştirilmiş Varyans',
            visual: 'mat-intro',
            intro: {
              name: '1. Blok: Örnekleme Dağılımları ve Sp²',
              pointsTitle: '',
              lead: 'Kâğıdın en üst bloğuyla başlıyoruz. Burada toplam 4 formül var: ilk 3\'ü düz olasılık sorularında ("ortalamanın şu sayıdan büyük olma olasılığı", "oranın şu aralıkta çıkma olasılığı" gibi), en alttaki S<sub>p</sub>² ise iki küçük grubun varyansını birleştirirken kullanılır.',
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> μ kitle ortalaması, x̄ örneklem ortalaması, n kaç tane seçtiğin, σ kitle standart sapması (kareli gelirse varyans!), P kitle oranı, p̂ örneklem oranı. Başı σ ile başlayanların üçü de ilgili büyüklüğün standart hatasıdır.',
                '<strong>Üst soldaki (σ<sub>x̄</sub>):</strong> Tek bir grubun <em>ortalamasının</em> olasılığı sorulunca.',
                '<strong>Üst sağdaki (σ<sub>p</sub>):</strong> Tek bir grubun <em>oranının / yüzdesinin</em> olasılığı sorulunca.',
                '<strong>Orta satırdaki (σ<sub>x̄₁−x̄₂</sub>) ve alttaki (S<sub>p</sub>²):</strong> İki farklı grubun ortalama farkı olasılığı ve birleştirilmiş varyans. Şimdi bu 4 formülün dördünü de kısa alternatif örnekler üzerinde görelim, sonra çalışma sorularına geçeceksin.'
              ]
            }
          },
          {
            tag: 'Örnek 1A · Tek Ortalama',
            title: 'Örnek 1A — Tek Ortalama Olasılığı',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'Bir dolum makinesi ortalama <mark data-hl="mu">500 ml</mark> su dolduruyor ve <mark data-hl="var">varyans 16</mark> olarak biliniyor. Rasgele seçilen <mark data-hl="n">25 şişenin</mark> ortalamasının <mark data-hl="ask">502 ml\'den fazla olma olasılığı</mark> nedir?',
              steps: [
                {
                  highlights: ['mu', 'var', 'ask'],
                  text: 'Hipotez testi yok, α yok — dümdüz "ortalamanın 502\'den fazla olma olasılığı" soruluyor. Demek ki 1. bloktaki ilk formül olan <strong>σ<sub>x̄</sub></strong> ile başlıyoruz.'
                },
                {
                  highlights: ['var', 'n'],
                  showSheet: true,
                  text: 'Tuzağa dikkat: soruda sapma değil <strong>varyans 16</strong> verilmiş. Yani σ = √16 = 4. Bunu √25 = 5\'e bölüp σ<sub>x̄</sub> değerini çıkarıyoruz:'
                },
                {
                  highlights: ['mu', 'var', 'n', 'ask'],
                  text: 'Sonra sorunun istediği 502 ile ortalama 500\'ün farkını σ<sub>x̄</sub>\'ye bölüp Z buluyoruz ve Z tablosundan sağ tarafı okuyoruz:',
                  calc: 'σ(x̄) = √(16 / 25) = 4 / 5 = 0.80\nZ   = (502 - 500) / 0.80 = 2 / 0.80 = 2.50',
                  table: 'Z Tablosu (0 → z): Soldan 2.5 satırı, üstten .00 sütunu → 0.4938 (0 ile 2.50 arası). Soru "fazla (>)" istediği için: 0.5000 − 0.4938 = 0.0062',
                  verdict: 'P(x̄ > 502) = 0.0062 (%0.62). İlk formül bu kadar!'
                }
              ]
            }
          },
          {
            tag: 'Örnek 1B · Örneklem Oranı',
            title: 'Örnek 1B — Örneklem Oranı Olasılığı',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'Bir üretimde ürünlerin sağlam çıkma olasılığı <mark data-hl="p">P = 0.80</mark>\'dir. Rasgele seçilen <mark data-hl="n">100 üründe</mark> sağlam oranının <mark data-hl="ask">0.72 ile 0.84 arasında olma olasılığı</mark> nedir?',
              steps: [
                {
                  highlights: ['p', 'n', 'ask'],
                  text: 'Bu sefer ortalama değil, <strong>oran/olasılık (P = 0.80)</strong> verilmiş ve örneklem oranının iki sayı arasında kalma olasılığı soruluyor. Hemen 1. bloğun sağ üstündeki <strong>σ<sub>p</sub></strong> formülüne geçiyoruz.'
                },
                {
                  highlights: ['p', 'n'],
                  showSheet: true,
                  text: 'Kâğıttaki σ<sub>p</sub> formülünde P = 0.80, (1 − P) = 0.20 ve n = 100 koyup σ<sub>p</sub>\'yi buluyoruz:'
                },
                {
                  highlights: ['ask'],
                  text: 'İki sınır (0.72 ve 0.84) olduğu için ikisini de ayrı ayrı Z\'ye çevirip tablo değerlerini çıkarıyoruz:',
                  calc: 'σ(p) = √(0.80 × 0.20 / 100) = √0.0016 = 0.04\nZ₁  = (0.72 - 0.80) / 0.04 = -2.00\nZ₂  = (0.84 - 0.80) / 0.04 = +1.00',
                  table: 'Z Tablosu (0 → z): 2.00 için (2.0 satırı, .00 sütunu) = 0.4772 · 1.00 için (1.0 satırı, .00 sütunu) = 0.3413 · Bir eksi bir artı arası olduğu için topla: 0.4772 + 0.3413 = 0.8185',
                  verdict: 'P(0.72 < p̂ < 0.84) = 0.8185 (%81.9). İkinci formül de tamam!'
                }
              ]
            }
          },
          {
            tag: 'Örnek 1C · İki Ortalama Farkı',
            title: 'Örnek 1C — İki Ortalama Farkı Olasılığı',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'A firması: <mark data-hl="a">μ<sub>A</sub> = 100, σ<sub>A</sub>² = 36, n<sub>A</sub> = 36</mark>. B firması: <mark data-hl="b">μ<sub>B</sub> = 102, σ<sub>B</sub>² = 25, n<sub>B</sub> = 25</mark>. Seçilen B örneklem ortalamasının A\'dan büyük olma olasılığı <mark data-hl="ask">P(x̄<sub>B</sub> > x̄<sub>A</sub>)</mark> nedir?',
              steps: [
                {
                  highlights: ['a', 'b', 'ask'],
                  text: 'İki ayrı grup var ve "B\'nin ortalaması A\'dan büyük olma olasılığı" soruluyor. Bunu "B − A farkının 0\'dan büyük olma olasılığı" diye düşünüp 1. bloğun orta satırındaki <strong>σ<sub>x̄₁−x̄₂</sub></strong> formülüne gidiyoruz.'
                },
                {
                  highlights: ['a', 'b'],
                  showSheet: true,
                  text: 'İki grubun varyanslarını kendi kişi sayılarına bölüp topluyor ve karekökünü alıyoruz:'
                },
                {
                  highlights: ['a', 'b', 'ask'],
                  text: 'Şimdi Z bulurken paya "0 eksi gerçek ortalamalar farkı (102 − 100)" yazıyoruz ve tablodan sağ tarafı okuyoruz:',
                  calc: 'σ(x̄B − x̄A) = √(25/25 + 36/36) = √(1 + 1) = √2 = 1.4142\nZ           = (0 - (102 - 100)) / 1.4142 = -2 / 1.4142 = -1.41',
                  table: 'Z Tablosu (0 → z): 1.41 için soldan 1.4 satırı, üstten .01 sütunu → 0.4207. Eksi sayıdan büyük taraf (sağ yarı + bu alan): 0.5000 + 0.4207 = 0.9207',
                  verdict: 'P(x̄<sub>B</sub> > x̄<sub>A</sub>) = 0.9207 (%92.1). Üçüncü formül de oturdu!'
                }
              ]
            }
          },
          {
            tag: 'Örnek 1D · Birleştirilmiş Varyans (Sp²)',
            title: 'Örnek 1D — Birleştirilmiş Varyans (Sp²)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: '1. grupta <mark data-hl="g1">n₁ = 6, s₁ = 4</mark>; 2. grupta <mark data-hl="g2">n₂ = 8, s₂ = 3</mark> ölçülmüştür. İki grubun birleştirilmiş varyansı <mark data-hl="ask">S<sub>p</sub>²</mark> kaçtır?',
              steps: [
                {
                  highlights: ['g1', 'g2', 'ask'],
                  showSheet: true,
                  text: 'İki küçük grubun ortak varyansı istendiğinde 1. bloğun en altındaki <strong>S<sub>p</sub>²</strong> formülünü açıyoruz. Serbestlik derecesi (payda) her zaman n₁ + n₂ − 2\'dir.'
                },
                {
                  highlights: ['g1', 'g2'],
                  text: 'Tek dikkat edeceğin yer: soruda s₁ = 4 ve s₂ = 3 (standart sapma) verildiyse formülde bunların karesini (16 ve 9) alıyorsun! Şimdi 1. bloğun bütün 4 formülünü gördün — gerçek Çalışma Sorularına geçebilirsin.',
                  calc: 'sd  = 6 + 8 - 2 = 12\nSp² = ((6 - 1)×4² + (8 - 1)×3²) / 12 = (5×16 + 7×9) / 12 = 143 / 12 = 11.92',
                  verdict: 'sd = 12 ve S<sub>p</sub>² = 11.92. Şimdi 1. bloktaki gerçek Çalışma Soruları sende!'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 1 · Sen Çöz',
            title: 'Çalışma Sorusu 1 — Pompalar',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'μ', answer: 13 }, { label: 'σ²', answer: 2 }, { label: 'n', answer: 14 }, { label: 'x̄', answer: 15 }],
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'Bir fabrikada üretilen pompalar saatte <mark data-hl="mu">ortalama 13 ton</mark> su boşaltıyor. <mark data-hl="var">Varyansın önceden 2 olduğu</mark> biliniyor. <mark data-hl="n">14 yeni makine</mark> deneniyor. Denenen makinelerin boşalttıkları suyun <mark data-hl="ask">ortalama 15 tondan fazla olma olasılığı</mark> nedir?',
              tasks: [
                {
                  prompt: '1. Adım: Kâğıttan ilgili formülü seçip σ<sub>x̄</sub> değerini hesapla:',
                  fields: [
                    { label: 'σ<sub>x̄</sub>', answer: 0.3780, tol: 0.005, hl: 'var', wrongHint: 'Varyans σ² = 2 olduğundan σ<sub>x̄</sub> = √(2 / 14) = 0.3780.' }
                  ],
                  okMsg: 'Doğru! σ<sub>x̄</sub> = 0.3780.'
                },
                {
                  prompt: '2. Adım: Z değerini hesapla:',
                  fields: [
                    { label: 'Z', answer: 5.29, tol: 0.06, hl: 'ask', wrongHint: 'Z = (15 − 13) / 0.3780 = 5.29.' }
                  ],
                  okMsg: 'Doğru! Z = 5.29 tablo sınırının çok ötesinde → P(x̄ > 15) ≈ 0.',
                  work: 'σ(x̄) = √(2/14) = 0.3780  |  Z = (15 − 13)/0.3780 = 5.29  |  P(x̄ > 15) ≈ 0'
                }
              ],
              verdict: 'Z = 5.29 → P(x̄ > 15) ≈ 0 (neredeyse imkânsız).'
            }
          },
          {
            tag: 'Çalışma Sorusu 2 · Sen Çöz',
            title: 'Çalışma Sorusu 2 — A Maddesi Oranı',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'P', answer: 0.5 }, { label: 'n', answer: 40 }, { label: 'p̂₁', answer: 0.2 }, { label: 'p̂₂', answer: 0.6 }],
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'Bir fabrikada üretilen ürünlerde A maddesinin yüksek çıkma olasılığı <mark data-hl="p">P = 0.5</mark> olarak veriliyor. Bu ürünlerden <mark data-hl="n">40 tanesi</mark> rasgele seçiliyor. A maddesinin yüksek çıkma oranının <mark data-hl="ask">0.2 ile 0.6 arasında olma olasılığı</mark> nedir?',
              tasks: [
                {
                  prompt: '1. Adım: Kâğıttan oran standart hatası σ<sub>p</sub> değerini hesapla:',
                  fields: [
                    { label: 'σ<sub>p</sub>', answer: 0.0791, tol: 0.003, hl: 'p', wrongHint: 'σ<sub>p</sub> = √(P(1−P)/n) = √(0.5 × 0.5 / 40) = 0.0791.' }
                  ],
                  okMsg: 'Doğru! σ<sub>p</sub> = 0.0791.'
                },
                {
                  prompt: '2. Adım: Alt sınır (0.2) ve üst sınır (0.6) için Z değerlerini hesapla:',
                  fields: [
                    { label: 'Z₁', answer: -3.79, tol: 0.05, hl: 'ask', wrongHint: 'Z₁ = (0.2 − 0.5) / 0.0791 = −3.79.' },
                    { label: 'Z₂', answer: 1.26, tol: 0.04, hl: 'ask', wrongHint: 'Z₂ = (0.6 − 0.5) / 0.0791 = +1.26.' }
                  ],
                  okMsg: 'Doğru! Z Tablosundan (0 → z): 3.79 → ~0.5000, 1.26 → 0.3962. Bir eksi bir artı arası olduğu için topla: 0.5000 + 0.3962 ≈ 0.896 (%89.6).',
                  work: 'σ(p) = √(0.25/40) = 0.0791  |  Z₁ = -3.79, Z₂ = 1.26  |  P ≈ 0.897 (%89.7)'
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
              parseFields: [{ label: 'μ<sub>A</sub>', answer: 23.8 }, { label: 'σ<sub>A</sub>²', answer: 1.44 }, { label: 'n<sub>A</sub>', answer: 50 }, { label: 'μ<sub>B</sub>', answer: 24.1 }, { label: 'σ<sub>B</sub>²', answer: 1.64 }, { label: 'n<sub>B</sub>', answer: 40 }],
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'A marka ürünün varyansı <mark data-hl="a">σ<sub>A</sub>² = 1.44, ortalaması μ<sub>A</sub> = 23.8</mark> ve seçilen örneklem hacmi <mark data-hl="a">n<sub>A</sub> = 50</mark>\'dir. B marka ürünün varyansı <mark data-hl="b">σ<sub>B</sub>² = 1.64, ortalaması μ<sub>B</sub> = 24.1</mark> ve seçilen örneklem hacmi <mark data-hl="b">n<sub>B</sub> = 40</mark>\'tır. Seçilen B marka ürünlerin örneklem ortalamasının, A marka ürünlerin örneklem ortalamasından büyük olma olasılığı nedir?',
              tasks: [
                {
                  prompt: '1. Adım: İki ortalama farkının standart hatası σ<sub>x̄B−x̄A</sub> değerini hesapla:',
                  fields: [
                    { label: 'σ<sub>x̄B−x̄A</sub>', answer: 0.2642, tol: 0.005, hl: 'a', wrongHint: '√(σ<sub>B</sub>²/n<sub>B</sub> + σ<sub>A</sub>²/n<sub>A</sub>) = √(1.64/40 + 1.44/50) = √0.0698 = 0.2642.' }
                  ],
                  okMsg: 'Doğru! σ<sub>x̄B−x̄A</sub> = 0.2642.'
                },
                {
                  prompt: '2. Adım: P(x̄<sub>B</sub> − x̄<sub>A</sub> > 0) için Z değerini hesapla:',
                  fields: [
                    { label: 'Z', answer: -1.14, tol: 0.04, hl: 'b', traps: [{ val: 1.14, msg: 'İşarete dikkat! (0 − (24.1 − 23.8)) / 0.2642 = −0.3 / 0.2642 = −1.14.' }], wrongHint: 'Z = (0 − (μ<sub>B</sub> − μ<sub>A</sub>)) / σ<sub>x̄B−x̄A</sub> = −0.3 / 0.2642 = −1.1355.' }
                  ],
                  okMsg: 'Doğru! Z Tablosundan (0 → z): 1.14 → 0.3729. Eksi sayıdan büyük taraf: 0.5000 + 0.3729 = 0.8729 (%87.3).',
                  work: 'σ(x̄B − x̄A) = √(1.64/40 + 1.44/50) = 0.2642  |  Z = -0.3/0.2642 = -1.14  |  P ≈ 0.872'
                }
              ],
              verdict: 'P(x̄<sub>B</sub> > x̄<sub>A</sub>) = P(Z > −1.14) ≈ 0.872 (%87.2).'
            }
          },
          {
            tag: 'Çalışma Sorusu 12 · Ön Adım',
            title: 'Çalışma Sorusu 12 (Ön Adım) — İki Marka Pil',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n₁', answer: 12 }, { label: 's₁', answer: 3.8 }, { label: 'n₂', answer: 15 }, { label: 's₂', answer: 4.4 }],
              sheetBox: BOX.f1,
              zoomImg: IMG.f1,
              question: 'A markasından <mark data-hl="g1">n₁ = 12 pil, s₁ = 3.8 saat</mark>; B markasından <mark data-hl="g2">n₂ = 15 pil, s₂ = 4.4 saat</mark> ölçülmüştür. İki grubun birleştirilmiş varyansı S<sub>p</sub>² ve serbestlik derecesi sd kaçtır?',
              tasks: [
                {
                  prompt: 'Kâğıttaki S<sub>p</sub>² formülünü kullanarak sd ve S<sub>p</sub>² değerini hesapla:',
                  fields: [
                    { label: 'sd', answer: 25, tol: 0.01, hl: 'g1', wrongHint: 'sd = n₁ + n₂ − 2 = 12 + 15 − 2 = 25.' },
                    { label: 'S<sub>p</sub>²', answer: 17.20, tol: 0.08, hl: 'g2', wrongHint: 's₁ ve s₂ standart sapmadır, karesini al: (11×3.8² + 14×4.4²) / 25 = 429.88 / 25 = 17.195.' }
                  ],
                  okMsg: 'Doğru! S<sub>p</sub>² = 17.20 (3. blokta bu sorunun hipotez testini tamamlayacağız).',
                  work: 'Sp² = (11×14.44 + 14×19.36) / 25 = 429.88 / 25 = 17.1952'
                }
              ],
              verdict: 'sd = 25 ve S<sub>p</sub>² = 17.20.'
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 5 — FORMÜL 2/8: TEK ÖRNEKLEM HİPOTEZ TESTLERİ
       * Önce 3 alt formülün alternatif örnekleri (2A Z, 2B t, 2C Oran), sonra Q5, ★Q9, Q4, Q7, Q8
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
              pointsTitle: '',
              lead: 'Soruda <strong>tek bir grup</strong> var ve hoca "ortalaması şu sayıdan farklı mı, fazla mı, az mı?" diye soruyor. Kâğıtta yan yana 3 formül var: soldaki Z<sub>H</sub>, ortadaki t<sub>H</sub>, sağdaki Tek Oran Z<sub>H</sub>.',
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> x̄ senin elindeki grubun ortalaması, μ₀ sorunun iddia ettiği sayı, n kişi/parça sayısı. σ kitle sapması, s örneklem sapması (kareli verilirse karekökünü al!). Oran sorusunda p̂ gözlenen oran, P₀ iddia edilen oran.',
                '<strong>Z mi, t mi?</strong> Kitle sapması (σ) biliniyorsa <strong>veya</strong> n ≥ 30 ise soldaki Z<sub>H</sub>. Kitle sapması yok ve n < 30 ise ortadaki t<sub>H</sub> (t tablosu satırın n − 1).',
                '<strong>Şimdi bu 3 formülün üçünü de kısa alternatif örneklerde görelim, sonra gerçek Çalışma Sorularını sen çöz.</strong>'
              ]
            }
          },
          {
            tag: 'Örnek 2A · Tek Örneklem Z',
            title: 'Örnek 2A — Tek Örneklem Z Testi (σ biliniyor)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Geçmiş yıllardan ortalama puan <mark data-hl="mu0">70</mark> ve kitle standart sapması <mark data-hl="sig">σ = 10</mark> biliniyor. <mark data-hl="n">25 öğrencinin</mark> ortalaması <mark data-hl="xbar">75</mark> çıktığına göre, α = 0.05 düzeyinde <mark data-hl="h1">ortalama değişmiş midir?</mark>',
              steps: [
                {
                  highlights: ['sig', 'h1'],
                  text: 'Kitle sapması (σ = 10) bilindiği için soldaki <strong>Z<sub>H</sub></strong> formülünü seçiyoruz. "Değişmiş midir?" dediği için çift kuyruk (±1.96).'
                },
                {
                  highlights: ['mu0', 'sig', 'n', 'xbar'],
                  showSheet: true,
                  text: 'Önce paydadaki σ / √n değerini bulup farkı bölüyoruz:',
                  calc: 'σ / √n = 10 / √25 = 10 / 5 = 2.00\nZ    = (75 - 70) / 2.00 = 2.50',
                  table: 'Z Tablosu (çift kuyruk α = 0.05): İki uca böl → α/2 = 0.025. Tablo içinde 0.5000 − 0.025 = 0.4750\'yi bul → solda 1.9, üstte .06 → sınır ±1.96',
                  verdict: '|2.50| > 1.96 → H₀ RED! Ortalama anlamlı biçimde değişmiştir.'
                }
              ]
            }
          },
          {
            tag: 'Örnek 2B · Tek Örneklem t',
            title: 'Örnek 2B — Tek Örneklem t Testi (σ yok, n < 30)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir pilin ortalama <mark data-hl="mu0">20 saatten fazla</mark> dayandığı iddia ediliyor. <mark data-hl="n">16 pil</mark> deneniyor; ortalama <mark data-hl="xbar">21.5 saat</mark>, <mark data-hl="s2">varyans s² = 9</mark> bulunuyor. α = 0.05 düzeyinde ($t_{0.05,\\; 15} = 1.753$) iddia doğru mudur?',
              steps: [
                {
                  highlights: ['n', 's2', 'mu0'],
                  text: 'Kitle σ yok, n = 16 küçük → ortadaki <strong>t<sub>H</sub></strong> formülü! "20\'den fazla" dediği için sağ kuyruk, serbestlik derecesi sd = 16 − 1 = 15. (Not: Eğer ham 5–6 sayı verilirse önce x̄ ve s\'yi kendin bulup bu formüle koyuyorsun.)'
                },
                {
                  highlights: ['s2', 'n', 'xbar'],
                  showSheet: true,
                  text: 'Soruda varyans s² = 9 verilmiş, o yüzden önce s = √9 = 3 alıyoruz; sonra s / √n ve t<sub>H</sub> hesaplıyoruz:',
                  calc: 's      = √9 = 3.00\ns / √n = 3 / √16 = 3 / 4 = 0.75\nt    = (21.5 - 20) / 0.75 = 2.00',
                  table: 'Tablo B (t Tablosu): Soldan df = n − 1 = 15 satırına in, üstteki "Üst Kuyruk Olasılığı p" satırından .05 sütununa git → kesişim 1.753',
                  verdict: '2.00 > 1.753 → H₀ RED! Pil ortalama 20 saatten fazla dayanmaktadır.'
                }
              ]
            }
          },
          {
            tag: 'Örnek 2C · Tek Oran Z',
            title: 'Örnek 2C — Tek Oran Z Testi',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir fabrika kusur oranının <mark data-hl="p0">P₀ = 0.10</mark> olduğunu iddia ediyor. Seçilen <mark data-hl="n">100 üründen 16\'sı</mark> kusurlu (p̂ = 0.16) çıktığına göre α = 0.05 düzeyinde iddia geçerli midir?',
              steps: [
                {
                  highlights: ['p0', 'n'],
                  showSheet: true,
                  text: 'Ortalama değil, tek bir grubun kusur oranı test ediliyor → 2. bloğun en sağındaki Tek Oran Z<sub>H</sub> formülü. Paydada hep iddia edilen P₀ = 0.10 kullanılır:',
                  calc: 'Payda = √(0.10 × 0.90 / 100) = √0.0009 = 0.03\nZ   = (0.16 - 0.10) / 0.03 = 2.00',
                  table: 'Z Tablosu (çift kuyruk α = 0.05): İki uca böl → α/2 = 0.025. Tablo içinde 0.5000 − 0.025 = 0.4750\'yi bul → solda 1.9, üstte .06 → sınır ±1.96',
                  verdict: '|2.00| > 1.96 → H₀ RED! Şimdi 2. bloktaki gerçek Çalışma Soruları sende.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 5 · Sen Çöz',
            title: 'Çalışma Sorusu 5 — Bilim Sınavı',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'μ₀', answer: 80 }, { label: 'σ', answer: 7 }, { label: 'n', answer: 25 }, { label: 'x̄', answer: 83 }],
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir standart bilim sınavında geçmiş yıllara dayanarak <mark data-hl="mu0">ortalama puan 80</mark>, <mark data-hl="sig">standart sapma 7</mark>\'dir. <mark data-hl="n">25 öğrencilik</mark> bir grubun sınavdaki <mark data-hl="xbar">ortalaması 83</mark> bulunmuş ise, <mark data-hl="h1">sonuçları değiştirmek için bir neden var mıdır?</mark> (α = 0.05, Z<sub>0.025</sub> = 1.96)',
              tasks: [
                {
                  prompt: 'Paydayı (σ / √n) ve test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'σ / √n', answer: 1.40, tol: 0.02, hl: 'sig', wrongHint: 'σ / √n = 7 / √25 = 7 / 5 = 1.40.' },
                    { label: 'Test Değeri', answer: 2.14, tol: 0.04, hl: 'xbar', wrongHint: 'Z<sub>H</sub> = (83 − 80) / 1.40 = 2.14.' }
                  ],
                  choice: { options: ['H₀ RED (Neden var)', 'H₀ REDDEDİLEMEZ (Neden yok)'], answer: 'H₀ RED (Neden var)', wrongHint: '|2.14| > 1.96 → H₀ RED!' },
                  okMsg: 'Doğru! Z<sub>H</sub> = 2.14 > 1.96 → H₀ RED.',
                  work: 'σ / √n = 7/5 = 1.40  |  Z = (83 − 80)/1.40 = 2.14 > 1.96 → H₀ RED'
                }
              ],
              verdict: '|Z<sub>H</sub>| = 2.14 > 1.96 → H₀ RED! Sonuçları değiştirmek için istatistiksel neden vardır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 9 · ★ Derste Çözüldü',
            title: 'Çalışma Sorusu 9 ★ — Pompalar',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'μ₀', answer: 13 }, { label: 'n', answer: 14 }, { label: 'x̄', answer: 13.3 }, { label: 's²', answer: 0.64 }],
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Pompalar saatte ortalama <mark data-hl="mu0">13 tondan fazla</mark> su boşaltabilirse yeni tesisat yapılacaktır. <mark data-hl="n">14 yeni makine</mark> deneniyor; ortalama <mark data-hl="xbar">13.3 ton</mark> ve <mark data-hl="s2">varyans 0.64</mark> bulunuyor. α = 0.25 anlamlılık düzeyinde ($t_{0.25,\\; 13} = 0.694$) yeni tesisat yapılması uygun mudur?',
              tasks: [
                {
                  prompt: '1. Adım: Kuyruk yönünü seç; formüle girecek s ve serbestlik derecesini (sd) yaz:',
                  fields: [
                    { label: 's', answer: 0.8, tol: 0.01, hl: 's2', traps: [{ val: 0.64, msg: '0.64 varyanstır (s²)! Formüle s = √0.64 = 0.80 yazmalısın.' }], wrongHint: 'Varyans s² = 0.64 olduğundan s = √0.64 = 0.80.' },
                    { label: 'sd', answer: 13, tol: 0.01, hl: 'n', wrongHint: 'Tek örneklem t testinde sd = n − 1 = 14 − 1 = 13.' }
                  ],
                  choice: { options: ['Sağ kuyruk (μ > 13)', 'Çift kuyruk (μ ≠ 13)', 'Sol kuyruk (μ < 13)'], answer: 'Sağ kuyruk (μ > 13)', wrongHint: '"13 tondan fazla" → H₁: μ > 13 (sağ kuyruk).' },
                  okMsg: 'Doğru! s = 0.80, sd = 13, sağ kuyruk.'
                },
                {
                  prompt: '2. Adım: Paydayı (s / √n) ve test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 's / √n', answer: 0.2138, tol: 0.005, wrongHint: 's / √n = 0.80 / √14 = 0.2138.' },
                    { label: 'Test Değeri', answer: 1.40, tol: 0.04, wrongHint: 't<sub>H</sub> = (13.3 − 13) / 0.2138 = 1.403.' }
                  ],
                  choice: { options: ['H₀ RED (Tesisat uygun)', 'H₀ REDDEDİLEMEZ (Uygun değil)'], answer: 'H₀ RED (Tesisat uygun)', wrongHint: '1.403 > 0.694 → H₀ RED! Yeni tesisat yapılması uygundur.' },
                  okMsg: 'Doğru! Derste çözülen 9. soru tam isabet.',
                  work: 's = √0.64 = 0.80  |  s/√n = 0.80/√14 = 0.2138  |  t = 0.30/0.2138 = 1.403 > 0.694 → H₀ RED'
                }
              ],
              verdict: 't<sub>H</sub> = 1.403 > 0.694 → H₀ RED! α = 0.25 düzeyinde yeni tesisat yapılması uygundur.'
            }
          },
          {
            tag: 'Çalışma Sorusu 4 · Sen Çöz',
            title: 'Çalışma Sorusu 4 — Sigara Katranı',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'μ₀', answer: 14 }, { label: 'n', answer: 5 }],
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Bir sigara markasından rastgele seçilen beş sigaradaki katran miktarları <mark data-hl="raw">14.5, 14.2, 14.4, 14.3, 14.6</mark> mg olarak ölçülmüştür. α = 0.05 anlamlılık düzeyinde ortalama katran miktarının <mark data-hl="mu0">14.0 mg\'den farklı</mark> olup olmadığını araştırınız ($t_{0.025,\\; 4} = 2.776$).',
              tasks: [
                {
                  prompt: '1. Adım: Verilen 5 ölçümden örneklem ortalaması (x̄) ve standart sapmasını (s) hesapla:',
                  fields: [
                    { label: 'x̄', answer: 14.4, tol: 0.01, hl: 'raw', wrongHint: '(14.5+14.2+14.4+14.3+14.6) / 5 = 72.0 / 5 = 14.4.' },
                    { label: 's', answer: 0.1581, tol: 0.006, hl: 'raw', wrongHint: 'Sapmaların kareleri toplamı 0.10 → s² = 0.10/(5−1) = 0.025 → s = √0.025 = 0.1581.' }
                  ],
                  okMsg: 'Doğru! x̄ = 14.4, s = 0.1581.'
                },
                {
                  prompt: '2. Adım: Test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'Test Değeri', answer: 5.66, tol: 0.08, wrongHint: 's / √n = 0.1581 / √5 = 0.0707 → t<sub>H</sub> = (14.4 − 14.0) / 0.0707 = 5.657.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|5.66| > 2.776 → H₀ RED.' },
                  okMsg: 'Kusursuz!',
                  work: 'x̄ = 14.4, s = 0.1581  |  t = 0.40 / (0.1581/√5) = 5.66 > 2.776 → H₀ RED'
                }
              ],
              verdict: '|t<sub>H</sub>| = 5.66 > 2.776 → H₀ RED! Ortalama katran miktarı 14.0 mg\'den anlamlı biçimde farklıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 7 · Sen Çöz',
            title: 'Çalışma Sorusu 7 — Bisküvi Paketleri',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'μ₀', answer: 8 }, { label: 'σ', answer: 0.16 }, { label: 'n', answer: 25 }, { label: 'x̄', answer: 8.091 }],
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: '8 onsluk paketlerde satılan bisküvilerin ağırlıklarının standart sapması <mark data-hl="sig">0.16 ons</mark> olarak bilinmektedir. <mark data-hl="n">25 paketlik</mark> bir örneklemde ortalama ağırlık <mark data-hl="xbar">8.091 ons</mark> bulunmuştur. α = 0.01 anlamlılık düzeyinde (Z<sub>0.005</sub> = 2.576) üretimin denetim altında (μ = 8) olup olmadığını sınayınız.',
              tasks: [
                {
                  prompt: 'Paydayı (σ / √n) ve test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'σ / √n', answer: 0.032, tol: 0.002, hl: 'sig', wrongHint: 'σ / √n = 0.16 / √25 = 0.032.' },
                    { label: 'Test Değeri', answer: 2.84, tol: 0.04, hl: 'xbar', wrongHint: 'Z<sub>H</sub> = (8.091 − 8) / 0.032 = 2.844.' }
                  ],
                  choice: { options: ['H₀ RED (Denetim altında değil)', 'H₀ REDDEDİLEMEZ (Denetim altında)'], answer: 'H₀ RED (Denetim altında değil)', wrongHint: '|2.84| > 2.576 → H₀ RED! Üretim denetim altında değildir.' },
                  okMsg: 'Tam puan!',
                  work: 'σ / √n = 0.16/5 = 0.032  |  Z = 0.091/0.032 = 2.84 > 2.576 → H₀ RED'
                }
              ],
              verdict: '|Z<sub>H</sub>| = 2.84 > 2.576 → H₀ RED! α = 0.01 düzeyinde üretim denetim altında değildir.'
            }
          },
          {
            tag: 'Çalışma Sorusu 8 · Sen Çöz',
            title: 'Çalışma Sorusu 8 — Araba Lastikleri',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'μ₀', answer: 22000 }, { label: 'n', answer: 100 }, { label: 'x̄', answer: 21819 }, { label: 's', answer: 1295 }],
              sheetBox: BOX.f2,
              zoomImg: IMG.f2,
              question: 'Denenen <mark data-hl="n">100 araba lastiği</mark> ortalama <mark data-hl="xbar">21819 mil</mark> dayanmış, standart sapma <mark data-hl="s">1295 mil</mark> bulunmuştur. Lastiklerin ortalama dayanma süresinin <mark data-hl="mu0">22000 milden az</mark> olduğu iddiasını α = 0.05 düzeyinde araştırınız (Z<sub>0.05</sub> = 1.645).',
              tasks: [
                {
                  prompt: 'Paydayı (s / √n) ve test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 's / √n', answer: 129.5, tol: 0.2, hl: 's', wrongHint: '1295 / √100 = 129.5.' },
                    { label: 'Test Değeri', answer: -1.40, tol: 0.04, hl: 'xbar', traps: [{ val: 1.40, msg: 'İşarete dikkat! 21819 − 22000 = −181 → Z<sub>H</sub> = −1.40 (eksi).' }], wrongHint: 'Z<sub>H</sub> = (21819 − 22000) / 129.5 = −1.398.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: 'Sol kuyruk kritik sınır −1.645\'tir. −1.40 > −1.645 olduğundan red bölgesine düşmez → H₀ REDDEDİLEMEZ.' },
                  okMsg: 'Doğru! (Not: Çalışma Sorusu 6 da aynı kalıptır: n=30, (9.32−7.49)/(5.66/√30) = 1.77 < 2.756 → H₀ REDDEDİLEMEZ.)',
                  work: 's / √n = 129.5  |  Z = -181 / 129.5 = -1.40 > -1.645 → H₀ REDDEDİLEMEZ'
                }
              ],
              verdict: 'Z<sub>H</sub> = −1.40 > −1.645 → H₀ REDDEDİLEMEZ. Lastik ömrünün 22000 milden az olduğuna dair yeterli kanıt yoktur.'
            }
          },
          {
            tag: 'Karma (1–2/8)',
            title: 'Karma Kontrol: 1/8 ve 2/8 Arasından Hangisi?',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · Örnekleme Dağılımı (Ortalama / Oran)', '2/8 · Tek Örneklem Hipotez Testi'],
              items: [
                { prompt: 'μ = 13, σ² = 2, n = 14 iken örneklem ortalamasının 15\'ten büyük olma olasılığı nedir?', answer: '1/8 · Örnekleme Dağılımı (Ortalama / Oran)', hint: 'Hatırlarsan 1. blokta şöyle demiştik: hipotez testi sormadan düz "ortalama 15\'ten büyük olma olasılığı nedir?" diyorsa (α yoksa) direkt 1. bloğa gidiyoruz.', sheetBox: BOX.f1, zoomImg: IMG.f1 },
                { prompt: 'n = 14, x̄ = 13.3, s² = 0.64 iken μ > 13 iddiasını α = 0.25 ile sınayınız.', answer: '2/8 · Tek Örneklem Hipotez Testi', hint: 'Hatırlarsan 2. blokta konuşmuştuk: tek grup + α var + kitle sapması yok (varyans s² verilmiş, karekökünü alıyoruz!) → 2. blok t testi.', sheetBox: BOX.f2, zoomImg: IMG.f2 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 6 — FORMÜL 3/8: İKİ ÖRNEKLEM HİPOTEZ TESTLERİ
       * Önce 3 alt formülün alternatif örnekleri (3A Z, 3B Sp²+t, 3C Bağımlı D̄), sonra Q10, Q12, Q11, ★Q13, Q14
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
              pointsTitle: '',
              lead: 'Şimdi soruda <strong>iki grup</strong> (A makinesi vs B makinesi, diyet öncesi vs sonrası gibi) var. Kâğıtta yine 3 formül göreceksin — hangisini seçeceğini bulmak için kendine sadece iki soru soruyorsun:',
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> 1 ve 2 numaralı harfler birinci ve ikinci grubu gösterir (ortalamalar, kişi sayıları, sapmalar). S<sub>p</sub>² iki grubun havuzlanmış ortak varyansıdır. En sağdaki D ise aynı kişilerin <em>Önce − Sonra</em> farkı; D̄ bu farkların ortalaması, s<sub>D</sub> de sapması.',
                '<strong>İlk soru: "Aynı kişilerin öncesi–sonrası mı?"</strong> Evetse en sağdaki D̄ formülüne (satır n − 1) gidiyorsun.',
                '<strong>Farklı gruplarsa ikinci soru: "Kitle sapması (σ) biliniyor mu, ya da gruplar kalabalık mı?"</strong> Evetse sol üstteki Z<sub>H</sub>. Değilse (iki küçük grup) 1. bloktan S<sub>p</sub>² bulup buradaki sağ üst t<sub>H</sub> formülüne koyuyorsun (satır n₁ + n₂ − 2).',
                '<strong>Şimdi bu 3 formülün üçünü de kısa alternatif örneklerde görelim, sonra gerçek Çalışma Sorularını sen çöz.</strong>'
              ]
            }
          },
          {
            tag: 'Örnek 3A · İki Bağımsız Z',
            title: 'Örnek 3A — İki Bağımsız Grup Z Testi',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'A bandından <mark data-hl="g1">36 parça, ortalama 52</mark>; B bandından <mark data-hl="g2">36 parça, ortalama 50</mark> ölçülmüştür. Her iki bant için <mark data-hl="sig">kitle sapması σ = 6</mark> biliniyor. α = 0.05 düzeyinde fark var mıdır?',
              steps: [
                {
                  highlights: ['g1', 'g2', 'sig'],
                  text: 'İki ayrı bant (bağımsız) ve kitle σ = 6 biliniyor → 3. bloğun sol üstündeki <strong>İki Bağımsız Z<sub>H</sub></strong> formülü. "Fark var mı" dediği için çift kuyruk (±1.96).'
                },
                {
                  highlights: ['g1', 'g2', 'sig'],
                  showSheet: true,
                  text: 'Paydada σ² = 36 koyup iki grubu toplayarak karekökünü alıyoruz, sonra iki ortalamanın farkını bölüyoruz:',
                  calc: 'Payda = √(36/36 + 36/36) = √2 = 1.4142\nZ   = (52 - 50) / 1.4142 = 1.41',
                  table: 'Z Tablosu (çift kuyruk α = 0.05): İki uca böl → α/2 = 0.025. Tablo içinde 0.5000 − 0.025 = 0.4750\'yi bul → solda 1.9, üstte .06 → sınır ±1.96',
                  verdict: '|1.41| < 1.96 → H₀ REDDEDİLEMEZ. İki bant arasında anlamlı fark yok.'
                }
              ]
            }
          },
          {
            tag: 'Örnek 3B · İki Bağımsız t (Sp²)',
            title: 'Örnek 3B — İki Küçük Grup t Testi (Sp² ile)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '1. grupta <mark data-hl="g1">n₁ = 6, x̄₁ = 20, s₁ = 4</mark>; 2. grupta <mark data-hl="g2">n₂ = 8, x̄₂ = 15, s₂ = 3</mark> bulunmuştur. α = 0.05 düzeyinde ($t_{0.025,\\; 12} = 2.179$) ortalamalar farklı mıdır?',
              steps: [
                {
                  highlights: ['g1', 'g2'],
                  text: 'İki farklı küçük grup ve kitle σ yok → sağ üstteki <strong>t<sub>H</sub></strong> formülü! Önce 1. bloktaki S<sub>p</sub>² formülünden ortak varyansı buluyoruz (az önce Örnek 1D\'de 11.92 bulmuştuk).'
                },
                {
                  highlights: ['g1', 'g2'],
                  showSheet: true,
                  text: 'Şimdi S<sub>p</sub>²\'yi paydadaki kareköke koyup t<sub>H</sub> çıkarıyoruz (serbestlik derecesi sd = 6 + 8 − 2 = 12):',
                  calc: 'Sp²   = (5×16 + 7×9) / 12 = 11.92\nPayda = √(11.92 × (1/6 + 1/8)) = √3.476 = 1.864\nt   = (20 - 15) / 1.864 = 2.68',
                  table: 'Tablo B (t Tablosu): Soldan df = n₁ + n₂ − 2 = 12 satırına in; çift kuyruk olduğu için üstten .025 (veya alttan Güven Düzeyi %95) sütununa git → kesişim 2.179',
                  verdict: '|2.68| > 2.179 → H₀ RED! İki grubun ortalamaları anlamlı biçimde farklıdır.'
                }
              ]
            }
          },
          {
            tag: 'Örnek 3C · Bağımlı D̄ Testi',
            title: 'Örnek 3C — Aynı Kişiler Öncesi–Sonrası (Bağımlı D̄)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'Aynı <mark data-hl="dep">4 öğrencinin</mark> kurs sonrası − öncesi puan farkları <mark data-hl="d">D = {6, 4, 8, 2}</mark> çıkmıştır. α = 0.05 düzeyinde ($t_{0.05,\\; 3} = 2.353$) kurs puanı artırmış mıdır?',
              steps: [
                {
                  highlights: ['dep', 'd'],
                  text: 'Aynı 4 kişi iki kez ölçülmüş → en sağdaki <strong>Bağımlı D̄</strong> formülü! Fark dizisinin ortalamasını (D̄) ve sapmasını (s<sub>D</sub>, payda n − 1 = 3) buluyoruz:'
                },
                {
                  highlights: ['d'],
                  showSheet: true,
                  text: 'Sonra D̄\'yi (s<sub>D</sub> / √n)\'ye bölüp t tablosunda sd = 4 − 1 = 3 satırına bakıyoruz:',
                  calc: 'D̄       = (6 + 4 + 8 + 2) / 4 = 5.0\ns(D)     = √((1 + 1 + 9 + 9) / 3) = √6.667 = 2.582\ns(D)/√n  = 2.582 / √4 = 1.291\nt     = 5.0 / 1.291 = 3.87',
                  table: 'Tablo B (t Tablosu): Soldan df = n − 1 = 3 satırına in; tek kuyruk olduğu için üstten .05 sütununa git → kesişim 2.353',
                  verdict: '3.87 > 2.353 → H₀ RED! Kurs puanı artırmıştır. Şimdi 3. bloktaki gerçek Çalışma Soruları sende!'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 10 · Sen Çöz',
            title: 'Çalışma Sorusu 10 — İki Makine',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n₁', answer: 40 }, { label: 'x̄₁', answer: 82.4 }, { label: 'n₂', answer: 50 }, { label: 'x̄₂', answer: 79.1 }, { label: 'σ', answer: 4.5 }],
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<mark data-hl="g1">1. makineden 40 parça seçiliyor ve ortalama 82.4 mm</mark>; <mark data-hl="g2">2. makineden 50 parça seçiliyor ve ortalama 79.1 mm</mark> bulunuyor. Her iki makine için <mark data-hl="sig">kitle standart sapması σ = 4.5 mm</mark> biliniyor. α = 0.05 düzeyinde (Z<sub>0.025</sub> = 1.96) ortalama uzunluklar arasında fark var mıdır?',
              tasks: [
                {
                  prompt: 'Paydayı ve test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'Payda', answer: 0.9546, tol: 0.01, hl: 'sig', wrongHint: '√(4.5²/40 + 4.5²/50) = √(0.50625 + 0.405) = 0.9546.' },
                    { label: 'Test Değeri', answer: 3.46, tol: 0.05, hl: 'g1', wrongHint: 'Z<sub>H</sub> = (82.4 − 79.1) / 0.9546 = 3.46.' }
                  ],
                  choice: { options: ['H₀ RED (Fark var)', 'H₀ REDDEDİLEMEZ (Fark yok)'], answer: 'H₀ RED (Fark var)', wrongHint: '|3.46| > 1.96 → H₀ RED!' },
                  okMsg: 'Doğru! Z<sub>H</sub> = 3.46 > 1.96 → H₀ RED.',
                  work: 'Payda = √(20.25/40 + 20.25/50) = 0.9546  |  Z = 3.3 / 0.9546 = 3.46 > 1.96 → H₀ RED'
                }
              ],
              verdict: '|Z<sub>H</sub>| = 3.46 > 1.96 → H₀ RED! İki makinenin ortalama uzunlukları arasında anlamlı fark vardır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 12 · Sen Çöz',
            title: 'Çalışma Sorusu 12 — İki Marka Pil',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n₁', answer: 12 }, { label: 'x̄₁', answer: 46.5 }, { label: 's₁', answer: 3.8 }, { label: 'n₂', answer: 15 }, { label: 'x̄₂', answer: 43.2 }, { label: 's₂', answer: 4.4 }],
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: '<mark data-hl="g1">A markasından 12 pilin ortalama ömrü 46.5 saat, standart sapması 3.8 saat</mark>; <mark data-hl="g2">B markasından 15 pilin ortalama ömrü 43.2 saat, standart sapması 4.4 saat</mark> bulunmuştur. α = 0.01 anlamlılık düzeyinde ($t_{0.005,\\; 25} = 2.787$) iki marka pilin ortalama ömürleri arasında fark var mıdır?',
              tasks: [
                {
                  prompt: '1. Adım: Birleştirilmiş varyansı (S<sub>p</sub>²) ve paydadaki karekökü hesapla:',
                  fields: [
                    { label: 'S<sub>p</sub>²', answer: 17.20, tol: 0.08, hl: 'g1', wrongHint: 'S<sub>p</sub>² = (11×3.8² + 14×4.4²) / (12+15−2) = 429.88 / 25 = 17.195.' },
                    { label: 'Payda', answer: 1.606, tol: 0.02, hl: 'g2', wrongHint: '√(S<sub>p</sub>² × (1/12 + 1/15)) = √(17.195 × 0.15) = 1.606.' }
                  ],
                  okMsg: 'Doğru! S<sub>p</sub>² = 17.20, Payda = 1.606.'
                },
                {
                  prompt: '2. Adım: Test değerini hesaplayıp α = 0.01 düzeyinde kararını ver:',
                  fields: [
                    { label: 'Test Değeri', answer: 2.05, tol: 0.04, wrongHint: 't<sub>H</sub> = (46.5 − 43.2) / 1.606 = 2.055.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: '|2.055| < 2.787 → α = 0.01 düzeyinde H₀ REDDEDİLEMEZ.' },
                  okMsg: 'Doğru! α = 0.01 sınırını (2.787) aşamadığı için H₀ reddedilemez.',
                  work: 'Sp² = 17.195  |  Payda = 1.606  |  t = 3.3 / 1.606 = 2.055 < 2.787 → H₀ REDDEDİLEMEZ'
                }
              ],
              verdict: '|t<sub>H</sub>| = 2.055 < 2.787 → H₀ REDDEDİLEMEZ. α = 0.01 düzeyinde iki marka pil arasında anlamlı fark yoktur.'
            }
          },
          {
            tag: 'Çalışma Sorusu 11 · Sen Çöz',
            title: 'Çalışma Sorusu 11 — Yöntem A ve Yöntem B',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n₁', answer: 8 }, { label: 'x̄₁', answer: 72.875 }, { label: 's₁²', answer: 21.268 }, { label: 'n₂', answer: 9 }, { label: 'x̄₂', answer: 66.333 }, { label: 's₂²', answer: 14.25 }],
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'İki farklı eğitim yöntemi ayrı öğrenci gruplarına uygulanmıştır. <mark data-hl="g1">Yöntem A (8 öğrenci): 72, 68, 75, 80, 66, 74, 71, 77</mark> (x̄₁ = 72.875, s₁² = 21.268). <mark data-hl="g2">Yöntem B (9 öğrenci): 65, 70, 63, 72, 60, 68, 66, 64, 69</mark> (x̄₂ = 66.333, s₂² = 14.25). α = 0.05 düzeyinde ($t_{0.05,\\; 15} = 1.753$) Yöntem A ortalamasının daha yüksek olup olmadığını test ediniz.',
              tasks: [
                {
                  prompt: '1. Adım: Birleştirilmiş varyansı (S<sub>p</sub>²) ve paydadaki karekökü hesapla:',
                  fields: [
                    { label: 'S<sub>p</sub>²', answer: 17.53, tol: 0.08, hl: 'g1', wrongHint: 'S<sub>p</sub>² = (7×21.268 + 8×14.25) / (8+9−2) = 262.875 / 15 = 17.525.' },
                    { label: 'Payda', answer: 2.034, tol: 0.03, hl: 'g2', wrongHint: '√(17.525 × (1/8 + 1/9)) = 2.034.' }
                  ],
                  okMsg: 'Doğru! S<sub>p</sub>² = 17.525, Payda = 2.034.'
                },
                {
                  prompt: '2. Adım: Test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'Test Değeri', answer: 3.22, tol: 0.05, wrongHint: 't<sub>H</sub> = (72.875 − 66.333) / 2.034 = 3.216.' }
                  ],
                  choice: { options: ['H₀ RED (Yöntem A yüksek)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Yöntem A yüksek)', wrongHint: '3.22 > 1.753 → H₀ RED.' },
                  okMsg: 'Tam puan!',
                  work: 'Sp² = 17.525  |  Payda = 2.034  |  t = 6.542 / 2.034 = 3.22 > 1.753 → H₀ RED'
                }
              ],
              verdict: 't<sub>H</sub> = 3.22 > 1.753 → H₀ RED! Yöntem A\'nın ortalaması anlamlı düzeyde daha yüksektir.'
            }
          },
          {
            tag: 'Çalışma Sorusu 13 · ★ Derste Çözüldü',
            title: 'Çalışma Sorusu 13 ★ — Diyet Programı',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 8 }, { label: 'α', answer: 0.05 }],
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'Aynı <mark data-hl="dep">8 kişi</mark> bir diyet programından önce ve sonra tartılmıştır (kg). Önce: <code>82, 90, 76, 88, 95, 79, 85, 91</code> · Sonra: <code>78, 86, 75, 83, 90, 80, 81, 85</code>. Farklar (D = Önce − Sonra): <mark data-hl="d">4, 4, 1, 5, 5, −1, 4, 6</mark>. α = 0.05 anlamlılık düzeyinde ($t_{0.05,\\; 7} = 1.895$) diyet programının ağırlığı azaltıp azaltmadığını test ediniz.',
              tasks: [
                {
                  prompt: '1. Adım: Fark dizisinden D̄ ve s<sub>D</sub> değerlerini hesapla:',
                  fields: [
                    { label: 'D̄', answer: 3.5, tol: 0.02, hl: 'd', wrongHint: '(4+4+1+5+5−1+4+6) / 8 = 28 / 8 = 3.5.' },
                    { label: 's<sub>D</sub>', answer: 2.33, tol: 0.04, hl: 'd', wrongHint: 's<sub>D</sub>² = ∑(D<sub>i</sub> − 3.5)² / (8−1) = 38 / 7 = 5.4286 → s<sub>D</sub> = 2.330.' }
                  ],
                  okMsg: 'Doğru! D̄ = 3.5, s<sub>D</sub> = 2.33.'
                },
                {
                  prompt: '2. Adım: Test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'Test Değeri', answer: 4.25, tol: 0.06, wrongHint: 't<sub>H</sub> = D̄ / (s<sub>D</sub> / √n) = 3.5 / (2.33 / √8) = 4.249.' }
                  ],
                  choice: { options: ['H₀ RED (Diyet azalttı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Diyet azalttı)', wrongHint: '4.25 > 1.895 → H₀ RED.' },
                  okMsg: 'Doğru! Derste çözülen 13. soru cepte.',
                  work: 'D̄ = 28/8 = 3.5  |  s(D) = √(38/7) = 2.33  |  t = 3.5 / (2.33/√8) = 4.25 > 1.895 → H₀ RED'
                }
              ],
              verdict: 't<sub>H</sub> = 4.25 > 1.895 → H₀ RED! α = 0.05 düzeyinde diyet programı ağırlığı anlamlı biçimde azaltmıştır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 14 · Sen Çöz',
            title: 'Çalışma Sorusu 14 — Kafein ve Tepki Süresi',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: 'α', answer: 0.01 }],
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'Aynı <mark data-hl="dep">10 gönüllünün</mark> kafeinli ve kafeinsiz tepki süreleri (ms) ölçülmüş; farklar (D = Kafeinsiz − Kafeinli): <mark data-hl="d">12, 5, 8, 4, 15, 5, 9, 7, 3, 15</mark> bulunmuştur. α = 0.01 anlamlılık düzeyinde ($t_{0.005,\\; 9} = 3.250$) kafeinin ortalama tepki süresini değiştirip değiştirmediğini test ediniz.',
              tasks: [
                {
                  prompt: 'Fark ortalaması (D̄), standart sapması (s<sub>D</sub>) ve test değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'D̄', answer: 8.3, tol: 0.02, hl: 'd', wrongHint: '83 / 10 = 8.3.' },
                    { label: 's<sub>D</sub>', answer: 4.40, tol: 0.05, hl: 'd', wrongHint: 's<sub>D</sub>² = 174.1 / 9 = 19.344 → s<sub>D</sub> = 4.398.' },
                    { label: 'Test Değeri', answer: 5.97, tol: 0.08, wrongHint: 't<sub>H</sub> = 8.3 / (4.398 / √10) = 5.968.' }
                  ],
                  choice: { options: ['H₀ RED (Değiştirdi)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Değiştirdi)', wrongHint: '|5.97| > 3.250 → H₀ RED.' },
                  okMsg: 'Kusursuz! (a şıkkı sözel: Aynı 10 kişi iki koşulda ölçüldüğü için veriler bağımlıdır → Bağımlı t-testi.)',
                  work: 'D̄ = 8.3, s(D) = 4.398  |  t = 8.3 / (4.398/√10) = 5.97 > 3.250 → H₀ RED'
                }
              ],
              verdict: '|t<sub>H</sub>| = 5.97 > 3.250 → H₀ RED! Kafein ortalama tepki süresini anlamlı biçimde değiştirmiştir.'
            }
          },
          {
            tag: 'Karma (1–3/8)',
            title: 'Karma Kontrol: 1/8 – 3/8 Arasından Hangisi?',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · Örnekleme Dağılımı / Sp²', '2/8 · Tek Örneklem', '3/8 · İki Örneklem (Z / t / D̄)'],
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
       * BÖLÜM 7 — FORMÜL 4/8: İKİ ORAN TESTİ (Örnek 4A, sonra ★Q15 ve Ek Alıştırma)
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
              pointsTitle: '',
              lead: 'Bu blok çok kısa ve net: elinde yine iki grup var ama bu sefer <strong>ortalama değil, başarı oranı</strong> kıyaslıyorsun (mesela iki ilacın iyileşme oranı). Oran testinde t tablosu yok, <strong>her zaman Z tablosu</strong> kullanıyorsun.',
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> X₁ ve X₂ gruplarda başarılı (iyi gelen) kişi sayısı, n₁ ve n₂ o gruplardaki toplam kişi sayısı. p₁ ve p₂ iki grubun kendi oranı; üst çizgili p̄ ise iki grubu tek havuzda toplayınca çıkan ortak oran.',
                '<strong>Tek tuzak:</strong> Tabloda "36 iyileşti, 14 iyileşmedi" diye ayrı verilirse toplamı (50) kendin çıkar. Ve ortak oranı (p̄) bulurken düz ortalama alma — toplam başarılıyı toplam kişiye böl. Gel alternatif bir örnekte görelim, sonra ★ 15. çalışma sorusu sende.'
              ]
            }
          },
          {
            tag: 'Örnek 4A · İki Oran Z',
            title: 'Örnek 4A — İki İlacın İyileşme Oranı',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">A ilacı: 36 iyileşti, 14 iyileşmedi</mark>. <mark data-hl="g2">B ilacı: 24 iyileşti, 26 iyileşmedi</mark>. α = 0.05 düzeyinde iki ilacın iyileşme oranları arasında <mark data-hl="ask">fark var mıdır?</mark>',
              steps: [
                {
                  highlights: ['g1', 'g2'],
                  text: 'Önce her grubun toplam kişi sayısını ve kendi oranını çıkarıyoruz:',
                  calc: 'A ilacı: X₁ = 36, n₁ = 36 + 14 = 50  → p₁ = 36 / 50 = 0.72\nB ilacı: X₂ = 24, n₂ = 24 + 26 = 50  → p₂ = 24 / 50 = 0.48'
                },
                {
                  highlights: ['g1', 'g2', 'ask'],
                  showSheet: true,
                  text: 'Şimdi toplam iyileşeni (60) toplam kişiye (100) bölüp ortak p̄ = 0.60 buluyoruz, kâğıttaki paydaya koyup Z<sub>H</sub> çıkarıyoruz:',
                  calc: 'p̄     = (36 + 24) / (50 + 50) = 60 / 100 = 0.60\nPayda = √(0.60 × 0.40 × (1/50 + 1/50)) = √0.0096 = 0.0980\nZ   = (0.72 - 0.48) / 0.0980 = 2.45',
                  table: 'Z Tablosu (çift kuyruk α = 0.05): İki uca böl → α/2 = 0.025. Tablo içinde 0.5000 − 0.025 = 0.4750\'yi bul → solda 1.9, üstte .06 → sınır ±1.96',
                  verdict: '|2.45| > 1.96 → H₀ RED! Şimdi gerçek Çalışma Sorusu 15 ★ sende.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 15 · ★ Sen Çöz',
            title: 'Çalışma Sorusu 15 ★ — Uyku Hapı ve Şekerli Hap',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'X₁', answer: 44 }, { label: 'X₂', answer: 81 }, { label: 'α', answer: 0.05 }],
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">Uyku hapı alanlar: 44 iyi geldi, 10 iyi gelmedi</mark>. <mark data-hl="g2">Şekerli hap alanlar: 81 iyi geldi, 35 iyi gelmedi</mark>. Uyku hapları ile şekerli haplar arasında fark olmadığı hipotezini (p₁ = p₂) α = 0.05 düzeyinde (Z<sub>0.025</sub> = 1.96) inceleyiniz.',
              tasks: [
                {
                  prompt: '1. Adım: Ortak oranı (p̄) ve paydadaki karekökü hesapla:',
                  fields: [
                    { label: 'p̄', answer: 0.7353, tol: 0.005, hl: 'g1', wrongHint: 'n₁ = 44+10 = 54, n₂ = 81+35 = 116 → p̄ = (44+81)/(54+116) = 125/170 = 0.7353.' },
                    { label: 'Payda', answer: 0.0727, tol: 0.004, hl: 'g2', wrongHint: '√(0.7353 × 0.2647 × (1/54 + 1/116)) = 0.0727.' }
                  ],
                  okMsg: 'Doğru! p̄ = 0.7353, Payda = 0.0727.'
                },
                {
                  prompt: '2. Adım: Z<sub>H</sub> değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'Z<sub>H</sub>', answer: 1.60, tol: 0.05, wrongHint: 'p₁ = 44/54 = 0.8148, p₂ = 81/116 = 0.6983 → (0.8148 − 0.6983)/0.0727 = 1.603.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ REDDEDİLEMEZ', wrongHint: '|1.60| < 1.96 → H₀ REDDEDİLEMEZ.' },
                  okMsg: 'Harika! 15. çalışma sorusu tam isabet.',
                  work: 'p̄ = 125/170 = 0.7353  |  Payda = 0.0727  |  Z = 0.1165 / 0.0727 = 1.60 < 1.96 → H₀ REDDEDİLEMEZ'
                }
              ],
              verdict: '|Z<sub>H</sub>| = 1.60 < 1.96 → H₀ REDDEDİLEMEZ. Uyku hapı ile şekerli hap arasında anlamlı fark yoktur.'
            }
          },
          {
            tag: 'Ek Alıştırma · Sen Çöz',
            title: 'İki Şubede Müşteri Memnuniyeti',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n₁', answer: 60 }, { label: 'X₁', answer: 42 }, { label: 'n₂', answer: 40 }, { label: 'X₂', answer: 18 }],
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: '<mark data-hl="g1">1. şubede 60 müşteriden 42\'si</mark>, <mark data-hl="g2">2. şubede 40 müşteriden 18\'i</mark> hizmetten memnun kalmıştır. α = 0.05 anlamlılık düzeyinde (Z<sub>0.025</sub> = 1.96) iki şubenin memnuniyet oranları farklı mıdır?',
              tasks: [
                {
                  prompt: 'Ortak oranı (p̄) ve Z<sub>H</sub> değerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'p̄', answer: 0.6, tol: 0.01, hl: 'g1', traps: [{ val: 0.575, msg: 'Basit ortalama alma! p̄ = (42+18)/(60+40) = 0.60.' }], wrongHint: 'p̄ = (42 + 18) / (60 + 40) = 0.60.' },
                    { label: 'Z<sub>H</sub>', answer: 2.5, tol: 0.04, hl: 'g2', wrongHint: 'Payda = √(0.6×0.4×(1/60+1/40)) = 0.10 → Z<sub>H</sub> = (0.70 − 0.45) / 0.10 = 2.50.' }
                  ],
                  choice: { options: ['H₀ RED', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED', wrongHint: '|2.50| > 1.96 → H₀ RED.' },
                  okMsg: 'Tam isabet!',
                  work: 'p̄ = 0.60  |  Payda = 0.10  |  Z = 0.25 / 0.10 = 2.50 > 1.96 → H₀ RED'
                }
              ],
              verdict: '|Z<sub>H</sub>| = 2.50 > 1.96 → H₀ RED!'
            }
          },
          {
            tag: 'Karma (1–4/8)',
            title: 'Karma Kontrol: Tüm Hipotez Testleri (1/8 – 4/8)',
            visual: 'mat-match',
            matchQuiz: {
              mode: 'match',
              options: ['1/8 · Örnekleme Dağılımı', '2/8 · Tek Örneklem', '3/8 · İki Örneklem Ort.', '4/8 · İki Oran (p̄)'],
              items: [
                { prompt: 'Uyku hapı (44/54) ile şekerli hap (81/116) iyileşme oranları arasında fark var mı?', answer: '4/8 · İki Oran (p̄)', hint: 'Hatırlarsan 4. blokta şöyle demiştik: ortalama değil de iki grubun başarı oranı kıyaslanıyorsa ortak p̄ çıkarıp Z tablosuna gidiyoruz (4. blok).', sheetBox: BOX.f4, zoomImg: IMG.f4 },
                { prompt: 'A pil (n₁=12, x̄₁=46.5, s₁=3.8) ile B pil (n₂=15, x̄₂=43.2, s₂=4.4) ömürleri farklı mı?', answer: '3/8 · İki Örneklem Ort.', hint: 'Hatırlarsan 3. blokta konuşmuştuk: iki küçük bağımsız grup + kitle sapması yok → önce 1. bloktan S<sub>p</sub>², sonra 3. blok sağ üst t testi.', sheetBox: BOX.f3, zoomImg: IMG.f3 },
                { prompt: '5 sigaradaki katran ölçümlerinin ortalaması 14.0\'ten farklı mı?', answer: '2/8 · Tek Örneklem', hint: 'Hatırlarsan 2. blokta demiştik: tek grup + ham veri listesi + kitle sapması yok → önce x̄ ve s bulup 2. blok t testi yapıyoruz.', sheetBox: BOX.f2, zoomImg: IMG.f2 }
              ]
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 8 — FORMÜL 5/8: KORELASYON (Örnek 5A, sonra ★Q16, Q24, Q22, Q19)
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
              pointsTitle: '',
              lead: 'Hipotez testleri bitti! Şimdi kâğıdın <strong>ikinci yarısına (5, 6, 7 ve 8. bloklar)</strong> geçiyoruz ve güzel haber şu: bu 4 blok tek bir zincir. İlk bulduğun 3 temel sayı (S<sub>xx</sub>, S<sub>yy</sub>, S<sub>xy</sub>) bundan sonraki bütün blokları taşıyacak.',
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> n elindeki ikili veri sayısı. ∑ işareti "hepsini topla" demek. S<sub>xx</sub> ve S<sub>yy</sub> değişkenlerin kendi yayılımı, S<sub>xy</sub> ikisinin birlikte hareketi. r korelasyon gücü, R² açıklama yüzdesi, t<sub>r</sub> de "bu ilişki tesadüf mü?" testi.',
                '<strong>Kendini nasıl kontrol edersin?</strong> S<sub>xx</sub> ve S<sub>yy</sub> asla eksi çıkmaz; sadece S<sub>xy</sub> eksi çıkabilir. Korelasyon r de her zaman −1 ile +1 arasında kalır.',
                '<strong>Anlamlılık testinde tek detay:</strong> Korelasyonun t testinde serbestlik derecesi n − 1 değil, <strong>n − 2</strong>\'dir. Önce küçük bir 5 verilik örnekte görelim, sonra ★ 16, 24, 22 ve 19. çalışma soruları sende.'
              ]
            }
          },
          {
            tag: 'Örnek 5A · Korelasyon Zinciri',
            title: 'Örnek 5A — Kareler Toplamı ve Korelasyon',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: 'Elimizde <mark data-hl="n">n = 5</mark> çift veri ve toplamlar var: <mark data-hl="sums">∑X = 15, ∑Y = 25, ∑X² = 55, ∑Y² = 145, ∑XY = 88</mark>. <mark data-hl="ask">Korelasyon r, R² ve anlamlılık testi t<sub>r</sub></mark> ($t_{0.025,\\; 3} = 3.182$) değerlerini bulalım.',
              steps: [
                {
                  highlights: ['n', 'sums'],
                  showSheet: true,
                  text: 'Önce 5. bloğun en üstünden S<sub>xx</sub>, S<sub>yy</sub> ve S<sub>xy</sub> çıkarıyoruz:',
                  calc: 'Sxx = 55  - 15²/5      = 55  - 45  = 10\nSyy = 145 - 25²/5      = 145 - 125 = 20\nSxy = 88  - (15×25)/5  = 88  - 75  = 13'
                },
                {
                  highlights: ['ask'],
                  text: 'Sonra bu 3 sayıyı r formülüne koyup karesini (R²) alıyoruz, ardından sd = 5 − 2 = 3 ile t<sub>r</sub> buluyoruz:',
                  calc: 'r   = 13 / √(10 × 20) = 13 / 14.142 = 0.9192\nR²  = 0.9192² = 0.8450 (%84.5)\nt(r) = 0.9192 × √(3 / (1 - 0.8450)) = 4.044',
                  table: 'Tablo B (t Tablosu): Soldan df = n − 2 = 3 satırına in, çift kuyruk için üstten .025 (alttan %95) sütununa git → kesişim 3.182',
                  verdict: '4.044 > 3.182 → H₀ RED! (Bu 4.044 aklında kalsın, 7 ve 8. blokta karşımıza çıkacak.) Şimdi ★ 16. çalışma sorusu sende!'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 16 · ★ Sen Çöz',
            title: 'Çalışma Sorusu 16 ★ — Sertlik ve Dayanıklılık',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: '∑X', answer: 70 }, { label: '∑Y', answer: 90 }, { label: '∑X²', answer: 514 }, { label: '∑Y²', answer: 852 }, { label: '∑XY', answer: 660 }],
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 10</mark> ölçüm: X = <code>7,9,5,8,6,9,7,4,8,7</code>, Y = <code>10,12,6,9,8,11,10,5,10,9</code>. Toplamlar: <mark data-hl="sums">∑X = 70, ∑Y = 90, ∑X² = 514, ∑Y² = 852, ∑XY = 660</mark>. a) Korelasyon katsayısını bulunuz. b) %95 güvenle anlamlı mıdır? ($t_{0.025,\\; 8} = 2.306$)',
              tasks: [
                {
                  prompt: '1. Adım: S<sub>xx</sub>, S<sub>yy</sub> ve S<sub>xy</sub> değerlerini hesapla:',
                  fields: [
                    { label: 'S<sub>xx</sub>', answer: 24, tol: 0.1, hl: 'sums', wrongHint: '514 − 70²/10 = 514 − 490 = 24.' },
                    { label: 'S<sub>yy</sub>', answer: 42, tol: 0.1, hl: 'sums', wrongHint: '852 − 90²/10 = 852 − 810 = 42.' },
                    { label: 'S<sub>xy</sub>', answer: 30, tol: 0.1, hl: 'sums', wrongHint: '660 − (70×90)/10 = 660 − 630 = 30.' }
                  ],
                  okMsg: 'Üçü de tertemiz tam sayı: 24, 42, 30!'
                },
                {
                  prompt: '2. Adım: r ve t<sub>r</sub> değerlerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'r', answer: 0.9449, tol: 0.015, wrongHint: '30 / √(24×42) = 30 / 31.749 = 0.9449.' },
                    { label: 't<sub>r</sub>', answer: 8.165, tol: 0.1, wrongHint: '0.9449 × √(8 / (1 − 0.8929)) = 8.165.' }
                  ],
                  choice: { options: ['H₀ RED (Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Anlamlı)', wrongHint: '8.165 > 2.306 → H₀ RED.' },
                  okMsg: 'Derste çözülen 16. soru tam puan! (R² = %89.3.)',
                  work: 'Sxx=24, Syy=42, Sxy=30  |  r = 0.9449 (R²=%89.3)  |  t(r) = 8.165 > 2.306 → H₀ RED'
                }
              ],
              verdict: 'r = 0.9449, t<sub>r</sub> = 8.165 > 2.306 → H₀ RED! Çok güçlü pozitif anlamlı ilişki vardır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 24 (a & c) · Sen Çöz',
            title: 'Çalışma Sorusu 24 — Akaryakıt Satışı',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: '∑x', answer: -50 }, { label: '∑x²', answer: 626 }, { label: '∑y', answer: 222 }, { label: '∑y²', answer: 6432 }, { label: '∑xy', answer: -1743 }],
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: 'Günlük ortalama sıcaklık (X) ve gaz satışı (Y) için <mark data-hl="n">n = 10</mark> gün ölçülmüş ve şu toplamlar elde edilmiştir: <mark data-hl="sums">∑x = −50, ∑x² = 626, ∑y = 222, ∑y² = 6432, ∑xy = −1743</mark>. S<sub>xx</sub>, S<sub>yy</sub>, S<sub>xy</sub>, korelasyon katsayısı r ve belirlilik katsayısı R² değerlerini bulunuz.',
              tasks: [
                {
                  prompt: '1. Adım: S<sub>xx</sub>, S<sub>yy</sub> ve S<sub>xy</sub> değerlerini hesapla:',
                  fields: [
                    { label: 'S<sub>xx</sub>', answer: 376, tol: 0.2, hl: 'sums', wrongHint: 'S<sub>xx</sub> = 626 − (−50)²/10 = 626 − 250 = 376.' },
                    { label: 'S<sub>yy</sub>', answer: 1503.6, tol: 0.5, hl: 'sums', wrongHint: 'S<sub>yy</sub> = 6432 − 222²/10 = 6432 − 4928.4 = 1503.6.' },
                    { label: 'S<sub>xy</sub>', answer: -633, tol: 0.5, hl: 'sums', traps: [{ val: -2853, msg: 'İşaret tuzağı! −1743 − (−50×222)/10 = −1743 − (−1110) = −1743 + 1110 = −633.' }], wrongHint: 'S<sub>xy</sub> = −1743 − (−50×222)/10 = −1743 + 1110 = −633.' }
                  ],
                  okMsg: 'Doğru! S<sub>xx</sub> = 376, S<sub>yy</sub> = 1503.6, S<sub>xy</sub> = −633.'
                },
                {
                  prompt: '2. Adım: r ve R² değerlerini hesapla:',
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
              parseFields: [{ label: 'n', answer: 8 }, { label: '∑X', answer: 48 }, { label: '∑Y', answer: 40 }, { label: '∑X²', answer: 336 }, { label: '∑Y²', answer: 252 }, { label: '∑XY', answer: 285 }],
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 8</mark> öğrencinin Matematik (X) ve İstatistik (Y) notlarından şu toplamlar bulunmuştur: <mark data-hl="sums">∑X = 48, ∑Y = 40, ∑X² = 336, ∑Y² = 252, ∑XY = 285</mark>. Korelasyon katsayısını bulup α = 0.05 düzeyinde anlamlılığını test ediniz ($t_{0.025,\\; 6} = 2.447$).',
              tasks: [
                {
                  prompt: '1. Adım: S<sub>xx</sub>, S<sub>yy</sub> ve S<sub>xy</sub> değerlerini hesapla:',
                  fields: [
                    { label: 'S<sub>xx</sub>', answer: 48, tol: 0.1, hl: 'sums', wrongHint: '336 − 48²/8 = 336 − 288 = 48.' },
                    { label: 'S<sub>yy</sub>', answer: 52, tol: 0.1, hl: 'sums', wrongHint: '252 − 40²/8 = 252 − 200 = 52.' },
                    { label: 'S<sub>xy</sub>', answer: 45, tol: 0.1, hl: 'sums', wrongHint: '285 − (48×40)/8 = 285 − 240 = 45.' }
                  ],
                  okMsg: 'Doğru! S<sub>xx</sub> = 48, S<sub>yy</sub> = 52, S<sub>xy</sub> = 45.'
                },
                {
                  prompt: '2. Adım: r ve t<sub>r</sub> değerlerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'r', answer: 0.9007, tol: 0.015, wrongHint: 'r = 45 / √(48×52) = 45 / 49.96 = 0.9007.' },
                    { label: 't<sub>r</sub>', answer: 5.08, tol: 0.08, wrongHint: 't<sub>r</sub> = 0.9007 × √(6 / (1 − 0.8113)) = 5.079.' }
                  ],
                  choice: { options: ['H₀ RED (Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Anlamlı)', wrongHint: '5.08 > 2.447 → H₀ RED.' },
                  okMsg: 'Tam puan! R² = 0.811 (%81.1).',
                  work: 'Sxx=48, Syy=52, Sxy=45  |  r = 0.9007, R² = 0.811  |  t(r) = 5.08 > 2.447 → H₀ RED'
                }
              ],
              verdict: 'r = 0.901, R² = %81.1, t<sub>r</sub> = 5.08 > 2.447 → H₀ RED! İlişki anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 19 (a) · Sen Çöz',
            title: 'Çalışma Sorusu 19 — Kayın Tomrukları',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: 'S<sub>xx</sub>', answer: 5690 }, { label: 'S<sub>yy</sub>', answer: 22406.1 }, { label: 'S<sub>xy</sub>', answer: 10923 }],
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: '<mark data-hl="n">n = 10</mark> kayın tomruğunun kalınlık (X) ve buharlaştırma süresi (Y) ölçümlerinden <mark data-hl="ss">S<sub>xx</sub> = 5690, S<sub>yy</sub> = 22406.1, S<sub>xy</sub> = 10923</mark> bulunmuştur. Korelasyon katsayısını hesaplayıp α = 0.05 düzeyinde anlamlılığını test ediniz ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: 'r ve t<sub>r</sub> değerlerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'r', answer: 0.9674, tol: 0.015, hl: 'ss', wrongHint: 'r = 10923 / √(5690 × 22406.1) = 0.9674.' },
                    { label: 't<sub>r</sub>', answer: 10.80, tol: 0.15, wrongHint: 't<sub>r</sub> = 0.9674 × √(8 / (1 − 0.9358)) = 10.803.' }
                  ],
                  choice: { options: ['H₀ RED (Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Anlamlı)', wrongHint: '10.80 > 2.306 → H₀ RED.' },
                  okMsg: 'Kusursuz!',
                  work: 'r = 0.9674 (R² = %93.6)  |  t(r) = 10.80 > 2.306 → H₀ RED'
                }
              ],
              verdict: 'r = 0.9674, t<sub>r</sub> = 10.80 > 2.306 → H₀ RED! Kalınlık ile buharlaşma süresi arasında çok güçlü anlamlı ilişki vardır.'
            }
          }
        ]
      },

      /* =====================================================================
       * BÖLÜM 9 — FORMÜL 6/8: REGRESYON DENKLEMİ (Örnek 6A, sonra ★Q17-a, Q18/24, Q22, Q23)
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
              pointsTitle: '',
              lead: 'Bu blok kâğıdın en rahat bloğu! 5. blokta S<sub>xx</sub> ve S<sub>xy</sub>\'yi zaten buldun. Şimdi hoca "regresyon denklemini kur ve şu X için Y\'yi tahmin et" diyor — toplam iki satır işlem:',
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> X bildiğimiz değişken, Y tahmin edeceğimiz değişken, şapkalı Ŷ de doğrumuzun ürettiği tahmin. Kâğıtta B (veya β̂₁) doğrunun eğimi, A (veya β̂₀) y-eksenini kestiği sabit sayı, x̄ ve ȳ de ortalamalar.',
                '<strong>Sıra hep aynı:</strong> Önce S<sub>xy</sub>\'yi S<sub>xx</sub>\'e bölüp eğimi (B) buluyorsun. Sonra ȳ\'den B çarpı x̄ çıkarıp kesişimi (A) buluyorsun. Denkleme X = x̄ koyunca tam ȳ çıkıyorsa işlemin %100 doğrudur. Önce 5 verilik örneğimizde görelim, sonra ★ 17-a ve diğerleri sende.'
              ]
            }
          },
          {
            tag: 'Örnek 6A · Regresyon & Tahmin',
            title: 'Örnek 6A — Eğim (B), Kesişim (A) ve Tahmin',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: 'Az önceki 5 verilik örnekten <mark data-hl="ss">S<sub>xx</sub> = 10, S<sub>xy</sub> = 13</mark> ve <mark data-hl="means">x̄ = 3, ȳ = 5</mark> elimizde. <mark data-hl="ask">Regresyon denklemini kurup X = 6 için tahmin yapalım.</mark>',
              steps: [
                {
                  highlights: ['ss', 'means'],
                  showSheet: true,
                  text: 'Önce eğim B = 13 / 10 = 1.30, sonra kesişim A = 5 − 1.30 × 3 = 1.10:',
                  calc: 'B = 13 / 10 = 1.30\nA = 5 - 1.30 × 3 = 1.10\nDenklem: Ŷ = 1.10 + 1.30X'
                },
                {
                  highlights: ['ask'],
                  text: 'X = 6 koyunca 8.90 çıkıyor. Yorum: "X bir birim artınca Y ortalama 1.30 birim artar." Şimdi gerçek Çalışma Sorusu 17-a ★ sende!',
                  calc: 'Ŷ(6) = 1.10 + 1.30 × 6 = 8.90',
                  verdict: 'Ŷ = 1.10 + 1.30X · Ŷ(6) = 8.90.'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 17-a · ★ Sen Çöz',
            title: 'Çalışma Sorusu 17-a ★ — Sertlik ve Dayanıklılık',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'S<sub>xx</sub>', answer: 24 }, { label: 'S<sub>xy</sub>', answer: 30 }, { label: 'x̄', answer: 7 }, { label: 'ȳ', answer: 9 }, { label: 'X', answer: 10 }],
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: '16. sorudan <mark data-hl="ss">S<sub>xx</sub> = 24, S<sub>xy</sub> = 30</mark> ve <mark data-hl="means">x̄ = 7, ȳ = 9</mark> elde edilmişti. Regresyon denklemini bulup <mark data-hl="ask">x = 10</mark> için y değerini tahmin ediniz.',
              tasks: [
                {
                  prompt: 'B, A ve Ŷ(10) değerlerini hesapla:',
                  fields: [
                    { label: 'B', answer: 1.25, tol: 0.01, hl: 'ss', wrongHint: 'B = S<sub>xy</sub> / S<sub>xx</sub> = 30 / 24 = 1.25.' },
                    { label: 'A', answer: 0.25, tol: 0.01, hl: 'means', wrongHint: 'A = ȳ − B·x̄ = 9 − 1.25 × 7 = 0.25.' },
                    { label: 'Ŷ(10)', answer: 12.75, tol: 0.05, hl: 'ask', wrongHint: '0.25 + 1.25 × 10 = 12.75.' }
                  ],
                  okMsg: 'Tam isabet! (x = 5 için de 0.25 + 1.25×5 = 6.50 çıkar.)',
                  work: 'B = 1.25, A = 0.25  |  Ŷ = 0.25 + 1.25X  |  Ŷ(10) = 12.75, Ŷ(5) = 6.50'
                }
              ],
              verdict: 'Ŷ = 0.25 + 1.25X · Ŷ(10) = 12.75 · Ŷ(5) = 6.50.'
            }
          },
          {
            tag: 'Çalışma Sorusu 18 & 24 (b, d) · Sen Çöz',
            title: 'Çalışma Sorusu 18 & 24 — Akaryakıt Tahmini',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'S<sub>xx</sub>', answer: 376 }, { label: 'S<sub>xy</sub>', answer: -633 }, { label: 'x̄', answer: -5 }, { label: 'ȳ', answer: 22.2 }, { label: 'X', answer: -5 }],
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: 'Akaryakıt verilerinden <mark data-hl="ss">S<sub>xx</sub> = 376, S<sub>xy</sub> = −633</mark> ve <mark data-hl="means">x̄ = −5, ȳ = 22.2</mark> bulunmuştur. Regresyon denklemini kurup ortalama sıcaklığın <mark data-hl="pred">X = −5°C</mark> olduğu gün için gaz satışını tahmin ediniz.',
              tasks: [
                {
                  prompt: '1. Adım: Eğim (B) ve kesişim (A) katsayılarını hesapla:',
                  fields: [
                    { label: 'B', answer: -1.6835, tol: 0.02, hl: 'ss', wrongHint: 'B = S<sub>xy</sub> / S<sub>xx</sub> = −633 / 376 = −1.6835.' },
                    { label: 'A', answer: 13.78, tol: 0.06, hl: 'means', wrongHint: 'A = ȳ − B·x̄ = 22.2 − (−1.6835)(−5) = 22.2 − 8.4175 = 13.782.' }
                  ],
                  okMsg: 'Doğru! Ŷ = 13.78 − 1.6835X.'
                },
                {
                  prompt: '2. Adım: X = −5 için tahmini gaz satışını hesapla:',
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
              parseFields: [{ label: 'S<sub>xx</sub>', answer: 48 }, { label: 'S<sub>xy</sub>', answer: 45 }, { label: 'x̄', answer: 6 }, { label: 'ȳ', answer: 5 }, { label: 'X', answer: 9 }],
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: 'Matematik (X) ve İstatistik (Y) verilerinden <mark data-hl="ss">S<sub>xx</sub> = 48, S<sub>xy</sub> = 45</mark> ve <mark data-hl="means">x̄ = 6, ȳ = 5</mark> bulunmuştur. Regresyon denklemini kurup Matematik notu <mark data-hl="pred">X = 9</mark> olan öğrencinin İstatistik notunu tahmin ediniz.',
              tasks: [
                {
                  prompt: 'B, A ve Ŷ(9) değerlerini hesapla:',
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
              parseFields: [{ label: 'n', answer: 9 }, { label: 'S<sub>xx</sub>', answer: 19.26 }, { label: 'S<sub>xy</sub>', answer: -121.8 }, { label: 'x̄', answer: 5 }, { label: 'ȳ', answer: 121.556 }, { label: 'X', answer: 8.2 }],
              sheetBox: BOX.f6,
              zoomImg: IMG.f6,
              question: 'n = 9 günlük yağmur (X) ve hava kirliliği (Y) verisinden <mark data-hl="ss">S<sub>xx</sub> = 19.26, S<sub>xy</sub> = −121.8</mark> ve <mark data-hl="means">x̄ = 5.0, ȳ = 121.556</mark> bulunmuştur. Regresyon denklemini kurup yağmur miktarı <mark data-hl="pred">X = 8.2</mark> olduğunda parçacık miktarını tahmin ediniz.',
              tasks: [
                {
                  prompt: 'B, A ve Ŷ(8.2) değerlerini hesapla:',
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
       * BÖLÜM 10 — FORMÜL 7/8: ANOVA & F TESTİ (Örnek 7A, sonra ★Q17-b/c, ★Q25, Q20, Q21)
       * ===================================================================== */
      {
        lessonId: 'mat105-4-2',
        shortTitle: 'Formül 7/8',
        moduleLabel: 'ANOVA & F Testi',
        scenes: [
          {
            tag: 'Formül 7/8',
            title: '7. Blok — ANOVA Tablosu ve F Testi (İyi / Kötü = F)',
            visual: 'mat-intro',
            intro: {
              name: '7. Blok: ANOVA & F Testi',
              pointsTitle: '',
              lead: '6. blokta bir doğru çizdin. Şimdi tek bir soru soruyoruz: <strong>"Bu doğru gerçekten işe yarıyor mu, yoksa çöp mü?"</strong> ANOVA tablosunun yaptığı tek şey verideki toplam oynaklığı <strong>İyi (doğrunun açıkladığı)</strong> ve <strong>Kötü (hata)</strong> diye ikiye ayırıp sonunda <strong>İyi / Kötü = F</strong> bulmak!',
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              points: [
                '<strong>1. Sütun (Kareler Toplamı = SS):</strong> En alttaki <strong>Toplam (SST)</strong> zaten 5. bloktaki S<sub>yy</sub>\'dir. Bunun <strong>İyi (Regresyon = SSR)</strong> kısmı B çarpı S<sub>xy</sub>, geriye kalanı da <strong>Kötü (Hata = SSE)</strong> = Toplam − İyi.',
                '<strong>2. Sütun (Serbestlik Derecesi = df):</strong> Her satırın böleni hep sabit: İyi satırı hep <strong>1</strong>, Kötü (Hata) satırı hep <strong>n − 2</strong>, Toplam satırı <strong>n − 1</strong>.',
                '<strong>3. Sütun (Ortalama = MS):</strong> 1. sütundaki sayıyı hemen yanındaki 2. sütuna (df\'ye) bölüyorsun — hepsi bu! İyi\'yi 1\'e bölünce <strong>MSR</strong> (değişmiyor bile!), Kötü\'yü n − 2\'ye bölünce <strong>MSE</strong> (ortalama hata) çıkar.',
                '<strong>4. Sütun (F) ve Karar:</strong> Son adımda <strong>İyi / Kötü</strong> yapıyorsun (MSR / MSE = F). F tablosundaki (üstten 1, soldan n − 2) sayıdan büyükse <strong>Model işe yarıyor (H₀ RED)!</strong> Birden fazla modelde de en yüksek R² (İyi / Toplam) olan kazanır.'
              ]
            }
          },
          {
            tag: 'Örnek 7A · ANOVA Tablosu',
            title: 'Örnek 7A — ANOVA Tablosu (Adım Adım 3 Sütun)',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '5 verilik örneğimizden <mark data-hl="n">n = 5</mark>, <mark data-hl="ss">S<sub>xx</sub> = 10, S<sub>yy</sub> = 20, S<sub>xy</sub> = 13, B = 1.30</mark>. <mark data-hl="ask">ANOVA tablosunu kurup modeli test edelim</mark> ($F_{0.05;\\; 1,\\; 3} = 10.13$).',
              steps: [
                {
                  highlights: ['ss'],
                  showSheet: true,
                  text: '<strong>1. Sütun (Toplam, İyi, Kötü):</strong> Toplam oynaklık zaten 5. bloktaki S<sub>yy</sub> = 20. Doğrumuzun açıkladığı <strong>İyi kısım</strong> 1.30 çarpı 13 = 16.9. Geriye kalan 3.10 da <strong>Kötü (Hata)</strong>:',
                  calc: 'Toplam (SST) = Syy = 20.0\nİyi    (SSR) = B × Sxy = 1.30 × 13 = 16.9\nKötü   (SSE) = 20.0 - 16.9 = 3.10'
                },
                {
                  highlights: ['n'],
                  text: '<strong>2. ve 3. Sütun (Her satırı kendi df\'sine böl):</strong> İyi satırının df\'si hep 1, Kötü satırının df\'si hep n − 2 = 3. Soldaki sayıları yanındaki df\'ye bölüp ortalamaları (MSR ve MSE) çıkarıyoruz:',
                  calc: 'İyi  ortalaması (MSR) = 16.9 / 1 = 16.9\nKötü ortalaması (MSE) = 3.10 / 3 = 1.0333'
                },
                {
                  highlights: ['ask'],
                  text: '<strong>4. Sütun (İyi / Kötü = F) ve Karar:</strong> İyi ortalamayı Kötü ortalamaya bölüyoruz: 16.35 geldi. F tablosundaki 10.13\'ten büyük → <strong>Model işe yarıyor (H₀ RED)!</strong> (Bak 5A\'daki 4.044\'ün karesi tam 16.35!)',
                  calc: 'F = MSR / MSE = 16.9 / 1.0333 = 16.35',
                  table: 'F Tablosu (α = 0.05): Üstten v₁ = 1 (Pay / Regresyon) sütununu tut, soldan v₂ = n − 2 = 3 (Payda / Hata) satırına in → kesişim 10.13',
                  verdict: '16.35 > 10.13 → H₀ RED! Model anlamlıdır. Şimdi ★ 17-b/c ve ★ 25 sende!'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 17-b/c · ★ Sen Çöz',
            title: 'Çalışma Sorusu 17-b/c ★ — Sertlik ve Dayanıklılık ANOVA',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: 'S<sub>xx</sub>', answer: 24 }, { label: 'S<sub>yy</sub>', answer: 42 }, { label: 'S<sub>xy</sub>', answer: 30 }, { label: 'B', answer: 1.25 }],
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '16–17. soru verisinden <mark data-hl="n">n = 10</mark>, <mark data-hl="ss">S<sub>xx</sub> = 24, S<sub>yy</sub> = 42, S<sub>xy</sub> = 30, B = 1.25</mark>. ANOVA tablosunu kurup modelin anlamlılığını test ediniz ($F_{0.05;\\; 1,\\; 8} = 5.32$).',
              tasks: [
                {
                  prompt: 'SSR, SSE, MSE ve F değerlerini hesaplayıp kararını ver:',
                  fields: [
                    { label: 'SSR', answer: 37.5, tol: 0.1, hl: 'ss', wrongHint: 'SSR = B × S<sub>xy</sub> = 1.25 × 30 = 37.5.' },
                    { label: 'SSE', answer: 4.5, tol: 0.1, hl: 'ss', wrongHint: 'SSE = S<sub>yy</sub> − SSR = 42 − 37.5 = 4.5.' },
                    { label: 'MSE', answer: 0.5625, tol: 0.01, hl: 'n', wrongHint: 'MSE = 4.5 / (10−2) = 0.5625.' },
                    { label: 'F', answer: 66.67, tol: 0.15, wrongHint: 'F = 37.5 / 0.5625 = 66.67.' }
                  ],
                  choice: { options: ['H₀ RED (Model Anlamlı)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Model Anlamlı)', wrongHint: '66.67 > 5.32 → H₀ RED!' },
                  okMsg: 'Derste çözülen 17-b/c tam puan! (8.165² = 66.67 ✓)',
                  work: 'SST = 42, SSR = 37.5, SSE = 4.5, MSE = 0.5625  |  F = 66.67 > 5.32 → H₀ RED'
                }
              ],
              verdict: 'F = 66.67 > 5.32 → H₀ RED! Model anlamlıdır; R² = 37.5/42 = %89.3.'
            }
          },
          {
            tag: 'Çalışma Sorusu 25 · ★ Sen Çöz',
            title: 'Çalışma Sorusu 25 ★ — Model Seçimi ve Eksik ANOVA',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: 'SSR', answer: 37.5 }, { label: 'SST', answer: 42 }],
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
                    { label: 'df<sub>hata</sub>', answer: 8, tol: 0.01, hl: 'n', wrongHint: 'df<sub>hata</sub> = n − 2 = 10 − 2 = 8.' },
                    { label: 'SSE', answer: 4.5, tol: 0.05, hl: 'ss', wrongHint: 'SSE = SST − SSR = 42 − 37.5 = 4.5.' },
                    { label: 'MSE', answer: 0.5625, tol: 0.01, hl: 'ss', wrongHint: 'MSE = SSE / df<sub>hata</sub> = 4.5 / 8 = 0.5625.' },
                    { label: 'F', answer: 66.67, tol: 0.15, wrongHint: 'F = MSR / MSE = 37.5 / 0.5625 = 66.67.' }
                  ],
                  choice: { options: ['H₀ RED (Model Geçerli)', 'H₀ REDDEDİLEMEZ'], answer: 'H₀ RED (Model Geçerli)', wrongHint: '66.67 > 5.32 → H₀ RED! Model geçerlidir.' },
                  okMsg: '25. soru eksiksiz bitti!',
                  work: 'df(hata) = 8, SSE = 4.5, MSE = 0.5625, F = 66.67 > 5.32 → H₀ RED'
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
              parseFields: [{ label: 'n', answer: 12 }, { label: 'S<sub>xx</sub>', answer: 37500 }, { label: 'S<sub>yy</sub>', answer: 513.12 }, { label: 'S<sub>xy</sub>', answer: 4370 }],
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<mark data-hl="n">n = 12</mark> ölçüm için <mark data-hl="ss">S<sub>xx</sub> = 37500, S<sub>yy</sub> = 513.12, S<sub>xy</sub> = 4370</mark> bulunmuştur. ANOVA tablosunu kurup modelin anlamlılığını α = 0.05 düzeyinde test ediniz ($F_{0.05;\\; 1,\\; 10} = 4.96$).',
              tasks: [
                {
                  prompt: 'ANOVA değerlerini (SSR, SSE, MSE, F) hesaplayıp kararını ver:',
                  fields: [
                    { label: 'SSR', answer: 509.25, tol: 0.4, hl: 'ss', wrongHint: 'SSR = S<sub>xy</sub>² / S<sub>xx</sub> = 4370² / 37500 = 509.25.' },
                    { label: 'SSE', answer: 3.87, tol: 0.1, hl: 'ss', wrongHint: 'SSE = S<sub>yy</sub> − SSR = 513.12 − 509.25 = 3.87.' },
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
              parseFields: [{ label: 'n', answer: 14 }, { label: 'S<sub>xx</sub>', answer: 114 }, { label: 'S<sub>yy</sub>', answer: 27459.43 }, { label: 'S<sub>xy</sub>', answer: 1758 }],
              sheetBox: BOX.f7,
              zoomImg: IMG.f7,
              question: '<mark data-hl="n">n = 14</mark> temsilci için <mark data-hl="ss">S<sub>xx</sub> = 114, S<sub>yy</sub> = 27459.43, S<sub>xy</sub> = 1758</mark> bulunmuştur. ANOVA tablosunu kurup modelin anlamlılığını α = 0.05 düzeyinde test ediniz ($F_{0.05;\\; 1,\\; 12} = 4.75$).',
              tasks: [
                {
                  prompt: 'SSR, SSE, MSE ve F değerlerini hesaplayıp kararını ver:',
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
       * BÖLÜM 11 — FORMÜL 8/8: KATSAYI t-TESTİ & %95 GA (Örnek 8A, sonra ★Q17-d/e, Q18, Q19-b, Q22)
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
              pointsTitle: '',
              lead: 'Geldik kâğıdın en son bloğuna! 7. blokta bulduğun MSE\'nin devamı burası. Hoca "eğim ve kesişim katsayıları tek tek anlamlı mı, %95 güven aralığını yaz" dediğinde bu bloğu açıyorsun:',
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              points: [
                '<strong>Kâğıttaki harfler ne demek?</strong> s, az önce bulduğun MSE\'nin karekökü. Altında β₁ yazan s eğimin standart hatası, altında β₀ yazan da kesişimin standart hatası. GA da güven aralığı.',
                '<strong>Sınavda hayat kurtaran sağlama:</strong> Eğimi kendi standart hatasına bölüp bulduğun t değeri, 5. bloktaki korelasyon t\'siyle <strong>birebir aynı</strong> ve karesi de 7. bloktaki <strong>F\'ye eşit</strong> çıkmak zorunda!',
                '<strong>Güven aralığında "0 kuralı":</strong> Çıkan aralık <strong>0\'ı içermiyorsa</strong> katsayı anlamlıdır; <strong>0 içerideyse</strong> anlamsızdır. Önce 5 verilik örneğimizi burada bitirelim, sonra ★ 17-d/e ve son 3 soru sende.'
              ]
            }
          },
          {
            tag: 'Örnek 8A · Katsayı Testi & GA',
            title: 'Örnek 8A — Eğim ve Kesişim Testi + %95 GA',
            visual: 'mat-demo',
            demo: {
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '5 verilik örneğimizden <mark data-hl="all">n = 5, B = 1.30, A = 1.10, S<sub>xx</sub> = 10, ∑X² = 55, MSE = 1.0333 (F = 16.35)</mark>. <mark data-hl="ask">Katsayıları test edip %95 güven aralıklarını bulalım</mark> ($t_{0.025,\\; 3} = 3.182$).',
              steps: [
                {
                  highlights: ['all'],
                  showSheet: true,
                  text: 'Önce MSE\'nin karekökünden s\'yi, sonra eğimin standart hatasını ve t değerini çıkarıyoruz — bak yine 4.044 geldi (karesi tam 16.35 = F!):',
                  calc: 's    = √1.0333 = 1.0165\ns(β₁) = 1.0165 / √10 = 0.3215\nt(β₁) = 1.30 / 0.3215 = 4.044   (4.044² = 16.35 = F ✓)'
                },
                {
                  highlights: ['ask'],
                  text: 'Şimdi %95 güven aralığı: [0.28, 2.32] — 0 dışarıda, eğim anlamlı! Kesişimde ise [−2.29, 4.49] — 0 içeride, anlamsız. Şimdi ★ 17-d/e, 18, 19-b ve 22 sende!',
                  calc: 'GA(β₁) = 1.30 ± 3.182 × 0.3215 = [0.28, 2.32]  (0 dışarıda → Anlamlı)\ns(β₀)   = 1.0165 × √(55/(5×10)) = 1.0661 → GA(β₀) = [-2.29, 4.49] (0 içeride)',
                  table: 'Tablo B (t Tablosu): Soldan df = n − 2 = 3 satırına in, çift kuyruk için üstten .025 (alttan %95) sütununa git → kesişim 3.182',
                  verdict: 'β₁ anlamlı, β₀ anlamsız. Şimdi gerçek Çalışma Sorusu 17-d/e ★ sende!'
                }
              ]
            }
          },
          {
            tag: 'Çalışma Sorusu 17-d/e · ★ Sen Çöz',
            title: 'Çalışma Sorusu 17-d/e ★ — Sertlik & Dayanıklılık GA',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: 'B', answer: 1.25 }, { label: 'S<sub>xx</sub>', answer: 24 }, { label: 'MSE', answer: 0.5625 }],
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: '17. sorudan <mark data-hl="all">n = 10, B = 1.25, A = 0.25, S<sub>xx</sub> = 24, ∑X² = 514, MSE = 0.5625</mark>. Eğim katsayısı β₁ için anlamlılık testini yapıp %95 güven aralığını bulunuz ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: '1. Adım: s, s<sub>β₁</sub> ve t<sub>β₁</sub> değerlerini hesapla:',
                  fields: [
                    { label: 's', answer: 0.75, tol: 0.01, hl: 'all', wrongHint: 's = √MSE = √0.5625 = 0.75.' },
                    { label: 's<sub>β₁</sub>', answer: 0.1531, tol: 0.005, hl: 'all', wrongHint: 's<sub>β₁</sub> = 0.75 / √24 = 0.1531.' },
                    { label: 't<sub>β₁</sub>', answer: 8.165, tol: 0.08, wrongHint: 't<sub>β₁</sub> = 1.25 / 0.1531 = 8.165 (8.165² = 66.67 = F!).' }
                  ],
                  okMsg: 'Doğru! t<sub>β₁</sub> = 8.165 (8.165² = 66.67 = F ✓).'
                },
                {
                  prompt: '2. Adım: Eğim için %95 güven aralığını hesaplayıp kararını ver:',
                  fields: [
                    { label: 'GA Alt', answer: 0.90, tol: 0.03, wrongHint: '1.25 − 2.306 × 0.1531 = 0.897.' },
                    { label: 'GA Üst', answer: 1.60, tol: 0.03, wrongHint: '1.25 + 2.306 × 0.1531 = 1.603.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[0.90, 1.60] 0\'ı içermez → H₀ RED.' },
                  okMsg: 'Derste çözülen 17-d/e tam puan! (Kesişim için GA = [−2.28, 2.78] olduğundan β₀ anlamsızdır.)',
                  work: 's = 0.75, s(β₁) = 0.1531, t(β₁) = 8.165  |  GA(β₁) = [0.90, 1.60] → H₀ RED'
                }
              ],
              verdict: 't<sub>β₁</sub> = 8.165 > 2.306 ve GA(β₁) = [0.90, 1.60] (0 dışarıda) → Eğim anlamlıdır.'
            }
          },
          {
            tag: 'Çalışma Sorusu 18 · Sen Çöz',
            title: 'Çalışma Sorusu 18 — Akaryakıt Eğim Testi ve GA',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: 'B', answer: -1.6835 }, { label: 'S<sub>xx</sub>', answer: 376 }, { label: 'MSE', answer: 54.742 }],
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'Akaryakıt regresyonundan <mark data-hl="all">n = 10, B = −1.6835, S<sub>xx</sub> = 376, MSE = 54.742</mark> elde edilmiştir. Eğim katsayısının anlamlılığını test edip %95 güven aralığını bulunuz ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: '1. Adım: s, s<sub>β₁</sub> ve t<sub>β₁</sub> değerini hesapla:',
                  fields: [
                    { label: 's', answer: 7.40, tol: 0.05, hl: 'all', wrongHint: 's = √MSE = √54.742 = 7.399.' },
                    { label: 's<sub>β₁</sub>', answer: 0.3816, tol: 0.01, hl: 'all', wrongHint: 's<sub>β₁</sub> = s / √S<sub>xx</sub> = 7.399 / √376 = 0.3816.' },
                    { label: 't<sub>β₁</sub>', answer: -4.41, tol: 0.06, wrongHint: 't<sub>β₁</sub> = B / s<sub>β₁</sub> = −1.6835 / 0.3816 = −4.412.' }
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
                  work: 's = 7.40, s(β₁) = 0.3816, t = -4.41  |  GA = [-2.56, -0.80] → 0 dışarıda → H₀ RED'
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
              parseFields: [{ label: 'n', answer: 10 }, { label: 'B', answer: 1.9197 }, { label: 'S<sub>xx</sub>', answer: 5690 }, { label: 'MSE', answer: 179.674 }],
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'Kayın tomruk regresyonundan <mark data-hl="all">n = 10, B = 1.9197, S<sub>xx</sub> = 5690, MSE = 179.674</mark> elde edilmiştir. Eğim için s<sub>β₁</sub>, t<sub>β₁</sub> ve %95 güven aralığını hesaplayınız ($t_{0.025,\\; 8} = 2.306$).',
              tasks: [
                {
                  prompt: 's<sub>β₁</sub>, t<sub>β₁</sub> ve %95 GA sınırlarını hesaplayıp kararını ver:',
                  fields: [
                    { label: 's<sub>β₁</sub>', answer: 0.1777, tol: 0.008, hl: 'all', wrongHint: 's = √179.674 = 13.404 → s<sub>β₁</sub> = 13.404 / √5690 = 0.1777.' },
                    { label: 't<sub>β₁</sub>', answer: 10.80, tol: 0.15, wrongHint: 't<sub>β₁</sub> = 1.9197 / 0.1777 = 10.803.' },
                    { label: 'GA Alt', answer: 1.51, tol: 0.05, wrongHint: '1.9197 − 2.306 × 0.1777 = 1.510.' },
                    { label: 'GA Üst', answer: 2.33, tol: 0.05, wrongHint: '1.9197 + 2.306 × 0.1777 = 2.330.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[1.51, 2.33] 0\'ı içermez → H₀ RED.' },
                  okMsg: 'Tam puan!',
                  work: 's = 13.404, s(β₁) = 0.1777, t = 10.80  |  GA = [1.51, 2.33] → H₀ RED'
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
              parseFields: [{ label: 'n', answer: 8 }, { label: 'B', answer: 0.9375 }, { label: 'S<sub>xx</sub>', answer: 48 }, { label: 'MSE', answer: 1.6354 }],
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'Matematik–İstatistik regresyonundan <mark data-hl="all">n = 8, B = 0.9375, S<sub>xx</sub> = 48, MSE = 1.6354</mark> elde edilmiştir. Eğim için s<sub>β₁</sub>, t<sub>β₁</sub> ve %95 güven aralığını hesaplayınız ($t_{0.025,\\; 6} = 2.447$).',
              tasks: [
                {
                  prompt: 's<sub>β₁</sub>, t<sub>β₁</sub> ve %95 GA sınırlarını hesaplayıp kararını ver:',
                  fields: [
                    { label: 's<sub>β₁</sub>', answer: 0.1846, tol: 0.008, hl: 'all', wrongHint: 's = √1.6354 = 1.2788 → s<sub>β₁</sub> = 1.2788 / √48 = 0.1846.' },
                    { label: 't<sub>β₁</sub>', answer: 5.08, tol: 0.08, wrongHint: 't<sub>β₁</sub> = 0.9375 / 0.1846 = 5.079 (t² = 25.80 = F).' },
                    { label: 'GA Alt', answer: 0.49, tol: 0.04, wrongHint: '0.9375 − 2.447 × 0.1846 = 0.486.' },
                    { label: 'GA Üst', answer: 1.39, tol: 0.04, wrongHint: '0.9375 + 2.447 × 0.1846 = 1.389.' }
                  ],
                  choice: { options: ['0 dışarıda → Anlamlı (RED)', '0 içeride → Anlamsız'], answer: '0 dışarıda → Anlamlı (RED)', wrongHint: '[0.49, 1.39] 0\'ı içermez → H₀ RED.' },
                  okMsg: 'Tüm 8 formüldeki çalışma soruları tamam!',
                  work: 's = 1.2788, s(β₁) = 0.1846, t = 5.08  |  GA = [0.49, 1.39] → H₀ RED'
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
              options: ['1/8 · Örnekleme Dağ.', '2/8 · Tek Örneklem', '3/8 · İki Örneklem', '4/8 · İki Oran', '5/8 · Korelasyon', '6/8 · Regresyon B/A', '7/8 · ANOVA (F)', '8/8 · Eğim t & GA'],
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
              parseFields: [{ label: 'n₁', answer: 12 }, { label: 'x̄₁', answer: 46.5 }, { label: 's₁', answer: 3.8 }, { label: 'n₂', answer: 15 }, { label: 'x̄₂', answer: 43.2 }, { label: 's₂', answer: 4.4 }],
              sheetBox: BOX.f3,
              zoomImg: IMG.f3,
              question: 'n₁=12, x̄₁=46.5, s₁=3.8 ve n₂=15, x̄₂=43.2, s₂=4.4. Formül kâğıdından bakarak elindeki hesap makinesiyle sırayla S<sub>p</sub>², Payda ve t<sub>H</sub> değerlerini çıkar:',
              tasks: [
                {
                  prompt: 'Hesap makinenle S<sub>p</sub>², Payda ve t<sub>H</sub> değerlerini bul:',
                  fields: [
                    { label: 'S<sub>p</sub>²', answer: 17.20, tol: 0.08, wrongHint: '(11×3.8² + 14×4.4²) / 25 = 429.88 / 25 = 17.195.' },
                    { label: 'Payda', answer: 1.606, tol: 0.02, wrongHint: '√(17.195 × (1/12 + 1/15)) = 1.606.' },
                    { label: 't<sub>H</sub>', answer: 2.055, tol: 0.04, wrongHint: '(46.5 − 43.2) / 1.606 = 2.055.' }
                  ],
                  okMsg: 'Q12 makine pratiği kusursuz!',
                  work: 'Sp² = 17.195  →  Payda = 1.606  →  t = 2.055'
                }
              ],
              verdict: 'Makine Testi 1 (Q12) geçti: t<sub>H</sub> = 2.055.'
            }
          },
          {
            tag: 'Makine Testi 2/4 · ★ Q15',
            title: 'Çalışma Sorusu 15 ★ — Uyku Hapı (Makine Pratiği)',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'X₁', answer: 44 }, { label: 'n₁', answer: 54 }, { label: 'X₂', answer: 81 }, { label: 'n₂', answer: 116 }],
              sheetBox: BOX.f4,
              zoomImg: IMG.f4,
              question: 'Uyku hapı: X₁ = 44, n₁ = 54; Şekerli hap: X₂ = 81, n₂ = 116. Formül kâğıdından bakarak p̄, Payda ve Z<sub>H</sub> değerlerini hesapla:',
              tasks: [
                {
                  prompt: 'Hesap makinenle p̄, Payda ve Z<sub>H</sub> değerlerini bul:',
                  fields: [
                    { label: 'p̄', answer: 0.7353, tol: 0.004, wrongHint: '(44 + 81) / (54 + 116) = 125 / 170 = 0.7353.' },
                    { label: 'Payda', answer: 0.0727, tol: 0.003, wrongHint: '√(0.7353×0.2647×(1/54+1/116)) = 0.0727.' },
                    { label: 'Z<sub>H</sub>', answer: 1.60, tol: 0.04, wrongHint: '(44/54 − 81/116) / 0.0727 = 1.603.' }
                  ],
                  okMsg: 'Q15 makine pratiği tam isabet!',
                  work: 'p̄ = 0.7353  →  Payda = 0.0727  →  Z = 1.603'
                }
              ],
              verdict: 'Makine Testi 2 (★ Q15) geçti: Z<sub>H</sub> = 1.603.'
            }
          },
          {
            tag: 'Makine Testi 3/4 · ★ Q16–17',
            title: 'Çalışma Sorusu 16–17 ★ — Tam Zincir (Makine Pratiği)',
            visual: 'mat-practice',
            practice: {
              parseFields: [{ label: 'n', answer: 10 }, { label: 'S<sub>xx</sub>', answer: 24 }, { label: 'S<sub>yy</sub>', answer: 42 }, { label: 'S<sub>xy</sub>', answer: 30 }],
              sheetBox: BOX.f8,
              zoomImg: IMG.f8,
              question: 'n=10, S<sub>xx</sub>=24, S<sub>yy</sub>=42, S<sub>xy</sub>=30. Hesap makinenle r, F ve t<sub>β₁</sub> değerlerini çıkarıp t² = F sağlamasını kendin doğrula:',
              tasks: [
                {
                  prompt: 'Hesap makinenle r, F ve t<sub>β₁</sub> değerlerini bul:',
                  fields: [
                    { label: 'r', answer: 0.9449, tol: 0.01, wrongHint: '30 / √(24×42) = 0.9449.' },
                    { label: 'F', answer: 66.67, tol: 0.15, wrongHint: 'SSR = 30²/24 = 37.5, SSE = 4.5, MSE = 4.5/8 = 0.5625 → F = 37.5/0.5625 = 66.67.' },
                    { label: 't<sub>β₁</sub>', answer: 8.165, tol: 0.06, wrongHint: 'B = 1.25, s<sub>β₁</sub> = √0.5625/√24 = 0.1531 → t<sub>β₁</sub> = 8.165 (8.165² = 66.67).' }
                  ],
                  okMsg: '8.165² = 66.67 == F! Q16–17 zinciri makinede kusursuz!',
                  work: 'r = 0.9449  |  F = 66.67  |  t(β₁) = 8.165  →  8.165² = 66.67 == F ✓'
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
              parseFields: [{ label: 'n', answer: 10 }, { label: '∑x', answer: -50 }, { label: '∑x²', answer: 626 }, { label: '∑y', answer: 222 }, { label: '∑xy', answer: -1743 }],
              sheetBox: BOX.f5,
              zoomImg: IMG.f5,
              question: 'n=10, ∑x=−50, ∑x²=626, ∑y=222, ∑xy=−1743. Hesap makinenle S<sub>xx</sub>, S<sub>xy</sub> ve eğim B değerlerini hesapla:',
              tasks: [
                {
                  prompt: 'Hesap makinenle S<sub>xx</sub>, S<sub>xy</sub> ve B değerlerini bul:',
                  fields: [
                    { label: 'S<sub>xx</sub>', answer: 376, tol: 0.2, wrongHint: '626 − (−50)²/10 = 626 − 250 = 376.' },
                    { label: 'S<sub>xy</sub>', answer: -633, tol: 0.5, traps: [{ val: -2853, msg: 'İşaret hatası! −1743 − (−50×222)/10 = −1743 + 1110 = −633.' }], wrongHint: '−1743 − (−50×222)/10 = −633.' },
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
