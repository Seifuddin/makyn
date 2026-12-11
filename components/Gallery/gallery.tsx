
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const galleryImages = [
  {
    src: "/images/Makynco/IMG-20261018-WA0042(1).jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0038.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0000.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0037.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0036.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0034.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0033.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0032.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0030.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0028.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0027.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0026.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0025.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0024.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0023.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0022.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0020.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0019.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0018.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0017.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0016.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0015.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0014.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0013.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0012.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0011.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0010.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0006.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0005.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0004.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },

  {
    src: "/images/Makyncom/IMG-20261210-WA0003.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0002.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makyncom/IMG-20261210-WA0001.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },




  {
    src: "/images/makyn/IMG_20260622_175627_897.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20260623_081821_506~2.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20260626_104623_454~2.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20260725_112308_706.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20260912_101424_064~2.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20260912_101728_429~2.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20260912_101815_403~2.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20260912_101818_989~2.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20260912_101853_617~2.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20261029_115509_734.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20261029_115511_034.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG_20261029_115528_547.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20260820-WA0011.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261018-WA0044.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0001.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0002.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0003.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0004.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0005.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0006.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0007.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0008.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0009.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0010.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/makyn/IMG-20261114-WA0011.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0000.jpg",
    title: "Modern Architecture",
    category: "Residential",
    description: "Modern architectural design and execution.",
    shape: "wide",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0001.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0002.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0003.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0006.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0007.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0008.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0009.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0010.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0012.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0014.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0015.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0016.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0018.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0019.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0021.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0023.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0024.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0028.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0032.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0033.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0034.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0036.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0037.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0038.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0039.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0040.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0041.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0042.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0044.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0045.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0046.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0047.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0048.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0049.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0050.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0053.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0054.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0056.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0057.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0070.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0071.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/Makynco/IMG-20261113-WA0058.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },


  {
    src: "/images/gallery/1793082410914.jpg",
    title: "Building Construction",
    category: "Construction",
    description: "Quality construction from foundation to completion.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1790877338234.jpg",
    title: "Modern Architecture",
    category: "Residential",
    description: "Modern architectural design and execution.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1790877345684.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1790877649370.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792942780965.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1792942891497.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1790877638037.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792942897763.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },


  {
    src: "/images/gallery/1792943151112.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944510852.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792943026276.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1792944439922.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1792944448154.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944515390.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },


  {
    src: "/images/gallery/1792944507845.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944498714.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944496070.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1792944481975.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1792944478917.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944520129.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },


  {
    src: "/images/gallery/1792944530385.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944533316.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944544576.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1792944554949.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1792944582829.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944579177.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },



   {
    src: "/images/gallery/1792944575920.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944559261.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944556558.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1792944605505.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1792944614701.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944621279.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },

  {
    src: "/images/gallery/1792944674211.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944671536.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944654030.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1792944683008.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1792944695614.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944697985.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },



   {
    src: "/images/gallery/1793082166496.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944746098.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1792944726282.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1792944717480.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1792944711774.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1793082208100.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },


  {
    src: "/images/gallery/1793082213778.jpg",
    title: "Construction in Progress",
    category: "Development",
    description: "Carefully managed construction work.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1793082256044.jpg",
    title: "Interior Finishing",
    category: "Finishing",
    description: "Attention to detail in every finishing stage.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1793082263417.jpg",
    title: "Structural Development",
    category: "Construction",
    description: "Strong foundations and reliable workmanship.",
    shape: "wide",
  },
  {
    src: "/images/gallery/1793082339315.jpg",
    title: "Completed Project",
    category: "Architecture",
    description: "A finished space built with purpose.",
    shape: "tall",
  },
  {
    src: "/images/gallery/1793082333280.jpg",
    title: "Building Details",
    category: "Craftsmanship",
    description: "Precision and quality in every detail.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1793082317922.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },

  {
    src: "/images/gallery/1793082314175.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1793082296470.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },
  {
    src: "/images/gallery/1793082366069.jpg",
    title: "Our Work",
    category: "Development",
    description: "Another milestone in our construction journey.",
    shape: "normal",
  },
];


export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[number] | null
  >(null);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      className="bg-[#f7f5f0] px-4 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-7 flex flex-col justify-between gap-3 sm:mb-9 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-px w-7 bg-[#bd9143]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#bd9143]">
                Our Gallery
              </span>
            </div>

            <h2 className="text-3xl font-serif font-semibold tracking-tight text-[#172b3a] sm:text-4xl">
              A closer look at
              <span className="ml-2 font-normal italic text-[#bd9143]">
                our work.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-5 text-[#172b3a]/65 sm:text-sm">
            Explore our construction work, completed spaces and the
            craftsmanship behind every project.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {galleryImages.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelectedImage(item)}
              aria-label={`View ${item.title}`}
              className="group relative block w-full overflow-hidden bg-white text-left outline-none focus-visible:ring-2 focus-visible:ring-[#bd9143] focus-visible:ring-offset-2"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#172b3a]/10 sm:aspect-[5/4]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />

                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Image number */}
                <span className="absolute left-2.5 top-2.5 border border-white/30 bg-[#172b3a]/65 px-2 py-1 text-[8px] font-semibold tracking-widest text-white backdrop-blur-sm sm:left-3 sm:top-3">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* View icon */}
                <span className="absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#d5b16b] text-[#172b3a] transition-all duration-300 group-hover:scale-110 sm:bottom-3 sm:right-3 sm:h-8 sm:w-8">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-3.5 w-3.5"
                  >
                    <circle cx="11" cy="11" r="6.5" />
                    <path d="m16 16 4 4M11 8v6M8 11h6" />
                  </svg>
                </span>

                {/* Image category */}
                <span className="absolute bottom-3 left-3 hidden text-[9px] font-semibold uppercase tracking-[0.15em] text-white sm:block">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Signature */}
        <div className="mt-7 flex items-center gap-3">
          <span className="h-[2px] w-7 bg-[#bd9143]" />
          <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#172b3a]/45 sm:text-[9px]">
            MAKYN CONSTRUCTION COMPANY LIMITED
          </span>
          <span className="h-px flex-1 bg-[#172b3a]/10" />
        </div>
      </div>

      {/* Full-screen Image Preview */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101f2b]/95 p-3 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-2xl text-white transition-colors hover:bg-white hover:text-[#172b3a]"
          >
            &times;
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
          >
            <div className="relative h-[72vh] w-full">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#d5b16b]">
                {selectedImage.category}
              </p>

              <h3 className="mt-1 text-lg font-semibold text-white">
                {selectedImage.title}
              </h3>

              <p className="mt-1 text-sm text-white/60">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

