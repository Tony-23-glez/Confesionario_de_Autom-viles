

export type Product = {
    id: string;
    modelo: string;
    color:string;
    price: number;
    motor: string;
    imagen: any;
    rating: number;
    reviews: number;
    categoria: string;
};

export const categorias = ['ALL', 'Pickups', 'Deportivos', 'SUV todoterreno', 'Pickups SP', 'ELECTRIC'];

export const products: Product[] = [
    {
        id:"1",
        modelo: "Raptor",
        color:"Rojo",
        price: 50000,
        motor:"V8",
        imagen: require('../../assets/image/raptorRoja.jpeg'),
        rating:4.5,
        reviews:120,
        categoria:"Pickups"
    },
    {
        id:"2",
        modelo: "Raptor R",
        color: "Negro",
        price: 55000,
        motor:"V8",
        imagen:require('../../assets/image/RaptorRNegra.jpeg'),
        rating:4.7,
        reviews:150,
        categoria:"Pickups"
    },
    {
        id:"3",
        modelo: "Raptor High",
        color:"Verde",
        price: 52000,
        motor:"V8",
        imagen:require('../../assets/image/RaptorHight.jpeg'),
        rating:4.6,
        reviews:110,
        categoria:"Pickups"
    },
    {
        id:"4",
        modelo: "F-150",
        color:"Blanco",
        price: 45000,
        motor:"V6",
        imagen:require('../../assets/image/F-150-blanca.jpeg'),
        rating:4.2,
        reviews:95,
        categoria:"Pickups"
    },
    {
        id:"5",
        modelo: "F-150 XL",
        color:"Azul",
        price: 47000,
        motor:"V6",
        imagen:require('../../assets/image/F-150-XL.jpeg'),
        rating:4.3,
        reviews:80,
        categoria:"Pickups"
    },
    {
        id:"6",
        modelo: "F-150 Platinum",
        color:"Gris",
        price: 55000,
        motor:"V6",
        imagen:require('../../assets/image/F-150-platinum.jpeg'),
        rating:4.5,
        reviews:100,
        categoria:"Pickups"
    },
    {
        id:"7",
        modelo: "F-150 Tremor",
        color:"Gris",
        price: 48000,
        motor:"V6",
        imagen:require('../../assets/image/F-150-tremor.jpeg'),
        rating:4.4,
        reviews:90,
        categoria:"Pickups"
    },
    {
        id:"8",
        modelo: "Mustang SVT Cobra R",
        color:"Rojo",
        price: 65000,
        motor:"V8",
        imagen:require('../../assets/image/ford-mustang-svt-cobra.jpeg'),
        rating:4.8,
        reviews:130,
        categoria:"Deportivos"
    },
    {
        id:"9",
        modelo: "Mustang GT",
        color:"Negro",
        price: 50000,
        motor:"V8",
        imagen:require('../../assets/image/mustang-gt-negro.jpeg'),
        rating:4.5,
        reviews:110,
        categoria:"Deportivos"
    },
    {
        id:"10",
        modelo: "Mustang GT500",
        color:"Blanco",
        price: 60000,
        motor:"V8",
        imagen:require('../../assets/image/mustang-gt500-blanco.jpeg'),
        rating:4.7,
        reviews:125,
        categoria:"Deportivos"
    },
    {
        id:"11",
        modelo: "Bronco Raptor",
        color:"Verde",
        price: 55000,
        motor:"V6",
        imagen:require('../../assets/image/bronco-verde.jpeg'),
        rating:4.6,
        reviews:115,
        categoria:"SUV todoterreno"
    },
    {
        id:"12",
        modelo: "Super Duty F-250",
        color:"Azul",
        price: 60000,
        motor:"V8",
        imagen:require('../../assets/image/Super-Duty-F-250.jpeg'),
        rating:4.4,
        reviews:85,
        categoria:"Pickups SP"
    }, {
        id:"13",
        modelo: "Super Duty F-350",
        color:"Gris",
        price: 65000,
        motor:"V8",
        imagen:require('../../assets/image/Super-Duty-F-350.jpeg'),
        rating:4.5,
        reviews:90,
        categoria:"Pickups SP"
    },
    {
        id:"14",
        modelo: "Ford Puma Gen-E",
        color:"Amarillo",
        price: 40000,
        motor:"Eléctrico",
        imagen:require('../../assets/image/Ford-Puma-Gen-E.jpeg'),
        rating:4.3,
        reviews:70,
        categoria:"ELECTRIC"
    },
    {
        id:"15",
        modelo: "Ford Explorer Eléctrico",
        color:"Blanco",
        price: 45000,
        motor:"Eléctrico",
        imagen:require('../../assets/image/Ford-Explorer-Eléctrico.jpeg'),
        rating:4.4,
        reviews:80,
        categoria:"ELECTRIC"
    }
]