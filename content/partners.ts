import type { StaticImageData } from "next/image";
import lucky from "@/public/images/partners/lucky-supermarket.png";
import chipMong from "@/public/images/partners/chip-mong-retail.png";
import makro from "@/public/images/partners/makro.png";
import novotel from "@/public/images/partners/novotel.png";
import superDuper from "@/public/images/partners/super-duper.png";
import bgroceries from "@/public/images/partners/bgroceries.png";
import youpinmall from "@/public/images/partners/youpinmall.png";
import baytong from "@/public/images/partners/baytong-supermarket.png";
import tela from "@/public/images/partners/tela.png";
import phteahBaytong from "@/public/images/partners/phteah-baytong.png";
import deliveryHero from "@/public/images/partners/delivery-hero.png";
import seal from "@/public/images/partners/partner-seal-unidentified.png";

// TODO(client): confirm permission to show these partner logos publicly.
export const PARTNERS: { name: string; logo: StaticImageData }[] = [
  { name: "Lucky Supermarket", logo: lucky },
  { name: "Chip Mong Retail", logo: chipMong },
  { name: "Makro", logo: makro },
  { name: "Novotel Hotels & Resorts", logo: novotel },
  { name: "Super Duper", logo: superDuper },
  { name: "B'Groceries Hyperstore", logo: bgroceries },
  { name: "YouPinMall Supermarche", logo: youpinmall },
  { name: "Baytong Supermarket", logo: baytong },
  { name: "TELA", logo: tela },
  { name: "Phteah Baytong", logo: phteahBaytong },
  { name: "Delivery Hero", logo: deliveryHero },
  // TODO(client): name of the round pagoda seal partner.
  { name: "Partner seal", logo: seal },
];
