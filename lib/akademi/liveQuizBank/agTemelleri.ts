import type { LiveQuizQuestion } from '../liveQuizBank';

export const AG_LIVE_QUESTIONS: LiveQuizQuestion[] = [
  // ================= HAFTA 1: AĞ NEDİR & TEMEL CİHAZLAR =================
  {
    id: 'ag-w1-1', weekOrder: 1,
    prompt: 'Aynı sınıftaki 15 bilgisayarı kabloyla bağlayıp gelen veriyi tüm bilgisayarlara değil, yalnızca hedef bilgisayara ileten cihaz hangisidir?',
    options: [
      { id: 'A', text: 'Hub (Çoklayıcı)' },
      { id: 'B', text: 'Switch (Anahtar)' },
      { id: 'C', text: 'Modem' },
      { id: 'D', text: 'Erişim Noktası (Access Point)' }
    ],
    correctOption: 'B',
    explanation: 'Switch hedef cihazı tanıyıp veriyi sadece ilgili porta gönderir; Hub ise tüm portlara yollar.'
  },
  {
    id: 'ag-w1-2', weekOrder: 1,
    prompt: 'Telefonunda "Wi-Fi Bağlı, İnternet Yok" yazıyorsa aşağıdaki mantıksal çıkarımlardan hangisi doğrudur?',
    options: [
      { id: 'A', text: 'Telefon yerel ağa bağlanmıştır, ancak yönlendiriciden dış internete çıkışta sorun vardır.' },
      { id: 'B', text: 'Telefonun Wi-Fi anteni bozulduğu için hiçbir ağa bağlanamamıştır.' },
      { id: 'C', text: 'Wi-Fi şifresi yanlış girildiği için modem telefonu engellemiştir.' },
      { id: 'D', text: 'Aynı ağdaki akıllı TV veya yazıcıya da kesinlikle ulaşılamaz.' }
    ],
    correctOption: 'A',
    explanation: 'Wi-Fi simgesi yerel ağ bağlantısının kurulduğunu gösterir; sorun internet çıkışındadır.'
  },
  {
    id: 'ag-w1-3', weekOrder: 1,
    prompt: 'Evdeki yerel ağ (LAN) ile dış internet dünyası arasında köprü kurup trafiği doğru yöne aktaran cihaz hangisidir?',
    options: [
      { id: 'A', text: 'Switch' },
      { id: 'B', text: 'Access Point' },
      { id: 'C', text: 'Router (Yönlendirici)' },
      { id: 'D', text: 'Ağ Kartı (NIC)' }
    ],
    correctOption: 'C',
    explanation: 'Router farklı ağlar (örneğin ev ağı ile internet) arasında yönlendirme yapar.'
  },
  {
    id: 'ag-w1-4', weekOrder: 1,
    prompt: 'Yalnızca kablolu portları olan bir Switch’e telefon ve tabletleri kablosuz bağlayabilmek için ağa hangi cihaz eklenmelidir?',
    options: [
      { id: 'A', text: 'İkinci bir Switch' },
      { id: 'B', text: 'DSL Modem' },
      { id: 'C', text: 'Ağ Yazıcısı' },
      { id: 'D', text: 'Erişim Noktası (Access Point)' }
    ],
    correctOption: 'D',
    explanation: 'Access Point kablosuz cihazların kablolu yerel ağa dahil olmasını sağlar.'
  },
  {
    id: 'ag-w1-5', weekOrder: 1,
    prompt: 'Dışarıdan gelen telefon/kablo hattı sinyalini bilgisayarların anlayacağı sayısal veriye çeviren cihaz hangisidir?',
    options: [
      { id: 'A', text: 'Switch' },
      { id: 'B', text: 'Modem' },
      { id: 'C', text: 'Access Point' },
      { id: 'D', text: 'Ağ Kablosu' }
    ],
    correctOption: 'B',
    explanation: 'Modem hat sinyalini sayısal veriye, sayısal veriyi de hat sinyaline dönüştürür.'
  },
  {
    id: 'ag-w1-6', weekOrder: 1,
    prompt: 'Mantık Sorusu: Evde internet faturası ödenmediği için internet kesildi. Aynı Wi-Fi’a bağlı bilgisayardan akıllı TV’ye film yansıtılabilir mi?',
    options: [
      { id: 'A', text: 'Hayır, her veri mutlaka internetten dolaşıp geri gelmelidir.' },
      { id: 'B', text: 'Evet, çünkü yerel ağ (LAN) iletişimi dış internet olmadan da çalışır.' },
      { id: 'C', text: 'Yalnızca televizyon kabloyla bağlıysa çalışır.' },
      { id: 'D', text: 'Hayır, internet kesilince evdeki Wi-Fi ağı da otomatik kapanır.' }
    ],
    correctOption: 'B',
    explanation: 'Aynı yerel ağdaki cihazlar internete ihtiyaç duymadan birbirleriyle haberleşebilir.'
  },
  {
    id: 'ag-w1-7', weekOrder: 1,
    prompt: 'Bir okul laboratuvarında bilgisayar ağı kurulmasının en temel amacı nedir?',
    options: [
      { id: 'A', text: 'Bilgisayarların işlemci hızını artırmak' },
      { id: 'B', text: 'Tüm bilgisayarlara aynı işletim sistemini kurmak' },
      { id: 'C', text: 'Dosya paylaşımı ve yazıcı/internet gibi ortak kaynakları birlikte kullanmak' },
      { id: 'D', text: 'Monitörlerin görüntü kalitesini yükseltmek' }
    ],
    correctOption: 'C',
    explanation: 'Ağlar veri alışverişi ve ortak kaynak paylaşımı için kurulur.'
  },
  {
    id: 'ag-w1-8', weekOrder: 1,
    prompt: 'Evlerde "modem" dediğimiz tek kutu cihazların içinde aslında hangi görevler bir arada bulunur?',
    options: [
      { id: 'A', text: 'Sadece Modem ve Güç Adaptörü' },
      { id: 'B', text: 'Modem + Router + Küçük Switch + Access Point' },
      { id: 'C', text: 'Sadece Switch ve Yazıcı Sunucusu' },
      { id: 'D', text: 'Modem + Sabit Disk + Ekran Kartı' }
    ],
    correctOption: 'B',
    explanation: 'Ev tipi cihazlar modem, yönlendirici, kablo portları (switch) ve Wi-Fi (AP) görevlerini tek kutuda toplar.'
  },
  {
    id: 'ag-w1-9', weekOrder: 1,
    prompt: 'Ofisteki tek yazıcıyı Ali’nin bilgisayarı kapalıyken bile herkesin kullanabilmesi için yazıcı nereye bağlanmalıdır?',
    options: [
      { id: 'A', text: 'Sadece Ali’nin bilgisayarına USB ile' },
      { id: 'B', text: 'Yerel ağdaki Switch veya Wi-Fi ağına' },
      { id: 'C', text: 'Komşu binadaki farklı bir modeme' },
      { id: 'D', text: 'Yalnızca bir monitörün arkasına' }
    ],
    correctOption: 'B',
    explanation: 'Doğrudan ağa bağlanan yazıcı, tek bir bilgisayara bağlı kalmadan tüm ağa hizmet verir.'
  },
  {
    id: 'ag-w1-10', weekOrder: 1,
    prompt: 'Aşağıdakilerden hangisi bir Yerel Alan Ağı (LAN) değil, Geniş Alan Ağı (WAN) örneğidir?',
    options: [
      { id: 'A', text: 'Okuldaki bilgisayar sınıfı ağı' },
      { id: 'B', text: 'Bir kafedeki müşteri Wi-Fi ağı' },
      { id: 'C', text: 'Farklı şehirlerdeki banka şubelerini birbirine bağlayan ağ' },
      { id: 'D', text: 'Evdeki bilgisayar ve telefonların bağlı olduğu ağ' }
    ],
    correctOption: 'C',
    explanation: 'Şehirleri veya ülkeleri birbirine bağlayan geniş kapsamlı ağlar WAN örneğidir.'
  },

  // ================= HAFTA 2: CİHAZLAR NASIL BAĞLANIR? =================
  {
    id: 'ag-w2-1', weekOrder: 2,
    prompt: 'Kampüsteki iki farklı bina arasında uzun mesafede, parazitten etkilenmeden hızlı veri iletmek için hangi kablo seçilmelidir?',
    options: [
      { id: 'A', text: 'Bakır Ethernet kablosu (Cat6)' },
      { id: 'B', text: 'Telefon kablosu (RJ-11)' },
      { id: 'C', text: 'Fiber optik kablo' },
      { id: 'D', text: 'Kısa USB uzatma kablosu' }
    ],
    correctOption: 'C',
    explanation: 'Fiber optik ışıkla iletim yaptığı için binalar arası uzun mesafede kayıpsız ve parazitsiz çalışır.'
  },
  {
    id: 'ag-w2-2', weekOrder: 2,
    prompt: 'Tüm bilgisayarların ve yazıcının merkezdeki bir Switch cihazına ayrı kablolarla bağlandığı ağ düzenine ne ad verilir?',
    options: [
      { id: 'A', text: 'Halka (Ring) Topolojisi' },
      { id: 'B', text: 'Yıldız (Star) Topolojisi' },
      { id: 'C', text: 'Ortak Yol (Bus) Topolojisi' },
      { id: 'D', text: 'Zincir Topolojisi' }
    ],
    correctOption: 'B',
    explanation: 'Merkezdeki Switch etrafında toplanan yapı Yıldız Topolojisidir.'
  },
  {
    id: 'ag-w2-3', weekOrder: 2,
    prompt: 'Mantık Sorusu: Yıldız topolojisiyle kurulu ofiste PC1’in kablosu koparsa PC2 ve PC3 yazıcıdan çıktı almaya devam edebilir mi?',
    options: [
      { id: 'A', text: 'Hayır, bir kablo kopunca tüm ağ çöker.' },
      { id: 'B', text: 'Evet, yalnızca PC1 ağdan kopar; diğer cihazlar çalışmaya devam eder.' },
      { id: 'C', text: 'Sadece PC2 çıktı alabilir, PC3 alamaz.' },
      { id: 'D', text: 'Switch kapanıp yeniden açılana kadar kimse çıktı alamaz.' }
    ],
    correctOption: 'B',
    explanation: 'Yıldız topolojisinde her cihaz kendi kablosuna sahiptir; bir kablonun kopması sadece o cihazı etkiler.'
  },
  {
    id: 'ag-w2-4', weekOrder: 2,
    prompt: 'Fiber optik kabloların içinden veri ne şekilde gönderilir?',
    options: [
      { id: 'A', text: 'Bakır tel içinden geçen elektrik akımıyla' },
      { id: 'B', text: 'Cam veya plastik lifler içinden gönderilen ışık sinyalleriyle' },
      { id: 'C', text: 'Kablo dışından yayılan radyo dalgalarıyla' },
      { id: 'D', text: 'Ses titreşimleriyle' }
    ],
    correctOption: 'B',
    explanation: 'Fiber optik kablolar veriyi ışık sinyalleri olarak taşır.'
  },
  {
    id: 'ag-w2-5', weekOrder: 2,
    prompt: 'Bilgisayar kasasının arkasındaki kablolu ağ girişine (Ethernet) takılan standart 8 pinli uç hangisidir?',
    options: [
      { id: 'A', text: 'RJ-11 (Telefon ucu)' },
      { id: 'B', text: 'HDMI' },
      { id: 'C', text: 'RJ-45' },
      { id: 'D', text: 'VGA' }
    ],
    correctOption: 'C',
    explanation: 'Kablolu Ethernet bağlantılarında RJ-45 konnektör kullanılır.'
  },
  {
    id: 'ag-w2-6', weekOrder: 2,
    prompt: '5 GHz Wi-Fi ağı modemin yanında çok hızlıyken kalın beton duvarlı arka odada neden 2.4 GHz’e göre daha çabuk zayıflar?',
    options: [
      { id: 'A', text: 'Yüksek frekanslı 5 GHz sinyali duvar ve metal engellerden daha zor geçer, menzili daha kısadır.' },
      { id: 'B', text: '5 GHz yalnızca kablolu bilgisayarlara özeldir.' },
      { id: 'C', text: '2.4 GHz sinyali kablodan, 5 GHz havadan gider.' },
      { id: 'D', text: '5 GHz ağı aynı anda sadece 1 cihaza izin verir.' }
    ],
    correctOption: 'A',
    explanation: '5 GHz daha hızlıdır ama menzili kısadır; 2.4 GHz engellerden daha kolay geçer.'
  },
  {
    id: 'ag-w2-7', weekOrder: 2,
    prompt: 'Bakır Ethernet kablosu (Cat6) ile tek parça halinde güvenilir bağlantı kurulabilecek maksimum mesafe yaklaşık kaç metredir?',
    options: [
      { id: 'A', text: '10 metre' },
      { id: 'B', text: '100 metre' },
      { id: 'C', text: '500 metre' },
      { id: 'D', text: '2000 metre' }
    ],
    correctOption: 'B',
    explanation: 'Bakır Ethernet kabloları yaklaşık 100 metreye kadar verimli çalışır; daha uzun mesafede fiber kullanılır.'
  },
  {
    id: 'ag-w2-8', weekOrder: 2,
    prompt: 'Mantık Sorusu: Yıldız topolojisinde tek bir kablo koparsa sorun küçük olur; peki hangi parça arızalanırsa tüm ağ tamamen durur?',
    options: [
      { id: 'A', text: 'PC1’in ağ kablosu' },
      { id: 'B', text: 'Merkezdeki Switch cihazı' },
      { id: 'C', text: 'Ağdaki yazıcı' },
      { id: 'D', text: 'Telefonlardan biri' }
    ],
    correctOption: 'B',
    explanation: 'Tüm cihazlar merkezdeki Switch üzerinden haberleştiği için Switch arızalanırsa ağın tamamı durur.'
  },
  {
    id: 'ag-w2-9', weekOrder: 2,
    prompt: 'Bir kafede kasa bilgisayarı ve müşteri telefonları ağa bağlanacaktır. En mantıklı kurgu hangisidir?',
    options: [
      { id: 'A', text: 'Kasa bilgisayarı ve Erişim Noktası (AP) Switch’e kabloyla; telefonlar AP’ye kablosuz bağlanır.' },
      { id: 'B', text: 'Telefonlar doğrudan Switch’e kabloyla, kasa bilgisayarı Bluetooth ile bağlanır.' },
      { id: 'C', text: 'Erişim Noktası Switch’e bağlanmadan tek başına kasa ile haberleşir.' },
      { id: 'D', text: 'Kasa bilgisayarı ve telefonların hepsi birbirine doğrudan bağlanır.' }
    ],
    correctOption: 'A',
    explanation: 'Sabit kasa ve AP Switch’e kablolu bağlanır; kablosuz telefonlar AP üzerinden ağa katılır.'
  },
  {
    id: 'ag-w2-10', weekOrder: 2,
    prompt: 'Bakır ağ kablolarının içindeki tellerin ikişerli şekilde birbirine sarılı (bükümlü) olmasının sebebi nedir?',
    options: [
      { id: 'A', text: 'Kablonun kopmasını önleyip daha sert olmasını sağlamak' },
      { id: 'B', text: 'Dışarıdan ve yan tellerden gelen elektriksel paraziti azaltmak' },
      { id: 'C', text: 'Kablodan ışık sinyali geçirebilmek' },
      { id: 'D', text: 'Kablo uzunluğunu iki katına çıkarmak' }
    ],
    correctOption: 'B',
    explanation: 'Bükümlü çiftler elektromanyetik paraziti (girişimi) azaltarak sinyali temiz tutar.'
  },

  // ================= HAFTA 3: FOTOĞRAFIN AĞDAKİ YOLCULUĞU =================
  {
    id: 'ag-w3-1', weekOrder: 3,
    prompt: 'Mantık Sorusu: Canlı telefon veya görüntülü görüşmede bir ses paketi yolda kaybolursa neden geri dönüp o eski paketi beklemeyiz?',
    options: [
      { id: 'A', text: 'Ses paketlerinin adresi olmadığı için' },
      { id: 'B', text: 'Eski paketi beklemek gecikmeye yol açıp canlı konuşmayı takılmalı hale getireceği için' },
      { id: 'C', text: 'Modemler ses paketlerini hiçbir zaman iletmediği için' },
      { id: 'D', text: 'Canlı görüşmede yalnızca tek paket gönderildiği için' }
    ],
    correctOption: 'B',
    explanation: 'Canlı iletişimde hız ve akıcılık önceliklidir; geçmiş saniyedeki bir ses parçasını beklemek konuşmayı bozar.'
  },
  {
    id: 'ag-w3-2', weekOrder: 3,
    prompt: 'Bir fotoğraf 4 parçaya (pakete) bölünüp gönderildiğinde, alıcı farklı yollardan karışık gelen parçaları doğru sırayla nasıl birleştirir?',
    options: [
      { id: 'A', text: 'Her paketin üzerindeki sıra numarasına (1/4, 2/4...) bakarak' },
      { id: 'B', text: 'Paketlerin boyutunu ölçerek' },
      { id: 'C', text: 'Rastgele birleştirip tahmin ederek' },
      { id: 'D', text: 'Modemi kapatıp açarak' }
    ],
    correctOption: 'A',
    explanation: 'Paketlerin üzerine eklenen sıra numarası sayesinde alıcı veriyi eksiksiz ve doğru sırayla birleştirir.'
  },
  {
    id: 'ag-w3-3', weekOrder: 3,
    prompt: 'Büyük bir dosyanın tek parça yerine küçük paketlere bölünerek gönderilmesinin en önemli faydası nedir?',
    options: [
      { id: 'A', text: 'Yolda bir hata olursa tüm dosyayı değil, sadece bozulan küçük paketi tekrar göndermek' },
      { id: 'B', text: 'Kabloya hiç ihtiyaç duymamak' },
      { id: 'C', text: 'Alıcı adresine gerek kalmamak' },
      { id: 'D', text: 'Dosyanın boyutunu sıfıra indirmek' }
    ],
    correctOption: 'A',
    explanation: 'Paketleme sayesinde kayıp veya bozulan küçük parça kolayca yeniden istenir.'
  },
  {
    id: 'ag-w3-4', weekOrder: 3,
    prompt: 'Farklı marka telefon ve bilgisayarların aynı ağda birbirini anlayabilmesini sağlayan ortak iletişim kurallarına ne denir?',
    options: [
      { id: 'A', text: 'Ağ Topolojisi' },
      { id: 'B', text: 'Ağ Protokolleri' },
      { id: 'C', text: 'Donanım Sürücüleri' },
      { id: 'D', text: 'Kablo Renkleri' }
    ],
    correctOption: 'B',
    explanation: 'Protokoller farklı cihazların aynı kurallar çerçevesinde haberleşmesini sağlar.'
  },
  {
    id: 'ag-w3-5', weekOrder: 3,
    prompt: 'Bir ödev dosyası veya fotoğraf indirirken hiçbir parçanın kaybolmamasını garanti eden protokol hangisidir?',
    options: [
      { id: 'A', text: 'UDP' },
      { id: 'B', text: 'ARP' },
      { id: 'C', text: 'TCP' },
      { id: 'D', text: 'Wi-Fi' }
    ],
    correctOption: 'C',
    explanation: 'TCP her paketin ulaştığını doğrular, eksik kalan paketleri tekrar ister.'
  },
  {
    id: 'ag-w3-6', weekOrder: 3,
    prompt: 'Ağ iletişiminin katmanlara ayrılmasının (Uygulama, Taşıma, Ağ, Fiziksel) günlük hayattaki en pratik yararı nedir?',
    options: [
      { id: 'A', text: 'Kablodan Wi-Fi’a geçtiğimizde web tarayıcımızı değiştirmemize gerek kalmaması' },
      { id: 'B', text: 'İnternetin kablosuz olarak 100 kat hızlanması' },
      { id: 'C', text: 'IP adreslerine olan ihtiyacın bitmesi' },
      { id: 'D', text: 'Tüm dosyaların şifresiz gönderilmesi' }
    ],
    correctOption: 'A',
    explanation: 'Katmanlar birbirinden bağımsızdır; alttaki bağlantı türü değişse bile üstteki uygulamalar çalışmaya devam eder.'
  },
  {
    id: 'ag-w3-7', weekOrder: 3,
    prompt: 'Ali, Ayşe’ye fotoğraf gönderirken fotoğrafın üzerine hedef/kaynak ve sıra bilgilerinin eklenip yola çıkması hangi sırayla olur?',
    options: [
      { id: 'A', text: 'Önce dosya seçilir → parçalara ayrılır → adres/sıra bilgisi eklenir → ağda taşınır → alıcıda birleştirilir.' },
      { id: 'B', text: 'Önce ağda taşınır → sonra alıcıda parçalara ayrılır → sonra göndericide seçilir.' },
      { id: 'C', text: 'Önce birleştirilir → sonra adresi silinir → sonra gönderilir.' },
      { id: 'D', text: 'Sıralama önemli değildir, her aşama aynı anda olur.' }
    ],
    correctOption: 'A',
    explanation: 'Veri göndericide hazırlanıp paketlenir, taşınır ve alıcıda yeniden birleştirilir.'
  },
  {
    id: 'ag-w3-8', weekOrder: 3,
    prompt: 'Bir mektubun zarfı gibi, ağ paketinin başlık (Header) kısmında mutlaka hangi bilgi yer almalıdır?',
    options: [
      { id: 'A', text: 'Gönderen (Kaynak) ve Alıcı (Hedef) adresleri' },
      { id: 'B', text: 'Bilgisayarın ekran boyutu' },
      { id: 'C', text: 'Kullanıcının klavye markası' },
      { id: 'D', text: 'Kablonun fiyatı' }
    ],
    correctOption: 'A',
    explanation: 'Paketin doğru yere ulaşması ve yanıt dönebilmesi için kaynak ve hedef adresi şarttır.'
  },
  {
    id: 'ag-w3-9', weekOrder: 3,
    prompt: 'Mantık Sorusu: Aynı internet hattından bir kişi büyük bir film indirirken diğeri aynı anda mesaj gönderebiliyor. Bunu ne sağlar?',
    options: [
      { id: 'A', text: 'Filmin küçük paketlere bölünüp mesaj paketleriyle sırayla hattı paylaşması' },
      { id: 'B', text: 'Mesajın film bitene kadar 2 saat beklemesi' },
      { id: 'C', text: 'İki kişinin aynı bilgisayarı kullanması' },
      { id: 'D', text: 'Modemin filmi otomatik silmesi' }
    ],
    correctOption: 'A',
    explanation: 'Paketleme sayesinde büyük bir dosya hattı tek başına kilitlemez; küçük paketler sırayla taşınır.'
  },
  {
    id: 'ag-w3-10', weekOrder: 3,
    prompt: 'Çevrimiçi oyunlarda ve canlı yayınlarda "onay beklemeden hızlı iletim" gerektiği için hangi protokol öne çıkar?',
    options: [
      { id: 'A', text: 'UDP' },
      { id: 'B', text: 'TCP' },
      { id: 'C', text: 'ARP' },
      { id: 'D', text: 'DHCP' }
    ],
    correctOption: 'A',
    explanation: 'UDP onay ve tekrar bekleme adımlarını atladığı için çok hızlı ve düşük gecikmelidir.'
  },

  // ================= HAFTA 4: IP, MAC, ARP, DHCP, DNS =================
  {
    id: 'ag-w4-1', weekOrder: 4,
    prompt: 'Bilgisayar hedef cihazın IP adresini biliyor fakat aynı yerel ağdaki fiziksel (MAC) adresini bilmiyorsa kiminle olduğunu öğrenmek için ne kullanır?',
    options: [
      { id: 'A', text: 'DNS' },
      { id: 'B', text: 'DHCP' },
      { id: 'C', text: 'ARP' },
      { id: 'D', text: 'HTTP' }
    ],
    correctOption: 'C',
    explanation: 'ARP, IP adresini yerel ağdaki MAC (donanım) adresine eşleştirir.'
  },
  {
    id: 'ag-w4-2', weekOrder: 4,
    prompt: 'Mantık Sorusu: Alt ağ maskesi 255.255.255.0 iken 192.168.1.15 bilgisayarı aşağıdakilerden hangisiyle aynı yerel ağdadır?',
    options: [
      { id: 'A', text: '192.168.2.15' },
      { id: 'B', text: '192.168.1.40' },
      { id: 'C', text: '10.0.0.15' },
      { id: 'D', text: '192.168.10.15' }
    ],
    correctOption: 'B',
    explanation: '255.255.255.0 maskesinde ilk 3 sayı (192.168.1) aynıysa cihazlar aynı yerel ağdadır.'
  },
  {
    id: 'ag-w4-3', weekOrder: 4,
    prompt: 'Ağ kartının üzerinde fabrikada tanımlanmış, değişmeyen kimlik numarası hangisidir?',
    options: [
      { id: 'A', text: 'IPv4 Adresi' },
      { id: 'B', text: 'MAC Adresi' },
      { id: 'C', text: 'Varsayılan Ağ Geçidi' },
      { id: 'D', text: 'DNS Adresi' }
    ],
    correctOption: 'B',
    explanation: 'MAC adresi cihazın ağ kartına ait fiziksel donanım adresidir.'
  },
  {
    id: 'ag-w4-4', weekOrder: 4,
    prompt: 'Aynı sınıftaki iki bilgisayara yanlışlıkla aynı IP adresi (ör. 192.168.1.25) verilirse ne olur?',
    options: [
      { id: 'A', text: 'İkisi de daha hızlı internete girer.' },
      { id: 'B', text: 'IP çakışması yaşanır ve cihazların ağ bağlantısı bozulur/kesilir.' },
      { id: 'C', text: 'Switch iki bilgisayarın MAC adresini birleştirir.' },
      { id: 'D', text: 'Hiçbir sorun olmaz, normal çalışırlar.' }
    ],
    correctOption: 'B',
    explanation: 'Aynı ağda her cihazın kendine özgü (benzersiz) bir IP adresi olmalıdır.'
  },
  {
    id: 'ag-w4-5', weekOrder: 4,
    prompt: 'Bilgisayar A, yazıcının MAC adresini bir kez ARP ile öğrendikten sonra neden her saniye tekrar "Bu IP kimin?" diye sormaz?',
    options: [
      { id: 'A', text: 'Öğrendiği IP–MAC eşleşmesini geçici olarak kendi ARP tablosunda (önbelleğinde) sakladığı için' },
      { id: 'B', text: 'Yazıcı ilk sorudan sonra kapandığı için' },
      { id: 'C', text: 'ARP sadece yılda bir kez çalışabildiği için' },
      { id: 'D', text: 'İnternet kesildiğinde MAC adresleri silindiği için' }
    ],
    correctOption: 'A',
    explanation: 'ARP tablosu öğrenilen adresleri geçici olarak hafızada tutarak gereksiz ağ trafiğini önler.'
  },
  {
    id: 'ag-w4-6', weekOrder: 4,
    prompt: 'Cihazımız kendi yerel ağı dışındaki bir web sitesine gitmek istediğinde paketi ilk olarak hangi kapıya yönlendirir?',
    options: [
      { id: 'A', text: 'Ağdaki yazıcıya' },
      { id: 'B', text: 'Varsayılan Ağ Geçidine (Router / Modem)' },
      { id: 'C', text: 'Kendi 127.0.0.1 adresine' },
      { id: 'D', text: 'Sınıftaki başka bir öğrenci bilgisayarına' }
    ],
    correctOption: 'B',
    explanation: 'Yerel ağ dışına çıkan tüm trafik Varsayılan Ağ Geçidi (Router) üzerinden geçer.'
  },
  {
    id: 'ag-w4-7', weekOrder: 4,
    prompt: 'Bir bilgisayar ağda "192.168.1.50 IP’li cihazın MAC adresi nedir?" sorusunu (ARP isteğini) kime sorar?',
    options: [
      { id: 'A', text: 'Yalnızca internetteki Google sunucusuna' },
      { id: 'B', text: 'Yerel ağdaki tüm cihazlara yayın (Broadcast) yaparak' },
      { id: 'C', text: 'Sadece yazıcıya' },
      { id: 'D', text: 'Bluetooth üzerinden yakındaki telefona' }
    ],
    correctOption: 'B',
    explanation: 'Hedef bilinmediği için ARP isteği yerel ağdaki tüm cihazlara sorulur, sadece sahibi yanıt verir.'
  },
  {
    id: 'ag-w4-8', weekOrder: 4,
    prompt: 'IPv4 adresleri (ör. 192.168.1.1) toplam kaç bitten oluşur?',
    options: [
      { id: 'A', text: '16 bit' },
      { id: 'B', text: '32 bit' },
      { id: 'C', text: '48 bit' },
      { id: 'D', text: '128 bit' }
    ],
    correctOption: 'B',
    explanation: 'IPv4 32 bittir (4 adet 8 bitlik oktet). MAC 48 bit, IPv6 ise 128 bittir.'
  },
  {
    id: 'ag-w4-9', weekOrder: 4,
    prompt: 'Bir kafede Wi-Fi’a bağlandığımızda telefonumuza IP adresini elle girmemize gerek kalmadan otomatik veren servis hangisidir?',
    options: [
      { id: 'A', text: 'DNS' },
      { id: 'B', text: 'ARP' },
      { id: 'C', text: 'DHCP' },
      { id: 'D', text: 'TCP' }
    ],
    correctOption: 'C',
    explanation: 'DHCP ağa katılan cihazlara otomatik olarak IP adresi ve ağ ayarlarını dağıtır.'
  },
  {
    id: 'ag-w4-10', weekOrder: 4,
    prompt: 'Tarayıcıya "www.hitit.edu.tr" yazdığımızda bu alan adını bilgisayarın anlayacağı IP adresine çeviren sistem hangisidir?',
    options: [
      { id: 'A', text: 'DHCP' },
      { id: 'B', text: 'ARP' },
      { id: 'C', text: 'DNS' },
      { id: 'D', text: 'MAC' }
    ],
    correctOption: 'C',
    explanation: 'DNS (Alan Adı Sistemi) internetteki telefon rehberi gibi alan adlarını IP adreslerine çevirir.'
  },

  // ================= HAFTA 5: SORUN GİDERME & GENEL MANTIK =================
  {
    id: 'ag-w5-1', weekOrder: 5,
    prompt: 'Ofiste ağ yazıcısı sorunsuz çıktı veriyor ama hiçbir bilgisayarda web siteleri açılmıyorsa sorun büyük ihtimalle nerededir?',
    options: [
      { id: 'A', text: 'Bilgisayarların Ethernet kablolarında' },
      { id: 'B', text: 'Switch cihazının güç kablosunda' },
      { id: 'C', text: 'Modem/Router’ın dış internet hattında veya DNS ayarlarında' },
      { id: 'D', text: 'Yazıcının tonerinde' }
    ],
    correctOption: 'C',
    explanation: 'Yerel yazıcı çalışıyorsa iç ağ (LAN) sağlamdır; sorun dış bağlantıda veya DNS’dedir.'
  },
  {
    id: 'ag-w5-2', weekOrder: 5,
    prompt: 'Bir bilgisayarda internet yokken sorun gidermeye neden önce kablo ve ışık kontrolüyle (fiziksel katman) başlanır?',
    options: [
      { id: 'A', text: 'Çıkmış bir kablo gibi basit bir sorunu karmaşık ayarlara girmeden hemen fark etmek için' },
      { id: 'B', text: 'Kabloya bakmadan bilgisayar açılmadığı için' },
      { id: 'C', text: 'IP adresleri sadece kabloyu çıkarınca yenilendiği için' },
      { id: 'D', text: 'Switch ışıkları yanmadan klavye çalışmadığı için' }
    ],
    correctOption: 'A',
    explanation: 'Sorun gidermede daima en basit ve fiziksel kontrollerden başlanır.'
  },
  {
    id: 'ag-w5-3', weekOrder: 5,
    prompt: 'Okuldaki PC1’den dış internetteki bir sunucuya giden veri paketi sırasıyla hangi cihazlardan geçer?',
    options: [
      { id: 'A', text: 'PC1 → Router → Switch → Uzak Sunucu' },
      { id: 'B', text: 'PC1 → Switch → Router → Uzak Sunucu' },
      { id: 'C', text: 'PC1 → Yazıcı → Switch → Uzak Sunucu' },
      { id: 'D', text: 'PC1 → Uzak Sunucu → Switch → Router' }
    ],
    correctOption: 'B',
    explanation: 'Paket yerel Switch’ten geçip dış ağa çıkış kapısı olan Router’a, oradan da uzak sunucuya gider.'
  },
  {
    id: 'ag-w5-4', weekOrder: 5,
    prompt: 'Dünya genelinde cihaz sayısı arttığı ve 32 bitlik IPv4 adresleri yetersiz kalmaya başladığı için geliştirilen 128 bitlik adresleme hangisidir?',
    options: [
      { id: 'A', text: 'IPv5' },
      { id: 'B', text: 'IPv6' },
      { id: 'C', text: 'MACv2' },
      { id: 'D', text: 'HTTPv2' }
    ],
    correctOption: 'B',
    explanation: 'IPv6 128 bitlik yapısıyla neredeyse sınırsız sayıda cihaz adresleyebilir.'
  },
  {
    id: 'ag-w5-5', weekOrder: 5,
    prompt: 'Karşıdaki bir cihazın ağda ulaşılabilir olup olmadığını ve yanıt süresini ölçmek için komut satırında hangi komut kullanılır?',
    options: [
      { id: 'A', text: 'ipconfig' },
      { id: 'B', text: 'arp' },
      { id: 'C', text: 'ping' },
      { id: 'D', text: 'dir' }
    ],
    correctOption: 'C',
    explanation: 'ping komutu hedefe test paketleri göndererek erişim ve gecikme süresini gösterir.'
  },
  {
    id: 'ag-w5-6', weekOrder: 5,
    prompt: 'Mantık Sorusu: Router kapatıldığında aynı Switch’e bağlı iki bilgisayar birbirine dosya gönderebilir mi?',
    options: [
      { id: 'A', text: 'Hayır, Router olmadan Switch hiç çalışmaz.' },
      { id: 'B', text: 'Evet, aynı yerel ağdaki (Switch üzerindeki) iletişim Router gerektirmez.' },
      { id: 'C', text: 'Yalnızca internet kablosu takılıysa gönderir.' },
      { id: 'D', text: 'Hayır, dosyalar önce internete çıkıp geri döner.' }
    ],
    correctOption: 'B',
    explanation: 'Aynı yerel ağdaki cihazlar Switch üzerinden doğrudan haberleşir.'
  },
  {
    id: 'ag-w5-7', weekOrder: 5,
    prompt: 'Bir bilgisayar otomatik IP alamadığında Windows üzerinde geçici olarak 169.254.x.x şeklinde bir adres alır. Bunun anlamı nedir?',
    options: [
      { id: 'A', text: 'DHCP sunucusuna ulaşılamadığı için otomatik IP alınamamıştır.' },
      { id: 'B', text: 'Bilgisayar çok hızlı fiber bağlantıya geçmiştir.' },
      { id: 'C', text: 'DNS ayarları başarıyla güncellenmiştir.' },
      { id: 'D', text: 'Bilgisayar IPv6 kullanmaya başlamıştır.' }
    ],
    correctOption: 'A',
    explanation: '169.254.x.x adresi DHCP sunucusu yanıt vermediğinde işletim sisteminin atadığı geçici adrestir.'
  },
  {
    id: 'ag-w5-8', weekOrder: 5,
    prompt: 'Kendi bilgisayarımıza "ping 127.0.0.1" attığımızda yanıt alıyorsak neyi doğrulamış oluruz?',
    options: [
      { id: 'A', text: 'Modem şifresinin doğru olduğunu' },
      { id: 'B', text: 'Bilgisayarın kendi ağ yazılımının (TCP/IP) düzgün çalıştığını' },
      { id: 'C', text: 'Ethernet kablosunun Switch’e takılı olduğunu' },
      { id: 'D', text: 'İnternetin kesinlikle açık olduğunu' }
    ],
    correctOption: 'B',
    explanation: '127.0.0.1 kendi kendini test (loopback) adresidir; ağ kablosu takılı olmasa bile yanıt verir.'
  },
  {
    id: 'ag-w5-9', weekOrder: 5,
    prompt: 'Mantık Sorusu: IP adresi yazarak (ör. 8.8.8.8) ping atabiliyoruz ama "google.com" yazınca site açılmıyor. Sorun nerededir?',
    options: [
      { id: 'A', text: 'Ağ kablosu kopmuştur.' },
      { id: 'B', text: 'DNS (Alan Adı Çözümleme) ayarlarında sorun vardır.' },
      { id: 'C', text: 'Switch bozulmuştur.' },
      { id: 'D', text: 'Bilgisayarın MAC adresi silinmiştir.' }
    ],
    correctOption: 'B',
    explanation: 'IP ile erişim varsa bağlantı sağlamdır; alan adının IP’ye çevrilememesi DNS sorunudur.'
  },
  {
    id: 'ag-w5-10', weekOrder: 5,
    prompt: 'Bilgisayarımızın IP adresini, alt ağ maskesini ve varsayılan ağ geçidini görmek için Windows’ta hangi komutu yazarız?',
    options: [
      { id: 'A', text: 'ping' },
      { id: 'B', text: 'ipconfig' },
      { id: 'C', text: 'cls' },
      { id: 'D', text: 'mkdir' }
    ],
    correctOption: 'B',
    explanation: 'ipconfig komutu bilgisayarın güncel IP, alt ağ maskesi ve ağ geçidi bilgilerini gösterir.'
  }
];
