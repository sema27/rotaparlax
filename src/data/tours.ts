import { Tour } from "../types";

const commonIncluded = [
  "Lüks araçlarla ulaşım",
  "Profesyonel rehberlik hizmeti",
  "Çevre gezileri",
  "Seyahat sigortası"
];

const commonExcluded = [
  "Kişisel harcamalar",
  "Müze, ören yeri ve etkinlik giriş ücretleri",
  "Ekstra olarak belirtilen tekne turu ve transferler",
  "Yemek ve içecek harcamaları"
];

const reservationNote =
  "Detaylı bilgi ve rezervasyon: 0507 988 54 14. Sahibi: Hatice Ekici. Adres: Sakarya Serdivan Bahçelievler Mahallesi Demirciler Sokak Çağer İş Merkezi. Kayıt esnasında tur fiyatının %50'si kapora olarak alınmaktadır.";

const sakaryaStops =
  "Tur kalkış noktası: Sakarya Otogar hareketli.";

export const tours: Tour[] = [
  {
    id: "esk-1",
    title: "Eskişehir Turu",
    location: "Sakarya Otogar - Eskişehir",
    category: "Genel",
    tags: ["Eskişehir", "Günübirlik", "Kültür"],
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/1/15/Sazova_Park.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/a/a9/Odunpazar%C4%B1_Evleri_%2820221116%29.jpg"
    ],
    durationDays: 1,
    durationNights: 0,
    departureDate: "2026-06-20",
    capacityLeft: 45,
    rating: 4.8,
    reviewsCount: 32,
    price: 1300,
    region: "İç Anadolu",
    country: "Türkiye",
    city: "Eskişehir",
    theme: "Kültür",
    transportType: "Otobüs",
    included: commonIncluded,
    excluded: commonExcluded,
    itinerary: [
      {
        day: 1,
        title: "20 Haziran Cumartesi Eskişehir",
        description:
          "Hareket saati 08.00. Sakarya Otogar hareketlidir. Programda Sazova Park, Hayvanat Bahçesi, Akvaryum, Masal Şatosu, Odunpazarı, Balmumu Müzesi, Devrim Arabası, şehir turu ve Porsuk Çayı gezileri yer alır."
      },
      {
        day: 2,
        title: "Bilgi, Rezervasyon ve Duraklar",
        hideDayLabel: true,
        description: `${reservationNote} ${sakaryaStops}`
      }
    ],
    hotel: {
      name: "Günübirlik Tur",
      stars: 0,
      description: "Bu program günübirliktir, otel konaklaması bulunmamaktadır.",
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "ist-1",
    title: "İstanbul Turu",
    location: "Sakarya Otogar - İstanbul",
    category: "Genel",
    tags: ["İstanbul", "Günübirlik", "Kültür"],
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/9/9a/Beylerbeyi_Palace_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/b/b5/%C4%B0stanbul-K%C4%B1z-Kulesi.jpg",
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&q=80&w=800"
    ],
    durationDays: 1,
    durationNights: 0,
    departureDate: "2026-06-27",
    capacityLeft: 45,
    rating: 4.8,
    reviewsCount: 28,
    price: 1400,
    region: "Marmara",
    country: "Türkiye",
    city: "İstanbul",
    theme: "Kültür",
    transportType: "Otobüs",
    included: commonIncluded,
    excluded: [
      "Tekne turu ekstra ücrete tabidir",
      ...commonExcluded.filter((item) => item !== "Ekstra olarak belirtilen tekne turu ve transferler")
    ],
    itinerary: [
      {
        day: 1,
        title: "27 Haziran Cumartesi İstanbul",
        description:
          "Hareket saati 08.00. Sakarya Otogar hareketlidir. Programda Beylerbeyi Sarayı, Çamlıca Camii, Kız Kulesi, İslam Medeniyetleri Müzesi ve ekstra tekne turu yer alır."
      },
      {
        day: 2,
        title: "Bilgi, Rezervasyon ve Duraklar",
        hideDayLabel: true,
        description: `${reservationNote} ${sakaryaStops}`
      }
    ],
    hotel: {
      name: "Günübirlik Tur",
      stars: 0,
      description: "Bu program günübirliktir, otel konaklaması bulunmamaktadır.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "ada-1",
    title: "İstanbul Adalar Turu",
    location: "Sakarya Otogar - Büyükada - Heybeliada",
    category: "Genel",
    tags: ["İstanbul", "Adalar", "Günübirlik"],
    durationDays: 1,
    durationNights: 0,
    departureDate: "2026-06-28",
    capacityLeft: 45,
    rating: 4.85,
    reviewsCount: 35,
    price: 1450,
    region: "Marmara",
    country: "Türkiye",
    city: "İstanbul",
    theme: "Deniz & Tatil",
    transportType: "Otobüs",
    included: [
      "Lüks araçlarla ulaşım",
      "Vapur geçiş ücretleri",
      "Profesyonel rehberlik hizmeti",
      "Çevre gezileri",
      "Seyahat sigortası"
    ],
    excluded: commonExcluded,
    images: [
      "/tours/adalar/adalar-1.jpeg",
      "/tours/adalar/adalar-2.jpeg"
    ],
    itinerary: [
      {
        day: 1,
        title: "28 Haziran Pazar İstanbul Adalar",
        description:
          "Sakarya Otogar hareketli günübirlik İstanbul Adalar turunda Büyükada ve Heybeliada gezileri yapılır. Vapur geçiş ücretleri fiyata dahildir."
      },
      {
        day: 2,
        title: "Bilgi, Rezervasyon ve Duraklar",
        hideDayLabel: true,
        description: `${reservationNote} ${sakaryaStops}`
      }
    ],
    hotel: {
      name: "Günübirlik Tur",
      stars: 0,
      description: "Bu program günübirliktir, otel konaklaması bulunmamaktadır.",
      image: "/tours/adalar/adalar-1.jpeg"
    }
  },
  {
    id: "kar-1",
    title: "Karadeniz Programı",
    location: "Sakarya - Trabzon - Rize - Artvin - Batum - Amasya",
    category: "Genel",
    tags: ["Karadeniz", "Doğa & Macera", "Konaklamalı"],
    images: [
      "/tours/karadeniz/karadeniz-1.png",
      "/tours/karadeniz/karadeniz-2.png",
      "/tours/karadeniz/karadeniz-3.png",
      "/tours/karadeniz/karadeniz-4.png",
      "/tours/karadeniz/karadeniz-5.png"
    ],
    durationDays: 5,
    durationNights: 4,
    departureDate: "2026-07-10",
    capacityLeft: 45,
    rating: 4.9,
    reviewsCount: 42,
    price: 15000,
    region: "Karadeniz",
    country: "Türkiye",
    city: "Rize",
    theme: "Doğa & Macera",
    transportType: "Otobüs",
    included: [
      "4 gece lüks otel konaklama",
      "Otelde akşam yemekleri",
      "Otelde sabah kahvaltıları",
      "Kültür ve Turizm Bakanlığına bağlı profesyonel rehberlik hizmeti",
      "Seyahat sigortası",
      "Araç içi ikram"
    ],
    excluded: [
      "Tüm öğle yemekleri (bölge restoranlarından alınacaktır)",
      "İlk gün kahvaltı ve son gün akşam yemeği",
      "Kişisel harcamalar",
      "Zilkale, Sümela Manastırı ve Karagöl gezi noktalarına yapılacak transfer ücretleri",
      "Yolculuk sırasında alınacak yemekler",
      "Batum giriş harcı ve Batum transfer ücreti"
    ],
    itinerary: [
      {
        day: 1,
        title: "10 Temmuz Hareket / 11 Temmuz Ayder, Zilkale & Fırtına Vadisi",
        description:
          "10 Temmuz saat 18.00'de Sakarya Otogar hareketlidir. 11 Temmuz sabah 07.00 Akçaabat kahvaltısı sonrası Zilkale, Palovit Şelalesi, Ayder Yaylası ve Fırtına Vadisi gezileri yapılır. Gün sonunda otel konaklaması."
      },
      {
        day: 2,
        title: "12 Temmuz Batum, Borçka & Karagöl",
        description:
          "Saat 07.00'de Batum için otelden çıkış. Batum'da Piazza Meydanı, Astronomik Saat, Avrupa Meydanı, Poseidon Heykeli, Tiyatro Binası, Alfabe Kulesi, Deniz Feneri ve Ali & Nino Heykeli görülür. Sarp Sınır Kapısı free shop alışverişi, Hopa yemek molası, Borçka ve Karagöl programı yapılır. Karagöl transferi ekstra ücrete tabidir. Rize bezi atölyesi ve yöresel ürün alışverişi sonrası Rize otel konaklaması."
      },
      {
        day: 3,
        title: "13 Temmuz Uzungöl, Çay Fabrikası & Sümela",
        description:
          "Uzungöl gezisi, çay fabrikası ziyareti, yöresel kıyafetlerle fotoğraf molası, Sürmene bıçak atölyesi ve yemek molası yapılır. Sümela Manastırı minibüs transferi ekstra ücrete tabidir. Gün sonunda Maçka otel konaklaması."
      },
      {
        day: 4,
        title: "14 Temmuz Trabzon, Akçaabat & Ordu Boztepe",
        description:
          "Atatürk Köşkü, Trabzon Ayasofya Camii, gümüş ve kazaziye sanatı, Akçaabat yemek molası ve Ordu Boztepe teleferik programı yapılır. Atatürk Köşkü giriş ücreti ekstradır."
      },
      {
        day: 5,
        title: "15 Temmuz Samsun & Amasya",
        description:
          "Samsun, Onur Anıtı, Bandırma Vapuru, öğle yemeği, Amasya, Ferhat ile Şirin, Amasya Müzesi, Beyazıt Külliyesi ve Kral Kaya Mezarları programı ile tur tamamlanır. Bandırma Vapuru giriş ücreti ekstradır, Amasya Müzesi için müze kart geçerlidir."
      },
      {
        day: 6,
        title: "Bilgi, Rezervasyon ve Duraklar",
        hideDayLabel: true,
        description: `${reservationNote} ${sakaryaStops}`
      }
    ],
    hotel: {
      name: "Karadeniz Bölge Otelleri",
      stars: 4,
      description: "Program kapsamında 4 gece lüks otel konaklaması, otellerde sabah kahvaltıları ve akşam yemekleri dahildir.",
      image: "/tours/karadeniz/karadeniz-1.png"
    }
  },
  {
    id: "kerpe-kadinlar-plaji",
    title: "Kerpe Kadınlar Plajı",
    location: "Sakarya Otogar - Kerpe Miço Koyu",
    category: "Genel",
    tags: ["Kerpe", "Kadınlar Plajı", "Günübirlik", "Deniz & Tatil"],
    images: [
      "/tours/kerpe/kerpe-1.png"
    ],
    durationDays: 1,
    durationNights: 0,
    departureDate: "2026-06-24",
    capacityLeft: 45,
    rating: 4.8,
    reviewsCount: 24,
    price: 450,
    region: "Marmara",
    country: "Türkiye",
    city: "Kocaeli",
    theme: "Deniz & Tatil",
    transportType: "Otobüs",
    included: ["Ulaşım hizmeti", "Araç içi soğuk ikram"],
    excluded: ["Kişisel harcamalar", "Plaj veya tesis içi ekstra harcamalar"],
    itinerary: [
      {
        day: 1,
        title: "Her Çarşamba, Cuma ve Cumartesi Kerpe",
        description:
          "Hareket saati 08.00. Sakarya Otogar hareketlidir. Program Miço Koyu Kerpe Kadınlar Plajı'nda günübirlik deniz molası olarak düzenlenir. 6 yaşından büyük erkek çocukları tesise alınmamaktadır."
      },
      {
        day: 2,
        title: "Bilgi, Rezervasyon ve Duraklar",
        hideDayLabel: true,
        description:
          "Detaylı bilgi ve rezervasyon: 0507 988 54 14. Adres: Bahçelievler Mahallesi Demirciler Sokak Çağer İş Merkezi Serdivan/Sakarya. Kayıt esnasında tur fiyatının %50'si kapora olarak alınmaktadır. Tur kalkış noktası: Sakarya Otogar hareketli."
      }
    ],
    hotel: {
      name: "Günübirlik Tur",
      stars: 0,
      description: "Bu program günübirliktir, otel konaklaması bulunmamaktadır.",
      image: "/tours/kerpe/kerpe-1.png"
    }
  },
  {
    id: "edirne-canakkale-1",
    title: "Edirne - Çanakkale Turu",
    location: "Sakarya Otogar - Edirne - Çanakkale",
    category: "Genel",
    tags: ["Edirne", "Çanakkale", "Konaklamalı", "Kültür"],
    images: [
      "/tours/edirne/edirne-1.jpeg",
      "/tours/edirne/edirne-2.jpeg",
      "/tours/edirne/edirne-3.jpeg"
    ],
    durationDays: 2,
    durationNights: 1,
    departureDate: "2026-07-04",
    capacityLeft: 45,
    rating: 4.9,
    reviewsCount: 31,
    price: 5000,
    region: "Marmara",
    country: "Türkiye",
    city: "Edirne",
    theme: "Kültür",
    transportType: "Otobüs",
    included: commonIncluded,
    excluded: ["Sağlık Müzesi giriş ücreti", "Kişisel harcamalar", "Öğlen yemekleri ve ekstra yiyecek içecek harcamaları"],
    itinerary: [
      {
        day: 1,
        title: "4 Temmuz Cumartesi Edirne",
        description:
          "Hareket saati 06.00. Sakarya Otogar hareketlidir. Programda Meriç Nehri, Karaağaç Yerleşkesi, Selimiye Camii, Doğa Tarihi Müzesi, Lozan Anıtı, dünyanın en büyük tavası, Sultan II. Beyazıd Külliyesi ve Sağlık Müzesi yer alır. Sağlık Müzesi giriş ücreti ekstradır."
      },
      {
        day: 2,
        title: "5 Temmuz Pazar Eceabat, Şehitlik Bölgesi ve Çanakkale",
        description:
          "Gelibolu otelde sabah kahvaltısı dahil konaklama sonrasında Eceabat, Şehitlik Bölgesi ve Çanakkale Merkez gezileri yapılır."
      },
      {
        day: 3,
        title: "Bilgi, Rezervasyon ve Duraklar",
        hideDayLabel: true,
        description:
          "Detaylı bilgi ve rezervasyon: 0507 988 54 14. Adres: Bahçelievler Mahallesi Demirciler Sokak Çağer İş Merkezi Serdivan/Sakarya. Kayıt esnasında tur fiyatının %50'si kapora olarak alınmaktadır. Tur kalkış noktası: Sakarya Otogar hareketli."
      }
    ],
    hotel: {
      name: "Gelibolu Otel",
      stars: 3,
      description: "Programda 1 gece Gelibolu otelde konaklama ve sabah kahvaltısı dahildir.",
      image: "/tours/edirne/edirne-1.jpeg"
    }
  },
  {
    id: "safranbolu-amasra-1",
    title: "Safranbolu - Amasra Turu",
    location: "Sakarya Otogar - Safranbolu - Amasra",
    category: "Genel",
    tags: ["Safranbolu", "Amasra", "Günübirlik", "Kültür"],
    images: [
      "/tours/safranbolu/safranbolu-1.png",
      "/tours/safranbolu/safranbolu-2.png",
      "/tours/safranbolu/safranbolu-3.png",
      "/tours/safranbolu/safranbolu-4.png"
    ],
    durationDays: 1,
    durationNights: 0,
    departureDate: "2026-07-12",
    capacityLeft: 45,
    rating: 4.85,
    reviewsCount: 27,
    price: 1700,
    region: "Karadeniz",
    country: "Türkiye",
    city: "Karabük",
    theme: "Kültür",
    transportType: "Otobüs",
    included: [
      "Ulaşım hizmeti",
      "Profesyonel rehberlik hizmeti",
      "Çevre gezileri",
      "Seyahat sigortası",
      "Araç içi ikramlar"
    ],
    excluded: ["Kişisel harcamalar", "Öğlen yemeği"],
    itinerary: [
      {
        day: 1,
        title: "12 Temmuz Pazar Safranbolu ve Amasra",
        description:
          "Hareket saati 07.30. Sakarya Otogar hareketlidir. Safranbolu'da Tarihi Safranbolu Evleri ve Cinci Han; Amasra'da Amasra Kalesi, Kemere Köprüsü ve Çekiciler Çarşısı gezilir."
      },
      {
        day: 2,
        title: "Bilgi ve Rezervasyon",
        hideDayLabel: true,
        description:
          "Detaylı bilgi ve rezervasyon: 0507 988 54 14. Adres: Bahçelievler Mahallesi Demirciler Sokak, 54100 Serdivan/Sakarya. Kayıt esnasında tur fiyatının %50'si kapora olarak alınır."
      }
    ],
    hotel: {
      name: "Günübirlik Tur",
      stars: 0,
      description: "Bu program günübirliktir, otel konaklaması bulunmamaktadır.",
      image: "/tours/safranbolu/safranbolu-1.png"
    }
  }
];
