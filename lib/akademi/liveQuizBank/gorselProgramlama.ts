import type { LiveQuizQuestion } from '../liveQuizBank';

export const GP_LIVE_QUESTIONS: LiveQuizQuestion[] = [
  // ================= HAFTA 1 (10 Soru) =================
  {
    id: 'gp-w1-1', weekOrder: 1,
    prompt: 'Çalışma zamanında (runtime) bir CommandButton’ın ekranda görünen yazısını değiştirmek için hangi özellik güncellenir?',
    options: [
      { id: 'A', text: 'Name' },
      { id: 'B', text: 'Caption' },
      { id: 'C', text: 'Value' },
      { id: 'D', text: 'Tag' }
    ],
    correctOption: 'B',
    explanation: 'Name tasarım/kod kimliğidir (çalışma zamanında değiştirilmez); görünen metin Caption özelliğidir.'
  },
  {
    id: 'gp-w1-2', weekOrder: 1,
    prompt: 'Kullanıcıdan klavye ile veri girişi almak istediğimizde Label yerine neden TextBox tercih ederiz?',
    options: [
      { id: 'A', text: 'Label yalnızca metin/sonuç gösterir, kullanıcı doğrudan üzerine yazamaz.' },
      { id: 'B', text: 'Label yalnızca sayısal değerleri gösterebilir.' },
      { id: 'C', text: 'TextBox’ın arka plan rengi değiştirilemez.' },
      { id: 'D', text: 'Label olay yordamı içinde güncellenemez.' }
    ],
    correctOption: 'A',
    explanation: 'TextBox etkileşimli girdi kutusudur; Label ise kullanıcıya bilgi/etiket göstermek içindir.'
  },
  {
    id: 'gp-w1-3', weekOrder: 1,
    prompt: 'txtAd.Value = "Ece" iken lblSonuc.Caption = "Hoş geldin " & Trim(txtAd.Value) & "!" kodunun çıktısı nedir?',
    options: [
      { id: 'A', text: 'Hoş geldinEce!' },
      { id: 'B', text: 'Hoş geldin Ece!' },
      { id: 'C', text: 'Hoş geldin txtAd!' },
      { id: 'D', text: 'Hoş geldin "Ece"!' }
    ],
    correctOption: 'B',
    explanation: '"Hoş geldin " sonundaki boşluk korunur, Trim("Ece") ile birleşir ve sonuna "!" eklenir.'
  },
  {
    id: 'gp-w1-4', weekOrder: 1,
    prompt: 'Properties penceresinde bir bileşenin "(Name)" ve "Caption" özellikleri arasındaki temel fark nedir?',
    options: [
      { id: 'A', text: 'Name kodda referans verilen kimliktir; Caption kullanıcının formda gördüğü metindir.' },
      { id: 'B', text: 'Name çalışma zamanında değiştirilebilir, Caption sadece tasarım anında değişir.' },
      { id: 'C', text: 'Name Türkçe karakter ve boşluk alabilir, Caption alamaz.' },
      { id: 'D', text: 'İkisi de aynı işlevi görür, sadece biri büyük harfle yazılır.' }
    ],
    correctOption: 'A',
    explanation: 'Kodda btnKaydet.Caption = "Kaydet" yazarken btnKaydet Name, "Kaydet" ise Caption’dır.'
  },
  {
    id: 'gp-w1-5', weekOrder: 1,
    prompt: 'Aşağıdaki VBA kontrol adlarından hangisi sözdizimi kurallarına göre GEÇERLİDİR?',
    options: [
      { id: 'A', text: '1_txtAd' },
      { id: 'B', text: 'txt Ogrenci' },
      { id: 'C', text: 'txtOgrenci_Ad' },
      { id: 'D', text: 'txt-Ogrenci!' }
    ],
    correctOption: 'C',
    explanation: 'VBA tanımlayıcıları harfle başlamalı; boşluk, tire (-) ve ünlem (!) içermemelidir. Alt çizgi (_) geçerlidir.'
  },
  {
    id: 'gp-w1-6', weekOrder: 1,
    prompt: 'Bir Label’ın yazı rengini kırmızı, zemin rengini sarı yapmak için hangi iki özellik kullanılmalıdır?',
    options: [
      { id: 'A', text: 'FontColor ve FillColor' },
      { id: 'B', text: 'ForeColor ve BackColor' },
      { id: 'C', text: 'TextColor ve BgColor' },
      { id: 'D', text: 'CaptionColor ve BorderColor' }
    ],
    correctOption: 'B',
    explanation: 'VBA UserForm kontrollerinde yazı rengi ForeColor, arka plan rengi BackColor özelliğidir.'
  },
  {
    id: 'gp-w1-7', weekOrder: 1,
    prompt: 'VBA’da kullanıcıya "Kayıt tamamlandı" uyarısı göstermek için kullanılan standart diyalog komutu hangisidir?',
    options: [
      { id: 'A', text: 'InputBox' },
      { id: 'B', text: 'MsgBox' },
      { id: 'C', text: 'AlertBox' },
      { id: 'D', text: 'Debug.Print' }
    ],
    correctOption: 'B',
    explanation: 'MsgBox kullanıcıya pencere açar; InputBox veri alır, Debug.Print Immediate penceresine yazar.'
  },
  {
    id: 'gp-w1-8', weekOrder: 1,
    prompt: 'Adı "btnHesapla" olan bir CommandButton’a tıklandığında çalışacak olay yordamının doğru imzası hangisidir?',
    options: [
      { id: 'A', text: 'Private Sub Click_btnHesapla()' },
      { id: 'B', text: 'Private Sub btnHesapla_Click()' },
      { id: 'C', text: 'Private Function btnHesapla_Click()' },
      { id: 'D', text: 'Sub btnHesapla.OnClick()' }
    ],
    correctOption: 'B',
    explanation: 'Olay yordamları KontrolAdi_OlayAdi() şeklinde ve Sub olarak tanımlanır.'
  },
  {
    id: 'gp-w1-9', weekOrder: 1,
    prompt: 'Trim("   Ahmet   ") ifadesi ne döndürür ve ortadaki boşluklara ne olur?',
    options: [
      { id: 'A', text: 'Yalnızca baştaki ve sondaki boşlukları siler; iki kelime arasındaki boşluğa dokunmaz.' },
      { id: 'B', text: 'Metindeki tüm boşlukları (kelime arası dahil) siler.' },
      { id: 'C', text: 'Yalnızca metnin sonundaki boşlukları siler.' },
      { id: 'D', text: 'Metni büyük harfe çevirir.' }
    ],
    correctOption: 'A',
    explanation: 'Trim baş ve sondaki boşlukları temizler (LTrim sadece sol, RTrim sadece sağ); kelime arası boşluk kalır.'
  },
  {
    id: 'gp-w1-10', weekOrder: 1,
    prompt: 'VBA’da bir satırın ortasından itibaren açıklama (yorum) eklemek için hangi karakter kullanılır?',
    options: [
      { id: 'A', text: '// (çift eğik çizgi)' },
      { id: 'B', text: '# (diyez)' },
      { id: 'C', text: '\' (tek tırnak)' },
      { id: 'D', text: '/* ... */' }
    ],
    correctOption: 'C',
    explanation: 'VBA’da tek tırnak (\') karakterinden sonraki kısım satır sonuna kadar yorum sayılır.'
  },

  // ================= HAFTA 2 (10 Soru) =================
  {
    id: 'gp-w2-1', weekOrder: 2,
    prompt: 'Dim a As String, b As String: a = "12": b = "8" iken MsgBox a & b ve MsgBox CLng(a) + CLng(b) sırasıyla ne gösterir?',
    options: [
      { id: 'A', text: '20 ve 128' },
      { id: 'B', text: '128 ve 20' },
      { id: 'C', text: '128 ve 128' },
      { id: 'D', text: '20 ve 20' }
    ],
    correctOption: 'B',
    explanation: '& operatörü metin birleştirir ("128"), CLng ile sayıya çevrilip + ile toplanınca 20 olur.'
  },
  {
    id: 'gp-w2-2', weekOrder: 2,
    prompt: '19.75 TL gibi kuruşlu fiyatları hassasiyet kaybı olmadan saklamak için hangi değişken türü seçilmelidir?',
    options: [
      { id: 'A', text: 'Long' },
      { id: 'B', text: 'Integer' },
      { id: 'C', text: 'Double' },
      { id: 'D', text: 'Boolean' }
    ],
    correctOption: 'C',
    explanation: 'Integer ve Long yalnızca tam sayı tutar; ondalıklı sayılar için Double kullanılır.'
  },
  {
    id: 'gp-w2-3', weekOrder: 2,
    prompt: 'txtAdet.Value değerini tam sayıya çevirmek ve ondalıklı sayıya çevirmek için kullanılan iki fonksiyon sırasıyla hangileridir?',
    options: [
      { id: 'A', text: 'CStr ve Trim' },
      { id: 'B', text: 'CLng ve CDbl' },
      { id: 'C', text: 'IsNumeric ve Val' },
      { id: 'D', text: 'CDbl ve CStr' }
    ],
    correctOption: 'B',
    explanation: 'CLng Long (tam sayı) türüne, CDbl Double (ondalıklı sayı) türüne dönüştürür.'
  },
  {
    id: 'gp-w2-4', weekOrder: 2,
    prompt: 'Dim gecerliMi As Boolean tanımlamasında bu değişken hangi değerleri alabilir?',
    options: [
      { id: 'A', text: 'Yalnızca True veya False' },
      { id: 'B', text: '"Evet" veya "Hayır" metinlerini' },
      { id: 'C', text: '0 ile 255 arası tam sayıları' },
      { id: 'D', text: 'Herhangi bir nesne referansını' }
    ],
    correctOption: 'A',
    explanation: 'Boolean veri türü mantıksal True/False değerlerini saklar.'
  },
  {
    id: 'gp-w2-5', weekOrder: 2,
    prompt: 'Kod modülünün en üstüne "Option Explicit" yazılmadığında ne gibi bir risk ortaya çıkar?',
    options: [
      { id: 'A', text: 'Yanlış yazılan bir değişken adı (ör. toplm) hata vermeden yeni boş değişken gibi davranır ve hesaplama bozulur.' },
      { id: 'B', text: 'UserForm üzerindeki tüm butonlar devre dışı kalır.' },
      { id: 'C', text: 'MsgBox fonksiyonu hiç çalışmaz.' },
      { id: 'D', text: 'Döngüler sonsuz döngüye girer.' }
    ],
    correctOption: 'A',
    explanation: 'Option Explicit değişkenlerin Dim/Const ile tanımlanmasını zorunlu kılarak yazım hatalarını yakalar.'
  },
  {
    id: 'gp-w2-6', weekOrder: 2,
    prompt: 'Program boyunca değişmeyecek KDV oranını sabit olarak tanımlamanın doğru yolu hangisidir?',
    options: [
      { id: 'A', text: 'Dim KDV As Double = 0.2' },
      { id: 'B', text: 'Const KDV As Double = 0.2' },
      { id: 'C', text: 'Static KDV = 0.2' },
      { id: 'D', text: 'Set KDV As Double = 0.2' }
    ],
    correctOption: 'B',
    explanation: 'VBA’da sabitler Const ile tanımlanır ve aynı satırda değer atanır.'
  },
  {
    id: 'gp-w2-7', weekOrder: 2,
    prompt: 'Dim toplam As Double = 45.5 değerini "Toplam: 45.5 TL" şeklinde Label’a yazarken sayıyı açıkça metne çeviren fonksiyon hangisidir?',
    options: [
      { id: 'A', text: 'CDbl(toplam)' },
      { id: 'B', text: 'CLng(toplam)' },
      { id: 'C', text: 'CStr(toplam)' },
      { id: 'D', text: 'IsNumeric(toplam)' }
    ],
    correctOption: 'C',
    explanation: 'CStr (Convert to String) sayısal ifadeyi metne dönüştürür.'
  },
  {
    id: 'gp-w2-8', weekOrder: 2,
    prompt: 'Dim x As Long: x = CLng(14.6) atamasından sonra x’in değeri kaç olur?',
    options: [
      { id: 'A', text: '14' },
      { id: 'B', text: '14.6' },
      { id: 'C', text: '15' },
      { id: 'D', text: 'Tür uyuşmazlığı hatası verir' }
    ],
    correctOption: 'C',
    explanation: 'CLng ondalıklı sayıyı en yakın tam sayıya yuvarlar (14.6 -> 15).'
  },
  {
    id: 'gp-w2-9', weekOrder: 2,
    prompt: 'Dim a As Long: Dim b As Double: a = 7: b = a / 2 işleminden sonra b’nin değeri kaçtır?',
    options: [
      { id: 'A', text: '3' },
      { id: 'B', text: '3.5' },
      { id: 'C', text: '4' },
      { id: 'D', text: '14' }
    ],
    correctOption: 'B',
    explanation: '/ operatörü ondalıklı bölme yapar ve b Double olduğu için 3.5 saklanır (tam bölme \\ olsaydı 3 olurdu).'
  },
  {
    id: 'gp-w2-10', weekOrder: 2,
    prompt: 'Aşağıdaki değişken tanımlarından hangisi VBA sözdiziminde doğrudur? (VBA’da Dim ile tek satırda birden çok değişken tanımlarken dikkat edilir)',
    options: [
      { id: 'A', text: 'Dim ad As String, soyad As String' },
      { id: 'B', text: 'Dim String ad, soyad' },
      { id: 'C', text: 'Var ad As String' },
      { id: 'D', text: 'Dim ad = String' }
    ],
    correctOption: 'A',
    explanation: 'VBA’da her değişkenin türü As Turu şeklinde açıkça belirtilmelidir.'
  },

  // ================= HAFTA 3 (10 Soru) =================
  {
    id: 'gp-w3-1', weekOrder: 3,
    prompt: '0 ile 100 aralığı DIŞINDAKİ geçersiz notları reddetmek için hangi koşul doğru yazılmıştır?',
    options: [
      { id: 'A', text: 'If puan < 0 And puan > 100 Then' },
      { id: 'B', text: 'If puan < 0 Or puan > 100 Then' },
      { id: 'C', text: 'If puan >= 0 Or puan <= 100 Then' },
      { id: 'D', text: 'If puan <> 0 And puan <> 100 Then' }
    ],
    correctOption: 'B',
    explanation: 'Bir sayı aynı anda hem <0 hem >100 olamaz; aralık dışı kontrolünde Or bağlacı kullanılır.'
  },
  {
    id: 'gp-w3-2', weekOrder: 3,
    prompt: 'Doğrulama bloğunda hatalı girdi yakalandığında kullanıcıyı uyarıp yordamın altındaki hesaplamalara geçmeden çıkmak için ne yazılır?',
    options: [
      { id: 'A', text: 'End Sub' },
      { id: 'B', text: 'Exit Sub' },
      { id: 'C', text: 'Break' },
      { id: 'D', text: 'Return' }
    ],
    correctOption: 'B',
    explanation: 'Exit Sub yordamı erken sonlandırır; End Sub sadece yordam bloğunu kapatır.'
  },
  {
    id: 'gp-w3-3', weekOrder: 3,
    prompt: '50 ve üzeri puanların "Geçti", 50’nin altındakilerin "Kaldı" sayıldığı sistemde sınır değer olan 50 için hangisi doğrudur?',
    options: [
      { id: 'A', text: 'If puan > 50 Then "Geçti" Else "Kaldı"' },
      { id: 'B', text: 'If puan >= 50 Then "Geçti" Else "Kaldı"' },
      { id: 'C', text: 'If puan = 50 Then "Kaldı"' },
      { id: 'D', text: 'If puan <= 50 Then "Geçti"' }
    ],
    correctOption: 'B',
    explanation: '50 puanı geçer nota dahil olduğu için >= 50 kullanılmalıdır.'
  },
  {
    id: 'gp-w3-4', weekOrder: 3,
    prompt: 'Kullanıcı TextBox’a "75a" veya boş metin "" girdiğinde CLng/CDbl hatası almadan önce hangi kontrol yapılmalıdır?',
    options: [
      { id: 'A', text: 'If Not IsNumeric(Trim(txtNot.Value)) Then' },
      { id: 'B', text: 'If CStr(txtNot.Value) = "" Then' },
      { id: 'C', text: 'If CLng(txtNot.Value) = 0 Then' },
      { id: 'D', text: 'If Trim(txtNot.Value) > 0 Then' }
    ],
    correctOption: 'A',
    explanation: 'IsNumeric sayıya çevrilemeyecek "75a" veya "" gibi değerlerde False döndürerek çökmeyi önler.'
  },
  {
    id: 'gp-w3-5', weekOrder: 3,
    prompt: 'VBA’da iki değerin birbirine eşit OLMADIĞINI test eden operatör hangisidir?',
    options: [
      { id: 'A', text: '!=' },
      { id: 'B', text: '!==' },
      { id: 'C', text: '<>' },
      { id: 'D', text: '=/=' }
    ],
    correctOption: 'C',
    explanation: 'VBA’da eşitsizlik operatörü <> işaretidir (!= C/JS dillerindedir).'
  },
  {
    id: 'gp-w3-6', weekOrder: 3,
    prompt: 'If puan >= 85 Then harf = "AA" ElseIf puan >= 70 Then harf = "BB" ElseIf puan >= 50 Then harf = "CC" yapısında puan = 88 için sonuç nedir?',
    options: [
      { id: 'A', text: 'İlk dal (>= 85) çalışır ve harf = "AA" olur; diğer ElseIf dalları kontrol edilmez.' },
      { id: 'B', text: 'Sırayla tüm dallar çalışacağı için en son harf = "CC" olur.' },
      { id: 'C', text: 'Hem AA hem BB dalları çalıştığı için hata verir.' },
      { id: 'D', text: 'Yalnızca ElseIf >= 70 dalı çalışır.' }
    ],
    correctOption: 'A',
    explanation: 'If/ElseIf merdiveninde koşulu sağlayan ilk dal çalışır ve End If sonrasına geçilir.'
  },
  {
    id: 'gp-w3-7', weekOrder: 3,
    prompt: 'Aşağıdaki ifadelerden hangisi VBA’da IsNumeric fonksiyonu için True döndürür?',
    options: [
      { id: 'A', text: 'IsNumeric("")' },
      { id: 'B', text: 'IsNumeric("12a")' },
      { id: 'C', text: 'IsNumeric(" -45.5 ")' },
      { id: 'D', text: 'IsNumeric("True")' }
    ],
    correctOption: 'C',
    explanation: 'Başında/sonunda boşluk ve eksi işareti olsa bile geçerli sayı metinleri IsNumeric için True verir.'
  },
  {
    id: 'gp-w3-8', weekOrder: 3,
    prompt: 'Vize (%40) ve Final (%60) ağırlıklarıyla ortalama hesaplanırken "vize * 40 + finalNot * 60 / 100" yazmak neden hatalıdır?',
    options: [
      { id: 'A', text: 'İşlem önceliği nedeniyle önce bölme yapılır; vize 40 ile çarpılmış olarak kalır.' },
      { id: 'B', text: 'VBA’da / operatörü çalışmaz.' },
      { id: 'C', text: 'Çarpma işlemi toplama işleminden sonra yapılır.' },
      { id: 'D', text: 'Double değişkenler 100’e bölünemez.' }
    ],
    correctOption: 'A',
    explanation: 'Parantez olmadan yalnızca finalNot * 60 kısmı 100’e bölünür; doğrusu vize * 0.4 + finalNot * 0.6’dır.'
  },
  {
    id: 'gp-w3-9', weekOrder: 3,
    prompt: 'puan = 60 iken Not (puan < 50 Or puan > 100) ifadesinin sonucu nedir?',
    options: [
      { id: 'A', text: 'False' },
      { id: 'B', text: 'True' },
      { id: 'C', text: '60' },
      { id: 'D', text: '0' }
    ],
    correctOption: 'B',
    explanation: '(60 < 50 Or 60 > 100) False üretir; Not False ise True olur.'
  },
  {
    id: 'gp-w3-10', weekOrder: 3,
    prompt: 'İç içe (nested) iki çok satırlı If bloğu yazıldığında kapatma için ne gereklidir?',
    options: [
      { id: 'A', text: 'Tek bir End If yeterlidir.' },
      { id: 'B', text: 'Her If bloğu için ayrı bir End If yazılmalıdır.' },
      { id: 'C', text: 'İçteki If sadece Exit Sub ile kapatılır.' },
      { id: 'D', text: 'Dıştaki If End Sub ile kapatılır.' }
    ],
    correctOption: 'B',
    explanation: 'Her çok satırlı If bloğunun kendi eşleşen End If satırı bulunmalıdır.'
  },

  // ================= HAFTA 4 (10 Soru) =================
  {
    id: 'gp-w4-1', weekOrder: 4,
    prompt: 'ListBox’ı Excel sayfasından dolduran "Yenile" butonuna art arda basıldığında eski öğelerin tekrar eklenmesini önlemek için döngüden önce ne çağrılır?',
    options: [
      { id: 'A', text: 'lstUrunler.RemoveItem 0' },
      { id: 'B', text: 'lstUrunler.ListIndex = -1' },
      { id: 'C', text: 'lstUrunler.Clear' },
      { id: 'D', text: 'lstUrunler.ListCount = 0' }
    ],
    correctOption: 'C',
    explanation: 'Clear tüm satırları siler; ListCount salt okunurdur ve RemoveItem 0 yalnızca ilk öğeyi siler.'
  },
  {
    id: 'gp-w4-2', weekOrder: 4,
    prompt: 'ListBox’ta 3 öğe varken ilk öğe seçilirse ListIndex kaç olur; hiçbir öğe seçili değilse kaç olur?',
    options: [
      { id: 'A', text: 'İlk öğe 1, seçim yoksa 0' },
      { id: 'B', text: 'İlk öğe 0, seçim yoksa -1' },
      { id: 'C', text: 'İlk öğe 0, seçim yoksa 3' },
      { id: 'D', text: 'İlk öğe -1, seçim yoksa 0' }
    ],
    correctOption: 'B',
    explanation: 'ListBox 0-tabanlı indekslenir (0, 1, 2); seçim yokken ListIndex = -1 döndürür.'
  },
  {
    id: 'gp-w4-3', weekOrder: 4,
    prompt: 'toplam = 0: For i = 1 To 5 Step 2: toplam = toplam + i: Next i kodunun sonunda toplam kaç olur?',
    options: [
      { id: 'A', text: '6' },
      { id: 'B', text: '9' },
      { id: 'C', text: '15' },
      { id: 'D', text: '5' }
    ],
    correctOption: 'B',
    explanation: 'i sırasıyla 1, 3, 5 değerlerini alır: 1 + 3 + 5 = 9 olur.'
  },
  {
    id: 'gp-w4-4', weekOrder: 4,
    prompt: 'Bir formda "Teslimat Türü: Kurye / Mağazadan Teslim" gibi birbirini dışlayan (tek seçimli) seçenekler için hangi kontrol grubu uygundur?',
    options: [
      { id: 'A', text: 'CheckBox' },
      { id: 'B', text: 'OptionButton' },
      { id: 'C', text: 'ListBox' },
      { id: 'D', text: 'Label' }
    ],
    correctOption: 'B',
    explanation: 'OptionButton aynı grupta yalnızca bir seçeneğin aktif kalmasına izin verir.'
  },
  {
    id: 'gp-w4-5', weekOrder: 4,
    prompt: 'Kullanıcının aynı anda hem "Hediye Paketi" hem "Hızlı Kargo" seçeneklerini işaretleyebilmesi için hangi kontrol kullanılmalıdır?',
    options: [
      { id: 'A', text: 'OptionButton' },
      { id: 'B', text: 'CheckBox' },
      { id: 'C', text: 'CommandButton' },
      { id: 'D', text: 'TextBox' }
    ],
    correctOption: 'B',
    explanation: 'CheckBox kontrolleri birbirinden bağımsızdır ve birden fazlası aynı anda işaretlenebilir.'
  },
  {
    id: 'gp-w4-6', weekOrder: 4,
    prompt: 'lstSepet ListBox’ındaki tüm öğeleri bir For döngüsüyle gezmek isteyen biri döngü sınırlarını nasıl yazmalıdır?',
    options: [
      { id: 'A', text: 'For i = 1 To lstSepet.ListCount' },
      { id: 'B', text: 'For i = 0 To lstSepet.ListCount - 1' },
      { id: 'C', text: 'For i = 0 To lstSepet.ListCount' },
      { id: 'D', text: 'For i = -1 To lstSepet.ListCount - 1' }
    ],
    correctOption: 'B',
    explanation: 'İndeks 0’dan başladığı için son geçerli indeks ListCount - 1’dir.'
  },
  {
    id: 'gp-w4-7', weekOrder: 4,
    prompt: 'Sil butonunda `If lstSepet.ListIndex = -1 Then Exit Sub` kontrolü unutulursa ve kullanıcı seçim yapmadan basarsa ne olur?',
    options: [
      { id: 'A', text: 'Listedeki ilk öğe silinir.' },
      { id: 'B', text: 'RemoveItem(-1) çağrısı geçersiz indeks nedeniyle çalışma zamanı hatası verir.' },
      { id: 'C', text: 'Listedeki son öğe silinir.' },
      { id: 'D', text: 'Tüm liste temizlenir.' }
    ],
    correctOption: 'B',
    explanation: '-1 geçerli bir satır indeksi olmadığı için RemoveItem hata fırlatır.'
  },
  {
    id: 'gp-w4-8', weekOrder: 4,
    prompt: 'ListBox’a yeni satır ekleyen metot ile seçili satırı kaldıran metot ikilisi hangisidir?',
    options: [
      { id: 'A', text: 'AddItem ve RemoveItem' },
      { id: 'B', text: 'Append ve Delete' },
      { id: 'C', text: 'Insert ve Clear' },
      { id: 'D', text: 'Push ve Pop' }
    ],
    correctOption: 'A',
    explanation: 'VBA ListBox nesnesinde ekleme AddItem, indeksle silme RemoveItem ile yapılır.'
  },
  {
    id: 'gp-w4-9', weekOrder: 4,
    prompt: 'For i = 10 To 2 Step -3 döngüsü hangi değerler için çalışır ve kaç kez döner?',
    options: [
      { id: 'A', text: '10, 7, 4 (3 kez)' },
      { id: 'B', text: '10, 7, 4, 1 (4 kez)' },
      { id: 'C', text: 'Hiç çalışmaz (0 kez)' },
      { id: 'D', text: '10, 8, 6, 4, 2 (5 kez)' }
    ],
    correctOption: 'A',
    explanation: 'Başlangıç 10’dan -3 adım ile 10, 7, 4 çalışır; bir sonraki 1 değeri 2’nin altına düştüğü için döngü biter.'
  },
  {
    id: 'gp-w4-10', weekOrder: 4,
    prompt: 'ws.Cells(ws.Rows.Count, 1).End(xlUp).Row ifadesinde "1" parametresi neyi temsil eder?',
    options: [
      { id: 'A', text: '1. satırı' },
      { id: 'B', text: '1. sütunu (A sütunu)' },
      { id: 'C', text: '1. çalışma sayfasını' },
      { id: 'D', text: 'Başlık satırı sayısını' }
    ],
    correctOption: 'B',
    explanation: 'Cells(satır, sütun) yapısında ikinci parametre sütun numarasıdır; 1 = A sütunu.'
  },

  // ================= HAFTA 5 (10 Soru) =================
  {
    id: 'gp-w5-1', weekOrder: 5,
    prompt: 'Kayıt sayfasına yeni satır eklerken `sonSatir = ws.Cells(ws.Rows.Count, 1).End(xlUp).Row` bulunduktan sonra neden `sonSatir + 1` kullanılır?',
    options: [
      { id: 'A', text: 'End(xlUp).Row en son dolu satırı verir; + 1 bir altındaki ilk boş satıra yazmak içindir.' },
      { id: 'B', text: '1. sütunu B sütununa kaydırmak için.' },
      { id: 'C', text: 'Her kayıtta araya boş bir satır bırakmak için.' },
      { id: 'D', text: 'Sayfadaki toplam satır sayısını ikiye katlamak için.' }
    ],
    correctOption: 'A',
    explanation: 'sonSatir dolu son kaydın satırıdır; üzerine yazmamak için sonSatir + 1 hedeflenir.'
  },
  {
    id: 'gp-w5-2', weekOrder: 5,
    prompt: 'Kullanıcı bir TextBox’a tıklayıp odaklandığında çalışan olay ile başka bir kontrole geçtiğinde çalışan olay sırasıyla hangileridir?',
    options: [
      { id: 'A', text: 'Focus ve Blur' },
      { id: 'B', text: 'Enter ve Exit' },
      { id: 'C', text: 'Click ve DoubleClick' },
      { id: 'D', text: 'KeyDown ve KeyUp' }
    ],
    correctOption: 'B',
    explanation: 'VBA UserForm kontrollerinde odak alma Enter, odaktan ayrılma Exit olayıdır.'
  },
  {
    id: 'gp-w5-3', weekOrder: 5,
    prompt: 'Kayıt eklendikten sonra `txtAd.Value = ""` yapılmasının temel amacı nedir?',
    options: [
      { id: 'A', text: 'Excel sayfasındaki az önce yazılan hücreyi temizlemek' },
      { id: 'B', text: 'Yeni kayıt için alanı hazırlamak ve yanlışlıkla aynı verinin tekrar kaydedilmesini önlemek' },
      { id: 'C', text: 'Değişken bellek alanını sıfırlamak' },
      { id: 'D', text: 'Option Explicit denetimini yeniden başlatmak' }
    ],
    correctOption: 'B',
    explanation: 'Form giriş kutularının sıfırlanması kullanıcı deneyimini iyileştirir ve mükerrer kaydı önler.'
  },
  {
    id: 'gp-w5-4', weekOrder: 5,
    prompt: 'Kullanıcı bir TextBox içindeyken bir alandan çıkmadan önce doğrulama yapıp gerekirse çıkışı engellemek için hangi olayın `Cancel` parametresi kullanılır?',
    options: [
      { id: 'A', text: 'Enter' },
      { id: 'B', text: 'Exit(ByVal Cancel As MSForms.ReturnBoolean)' },
      { id: 'C', text: 'Click' },
      { id: 'D', text: 'Initialize' }
    ],
    correctOption: 'B',
    explanation: 'Exit olayında Cancel = True yapılırsa odak aynı TextBox üzerinde kalır.'
  },
  {
    id: 'gp-w5-5', weekOrder: 5,
    prompt: 'VBA’da `ws = Worksheets("Kayitlar")` yerine `Set ws = Worksheets("Kayitlar")` yazılmasının sebebi nedir?',
    options: [
      { id: 'A', text: 'Worksheet bir nesne (Object) türüdür; nesne referansı atamalarında Set zorunludur.' },
      { id: 'B', text: 'Set kullanılmazsa sayfadaki tüm veriler silinir.' },
      { id: 'C', text: 'Set yalnızca metin (String) değişkenlerde kullanılır.' },
      { id: 'D', text: 'Worksheets fonksiyonu yalnızca Set ile sayı döndürür.' }
    ],
    correctOption: 'A',
    explanation: 'VBA’da ilkel türler (Long, String) doğrudan `=`, nesneler (Worksheet, Range) `Set` ile atanır.'
  },
  {
    id: 'gp-w5-6', weekOrder: 5,
    prompt: '`ws.Cells(4, 3).Value` ifadesi Excel çalışma sayfasında hangi hücre adresine karşılık gelir?',
    options: [
      { id: 'A', text: 'D3' },
      { id: 'B', text: 'C4' },
      { id: 'C', text: 'D4' },
      { id: 'D', text: 'C3' }
    ],
    correctOption: 'B',
    explanation: 'Cells(satır, sütun) sırasına göre 4. satır ve 3. sütun (C) = C4 hücresidir.'
  },
  {
    id: 'gp-w5-7', weekOrder: 5,
    prompt: 'Bir TextBox’a yalnızca rakam girilmesine izin vermek için tuş basımı anında ASCII kodunu kontrol eden olay hangisidir?',
    options: [
      { id: 'A', text: 'KeyPress(ByVal KeyAscii As MSForms.ReturnInteger)' },
      { id: 'B', text: 'Enter()' },
      { id: 'C', text: 'MouseMove()' },
      { id: 'D', text: 'AfterUpdate()' }
    ],
    correctOption: 'A',
    explanation: 'KeyPress olayında basılan karakterin ASCII kodu (KeyAscii) incelenip 0 yapılarak engellenebilir.'
  },
  {
    id: 'gp-w5-8', weekOrder: 5,
    prompt: 'Bir durum çubuğu şeklinin (shpDurum) genişliğini tam sayfa boyutuna orantılı büyütmek için hangi özellik değiştirilir?',
    options: [
      { id: 'A', text: 'shpDurum.Left' },
      { id: 'B', text: 'shpDurum.Width' },
      { id: 'C', text: 'shpDurum.Height' },
      { id: 'D', text: 'shpDurum.Top' }
    ],
    correctOption: 'B',
    explanation: 'Left/Top konumu, Width genişliği, Height yüksekliği belirler.'
  },
  {
    id: 'gp-w5-9', weekOrder: 5,
    prompt: 'Bir kayıt formunda hem Excel sayfasına yazma hem ListBox’a ekleme işlemi varsa doğrulama kontrolleri nerede yapılmalıdır?',
    options: [
      { id: 'A', text: 'Yordamın en başında; geçersizse Exit Sub ile hem sayfa hem ListBox işlemi durdurulmalıdır.' },
      { id: 'B', text: 'Önce Excel’e yazılıp sonra silinmelidir.' },
      { id: 'C', text: 'Yalnızca ListBox’a eklendikten sonra kontrol edilmelidir.' },
      { id: 'D', text: 'Her satırın sonunda ayrı ayrı MsgBox gösterilmelidir.' }
    ],
    correctOption: 'A',
    explanation: 'Erken doğrulama (guard clause) sayesinde veri tabanı/sayfa ile arayüz tutarlılığı korunur.'
  },
  {
    id: 'gp-w5-10', weekOrder: 5,
    prompt: 'Çalışma zamanı hatalarını (ör. sıfıra bölme veya eksik sayfa) yakalayıp kullanıcıya kontrollü mesaj vermek için gerçek Excel VBA’da hangi yapı kullanılır?',
    options: [
      { id: 'A', text: 'Try ... Catch' },
      { id: 'B', text: 'On Error GoTo HataYonetimi' },
      { id: 'C', text: 'Option Explicit' },
      { id: 'D', text: 'Exit Function' }
    ],
    correctOption: 'B',
    explanation: 'VBA’da yapılandırılmış hata yakalama `On Error GoTo ...` ifadesiyle yapılır.'
  }
];
