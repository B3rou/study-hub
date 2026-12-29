/**
 * BIL211 — Veri Yapıları ve Algoritmalar - Final: İnteraktif Takılma Teşhis Sihirbazı ("Takıldım?")
 */
window.BIL211_WIZARD = {
  'bil211-1-1': [
    {
      topic: 'Hangi Rotasyon (LL, RR, LR, RL)?',
      desc: 'Dengesiz düğümü ve tek/çift rotasyonu seçme',
      issues: [
        {
          q: 'LL ile LR (veya RR ile RL) arasındaki farkı nasıl anında ayırırım?',
          answer:
            '<p>Dengesiz düğümden (<code>|BF| = 2</code>) yeni eklenen düğüme doğru <strong>ilk iki adımı</strong> izle: ikisi de aynı yöndeyse (Sol–Sol veya Sağ–Sağ) <strong>tek rotasyon</strong>; yön kırılıyorsa (Sol–Sağ veya Sağ–Sol) <strong>çift rotasyon</strong> yapılır.</p>',
          aiPrompt: 'AVL ağacında LL, RR, LR ve RL dengesizliklerini tek bakışta nasıl ayırt edeceğimi 1 sayısal örnekle anlat.'
        },
        {
          q: 'Çift rotasyonda (LR / RL) alt ağaçları nasıl bağlayacağım karışıyor.',
          answer:
            '<p>En kolay hile: Dengesizleşen 3 düğümü küçükten büyüğe sırala ($a < b < c$). Rotasyon sonunda <strong>$b$ daima yeni kök</strong>, $a$ sol çocuk, $c$ sağ çocuk olur; 4 alt ağaç ($T_1, T_2, T_3, T_4$) ise soldan sağa sırayla $a$ ve $c$\'nin altına yerleşir!</p>',
          aiPrompt: 'AVL ağacında LR ve RL çift rotasyonlarında alt ağaçların (T1, T2, T3, T4) nasıl yerleştiğini görsel şema ile adım adım anlat.'
        }
      ]
    }
  ],
  'bil211-1-2': [
    {
      topic: 'Trie & Red-Black Farkları',
      desc: 'Trie çizimi ve AVL vs Red-Black seçimi',
      issues: [
        {
          q: 'Trie ile normal arama ağacı (BST/AVL) arasındaki fark nedir?',
          answer:
            '<p>BST/AVL her düğümde <strong>tüm kelimeyi</strong> tutar ve karşılaştırma yapar ($O(\\log n)$); <strong>Trie</strong> ise her kenar/düğümde <strong>tek bir karakter</strong> tutar ve arama süresi kelime sayısından bağımsız $O(L)$ olur.</p>',
          aiPrompt: 'Trie veri yapısını BST ve Hash Table ile karşılaştırarak neden otomatik tamamlama için Trie kullanıldığını örnekle anlat.'
        }
      ]
    }
  ],
  'bil211-2-1': [
    {
      topic: 'Bipartite & Welch-Powell',
      desc: 'İki parçalı graf testi ve renklendirme',
      issues: [
        {
          q: 'Bir grafın iki parçalı (bipartite) olup olmadığını en hızlı nasıl anlarım?',
          answer:
            '<p>Grafta <strong>tek sayıda kenardan oluşan bir kapalı döngü (üçgen, beşgen vb.)</strong> varsa kesinlikle iki parçalı DEĞİLDİR. Yoksa 2 renkle (BFS ile komşulara zıt renk vererek) sorunsuz boyanır.</p>',
          aiPrompt: 'Bir grafın iki parçalı (bipartite) olup olmadığını BFS 2-renklendirme yöntemiyle 1 örnek üzerinde göster.'
        }
      ]
    }
  ],
  'bil211-3-1': [
    {
      topic: 'BFS vs DFS İzleme',
      desc: 'Kuyruk ve Yığın takibi',
      issues: [
        {
          q: 'BFS yaparken aynı düğümü kuyruğa iki kez eklememek için ne yapmalıyım?',
          answer:
            '<p><code>visited[v] = true</code> işaretini düğüm kuyruktan <strong>çıkarken değil, kuyruğa GİRERKEN</strong> yapmalısın!</p>',
          aiPrompt: 'BFS algoritmasında visited dizisinin neden kuyruğa eklerken işaretlendiğini küçük bir graf örneğiyle açıkla.'
        }
      ]
    }
  ],
  'bil211-4-1': [
    {
      topic: 'Dijkstra Tablo Adımları',
      desc: 'Gevşetme (relaxation) ve yol çıkarma',
      issues: [
        {
          q: 'Dijkstra tablosunda her turda hangi düğümü seçeceğimi karıştırıyorum.',
          answer:
            '<p>Her turda <strong>henüz üstü çizilmemiş (visited=false)</strong> sütunlara bak ve <strong>en küçük sayıya</strong> sahip düğümü seç. Sadece o düğümün komşularını $d[u] + w(u,v) < d[v]$ kuralıyla güncelle.</p>',
          aiPrompt: '5 düğümlü ağırlıklı bir grafta Dijkstra algoritmasının adım adım mesafe tablosunu ve prev dizisini nasıl çıkaracağımı göster.'
        }
      ]
    }
  ],
  'bil211-4-2': [
    {
      topic: 'Prim vs Kruskal',
      desc: 'MST kurulumu ve çevrim kontrolü',
      issues: [
        {
          q: 'Kruskal ile Prim arasındaki farkı sınavda karıştırıyorum.',
          answer:
            '<p><strong>Kruskal</strong> = <em>Kenar odaklı</em> (tüm kenarları sırala, çevrim yapmayan en küçüğü al). <strong>Prim</strong> = <em>Düğüm odaklı</em> (tek bir düğümden başla, ağaçtan dışarı çıkan en ucuz kenarı al).</p>',
          aiPrompt: 'Aynı 5 düğümlü ağırlıklı graf üzerinde hem Prim hem Kruskal algoritmasının adım adım farkını göster.'
        }
      ]
    }
  ],
  'bil211-5-1': [
    {
      topic: 'Hash Çakışma & Veri Yapısı Seçimi',
      desc: 'Probing ve senaryo eşleştirme',
      issues: [
        {
          q: 'Linear Probing ile Separate Chaining arasındaki temel fark nedir?',
          answer:
            '<p><strong>Separate Chaining</strong> çakışan elemanları aynı hücrede bağlı listeye ekler (tablo taşmaz). <strong>Linear Probing</strong> ise tablonun kendi içinde bir sonraki boş hücreye (+1, +2, ...) kaydırır.</p>',
          aiPrompt: 'Hash tablosunda Separate Chaining ve Open Addressing (Linear Probing) yöntemlerini 5 anahtarlık küçük bir örnekle karşılaştır.'
        }
      ]
    }
  ]
};
