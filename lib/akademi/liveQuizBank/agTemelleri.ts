import type { LiveQuizQuestion } from '../liveQuizBank';

export const AG_LIVE_QUESTIONS: LiveQuizQuestion[] = [
  // ================= HAFTA 1 (10 Soru) =================
  {
    id: 'ag-w1-1', weekOrder: 1,
    prompt: 'Aynı yerel ağdaki (LAN) 15 bilgisayardan gelen çerçeveyi yalnızca hedef MAC adresinin bulunduğu porta ileten cihaz hangisidir?',
    options: [
      { id: 'A', text: 'Tekrarlayıcı (Repeater)' },
      { id: 'B', text: 'Anahtar (Switch)' },
      { id: 'C', text: 'Pasif Dağıtıcı (Hub)' },
      { id: 'D', text: 'Yönlendirici (Router)' }
    ],
    correctOption: 'B',
    explanation: 'Switch MAC tablosunu kullanarak çerçeveyi yalnızca hedef porta iletir; Hub tüm portlara yayın yapar.'
  },
  {
    id: 'ag-w1-2', weekOrder: 1,
    prompt: '"Wi-Fi Bağlı, İnternet Yok" uyarısı alındığında aşağıdaki durumlardan hangisi gerçekleşmiş olabilir?',
    options: [
      { id: 'A', text: 'Access Point ile bağlantı kurulmuş, ancak Router/WAN çıkışında veya DNS’de sorun vardır.' },
      { id: 'B', text: 'Kablosuz ağ kartının sürücüsü tamamen silinmiştir.' },
      { id: 'C', text: 'Wi-Fi parolası hatalı olduğu için yerel ağa da giriş yapılamamıştır.' },
      { id: 'D', text: 'Aynı ağdaki yerel yazıcıya ve paylaşılan klasörlere de kesinlikle erişilemez.' }
    ],
    correctOption: 'A',
    explanation: 'Yerel kablosuz bağlantı (L2) kurulmuştur; sorun yerel ağdan dış ağa çıkışta veya isim çözümlemededir.'
  },
  {
    id: 'ag-w1-3', weekOrder: 1,
    prompt: 'Farklı IP ağları (örneğin evdeki LAN ile servis sağlayıcının WAN ağı) arasında paket yönlendirmesi yapan cihaz hangisidir?',
    options: [
      { id: 'A', text: 'L2 Switch' },
      { id: 'B', text: 'Access Point' },
      { id: 'C', text: 'Router (Yönlendirici)' },
      { id: 'D', text: 'Patch Panel' }
    ],
    correctOption: 'C',
    explanation: 'Router Katman 3 (IP) düzeyinde farklı ağlar arasında yönlendirme yapar.'
  },
  {
    id: 'ag-w1-4', weekOrder: 1,
    prompt: 'Mevcut kablolu yerel ağa yalnızca kablosuz istemcileri (telefon, tablet) dahil etmek için kullanılan cihaz hangisidir?',
    options: [
      { id: 'A', text: 'Yalnızca L2 Switch' },
      { id: 'B', text: 'DSL Modem' },
      { id: 'C', text: 'Ağ Kartı (NIC)' },
      { id: 'D', text: 'Erişim Noktası (Access Point)' }
    ],
    correctOption: 'D',
    explanation: 'Access Point kablosuz cihazları kablolu yerel ağa köprüler.'
  },
  {
    id: 'ag-w1-5', weekOrder: 1,
    prompt: 'Servis sağlayıcı hattından (DSL/Kablo) gelen analog/hat sinyalini sayısal ağ verisine dönüştüren (modülasyon-demodülasyon) cihaz hangisidir?',
    options: [
      { id: 'A', text: 'Switch' },
      { id: 'B', text: 'Modem' },
      { id: 'C', text: 'Access Point' },
      { id: 'D', text: 'Firewall' }
    ],
    correctOption: 'B',
    explanation: 'Modem (Modulator-Demodulator) iletim hattı sinyallerini sayısal veriye dönüştürür.'
  },
  {
    id: 'ag-w1-6', weekOrder: 1,
    prompt: 'Dış internet hattı kesildiğinde aynı Wi-Fi ağına bağlı bilgisayardan akıllı TV’ye yerel ağ üzerinden görüntü aktarılabilmesinin nedeni nedir?',
    options: [
      { id: 'A', text: 'Access Point internet kesilince otomatik olarak hücresel veriye geçer.' },
      { id: 'B', text: 'Yerel ağ (LAN) içi trafik dış WAN hattına çıkmadan doğrudan yerel yönlendirme ile iletilir.' },
      { id: 'C', text: 'Akıllı TV’ler yalnızca Bluetooth üzerinden görüntü alır.' },
      { id: 'D', text: 'DNS sunucusu olmadan da tüm internet siteleri açılabilir.' }
    ],
    correctOption: 'B',
    explanation: 'Aynı alt ağdaki cihazlar internete çıkış olmadan Switch/AP üzerinden haberleşebilir.'
  },
  {
    id: 'ag-w1-7', weekOrder: 1,
    prompt: 'Bir kurumda bilgisayar ağı kurulmasının temel amacı aşağıdakilerden hangisidir?',
    options: [
      { id: 'A', text: 'Tekil bilgisayarların işlemci saat hızını yükseltmek' },
      { id: 'B', text: 'Tüm cihazlarda aynı işletim sistemi sürümünü zorunlu kılmak' },
      { id: 'C', text: 'Veri paylaşımı ile yazıcı, dosya ve internet gibi kaynakların ortak kullanımını sağlamak' },
      { id: 'D', text: 'Bilgisayarların elektrik tüketimini merkezi olarak sıfırlamak' }
    ],
    correctOption: 'C',
    explanation: 'Bilgisayar ağları veri iletişimi ve donanım/yazılım kaynak paylaşımı için kurulur.'
  },
  {
    id: 'ag-w1-8', weekOrder: 1,
    prompt: 'Evlerde kullanılan tek kutu "modem" cihazları gerçekte hangi ağ görevlerini tek gövdede birleştirir?',
    options: [
      { id: 'A', text: 'Yalnızca DSL Modem ve Güç Kaynağı' },
      { id: 'B', text: 'Modem + Router + Dahili Switch + Access Point' },
      { id: 'C', text: 'Yalnızca L2 Switch ve DNS Sunucusu' },
      { id: 'D', text: 'Modem + Dosya Sunucusu + Patch Panel' }
    ],
    correctOption: 'B',
    explanation: 'Ev tipi tümleşik cihazlar modem, yönlendirici, çoklu LAN portu (switch) ve Wi-Fi (AP) görevlerini bir arada sunar.'
  },
  {
    id: 'ag-w1-9', weekOrder: 1,
    prompt: 'Bir ofisteki ağ yazıcısını tüm çalışanların bilgisayarları kapalıyken bile kullanabilmesi için yazıcı nereye bağlanmalıdır?',
    options: [
      { id: 'A', text: 'Yalnızca bir çalışanın bilgisayarına USB ile' },
      { id: 'B', text: 'Doğrudan yerel ağdaki Switch veya kablosuz Access Point’e' },
      { id: 'C', text: 'Farklı bir binadaki dış WAN portuna' },
      { id: 'D', text: 'Yalnızca sunucunun seri (COM) portuna' }
    ],
    correctOption: 'B',
    explanation: 'Yazıcı doğrudan yerel ağa (Switch/AP) bağlandığında tek bir PC’ye bağımlı kalmadan tüm ağa hizmet verir.'
  },
  {
    id: 'ag-w1-10', weekOrder: 1,
    prompt: 'Aşağıdakilerden hangisi kapsamı bakımından bir WAN (Geniş Alan Ağı) örneğidir?',
    options: [
      { id: 'A', text: 'Okul bilgisayar laboratuvarındaki 25 bilgisayarlı ağ' },
      { id: 'B', text: 'Bir ofis katındaki yazıcı ve bilgisayar ağı' },
      { id: 'C', text: 'Farklı şehirlerdeki banka şubelerini birbirine bağlayan ağ' },
      { id: 'D', text: 'Evdeki akıllı TV ve telefonların bağlı olduğu Wi-Fi ağı' }
    ],
    correctOption: 'C',
    explanation: 'Farklı coğrafi bölgeleri/şehirleri bağlayan ağlar WAN kapsamındadır; diğerleri LAN örneğidir.'
  },

  // ================= HAFTA 2 (10 Soru) =================
  {
    id: 'ag-w2-1', weekOrder: 2,
    prompt: 'İki bina arasında 250 metre mesafede, yüksek hızda ve elektromanyetik parazitten etkilenmeyecek omurga bağlantısı için en uygun kablo hangisidir?',
    options: [
      { id: 'A', text: 'Cat6 UTP bakır kablo' },
      { id: 'B', text: 'Cat5e STP bakır kablo' },
      { id: 'C', text: 'Fiber optik kablo' },
      { id: 'D', text: 'Koaksiyel RG-59 kablo' }
    ],
    correctOption: 'C',
    explanation: 'Bakır Ethernet kabloları ~100 m ile sınırlıdır; 250 m ve parazitsiz iletim için fiber optik gerekir.'
  },
  {
    id: 'ag-w2-2', weekOrder: 2,
    prompt: 'Her cihazın merkezdeki bir Switch’e ayrı bir kabloyla bağlandığı ve günümüz yerel ağlarında en yaygın kullanılan topoloji hangisidir?',
    options: [
      { id: 'A', text: 'Ortak Yol (Bus) Topolojisi' },
      { id: 'B', text: 'Yıldız (Star) Topolojisi' },
      { id: 'C', text: 'Halka (Ring) Topolojisi' },
      { id: 'D', text: 'Tam Örgü (Full Mesh) Topolojisi' }
    ],
    correctOption: 'B',
    explanation: 'Modern Ethernet ağları merkezde Switch bulunan Yıldız topolojisiyle kurulur.'
  },
  {
    id: 'ag-w2-3', weekOrder: 2,
    prompt: 'Yıldız topolojisiyle kurulmuş bir laboratuvarda 12 numaralı bilgisayarın Switch’e giden kablosu koparsa ağ nasıl etkilenir?',
    options: [
      { id: 'A', text: 'Tüm laboratuvardaki bilgisayarların bağlantısı kesilir.' },
      { id: 'B', text: 'Switch otomatik olarak diğer bilgisayarların hızını yarıya düşürür.' },
      { id: 'C', text: 'Yalnızca 12 numaralı bilgisayar ağdan kopar; diğer cihazlar etkilenmez.' },
      { id: 'D', text: 'Ağ geçici olarak Halka (Ring) topolojisine dönüşür.' }
    ],
    correctOption: 'C',
    explanation: 'Yıldız topolojisinde uç kablo arızası yalnızca ilgili cihazı etkiler.'
  },
  {
    id: 'ag-w2-4', weekOrder: 2,
    prompt: 'Fiber optik kabloların yüksek gerilim hatlarının yanından geçerken bile veri bozulması yaşamamasının temel nedeni nedir?',
    options: [
      { id: 'A', text: 'Kalın alüminyum folyoyla topraklanmış olması' },
      { id: 'B', text: 'Veriyi elektrik akımı yerine cam/plastik lifler içinde ışık darbeleriyle taşıması' },
      { id: 'C', text: 'Bakır tellerin daha sık bükülmüş olması' },
      { id: 'D', text: 'Veriyi yalnızca tek yönde iletmesi' }
    ],
    correctOption: 'B',
    explanation: 'Işık sinyalleri elektromanyetik alanlardan (EMI) etkilenmez.'
  },
  {
    id: 'ag-w2-5', weekOrder: 2,
    prompt: 'Cat6 bakır Ethernet kablolarının uçlarında kullanılan standart 8 pinli konnektör hangisidir?',
    options: [
      { id: 'A', text: 'RJ-11' },
      { id: 'B', text: 'BNC' },
      { id: 'C', text: 'RJ-45' },
      { id: 'D', text: 'SC/LC' }
    ],
    correctOption: 'C',
    explanation: 'RJ-45 8 pinli Ethernet konnektörüdür (RJ-11 telefon, BNC koaksiyel, SC/LC fiber içindir).'
  },
  {
    id: 'ag-w2-6', weekOrder: 2,
    prompt: '5 GHz Wi-Fi bandının 2.4 GHz bandına göre temel farkı aşağıdakilerden hangisidir?',
    options: [
      { id: 'A', text: 'Daha yüksek veri hızı sunar ancak duvarlardan geçişi ve menzili daha kısadır.' },
      { id: 'B', text: 'Duvarlardan çok daha kolay geçer ve menzili iki kat uzundur.' },
      { id: 'C', text: 'Yalnızca kablolu cihazlar tarafından kullanılabilir.' },
      { id: 'D', text: 'Hiçbir şekilde parazitten etkilenmez.' }
    ],
    correctOption: 'A',
    explanation: 'Yüksek frekans (5 GHz) daha fazla bant genişliği sağlar ama fiziksel engellerde daha hızlı zayıflar.'
  },
  {
    id: 'ag-w2-7', weekOrder: 2,
    prompt: 'Standart Cat6 UTP kablonun tek parça halinde güvenilir veri iletebileceği maksimum önerilen mesafe yaklaşık kaç metredir?',
    options: [
      { id: 'A', text: '15 metre' },
      { id: 'B', text: '100 metre' },
      { id: 'C', text: '500 metre' },
      { id: 'D', text: '2000 metre' }
    ],
    correctOption: 'B',
    explanation: 'Ethernet bakır kablolamada (Cat5e/Cat6) standart maksimum segment uzunluğu 100 metredir.'
  },
  {
    id: 'ag-w2-8', weekOrder: 2,
    prompt: 'Yıldız topolojisinin en kritik tekil arıza noktası (Single Point of Failure) aşağıdakilerden hangisidir?',
    options: [
      { id: 'A', text: 'İstemcilerden birinin ağ kablosu' },
      { id: 'B', text: 'Merkezdeki Switch cihazı' },
      { id: 'C', text: 'Ağdaki paylaşımlı yazıcı' },
      { id: 'D', text: 'Kullanıcı bilgisayarlarından birinin NIC kartı' }
    ],
    correctOption: 'B',
    explanation: 'Merkezdeki Switch arızalandığında kendisine bağlı tüm düğümler iletişimi kaybeder.'
  },
  {
    id: 'ag-w2-9', weekOrder: 2,
    prompt: 'Bir oyun veya canlı sınav laboratuvarında gecikme dalgalanmasını (jitter) en aza indirmek için neden kablolu bağlantı tercih edilir?',
    options: [
      { id: 'A', text: 'Kablolu hat yarı-çift yönlü (half-duplex) çalıştığı için' },
      { id: 'B', text: 'Kablolu bağlantı paylaşımlı radyo kanalındaki çakışma ve sinyal düşüşlerinden etkilenmez.' },
      { id: 'C', text: 'Ethernet kabloları IP adresi olmadan paket taşır.' },
      { id: 'D', text: 'Kablolu bağlantıda DNS sorgusu gerekmez.' }
    ],
    correctOption: 'B',
    explanation: 'Kablolu Ethernet tam çift yönlü ve parazite karşı izoledir; Wi-Fi ise paylaşımlı hava ortamını kullanır.'
  },
  {
    id: 'ag-w2-10', weekOrder: 2,
    prompt: 'UTP (Unshielded Twisted Pair) kablolarda tel çiftlerinin belirli aralıklarla bükülmesinin amacı nedir?',
    options: [
      { id: 'A', text: 'Kablo çapını küçülterek RJ-45’e sığdırmak' },
      { id: 'B', text: 'Çapraz karışma (crosstalk) ve dış elektromanyetik girişimi dengelemek' },
      { id: 'C', text: 'Bakır direncini artırarak voltajı yükseltmek' },
      { id: 'D', text: 'Kablo uzunluğunu 100 metreden 300 metreye çıkarmak' }
    ],
    correctOption: 'B',
    explanation: 'Büküm sayesinde komşu çiftlerin ve dış kaynakların oluşturduğu manyetik parazit birbirini sönümler.'
  },

  // ================= HAFTA 3 (10 Soru) =================
  {
    id: 'ag-w3-1', weekOrder: 3,
    prompt: 'Canlı ses/görüntü görüşmesinde kaybolan eski bir paketin yeniden gönderilmesinin istenmemesinin nedeni nedir?',
    options: [
      { id: 'A', text: 'Ses paketlerinin IP başlığı taşımaması' },
      { id: 'B', text: 'Eski paketi beklemenin gecikmeyi artırıp gerçek zamanlı akışı bozması' },
      { id: 'C', text: 'Router cihazlarının UDP paketlerini hiçbir zaman yönlendirmemesi' },
      { id: 'D', text: 'Ses verisinin yalnızca MAC adresiyle iletilmesi' }
    ],
    correctOption: 'B',
    explanation: 'Gerçek zamanlı akışta zamanı geçmiş paketi beklemek takılmaya yol açar; süreklilik önceliklidir.'
  },
  {
    id: 'ag-w3-2', weekOrder: 3,
    prompt: 'Büyük bir dosya ağda paketlere bölündüğünde paketler alıcıya farklı rotalardan karışık sırada ulaşabilir. Doğru birleştirme ne ile sağlanır?',
    options: [
      { id: 'A', text: 'Paket başlığındaki sıra numarası (Sequence Number) ile' },
      { id: 'B', text: 'Modemin hızını düşürerek' },
      { id: 'C', text: 'MAC adreslerini alfabetik sıralayarak' },
      { id: 'D', text: 'Her paketi ayrı bir IP adresine göndererek' }
    ],
    correctOption: 'A',
    explanation: 'TCP sıra numaraları sayesinde alıcı karışık gelen paketleri doğru düzene sokar.'
  },
  {
    id: 'ag-w3-3', weekOrder: 3,
    prompt: 'Verinin tek parça yerine küçük paketlere bölünerek gönderilmesinin hata yönetimi açısından en büyük avantajı nedir?',
    options: [
      { id: 'A', text: 'Hata oluştuğunda yalnızca bozulan veya kaybolan paketin tekrar gönderilmesi' },
      { id: 'B', text: 'Kablo veya kablosuz ortama ihtiyaç kalmaması' },
      { id: 'C', text: 'Paket başlıklarının tamamen kaldırılması' },
      { id: 'D', text: 'Verinin şifrelenmesine gerek kalmaması' }
    ],
    correctOption: 'A',
    explanation: 'Tüm dosyayı baştan göndermek yerine sadece sorunlu paket yeniden iletilir.'
  },
  {
    id: 'ag-w3-4', weekOrder: 3,
    prompt: 'Farklı üreticilerin cihaz ve yazılımlarının aynı ağda sorunsuz haberleşebilmesini sağlayan ortak kurallar bütününe ne ad verilir?',
    options: [
      { id: 'A', text: 'Ağ Topolojisi' },
      { id: 'B', text: 'Ağ Protokolleri' },
      { id: 'C', text: 'Alt Ağ Maskesi' },
      { id: 'D', text: 'ARP Önbelleği' }
    ],
    correctOption: 'B',
    explanation: 'Protokoller (TCP/IP, HTTP, DNS vb.) cihazlar arası ortak iletişim dilidir.'
  },
  {
    id: 'ag-w3-5', weekOrder: 3,
    prompt: 'Bir bankacılık işlemi veya yazılım paketi indirilirken eksiksiz ve sıralı teslimat için hangi taşıma katmanı protokolü kullanılır?',
    options: [
      { id: 'A', text: 'UDP' },
      { id: 'B', text: 'ICMP' },
      { id: 'C', text: 'TCP' },
      { id: 'D', text: 'ARP' }
    ],
    correctOption: 'C',
    explanation: 'TCP bağlantı kurar, onay (ACK) alır ve kayıp paketleri yeniden gönderir.'
  },
  {
    id: 'ag-w3-6', weekOrder: 3,
    prompt: 'Ağ mimarisinin katmanlara (Uygulama, Taşıma, Ağ, Veri Bağlantısı/Fiziksel) ayrılmasının mühendislik açısından temel faydası nedir?',
    options: [
      { id: 'A', text: 'Her katmanın diğerlerini bozmadan bağımsız geliştirilebilmesi ve arızaların izole edilmesi' },
      { id: 'B', text: 'Tüm verilerin tek bir dev pakette birleştirilmesi' },
      { id: 'C', text: 'Yönlendirici ve anahtar ihtiyacının ortadan kalkması' },
      { id: 'D', text: 'Kablosuz hızın fiziksel sınırların üzerine çıkması' }
    ],
    correctOption: 'A',
    explanation: 'Katmanlı yapı karmaşıklığı böler; örneğin Wi-Fi’dan Ethernet’e geçerken tarayıcıyı değiştirmek gerekmez.'
  },
  {
    id: 'ag-w3-7', weekOrder: 3,
    prompt: 'Bir web isteği gönderilirken verinin kapsüllenme (encapsulation) yönü nasıldır?',
    options: [
      { id: 'A', text: 'Göndericide Fiziksel’den Uygulama’ya, alıcıda Uygulama’dan Fiziksel’e' },
      { id: 'B', text: 'Göndericide Uygulama’dan Fiziksel’e, alıcıda Fiziksel’den Uygulama’ya' },
      { id: 'C', text: 'Her iki tarafta da yalnızca Ağ katmanında' },
      { id: 'D', text: 'Katmanlar yalnızca hata oluştuğunda devreye girer' }
    ],
    correctOption: 'B',
    explanation: 'Göndericide yukarıdan aşağı başlıklar eklenir (kapsülleme), alıcıda aşağıdan yukarı başlıklar açılır.'
  },
  {
    id: 'ag-w3-8', weekOrder: 3,
    prompt: 'Ağ paketinin başlığında (Header) yönlendirme için aşağıdakilerden hangisi bulunur?',
    options: [
      { id: 'A', text: 'Kaynak ve Hedef adres bilgileri ile kontrol alanları' },
      { id: 'B', text: 'Kullanıcının işletim sistemi ürün anahtarı' },
      { id: 'C', text: 'Alıcı bilgisayarın RAM miktarı' },
      { id: 'D', text: 'Kablonun uzunluk bilgisi' }
    ],
    correctOption: 'A',
    explanation: 'Header alanı paketin nereden gelip nereye gideceğini ve nasıl işleneceğini belirtir.'
  },
  {
    id: 'ag-w3-9', weekOrder: 3,
    prompt: 'Aynı ağ hattını kullanan birden fazla bilgisayarın birbirini tamamen bloke etmeden eşzamanlı veri aktarabilmesi ne sayesindedir?',
    options: [
      { id: 'A', text: 'Paket anahtarlama ile hattın küçük dilimler halinde paylaşılması' },
      { id: 'B', text: 'Dosyaların sıkıştırılmadan tek blokta yollanması' },
      { id: 'C', text: 'Switch’in her paketten sonra yeniden başlatılması' },
      { id: 'D', text: 'Aynı anda tek cihazın kablosunun takılı bırakılması' }
    ],
    correctOption: 'A',
    explanation: 'Paket anahtarlama sayesinde farklı akışlara ait paketler aynı hattı sırayla ve adil paylaşır.'
  },
  {
    id: 'ag-w3-10', weekOrder: 3,
    prompt: 'UDP protokolünün çevrimiçi oyunlar ve DNS sorguları gibi alanlarda tercih edilmesinin temel nedeni nedir?',
    options: [
      { id: 'A', text: 'Üçlü el sıkışma ve onay bekleme yükü olmadığı için düşük gecikme sunması' },
      { id: 'B', text: 'Kayıp paketleri TCP’den daha fazla kez tekrar göndermesi' },
      { id: 'C', text: 'Veriyi otomatik olarak şifrelemesi' },
      { id: 'D', text: 'Yalnızca yerel ağda çalışması' }
    ],
    correctOption: 'A',
    explanation: 'UDP bağlantısızdır; başlık yükü az ve gecikmesi düşüktür.'
  },

  // ================= HAFTA 4 (10 Soru) =================
  {
    id: 'ag-w4-1', weekOrder: 4,
    prompt: 'Bir bilgisayar aynı yerel ağdaki 192.168.1.50 cihazına paket gönderecek ama hedef MAC adresini bilmiyor. İlk hangi protokol çalışır?',
    options: [
      { id: 'A', text: 'DNS' },
      { id: 'B', text: 'DHCP' },
      { id: 'C', text: 'ARP' },
      { id: 'D', text: 'ICMP' }
    ],
    correctOption: 'C',
    explanation: 'ARP (Address Resolution Protocol) bilinen IP adresine karşılık gelen MAC adresini bulur.'
  },
  {
    id: 'ag-w4-2', weekOrder: 4,
    prompt: 'Alt ağ maskesi 255.255.255.0 iken 192.168.10.15 IP adresine sahip cihaz hangi adresle doğrudan Switch üzerinden haberleşebilir?',
    options: [
      { id: 'A', text: '192.168.11.15' },
      { id: 'B', text: '192.168.10.200' },
      { id: 'C', text: '192.168.1.15' },
      { id: 'D', text: '10.168.10.15' }
    ],
    correctOption: 'B',
    explanation: '255.255.255.0 maskesinde ilk 3 oktet (192.168.10) ağ kimliğidir; sadece 192.168.10.200 aynı ağdadır.'
  },
  {
    id: 'ag-w4-3', weekOrder: 4,
    prompt: 'Ağ kartına (NIC) üretim aşamasında atanan ve 48 bit (ör. 00:1A:2B:3C:4D:5E) yapıda olan fiziksel adres hangisidir?',
    options: [
      { id: 'A', text: 'IPv4 Adresi' },
      { id: 'B', text: 'MAC Adresi' },
      { id: 'C', text: 'Loopback Adresi' },
      { id: 'D', text: 'Varsayılan Ağ Geçidi' }
    ],
    correctOption: 'B',
    explanation: 'MAC adresi Katman 2’de kullanılan 48 bitlik donanım adresidir.'
  },
  {
    id: 'ag-w4-4', weekOrder: 4,
    prompt: 'Aynı yerel ağdaki iki cihaza elle aynı statik IP adresi (ör. 192.168.1.20) tanımlanırsa ne meydana gelir?',
    options: [
      { id: 'A', text: 'Router otomatik olarak ikinci cihazın IP’sini değiştirir.' },
      { id: 'B', text: 'IP çakışması oluşur ve her iki cihazda da ağ iletişimi kararsızlaşır veya kesilir.' },
      { id: 'C', text: 'Cihazlar yük dengeleme (load balancing) moduna geçer.' },
      { id: 'D', text: 'Yalnızca kablosuz cihazlar etkilenir, kablolular etkilenmez.' }
    ],
    correctOption: 'B',
    explanation: 'Aynı alt ağda IP adresleri benzersiz olmalıdır; çakışma paketlerin yanlış veya kesintili ulaşmasına yol açar.'
  },
  {
    id: 'ag-w4-5', weekOrder: 4,
    prompt: 'Bilgisayar, yazıcının MAC adresini öğrendikten sonra her yeni paket için neden tekrar ARP yayını yapmaz?',
    options: [
      { id: 'A', text: 'IP–MAC eşleşmesini geçici olarak ARP önbelleğinde (ARP Cache) sakladığı için' },
      { id: 'B', text: 'Switch tüm IP adreslerini otomatik olarak sildiği için' },
      { id: 'C', text: 'DNS sunucusu MAC adreslerini kalıcı olarak kaydettiği için' },
      { id: 'D', text: 'ARP ömrü boyunca yalnızca bir kez çalışıp devre dışı kaldığı için' }
    ],
    correctOption: 'A',
    explanation: 'ARP tablosu belirli bir süre (TTL) boyunca IP–MAC eşleşmelerini önbellekte tutar.'
  },
  {
    id: 'ag-w4-6', weekOrder: 4,
    prompt: 'Yerel ağdaki bir cihaz, farklı bir ağdaki sunucuya (ör. 8.8.8.8) paket göndermek istediğinde çerçeveyi ilk olarak kimin MAC adresine yollar?',
    options: [
      { id: 'A', text: 'Uzak sunucunun (8.8.8.8) MAC adresine' },
      { id: 'B', text: 'Varsayılan Ağ Geçidi (Router) arayüzünün MAC adresine' },
      { id: 'C', text: 'Yerel DNS sunucusunun değil, kendi loopback (127.0.0.1) adresine' },
      { id: 'D', text: 'Ağdaki en düşük IP’li istemciye' }
    ],
    correctOption: 'B',
    explanation: 'Farklı ağa gidecek paketlerin Katman 2 hedefi Varsayılan Ağ Geçididir (Router).'
  },
  {
    id: 'ag-w4-7', weekOrder: 4,
    prompt: 'ARP İsteği (ARP Request) yerel ağa hangi iletim türüyle gönderilir?',
    options: [
      { id: 'A', text: 'Unicast (Yalnızca hedef cihaza)' },
      { id: 'B', text: 'Broadcast (Yerel ağdaki tüm cihazlara yayın)' },
      { id: 'C', text: 'Anycast (En yakın sunucuya)' },
      { id: 'D', text: 'Dış internet omurgasına yönlendirme' }
    ],
    correctOption: 'B',
    explanation: 'Hedef MAC adresi henüz bilinmediği için ARP isteği FF:FF:FF:FF:FF:FF adresine broadcast yapılır.'
  },
  {
    id: 'ag-w4-8', weekOrder: 4,
    prompt: 'IPv4 adresleri kaç bitten oluşur ve standart olarak nasıl gösterilir?',
    options: [
      { id: 'A', text: '48 bit — İki noktayla ayrılmış 6 onaltılık çift' },
      { id: 'B', text: '32 bit — Noktayla ayrılmış 4 ondalık oktet' },
      { id: 'C', text: '64 bit — Noktayla ayrılmış 8 grup' },
      { id: 'D', text: '128 bit — İki noktayla ayrılmış 8 onaltılık grup' }
    ],
    correctOption: 'B',
    explanation: 'IPv4 32 bit uzunluğundadır ve her biri 8 bit olan 4 oktet şeklinde yazılır.'
  },
  {
    id: 'ag-w4-9', weekOrder: 4,
    prompt: 'Ağa yeni bağlanan bir cihaza IP adresi, alt ağ maskesi, ağ geçidi ve DNS bilgisini otomatik atayan protokol hangisidir?',
    options: [
      { id: 'A', text: 'DNS' },
      { id: 'B', text: 'ARP' },
      { id: 'C', text: 'DHCP' },
      { id: 'D', text: 'SNMP' }
    ],
    correctOption: 'C',
    explanation: 'DHCP (Dynamic Host Configuration Protocol) istemcilere dinamik ağ yapılandırması dağıtır.'
  },
  {
    id: 'ag-w4-10', weekOrder: 4,
    prompt: 'Kullanıcıların hatırlayabildiği alan adlarını (ör. hitit.edu.tr) IP adreslerine çözümleyen sistem hangisidir?',
    options: [
      { id: 'A', text: 'DHCP' },
      { id: 'B', text: 'ARP' },
      { id: 'C', text: 'DNS' },
      { id: 'D', text: 'NAT' }
    ],
    correctOption: 'C',
    explanation: 'DNS (Domain Name System) alan adı–IP adresi çözümlemesi yapar.'
  },

  // ================= HAFTA 5 (10 Soru) =================
  {
    id: 'ag-w5-1', weekOrder: 5,
    prompt: 'Yerel ağdaki dosya sunucusu ve ağ yazıcısı sorunsuz çalışıyor ancak dış web sitelerine erişilemiyorsa sorun büyük olasılıkla nerededir?',
    options: [
      { id: 'A', text: 'İstemcinin ağ kablosu kopmuştur.' },
      { id: 'B', text: 'Switch cihazının tüm portları yanmıştır.' },
      { id: 'C', text: 'Router WAN/Modem bağlantısı, ağ geçidi veya DNS ayarlarında sorun vardır.' },
      { id: 'D', text: 'İstemcinin MAC adresi çakışmıştır.' }
    ],
    correctOption: 'C',
    explanation: 'Yerel kaynaklar çalışıyorsa LAN sağlamdır; sorun dış çıkış (WAN/Gateway) veya DNS katmanındadır.'
  },
  {
    id: 'ag-w5-2', weekOrder: 5,
    prompt: 'Ağ arıza tespitinde neden önce fiziksel katmandan (kablo, link ışığı) başlanması önerilir?',
    options: [
      { id: 'A', text: 'Gevşek kablo gibi basit donanım sorunlarını yazılım ayarlarına girmeden hızla elemek için' },
      { id: 'B', text: 'Fiziksel katman kontrol edilmeden ping komutu çalışmadığı için' },
      { id: 'C', text: 'IP adresleri yalnızca kablo sökülüp takılınca güncellendiği için' },
      { id: 'D', text: 'Switch cihazları yalnızca ilk porttan ayar alabildiği için' }
    ],
    correctOption: 'A',
    explanation: 'Basitten karmaşığa (katman bazlı) ilerlemek gereksiz zaman kaybını önler.'
  },
  {
    id: 'ag-w5-3', weekOrder: 5,
    prompt: 'Kurumsal bir LAN içindeki PC1’den internetteki bir sunucuya giden paketin izlediği doğru cihaz sırası hangisidir?',
    options: [
      { id: 'A', text: 'PC1 → Router → Switch → Uzak Sunucu' },
      { id: 'B', text: 'PC1 → Switch → Router → Uzak Sunucu' },
      { id: 'C', text: 'PC1 → DNS Sunucusu → Switch → Uzak Sunucu' },
      { id: 'D', text: 'PC1 → Access Point → Yazıcı → Uzak Sunucu' }
    ],
    correctOption: 'B',
    explanation: 'Paket yerel Switch üzerinden Varsayılan Ağ Geçidine (Router) ulaşır ve oradan dış ağa yönlendirilir.'
  },
  {
    id: 'ag-w5-4', weekOrder: 5,
    prompt: 'IPv4 adres alanının tükenmesi nedeniyle geliştirilen 128 bitlik adresleme protokolü hangisidir?',
    options: [
      { id: 'A', text: 'IPv5' },
      { id: 'B', text: 'IPv6' },
      { id: 'C', text: 'MAC-64' },
      { id: 'D', text: 'CIDR-32' }
    ],
    correctOption: 'B',
    explanation: 'IPv6 128 bitlik adres yapısıyla çok daha geniş adres uzayı sağlar.'
  },
  {
    id: 'ag-w5-5', weekOrder: 5,
    prompt: 'Hedef IP adresine ulaşılabilirliği ve gidiş-dönüş gecikme süresini (RTT) ICMP paketleriyle ölçen komut hangisidir?',
    options: [
      { id: 'A', text: 'ipconfig' },
      { id: 'B', text: 'arp -a' },
      { id: 'C', text: 'ping' },
      { id: 'D', text: 'nslookup' }
    ],
    correctOption: 'C',
    explanation: 'ping komutu ICMP Echo Request/Reply paketleriyle erişilebilirliği ve gecikmeyi test eder.'
  },
  {
    id: 'ag-w5-6', weekOrder: 5,
    prompt: 'Bir ofiste Router kapalıyken aynı Switch’e bağlı ve statik IP’li iki bilgisayar dosya paylaşımı yapabilir mi?',
    options: [
      { id: 'A', text: 'Hayır, tüm yerel paketler önce Router’dan geçmek zorundadır.' },
      { id: 'B', text: 'Evet, aynı alt ağdaki iletişim Switch üzerinden doğrudan gerçekleşir.' },
      { id: 'C', text: 'Yalnızca bilgisayarlar kablosuz bağlıysa mümkündür.' },
      { id: 'D', text: 'Hayır, Router kapalıyken Switch portları otomatik kapanır.' }
    ],
    correctOption: 'B',
    explanation: 'Aynı alt ağ içindeki cihazlar Katman 2 (Switch) üzerinden Router’a ihtiyaç duymadan haberleşir.'
  },
  {
    id: 'ag-w5-7', weekOrder: 5,
    prompt: 'Windows’ta bir bilgisayarın IP adresi 169.254.x.x (APIPA) olarak görünüyorsa bunun en olası sebebi nedir?',
    options: [
      { id: 'A', text: 'Cihaz DHCP sunucusundan yanıt alamadığı için kendine geçici yerel IP atamıştır.' },
      { id: 'B', text: 'Cihaz gigabit fiber bağlantıya geçmiştir.' },
      { id: 'C', text: 'DNS sunucusu adresleri iki kat hızlı çözümlemektedir.' },
      { id: 'D', text: 'Bilgisayar otomatik olarak statik genel (public) IP almıştır.' }
    ],
    correctOption: 'A',
    explanation: '169.254.0.0/16 bloğu DHCP sunucusuna ulaşılamadığında işletim sistemince otomatik atanır.'
  },
  {
    id: 'ag-w5-8', weekOrder: 5,
    prompt: 'ping 127.0.0.1 komutu başarılı yanıt veriyorsa aşağıdakilerden hangisi doğrulanmış olur?',
    options: [
      { id: 'A', text: 'Modem ile servis sağlayıcı arasındaki DSL hattı sağlamdır.' },
      { id: 'B', text: 'Bilgisayarın kendi TCP/IP protokol yığını düzgün çalışmaktadır.' },
      { id: 'C', text: 'Ethernet kablosu Switch’e doğru bağlanmıştır.' },
      { id: 'D', text: 'DNS sunucusu alan adlarını doğru çözmektedir.' }
    ],
    correctOption: 'B',
    explanation: '127.0.0.1 (loopback) yalnızca cihazın kendi TCP/IP yığınını test eder; dış bağlantıyı kanıtlamaz.'
  },
  {
    id: 'ag-w5-9', weekOrder: 5,
    prompt: 'ping 8.8.8.8 başarılı oluyor fakat tarayıcıda www.hitit.edu.tr açılmıyor ve ping www.hitit.edu.tr hata veriyorsa sorun nerededir?',
    options: [
      { id: 'A', text: 'Varsayılan Ağ Geçidi (Gateway) adresinde' },
      { id: 'B', text: 'DNS (Alan Adı Çözümleme) sunucusu ayarlarında' },
      { id: 'C', text: 'Ağ kartının MAC adresinde' },
      { id: 'D', text: 'Ethernet kablosunun RJ-45 ucunda' }
    ],
    correctOption: 'B',
    explanation: 'IP ile dışarıya çıkış varsa bağlantı ve ağ geçidi çalışıyordur; alan adı çözülememesi DNS kaynaklıdır.'
  },
  {
    id: 'ag-w5-10', weekOrder: 5,
    prompt: 'Ağdaki bir bilgisayarda "ipconfig /all" komutuyla aşağıdakilerden hangisi görüntülenemez?',
    options: [
      { id: 'A', text: 'IPv4 adresi ve Alt Ağ Maskesi' },
      { id: 'B', text: 'MAC (Fiziksel) adresi ve DHCP durumu' },
      { id: 'C', text: 'Varsayılan Ağ Geçidi ve DNS sunucuları' },
      { id: 'D', text: 'Uzak web sunucusunun veritabanı şifreleri' }
    ],
    correctOption: 'D',
    explanation: 'ipconfig /all yerel ağ bağdaştırıcılarının IP, maske, ağ geçidi, MAC ve DNS yapılandırmasını gösterir.'
  }
];
