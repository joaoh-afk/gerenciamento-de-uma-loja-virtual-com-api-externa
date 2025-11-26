let productsData = [];

const productForm = document.getElementById('productForm');
const productsListEl = document.getElementById('productsList');


async function fetchProducts() {
    try {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        productsData = data.products;
        renderProducts();
    } catch (error) {
        console.error('Erro:', error);
        productsListEl.innerHTML = '<p>Erro ao carregar produtos.</p>';
    }
}


function renderProducts() {
    productsListEl.innerHTML = '';

    productsData.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        
        
        const imgUrl = product.thumbnail || 'https://via.placeholder.com/150';

        card.innerHTML = `
            <img src="${imgUrl}" alt="${product.title}" class="product-img">
            <h3>${product.title}</h3>
            <p><strong>Marca:</strong> ${product.brand}</p>
            <p><strong>Cat:</strong> ${product.category}</p>
            <p><strong>Preço:</strong> $${product.price}</p>
            <p style="font-size: 0.9em; color: #666;">${product.description}</p>
            <button class="delete-btn" onclick="removeProduct(${index})">Remover</button>
        `;
        productsListEl.appendChild(card);
    });
}


productForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const brand = document.getElementById('brand').value.trim();
    const category = document.getElementById('category').value.trim();
    const price = parseFloat(document.getElementById('price').value);
    const thumbnail = document.getElementById('thumbnail').value.trim();

    
    if (title.length < 3 || title.length > 50) return alert("Título deve ter 3-50 caracteres.");
    if (description.length < 3 || description.length > 50) return alert("Descrição deve ter 3-50 caracteres.");
    if (brand.length < 3 || brand.length > 50) return alert("Marca deve ter 3-50 caracteres.");
    if (category.length < 3 || category.length > 50) return alert("Categoria deve ter 3-50 caracteres.");

    
    if (isNaN(price) || price <= 0) {
        alert("O preço deve ser um valor positivo.");
        return;
    }

    const newProduct = {
        title,
        description,
        brand,
        category,
        price,
        thumbnail
    };

    
    productsData.unshift(newProduct);
    renderProducts();
    productForm.reset();
    alert("Produto adicionado!");
});


window.removeProduct = function(index) {
    if (confirm("Remover este produto?")) {
        productsData.splice(index, 1);
        renderProducts();
    }
};

fetchProducts();