
var productNameInput = document.getElementById("productNameInput");
var productPriceInput = document.getElementById("productPriceInput");
var productCategoryInput = document.getElementById("productCategoryInput");
var productDescriptionInput = document.getElementById("productDescriptionInput");
var productImgeInput = document.getElementById("productImgeInput");
var searchInput = document.getElementById("serchInput");
var index;
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var productContainer;

// this condition to avoid productContainer == null >> not arry : so can't use push method

if (JSON.parse(localStorage.getItem("myProducts")) == null) {
  productContainer = [];

}
else {
  productContainer = JSON.parse(localStorage.getItem("myProducts"));
  displayProduct()
}


// this function to clear inputs after adding product
function clearForm() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "";
  productDescriptionInput.value = "";
  productImgeInput .value = "";
};

//this function to add products
function addProduct() {

  var product =
  {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescriptionInput.value,
    imge : `imges/${productImgeInput.files[0]?.name}`
  };

  productContainer.push(product)
  localStorage.setItem("myProducts", JSON.stringify(productContainer))
  displayProduct()
  clearForm()
  console.log(productContainer)
};

//this function to display product
function displayProduct() {
  var cardDesign = ``;

  for (var i = 0; i < productContainer.length; i++) {

    cardDesign += ` <div class="col-6 col-md-3 ">

            <div class="card border border-info p-2 mt-3 shadow ">
          <img src="${productContainer[i].imge}" class=" img-fluid w-75 m-auto " alt="">
          <div class="card-body">

          <div class="d-flex justify-content-center">
        <button type="button" class="btn btn-primary" disabled> ${productContainer[i].category} </button>
      </div>
             <div >
             <h5 class="card-title">${productContainer[i].name} </h5>
             <p class="card-text"> ${productContainer[i].description}</p>
             <h5 class="card-title text-success"> ${productContainer[i].price}EGP</h5>
          </div>
               
            <div class="d-flex justify-content-between ">
              <button onclick="setFormToUpdateProduct(${i})" class="btn btn-outline-warning"> Update </button>
              <button onclick="deleteProduct(${i})" class="btn btn-outline-danger"> Delete </button>
            </div>
          </div>
        </div>
        
      </div> `
  }


  document.getElementById("cardDesign").innerHTML = cardDesign;
};

// this function to delete product
function deleteProduct(productIndex) {
  productContainer.splice(productIndex, 1);
  localStorage.setItem("myProducts", JSON.stringify(productContainer));
  displayProduct()

}


//this function to search product with flag to show no result
function searchProduct() {
  var searchTerm = serchInput.value;
  var cardDesign = "";
  var found = false;

  for (var i = 0; i < productContainer.length; i++) {
    if (productContainer[i].name.toLowerCase().includes(searchTerm.toLowerCase()) || productContainer[i].category.toLowerCase().includes(searchTerm.toLowerCase())) 
      {
      found = true;

      cardDesign += `
        <div class="col-md-4">
          <div class="card border border-info p-2 mt-3 shadow product">
            <img src="${productContainer[i].imge}" class="img-fluid w-75 m-auto" alt="">
            <div class="card-body">
              <div class="d-flex justify-content-center">
                <button type="button" class="btn btn-primary" disabled>
                  ${productContainer[i].category}
                </button>
              </div>

              <div>
                <h5 class="card-title">${productContainer[i].name}</h5>
                <p class="card-text">${productContainer[i].description}</p>
                <h5 class="card-title text-success">${productContainer[i].price} EGP</h5>
              </div>

              <div class="d-flex justify-content-between">
                <button onclick="setFormToUpdateProduct(${i})" class="btn btn-outline-warning">Update</button>
                <button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  if (found) 
  {
    document.getElementById("cardDesign").innerHTML = cardDesign;
  }
   else 
  {
    document.getElementById("cardDesign").innerHTML = `
      <div class="col-12 text-center mt-4">
        <h3 class="text-danger">No Result</h3>
      </div>
    `;
  }
}

//this function to set form to update product product
function setFormToUpdateProduct(productIndex) {
  index = productIndex;
  addBtn.classList.add(`d-none`);
  updateBtn.classList.remove(`d-none`);
  productNameInput.value = productContainer[productIndex].name;
  productPriceInput.value = productContainer[productIndex].price;
  productCategoryInput.value = productContainer[productIndex].category;
  productDescriptionInput.value = productContainer[productIndex].description;

}


//this function to update product
function updateProduct()
 {
  addBtn.classList.remove(`d-none`);
  updateBtn.classList.add(`d-none`);
  productContainer[index].name = productNameInput.value;
  productContainer[index].price = productPriceInput.value;
  productContainer[index].category = productCategoryInput.value;
  productContainer[index].description = productDescriptionInput.value;
  productContainer[index].imge = `imges/${productImgeInput.files[0]?.name}`;
  localStorage.setItem("myProducts", JSON.stringify(productContainer));
  displayProduct()
  clearForm()

}







