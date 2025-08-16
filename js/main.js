var productNameInput = document.getElementById('productNameInput');
var productPriceInput = document.getElementById('productPriceInput');
var productCategoryInput = document.getElementById('productCategoryInput');
var productDescInput = document.getElementById('productDescInput');
var tableBody = document.getElementById('tableBody');
var mainButton = document.getElementById("maiButton");
var productsContainer = [];

if (localStorage.getItem("allproduct") == null) {
    productsContainer = [];
} else {
    productsContainer = JSON.parse(localStorage.getItem("allproduct"));
    displayProducts(productsContainer);
}
var indexUpdate;

function addProduct() {
    if (
        productNameInput.value.trim() === "" ||
        productPriceInput.value.trim() === "" ||
        productCategoryInput.value.trim() === "" ||
        productDescInput.value.trim() === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    var myProduct = {
        name: productNameInput.value,
        price: Number(productPriceInput.value),
        category: productCategoryInput.value,
        desc: productDescInput.value,
    };

    if (mainButton.innerHTML === "update Product") {
        productsContainer.splice(indexUpdate, 1, myProduct);
        mainButton.innerHTML = "add Product";
    } else {
        productsContainer.push(myProduct);
    }

    localStorage.setItem("allproduct", JSON.stringify(productsContainer));
    displayProducts(productsContainer);
    clearForm();
}

function displayProducts(productList) {
    var container = "";
    for (var i = 0; i < productList.length; i++) {
        container += `<tr>
            <td>${i + 1}</td>
            <td>${productList[i].name}</td>
            <td>${productList[i].price}</td>
            <td>${productList[i].category}</td>
            <td>${productList[i].desc}</td>
            <td><button onclick="updateProduct(${i})" class="btn btn-sm btn-outline-warning">Update</button></td>
            <td><button onclick="deleteProduct(${i})" class="btn btn-sm btn-outline-danger">Delete</button></td>
        </tr>`;
    }
    tableBody.innerHTML = container;
}

function clearForm() {
    productNameInput.value = "";
    productPriceInput.value = "";
    productCategoryInput.value = "";
    productDescInput.value = "";
}

function deleteProduct(index) {
    productsContainer.splice(index, 1);
    localStorage.setItem("allproduct", JSON.stringify(productsContainer));
    displayProducts(productsContainer);
}

function searchProduct(term) {
    var arraySearch = [];
    for (var i = 0; i < productsContainer.length; i++) {
        if (productsContainer[i].name.toLowerCase().includes(term.toLowerCase())) {
            arraySearch.push(productsContainer[i]);
        }
    }
    displayProducts(arraySearch);
}

function updateProduct(indexUP) {
    productNameInput.value = productsContainer[indexUP].name;
    productPriceInput.value = productsContainer[indexUP].price;
    productCategoryInput.value = productsContainer[indexUP].category;
    productDescInput.value = productsContainer[indexUP].desc;
    mainButton.innerHTML = "update Product";
    indexUpdate = indexUP;
}
