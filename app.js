
const productsContainer = document.querySelector('.products');
const cartItems = [];
let filtered = [...products];

const initalizeStore = () => {
    renderFilters();
    renderProducts(products);

    const openCart = document.querySelector('.cart');
    openCart.addEventListener('click', () => {
        document.querySelector('.cart-container').classList.remove('hide');
        document.querySelector('.cart-container').classList.add('show');
    });

    const closeCart = document.querySelector('.close-cart-btn');
    closeCart.addEventListener('click', () => {
        document.querySelector('.cart-container').classList.remove('show');
        document.querySelector('.cart-container').classList.add('hide');
    });

    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');

    categoryFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
}

const renderProducts = (list = products) => {
    productsContainer.innerHTML = '';
    list.map(product => {
        productsContainer.innerHTML += `<div class="product">
        <div class="main-image">
        <img
        src="${product.mainImage}"
        alt=""
        />
        </div>
        <div class="variants">
        ${product.variants.map((v, i) => {
            return `<div class="image ${i === 0 ? "active" : ""}">
            <img src="${v}" data-variant="${v}" alt="">
            </div>`
        }).join("")}
        </div>
            <h3 class="product-name">${product.name}</h3>
            <p class="category">${product.category}</p>
            <p class="price">${product.price}</p>
            <button class="add-to-bag">
                <i class="fa-solid fa-bag-shopping"></i>Add to Bag
            </button>
        </div>`
    });
    productEvents();
}

const renderCart = () => {
    const cartItemsContainer = document.querySelector('.cart-items');
    const totalItems = document.querySelector('.total-items');
    const totalCheckoutItems = document.querySelector('.total-checkout-items');
    const totalEl = document.querySelector('.total');
    const cartCount = document.querySelector('.cart-count');
    totalItems.textContent = `${cartItems.length} item (s)`;
    totalCheckoutItems.textContent = `${cartItems.length} item (s)`;
    cartCount.textContent = cartItems.length;

    let total = 0;

    cartItemsContainer.innerHTML = '';

    cartItems.forEach(item => {
        total += parseFloat(item.price.replace('$', '')) * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
        <img class="cart-product-image" src="${item.mainImage}" >
        <div class="cart-product-details">
            <h4>${item.category}</h4>
            <p>${item.name}</p>
        </div>
        <div class="quantity-controller">
            <div class="decrease"><i class="fa-solid fa-minus"></i></div>
            <span>${item.quantity}</span>
            <div class="increase"><i class="fa-solid fa-plus"></i></div>
        </div>
        <p>${item.price}</p>
        <div class="remove-btn"><i class="fa-solid fa-trash-can"></i></div>
        `;
        cartItemsContainer.appendChild(cartItem);

        const decreaseBtn = cartItem.querySelector('.decrease');
        const increaseBtn = cartItem.querySelector('.increase');
        const removeBtn = cartItem.querySelector('.remove-btn');

        decreaseBtn.addEventListener('click', () => {
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                cartItems.splice(cartItems.indexOf(item), 1);
            }
            renderCart();
        });
        increaseBtn.addEventListener('click', () => {
            item.quantity++;
            renderCart();
        });
        removeBtn.addEventListener('click', () => {
            cartItems.splice(cartItems.indexOf(item), 1);
            renderCart();
        });

    });
    totalEl.textContent = `$ ${total.toFixed(2)}`;

}


const productEvents = () =>{

    const productsList = document.querySelectorAll('.product');
    productsList.forEach(product => {
        const mainImg = product.querySelector('.main-image img');
        const variantImages = product.querySelectorAll('.variants .image img');

        variantImages.forEach(img => {
            img.addEventListener('mouseover', () => {
                mainImg.src = img.dataset.variant;

                document.querySelectorAll('.image').forEach(div => {
                    div.classList.remove("active");
                });

                img.parentElement.classList.add("active");

            });

        });
    });
    
    const addToBag = document.querySelectorAll('.add-to-bag');
    addToBag.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const product = filtered[index];
            const existing = cartItems.find(item => item.name === product.name);
            if (existing) {
                product.quantity++;
            } else {
                product.quantity = 1;
                cartItems.push(product);
            }
            renderCart();
        })
    });
}



const renderFilters = () => {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    
    categoryFilter.innerHTML += getUniqueCategories().map(cat => `<option value="${cat}">${cat}</option>`).join("");
    
    priceFilter.innerHTML += getPriceRanges().map(price => `<option value="${price.value}">${price.label}</option>`).join("");
    
    
}

const getUniqueCategories = () => {
    const categories = products.map(product => product.category);
    return ['All', ...new Set(categories)];
}

const getPriceRanges = () => {
    return [
        { label: 'All', value: 'all' },
        { label: 'Below $50', value: 'low' },
        { label: '$50 - $100', value: 'medium' },
        { label: 'Above $100', value: 'high' }
    ]
}

const applyFilters = () => {
    const categoryValue = document.getElementById('categoryFilter').value;
    const priceValue = document.getElementById('priceFilter').value;

    filtered = [...products];
    if (categoryValue !== 'All') {
        filtered = filtered.filter(p => p.category === categoryValue);
    }
    
    if (priceValue === 'all') { }
    if (priceValue === 'low') {
        filtered = filtered.filter(p => Number(p.price.replace('$', '')) < 50);
    } else if (priceValue === 'medium') {
        filtered = filtered.filter(p => {
            const price = Number(p.price.replace('$', ''));
            return price >= 50 && price <= 100;
        });
    } else if (priceValue === 'high') {
        filtered = filtered.filter(p => Number(p.price.replace('$', '')) > 100)
    }
    renderProducts(filtered);
}

window.addEventListener('DOMContentLoaded', initalizeStore);