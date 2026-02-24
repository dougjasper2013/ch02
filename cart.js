function addtoCart(productId, quantity = 1) {
  const product = {
    id: productId,
    qty: quantity
  };
  console.log(product);
}

addtoCart("BBL101", 5);
