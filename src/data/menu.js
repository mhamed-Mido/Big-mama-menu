import PizzaImage from "../assets/pizza.png";
import BurgerImage from "../assets/burger.png";
import ShawarmaImage from "../assets/shawarma.png";
import TacosImage from "../assets/tacos.png";



const menu = [
  {
    id: 1,
    name: "Pizza",
    image: PizzaImage,
    items: [
      {
        id: 1,
        name: "Marguerite",
        description: "Tomate, Fromage",
        price: 
        {
            
            Normal:400,
            méga:1200
        }
      },
      {
        id: 2,
        name: "Napolitaine",
        description: "Tomate, Cȃpre, Anchois, Poivron, Fromage",
        price: 
        {
            normal:500, 
            méga:1400
        }
      },
      {
        id: 3,
        name: "Spécial Poulet",
        description: "Tomate, Poulet, Fromage",
        price: 
        {
            normal:600, 
            méga:1700
        }
      },
      {
        id: 4,
        name: "Spécial Viande",
        description: "Tomate, Viande, Fromage",
        price: 
        {
            normal:600, 
            méga:1700
        }
      },
      {
        id: 5,
        name: "Isabelle",
        description: "Tomate, Thon, Fromage",
        price: 
        {
            normal:600, 
            méga:1700
        }
      },
      {
        id: 6,
        name: "Végétarienne",
        description: "Tomate, Champignon, Poivron, Oignon, Aubergine, Maïs, Fromage",
        price: 
        {
            normal:650, 
            méga:1700
        }
      },
      {
        id: 7,
        name: "Pepperoni",
        description: "Tomate, Saucisse, Peppironi, Fromage",
        price: 
        {
            normal:700, 
            méga:1900
        }
      },
      {
        id: 8,
        name: "Vénitienne",
        description: "Crème Fraiche, Poulet , camembert, Fromage",
        price: 
        {
            normal:700, 
            méga:1900
        }
      },
      {
        id: 9,
        name: "Fumato",
        description: "Crème Fraiche, Poulet Fumé, camembert, Fromage",
        price: 
        {
            normal:700, 
            méga:1900
        }
      },
      {
        id: 10,
        name: "Orientale",
        description: "Tomate, Chompignon, Poulet, Viande Hachée, Fromage",
        price: 
        {
            normal:800, 
            méga:2000
        }
      },
      {
        id: 11,
        name: "Fermière",
        description: "Crème Fraiche, Poulet, Campignon, Viande, Fromage",
        price: 
        {
            normal:800, 
            méga:2000
        }
      },

    ]
  },
  {
    id: 2,
    name: "Burgers",
    image: BurgerImage,
    items: [
      {
        id: 1,
        name: "Tartare",
        description: "100g Steack Haché, Salade, Tomate, Gouda, Oignons Cru, Sauce Tartare",
        price: 
        {
            medium:350,
        }
      },
      {
        id: 2,
        name: "Classic",
        description: "100g Steack Haché, Salade, Tomate, Gouda, Sauce Tartare",
        price: 
        {
            medium:350,
        }
      },
      {
        id: 3,
        name: "Foreste",
        description: "100g Steack Haché, Salade mpignon, Oignon Caramélisé",
        price: 
        {
            medium:350,
        }
      },
      {
        id: 4,
        name: "Le BBQ",
        description: "100g Steack Haché, Salade, Tomate, Gouda, Sauce Barbecue",
        price: 
        {
            medium:350,
        }
      },
      {
        id: 5,
        name: "Orientale",
        description: "100g Steack Haché, Salade, Tomate, Gouda, Sauce à L'ail ",
        price: 
        {
            medium:350,
        }
      },
      {
        id: 6,
        name: "Chicken",
        description: "Poulet Haché, Salade, Tomate, Fromage, Sauce Curry ",
        price: 
        {
            medium:350,
        }
      },
    ]
  },
  {
    id: 3,
    name: "Sandwiche" ,
    image: ShawarmaImage,
    items: [
      {
        id: 1,
        name: "Chawarma avec Kiri",
        description: " ",
        price: 
        {
            normal:350,
            big:600
        }
      },
      {
        id: 2,
        name: "Chiche Taouk",
        description: " ",
        price: 
        {
            normal:350,
            big:600
        }
      },
      {
        id: 3,
        name: "Kebab",
        description: " ",
        price: 
        {
            normal:350,
            big:600
        }
      },
      {
        id: 4,
        name: "Fajitas",
        description: " ",
        price: 
        {
            normal:350,
            big:600
        }
      },
    ]
  },
  {
    id: 4,
    name: "Tacos",
    image: TacosImage,
    items: [
      {
        id: 1,
        name: "Poulet",
        description: " ",
        price: 
        {
            M:500,
            L:700,
            XL:1000,
            Giga:3000
        }
      },
      {
        id: 2,
        name: "Chawarma",
        description: " ",
        price: 
        {
            M:500,
            L:700,
            XL:1000,
            Giga:3000
        }
      },
      {
        id: 3,
        name: "Crispy",
        description: " ",
        price: 
        {
            M:550,
            L:700,
            XL:1000,
            Giga:3500
        }
      },
      {
        id: 4,
        name: "Viande",
        description: " ",
        price: 
        {
            M:650,
            L:850,
            XL:1100,
            Giga:3500
        }
      },
      {
        id: 5,
        name: "Mixte",
        description: " ",
        price: 
        {
            M:650,
            L:850,
            XL:1100,
            Giga:3500
        }
      },
    ]
  }
];

export default menu;