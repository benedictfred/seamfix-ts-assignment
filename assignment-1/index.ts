import type { NavUrl } from "./url.interface";

const navUrlContent: NavUrl[] = [
  {
    baseRouteName: "Laces",
    baseRoutePath: "https://www.empiretextiles.com/products/laces/",
    subRoutes: [
      {
        name: "Premium Voile Laces",
        path: "https://www.empiretextiles.com/products/laces/premium-voile-laces/",
      },
      {
        name: "French / Organza Laces",
        path: "https://www.empiretextiles.com/products/laces/frenchorganza-laces/",
      },
    ],
  },
  {
    baseRouteName: "Wax Prints",
    baseRoutePath: "https://www.empiretextiles.com/products/wax-prints/",
    subRoutes: [
      {
        name: "Mitex Holland",
        path: "https://www.empiretextiles.com/products/wax-prints/mitex-holland/",
      },
      {
        name: "Mitex Holland Gold Wax",
        path: "https://www.empiretextiles.com/products/wax-prints/mitex-holland-gold-wax/",
      },
    ],
  },
  {
    baseRouteName: "Shoes and Bags",
    baseRoutePath: "https://www.empiretextiles.com/products/shoes-and-bags/",
    subRoutes: [
      {
        name: "Enzo di Roma",
        path: "https://www.empiretextiles.com/products/shoes-and-bags/enzo-diroma/",
      },
      {
        name: "Bellisimo",
        path: "https://www.empiretextiles.com/products/shoes-and-bags/bellissimo/",
      },
    ],
  },
];

console.log("=== Assignment 1 ===");
console.log(navUrlContent);
