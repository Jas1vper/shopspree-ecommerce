// Function to get and display products on shopspree.html
function getProduct() {
    var request = new XMLHttpRequest();
    request.open("GET", "https://siq7nyg2h5.execute-api.us-east-1.amazonaws.com/product", true);

    request.onload = function() {
        if (request.status >= 200 && request.status < 400) {
            var response = JSON.parse(request.responseText);
            var html = "";

            for (var i = 0; i < response.length; i++) {
                html += '<div class="product-item" data-product-id="' + response[i].product_id + '">' +
                            '<img src="' + response[i].image + '" alt="' + response[i].name + '">' +
                            '<h3>' + response[i].name + '</h3>' +
                            '<p>' + response[i].description + '</p>' +
                            '<p>$' + response[i].price.toFixed(2) + '</p>' +
                            '<a href="update_product.html?product_id=' + response[i].product_id + '">Edit</a>' +
                            '<button onclick="confirmDelete(\'' + response[i].product_id + '\')">Delete</button>' +
                        '</div>';
            }

            document.getElementById("productList").innerHTML = html;

            // Search functionality
            document.getElementById('searchInput').addEventListener('input', function(event) {
                const searchTerm = event.target.value.toLowerCase();
                const productItems = document.querySelectorAll('.product-item');

                productItems.forEach(item => {
                    const productName = item.querySelector('h3').textContent.toLowerCase();
                    if (productName.includes(searchTerm)) {
                        item.style.display = '';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });

        } else {
            console.error("Failed to fetch data from the API");
        }
    };

    request.onerror = function() {
        console.error("Request failed");
    };

    request.send();
}

// Function to delete a product
function confirmDelete(productId) {
    if (confirm("Are you sure you want to delete this product?")) {
        deleteProduct(productId);
    }
}

function deleteProduct(productId) {
    var request = new XMLHttpRequest();
    request.open("DELETE", "https://siq7nyg2h5.execute-api.us-east-1.amazonaws.com/product/" + productId, true);

    request.onload = function() {
        if (request.status >= 200 && request.status < 400) {
            alert("Product deleted successfully!");
            document.querySelector('.product-item[data-product-id="' + productId + '"]').remove();
        } else {
            console.error("Failed to delete the product");
        }
    };

    request.onerror = function() {
        console.error("Request failed");
    };

    request.send();
}

// Function to fetch product details for update
function getProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('product_id');
    if (!productId) {
        alert('Product ID is missing');
        return;
    }

    const request = new XMLHttpRequest();
    request.open('GET', `https://siq7nyg2h5.execute-api.us-east-1.amazonaws.com/product/${productId}`, true);

    request.onload = function() {
        if (request.status >= 200 && request.status < 400) {
            const product = JSON.parse(request.responseText);
            document.getElementById('productId').value = product.product_id;
            document.getElementById('productName').value = product.name;
            document.getElementById('productDescription').value = product.description;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productImage').value = product.image;
        } else {
            console.error('Failed to fetch product details');
        }
    };

    request.onerror = function() {
        console.error('Request failed');
    };

    request.send();
}

// Function to update product
function updateProduct(event) {
    event.preventDefault();

    const productId = document.getElementById('productId').value;
    const name = document.getElementById('productName').value;
    const description = document.getElementById('productDescription').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const image = document.getElementById('productImage').value;

    const data = {
        name: name,
        description: description,
        price: price,
        image: image
    };

    const request = new XMLHttpRequest();
    request.open('PUT', `https://siq7nyg2h5.execute-api.us-east-1.amazonaws.com/product/${productId}`, true);
    request.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');

    request.onload = function() {
        if (request.status >= 200 && request.status < 400) {
            alert('Product updated successfully');
            window.location.href = 'shopspree.html';
        } else {
            console.error('Failed to update product');
        }
    };

    request.onerror = function() {
        console.error('Request failed');
    };

    request.send(JSON.stringify(data));
}

// Function to add a product
function addProductData() {
    // Retrieve input values from form fields
    var name = document.getElementById('name').value;
    var image = document.getElementById('image').value;
    var description = document.getElementById('description').value;     q
    var price = document.getElementById('price').value;

    // Check if any field is empty
    if (!name || !image || !description || !price) {
        alert("You must fill out all fields.");
        return; // Stop further execution
    }

    // Create a new object to store the product data
    var product = {
        name: name,
        image: image,
        description: description,
        price: price
    };

    // Send request to add product
    var request = new XMLHttpRequest();
    request.open("POST", "https://siq7nyg2h5.execute-api.us-east-1.amazonaws.com/product", true);
    request.setRequestHeader("Content-Type", "application/json");

    // Define the onload callback function to handle the response from the server
    request.onload = function() {
        if (request.status >= 200 && request.status < 300) {
            alert("Product added successfully!");
            // Redirect to homepage after successful addition
            window.location.href = "shopspree.html";
        } else {
            alert("Failed to add product: " + request.statusText);
        }
    };

    // Define the onerror callback function to handle network errors
    request.onerror = function() {
        alert("Network error. Please check your connection and try again.");
    };

    request.send(JSON.stringify(product));
}

// Function to handle logout
function handleLogout() {
    sessionStorage.removeItem('loggedIn'); // Clear login state
    window.location.href = 'login.html';
}

// Initialization based on page context
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('shopspree.html')) {
        if (sessionStorage.getItem('loggedIn') !== 'true') {
            window.location.href = 'login.html';
        } else {
            getProduct(); // Fetch and display all products
            document.querySelector('.logout').addEventListener('click', handleLogout);
        }
    } else if (window.location.pathname.includes('update_product.html')) {
        getProductDetails();
        document.getElementById('updateProductForm').addEventListener('submit', updateProduct);
    } else if (window.location.pathname.includes('add_product.html')) {
        document.querySelector('button[type="button"]').addEventListener('click', addProductData);
    }
});
