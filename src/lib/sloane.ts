export type Garment={id:string;name:string;category:string;price:number;color:string;hex:string;description:string;size:string[]};
const sizes=["XS","S","M","L","XL"];
export const garments:Garment[]=[
{id:"tee",name:"Everyday crew tee",category:"Tops",price:29.95,color:"White",hex:"#f9f9f3",description:"An easy everyday crew-neck tee, styled with denim.",size:sizes},
{id:"blacktee",name:"Relaxed crew tee",category:"Tops",price:29.95,color:"Black",hex:"#292929",description:"A relaxed black tee for everyday layering.",size:sizes},
{id:"denim",name:"Straight leg jean",category:"Bottoms",price:69.95,color:"Blue",hex:"#60789a",description:"Classic blue denim with an easy straight silhouette.",size:["XS","S","M","L"]},
{id:"blazer",name:"Everyday blazer",category:"Jackets",price:109.95,color:"Beige",hex:"#cbbca5",description:"A light neutral blazer that works with casual and tailored outfits.",size:sizes},
{id:"knit",name:"Soft knit jumper",category:"Tops",price:59.95,color:"Beige",hex:"#bba78b",description:"A textured neutral knit with an easy fit.",size:sizes},
{id:"whiteblouse",name:"Relaxed button shirt",category:"Tops",price:49.95,color:"White",hex:"#f3f1eb",description:"A crisp white button-through shirt with a relaxed silhouette.",size:sizes},
{id:"trousers",name:"Wide leg tailored pant",category:"Bottoms",price:79.95,color:"Beige",hex:"#c3b5a0",description:"A tailored wide-leg silhouette in an understated neutral tone.",size:["S","M","L","XL"]},
{id:"denimjacket",name:"Classic denim jacket",category:"Jackets",price:89.95,color:"Blue",hex:"#6584a1",description:"An everyday blue denim jacket, ideal for layering.",size:["XS","S","M","L"]},
{id:"dress",name:"Long sleeve day dress",category:"Dresses",price:89.95,color:"Beige",hex:"#cfc0aa",description:"A neutral long-sleeve dress with a clean, versatile silhouette.",size:sizes},
{id:"evening",name:"Sleeveless black dress",category:"Dresses",price:79.95,color:"Black",hex:"#242424",description:"A simple black dress that moves easily from day to evening.",size:["XS","S","M","L"]},
{id:"coat",name:"Tailored studio coat",category:"Jackets",price:149.95,color:"Beige",hex:"#a5927c",description:"Structured neutral outerwear for cooler days.",size:sizes},
{id:"shirt",name:"The white classic shirt",category:"Tops",price:49.95,color:"White",hex:"#f6f3ef",description:"A clean white tailored shirt for a versatile wardrobe.",size:sizes},
];
export const categories=["All clothing","Tops","Bottoms","Dresses","Jackets"];
export const colors=["White","Black","Blue","Beige"];
export const allSizes=sizes;
export const money=(n:number)=>new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"}).format(n);
export const shopBase="/samples/atelier-sloane";
export const collectionUrl=(category:string)=>shopBase+"/collections"+(category==="All clothing"?"":"?category="+encodeURIComponent(category));
