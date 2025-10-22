let tableContent = '';
let totalProducts = [];
const productsTable = document.querySelector('#productsTable')

const goToProductDetails = (productId) => {  
    const selectedProduct = totalProducts.find(p => p.id === productId);
    localStorage.setItem('selectedProduct', JSON.stringify(selectedProduct));  
    window.location.href = `product-details.html? id=${productId}`
};

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(products =>{
        totalProducts = products;
        products.forEach(product => {
            tableContent += `<tr>
                <td><a href = "#" onclick = "goToProductDetails(${product.id})">${product.title}</td>
                <td>${product.price}</td>
                <td>
                    <img src = "${product.image}"
                    alt = "${product.title}"
                    width = "100"
                    height = "100">
                </td>
            </tr>`
        });
    console.log(tableContent);    
    productsTable.innerHTML = tableContent;
});