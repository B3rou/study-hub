/**
 * MAT105 — Olasılık ve İstatistik - Final: Metin Konu Özetleri ("Konu Özeti" Sekmesi)
 */
window.MAT105_NOTES = {
  'mat105-1-1': `
    <h4>Arasınav + Final Sözel D/Y &amp; Eşleştirme Özeti</h4>
    <p>Sınavın sözel bloğunda 4 ana başlık birleştirilir: (1) <strong>Temel Olasılık</strong> — ayrık olay ($P(A\\cap B)=0$) ile bağımsız olay ($P(A\\cap B)=P(A)P(B)$) asla karıştırılmamalıdır; (2) <strong>Özel Dağılımlar</strong> — Bernoulli (1 deneme), Binom ($n$ denemede başarı sayısı), Geometrik (ilk başarıya kadar deneme), Negatif Binom ($k$. başarıya kadar deneme), Hipergeometrik (iadesiz çekim), Poisson (birim zaman/alanda olay sayısı), Üstel (olaylar arası bekleme süresi); (3) <strong>Hata Türleri</strong> — Tip I ($\\alpha$: doğru $H_0$'ı red), Tip II ($\\beta$: yanlış $H_0$'ı kabul); (4) <strong>Örnekleme &amp; $n$ Etkisi</strong> — $n$ büyüdükçe standart hata küçülür.</p>
  `,
  'mat105-2-1': `
    <h4>Grafik Çizimi ve Standart Sapma / Standart Hata</h4>
    <p>Serpme diyagramında yatay eksene bağımsız değişken $X$, düşey eksene bağımlı değişken $Y$ konur ve noktaların doğrusal eğilimi yorumlanır. Hipotez testlerinde standart normal veya $t$ eğrisi çizilip $\\alpha$ (tek kuyruk) ya da $\\alpha/2$ (çift kuyruk) red bölgesi taranır. Ham veriden örneklem varyansı hesaplanırken payda daima $n - 1$ alınır ve $s = \\sqrt{s^2}$ ile standart sapmaya geçilir.</p>
  `,
  'mat105-3-1': `
    <h4>Tek Kitle Hipotez Testi 5 Adım</h4>
    <p>(1) $H_0$ ve $H_1$ hipotezlerini kur, (2) $\\alpha$ ve kuyruk yönünü belirle, (3) $\\sigma$ biliniyorsa $Z_H$, bilinmeyip örneklem $S$ verildiyse $t_H$ ($sd = n-1$) hesapla; oran sorusunda paydada mutlaka $P_0$ ile $Z_H$ kullan, (4) Tablodan kritik değeri bul, (5) Kararı hem istatistiksel ($H_0$ red / reddedilemez) hem de problemin bağlamında sözel olarak yaz.</p>
  `,
  'mat105-3-2': `
    <h4>Bağımsız vs Bağımlı İki Kitle &amp; İki Oran</h4>
    <p>İki farklı bağımsız grupta $\\sigma$ bilinmiyorsa önce birleştirilmiş varyans $S_p^2$ hesaplanır ve $sd = n_1 + n_2 - 2$ ile $t_H$ bulunur. Aynı birimler üzerinde öncesi–sonrası ölçüm yapıldıysa farklar dizisi $D_i = X_{1i} - X_{2i}$ üzerinden bağımlı $t$-testi ($sd = n-1$) uygulanır. İki oran karşılaştırmasında ortak oran $\\bar{p} = (x_1+x_2)/(n_1+n_2)$ ile $Z_H$ hesaplanır.</p>
  `,
  'mat105-4-1': `
    <h4>Kareler Toplamları, Korelasyon ($r$) ve $R^2$</h4>
    <p>$S_{xx}, S_{yy}, S_{xy}$ hesaplandıktan sonra korelasyon $r = S_{xy}/\\sqrt{S_{xx}S_{yy}}$ bulunur ve $t_r = r\\sqrt{n-2}/\\sqrt{1-r^2}$ ile anlamlılığı test edilir. Belirtme katsayısı $R^2 = r^2 = SSR/SST$, bağımlı değişkendeki toplam değişimin yüzde kaçının model (bağımsız değişken) tarafından açıklandığını gösterir.</p>
  `,
  'mat105-4-2': `
    <h4>Basit Doğrusal Regresyon, ANOVA ve Katsayı Testleri</h4>
    <p>Eğim $B = \\hat{\\beta}_1 = S_{xy}/S_{xx}$ ve kesim $A = \\hat{\\beta}_0 = \\bar{y} - B\\bar{x}$ ile $\\hat{y} = A + Bx$ kurulur. ANOVA tablosunda $SST = S_{yy}$, $SSR = B\\cdot S_{xy}$, $SSE = SST - SSR$, $MSR = SSR/1$, $MSE = SSE/(n-2) = s^2$ ve $F = MSR/MSE$ hesaplanır. Modelin genel anlamlılığı $F > F_{\\alpha, 1, n-2}$ ile; eğimin anlamlılığı $t_{\\hat{\\beta}_1} = \\hat{\\beta}_1 / s_{\\hat{\\beta}_1}$ ile test edilir ve basit regresyonda daima $t_{\\hat{\\beta}_1}^2 = F$ sağlanır.</p>
  `
};
