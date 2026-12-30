/**
 * MAT105 — Sınav Pratiği & Formül Simülatörü (Story / Drill Mode)
 * Konu anlatımı yerine: Vize Quick-Recap interaktif eşleştirmeleri + her formül bloğu için
 * kağıttaki yerini (sheet.png highlight + zoom-in) ve Z/t/F tablosu okumasını adım adım gösteren
 * Python ile doğrulanmış 23 sınav simülasyonu.
 */
window.MAT105_STORY = {
  courseId: 'mat105',
  title: 'MAT105 — Adım Adım Sınav & Formül Simülatörü',
  badge: 'Sınav & Formül Simülatörü',
  launchLabel: 'Adım Adım Soru Simülatörü',
  finalExamLessonId: 'mat105-5-1',
  chapters: [
    /* =====================================================================
     * BÖLÜM 1 — VİZE QUICK RECAP: İNTERAKTİF EŞLEŞTİRME & DOĞRU/YANLIŞ
     * ===================================================================== */
    {
      lessonId: 'mat105-1-1',
      shortTitle: 'Vize Recap & D/Y',
      moduleLabel: 'Sözel Ezberler',
      scenes: [
        {
          tag: 'Eşleştirme 1/2 · Kesikli',
          title: 'Vize Quick Recap: 6 Kesikli Dağılımı Eşleştir',
          lead: 'Sınavdaki ilk büyük blok olan Eşleştirme sorusunun provası! Her cümleyi okuyup hangi dağılım olduğuna tıkla — anında doğru/yanlış ve hafıza kancası gelsin.',
          bullets: [
            '<strong>İade var + sabit n</strong> → Binom · <strong>İadesiz çekim</strong> → Hipergeometrik',
            '<strong>İlk başarıya kadar</strong> → Geometrik · <strong>k. başarıya kadar</strong> → Negatif Binom',
            '<strong>Tek deneme (0/1)</strong> → Bernoulli · <strong>Zaman/alanda nadir olay sayısı</strong> → Poisson'
          ],
          visual: 'mat-match',
          matchQuiz: {
            mode: 'match',
            options: ['Bernoulli', 'Binom', 'Geometrik', 'Negatif Binom', 'Hipergeometrik', 'Poisson'],
            items: [
              { prompt: 'Bir kutudaki 10 sağlam, 4 bozuk ampulden iadesiz 3 tane çekildiğinde bozuk sayısı:', answer: 'Hipergeometrik', hint: 'İadesiz çekim = Hipergeometrik!' },
              { prompt: 'Bir çağrı merkezine 1 saatte gelen ortalama acil arama sayısı:', answer: 'Poisson', hint: 'Belirli zaman/alan/hacimde olay sayısı = Poisson.' },
              { prompt: 'Hilesiz zar atıldığında ilk kez 6 gelene kadar yapılan atış sayısı:', answer: 'Geometrik', hint: 'İlk başarıya kadar deneme sayısı = Geometrik.' },
              { prompt: 'Bir basketbolcu 3. başarılı atışını yapana kadar kullandığı toplam atış sayısı:', answer: 'Negatif Binom', hint: 'k. başarıya kadar deneme sayısı = Negatif Binom.' },
              { prompt: '20 bağımsız denemede (her birinde p=0.3) toplam başarı sayısı:', answer: 'Binom', hint: 'Sabit n bağımsız denemede toplam başarı = Binom.' },
              { prompt: 'Tek bir ürünün sağlam (1) veya kusurlu (0) çıkması:', answer: 'Bernoulli', hint: 'Tek deneme, 2 sonuç (0/1) = Bernoulli.' }
            ]
          }
        },
        {
          tag: 'Eşleştirme 2/2 · Sürekli & Örnekleme',
          title: 'Sürekli Dağılımlar & 4 Örnekleme Türü Eşleştirme',
          lead: 'Vize sürekli dağılımları (Düzgün, Üstel, Normal) ile final örnekleme türlerini (Rastgele, Tabakalı, Küme, Sistematik) karıştırmadan eşleştir.',
          bullets: [
            '<strong>Poisson olayları arası bekleme süresi</strong> → Üstel (belleksiz!)',
            '<strong>Her tabakadan örnek</strong> → Tabakalı · <strong>Seçilen kümelerin tamamı</strong> → Küme · <strong>Her k. birim</strong> → Sistematik'
          ],
          visual: 'mat-match',
          matchQuiz: {
            mode: 'match',
            options: ['Üstel', 'Düzgün', 'Normal', 'Tabakalı', 'Küme', 'Sistematik'],
            items: [
              { prompt: 'Bankaya ardışık gelen iki müşteri arasında geçen bekleme süresi (belleksizlik):', answer: 'Üstel', hint: 'İki Poisson olayı arası süre = Üstel dağılım.' },
              { prompt: 'Otobüsün 0 ile 15 dk arasında her an eşit olasılıkla gelmesi:', answer: 'Düzgün', hint: '[a, b] aralığında eşit olasılık = Sürekli Düzgün.' },
              { prompt: 'Üniversitedeki her bölümden kendi oranına göre rastgele öğrenci seçmek:', answer: 'Tabakalı', hint: 'Homojen grupların her birinden çekim = Tabakalı.' },
              { prompt: 'Şehirdeki mahallelerden 5 mahalle seçip o mahallelerdeki TÜM evleri incelemek:', answer: 'Küme', hint: 'Seçilen grupların tamamını inceleme = Küme.' },
              { prompt: 'Üretim bandından rastgele başlayıp her 20. ürünü kontrole almak:', answer: 'Sistematik', hint: 'Sabit aralıkla her k. birim = Sistematik.' },
              { prompt: 'Çan eğrisi şeklinde simetrik, ortalama = medyan = mod olan dağılım:', answer: 'Normal', hint: 'Simetrik çan eğrisi = Normal.' }
            ]
          }
        },
        {
          tag: 'Doğru / Yanlış 1/2 · Tuzaklar',
          title: 'Sınav Tuzakları: Olasılık & Tip I / Tip II Hata',
          lead: 'Hocanın Doğru/Yanlış sorusunda en sık kurduğu 5 tuzak! Tıkla, hangisi doğru hangisi yanlış refleks kazan.',
          bullets: [
            '<strong>Ayrık ≠ Bağımsız!</strong> Sıfırdan farklı iki ayrık olay asla bağımsız olamaz.',
            '<strong>Tip I (α):</strong> Doğru $H_0$\'ı reddetmek · <strong>Tip II (β):</strong> Yanlış $H_0$\'ı reddetmemek · Güç $= 1 - \\beta$.'
          ],
          visual: 'mat-match',
          matchQuiz: {
            mode: 'tf',
            options: ['Doğru', 'Yanlış'],
            items: [
              { prompt: 'A ve B boş olmayan iki ayrık (bağdaşmayan) olaysa aynı zamanda bağımsızdırlar.', answer: 'Yanlış', hint: 'Ayrık ise P(A∩B)=0 ama P(A)P(B)>0 olduğundan asla bağımsız olamazlar!' },
              { prompt: 'Gerçekte doğru olan H₀ hipotezini yanlışlıkla reddetmek Tip I Hata (α) olarak adlandırılır.', answer: 'Doğru', hint: 'Doğru H₀\'ı reddetmek = Tip I Hata (anlamlılık düzeyi α).' },
              { prompt: 'Testin gücü (1 − β), gerçekte yanlış olan H₀ hipotezini doğru biçimde reddetme olasılığıdır.', answer: 'Doğru', hint: 'β = yanlış H₀\'ı kaçırma; 1 − β = yakalama gücü.' },
              { prompt: 'Örneklem genişliği n arttırıldığında hem Tip I (α) hem Tip II (β) hata olasılığı azalır.', answer: 'Doğru', hint: 'Daha büyük n = daha az belirsizlik = iki hata da azalır.' },
              { prompt: 'A ve B bağımsız olaylar ise P(A | B) = P(A) + P(B) olur.', answer: 'Yanlış', hint: 'Bağımsızsa P(A | B) = P(A) ve P(A ∩ B) = P(A)·P(B) olur.' }
            ]
          }
        },
        {
          tag: 'Doğru / Yanlış 2/2 · n & Regresyon',
          title: 'Örneklem Genişliği (n), CLT & Regresyon D/Y',
          lead: 'Final konularından gelen sözel D/Y kalıpları: n büyüyünce ne olur, r ile R² nasıl yorumlanır?',
          bullets: [
            '<strong>n büyürse:</strong> Standart hata ($\\sigma/\\sqrt{n}$) küçülür, güven aralığı <strong>daralır</strong>.',
            'Basit doğrusal regresyonda daima <strong>$R^2 = r^2$</strong> ve <strong>$t_{\\hat{\\beta}_1}^2 = F$</strong>.'
          ],
          visual: 'mat-match',
          matchQuiz: {
            mode: 'tf',
            options: ['Doğru', 'Yanlış'],
            items: [
              { prompt: 'Örneklem büyüklüğü n arttıkça örneklem ortalamasının standart hatası büyür.', answer: 'Yanlış', hint: 'SE = σ/√n — paydadaki √n büyüdükçe standart hata KÜÇÜLÜR!' },
              { prompt: 'Güven düzeyi sabitken örneklem büyüklüğü n artarsa güven aralığı daralır.', answer: 'Doğru', hint: 'Standart hata küçüldüğü için aralık daha hassas (dar) olur.' },
              { prompt: 'Korelasyon katsayısı r = −0.90 ise X ile Y arasında çok zayıf bir ilişki vardır.', answer: 'Yanlış', hint: 'Eksi işareti yönü (negatif) gösterir; |−0.90| = 0.90 ÇOK GÜÇLÜ negatif ilişkidir!' },
              { prompt: 'Basit doğrusal regresyonda R² = 0.81 ise Y\'deki değişimin %81\'i X ile açıklanır.', answer: 'Doğru', hint: 'R²\'nin birebir sınav yorum cümlesidir.' },
              { prompt: 'Merkezi Limit Teoremi (CLT) gereği n ≥ 30 iken örneklem ortalaması normale yaklaşır.', answer: 'Doğru', hint: 'Kitle dağılımı ne olursa olsun n ≥ 30 için X̄ ~ Normal.' }
            ]
          }
        }
      ]
    },

    /* =====================================================================
     * BÖLÜM 2 — FORMÜL 1/8: HAM VERİDEN VARYANS, STANDART HATA & Sp²
     * ===================================================================== */
    {
      lessonId: 'mat105-2-1',
      shortTitle: 'Formül 1/8 · Varyans & SE',
      moduleLabel: 'Grafikler & Standart Hata',
      scenes: [
        {
          tag: 'Soru 1/3 · Ham Varyans',
          title: 'Ham Veri Verilince s² ve s Nasıl Bulunur?',
          lead: 'Sınavda ortalama/varyans hazır verilmez, 5–6 sayı verirlerse ilk işin budur! Adım adım hesap makinesiyle nasıl çözülür görelim.',
          bullets: [
            'Paydada daima <strong>n − 1</strong> vardır (asla n\'ye bölme!).',
            'Kısa formül: $s^2 = \\dfrac{\\sum x_i^2 - (\\sum x_i)^2 / n}{n - 1}$, ardından <strong>$s = \\sqrt{s^2}$</strong>!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> Bir makineden alınan 5 ölçüm: <code>10, 12, 14, 16, 18</code>. Örneklem ortalaması ($\\bar{x}$), varyansı ($s^2$) ve standart sapmasını ($s$) bulunuz.',
            steps: [
              {
                badge: 'Adım 1 · İki Toplamı Çıkar',
                body: 'Hesap makinesinde sayıların kendilerini ve karelerini topla ($n = 5$):',
                calc: '∑x = 10 + 12 + 14 + 16 + 18 = 70\n∑x² = 100 + 144 + 196 + 256 + 324 = 1020',
                cap: '1) Önce $\\sum x = 70$ ve $\\sum x^2 = 1020$ toplamlarını çıkar.'
              },
              {
                badge: 'Adım 2 · Ortalama (x̄)',
                body: 'Toplamı $n = 5$\'e böl:',
                calc: 'x̄ = 70 / 5 = 14',
                cap: '2) Ortalama $\\bar{x} = 14$.'
              },
              {
                badge: 'Adım 3 · Varyans (s²) — Payda n − 1!',
                body: 'Kısa formüle yerleştir (paydada $n - 1 = 4$):',
                calc: 's² = (1020 - 70² / 5) / (5 - 1)\n   = (1020 - 980) / 4 = 40 / 4 = 10',
                cap: '3) Varyans $s^2 = 10$. (Dikkat: 5\'e değil <strong>4</strong>\'e böldük!)'
              },
              {
                badge: 'Adım 4 · Standart Sapma (s) — Karekök!',
                body: 'Hipotez testine koyacağın değer $s^2$ değil $s$\'dir — mutlaka karekök al:',
                calc: 's = √10 = 3.1623',
                verdict: '✓ Sonuç: x̄ = 14 · s² = 10 · s = 3.1623',
                cap: '4) Karekökü al: $s = 3.1623$. Artık hipotez testine hazırsın!'
              }
            ]
          }
        },
        {
          tag: 'Soru 2/3 · Formül 1/8 (SE)',
          title: 'Kağıtta 1–3. Satır: Standart Hata (σ vs S) Seçimi',
          lead: 'Soruyu okuduğun an kağıdın en üstüne (Formül 1/8) bakıp σ mı verilmiş S mi verilmiş ayırt edeceksin.',
          bullets: [
            '<strong>"Kitle standart sapması σ"</strong> diyorsa → $\\sigma_{\\bar{X}} = \\sigma/\\sqrt{n}$ ($Z$ tablosu).',
            '<strong>"Örneklem standart sapması S"</strong> diyorsa → $S_{\\bar{X}} = S/\\sqrt{n}$ ($t$ tablosu).'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> (a) Kitle standart sapması $\\sigma = 12$ olan kitleden $n = 36$ örnek çekiliyor. (b) Kitle $\\sigma$ bilinmiyor, $n = 16$ örneklemin standart sapması $s = 8$. İkisinin standart hatasını ve kullanılacak dağılımı bulun.',
            sheetBox: { left: '2.0%', top: '4.8%', width: '85.7%', height: '16.2%', label: 'Formül 1/8 (Üst 1–3. Satır)' },
            zoomImg: 'assets/mat105/zoom_se.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıtta Nereye Bakacaksın?',
                showSheet: true,
                body: 'Formül kâğıdının <strong>en üst bloğuna (1–3. satır)</strong> bak: solda $\\sigma_{\\bar{X}}$ (kitle $\\sigma$ biliniyor), hemen yanında $S_{\\bar{X}}$ (örneklem $S$ verilmiş).',
                cap: '1) Kağıdın en üstüne bak: (a) şıkkında σ verildiği için sol formül, (b) şıkkında S verildiği için sağ formül!'
              },
              {
                badge: 'Adım 2 · (a) Şıkkı Hesabı',
                body: '$\\sigma = 12$, $n = 36$ → $\\sigma$ bilindiği için <strong>Z dağılımı</strong>:',
                calc: 'σ_x̄ = σ / √n = 12 / √36 = 12 / 6 = 2.00',
                table: 'Kullanılacak Tablo: Z-Tablosu',
                cap: '2) (a) şıkkı: Standart hata $= 2.00$ (Z tablosu).'
              },
              {
                badge: 'Adım 3 · (b) Şıkkı Hesabı',
                body: '$\\sigma$ bilinmiyor, $s = 8$, $n = 16 < 30$ → <strong>t dağılımı</strong> ($sd = n - 1 = 15$):',
                calc: 'S_x̄ = S / √n = 8 / √16 = 8 / 4 = 2.00',
                table: 'Kullanılacak Tablo: t-Tablosu (sd = 15)',
                verdict: '✓ İkisi de 2.00 ama (a) → Z-Tablosu, (b) → t-Tablosu (sd=15)!',
                cap: '3) Sayı aynı çıksa bile <strong>σ bilinmediği için (b)\'de t-tablosu</strong> kullanılır!'
              }
            ]
          }
        },
        {
          tag: 'Soru 3/3 · Formül 1/8 (Sp²)',
          title: 'Birleştirilmiş Varyans (Sp²) Nasıl Hesaplanır?',
          lead: 'İki bağımsız küçük grupta σ₁, σ₂ bilinmiyorsa hipotez testine geçmeden önce kağıdın 2. satırından Sp² hesaplamak zorundasın!',
          bullets: [
            'Formül 1/8 içinde 2. satırda durur: $S_p^2 = \\dfrac{(n_1-1)S_1^2 + (n_2-1)S_2^2}{n_1 + n_2 - 2}$.',
            'Soruda $S$ verildiyse karesini al ($S^2$), zaten $S^2$ (varyans) verildiyse tekrar karesini ALMA!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> İki bağımsız gruptan 1. grupta $n_1 = 10, s_1 = 4$; 2. grupta $n_2 = 12, s_2 = 5$ elde edilmiştir. Kitle varyansları eşit varsayımıyla $S_p^2$ ve $S_p$\'yi bulunuz.',
            sheetBox: { left: '2.0%', top: '4.8%', width: '85.7%', height: '16.2%', label: 'Formül 1/8 (2. Satır — Sp²)' },
            zoomImg: 'assets/mat105/zoom_se.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıttan Sp² Formülünü Bul',
                showSheet: true,
                body: 'İki bağımsız küçük grup + <em>"varyanslar eşit"</em> ifadesini görünce <strong>Formül 1/8 (2. satır)</strong> içindeki $S_p^2$ formülünü seç.',
                cap: '1) "İki bağımsız grup + varyanslar eşit" → Formül kâğıdının 2. satırındaki $S_p^2$!'
              },
              {
                badge: 'Adım 2 · Pay ve Paydayı Kur',
                body: 'Burada $s_1 = 4$ ve $s_2 = 5$ (standart sapma) verildiği için karelerini alıyoruz ($16$ ve $25$). Payda serbestlik derecesidir ($n_1 + n_2 - 2 = 20$):',
                calc: 'Sp² = [ (10 - 1)·4² + (12 - 1)·5² ] / (10 + 12 - 2)\n    = [ 9·16 + 11·25 ] / 20\n    = (144 + 275) / 20 = 419 / 20 = 20.95',
                cap: '2) $S_p^2 = 419 / 20 = 20.95$.'
              },
              {
                badge: 'Adım 3 · Karekök Al (Sp)',
                body: 'İki kitle $t_H$ testinin paydasına koymak için $S_p = \\sqrt{S_p^2}$ hesapla:',
                calc: 'Sp = √20.95 = 4.5771',
                verdict: '✓ Sp² = 20.95 · Sp = 4.5771 (sd = 20)',
                cap: '3) Bu $S_p = 4.5771$ değerini birazdan Bölüm 4\'te doğrudan iki kitle $t_H$ testinde kullanacağız!'
              }
            ]
          }
        }
      ]
    },

    /* =====================================================================
     * BÖLÜM 3 — FORMÜL 2/8: TEK KİTLE HİPOTEZ TESTLERİ (4 TAM SORU!)
     * ===================================================================== */
    {
      lessonId: 'mat105-3-1',
      shortTitle: 'Formül 2/8 · Tek Kitle',
      moduleLabel: 'Hipotez Testleri',
      scenes: [
        {
          tag: 'Soru 1/4 · Tek Ortalama Z',
          title: 'Tek Kitle Ortalama Testi (Z_H — Çift Kuyruk)',
          lead: 'Soru ipucu: "Kitle standart sapması σ = 25" açıkça verilmiş ve "farklı mıdır?" diye soruyor → Formül 2/8 sol (Z_H) + çift kuyruk!',
          bullets: [
            'Her hipotez testinde 5 adımı mutlaka yaz: <strong>(1) $H_0, H_1$ → (2) $\\alpha$/yön → (3) $Z_H$ → (4) Tablo → (5) Karar</strong>.',
            'Çift kuyrukta ($\\neq$) $\\alpha$\'yı ikiye böl: $\\alpha/2 = 0.025 \\implies Z_{0.025} = \\pm 1.96$.'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> Bir pil üreticisi ortalama ömrün $500$ saat olduğunu iddia ediyor ($\\sigma = 25$ saat). $n = 36$ pil test edildiğinde $\\bar{x} = 490$ saat bulunmuştur. $\\alpha = 0.05$ düzeyinde ortalama ömür $500$\'den <strong>farklı mıdır</strong>?',
            sheetBox: { left: '2.0%', top: '21.0%', width: '63.3%', height: '5.5%', label: 'Formül 2/8 (4. Satır — Sol: Z_H)' },
            zoomImg: 'assets/mat105/zoom_hyp_one.png',
            steps: [
              {
                badge: 'Adım 1 · İpucunu Yakala → Kağıda Bak',
                showSheet: true,
                body: '<strong>Tek örneklem</strong> + <strong>$\\sigma = 25$ biliniyor</strong> → Kağıdın 4. satırındaki (Formül 2/8) <strong>en soldaki $Z_H$</strong> formülünü seç!',
                cap: '1) Tek grup + σ biliniyor → 4. satır, en soldaki Z_H formülü!'
              },
              {
                badge: 'Adım 2 · Hipotez & Yön',
                body: 'Soruda <em>"farklı mıdır?"</em> dediği için <strong>çift kuyruk ($\\neq$)</strong>:',
                calc: 'H₀: μ = 500\nH₁: μ ≠ 500   (Çift kuyruk, α = 0.05 → α/2 = 0.025)',
                cap: '2) "Farklı mı?" = çift kuyruk ($\\neq$). $\\alpha = 0.05$ iki kuyruğa bölünür ($0.025$).'
              },
              {
                badge: 'Adım 3 · Hesap Makinesi (Z_H)',
                body: 'Verileri ($\\bar{x}=490, \\mu_0=500, \\sigma=25, n=36$) yerleştir:',
                calc: 'SE = 25 / √36 = 25 / 6 = 4.1667\nZ_H = (490 - 500) / 4.1667 = -10 / 4.1667 = -2.40',
                cap: '3) Test istatistiği $Z_H = -2.40$ çıktı.'
              },
              {
                badge: 'Adım 4 · Z-Tablosu Okuma',
                body: 'Z-tablosunda çift kuyruk $\\alpha/2 = 0.025$ kritik değerini oku (ezberle — en çok çıkan sayı!):',
                table: 'Z-Tablosu (α = 0.05 çift kuyruk): Z_kritik = ±1.96',
                cap: '4) Kritik sınır $\\pm 1.96$. Red bölgesi: $|Z_H| > 1.96$.'
              },
              {
                badge: 'Adım 5 · Karar & Sınav Cümlesi',
                body: '$|-2.40| = 2.40 > 1.96$ olduğu için red bölgesine düştü!',
                verdict: '✓ H₀ RED — %95 güvenle ortalama pil ömrü 500 saatten istatistiksel olarak farklıdır.',
                cap: '5) 2.40 > 1.96 → H₀ RED! Sonuç cümlesini kağıda tam puanlık yaz.'
              }
            ]
          }
        },
        {
          tag: 'Soru 2/4 · Tek Ortalama t (Soru 9 İkizi)',
          title: 'Tek Kitle t_H — Varyans (s²) Tuzağı & Sağ Kuyruk!',
          lead: 'Çalışma sorularındaki Soru 9\'un birebir ikizi! İki şeye dikkat: (1) σ yok, örneklem varyansı s² = 0.64 verilmiş (karekök al!), (2) "13\'ten fazla mı?" = sağ kuyruk.',
          bullets: [
            '<strong>Büyük tuzak:</strong> Varyans $s^2 = 0.64 \\implies$ standart sapma <strong>$s = \\sqrt{0.64} = 0.8$</strong>!',
            'Tek kuyrukta $\\alpha$ bölünmez; $t$-tablosunda <strong>$sd = n - 1 = 13$</strong> satırına bak.'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru (Çalışma S9 İkizi):</strong> $n = 14$ makine denenmiş, ortalama $\\bar{x} = 13.3$ ve <strong>örneklem varyansı $s^2 = 0.64$</strong> bulunmuştur. $\\alpha = 0.05$ düzeyinde ortalamanın <strong>13\'ten fazla</strong> olduğu söylenebilir mi?',
            sheetBox: { left: '2.0%', top: '21.0%', width: '63.3%', height: '5.5%', label: 'Formül 2/8 (4. Satır — Orta: t_H)' },
            zoomImg: 'assets/mat105/zoom_hyp_one.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıttan Formülü Seç',
                showSheet: true,
                body: '<strong>Tek örneklem</strong> + <strong>$\\sigma$ yok, örneklem $s^2$ var</strong> + $n = 14 < 30$ → 4. satır <strong>ortadaki $t_H$</strong>!',
                cap: '1) σ bilinmiyor, örneklem s² var → 4. satır ortadaki t_H!'
              },
              {
                badge: 'Adım 2 · Tuzağı Yakala + Hipotez',
                body: '<em>"13\'ten fazla mı?"</em> → <strong>Sağ kuyruk ($>$)</strong>. Önce varyansın karekökünü al:',
                calc: 'H₀: μ ≤ 13   |   H₁: μ > 13   (Sağ kuyruk, α = 0.05)\nTUZAK: s² = 0.64  ⇒  s = √0.64 = 0.80 !',
                cap: '2) Sakın 0.64 yazma! $s = \\sqrt{0.64} = 0.80$ olarak alıyoruz.'
              },
              {
                badge: 'Adım 3 · Hesap Makinesi (t_H)',
                body: '$\\bar{x}=13.3$, $\\mu_0=13$, $s=0.8$, $n=14$:',
                calc: 'SE = 0.8 / √14 = 0.8 / 3.7417 = 0.2138\nt_H = (13.3 - 13) / 0.2138 = 0.3 / 0.2138 = 1.403',
                cap: '3) Hesap makinesi sonucu: $t_H = 1.403$.'
              },
              {
                badge: 'Adım 4 · t-Tablosu Okuma',
                body: 't-tablosunda satır $sd = n - 1 = 14 - 1 = 13$, sütun tek kuyruk $\\alpha = 0.05$ kesişimini oku:',
                table: 't-Tablosu (sd = 13, tek kuyruk α = 0.05): t_kritik = 1.771',
                cap: '4) Sağ kuyruk kritik değeri $1.771$. Red için $t_H > 1.771$ olmalı.'
              },
              {
                badge: 'Adım 5 · Karar & Sınav Cümlesi',
                body: '$1.403 < 1.771$ → Red bölgesine DÜŞMEDİ!',
                verdict: '✓ H₀ REDDEDİLEMEZ — %95 güvenle ortalamanın 13\'ten fazla olduğunu söylemek için yeterli kanıt yoktur.',
                cap: '5) 1.403 < 1.771 → H₀ reddedilemez! Tam puanlık soru.'
              }
            ]
          }
        },
        {
          tag: 'Soru 3/4 · Ham Veriden t_H',
          title: 'Ham Veri Verilip Sol Kuyruk t_H Sorulursa!',
          lead: 'Hocanın sevdiği birleşik soru: x̄ ve s hazır verilmez; önce 5 sayıdan x̄ ve s bulursun, sonra t_H testine sokarsın!',
          bullets: [
            'Önce ham veriden $\\bar{x}$ ve $s$ (payda $n - 1$) hesapla.',
            '<strong>"21\'den küçük mü?"</strong> = sol kuyruk ($<$) → kritik değer <strong>eksili ($-t_{\\alpha, n-1}$)</strong> alınır!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> 5 paketin ağırlığı <code>18, 19, 20, 17, 21</code> kg ölçülmüştür. $\\alpha = 0.05$ düzeyinde ortalama ağırlığın <strong>21 kg\'dan az</strong> olduğu iddia edilebilir mi?',
            sheetBox: { left: '2.0%', top: '21.0%', width: '63.3%', height: '5.5%', label: 'Formül 2/8 (4. Satır — Orta: t_H)' },
            zoomImg: 'assets/mat105/zoom_hyp_one.png',
            steps: [
              {
                badge: 'Adım 1 · Ham Veriden x̄ ve s Bul',
                body: '$n = 5$ sayı için ortalama ve örneklem standart sapması:',
                calc: 'x̄ = (18+19+20+17+21) / 5 = 95 / 5 = 19\nFarklar² = (-1)² + 0² + 1² + (-2)² + 2² = 10\ns² = 10 / (5 - 1) = 2.5   ⇒   s = √2.5 = 1.5811',
                cap: '1) Önce $\\bar{x} = 19$ ve $s = 1.5811$ hesaplandı.'
              },
              {
                badge: 'Adım 2 · Hipotez & Sol Kuyruk',
                showSheet: true,
                body: '<em>"21\'den az mı?"</em> → <strong>Sol kuyruk ($<$)</strong>, 4. satır ortadaki $t_H$:',
                calc: 'H₀: μ ≥ 21   |   H₁: μ < 21   (Sol kuyruk, α = 0.05)',
                cap: '2) Sol kuyruk olduğu için red bölgesi grafiğin SOL tarafında (negatif tarafta)!'
              },
              {
                badge: 'Adım 3 · Hesap Makinesi (t_H)',
                body: 'Değerleri yerleştir:',
                calc: 'SE = 1.5811 / √5 = 0.7071\nt_H = (19 - 21) / 0.7071 = -2 / 0.7071 = -2.828',
                cap: '3) Test istatistiği $t_H = -2.828$.'
              },
              {
                badge: 'Adım 4 · t-Tablosu (Sol Kuyruk = Eksi!)',
                body: '$sd = 5 - 1 = 4$, tek kuyruk $\\alpha = 0.05$ → tablodan $2.132$ okunur, sol kuyruk olduğu için <strong>$-2.132$</strong> alınır:',
                table: 't-Tablosu (sd = 4, sol kuyruk α = 0.05): -t_kritik = -2.132',
                verdict: '✓ -2.828 < -2.132 ⇒ H₀ RED! Ortalama ağırlık 21 kg\'dan anlamlı derecede azdır.',
                cap: '4) $-2.828$ sola doğru $-2.132$\'yi geçtiği için red bölgesinde → H₀ RED ✓'
              }
            ]
          }
        },
        {
          tag: 'Soru 4/4 · Tek Oran Z_H',
          title: 'Tek Kitle Oranı Testi (Paydada P₀ Tuzağı!)',
          lead: 'Soruda ortalama/standart sapma yok; yüzde veya "100 üründen 48\'i" varsa hemen 4. satır EN SAĞDAKİ oran formülüne git!',
          bullets: [
            '<strong>En büyük tuzak:</strong> Paydadaki karekök içinde $\\hat{p}$ DEĞİL, daima iddia edilen <strong>$P_0$</strong> kullanılır!',
            'Oran testlerinde her zaman <strong>Z-Tablosu</strong> kullanılır (asla t-tablosu değil).'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> Bir mağaza ürünlerin en fazla %40\'ının iade edildiğini söylüyor. İncelenen $n = 100$ üründen $48$\'i iade edilmiştir. $\\alpha = 0.05$ düzeyinde iade oranının <strong>%40\'tan fazla</strong> olduğu söylenebilir mi?',
            sheetBox: { left: '2.0%', top: '21.0%', width: '63.3%', height: '5.5%', label: 'Formül 2/8 (4. Satır — Sağ: Oran Z_H)' },
            zoomImg: 'assets/mat105/zoom_hyp_one.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıttan Tek Oran Formülünü Seç',
                showSheet: true,
                body: 'Yüzde/oran sorusu ($P_0 = 0.40$, $\\hat{p} = 48/100 = 0.48$) → <strong>4. satır en sağdaki $Z_H$</strong>!',
                cap: '1) Ortalama değil oran soruluyor → 4. satır en sağdaki formül!'
              },
              {
                badge: 'Adım 2 · Hipotez & P₀ Tuzağı',
                body: '<em>"%40\'tan fazla mı?"</em> → Sağ kuyruk ($>$). Paydada $0.48$ değil <strong>$P_0 = 0.40$</strong> koy:',
                calc: 'H₀: P ≤ 0.40   |   H₁: P > 0.40   (Sağ kuyruk, α = 0.05)\np̂ = 48 / 100 = 0.48   |   P₀ = 0.40,  1 - P₀ = 0.60',
                cap: '2) Paydaya $P_0(1-P_0)/n = 0.40 \\times 0.60 / 100$ koyacağız.'
              },
              {
                badge: 'Adım 3 · Hesap Makinesi (Z_H)',
                body: 'Standart hatayı ve $Z_H$\'yi hesapla:',
                calc: 'SE = √(0.40 × 0.60 / 100) = √0.0024 = 0.0490\nZ_H = (0.48 - 0.40) / 0.0490 = 0.08 / 0.0490 = 1.633',
                cap: '3) Test istatistiği $Z_H = 1.633$.'
              },
              {
                badge: 'Adım 4 · Z-Tablosu & Sınırda Karar!',
                body: 'Tek kuyruk $\\alpha = 0.05$ için $Z_{0.05} = 1.645$. Bak ne kadar yakın:',
                table: 'Z-Tablosu (tek kuyruk α = 0.05): Z_kritik = 1.645',
                verdict: '✓ 1.633 < 1.645 ⇒ H₀ REDDEDİLEMEZ! (%40\'tan fazla demek için kıl payı yeterli kanıt yok.)',
                cap: '4) $1.633 < 1.645$ olduğu için red bölgesinin hemen dışında kaldı → H₀ REDDEDİLEMEZ!'
              }
            ]
          }
        }
      ]
    },

    /* =====================================================================
     * BÖLÜM 4 — FORMÜL 3–4/8: İKİ KİTLE TESTLERİ (4 TAM SORU!)
     * ===================================================================== */
    {
      lessonId: 'mat105-3-2',
      shortTitle: 'Formül 3–4/8 · İki Kitle',
      moduleLabel: 'Hipotez Testleri',
      scenes: [
        {
          tag: 'Soru 1/4 · İki Bağımsız Z_H',
          title: 'İki Bağımsız Grup — σ₁, σ₂ Biliniyorsa (Z_H)',
          lead: 'İki farklı fabrika/makine karşılaştırılıyor ve ikisinin de kitle standart sapması (σ₁, σ₂) verilmiş → 5. satır EN SOLDAKİ Z_H!',
          bullets: [
            'Paydada iki varyansı kendi $n$\'lerine bölüp topla ve karekök al: $\\sqrt{\\sigma_1^2/n_1 + \\sigma_2^2/n_2}$.',
            'İki bağımsız grup + $\\sigma$ var = <strong>Z-Tablosu</strong>.'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> A fabrikasından $n_1=36$ ampul ($\\bar{x}_1=1040, \\sigma_1=60$) ve B fabrikasından $n_2=25$ ampul ($\\bar{x}_2=1000, \\sigma_2=50$) seçiliyor. $\\alpha=0.05$ düzeyinde iki fabrika arasında <strong>fark var mıdır</strong>?',
            sheetBox: { left: '2.0%', top: '26.2%', width: '66.3%', height: '8.0%', label: 'Formül 3/8 (5. Satır — Sol: Z_H)' },
            zoomImg: 'assets/mat105/zoom_hyp_two.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıttan Formülü Seç',
                showSheet: true,
                body: '<strong>İki farklı grup</strong> (A vs B) + <strong>$\\sigma_1, \\sigma_2$ biliniyor</strong> → 5. satır <strong>soldaki $Z_H$</strong>!',
                cap: '1) İki bağımsız grup + σ biliniyor → 5. satır en soldaki Z_H.'
              },
              {
                badge: 'Adım 2 · Hipotez & Hesap',
                body: '<em>"Fark var mı?"</em> → Çift kuyruk ($\\neq$):',
                calc: 'H₀: μ₁ = μ₂   |   H₁: μ₁ ≠ μ₂   (Çift kuyruk, α = 0.05)\nSE = √(60²/36 + 50²/25) = √(100 + 100) = √200 = 14.142\nZ_H = (1040 - 1000) / 14.142 = 40 / 14.142 = 2.828',
                cap: '2) $Z_H = 2.828$ çıktı.'
              },
              {
                badge: 'Adım 3 · Z-Tablosu & Karar',
                body: 'Çift kuyruk $\\alpha = 0.05$ için $Z_{0.025} = \\pm 1.96$:',
                table: 'Z-Tablosu (α = 0.05 çift kuyruk): Z_kritik = ±1.96',
                verdict: '✓ 2.828 > 1.96 ⇒ H₀ RED! İki fabrikanın ortalama ampul ömrü anlamlı biçimde farklıdır.',
                cap: '3) $2.828 > 1.96$ → H₀ RED ✓'
              }
            ]
          }
        },
        {
          tag: 'Soru 2/4 · İki Bağımsız t_H (Sp²)',
          title: 'İki Bağımsız Küçük Grup — Sp² ile t_H Testi',
          lead: 'En klasik 2-grup sınav sorusu! σ yok, iki küçük grup (n₁=10, n₂=12) var → önce 2. satırdan Sp² bul, sonra 5. satır ortadaki t_H\'ye koy!',
          bullets: [
            '<strong>Adım A:</strong> Formül 1/8\'den $S_p^2$ ve $S_p = \\sqrt{S_p^2}$ hesapla.',
            '<strong>Adım B:</strong> Formül 3/8 (5. satır orta) $t_H$\'ye koy · <strong>$sd = n_1 + n_2 - 2$</strong>!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> A yöntemiyle çalışan $n_1=10$ öğrencinin ortalaması $\\bar{x}_1=78, s_1=4$; B yöntemiyle çalışan $n_2=12$ öğrencinin ortalaması $\\bar{x}_2=73, s_2=5$. $\\alpha=0.05$ (varyanslar eşit) iki yöntem arasında <strong>fark var mıdır</strong>?',
            sheetBox: { left: '2.0%', top: '26.2%', width: '66.3%', height: '8.0%', label: 'Formül 3/8 (5. Satır — Orta: t_H)' },
            zoomImg: 'assets/mat105/zoom_hyp_two.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıttan Formülü Seç',
                showSheet: true,
                body: '<strong>İki farklı grup</strong> (farklı öğrenciler!) + <strong>$s_1, s_2$ verilmiş</strong> → 5. satır <strong>ortadaki $t_H$</strong> (+ 2. satırdan $S_p^2$)!',
                cap: '1) Farklı iki küçük grup + S verilmiş → Sp² + 5. satır ortadaki t_H!'
              },
              {
                badge: 'Adım 2 · Önce Sp² ve Sp Hesapla',
                body: 'Bölüm 2\'de yaptığımız gibi $sd = 10 + 12 - 2 = 20$:',
                calc: 'Sp² = (9·4² + 11·5²) / (10 + 12 - 2) = 419 / 20 = 20.95\nSp  = √20.95 = 4.5771',
                cap: '2) Birleştirilmiş standart sapma $S_p = 4.5771$.'
              },
              {
                badge: 'Adım 3 · t_H Formülüne Yerleştir',
                body: '5. satır ortadaki formülde $S_p\\sqrt{1/n_1 + 1/n_2}$ paydasını hesapla:',
                calc: 'SE  = 4.5771 × √(1/10 + 1/12) = 4.5771 × √0.1833 = 1.9598\nt_H = (78 - 73) / 1.9598 = 5 / 1.9598 = 2.551',
                cap: '3) Test istatistiği $t_H = 2.551$.'
              },
              {
                badge: 'Adım 4 · t-Tablosu (sd = n₁+n₂−2 = 20) & Karar',
                body: 'Çift kuyruk $\\alpha = 0.05$ ($\\alpha/2 = 0.025$) ve $sd = 20$ satırını oku:',
                table: 't-Tablosu (sd = 20, çift kuyruk α = 0.05): t_kritik = ±2.086',
                verdict: '✓ 2.551 > 2.086 ⇒ H₀ RED! A ve B yöntemleri arasında anlamlı fark vardır.',
                cap: '4) $2.551 > 2.086$ → H₀ RED ✓'
              }
            ]
          }
        },
        {
          tag: 'Soru 3/4 · Bağımlı (Eşleştirilmiş) t_H',
          title: 'Öncesi vs Sonrası (Bağımlı) t_H Testi!',
          lead: 'AYNI 5 kişiye eğitim öncesi ve sonrası puan verilmiş! Sakın bağımsız yapma — farklar dizisi Dᵢ çıkarıp 5. satır EN SAĞDAKİ t_H\'yi kullan!',
          bullets: [
            'Aynı kişi/nesne üzerinde 2 ölçüm = <strong>Bağımlı (Eşleştirilmiş)</strong> → $D_i = \\text{Sonra}_i - \\text{Önce}_i$.',
            'Artık elinde tek bir $D$ dizisi var: $\\bar{D}$ ve $S_D$ bul, $t_H = \\bar{D}/(S_D/\\sqrt{n})$, <strong>$sd = n - 1$</strong>!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> Aynı 5 öğrencinin kurs öncesi notları <code>60, 65, 70, 55, 75</code>; kurs sonrası <code>66, 70, 74, 62, 78</code>. $\\alpha = 0.05$ düzeyinde kurs notları <strong>artırmış mıdır</strong>?',
            sheetBox: { left: '2.0%', top: '26.2%', width: '66.3%', height: '8.0%', label: 'Formül 3/8 (5. Satır — Sağ: Bağımlı t_H)' },
            zoomImg: 'assets/mat105/zoom_hyp_two.png',
            steps: [
              {
                badge: 'Adım 1 · Bağımlı İpucunu Yakala',
                showSheet: true,
                body: '<em>"Aynı 5 öğrenci — öncesi ve sonrası"</em> → 5. satır <strong>en sağdaki $t_H = \\bar{D}/(S_D/\\sqrt{n})$</strong>!',
                cap: '1) Aynı kişilere iki ölçüm → Bağımlı t-testi (5. satır en sağdaki)!'
              },
              {
                badge: 'Adım 2 · Farklar Dizisini (Dᵢ) Çıkar',
                body: 'Her öğrenci için $D_i = \\text{Sonra}_i - \\text{Önce}_i$ farkını yaz:',
                calc: 'D = [66-60, 70-65, 74-70, 62-55, 78-75] = [6, 5, 4, 7, 3]\nD̄ = (6+5+4+7+3) / 5 = 25 / 5 = 5.0\nSD² = ((1)²+0²+(-1)²+2²+(-2)²) / (5-1) = 10 / 4 = 2.5\nSD  = √2.5 = 1.5811',
                cap: '2) Farkların ortalaması $\\bar{D} = 5.0$, standart sapması $S_D = 1.5811$.'
              },
              {
                badge: 'Adım 3 · Hipotez & t_H Hesabı',
                body: '<em>"Artırmış mı?"</em> ($\\text{Sonra} - \\text{Önce} > 0$) → Sağ kuyruk:',
                calc: 'H₀: μ_D ≤ 0   |   H₁: μ_D > 0   (Sağ kuyruk, α = 0.05)\nSE  = 1.5811 / √5 = 0.7071\nt_H = 5.0 / 0.7071 = 7.071',
                cap: '3) Test istatistiği $t_H = 7.071$ (çok büyük!).'
              },
              {
                badge: 'Adım 4 · t-Tablosu (sd = n − 1 = 4) & Karar',
                body: 'Bağımlı testte $sd = n - 1 = 5 - 1 = 4$ (asla $10-2$ değil!):',
                table: 't-Tablosu (sd = 4, tek kuyruk α = 0.05): t_kritik = 2.132',
                verdict: '✓ 7.071 > 2.132 ⇒ H₀ RED! Kurs notları istatistiksel olarak anlamlı biçimde artırmıştır.',
                cap: '4) $7.071 > 2.132$ → H₀ RED ✓'
              }
            ]
          }
        },
        {
          tag: 'Soru 4/4 · İki Oran Z_H (Soru 15 İkizi)',
          title: 'Formül 4/8: İki Kitle Oranı Karşılaştırması',
          lead: 'Çalışma Soru 15\'in birebir kalıbı! İki grubun başarı oranlarını kıyaslarken önce ortak oran p̄ hesaplanır, sonra 6. satırdaki Z_H\'ye konur.',
          bullets: [
            '<strong>Ortak oran:</strong> $\\bar{p} = \\dfrac{x_1 + x_2}{n_1 + n_2}$ (paydadaki karekökün içine $\\bar{p}(1-\\bar{p})$ girer!).',
            'İki oran testi daima <strong>Z-Tablosu</strong> ile çözülür.'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru (Çalışma S15 İkizi):</strong> 1. ilacı kullanan $n_1=100$ hastadan $45$\'i, 2. ilacı kullanan $n_2=100$ hastadan $30$\'u iyileşmiştir. $\\alpha=0.05$ düzeyinde 1. ilacın iyileştirme oranı <strong>daha yüksek midir</strong>?',
            sheetBox: { left: '2.0%', top: '34.6%', width: '34.2%', height: '7.3%', label: 'Formül 4/8 (6. Satır — İki Oran Z_H)' },
            zoomImg: 'assets/mat105/zoom_hyp_prop2.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıtta 6. Satıra Git',
                showSheet: true,
                body: 'İki farklı grubun yüzdesi/oranı kıyaslanıyor → <strong>Formül 4/8 (6. satır)</strong>!',
                cap: '1) İki grubun oranları karşılaştırılıyor → 6. satırdaki $Z_H$!'
              },
              {
                badge: 'Adım 2 · p₁, p₂ ve Ortak Oran p̄',
                body: 'Hipotez sağ kuyruk ($H_1: p_1 > p_2$). Önce 3 oranı çıkar:',
                calc: 'p₁ = 45 / 100 = 0.45   |   p₂ = 30 / 100 = 0.30\np̄  = (45 + 30) / (100 + 100) = 75 / 200 = 0.375\n1 - p̄ = 0.625',
                cap: '2) Ortak oran $\\bar{p} = 0.375$ bulundu.'
              },
              {
                badge: 'Adım 3 · Hesap Makinesi (Z_H)',
                body: '6. satırdaki formüle yerleştir:',
                calc: 'SE  = √[ 0.375 × 0.625 × (1/100 + 1/100) ] = √0.004688 = 0.0685\nZ_H = (0.45 - 0.30) / 0.0685 = 0.15 / 0.0685 = 2.191',
                cap: '3) Test istatistiği $Z_H = 2.191$.'
              },
              {
                badge: 'Adım 4 · Z-Tablosu & Karar',
                body: 'Tek kuyruk $\\alpha = 0.05$ kritik değeri $Z_{0.05} = 1.645$:',
                table: 'Z-Tablosu (tek kuyruk α = 0.05): Z_kritik = 1.645',
                verdict: '✓ 2.191 > 1.645 ⇒ H₀ RED! 1. ilacın iyileştirme oranı anlamlı derecede daha yüksektir.',
                cap: '4) $2.191 > 1.645$ → H₀ RED ✓'
              }
            ]
          }
        }
      ]
    },

    /* =====================================================================
     * BÖLÜM 5 — FORMÜL 5/8: Sxx, Syy, Sxy, KORELASYON (r, tr) & R²
     * ===================================================================== */
    {
      lessonId: 'mat105-4-1',
      shortTitle: 'Formül 5/8 · Korelasyon',
      moduleLabel: 'Regresyon & ANOVA',
      scenes: [
        {
          tag: 'Soru 1/3 · 5 Toplam & Sxx/Syy/Sxy',
          title: 'Regresyonun Motoru: Sxx, Syy, Sxy Çıkarma',
          lead: 'Sınavdaki 25–30 puanlık Regresyon–ANOVA sorusunun tüm formülleri şu 3 sayıdan (Sxx, Syy, Sxy) çıkar! Bu 5 noktalı veri setini Bölüm 6 sonuna kadar birlikte çözeceğiz.',
          bullets: [
            'İlk iş: Verilen $(x, y)$ tablosunun yanına <strong>$x^2, y^2, xy$</strong> sütunlarını açıp 5 toplamı bul.',
            'Kağıtta <strong>7–10. satır (Formül 5/8)</strong>: $S_{xx}, S_{yy}, S_{xy}$ hesaplandı mı gerisi 2 dakika!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru (Ana Veri Seti):</strong> 5 öğrencinin çalışma saati $X = [1, 2, 3, 4, 5]$ ve aldığı puan $Y = [4, 5, 7, 9, 10]$ verilmiştir. $S_{xx}, S_{yy}, S_{xy}$ değerlerini bulunuz.',
            sheetBox: { left: '2.0%', top: '41.9%', width: '89.8%', height: '19.8%', label: 'Formül 5/8 (7–10. Satırlar)' },
            zoomImg: 'assets/mat105/zoom_ss_corr.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıtta 7–10. Satıra Bak',
                showSheet: true,
                body: 'Formül kâğıdının tam ortasındaki (7–10. satır) <strong>$S_{xx}, S_{yy}, S_{xy}$</strong> bloklarını aç. Önce 5 toplamı tablodan çıkaracağız.',
                cap: '1) Tüm regresyon ve ANOVA bu bloktan (Formül 5/8) başlar!'
              },
              {
                badge: 'Adım 2 · Altın 5 Toplamı Hesapla (n = 5)',
                body: 'Hesap makinesiyle sütun toplamlarını al:',
                calc: '∑x  = 1+2+3+4+5 = 15       (x̄ = 15/5 = 3)\n∑y  = 4+5+7+9+10 = 35      (ȳ = 35/5 = 7)\n∑x² = 1+4+9+16+25 = 55\n∑y² = 16+25+49+81+100 = 271\n∑xy = 4+10+21+36+50 = 121',
                cap: '2) 5 toplam hazır: 15, 35, 55, 271, 121 (ve $\\bar{x}=3, \\bar{y}=7$).'
              },
              {
                badge: 'Adım 3 · Sxx, Syy, Sxy Hesabı',
                body: '7–8. satırdaki kısa formüllere koy:',
                calc: 'Sxx = 55  - (15² / 5)     = 55  - 45  = 10\nSyy = 271 - (35² / 5)     = 271 - 245 = 26\nSxy = 121 - (15 × 35 / 5) = 121 - 105 = 16',
                verdict: '✓ Sxx = 10 · Syy = 26 · Sxy = 16 (Sxx ve Syy asla negatif olamaz!)',
                cap: '3) Tertemiz tam sayılar: $S_{xx}=10$, $S_{yy}=26$, $S_{xy}=16$!'
              }
            ]
          }
        },
        {
          tag: 'Soru 2/3 · Korelasyon r & t_r Testi',
          title: 'Korelasyon (r), Yorum & t_r Anlamlılık Testi',
          lead: 'Sxx=10, Syy=26, Sxy=16 elimizde! Şimdi 9. satırdan r\'yi, hemen altından t_r testini (sd = n − 2) yapalım.',
          bullets: [
            '<strong>$r$ yorumu:</strong> İşaret yönü ($+$ pozitif, $-$ negatif), $|r|$ gücü ($0.80+$ çok güçlü) anlatır.',
            '<strong>Anlamlılık testi ($H_0: \\rho = 0$):</strong> $t_r = \\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}$ ($sd = n - 2$!).'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru (Devam):</strong> $n=5, S_{xx}=10, S_{yy}=26, S_{xy}=16$ için korelasyon katsayısını ($r$) ve belirtme katsayısını ($R^2$) hesaplayıp yorumlayınız; $\\alpha=0.05$ düzeyinde korelasyon anlamlı mıdır?',
            sheetBox: { left: '2.0%', top: '41.9%', width: '89.8%', height: '19.8%', label: 'Formül 5/8 (9–10. Satır — r, t_r, R²)' },
            zoomImg: 'assets/mat105/zoom_ss_corr.png',
            steps: [
              {
                badge: 'Adım 1 · Korelasyon (r) & R² Hesabı',
                showSheet: true,
                body: '9. satırdaki $r$ ve 10. satırdaki $R^2 = r^2$ formüllerine koy:',
                calc: 'r  = 16 / √(10 × 26) = 16 / √260 = 16 / 16.1245 = +0.9923\nR² = r² = (0.9923)² = 0.9846  (%98.46)',
                cap: '1) $r = +0.9923$ (çok güçlü pozitif ilişki) ve $R^2 = 0.9846$!'
              },
              {
                badge: 'Adım 2 · Ezber R² Yorum Cümlesi',
                body: 'Sınavda $R^2$ yorumu sorulursa kelimesi kelimesine şu şablonu yaz:',
                verdict: '✓ "Puan (Y) değişkenindeki toplam değişimin %98.46\'sı çalışma saati (X) tarafından açıklanmaktadır."',
                cap: '2) Bu tek cümle sınavda R² yorumundan tam puan getirir!'
              },
              {
                badge: 'Adım 3 · Korelasyon Anlamlılık Testi (t_r)',
                body: '$H_0: \\rho = 0$ vs $H_1: \\rho \\neq 0$ (çift kuyruk, $sd = n - 2 = 3$):',
                calc: 't_r = (0.9923 × √3) / √(1 - 0.9846)\n    = 1.7187 / √0.0154 = 1.7187 / 0.1240 = 13.856',
                table: 't-Tablosu (sd = n - 2 = 3, çift kuyruk α = 0.05): t_kritik = ±3.182',
                verdict: '✓ 13.856 > 3.182 ⇒ H₀ RED! X ile Y arasındaki doğrusal korelasyon anlamlıdır.',
                cap: '3) $13.856 > 3.182$ → Korelasyon istatistiksel olarak anlamlıdır ✓'
              }
            ]
          }
        },
        {
          tag: 'Soru 3/3 · Negatif İlişki Pratiği',
          title: 'Sxy Negatif Çıkarsa Ne Olur? (Hızlı Prova)',
          lead: 'Her soru pozitif çıkmaz! X artarken Y azalıyorsa Sxy negatif çıkar — dolayısıyla hem r hem eğim B negatif olur.',
          bullets: [
            '$S_{xx}$ ve $S_{yy}$ kareler toplamı olduğu için <strong>asla negatif çıkamaz</strong>.',
            '$S_{xy} < 0$ ise $r < 0$ ve $B < 0$ olur (ama $R^2 = r^2$ her zaman pozitiftir!).'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru:</strong> $n = 4$ veri için $S_{xx} = 5$, $S_{yy} = 46$, $S_{xy} = -15$ ve $\\bar{x} = 2.5, \\bar{y} = 6$ bulunmuştur. $r$, $R^2$ ve regresyon doğrusunu ($\\hat{y} = A + Bx$) bulunuz.',
            sheetBox: { left: '2.0%', top: '41.9%', width: '89.8%', height: '19.8%', label: 'Formül 5/8 — Negatif Sxy' },
            zoomImg: 'assets/mat105/zoom_ss_corr.png',
            steps: [
              {
                badge: 'Adım 1 · r ve R² (İşarete Dikkat!)',
                body: '$S_{xy} = -15$ olduğu için $r$ negatif, ama $R^2 = r^2$ pozitiftir:',
                calc: 'r  = -15 / √(5 × 46) = -15 / √230 = -0.9891\nR² = (-0.9891)² = 0.9783  (%97.83)',
                cap: '1) $r = -0.9891$ → çok güçlü <strong>negatif</strong> doğrusal ilişki!'
              },
              {
                badge: 'Adım 2 · Negatif Eğim B ve Kesim A',
                body: 'Eğim $B = S_{xy}/S_{xx}$ negatif çıkar; $A = \\bar{y} - B\\bar{x}$ hesabında <strong>eksi–eksi artı</strong> olur:',
                calc: 'B = -15 / 5 = -3.0\nA = 6 - (-3.0)(2.5) = 6 + 7.5 = 13.5\nModel: ŷ = 13.5 - 3x',
                verdict: '✓ Yorum: X 1 birim arttığında Y ortalama 3 birim AZALIR.',
                cap: '2) Eksi–eksi işaret tuzağına düşme: $6 - (-7.5) = 13.5$ ✓'
              }
            ]
          }
        }
      ]
    },

    /* =====================================================================
     * BÖLÜM 6 — FORMÜL 6–8/8: REGRESYON (B,A), ANOVA (F) & KATSAYI TESTLERİ
     * ===================================================================== */
    {
      lessonId: 'mat105-4-2',
      shortTitle: 'Formül 6–8/8 · ANOVA',
      moduleLabel: 'Regresyon & ANOVA',
      scenes: [
        {
          tag: 'Soru 1/4 · Formül 6/8 (B ve A)',
          title: 'Regresyon Katsayıları (B, A), Tahmin & Yorum',
          lead: 'Ana veri setimize devam ediyoruz (Sxx=10, Sxy=16, x̄=3, ȳ=7). Kağıdın 11. satırından (Formül 6/8) doğruyu kurup yorumlayalım.',
          bullets: [
            'Önce <strong>$B = S_{xy}/S_{xx}$</strong>, sonra <strong>$A = \\bar{y} - B\\bar{x}$</strong>.',
            '<strong>Eğim ($B$) yorumu:</strong> "X 1 birim artınca Y ortalama $B$ birim artar."'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru (Devam):</strong> $S_{xx}=10, S_{xy}=16, \\bar{x}=3, \\bar{y}=7$ için regresyon denklemini ($\\hat{y} = A + Bx$) kurun, $B$ ve $A$\'yı yorumlayın ve $x = 6$ saat çalışan öğrencinin puanını tahmin edin.',
            sheetBox: { left: '2.0%', top: '61.5%', width: '81.1%', height: '5.3%', label: 'Formül 6/8 (11. Satır — B ve A)' },
            zoomImg: 'assets/mat105/zoom_reg_coef.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıtta 11. Satıra Git',
                showSheet: true,
                body: 'Formül 6/8 (11. satır): Önce eğim $B = \\hat{\\beta}_1$, sonra kesim $A = \\hat{\\beta}_0$!',
                cap: '1) Kağıdın 11. satırı: B ve A katsayıları.'
              },
              {
                badge: 'Adım 2 · B, A ve x=6 Tahmini',
                body: 'Değerleri yerleştir:',
                calc: 'B = Sxy / Sxx = 16 / 10 = 1.6\nA = ȳ - B·x̄   = 7 - (1.6)(3) = 7 - 4.8 = 2.2\nModel:  ŷ = 2.2 + 1.6x\nx = 6 için tahmin: ŷ(6) = 2.2 + 1.6(6) = 11.8',
                cap: '2) Model $\\hat{y} = 2.2 + 1.6x$ ve $x=6$ için tahmin $11.8$.'
              },
              {
                badge: 'Adım 3 · Tam Puanlık Sözel Yorumlar',
                body: 'Sınav kağıdına bu 2 cümleyi mutlaka yaz:',
                verdict: '✓ B=1.6: Çalışma süresi 1 saat artınca puan ortalama 1.6 puan artar. | A=2.2: Hiç çalışmayan (X=0) birinin tahmini puanı 2.2\'dir.',
                cap: '3) Katsayıları yorumlamayı asla unutma — hocanın özel puan ayırdığı yer!'
              }
            ]
          }
        },
        {
          tag: 'Soru 2/4 · Formül 7/8 (ANOVA & F)',
          title: '4 Satırlı ANOVA Tablosu Kurma & F-Tablosu Okuma',
          lead: 'Sınavın en büyük puanlı adımı! Kağıdın 12–15. satırından (Formül 7/8) SST, SSR, SSE hesaplayıp 4 satırlı ANOVA tablosunu tek seferde dolduralım.',
          bullets: [
            '<strong>Kısayol zinciri:</strong> $SST = S_{yy}$ · $SSR = B \\cdot S_{xy}$ · $SSE = SST - SSR$.',
            '<strong>$F$ testi:</strong> $MSR = SSR/1$, $MSE = SSE/(n-2)$, $F = MSR/MSE$ → <strong>F-Tablosu $(1,\\; n-2)$</strong>!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru (Devam):</strong> $n=5, S_{yy}=26, S_{xy}=16, B=1.6$ için ANOVA tablosunu kurunuz ve $\\alpha=0.05$ düzeyinde regresyon modelinin anlamlı olup olmadığını ($F$ testi) belirleyiniz.',
            sheetBox: { left: '2.0%', top: '66.6%', width: '81.1%', height: '17.1%', label: 'Formül 7/8 (12–15. Satır — ANOVA)' },
            zoomImg: 'assets/mat105/zoom_anova.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıtta 12–15. Satıra Bak',
                showSheet: true,
                body: 'Formül 7/8: $SST, SSR, SSE$ ve $F = MSR / MSE$ burada!',
                cap: '1) Formül 7/8 ile önce 3 kareler toplamını buluyoruz.'
              },
              {
                badge: 'Adım 2 · SST, SSR, SSE Hesabı',
                body: 'Hepsi hazır sayılardan 10 saniyede çıkar:',
                calc: 'SST = Syy = 26.0\nSSR = B × Sxy = 1.6 × 16 = 25.6\nSSE = SST - SSR = 26.0 - 25.6 = 0.4',
                cap: '2) Sağlama: $SSR/SST = 25.6/26 = 0.9846 = R^2$ — birebir tuttu ✓'
              },
              {
                badge: 'Adım 3 · ANOVA Tablosunu Doldur',
                body: 'Sınav kağıdına tam olarak bu tabloyu çiz ($sd_1 = 1$, $sd_2 = n - 2 = 3$):',
                calc: 'Kaynak     | sd |  KT (SS) |  KO (MS)       |   F\n-----------+----+----------+----------------+---------\nRegresyon  |  1 |   25.6   | 25.6 / 1 = 25.6| 192.0\nHata       |  3 |    0.4   | 0.4 / 3 = 0.133|\nToplam     |  4 |   26.0   |                |',
                cap: '3) $F = 25.6 / 0.1333 = 192.0$ çıktı!'
              },
              {
                badge: 'Adım 4 · F-Tablosu Okuma & Karar',
                body: 'F-tablosunda (α=0.05) <strong>üst sütun $sd_1 = 1$</strong>, <strong>sol satır $sd_2 = n - 2 = 3$</strong> kesişimini oku:',
                table: 'F-Tablosu (α = 0.05; sd₁ = 1, sd₂ = 3): F_kritik = 10.13',
                verdict: '✓ 192.0 > 10.13 ⇒ H₀ RED! Kurulan regresyon modeli istatistiksel olarak anlamlıdır.',
                cap: '4) $F$ testinde her zaman tek (sağ) kuyruk bakılır: $192 > 10.13$ → Model anlamlı ✓'
              }
            ]
          }
        },
        {
          tag: 'Soru 3/4 · Formül 8/8 (t_β₁ Testi)',
          title: 'Katsayı t-Testi & Altın Sağlama (t² = F!)',
          lead: 'Kağıdın en alt bloğu (Formül 8/8): Önce hata standart sapması s = √MSE, sonra eğimin standart hatası s_B ve t_B bulunur. Ve mükemmel sağlama: t² tam F\'ye eşit çıkar!',
          bullets: [
            '$s = \\sqrt{MSE}$, $s_{\\hat{\\beta}_1} = s / \\sqrt{S_{xx}}$, $t_{\\hat{\\beta}_1} = \\hat{\\beta}_1 / s_{\\hat{\\beta}_1}$.',
            '<strong>Altın sağlama:</strong> $t_{\\hat{\\beta}_1}^2 = F$ tutuyorsa bütün regresyon ve ANOVA hesapların %100 doğrudur!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru (Devam):</strong> $MSE = 0.1333, S_{xx} = 10, \\hat{\\beta}_1 = 1.6, n = 5$ için eğim katsayısının anlamlılık testini ($H_0: \\beta_1 = 0$, $\\alpha=0.05$) yapınız.',
            sheetBox: { left: '2.0%', top: '83.6%', width: '96.4%', height: '15.5%', label: 'Formül 8/8 (16–18. Satırlar)' },
            zoomImg: 'assets/mat105/zoom_reg_inf.png',
            steps: [
              {
                badge: 'Adım 1 · Kağıdın En Altına Bak (Formül 8/8)',
                showSheet: true,
                body: '16–18. satırlar: $s$, $s_{\\hat{\\beta}_1}$, $t_{\\hat{\\beta}_1}$ ve Güven Aralığı formülleri burada!',
                cap: '1) Kağıdın en son bloğu (Formül 8/8)!'
              },
              {
                badge: 'Adım 2 · s, s_B ve t_B Hesabı',
                body: 'Adım adım hesap makinesi:',
                calc: 's   = √MSE = √0.1333 = 0.3651\ns_B = s / √Sxx = 0.3651 / √10 = 0.1155\nt_B = B / s_B  = 1.6 / 0.1155 = 13.856',
                cap: '2) Bak: $t_B = 13.856$ — hem $t_r = 13.856$ ile aynı, hem de $13.856^2 = 192.0 = F$!!'
              },
              {
                badge: 'Adım 3 · t-Tablosu (sd = n − 2 = 3) & Karar',
                body: 'Çift kuyruk $\\alpha = 0.05$ ve $sd = 3$:',
                table: 't-Tablosu (sd = 3, çift kuyruk α = 0.05): t_kritik = ±3.182',
                verdict: '✓ 13.856 > 3.182 ⇒ H₀ RED! Eğim katsayısı β₁ anlamlıdır (Sağlama: t² = 192 = F ✓).',
                cap: '3) Sınavda $t_B^2 = F$ sağlaman tuttuysa bu 25–30 puanlık sorudan %100 emin olabilirsin!'
              }
            ]
          }
        },
        {
          tag: 'Soru 4/4 · Formül 8/8 (Güven Aralığı)',
          title: 'Eğim (β₁) İçin %95 Güven Aralığı & 0 Yorumu',
          lead: 'Aynı Formül 8/8\'in en son satırı: Katsayı için güven aralığı kurup "aralık 0\'ı içeriyor mu?" kontrolünü yapalım.',
          bullets: [
            'Formül: $\\hat{\\beta}_1 \\pm t_{\\alpha/2,\\; n-2} \\cdot s_{\\hat{\\beta}_1}$.',
            '<strong>0 Kuralı:</strong> Aralık <strong>0\'ı içermiyorsa</strong> (ikisi de $+$ veya ikisi de $-$) katsayı anlamlıdır!'
          ],
          visual: 'mat-drill',
          drill: {
            question: '<strong>Soru (Devam):</strong> $\\hat{\\beta}_1 = 1.6$, $s_{\\hat{\\beta}_1} = 0.1155$ ve $n = 5$ ($sd = 3$) için $\\beta_1$\'in %95 güven aralığını bulun ve yorumlayın.',
            sheetBox: { left: '2.0%', top: '83.6%', width: '96.4%', height: '15.5%', label: 'Formül 8/8 (En Alt Satır — GA)' },
            zoomImg: 'assets/mat105/zoom_reg_inf.png',
            steps: [
              {
                badge: 'Adım 1 · En Alt Satırdaki GA Formülü',
                showSheet: true,
                body: 'Formül 8/8\'in en son satırından $\\hat{\\beta}_1 \\pm t_{\\alpha/2,\\; n-2}\\, s_{\\hat{\\beta}_1}$ formülünü al.',
                cap: '1) Az önce bulduğun $B = 1.6$, $s_B = 0.1155$ ve $t_{0.025;3} = 3.182$ hazır!'
              },
              {
                badge: 'Adım 2 · Alt ve Üst Sınırı Hesapla',
                body: 'Hata payını ($t \\times s_B$) çıkarıp ekle:',
                calc: 'Hata Payı = 3.182 × 0.1155 = 0.3675\nAlt Sınır = 1.6 - 0.3675 = 1.2325\nÜst Sınır = 1.6 + 0.3675 = 1.9675',
                table: 't-Tablosu (sd = 3, çift kuyruk α = 0.05): t = 3.182',
                cap: '2) %95 Güven Aralığı: $[1.2325,\\; 1.9675]$.'
              },
              {
                badge: 'Adım 3 · 0 İçerme Yorumu',
                body: 'Aralığın iki ucu da pozitif — yani <strong>0 bu aralığın içinde DEĞİL</strong>:',
                verdict: '✓ 0 ∉ [1.2325, 1.9675] ⇒ %95 güvenle gerçek eğim β₁ sıfırdan farklı (anlamlı) ve 1.23 ile 1.97 arasındadır!',
                cap: '3) Tüm 8 formül bloğu (1/8 → 8/8) bitti! Sıradaki adım: Final Provası ✓'
              }
            ]
          }
        }
      ]
    }
  ]
};
