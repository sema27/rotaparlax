import { Destination } from "../types";

export const destinations: Destination[] = [
  {
    id: "dest-esk",
    name: "Eskişehir",
    tourCount: 1,
    image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Sazova_Park.jpg",
    description: "Sazova Parkı, Odunpazarı, Balmumu Müzesi, Devrim Arabası ve Porsuk Çayı ile günübirlik şehir keşfi.",
    slug: "Eskişehir"
  },
  {
    id: "dest-ist",
    name: "İstanbul",
    tourCount: 1,
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Beylerbeyi_Palace_%28cropped%29.jpg",
    description: "Beylerbeyi Sarayı, Çamlıca Camii, Kız Kulesi ve İslam Medeniyetleri Müzesi rotası.",
    slug: "İstanbul"
  },
  {
    id: "dest-ada",
    name: "İstanbul Adalar",
    tourCount: 1,
    image: "/tours/adalar/adalar-1.jpeg",
    description: "Büyükada ve Heybeliada duraklı, vapur geçiş ücretleri dahil günübirlik ada turu.",
    slug: "Adalar"
  },
  {
    id: "dest-kar",
    name: "Karadeniz",
    tourCount: 1,
    image: "/tours/karadeniz/karadeniz-1.png",
    description: "Ayder, Zilkale, Batum, Uzungöl, Sümela, Samsun ve Amasya duraklı 4 gece konaklamalı program.",
    slug: "Karadeniz"
  }
];
