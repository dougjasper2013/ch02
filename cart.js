function addtoCart(productId, quantity = 1) {
  const product = {
    id: productId,
    qty: quantity
  };
  console.log(product);
}

addtoCart("BBL101", 5);
addtoCart("BBL102");

function addProduct(name, ...categories) {
  const product = {
    name,
    categories: categories.join(',')
  };
  console.log(product);
}

addProduct('Keyboard', 'Computing', 'Input', 'Peripherals');

const discount = (price) => {
  return (price / 100) * 10 ; 
};

console.log(discount(200));

function createProduct(name) {
  this.name = name;
  this.getName = function() {
    setTimeout(() => {
  console.log('Product name is:', this.name);
});
  }
}

const product = new createProduct('Monitor');
product.getName();