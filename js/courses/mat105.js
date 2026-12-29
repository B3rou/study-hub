/**
 * MAT105 — Olasılık ve İstatistik - Final
 * Sade başlıklar, 1/8–8/8 formül kâğıdı haritası (konum + zoom-in), grafikler ve sınav ezberleri.
 */
window.COURSE_MAT105 = {
  id: 'mat105',
  code: 'MAT105',
  shortTitle: 'Olasılık & İstatistik - Final',
  title: 'MAT105 — Olasılık ve İstatistik - Final',
  term: 'Final Hazırlık',
  description:
    'Formül kâğıdındaki 8 bloğu (1/8–8/8) kağıttaki yeri + yakın görünümüyle eşleştiren, sözel ezberleri, grafik çizimlerini, hipotez testlerini ve Regresyon–ANOVA adımlarını içeren sade final rotası.',
  classroomUrl: 'https://classroom.google.com/',
  modules: [
    {
      id: 'mat105-pre',
      stepLabel: 'Başlangıç',
      title: 'Sınav & Formül Kâğıdı',
      priority: 'base',
      priorityLabel: 'Genel Bakış',
      lessons: [
        {
          id: 'mat105-pre-1',
          title: 'Formül Kâğıdı Haritası',
          subtitle: '3 sınav bloğu ve sınavda kullanacağın 8 formül grubunun tam görünümü.',
          priority: 'base',
          priorityLabel: 'Özet',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Serbestler:</strong> Z, t, F tabloları + vize/final formül kâğıtları + hesap makinesi (üzerine yazı yazmak yasak).',
            '<strong>3 Sınav Bloğu:</strong> (1) D/Y &amp; Eşleştirme, (2) Sayısal Hipotez Testleri (5 adım), (3) Regresyon &amp; ANOVA.',
            '<strong>Çalışma düzeni:</strong> 8 formül grubu <strong>1/8 → 8/8</strong> sırasıyla işlenir; her dersten sonra <strong>Soru Çöz</strong> sekmesinde uygula.'
          ],
          resources: [
            { name: 'Final + Arasınav Formül Kâğıtları', tag: 'Formül' },
            { name: 'Z, t ve F Tabloları', tag: 'Tablo' },
            { name: 'Final Çalışma Soruları (9, 13, 15, 16, 17)', tag: 'Çalışma' }
          ],
          summary: `
            <h4>Final Formül Kâğıdı (Tam Sayfa — 8 Blok)</h4>
            <div class="formula-box formula-stack">
              <div><strong>Üst Bölüm (1/8 – 4/8):</strong> Standart Hatalar, Tek Kitle &amp; İki Kitle Hipotez Testleri.</div>
              <div><strong>Orta Bölüm (5/8 – 6/8):</strong> $S_{xx}, S_{yy}, S_{xy}$, Korelasyon ($r, t_r, R^2$) ve Regresyon Katsayıları ($B, A$).</div>
              <div><strong>Alt Bölüm (7/8 – 8/8):</strong> ANOVA Tablosu ($F$) ve Katsayı Testleri ($t_{\\hat{\\beta}}, \\text{GA}$).</div>
            </div>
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
      title: 'Sözel Ezberler',
      priority: 'critical',
      priorityLabel: 'D/Y & Eşleştirme',
      lessons: [
        {
          id: 'mat105-1-1',
          title: 'Olasılık, Dağılımlar & Örnekleme',
          subtitle: 'Doğru/Yanlış ve Eşleştirme sorusunda çıkacak tüm net tanımlar.',
          priority: 'critical',
          priorityLabel: 'Ezber',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Klasik tuzak:</strong> Ayrık ($A \\cap B = \\emptyset$) $\\neq$ Bağımsız ($P(A \\cap B) = P(A)P(B)$).',
            '<strong>Hatalar:</strong> Tip I ($\\alpha$) = doğru $H_0$\'ı reddetmek. Tip II ($\\beta$) = yanlış $H_0$\'ı reddetmemek.',
            '<strong>$n$ artarsa:</strong> Standart hata küçülür, güven aralığı daralır, $\\alpha$ ve $\\beta$ azalır, $n \\ge 30$ ise CLT ile Normal yaklaşım olur.'
          ],
          resources: [
            { name: 'Hafta 1–6 — Temel Olasılık & Özel Dağılımlar', tag: 'Sözel' },
            { name: 'Hafta 8–10 — Örnekleme, CLT & Hata Türleri', tag: 'Sözel' }
          ],
          summary: `
            <h4>1. Temel Olasılık</h4>
            <div class="formula-box formula-stack">
              <div><strong>Ayrık (Bağdaşmayan):</strong> Aynı anda olamaz $\\implies P(A \\cap B) = 0$.</div>
              <div><strong>Bağımsız:</strong> Birbirini etkilemez $\\implies P(A \\cap B) = P(A)P(B)$, $P(A \\mid B) = P(A)$.</div>
              <div><strong>Koşullu Olasılık:</strong> $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$.</div>
            </div>

            <h4>2. Özel Dağılımlar (1 Satır Eşleştirme)</h4>
            <div class="formula-box formula-stack">
              <div><strong>Bernoulli:</strong> Tek deneme $\\to$ başarı ($1$) / başarısızlık ($0$).</div>
              <div><strong>Binom $B(n,p)$:</strong> Sabit $n$ bağımsız (iadeli) denemede <strong>toplam başarı sayısı</strong>.</div>
              <div><strong>Geometrik:</strong> <strong>İlk başarıya kadar</strong> yapılan deneme sayısı.</div>
              <div><strong>Negatif Binom:</strong> <strong>$k$. başarıya kadar</strong> yapılan deneme sayısı.</div>
              <div><strong>Hipergeometrik:</strong> Sonlu kitleden <strong>iadesiz</strong> çekimde başarı sayısı.</div>
              <div><strong>Poisson ($\\lambda$):</strong> Belirli zaman/alan/hacimde <strong>nadir olay sayısı</strong>.</div>
              <div><strong>Düzgün $U(a,b)$:</strong> $[a,b]$ içinde her aralık <strong>eşit olasılıklı</strong> (sürekli).</div>
              <div><strong>Üstel ($\\lambda$):</strong> İki Poisson olayı arasındaki <strong>bekleme süresi</strong> (belleksiz).</div>
              <div><strong>Normal $N(\\mu,\\sigma^2)$:</strong> Simetrik çan eğrisi; ortalama = medyan = mod.</div>
            </div>

            <h4>3. Hata &amp; Örnekleme Türleri</h4>
            <div class="formula-box formula-stack">
              <div><strong>Tip I Hata ($\\alpha$):</strong> Doğru $H_0$\'ı reddetmek.</div>
              <div><strong>Tip II Hata ($\\beta$):</strong> Yanlış $H_0$\'ı reddetmemek. (Güç $= 1 - \\beta$.)</div>
              <div><strong>Basit Rastgele:</strong> Her birimin seçilme şansı eşit.</div>
              <div><strong>Tabakalı:</strong> Homojen gruplara (tabaka) böl, <strong>her tabakadan</strong> örnek çek.</div>
              <div><strong>Küme:</strong> Doğal kümelere böl, seçilen kümelerin <strong>tamamını</strong> incele.</div>
              <div><strong>Sistematik:</strong> Rastgele başla, sonra <strong>her $k$. birimi</strong> seç.</div>
            </div>
          `
        }
      ]
    },
    {
      id: 'mat105-step-2',
      stepLabel: 'Adım 2',
      title: 'Grafikler & Standart Hata',
      priority: 'high',
      priorityLabel: 'Grafik + 1/8',
      lessons: [
        {
          id: 'mat105-2-1',
          title: 'Grafikler, Varyans & Formül 1/8',
          subtitle: 'Serpme diyagramı, red bölgesi eğrisi, varyans ($s^2$) ve Formül 1/8.',
          priority: 'high',
          priorityLabel: 'Çizim & 1/8',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Serpme Diyagramı:</strong> Yatay eksen $X$ (bağımsız), düşey eksen $Y$ (bağımlı); noktaları koy + yönü (pozitif/negatif) yaz.',
            '<strong>Varyans tuzağı:</strong> Payda daima <strong>$n - 1$</strong>. Soruda $s^2 = 0.64$ verildiyse $s = \\sqrt{0.64} = 0.8$ al!',
            '<strong>Standart Hata:</strong> $\\sigma$ varsa $Z$ ($\\sigma/\\sqrt{n}$), yoksa $t$ ($S/\\sqrt{n}$).'
          ],
          resources: [
            { name: 'Hafta 2 — Varyans & Standart Sapma', tag: 'Temel' },
            { name: 'Hafta 8–12 — Serpme Diyagramı & Standart Hata', tag: 'Grafik' }
          ],
          summary: `
            <h4>Çizilecek 2 Sınav Grafiği</h4>
            <div class="diagram-box">
              <svg viewBox="0 0 540 185" width="520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Serpme Diyagramı ve Hipotez Testi Red Bölgesi">
                <text x="125" y="18" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">1) Serpme Diyagramı</text>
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
                <text x="132" y="172" text-anchor="middle" fill="var(--text-secondary)" font-size="10">Pozitif doğrusal eğilim (ŷ = A + Bx)</text>

                <line x1="268" y1="15" x2="268" y2="175" stroke="var(--border)" stroke-width="1"/>

                <text x="405" y="18" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">2) Red Bölgesi (Normal / t)</text>
                <line x1="290" y1="150" x2="520" y2="150" stroke="var(--border-strong)" stroke-width="1.6"/>
                <path d="M 295 150 C 335 148, 365 48, 405 48 C 445 48, 475 148, 515 150" fill="none" stroke="var(--text-main)" stroke-width="2"/>
                <path d="M 468 118 C 483 138, 498 148, 515 150 L 468 150 Z" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.2"/>
                <line x1="468" y1="115" x2="468" y2="154" stroke="var(--danger)" stroke-width="1.8"/>
                <line x1="405" y1="48" x2="405" y2="150" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3"/>
                <text x="405" y="164" text-anchor="middle" fill="var(--text-muted)" font-size="10">0 (Kabul)</text>
                <text x="468" y="166" text-anchor="middle" fill="var(--danger)" font-size="10" font-weight="700">t_kritik</text>
                <text x="496" y="138" text-anchor="middle" fill="var(--danger)" font-size="10" font-weight="700">α (Red)</text>
              </svg>
              <div class="diagram-caption">Sol: Eksenleri + (xᵢ, yᵢ) noktalarını işaretle. Sağ: Kritik değeri ve taralı red bölgesini göster.</div>
            </div>

            <h4>Ham Veriden Varyans ($s^2$) &amp; Standart Sapma ($s$)</h4>
            <div class="formula-box">
              $$\\bar{x} = \\frac{\\sum x_i}{n}, \\qquad s^2 = \\frac{\\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}}{n - 1}, \\qquad s = \\sqrt{s^2}$$
            </div>

            <h4>Formül 1/8 — Standartlaştırma &amp; Standart Hatalar</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (1–3. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:4.8%;width:85.7%;height:16.2%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Formül 1/8 — Yakın Görünüm</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_se.png" alt="Standart Hatalar" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <ul>
                    <li><strong>Ne için:</strong> Test istatistiğinin paydasındaki standart hatayı ve $S_p^2$\'yi bulmak.</li>
                    <li><strong>$S_p^2$ ne zaman:</strong> İki bağımsız küçük örneklemde ($n_1, n_2 < 30$, $\\sigma$ bilinmiyor).</li>
                  </ul>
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
      title: 'Hipotez Testleri',
      priority: 'critical',
      priorityLabel: 'Formül 2–4/8',
      lessons: [
        {
          id: 'mat105-3-1',
          title: 'Tek Kitle Testleri (Formül 2/8)',
          subtitle: '5 adımlı şablon + tek ortalama (Z/t) ve tek oran testi.',
          priority: 'critical',
          priorityLabel: 'Formül 2/8',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>5 Adım (her soruda yaz):</strong> (1) $H_0, H_1$ kur → (2) $\\alpha$ ve yön ($\\neq, >, <$) → (3) $Z_H$ veya $t_H$ hesapla → (4) Tablo kritik değeri → (5) Karar + 1 cümle yorum.',
            '<strong>$Z$ vs $t$:</strong> $\\sigma$ biliniyorsa (veya $n \\ge 30$) $\\to Z_H$; $\\sigma$ bilinmiyor ve $S$ varsa $\\to t_H$ ($sd = n - 1$).',
            '<strong>Soru 9 kalıbı:</strong> $s^2 = 0.64 \\implies s = 0.8$ alıp $t_H$\'ye koy.'
          ],
          resources: [
            { name: 'Hafta 10 — Hipotez Testleri', tag: 'Teorik' },
            { name: 'Çalışma Sorusu 9 (Tek Kitle t-Testi)', tag: 'Çalışma' }
          ],
          summary: `
            <h4>Formül 2/8 — Tek Kitle Hipotez Testleri</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (4. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:21.0%;width:63.3%;height:5.5%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Formül 2/8 — Yakın Görünüm</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_hyp_one.png" alt="Tek Kitle Hipotez Testleri" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <ul>
                    <li><strong>Sol ($Z_H$):</strong> Tek ortalama, $\\sigma$ biliniyor.</li>
                    <li><strong>Orta ($t_H$):</strong> Tek ortalama, $S$ veya $S^2$ verilmiş ($sd = n - 1$).</li>
                    <li><strong>Sağ ($Z_H$ oran):</strong> Tek oran iddiası — paydada daima <strong>$P_0$</strong> kullan.</li>
                  </ul>
                </div>
              </div>
            </div>
          `
        },
        {
          id: 'mat105-3-2',
          title: 'İki Kitle Testleri (Formül 3–4/8)',
          subtitle: 'Bağımsız Z/t, bağımlı (fark) t ve iki oran testi.',
          priority: 'critical',
          priorityLabel: 'Formül 3–4/8',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Bağımsız vs Bağımlı:</strong> İki farklı grup $\\to$ Bağımsız ($sd = n_1 + n_2 - 2$, $S_p^2$ kullan). Aynı kişiye öncesi–sonrası $\\to$ Bağımlı ($D_i = X_{1i} - X_{2i}$, $sd = n - 1$).',
            '<strong>İki Oran (Soru 15 kalıbı):</strong> Önce $\\bar{p} = \\dfrac{x_1 + x_2}{n_1 + n_2}$ bul, sonra Formül 4/8 ($Z_H$) uygula.'
          ],
          resources: [
            { name: 'Çalışma Soruları — 13, 15, 16, 17', tag: 'Çalışma' }
          ],
          summary: `
            <h4>Formül 3/8 — İki Kitle Ortalaması (Bağımsız &amp; Bağımlı)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (5. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:26.2%;width:66.3%;height:8.0%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Formül 3/8 — Yakın Görünüm</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_hyp_two.png" alt="İki Kitle Ortalaması" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <ul>
                    <li><strong>Sol ($Z_H$):</strong> İki bağımsız grup, $\\sigma_1, \\sigma_2$ biliniyor.</li>
                    <li><strong>Orta ($t_H$):</strong> İki bağımsız grup, $S_1, S_2$ verilmiş ($sd = n_1 + n_2 - 2$; önce $S_p^2$ bul).</li>
                    <li><strong>Sağ ($t_H$ fark):</strong> Öncesi–sonrası bağımlı veri ($D_i$, $sd = n - 1$).</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4>Formül 4/8 — İki Kitle Oranı ($H_0: p_1 = p_2$)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (6. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:34.6%;width:34.2%;height:7.3%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Formül 4/8 — Yakın Görünüm</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_hyp_prop2.png" alt="İki Oran Testi" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <ul>
                    <li><strong>Ne için:</strong> İki grubun oranları eşit mi ($p_1 = p_2$) testi.</li>
                    <li><strong>Ara adım:</strong> $\\bar{p} = \\dfrac{x_1 + x_2}{n_1 + n_2}$ bul, daima <strong>$Z$ tablosu</strong> kullan.</li>
                  </ul>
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
      title: 'Regresyon & ANOVA',
      priority: 'critical',
      priorityLabel: 'Formül 5–8/8',
      lessons: [
        {
          id: 'mat105-4-1',
          title: 'Korelasyon & R² (Formül 5/8)',
          subtitle: '$S_{xx}, S_{yy}, S_{xy}$, korelasyon ($r, t_r$) ve $R^2$ yorumu.',
          priority: 'critical',
          priorityLabel: 'Formül 5/8',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>İlk iş:</strong> Tabloya 3 sütun ekle ($x^2, y^2, xy$) ve 5 toplamı çıkar ($\\sum x, \\sum y, \\sum x^2, \\sum y^2, \\sum xy$).',
            '<strong>$r$ yorumu:</strong> $-1 \\le r \\le +1$ (işaret = yön, $|r|$ = güç).',
            '<strong>$R^2$ ezber cümlesi:</strong> <em>"$Y$\'deki değişimin %($100R^2$)\'si $X$ ile açıklanır."</em>'
          ],
          resources: [
            { name: 'Hafta 12 — Korelasyon & Basit Doğrusal Regresyon', tag: 'Teorik' }
          ],
          summary: `
            <h4>Formül 5/8 — Kareler Toplamı, Korelasyon ($r, t_r$) &amp; $R^2$</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (7–10. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:41.9%;width:89.8%;height:19.8%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Formül 5/8 — Yakın Görünüm</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_ss_corr.png" alt="Kareler Toplamı ve Korelasyon" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <ul>
                    <li><strong>1)</strong> $S_{xx}, S_{yy}, S_{xy}$ hesapla.</li>
                    <li><strong>2)</strong> $r = \\dfrac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}$.</li>
                    <li><strong>3)</strong> Anlamlılık ($H_0: \\rho=0$): $t_r = \\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}$ ($sd = n-2$).</li>
                    <li><strong>4)</strong> $R^2 = r^2 = \\dfrac{SSR}{SST}$.</li>
                  </ul>
                </div>
              </div>
            </div>
          `
        },
        {
          id: 'mat105-4-2',
          title: 'Regresyon & ANOVA (Formül 6–8/8)',
          subtitle: 'Katsayılar ($B, A$), ANOVA tablosu ($F$), katsayı $t$-testi ve güven aralığı.',
          priority: 'critical',
          priorityLabel: 'Formül 6–8/8',
          mainVideo: null,
          extraVideos: [],
          hints: [
            '<strong>Eğim ($B$) yorumu:</strong> <em>"$X$ 1 birim artınca $Y$ ortalama $B$ birim artar/azalır."</em>',
            '<strong>Kesim ($A$) yorumu:</strong> <em>"$X = 0$ iken $Y$\'nin tahmini değeri $A$\'dır."</em>',
            '<strong>Altın sağlama:</strong> $SST = SSR + SSE$ ve basit doğrusal regresyonda <strong>$t_{\\hat{\\beta}_1}^2 = F$</strong>!'
          ],
          resources: [
            { name: 'Hafta 12 — Regresyon, ANOVA & F-Tablosu', tag: 'Tablo' }
          ],
          summary: `
            <h4>Formül 6/8 — Regresyon Katsayıları ($B = \\hat{\\beta}_1$, $A = \\hat{\\beta}_0$)</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (11. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:61.5%;width:81.1%;height:5.3%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Formül 6/8 — Yakın Görünüm</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_reg_coef.png" alt="Regresyon Katsayıları" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <ul>
                    <li><strong>1)</strong> Eğim: $B = \\dfrac{S_{xy}}{S_{xx}}$.</li>
                    <li><strong>2)</strong> Kesim: $A = \\bar{y} - B\\bar{x}$.</li>
                    <li><strong>3)</strong> Model: $\\hat{y} = A + Bx$.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4>Formül 7/8 — ANOVA Tablosu &amp; $F$ Testi</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (12–15. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:66.6%;width:81.1%;height:17.1%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Formül 7/8 — Yakın Görünüm</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_anova.png" alt="ANOVA Formülleri" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <pre class="pseudo-code">Kaynak     | sd    | KT (SS)         | KO (MS)         | F
-----------+-------+-----------------+-----------------+---------
Regresyon  | 1     | SSR = B * Sxy   | MSR = SSR / 1   | MSR/MSE
Hata       | n - 2 | SSE = SST - SSR | MSE = SSE/(n-2) |
Toplam     | n - 1 | SST = Syy       |                 |</pre>
                  <ul>
                    <li><strong>Karar:</strong> $F > F_{\\alpha,\\; 1,\\; n-2}$ ise $H_0$ red $\\implies$ <strong>model anlamlıdır</strong>.</li>
                  </ul>
                </div>
              </div>
            </div>

            <h4>Formül 8/8 — Katsayı $t$-Testi &amp; Güven Aralığı</h4>
            <div class="formula-visual-pair">
              <div class="fvp-card">
                <div class="fvp-label">Kağıttaki Yeri (16–18. Satır)</div>
                <div class="fvp-locator">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı Konum" loading="lazy" />
                  <div class="fvp-highlight" style="left:2.0%;top:83.6%;width:96.4%;height:15.5%;"></div>
                </div>
              </div>
              <div class="fvp-card">
                <div class="fvp-label">Formül 8/8 — Yakın Görünüm</div>
                <div class="fvp-zoom">
                  <img src="assets/mat105/zoom_reg_inf.png" alt="Katsayı Testleri" loading="lazy" />
                </div>
                <div class="fvp-guide">
                  <ul>
                    <li><strong>Önce $s$:</strong> $s = \\sqrt{MSE} = \\sqrt{SSE / (n - 2)}$.</li>
                    <li><strong>$t$-testi:</strong> $t_{\\hat{\\beta}_1} = \\hat{\\beta}_1 / s_{\\hat{\\beta}_1}$ ($sd = n - 2$). $|t| > t_{\\alpha/2,\\; n-2}$ ise anlamlı.</li>
                    <li><strong>Güven Aralığı:</strong> $\\hat{\\beta}_1 \\pm t_{\\alpha/2,\\; n-2}\\, s_{\\hat{\\beta}_1}$ ($0$\'ı içermiyorsa anlamlı).</li>
                  </ul>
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
      title: 'Final Provası',
      priority: 'guaranteed',
      priorityLabel: 'Son Cila',
      lessons: [
        {
          id: 'mat105-5-1',
          title: 'Final Provası (Set A & Set B)',
          subtitle: '2 tam sınav provası (Sözel + Hipotez + Regresyon/ANOVA).',
          priority: 'guaranteed',
          priorityLabel: 'Prova',
          isPracticeExam: true,
          mainVideo: null,
          extraVideos: [],
          hints: [
            'Formül kâğıdı + hesap makinesiyle çöz; bitince Doğru/Yanlış işaretleyip eksiğini gör.'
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
