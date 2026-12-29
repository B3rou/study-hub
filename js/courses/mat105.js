/**
 * MAT105 — Olasılık ve İstatistik - Final
 * Formül kâğıdı görsel konum haritası (highlight + zoom-in), grafik çizimleri, sözel ezberler,
 * adım adım hipotez testleri ve tam regresyon–ANOVA rotası.
 */
window.COURSE_MAT105 = {
  id: 'mat105',
  code: 'MAT105',
  shortTitle: 'Olasılık & İstatistik - Final',
  title: 'MAT105 — Olasılık ve İstatistik - Final',
  term: 'Final Hazırlık',
  description:
    'Sınavda yanında götürebileceğin formül kâğıdındaki her formülü kağıttaki yeri + yakın görünümüyle eşleştiren, sözel ezberleri, grafik çizimlerini, hipotez testlerini ve tam Regresyon–ANOVA adımlarını öğreten çalışma rotası.',
  classroomUrl: 'https://classroom.google.com/',
  modules: [
    {
      id: 'mat105-pre',
      stepLabel: 'Başlangıç',
      title: 'Sınav Yapısı & Formül Kâğıdı Haritası',
      priority: 'base',
      priorityLabel: 'Genel Bakış',
      lessons: [
        {
          id: 'mat105-pre-1',
          title: 'Bu Kursta Ne Var? (Formül Kâğıdı Rehberi)',
          subtitle: 'Final sınavının 3 ana bloğunu ve sınavda kullanacağın formül kâğıdının tamamını tek bakışta tanı.',
          priority: 'base',
          priorityLabel: 'Hızlı Özet',
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Sınavda <strong>Z, t ve F tabloları</strong>, <strong>vize + final formül kâğıtları</strong> ve <strong>hesap makinesi</strong> serbesttir; dokümanlar üzerine yazı/işaretleme yapmak yasaktır.',
            '<strong>3 Ana Sınav Bloğu:</strong> (1) Tek soruda toplanmış <em>Doğru/Yanlış &amp; Eşleştirme</em> (temel olasılık, özel dağılım tanımları, Tip I/II hata, örnekleme), (2) <em>Sayısal Hipotez Testleri</em> (5 adımlı tam uygulama + varyans/standart sapma), (3) <em>Basit Doğrusal Regresyon &amp; ANOVA</em> (serpme diyagramı, katsayılar, $R^2$, ANOVA tablosu, $F$ ve $t$ testleri).',
            'Her derste önce <strong>kağıttaki işaretli konumu</strong>, ardından <strong>yakınlaştırılmış formülü</strong>, ne zaman kullanıldığını ve soru kalıplarını görüp hemen <strong>Soru Çöz</strong> sekmesinde uygulayacaksın.'
          ],
          resources: [
            { name: 'Final Formül Kâğıdı + Arasınav Formül Kâğıdı', tag: 'Formül' },
            { name: 'Z, t ve F Dağılım Tabloları', tag: 'Tablo' },
            { name: 'Final Çalışma Soruları (özellikle 9, 13, 15, 16, 17)', tag: 'Çalışma' }
          ],
          summary: `
            <h4>Sınavda Önünde Duracak Final Formül Kâğıdının Tamamı</h4>
            <p>Aşağıdaki kağıdı gözünle 3 ana bölgeye ayır: <strong>Üst 1/3</strong> = Standart Hatalar &amp; Hipotez Testleri ($Z_H, t_H$), <strong>Orta 1/3</strong> = Kareler Toplamları ($S_{xx}, S_{yy}, S_{xy}$), Korelasyon ($r, t_r, R^2$) ve Regresyon Katsayıları ($B, A$), <strong>Alt 1/3</strong> = ANOVA ($SST, SSR, SSE, F$) ve Katsayı Testleri ($s_{\\hat{\\beta}}, t_{\\hat{\\beta}}, \\text{GA}$).</p>
            <div class="formula-sheet-full-wrap">
              <img src="assets/mat105/sheet.png" alt="Final Formül Kâğıdı Tam Görünüm" loading="lazy" />
            </div>
          `
        }
      ]
    },
    {
      id: 'mat105-step-1',
      stepLabel: 'Adım 1',
      title: 'Sözel Ezberler: Doğru/Yanlış & Eşleştirme',
      priority: 'critical',
      priorityLabel: 'Tek Soruda Toplu',
      lessons: [
        {
          id: 'mat105-1-1',
          title: 'Temel Olasılık, Özel Dağılımlar, Hata Türleri & Örnekleme',
          subtitle: 'Sınavdaki Doğru/Yanlış ve Eşleştirme sorusunda çıkacak tüm sözel tanımları tek kartta ezberleyeceksin.',
          priority: 'critical',
          priorityLabel: 'Ezber Kartı',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>En klasik D/Y tuzağı:</strong> Ayrık (bağdaşmayan) olaylar ($A \\cap B = \\emptyset$) ile <strong>bağımsız olaylar</strong> ($P(A \\cap B) = P(A)P(B)$) aynı şey DEĞİLDİR! (Sıfırdan farklı olasılıklı iki ayrık olay asla bağımsız olamaz.)',
            '<strong>Tip I Hata ($\\alpha$):</strong> Doğru olan $H_0$\'ı yanlışlıkla reddetmek. <strong>Tip II Hata ($\\beta$):</strong> Yanlış olan $H_0$\'ı reddetmemek. $n$ artarsa her iki hata da azalır.',
            '<strong>Örneklem genişliği ($n$) yorumu:</strong> $n$ büyüdükçe standart hata ($\\sigma/\\sqrt{n}$) küçülür, güven aralığı daralır ve CLT gereği ($n \\ge 30$) $\\bar{X}$ normal dağılıma yaklaşır.'
          ],
          resources: [
            { name: 'Hafta 1–6 Temel Kavramlar & Özel Dağılım Tanımları', tag: 'Arasınav Sözel' },
            { name: 'Hafta 8–10 Örnekleme Türleri, CLT & Hipotez Hata Türleri', tag: 'Final Sözel' }
          ],
          summary: `
            <h4>1. Temel Olasılık Sözel Karşılıkları</h4>
            <div class="formula-box formula-stack">
              <div><strong>Ayrık (Bağdaşmayan) Olaylar:</strong> Aynı anda gerçekleşemezler $\\implies P(A \\cap B) = 0$.</div>
              <div><strong>Bağımsız Olaylar:</strong> Birinin gerçekleşmesi diğerinin olasılığını değiştirmez $\\implies P(A \\cap B) = P(A)\\cdot P(B)$ ve $P(A \\mid B) = P(A)$.</div>
              <div><strong>Koşullu Olasılık:</strong> $B$ olayının gerçekleştiği bilindiğinde $A$\'nın olasılığı: $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$.</div>
            </div>

            <h4>2. Özel Dağılımların 1 Cümlelik Değişken Tanımları (Eşleştirme)</h4>
            <div class="formula-box formula-stack">
              <div><strong>Bernoulli:</strong> Tek bir denemede başarı ($1$) veya başarısızlık ($0$) sonucunu veren kesikli değişken.</div>
              <div><strong>Binom ($B(n, p)$):</strong> Bağımsız $n$ sabit denemede (iade ile) elde edilen <strong>toplam başarı sayısı</strong>.</div>
              <div><strong>Geometrik:</strong> Bağımsız denemelerde <strong>ilk başarıyı elde edene kadar</strong> yapılan deneme sayısı.</div>
              <div><strong>Negatif Binom:</strong> Bağımsız denemelerde <strong>$k$. başarıyı elde edene kadar</strong> yapılan deneme sayısı.</div>
              <div><strong>Hipergeometrik:</strong> Sonlu kitleden <strong>iadesiz</strong> çekilen $n$ örneklemdeki başarı sayısı.</div>
              <div><strong>Poisson ($\\lambda$):</strong> Belirli bir zaman, alan veya hacimde nadir olayların <strong>gerçekleşme sayısı</strong>.</div>
              <div><strong>Sürekli Düzgün ($U(a, b)$):</strong> $[a, b]$ aralığındaki her alt aralığın eşit olasılığa sahip olduğu sürekli değişken.</div>
              <div><strong>Üstel ($\\lambda$):</strong> Poisson sürecinde ardışık iki olay arasında geçen <strong>bekleme süresi</strong> (belleksizlik özelliği).</div>
              <div><strong>Normal ($N(\\mu, \\sigma^2)$):</strong> Çan eğrisi şeklinde simetrik, ortalama = medyan = mod olan sürekli dağılım.</div>
            </div>

            <h4>3. Hipotez Testi Hata Türleri (Tip I vs Tip II) &amp; Örnekleme Türleri</h4>
            <div class="formula-box formula-stack">
              <div><strong>Tip I Hata ($\\alpha$ — Anlamlılık Düzeyi):</strong> Gerçekte <strong>doğru olan $H_0$\'ı reddetmek</strong> (yanlış alarm).</div>
              <div><strong>Tip II Hata ($\\beta$):</strong> Gerçekte <strong>yanlış olan $H_0$\'ı reddetmemek</strong> (gözden kaçırma). Testin Gücü $= 1 - \\beta$.</div>
              <div><strong>Basit Rastgele Örnekleme:</strong> Kitleden her birimin seçilme olasılığı eşittir.</div>
              <div><strong>Tabakalı Örnekleme:</strong> Kitle homojen alt gruplara (tabakalara, ör. bölüm/cinsiyet) ayrılır, her tabakadan rastgele örnek çekilir.</div>
              <div><strong>Küme Örnekleme:</strong> Kitle doğal kümelere (ör. okullar/mahalleler) ayrılır, rastgele seçilen kümelerin <strong>tamamı</strong> incelenir.</div>
              <div><strong>Sistematik Örnekleme:</strong> Listeden rastgele bir başlangıçtan sonra her $k$. birim (ör. her 10. ürün) seçilir.</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'mat105-step-2',
      stepLabel: 'Adım 2',
      title: 'Çizilecek Grafikler, Varyans & Standart Hatalar',
      priority: 'high',
      priorityLabel: 'Grafik + Temel',
      lessons: [
        {
          id: 'mat105-2-1',
          title: 'Serpme Diyagramı, Red Bölgesi Eğrisi & Standart Sapma / Hatalar',
          subtitle: 'Sınavda çizmen gereken iki temel grafiği, ham veriden varyans/standart sapma hesabını ve formül kâğıdının ilk bloğunu öğreneceksin.',
          priority: 'high',
          priorityLabel: 'Çizim & İlk Blok',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Serpme Diyagramı (Scatter Plot):</strong> Yatay eksen daima <strong>bağımsız değişken ($X$)</strong>, düşey eksen <strong>bağımlı değişken ($Y$)</strong> olur; noktaları işaretleyip genel doğrusal eğilimi (pozitif/negatif/yok) tek cümleyle yorumla.',
            '<strong>Örneklem Varyansı ($s^2$) Tuzağı:</strong> Paydada daima <strong>$n - 1$</strong> vardır! Ayrıca soruda <em>varyans $s^2 = 0.64$</em> verilmişse standart sapma $s = \\sqrt{0.64} = 0.8$\'dir — karekökü almayı sakın unutma!',
            '<strong>Standart Hata (SE):</strong> Kitle standart sapması $\\sigma$ biliniyorsa $\\sigma/\\sqrt{n}$ ($Z$ testi), bilinmeyip örneklem $S$ verildiyse $S/\\sqrt{n}$ ($t$ testi).'
          ],
          resources: [
            { name: 'Hafta 2 — Varyans & Standart Sapma', tag: 'Temel' },
            { name: 'Hafta 8–12 — Serpme Diyagramı & Standart Hata Formülleri', tag: 'Grafik' }
          ],
          summary: `
            <h4>1. Çizmen Gereken 2 Temel Sınav Grafiği</h4>
            <div class="diagram-box">
              <svg viewBox="0 0 540 185" width="520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Serpme Diyagramı ve Hipotez Testi Red Bölgesi">
                <!-- Left: Scatter Plot -->
                <text x="125" y="18" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">1) Serpme Diyagramı (Scatter Plot)</text>
                <line x1="35" y1="150" x2="230" y2="150" stroke="var(--border-strong)" stroke-width="1.6"/>
                <line x1="35" y1="150" x2="35" y2="32" stroke="var(--border-strong)" stroke-width="1.6"/>
                <text x="234" y="154" fill="var(--text-muted)" font-size="11">X</text>
                <text x="22" y="36" fill="var(--text-muted)" font-size="11">Y</text>
                <line x1="48" y1="136" x2="215" y2="46" stroke="var(--primary)" stroke-width="2" stroke-dasharray="5 3"/>
                <circle cx="62" cy="132" r="4" fill="var(--text-main)"/>
                <circle cx="95" cy="110" r="4" fill="var(--text-main)"/>
                <circle cx="130" cy="95" r="4" fill="var(--text-main)"/>
                <circle cx="165" cy="72" r="4" fill="var(--text-main)"/>
                <circle cx="200" cy="52" r="4" fill="var(--text-main)"/>
                <text x="132" y="172" text-anchor="middle" fill="var(--text-secondary)" font-size="10">Pozitif doğrusal ilişki (ŷ = A + Bx)</text>

                <line x1="268" y1="15" x2="268" y2="175" stroke="var(--border)" stroke-width="1"/>

                <!-- Right: Rejection Region Bell Curve -->
                <text x="405" y="18" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">2) Normal / t Eğrisi &amp; Red Bölgesi</text>
                <line x1="290" y1="150" x2="520" y2="150" stroke="var(--border-strong)" stroke-width="1.6"/>
                <path d="M 295 150 C 335 148, 365 48, 405 48 C 445 48, 475 148, 515 150" fill="none" stroke="var(--text-main)" stroke-width="2"/>
                <path d="M 468 118 C 483 138, 498 148, 515 150 L 468 150 Z" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.2"/>
                <line x1="468" y1="115" x2="468" y2="154" stroke="var(--danger)" stroke-width="1.8"/>
                <line x1="405" y1="48" x2="405" y2="150" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3"/>
                <text x="405" y="164" text-anchor="middle" fill="var(--text-muted)" font-size="10">0 (H₀ Kabul)</text>
                <text x="468" y="166" text-anchor="middle" fill="var(--danger)" font-size="10" font-weight="700">t_kritik</text>
                <text x="496" y="138" text-anchor="middle" fill="var(--danger)" font-size="10" font-weight="700">α (Red)</text>
              </svg>
              <div class="diagram-caption">Sol: Regresyonda eksenleri ve (xᵢ, yᵢ) noktalarını işaretleyip doğru eğilimini çiz. Sağ: Hipotez testinde kritik değeri ve red bölgesini göster.</div>
            </div>

            <h4>2. Ham Veriden Varyans ($s^2$) ve Standart Sapma ($s$)</h4>
            <div class="formula-box formula-stack">
              <div>$$\\bar{x} = \\frac{\\sum x_i}{n}, \\qquad s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1} = \\frac{\\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}}{n - 1}, \\qquad s = \\sqrt{s^2}$$</div>
            </div>

            <h4>3. Formül Kâğıdı #1 — Standartlaştırma &amp; Standart Hatalar ($Z, \\sigma_{\\bar{X}}, S_{\\bar{X}}, S_p^2$)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (Üst 1–3. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:4.8%;width:85.7%;height:16.2%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Yakın Görünüm (Formülün Kendisi)</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_se.png" alt="Standart Hatalar Yakın Görünüm" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <p><strong>Amacı:</strong> Ortalama veya oran tahminlerinin ne kadar oynaklık (standart hata) taşıdığını hesaplamak ve iki bağımsız küçük örneklemde birleştirilmiş varyansı ($S_p^2$) bulmak.</p>
                  <p><strong>Soru Kalıbı:</strong> <em>"Kitle standart sapması $\\sigma$ biliniyor / bilinmiyor"</em>, <em>"iki bağımsız grup varyansları eşit varsayımıyla $S_p^2$ bulunuz"</em>.</p>
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    {
      id: 'mat105-step-3',
      stepLabel: 'Adım 3',
      title: 'Sayısal Hipotez Testleri (Tek & İki Kitle)',
      priority: 'critical',
      priorityLabel: 'Kesin Sayısal',
      lessons: [
        {
          id: 'mat105-3-1',
          title: 'Tek Kitle Ortalaması (Z / t) ve Tek Kitle Oranı (Z)',
          subtitle: '5 adımlı hipotez testi şablonunu ve formül kâğıdının 4. satırındaki tek kitle testlerini kusursuz uygulayacaksın.',
          priority: 'critical',
          priorityLabel: '5 Adım Şablon',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Her hipotez testinde şu 5 adımı mutlaka yaz:</strong> (1) $H_0$ ve $H_1$\'i kur, (2) $\\alpha$ ve kuyruk yönünü belirle ($\\neq$ çift, $>$ sağ, $<$ sol), (3) Test istatistiğini ($Z_H$ veya $t_H$) hesapla, (4) Tablodan kritik değeri bul ($t_{\\alpha, n-1}$ veya $Z_\\alpha$), (5) Karar ($H_0$ red / reddedilemez) + <strong>sözel sonuç cümlesi</strong>!',
            '<strong>$Z$ mi $t$ mi?</strong> Kitle standart sapması $\\sigma$ <strong>biliniyorsa</strong> (veya $n \\ge 30$ büyük örneklemde) $\\to$ $Z_H$; $\\sigma$ <strong>bilinmiyor</strong> ve örneklem $S$ verildiyse ($n < 30$) $\\to$ <strong>$t_H$ ($df = n - 1$)</strong>.',
            'Çalışma soruları <strong>Soru 9 (pompa/makine)</strong> bu kalıbın birebir örneğidir: $s^2 = 0.64 \\implies s = 0.8$!'
          ],
          resources: [
            { name: 'Hafta 10 — Hipotez Testleri ve Karar Teorisi', tag: 'Teorik' },
            { name: 'Final Çalışma Soruları — Soru 9 (Tek Kitle t-Testi)', tag: 'Çalışma' }
          ],
          summary: `
            <h4>Formül Kâğıdı #2 — Tek Kitle Hipotez Testleri (4. Satır)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (4. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:21.0%;width:63.3%;height:5.5%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Yakın Görünüm (Formülün Kendisi)</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_hyp_one.png" alt="Tek Kitle Hipotez Testleri" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <p><strong>Amacı:</strong> Tek bir örneklemden elde edilen ortalama ($\\bar{X}$) veya oranın ($\\hat{p}$), iddia edilen hedef değerden ($\\mu_0$ veya $P_0$) istatistiksel olarak anlamlı biçimde farklı/büyük/küçük olup olmadığını test etmek.</p>
                  <p><strong>Kullanım &amp; Soru Kalıpları:</strong><br>
                  • <strong>$Z_H$ (soldaki):</strong> Kitle $\\sigma$ verilmişse.<br>
                  • <strong>$t_H$ (ortadaki):</strong> Örneklem $S$ veya $S^2$ verilmişse ($sd = n - 1$). <em>"14 makine denendi, ortalama 13.3, varyans 0.64; 13\'ten fazla mı?"</em><br>
                  • <strong>$Z_H$ (sağdaki — oran):</strong> Yüzde/oran verilirse (<em>"ürünlerin %40\'ı kusurlu iddiası"</em>) — paydada daima <strong>$P_0$</strong> kullanılır!</p>
                </div>
              </div>
            </div>
          `
        },
        {
          id: 'mat105-3-2',
          title: 'İki Kitle Ortalaması (Bağımsız / Bağımlı) & İki Oran Testi',
          subtitle: 'İki farklı grup karşılaştırması, öncesi–sonrası eşleştirilmiş (bağımlı) t-testi ve iki oran (p₁ = p₂) testini kağıttaki yerleriyle kavrayacaksın.',
          priority: 'critical',
          priorityLabel: 'Bağımlı / Bağımsız',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Bağımsız mı Bağımlı mı?</strong> İki farklı grup (A makinesi vs B makinesi, erkekler vs kadınlar) $\\to$ <strong>Bağımsız</strong> ($df = n_1 + n_2 - 2$, $S_p^2$ kullan). <strong>Aynı kişilere/nesnelere</strong> öncesi ve sonrası ölçüm yapıldıysa $\\to$ <strong>Bağımlı (Eşleştirilmiş)</strong>: $D_i = X_{1i} - X_{2i}$ farklarını al, $t_H = \\bar{D}/(S_D/\\sqrt{n})$, $df = n - 1$!',
            '<strong>İki Oran ($p_1 = p_2$) Testi (Soru 15 kalıbı):</strong> Önce ortak oranı hesapla: $\\bar{p} = \\dfrac{x_1 + x_2}{n_1 + n_2}$, sonra 6. satırdaki $Z_H$ formülüne koy.'
          ],
          resources: [
            { name: 'Final Çalışma Soruları — Soru 13, 15, 16, 17', tag: 'Çalışma' }
          ],
          summary: `
            <h4>Formül Kâğıdı #3 — İki Kitle Ortalaması: Bağımsız ($Z_H, t_H$) ve Bağımlı ($t_H$)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (5. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:26.2%;width:66.3%;height:8.0%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Yakın Görünüm (Formülün Kendisi)</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_hyp_two.png" alt="İki Kitle Ortalaması Testleri" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <p><strong>Soldaki ($Z_H$):</strong> İki bağımsız grupta $\\sigma_1, \\sigma_2$ biliniyorsa.</p>
                  <p><strong>Ortadaki ($t_H$):</strong> İki bağımsız grupta $S_1, S_2$ verildiyse ($sd = n_1 + n_2 - 2$). Önce 2. satırdan <strong>$S_p^2$</strong> bulup karekökünü ($S_p$) al!</p>
                  <p><strong>Sağdaki ($t_H = \\bar{D} / (S_D/\\sqrt{n})$):</strong> <em>"Eğitim öncesi vs sonrası"</em>, <em>"diyet öncesi vs sonrası"</em> gibi <strong>bağımlı (eşleştirilmiş)</strong> verilerde farklar dizisi $D_i$ üzerinden uygulanır ($sd = n - 1$).</p>
                </div>
              </div>
            </div>

            <h4>Formül Kâğıdı #4 — İki Kitle Oranı Karşılaştırması (6. Satır)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (6. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:34.6%;width:34.2%;height:7.3%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Yakın Görünüm (Formülün Kendisi)</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_hyp_prop2.png" alt="İki Oran Hipotez Testi" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <p><strong>Amacı:</strong> İki farklı grubun başarı/kusur oranları eşit mi ($H_0: p_1 = p_2$) test etmek.</p>
                  <p><strong>Kritik ara adım:</strong> $\\bar{p} = \\dfrac{x_1 + x_2}{n_1 + n_2}$ ortak oranını hesapla ($p_1 = x_1/n_1$, $p_2 = x_2/n_2$). Daima <strong>$Z$ tablosu</strong> kullanılır!</p>
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    {
      id: 'mat105-step-4',
      stepLabel: 'Adım 4',
      title: 'Korelasyon, Basit Doğrusal Regresyon & ANOVA',
      priority: 'critical',
      priorityLabel: 'Tam Kapsam / Kesin',
      lessons: [
        {
          id: 'mat105-4-1',
          title: 'Kareler Toplamları (Sxx, Syy, Sxy), Korelasyon (r, tr) & R²',
          subtitle: 'Tüm regresyon ve ANOVA hesaplarının temeli olan Sxx, Syy, Sxy üçlüsünü, korelasyon anlamlılık testini ve R² yorumunu öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Temel Blok',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Altın 5 toplam tablosu:</strong> Verilen $(x, y)$ tablosunun yanına 3 sütun aç: <strong>$x^2$, $y^2$, $xy$</strong>. En alta $\\sum x, \\sum y, \\sum x^2, \\sum y^2, \\sum xy$ toplamlarını yazınca kağıttaki TÜM regresyon formülleri 2 dakikada çıkar!',
            '<strong>$r$ yorumu:</strong> $-1 \\le r \\le +1$. İşaret yönü (pozitif/negatif), $|r|$ gücü ($0.80+$ çok güçlü) gösterir.',
            '<strong>$R^2$ (Belirtme Katsayısı) ezber yorum cümlesi:</strong> <em>"Bağımlı değişken $Y$\'deki toplam değişimin <strong>%($100\\cdot R^2$)\'si</strong> bağımsız değişken $X$ tarafından açıklanmaktadır."</em>'
          ],
          resources: [
            { name: 'Hafta 12 — Korelasyon ve Basit Doğrusal Regresyon', tag: 'Teorik' }
          ],
          summary: `
            <h4>Formül Kâğıdı #5 — $S_{xx}, S_{yy}, S_{xy}$, Korelasyon ($r, t_r$) ve Belirtme Katsayısı ($R^2$)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (7–10. Satırlar)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:41.9%;width:89.8%;height:19.8%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Yakın Görünüm (Formülün Kendisi)</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_ss_corr.png" alt="Kareler Toplamları ve Korelasyon" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <p><strong>Kullanım sırası:</strong><br>
                  1) $S_{xx} = \\sum x^2 - \\frac{(\\sum x)^2}{n}$, &nbsp; $S_{yy} = \\sum y^2 - \\frac{(\\sum y)^2}{n}$, &nbsp; $S_{xy} = \\sum xy - \\frac{(\\sum x)(\\sum y)}{n}$.<br>
                  2) <strong>Korelasyon ($r$):</strong> $r = \\dfrac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}}$.<br>
                  3) <strong>Korelasyon Anlamlılık Testi ($H_0: \\rho = 0$):</strong> $t_r = \\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}$ ($sd = n - 2$).<br>
                  4) <strong>Belirtme Katsayısı:</strong> $R^2 = r^2 = \\dfrac{SSR}{SST}$ (basit doğrusal regresyonda $r$\'nin karesidir!).</p>
                </div>
              </div>
            </div>
          `
        },
        {
          id: 'mat105-4-2',
          title: 'Regresyon Katsayıları, ANOVA Tablosu (F) ve Katsayı Testleri',
          subtitle: 'Katsayı elde edilişi ve sözel yorumu, tam ANOVA tablosu kurulumu, F modeli testi ve t/güven aralığı adımlarını öğreneceksin.',
          priority: 'critical',
          priorityLabel: 'Kesin Büyük Soru',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Eğim ($B = \\hat{\\beta}_1$) ezber yorumu:</strong> <em>"$X$ değişkeni 1 birim arttığında, $Y$ değişkeni ortalama <strong>$\\hat{\\beta}_1$ birim artar (veya negatifse azalır)</strong>."</em>',
            '<strong>Kesim ($A = \\hat{\\beta}_0$) ezber yorumu:</strong> <em>"$X = 0$ olduğunda $Y$\'nin beklenen (tahmini) değeri <strong>$\\hat{\\beta}_0$</strong>\'dır."</em>',
            '<strong>ANOVA altın kontrolü:</strong> $SST = SSR + SSE$, $MSR = SSR / 1$, $MSE = SSE / (n - 2) = s^2$, $F = MSR / MSE$ (karşılaştırılan tablo değeri: $F_{\\alpha,\\; 1,\\; n-2}$). Basit doğrusal regresyonda <strong>$t_{\\hat{\\beta}_1}^2 = F$</strong> — mükemmel sağlama!'
          ],
          resources: [
            { name: 'Hafta 12 — Regresyon, ANOVA Tablosu & F-Tablosu', tag: 'Teorik / Tablo' }
          ],
          summary: `
            <h4>Formül Kâğıdı #6 — Regresyon Katsayıları ($B = \\hat{\\beta}_1$, $A = \\hat{\\beta}_0$)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (11. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:61.5%;width:81.1%;height:5.3%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Yakın Görünüm (Formülün Kendisi)</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_reg_coef.png" alt="Regresyon Katsayıları" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <p><strong>Adım 1:</strong> Önce eğimi bul: $\\hat{\\beta}_1 = B = \\dfrac{S_{xy}}{S_{xx}}$.</p>
                  <p><strong>Adım 2:</strong> Kesimi bul: $\\hat{\\beta}_0 = A = \\bar{y} - B\\bar{x}$.</p>
                  <p><strong>Model denklemi:</strong> $\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x$ (tahmin sorulursa istenen $x$ değerini yerine koy).</p>
                </div>
              </div>
            </div>

            <h4>Formül Kâğıdı #7 — ANOVA Tablosu ($SST, SSR, SSE, F$)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (12–15. Satırlar)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:66.6%;width:81.1%;height:17.1%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Yakın Görünüm (Formülün Kendisi)</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_anova.png" alt="ANOVA Formülleri" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <p><strong>Sınavda çizeceğin 4 satırlı ANOVA Tablosu:</strong></p>
                  <pre class="pseudo-code">Kaynak     | sd    | KT (SS)         | KO (MS)          | F
-----------+-------+-----------------+------------------+----------
Regresyon  | 1     | SSR = B * Sxy   | MSR = SSR / 1    | F = MSR/MSE
Hata       | n - 2 | SSE = SST - SSR | MSE = SSE/(n-2)  |
Toplam     | n - 1 | SST = Syy       |                  |</pre>
                  <p><strong>Model Anlamlılığı ($H_0: \\beta_1 = 0$):</strong> $F > F_{\\alpha,\\; 1,\\; n-2}$ ise $H_0$ red $\\implies$ <strong>model istatistiksel olarak anlamlıdır</strong>.</p>
                </div>
              </div>
            </div>

            <h4>Formül Kâğıdı #8 — Katsayı Standart Hataları, $t$-Testleri ve Güven Aralıkları</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (16–18. Satırlar)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:83.6%;width:96.4%;height:15.5%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Yakın Görünüm (Formülün Kendisi)</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_reg_inf.png" alt="Katsayı Testleri ve Güven Aralıkları" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <p><strong>Önce $s$ (hata standart sapması):</strong> $s = \\sqrt{MSE} = \\sqrt{\\dfrac{SSE}{n - 2}}$.</p>
                  <p><strong>Katsayı anlamlılık testi:</strong> $t_{\\hat{\\beta}_1} = \\dfrac{\\hat{\\beta}_1}{s_{\\hat{\\beta}_1}}$ ($sd = n - 2$). $|t| > t_{\\alpha/2,\\; n-2}$ ise katsayı anlamlıdır.</p>
                  <p><strong>%$(1-\\alpha)$ Güven Aralığı:</strong> $\\hat{\\beta}_1 \\pm t_{\\alpha/2,\\; n-2}\\,s_{\\hat{\\beta}_1}$ (aralık $0$\'ı içermiyorsa $\\beta_1$ anlamlıdır!).</p>
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    {
      id: 'mat105-step-5',
      stepLabel: 'Adım 5',
      title: 'Final Provası (Karma Sınav Simülatörü)',
      priority: 'guaranteed',
      priorityLabel: 'Son Cila',
      lessons: [
        {
          id: 'mat105-5-1',
          title: 'Final Provası — Karma Sınav Simülatörü (Set A & Set B)',
          subtitle: 'Sözel D/Y–Eşleştirme, Tek & İki Kitle Hipotez Testleri ve tam Regresyon–ANOVA içeren 2 komple final provası.',
          priority: 'guaranteed',
          priorityLabel: 'Sınav Provası',
          isPracticeExam: true,
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Formül kâğıdını ve hesap makineni yanına alarak gerçek sınav gibi çöz; bitince <strong>Doğru / Yanlış</strong> işaretleyip eksik konunu gör.'
          ],
          resources: [
            { name: 'Final Formül Kâğıdı + Z, t, F Tabloları', tag: 'Prova' }
          ],
          summary: ''
        }
      ]
    }
  ]
};
