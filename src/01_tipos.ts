// Tipos fundamentales
const productName: string = "Razer DeathStalker V2 Pro";
const productPrice: number = 249.99;

console.log(`Producto: ${productName}, Precio: $${productPrice}`);

// Tipo Union
let productId: string | number;

productId = 777; // Prueba con numero
console.log(`ID (number): ${productId}`);

productId = "ABC-777"; // Prueba con string
console.log(`ID (string): ${productId}`);

// Interfaz Basica
interface Product {
  id?: string | number;
  name: string;
  price: number;
}

const myProduct: Product = {
  id: "PROD-101",
  name: "Razer Basilisk V3 Pro",
  price: 159.0,
};

console.log("Objeto myProduct:", myProduct);
