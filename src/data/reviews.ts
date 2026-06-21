import { Review } from "../types";

export const reviews: Review[] = [
  {
    id: "rev-1",
    author: "Ahmet Hakan Kırbaş",
    rating: 5,
    date: "2 Gün Önce",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
    comment: "Eskişehir turunda Sazova Park ve Porsuk Çayı günü çok keyifli geçti. Program akıcıydı, rehberimiz çok ilgiliydi ve fotoğraf molaları tam yerindeydi. Ailece çok memnun kaldık.",
    tourName: "Eskişehir Turu",
    verified: true
  },
  {
    id: "rev-2",
    author: "Zeynep Nilüfer Kaya",
    rating: 5,
    date: "1 Hafta Önce",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    comment: "İstanbul turunda Beylerbeyi Sarayı ve Kız Kulesi rotası tam istediğimiz gibiydi. Fotoğraflar afişteki kadar güzel olmasa da gerçek manzara daha da etkileyiciydi.",
    tourName: "İstanbul Turu",
    verified: true
  },
  {
    id: "rev-3",
    author: "Murat Can Yıldız",
    rating: 5,
    date: "2 Hafta Önce",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150",
    comment: "İstanbul Adalar turunda vapur geçişi, ada sokakları ve Büyükada havası çok güzeldi. Rehberimiz akışı iyi yönetti, gün bir anda bitti.",
    tourName: "İstanbul Adalar Turu",
    verified: true
  },
  {
    id: "rev-4",
    author: "Ahu Şenel",
    rating: 5,
    date: "1 Ay Önce",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150",
    comment: "Karadeniz programında Ayder, Batum ve Uzungöl çok dolu dolu geçti. Konaklamalar rahattı, özellikle sabah manzaraları unutulmazdı. Hatice Hanım süreci çok yakından takip etti.",
    tourName: "Karadeniz Programı",
    verified: true
  }
];
