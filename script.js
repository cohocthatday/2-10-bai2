const products = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Tablet", price: 600 }
];

function getProductById(id) {
  return products.find(product => product.id === id);
}
console.log("Sản phẩm có id = 1:", getProductById(1));
console.log("Sản phẩm có id = 2:", getProductById(2));
console.log("Sản phẩm có id = 3:", getProductById(3));

function getTotalPrice() {
  return products.reduce((total, product) => total + product.price, 0);
}

products.push({ id: 4, name: "Headphone", price: 200 });
console.log("Sản phẩm có id = 4:", getProductById(4));

const expensiveProducts = products
  .filter(product => product.price > 700)
  .map(product => product.name);

console.log("Tổng giá của tất cả sản phẩm:", getTotalPrice());
console.log("Danh sách sản phẩm giá > 700:", expensiveProducts);
