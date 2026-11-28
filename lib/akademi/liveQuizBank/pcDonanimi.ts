import type { LiveQuizQuestion } from '../liveQuizBank';

export const PC_LIVE_QUESTIONS: LiveQuizQuestion[] = [
  // ================= HAFTA 1 (10 Soru) =================
  {
    id: 'pc-w1-1', weekOrder: 1,
    prompt: 'İşlemci, RAM, depolama birimleri ve genişletme yuvalarını fiziksel ve elektriksel olarak birbirine bağlayan ana devre kartı hangisidir?',
    options: [
      { id: 'A', text: 'Güç Kaynağı (PSU)' },
      { id: 'B', text: 'Anakart (Motherboard)' },
      { id: 'C', text: 'Merkezi İşlem Birimi (CPU)' },
      { id: 'D', text: 'Yonga Seti Soğutucusu' }
    ],
    correctOption: 'B',
    explanation: 'Anakart tüm iç ve dış bileşenlerin veri ve güç yollarını üzerinde barındıran ana platformdur.'
  },
  {
    id: 'pc-w1-2', weekOrder: 1,
    prompt: 'Program komutlarını getiren, çözen ve aritmetik-mantıksal işlemleri yürüten temel donanım hangisidir?',
    options: [
      { id: 'A', text: 'RAM (Ana Bellek)' },
      { id: 'B', text: 'NVMe SSD' },
      { id: 'C', text: 'İşlemci (CPU)' },
      { id: 'D', text: 'Yonga Seti (Chipset)' }
    ],
    correctOption: 'C',
    explanation: 'CPU komutları işleyen merkezi işlem birimidir.'
  },
  {
    id: 'pc-w1-3', weekOrder: 1,
    prompt: 'Aşağıdakilerden hangisi bilgisayar sisteminde fiziksel donanım katmanında yer ALMAZ?',
    options: [
      { id: 'A', text: 'İşletim Sistemi Çekirdeği' },
      { id: 'B', text: 'CMOS Pili' },
      { id: 'C', text: 'Sabit Disk Denetleyicisi' },
      { id: 'D', text: 'Anakart Veri Yolu' }
    ],
    correctOption: 'A',
    explanation: 'İşletim sistemi çekirdeği bir yazılımdır; diğerleri fiziksel donanım bileşenleridir.'
  },
  {
    id: 'pc-w1-4', weekOrder: 1,
    prompt: 'İşlemcinin o anda çalıştırdığı program kodlarını ve geçici verileri depolama biriminden çok daha hızlı erişmek için tuttuğu bellek hangisidir?',
    options: [
      { id: 'A', text: 'RAM' },
      { id: 'B', text: 'SATA SSD' },
      { id: 'C', text: 'HDD' },
      { id: 'D', text: 'Optik Sürücü' }
    ],
    correctOption: 'A',
    explanation: 'RAM işlemcinin hızlı eriştiği geçici çalışma belleğidir.'
  },
  {
    id: 'pc-w1-5', weekOrder: 1,
    prompt: 'Bilgisayar tamamen kapatılıp fişten çekildiğinde dahi işletim sistemi ve kullanıcı dosyalarının korunduğu birim hangisidir?',
    options: [
      { id: 'A', text: 'RAM Modülü' },
      { id: 'B', text: 'CPU L1/L2 Önbelleği' },
      { id: 'C', text: 'SSD / HDD (Kalıcı Depolama)' },
      { id: 'D', text: 'Ekran Kartı VRAM’i' }
    ],
    correctOption: 'C',
    explanation: 'RAM, CPU önbelleği ve VRAM geçicidir; SSD/HDD kalıcı depolama sağlar.'
  },
  {
    id: 'pc-w1-6', weekOrder: 1,
    prompt: 'Taşınabilirlik öncelikli olup ekran, klavye, dokunmatik yüzey ve bataryayı tek gövdede toplayan bilgisayar türü hangisidir?',
    options: [
      { id: 'A', text: 'Masaüstü İş İstasyonu' },
      { id: 'B', text: 'Dizüstü Bilgisayar (Laptop)' },
      { id: 'C', text: 'Raf Tipi Sunucu (Rack Server)' },
      { id: 'D', text: 'All-in-One Masaüstü' }
    ],
    correctOption: 'B',
    explanation: 'All-in-One bilgisayarlar masada sabit kalır; bataryalı taşınabilir yapı Laptop’tur.'
  },
  {
    id: 'pc-w1-7', weekOrder: 1,
    prompt: '7/24 kesintisiz çalışmak ve yüzlerce istemciye aynı anda web/veritabanı hizmeti sunmak üzere tasarlanan sistem hangisidir?',
    options: [
      { id: 'A', text: 'Masaüstü Oyun Bilgisayarı' },
      { id: 'B', text: 'Sunucu (Server)' },
      { id: 'C', text: 'Ultrabook' },
      { id: 'D', text: 'İnce İstemci (Thin Client)' }
    ],
    correctOption: 'B',
    explanation: 'Sunucular yüksek eşzamanlılık, ECC bellek ve kesintisiz çalışma için tasarlanır.'
  },
  {
    id: 'pc-w1-8', weekOrder: 1,
    prompt: 'Aşağıdaki eşleştirmelerden hangisi "Sistem Yazılımı – Uygulama Yazılımı" ayrımında doğru verilmiştir?',
    options: [
      { id: 'A', text: 'Windows / Linux → Sistem Yazılımı, Tarayıcı / Ofis → Uygulama Yazılımı' },
      { id: 'B', text: 'BIOS → Uygulama Yazılımı, Kelime İşlemci → Donanım' },
      { id: 'C', text: 'Ekran Kartı Sürücüsü → Donanım, RAM → Sistem Yazılımı' },
      { id: 'D', text: 'Tarayıcı → Sistem Yazılımı, İşletim Sistemi → Uygulama Yazılımı' }
    ],
    correctOption: 'A',
    explanation: 'İşletim sistemleri donanımı yöneten sistem yazılımlarıdır; tarayıcı ve ofis programları uygulama yazılımıdır.'
  },
  {
    id: 'pc-w1-9', weekOrder: 1,
    prompt: 'Bir USB belleğin içindeki proje sunumu dosyası için kavramsal olarak en doğru ifade hangisidir?',
    options: [
      { id: 'A', text: 'USB bellek kalıcı donanım, içindeki sunum dosyası dijital veridir.' },
      { id: 'B', text: 'Sunum dosyası fiziksel donanım, USB bellek yazılımdır.' },
      { id: 'C', text: 'İkisi de geçici bellek (volatile) olarak sınıflandırılır.' },
      { id: 'D', text: 'Dosya silindiğinde USB belleğin fiziksel yonga sayısı azalır.' }
    ],
    correctOption: 'A',
    explanation: 'Fiziksel aygıt donanımdır; üzerinde tutulan belge ve medya içerikleri veridir.'
  },
  {
    id: 'pc-w1-10', weekOrder: 1,
    prompt: 'Aynı bütçede gelecekte ekran kartı, işlemci ve depolama yükseltmesi yapabilmek için en esnek form faktörü hangisidir?',
    options: [
      { id: 'A', text: 'Tablet Bilgisayar' },
      { id: 'B', text: 'Ultrabook Dizüstü' },
      { id: 'C', text: 'Masaüstü Kasa (ATX / mATX)' },
      { id: 'D', text: 'All-in-One Monitör PC' }
    ],
    correctOption: 'C',
    explanation: 'Masaüstü kasalar standart yuvaları ve geniş soğutma hacmiyle en kolay yükseltilebilen sistemlerdir.'
  },

  // ================= HAFTA 2 (10 Soru) =================
  {
    id: 'pc-w2-1', weekOrder: 2,
    prompt: 'Bilgisayar çalışırken ani elektrik kesintisi yaşandığında kaydedilmemiş belgenin kaybolmasının temel nedeni nedir?',
    options: [
      { id: 'A', text: 'SSD’nin elektrik kesilince tüm veriyi sıfırlaması' },
      { id: 'B', text: 'Açık belgenin henüz kalıcı diske yazılmayıp geçici bellek (RAM) üzerinde tutuluyor olması' },
      { id: 'C', text: 'İşlemci soğutucusunun durmasıyla disk yüzeyinin silinmesi' },
      { id: 'D', text: 'Anakart BIOS pilinin boşalması' }
    ],
    correctOption: 'B',
    explanation: 'RAM elektrikle veriyi korur (volatile); kaydedilmemiş veriler disk yerine RAM’dedir.'
  },
  {
    id: 'pc-w2-2', weekOrder: 2,
    prompt: 'RAM modülünü anakart yuvasına yerleştirirken çentik hizası uyuşmuyorsa ne yapılmalıdır?',
    options: [
      { id: 'A', text: 'Modülün yönü çevrilip DDR nesli ve çentik uyumu kontrol edilmeli, asla zorlanmamalıdır.' },
      { id: 'B', text: 'Yan mandallar elle kapatılıp daha güçlü bastırılmalıdır.' },
      { id: 'C', text: 'Diğer renkli yuvaya ters yönde takılmalıdır.' },
      { id: 'D', text: 'Sistem açıkken takılıp BIOS üzerinden yönü düzeltilmelidir.' }
    ],
    correctOption: 'A',
    explanation: 'Çentik ters takmayı ve uyumsuz DDR nesillerini önlemek için vardır; zorlamak pinlere zarar verir.'
  },
  {
    id: 'pc-w2-3', weekOrder: 2,
    prompt: 'Aşağıdaki depolama birimlerinden hangisi mekanik dönen parça içermediği için darbelere ve titreşime çok daha dayanıklıdır?',
    options: [
      { id: 'A', text: '3.5 inç 7200 RPM HDD' },
      { id: 'B', text: '2.5 inç 5400 RPM HDD' },
      { id: 'C', text: 'M.2 NVMe SSD' },
      { id: 'D', text: 'Blu-ray Optik Sürücü' }
    ],
    correctOption: 'C',
    explanation: 'SSD’ler hareketli mekanik kafa veya plaka içermez, NAND flash yongaları kullanır.'
  },
  {
    id: 'pc-w2-4', weekOrder: 2,
    prompt: '8 GB RAM’e sahip bir bilgisayarı 16 GB RAM’e yükseltmek aşağıdaki durumlardan hangisini doğrudan iyileştirir?',
    options: [
      { id: 'A', text: 'Çok sayıda tarayıcı sekmesi ve ağır uygulamanın aynı anda takılmadan çalışmasını' },
      { id: 'B', text: 'C: sürücüsündeki kalıcı fotoğraf ve video arşiv kapasitesini' },
      { id: 'C', text: 'İnternet indirme hızını' },
      { id: 'D', text: 'Monitörün maksimum yenileme hızını' }
    ],
    correctOption: 'A',
    explanation: 'RAM kapasitesi çoklu görev ve açık uygulama alanını artırır, kalıcı disk alanını büyütmez.'
  },
  {
    id: 'pc-w2-5', weekOrder: 2,
    prompt: 'Kasa içinde RAM veya SSD montajı yapmadan önce elektrostatik hasarı ve kısa devreyi önlemek için ilk adım nedir?',
    options: [
      { id: 'A', text: 'Bilgisayarı kapatmak, güç kablosunu çekmek ve statik elektriği boşaltmak' },
      { id: 'B', text: 'Yalnızca monitör kablosunu çıkarmak' },
      { id: 'C', text: 'Bilgisayarı Uyku (Sleep) moduna almak' },
      { id: 'D', text: 'Önce işletim sisteminden disk birleştirme yapmak' }
    ],
    correctOption: 'A',
    explanation: 'Uyku modunda anakartta enerji kalır; güç tamamen kesilip prizden çekilmelidir.'
  },
  {
    id: 'pc-w2-6', weekOrder: 2,
    prompt: 'SATA SSD ile NVMe M.2 SSD karşılaştırıldığında NVMe’nin çok daha yüksek hızlara ulaşmasının temel sebebi nedir?',
    options: [
      { id: 'A', text: 'İçinde daha hızlı dönen manyetik plaka bulunması' },
      { id: 'B', text: 'SATA arayüzü yerine doğrudan PCIe veri yolunu kullanması' },
      { id: 'C', text: 'RAM yuvasına takılması' },
      { id: 'D', text: 'Verileri sıkıştırmadan yalnızca önbellekte tutması' }
    ],
    correctOption: 'B',
    explanation: 'SATA III ~600 MB/s ile sınırlıyken PCIe tabanlı NVMe çok daha yüksek bant genişliği sunar.'
  },
  {
    id: 'pc-w2-7', weekOrder: 2,
    prompt: 'Aksiyon kamerası veya akıllı telefonlarda depolama genişletmek için en yaygın kullanılan bellek kartı biçimi hangisidir?',
    options: [
      { id: 'A', text: 'SO-DIMM Modülü' },
      { id: 'B', text: 'microSD Kart' },
      { id: 'C', text: '2.5 inç SATA Disk' },
      { id: 'D', text: 'CFexpress Sunucu Kartı' }
    ],
    correctOption: 'B',
    explanation: 'Mobil ve kompakt cihazlarda microSD/SD kartlar standarttır.'
  },
  {
    id: 'pc-w2-8', weekOrder: 2,
    prompt: 'Masaüstü anakarta RAM modülü doğru hizalanıp bastırıldığında tam oturduğu nasıl anlaşılır?',
    options: [
      { id: 'A', text: 'Altın temas pinleri tamamen yuvaya girer ve yandaki kilitleme mandalları "tık" sesiyle kapanır.' },
      { id: 'B', text: 'RAM üzerindeki LED’ler güç kapalıyken yanar.' },
      { id: 'C', text: 'Mandallar tamamen açık konumda kalır.' },
      { id: 'D', text: 'Yuvanın tek tarafı havada kalacak şekilde oturur.' }
    ],
    correctOption: 'A',
    explanation: 'İki uçtaki mandalların da kendiliğinden kilitlenmesi gerekir.'
  },
  {
    id: 'pc-w2-9', weekOrder: 2,
    prompt: 'DDR4 destekli bir anakarta DDR5 RAM modülü takılmaya çalışılırsa ne olur?',
    options: [
      { id: 'A', text: 'Çalışır ama DDR4 hızında limitlenir.' },
      { id: 'B', text: 'Çentik konumu ve elektriksel pin yapısı uyumsuz olduğu için fiziksel olarak oturmaz.' },
      { id: 'C', text: 'BIOS güncellemesiyle otomatik uyumlu hale gelir.' },
      { id: 'D', text: 'Yalnızca tek kanal modunda çalışır.' }
    ],
    correctOption: 'B',
    explanation: 'DDR4 ve DDR5 bellekler farklı çentik konumuna ve voltaj/pin mimarisine sahiptir.'
  },
  {
    id: 'pc-w2-10', weekOrder: 2,
    prompt: 'İşletim sistemi HDD’de kurulu yavaş bir bilgisayarı hızlandırmak için en yüksek performans artışını hangi yükseltme sağlar?',
    options: [
      { id: 'A', text: 'İşletim sistemini SSD’ye taşımak' },
      { id: 'B', text: 'Daha yüksek Watt’lı PSU takmak' },
      { id: 'C', text: 'Monitör yenileme hızını artırmak' },
      { id: 'D', text: 'Kasa fan sayısını ikiye katlamak' }
    ],
    correctOption: 'A',
    explanation: 'HDD’den SSD’ye geçiş açılış ve uygulama yükleme sürelerini dramatik biçimde düşürür.'
  },

  // ================= HAFTA 3 (10 Soru) =================
  {
    id: 'pc-w3-1', weekOrder: 3,
    prompt: 'Kasa açılıyor, fanlar dönüyor ancak monitörde "No Signal" yazıyorsa ilk kontrol edilmesi gereken adım hangisidir?',
    options: [
      { id: 'A', text: 'İşlemci soğutucusunu söküp termal macunu yenilemek' },
      { id: 'B', text: 'Görüntü kablosunun ekran kartı portuna tam oturduğunu ve monitör giriş kaynağını (HDMI/DP) kontrol etmek' },
      { id: 'C', text: 'SSD’yi çıkarıp başka bilgisayarda biçimlendirmek' },
      { id: 'D', text: 'Güç kaynağını yüksek Watt’lı modelle değiştirmek' }
    ],
    correctOption: 'B',
    explanation: 'Donanım sökümünden önce kablo bağlantısı, doğru GPU portu ve monitör Input seçimi kontrol edilir.'
  },
  {
    id: 'pc-w3-2', weekOrder: 3,
    prompt: 'Bir monitörün teknik özelliklerindeki "2560 × 1440 (QHD)" ifadesi neyi tanımlar?',
    options: [
      { id: 'A', text: 'Ekranın milisaniye cinsinden tepki süresini' },
      { id: 'B', text: 'Yatay ve dikey eksendeki toplam piksel sayısını (çözünürlüğü)' },
      { id: 'C', text: 'Ekranın saniyedeki kare yenileme hızını' },
      { id: 'D', text: 'Ekranın diyagonal inç uzunluğunu' }
    ],
    correctOption: 'B',
    explanation: '2560 × 1440 yatayda 2560, dikeyde 1440 piksel bulunduğunu gösterir.'
  },
  {
    id: 'pc-w3-3', weekOrder: 3,
    prompt: 'Masaüstü kasada dengeli ve verimli bir soğutma için fanların hava akış yönü nasıl planlanmalıdır?',
    options: [
      { id: 'A', text: 'Ön/alt fanlar içeri serin hava almalı, arka/üst fanlar sıcak havayı dışarı atmalıdır.' },
      { id: 'B', text: 'Tüm fanlar havayı kasa dışına üflemelidir.' },
      { id: 'C', text: 'Tüm fanlar havayı kasa içine üflemelidir.' },
      { id: 'D', text: 'Ön fanlar dışarı, arka fanlar içeri hava üflemelidir.' }
    ],
    correctOption: 'A',
    explanation: 'Isınan hava yükselir; önden/alttan serin hava alıp arkadan/üstten tahliye etmek ideal akışı sağlar.'
  },
  {
    id: 'pc-w3-4', weekOrder: 3,
    prompt: 'Prizden gelen 220V AC şebeke elektriğini bilgisayar parçalarının ihtiyaç duyduğu 12V, 5V ve 3.3V DC voltajlara çeviren birim hangisidir?',
    options: [
      { id: 'A', text: 'UPS (Kesintisiz Güç Kaynağı)' },
      { id: 'B', text: 'PSU (Bilgisayar Güç Kaynağı)' },
      { id: 'C', text: 'Anakart VRM Devresi' },
      { id: 'D', text: 'CMOS Pili' }
    ],
    correctOption: 'B',
    explanation: 'PSU AC elektriği donanımın kullandığı kararlı DC gerilimlere dönüştürür.'
  },
  {
    id: 'pc-w3-5', weekOrder: 3,
    prompt: '144 Hz bir monitör ile 60 Hz bir monitör arasındaki temel fark kullanıcıya nasıl yansır?',
    options: [
      { id: 'A', text: '144 Hz monitör saniyede daha fazla kare çizerek hareketli görüntülerde daha akıcı görünüm sunar.' },
      { id: 'B', text: '144 Hz monitörün piksel çözünürlüğü otomatik olarak 4K’ya çıkar.' },
      { id: 'C', text: '60 Hz monitörde metinler okunamaz.' },
      { id: 'D', text: '144 Hz monitör yalnızca HDMI ile çalışır, DisplayPort desteklemez.' }
    ],
    correctOption: 'A',
    explanation: 'Hertz (Hz) saniyedeki ekran yenileme sayısını ifade eder.'
  },
  {
    id: 'pc-w3-6', weekOrder: 3,
    prompt: 'Monitörlerdeki "27 inç" ölçüsü ekranın hangi boyutunu ifade eder?',
    options: [
      { id: 'A', text: 'Yalnızca yatay genişliğini' },
      { id: 'B', text: 'Bir köşeden karşı köşeye diyagonal (köşegen) uzunluğunu' },
      { id: 'C', text: 'Stand dahil toplam yüksekliğini' },
      { id: 'D', text: 'Çerçeve kalınlığını' }
    ],
    correctOption: 'B',
    explanation: 'Ekran boyutları çerçeve hariç panelin köşegen uzunluğu üzerinden inç cinsinden ölçülür.'
  },
  {
    id: 'pc-w3-7', weekOrder: 3,
    prompt: 'Bilgisayar kasasının ön toz filtreleri tamamen tıkandığında işlemci ve ekran kartı sıcaklıkları neden yükselir?',
    options: [
      { id: 'A', text: 'Taze serin hava girişi engellendiği için sıcak hava kasa içinde devridaim yapar.' },
      { id: 'B', text: 'Toz tabakası PSU’nun voltajını yükseltir.' },
      { id: 'C', text: 'Fanlar elektrik kesintisi olmadan ters yönde dönmeye başlar.' },
      { id: 'D', text: 'Termal macun tozla temas edip iletkenliğini yitirir.' }
    ],
    correctOption: 'A',
    explanation: 'Hava girişi kısıtlandığında egzoz fanları da verimli tahliye yapamaz ve kasa içi sıcaklık artar.'
  },
  {
    id: 'pc-w3-8', weekOrder: 3,
    prompt: 'Aynı Full HD (1920×1080) çözünürlüğe sahip 24 inç ve 32 inç iki monitör karşılaştırıldığında hangisi doğrudur?',
    options: [
      { id: 'A', text: '24 inç ekranda piksel yoğunluğu (PPI) daha yüksek olduğu için görüntü daha keskin görünür.' },
      { id: 'B', text: '32 inç ekranda piksel sayısı otomatik olarak iki katına çıkar.' },
      { id: 'C', text: '24 inç ekranda renkler daha az gösterilir.' },
      { id: 'D', text: 'İkisinin de inç başına düşen piksel sayısı tamamen aynıdır.' }
    ],
    correctOption: 'A',
    explanation: 'Aynı piksel sayısı daha küçük alana sığdığında PPI artar ve görüntü daha keskin algılanır.'
  },
  {
    id: 'pc-w3-9', weekOrder: 3,
    prompt: '3D modelleme, video işleme ve oyunlarda paralel grafik hesaplamalarını yürüten temel birim hangisidir?',
    options: [
      { id: 'A', text: 'Ses Kartı (DSP)' },
      { id: 'B', text: 'Grafik İşlemci (GPU)' },
      { id: 'C', text: 'Kuzey Köprüsü' },
      { id: 'D', text: 'NVMe Denetleyicisi' }
    ],
    correctOption: 'B',
    explanation: 'GPU binlerce paralel çekirdeğiyle grafik ve görüntü işleme görevlerini üstlenir.'
  },
  {
    id: 'pc-w3-10', weekOrder: 3,
    prompt: 'Harici ekran kartı (PCIe GPU) takılı bir kasada HDMI kablosu yanlışlıkla anakart üzerindeki HDMI portuna takılırsa ne olur?',
    options: [
      { id: 'A', text: 'Dahili GPU yoksa veya devre dışıysa monitöre görüntü gelmez.' },
      { id: 'B', text: 'Ekran kartı daha yüksek FPS üretir.' },
      { id: 'C', text: 'İşletim sistemi güvenli modda başlar.' },
      { id: 'D', text: 'Monitör yenileme hızı otomatik 240 Hz olur.' }
    ],
    correctOption: 'A',
    explanation: 'Harici ekran kartı takıldığında görüntü kablosu doğrudan ekran kartının çıkışlarına takılmalıdır.'
  },

  // ================= HAFTA 4 (10 Soru) =================
  {
    id: 'pc-w4-1', weekOrder: 4,
    prompt: 'Aşağıdaki aygıtlardan hangisi hem giriş (Input) hem de çıkış (Output) birimi olarak görev yapar?',
    options: [
      { id: 'A', text: 'Optik Barkod Okuyucu' },
      { id: 'B', text: 'Kapasitif Dokunmatik Ekran' },
      { id: 'C', text: 'Termal Fiş Yazıcısı' },
      { id: 'D', text: 'Condenser Mikrofon' }
    ],
    correctOption: 'B',
    explanation: 'Dokunmatik ekran hem kullanıcıya görüntü verir (çıkış) hem dokunma koordinatı alır (giriş).'
  },
  {
    id: 'pc-w4-2', weekOrder: 4,
    prompt: 'Basılı bir evrakı dijital görüntü dosyasına dönüştürüp bilgisayara aktaran donanım hangisidir?',
    options: [
      { id: 'A', text: 'Lazer Yazıcı' },
      { id: 'B', text: 'Tarayıcı (Scanner)' },
      { id: 'C', text: 'Çizici (Plotter)' },
      { id: 'D', text: 'Projeksiyon' }
    ],
    correctOption: 'B',
    explanation: 'Tarayıcı fiziksel belgeyi okuyup bilgisayara veri aktardığı için giriş birimidir.'
  },
  {
    id: 'pc-w4-3', weekOrder: 4,
    prompt: 'Hem yüksek çözünürlüklü dijital video hem de çok kanallı dijital ses sinyalini tek kabloyla taşıyabilen standart bağlantı hangisidir?',
    options: [
      { id: 'A', text: 'VGA (D-Sub)' },
      { id: 'B', text: 'HDMI' },
      { id: 'C', text: '3.5 mm TRS Ses Jakı' },
      { id: 'D', text: 'PS/2' }
    ],
    correctOption: 'B',
    explanation: 'VGA yalnızca analog görüntü taşır; HDMI hem dijital görüntü hem dijital ses taşır.'
  },
  {
    id: 'pc-w4-4', weekOrder: 4,
    prompt: 'Mimarlık ve mühendislik ofislerinde A0/A1 gibi büyük boyutlu teknik çizimleri hassas basmak için hangi cihaz kullanılır?',
    options: [
      { id: 'A', text: 'Çizici (Plotter)' },
      { id: 'B', text: 'Nokta Vuruşlu Yazıcı' },
      { id: 'C', text: 'Barkod Yazıcı' },
      { id: 'D', text: 'Düz Yataklı Tarayıcı' }
    ],
    correctOption: 'A',
    explanation: 'Plotter büyük rulo kağıtlara vektörel ve teknik çizim basmak için geliştirilmiş çıkış birimidir.'
  },
  {
    id: 'pc-w4-5', weekOrder: 4,
    prompt: 'CAD ortamında hazırlanan üç boyutlu bir modeli eritilmiş filament ile katman katman fiziksel nesneye dönüştüren cihaz hangisidir?',
    options: [
      { id: 'A', text: '3D Tarayıcı' },
      { id: 'B', text: '3D Yazıcı' },
      { id: 'C', text: 'Lazer Çizici' },
      { id: 'D', text: 'Grafik Tablet' }
    ],
    correctOption: 'B',
    explanation: '3D yazıcı dijital modeli fiziksel prototipe dönüştüren çıkış birimidir.'
  },
  {
    id: 'pc-w4-6', weekOrder: 4,
    prompt: 'Web kamerası, mikrofon ve grafik çizim tableti bilgisayar mimarisi açısından hangi ortak grupta yer alır?',
    options: [
      { id: 'A', text: 'Çıkış (Output) Birimleri' },
      { id: 'B', text: 'Giriş (Input) Birimleri' },
      { id: 'C', text: 'Birincil Bellek Birimleri' },
      { id: 'D', text: 'Sistem Veri Yolları' }
    ],
    correctOption: 'B',
    explanation: 'Bu cihazlar dış dünyadaki ses, görüntü veya kalem hareketini bilgisayara veri olarak iletir.'
  },
  {
    id: 'pc-w4-7', weekOrder: 4,
    prompt: 'Anakart arka panelindeki RJ-45 portu aşağıdaki bağlantı kablolarından hangisi için tasarlanmıştır?',
    options: [
      { id: 'A', text: 'Cat5e / Cat6 Ethernet Kablosu' },
      { id: 'B', text: 'DisplayPort Kablosu' },
      { id: 'C', text: 'Optik S/PDIF Ses Kablosu' },
      { id: 'D', text: 'SATA Veri Kablosu' }
    ],
    correctOption: 'A',
    explanation: 'RJ-45 kablolu Ethernet ağ bağlantısı için standart porttur.'
  },
  {
    id: 'pc-w4-8', weekOrder: 4,
    prompt: 'USB bağlantılı bir kulaklıkla 3.5 mm jak bağlantılı bir kulaklık arasındaki temel teknik fark nedir?',
    options: [
      { id: 'A', text: 'USB kulaklık sayısal ses verisini kendi dahili DAC devresiyle işler, 3.5 mm jak analog sinyal taşır.' },
      { id: 'B', text: '3.5 mm jak yalnızca mikrofon taşır, ses vermez.' },
      { id: 'C', text: 'USB kulaklıklar yalnızca Bluetooth üzerinden bağlanır.' },
      { id: 'D', text: '3.5 mm jak dijital 4K görüntü de taşır.' }
    ],
    correctOption: 'A',
    explanation: '3.5 mm ses jakı anakartın ses kartından gelen analog sinyali taşırken USB kulaklıklar dijital veri alır.'
  },
  {
    id: 'pc-w4-9', weekOrder: 4,
    prompt: 'Kasiyerin ürün etiketini okuttuğu barkod okuyucu ile oyuncunun kullandığı Gamepad hangi birim sınıfındadır?',
    options: [
      { id: 'A', text: 'Çıkış Birimi' },
      { id: 'B', text: 'Giriş Birimi' },
      { id: 'C', text: 'Kalıcı Depolama' },
      { id: 'D', text: 'İşlem Birimi' }
    ],
    correctOption: 'B',
    explanation: 'Her ikisi de dışarıdan bilgisayara komut/veri gönderen giriş birimleridir.'
  },
  {
    id: 'pc-w4-10', weekOrder: 4,
    prompt: 'Sınıftaki akıllı tahta projektörü ve masaüstü hoparlörler hangi ortak sınıfa girer?',
    options: [
      { id: 'A', text: 'Giriş Birimi' },
      { id: 'B', text: 'Çıkış Birimi' },
      { id: 'C', text: 'Ağ Anahtarı' },
      { id: 'D', text: 'Önbellek Birimi' }
    ],
    correctOption: 'B',
    explanation: 'Bilgisayarda işlenen bilgiyi görüntü ve ses olarak dışarı aktardıkları için çıkış birimidirler.'
  },

  // ================= HAFTA 5 (10 Soru) =================
  {
    id: 'pc-w5-1', weekOrder: 5,
    prompt: 'Aynı yerel ağdaki iki bilgisayara elle aynı IP adresi (ör. 192.168.1.25) tanımlanırsa ne yaşanır?',
    options: [
      { id: 'A', text: 'Cihazlar bant genişliğini iki katına çıkararak paylaşır.' },
      { id: 'B', text: 'IP çakışması oluşur; her iki cihazın ağ bağlantısı kararsızlaşır veya kesilir.' },
      { id: 'C', text: 'Switch cihazı ikinci bilgisayara otomatik olarak yeni MAC adresi verir.' },
      { id: 'D', text: 'Yalnızca yazıcı paylaşımı etkilenir, internet etkilenmez.' }
    ],
    correctOption: 'B',
    explanation: 'Aynı alt ağda IP adresleri tekil olmalıdır; çakışma ağ iletişimini bozar.'
  },
  {
    id: 'pc-w5-2', weekOrder: 5,
    prompt: 'Aynı anda çok sayıda program açıldığında sistem donuyor ve disk ışığı sürekli yanıyorsa en olası darboğaz nedir?',
    options: [
      { id: 'A', text: 'RAM dolduğu için işletim sisteminin diski sanal bellek (Pagefile) olarak kullanmaya başlaması' },
      { id: 'B', text: 'Monitör yenileme hızının 60 Hz olması' },
      { id: 'C', text: 'PSU kablosunun topraklamasız olması' },
      { id: 'D', text: 'Ağ kartının hızının 100 Mbps’e düşmesi' }
    ],
    correctOption: 'A',
    explanation: 'RAM yetersiz kaldığında sistem SSD/HDD üzerinde sanal bellek kullanır ve bu da ciddi yavaşlamaya yol açar.'
  },
  {
    id: 'pc-w5-3', weekOrder: 5,
    prompt: 'Bilgisayarın RJ-45 portu üzerinden kablolu yerel ağa bağlanmasını ve MAC adresiyle iletişim kurmasını sağlayan bileşen hangisidir?',
    options: [
      { id: 'A', text: 'Ağ Kartı (NIC)' },
      { id: 'B', text: 'Ses Denetleyicisi' },
      { id: 'C', text: 'SATA Denetleyicisi' },
      { id: 'D', text: 'BIOS Yongası' }
    ],
    correctOption: 'A',
    explanation: 'NIC (Network Interface Card) kablolu veya kablosuz ağ bağlantısını yöneten donanımdır.'
  },
  {
    id: 'pc-w5-4', weekOrder: 5,
    prompt: 'Görev çubuğunda Wi-Fi simgesi dolu görünmesine rağmen hiçbir web sitesi açılmıyorsa hangi teşhis doğrudur?',
    options: [
      { id: 'A', text: 'Kablosuz ağ kartı tamamen arızalanmıştır.' },
      { id: 'B', text: 'Yerel ağa bağlantı vardır; sorun Router ötesindeki internet hattında veya DNS’de olabilir.' },
      { id: 'C', text: 'SSD dolduğu için tarayıcı sayfa indirememektedir.' },
      { id: 'D', text: 'Bilgisayarın RAM kapasitesi web siteleri için yetersizdir.' }
    ],
    correctOption: 'B',
    explanation: 'Wi-Fi sinyali yerel erişim noktasını gösterir; internet erişimi ve DNS ayrı aşamalardır.'
  },
  {
    id: 'pc-w5-5', weekOrder: 5,
    prompt: 'Yüksek boyutlu video kurgu dosyalarını arşivlemek ve projeleri hızlı açmak için en mantıklı depolama stratejisi hangisidir?',
    options: [
      { id: 'A', text: 'İşletim sistemi ve aktif projeler için NVMe SSD, soğuk arşiv için geniş kapasiteli HDD/SSD kullanmak' },
      { id: 'B', text: 'Tüm dosyaları RAM üzerinde saklamak' },
      { id: 'C', text: 'İşletim sistemini HDD’ye, arşivi RAM’e almak' },
      { id: 'D', text: 'Yalnızca L3 işlemci önbelleğini büyütmek' }
    ],
    correctOption: 'A',
    explanation: 'SSD hız gerektiren aktif çalışma için, yüksek kapasiteli diskler arşiv için idealdir.'
  },
  {
    id: 'pc-w5-6', weekOrder: 5,
    prompt: 'Kullanıcının baş hareketlerini sensörlerle takip edip sağ-sol göze ayrı görüntü vererek derinlik algısı oluşturan sistem hangisidir?',
    options: [
      { id: 'A', text: 'Sanal Gerçeklik (VR) Başlığı' },
      { id: 'B', text: 'Grafik Çizim Tableti' },
      { id: 'C', text: 'Çift Monitörlü İş İstasyonu' },
      { id: 'D', text: 'Lazer Projeksiyon' }
    ],
    correctOption: 'A',
    explanation: 'VR başlıkları hareket sensörleri ve stereoskopik ekranlarla sanal ortam deneyimi sunar.'
  },
  {
    id: 'pc-w5-7', weekOrder: 5,
    prompt: 'Oyun konsollarının benzer fiyattaki genel amaçlı PC’lere göre oyunları daha kararlı çalıştırabilmesinin temel nedeni nedir?',
    options: [
      { id: 'A', text: 'Sabit donanım konfigürasyonu için özel olarak optimize edilmiş yazılım/oyun derlemeleri kullanmaları' },
      { id: 'B', text: 'İçlerinde RAM ve depolama birimi bulunmaması' },
      { id: 'C', text: 'Elektrik tüketmeden çalışmaları' },
      { id: 'D', text: 'İnternet bağlantısı olmadan oyun çalıştıramamaları' }
    ],
    correctOption: 'A',
    explanation: 'Konsollarda donanım tek tip olduğu için geliştiriciler doğrudan o donanıma göre optimizasyon yapar.'
  },
  {
    id: 'pc-w5-8', weekOrder: 5,
    prompt: 'Ofis ve belge işleri için bilgisayar seçecek bir kullanıcıya yüksek fiyatlı oyuncu ekran kartı yerine bütçeyi nereye yönlendirmesi önerilir?',
    options: [
      { id: 'A', text: 'Hızlı bir SSD, yeterli RAM (16 GB) ve ergonomik yüksek çözünürlüklü bir monitöre' },
      { id: 'B', text: 'Üç adet harici ekran kartına' },
      { id: 'C', text: '1200W aşırı büyük güç kaynağına' },
      { id: 'D', text: 'RGB aydınlatmalı kasa fanlarına' }
    ],
    correctOption: 'A',
    explanation: 'Donanım seçimi kullanım senaryosuna göre yapılmalıdır; ofis işlerinde SSD, RAM ve ekran konforu önceliklidir.'
  },
  {
    id: 'pc-w5-9', weekOrder: 5,
    prompt: 'Aynı Switch’e bağlı PC-A ve PC-B birbirine ping atabiliyor ancak ikisi de internete çıkamıyorsa hangisi kesin olarak sağlamdır?',
    options: [
      { id: 'A', text: 'Her iki PC’nin ağ kartı, kabloları ve Switch üzerindeki yerel ağ iletişimi' },
      { id: 'B', text: 'Servis sağlayıcı modeminin dış fiber hattı' },
      { id: 'C', text: 'Dış DNS sunucuları' },
      { id: 'D', text: 'Router’ın WAN portu' }
    ],
    correctOption: 'A',
    explanation: 'İki PC birbirine ping atabiliyorsa yerel ağ donanımı ve alt ağ IP ayarları çalışıyordur.'
  },
  {
    id: 'pc-w5-10', weekOrder: 5,
    prompt: 'Görüntü gelmeyen bir sistemde arıza tespit sırasına göre en son başvurulacak müdahale hangisidir?',
    options: [
      { id: 'A', text: 'Monitör güç ve HDMI/DP kablosunu kontrol etmek' },
      { id: 'B', text: 'Monitör üzerindeki kaynak (Input) tuşundan doğru girişi seçmek' },
      { id: 'C', text: 'Kablo ekran kartı yerine anakarta takılmışsa GPU çıkışına almak' },
      { id: 'D', text: 'İşlemciyi veya anakartı değiştirmek ya da diski biçimlendirmek' }
    ],
    correctOption: 'D',
    explanation: 'Sorun giderme daima en basit fiziksel kontrollerden başlar, parça değişimi en son aşamadır.'
  }
];
