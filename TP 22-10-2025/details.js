const productDetailsElem = document.querySelector('#productDetails');
const selectedProduct = JSON.parse(localStorage.getItem('selectedProduct'));
productDetailsElem.textContent = JSON.stringify(selectedProduct, null, 2)
console.log(selectedProduct);