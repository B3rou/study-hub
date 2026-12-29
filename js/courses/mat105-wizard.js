/**
 * MAT105 — Olasılık ve İstatistik - Final: Teşhis Sihirbazı ("Takıldım?")
 */
window.MAT105_WIZARD = {
  'mat105-1-1': [
    {
      topic: 'Dağılım & Hata Türleri',
      desc: 'Hangi senaryoda hangi dağılım ve Tip I / II farkı',
      issues: [
        {
          q: 'Binom, Hipergeometrik ve Poisson dağılımlarını nasıl ayırırım?',
          answer:
            '<p><strong>Binom:</strong> Sabit $n$ deneme + olasılık $p$ sabit (iade var). <strong>Hipergeometrik:</strong> Sonlu kitleden <strong>iadesiz</strong> çekim. <strong>Poisson:</strong> Sabit $n$ yok, birim zaman/alanda ortalama $\\lambda$ olay sayısı verilir.</p>',
          aiPrompt: 'Binom, Hipergeometrik, Geometrik, Negatif Binom ve Poisson dağılımlarının farkını 1er cümlelik sınav senaryolarıyla karşılaştır.'
        }
      ]
    }
  ],
  'mat105-2-1': [
    {
      topic: 'Varyans vs Standart Sapma',
      desc: 'n-1 kuralı ve s² → s geçişi',
      issues: [
        {
          q: 'Soruda varyans verildiğinde formüle s² mi s mi yazacağım?',
          answer:
            '<p>Tek kitle $t_H = (\\bar{X} - \\mu_0)/(S/\\sqrt{n})$ paydasında <strong>standart sapma $S$</strong> vardır — yani varyans $s^2 = 0.64$ verildiyse mutlaka karekökünü ($S = 0.8$) al! İki kitle $S_p^2$ formülünde ise doğrudan $S_1^2, S_2^2$ (varyanslar) yazılır.</p>',
          aiPrompt: 'Hipotez testlerinde hangi formülde varyans (s²), hangi formülde standart sapma (s) kullanıldığını özet tablo halinde göster.'
        }
      ]
    }
  ],
  'mat105-3-1': [
    {
      topic: 'Z mi t mi & Tek/Çift Kuyruk',
      desc: 'Doğru tablo ve kritik değer seçimi',
      issues: [
        {
          q: 'Ne zaman Z tablosu, ne zaman t tablosu kullanacağım?',
          answer:
            '<p><strong>Oran sorularında:</strong> Her zaman <strong>Z</strong>. <strong>Ortalama sorularında:</strong> Kitle $\\sigma$ biliniyorsa <strong>Z</strong>; $\\sigma$ bilinmiyor ve örneklem $S$ verildiyse ($n < 30$) <strong>t ($sd = n - 1$)</strong>.</p>',
          aiPrompt: 'Hipotez testlerinde Z ve t tablosu seçimi ile tek kuyruk (α) / çift kuyruk (α/2) okuma kurallarını 2 örnekle anlat.'
        }
      ]
    }
  ],
  'mat105-3-2': [
    {
      topic: 'Bağımsız vs Bağımlı Kitle',
      desc: 'Doğru 2-kitle formülünü seçme',
      issues: [
        {
          q: 'Sorunun bağımsız mı bağımlı (eşleştirilmiş) olduğunu nasıl anlarım?',
          answer:
            '<p>Aynı kişiler/makineler üzerinde <strong>öncesi ve sonrası</strong> (veya eşleştirilmiş çiftler) ölçüldüyse <strong>Bağımlı</strong> ($D_i$ farklarını al, $t_H = \\bar{D}/(S_D/\\sqrt{n})$). İki farklı gruptan ayrı ayrı örnek alındıysa <strong>Bağımsız</strong> ($S_p^2$ ile $t_H$).</p>',
          aiPrompt: 'Bağımsız iki kitle t-testi ile bağımlı (eşleştirilmiş) t-testi arasındaki farkı 2 kısa örnekle karşılaştır.'
        }
      ]
    }
  ],
  'mat105-4-1': [
    {
      topic: 'Sxx, Syy, Sxy & R²',
      desc: 'Kareler toplamı hesabı ve R² yorumu',
      issues: [
        {
          q: 'r ile R² arasındaki fark nedir, sınavda nasıl yorumlanır?',
          answer:
            '<p>$r$ ilişkinin <strong>yönünü ve gücünü</strong> ($-1$ ile $+1$ arası) verir. $R^2 = r^2$ ise <strong>açıklayıcılık yüzdesidir</strong>: "$Y$\'deki toplam değişimin %$(100 R^2)$\'si $X$ tarafından açıklanır."</p>',
          aiPrompt: 'Korelasyon katsayısı r ile belirtme katsayısı R² arasındaki farkı ve sınavda tam puan alacak yorum cümlelerini örneklerle yaz.'
        }
      ]
    }
  ],
  'mat105-4-2': [
    {
      topic: 'ANOVA Tablosu & F Testi',
      desc: 'SSR, SSE, MSR, MSE ve F ilişkisi',
      issues: [
        {
          q: 'ANOVA tablosundaki serbestlik derecelerini (sd) hep karıştırıyorum.',
          answer:
            '<p>Basit doğrusal regresyonda daima sabittir: <strong>Regresyon $sd = 1$</strong>, <strong>Hata $sd = n - 2$</strong>, <strong>Toplam $sd = n - 1$</strong> (sağlama: $1 + (n-2) = n-1$).</p>',
          aiPrompt: 'Basit doğrusal regresyonda ANOVA tablosunun tüm hücrelerini (sd, SST, SSR, SSE, MSR, MSE, F) küçük bir sayısal örnekle doldurarak anlat.'
        }
      ]
    }
  ]
};
