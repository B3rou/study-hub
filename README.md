# StudyHub

Sıfır derleme (no-build) gerektiren, statik olarak doğrudan **GitHub Pages** üzerinde çalışabilen, modüler ve açık kaynaklı bir ders takip ve sınav hazırlık platformu.

## Öne Çıkan Özellikler

- **Sıralı Müfredat & İlerleme Takibi:** Adım adım modül yapısı, tamamlandı işaretleri, filtreleme (`Tümü`, `Kalanlar`, `Kritik`) ve canlı ilerleme çubuğu.
- **Gömülü Video Oynatıcı & Soru Çözüm Geçişi:** Konu anlatımı ve soru çözüm videoları tek oynatıcıda, resmi YouTube gömme (embed) desteği ve harici açma bağlantısıyla birlikte sunulur.
- **KaTeX Matematiksel Gösterim & Inline SVG Diyagramlar:** Tüm matematiksel ifadeler LaTeX/KaTeX ile yüksek okunabilirlikte işlenir; kavramsal diyagramlar açık ve koyu temaya otomatik uyum sağlar.
- **İnteraktif Takılma Teşhis Sihirbazı (`Takıldım?`):** Her dersi yapıtaşlarına ayıran 3 adımlı teşhis akışı, nokta atışı açıklamalar ve kopyalanabilir yapay zeka promptları içerir.
- **Odak Modu & Temalar:** Açık/koyu tema seçeneği, gizlenebilir sol menü (`S`) ve tüm menüleri gizleyen tam odak modu (`F` / `Esc`).
- **Çerez + Yerel Depolama:** İlerleme, tema tercihi, ders notları ve tarayıcıdan eklenen özel ders paketleri otomatik olarak saklanır; JSON olarak yedeklenip geri yüklenebilir.
- **Taşınabilir Ders Paketleri (Import / Export):** Kullanıcılar şemaya uygun `.json` ders paketlerini doğrudan tarayıcılarına içe aktarabilir veya mevcut dersleri paylaşmak üzere dışa aktarabilir.

## Yerel Çalıştırma

Herhangi bir paket kurulumu veya derleme adımı gerekmez. Proje klasöründe statik bir HTTP sunucusu başlatmak yeterlidir:

```bash
python -m http.server 8080
```

Ardından tarayıcıda `http://localhost:8080` adresini açın.

## GitHub Pages ile Yayınlama

1. Bu depoyu kendi GitHub hesabınıza aktarın veya fork'layın.
2. Depo ayarlarından **Settings → Pages** bölümüne gidin.
3. **Build and deployment** altında kaynak olarak **Deploy from a branch**, dal olarak **`main`** ve klasör olarak **`/(root)`** seçip kaydedin.

## Yeni Yerleşik Ders Ekleme

Depoya yeni bir yerleşik (built-in) ders eklemek veya bir yapay zeka kodlama ajanıyla standartlara uygun yeni bir ders paketi üretmek için [AI_COURSE_SPEC.md](AI_COURSE_SPEC.md) dokümanına bakın.

## Lisans ve Atıf

- Uygulama kaynak kodları [MIT Lisansı](LICENSE) altında sunulmaktadır.
- Ders rotalarında listelenen videolar YouTube üzerinde herkese açık olarak yayınlanmış içeriklerdir ve resmi YouTube gömme oynatıcısı üzerinden, ilgili içerik üreticilerine doğrudan bağlantı verilerek görüntülenir. Tüm video hakları ilgili içerik üreticilerine aittir; bu depoda herhangi bir telifli PDF, slayt veya özel ders kaydı barındırılmaz.
