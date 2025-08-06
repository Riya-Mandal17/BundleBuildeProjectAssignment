
const products = [
  { image: "images/photo-1432149877166-f75d49000351.jpg", name: "Tie-Dye Lounge Set", price: 150 },
  { image: "images/photo-1515886657613-9f3515b0c78f.jpg", name: "Sunburst Tracksuit", price: 150 },
  { image: "images/photo-1529139574466-a303027c1d8b.jpg", name: "Retro Red Streetwear", price: 150 },
  { image: "images/photo-1588117260148-b47818741c74.jpg", name: "Urban Sportwear Combo", price: 150 },
  { image: "images/photo-1608748010899-18f300247112.jpg", name: "Oversized Knit & Coat", price: 150 },
  { image: "images/photo-1632149877166-f75d49000351.jpg", name: "Chic Monochrome Blazer", price: 150 }
];

const productList = document.getElementById("product-list");
const bundleItems = document.getElementById("bundle-items");
const progressBar = document.getElementById("bundle-progress");//progress bar
const discountAmount = document.getElementById("discount-amount");
const subtotalElement = document.getElementById("subtotal");
const proceedBtn = document.getElementById("proceed-btn");
const itemquentity = document.getElementById("qyt-controls");

let bundle = [];

function updateBundle() {
  bundleItems.innerHTML = "";
  let subtotal = 0;

  bundle.forEach(item => {
  const li = document.createElement("li");
  li.className = "lidiv"; // wrapper for image + details

  // Left column (image)
  const imgdiv = document.createElement("div");
  imgdiv.className = "picdiv";
  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;
  imgdiv.appendChild(img);
  li.appendChild(imgdiv);

  // Right column (details)
  const detailsdiv = document.createElement("div");
  detailsdiv.className = "detailsdiv";

  const name = document.createElement("div");
  name.className = "product-name";
  name.textContent = item.name;
  detailsdiv.appendChild(name);

  const price = document.createElement("div");
  price.className = "product-price";
  price.textContent = "$" + item.price.toFixed(2);
  detailsdiv.appendChild(price);

  const controlsDiv = document.createElement("div");
  controlsDiv.className = "quantity-controls";

  const decreaseBtn = document.createElement("button");
  decreaseBtn.textContent = "-";

  const quantityText = document.createElement("span");
  quantityText.textContent = "1";

  const increaseBtn = document.createElement("button");
  increaseBtn.textContent = "+";

  controlsDiv.appendChild(decreaseBtn);
  controlsDiv.appendChild(quantityText);
  controlsDiv.appendChild(increaseBtn);

  detailsdiv.appendChild(controlsDiv);

  li.appendChild(detailsdiv); // add details to main li
    bundleItems.appendChild(li);

    subtotal += item.price;
  });

  let discount = bundle.length >= 3 ? subtotal * 0.3 : subtotal * 0.3  ;
  let finalTotal = subtotal - discount;

  discountAmount.textContent = "-$" + discount.toFixed(2) + "(30%)";
  subtotalElement.textContent = finalTotal.toFixed(2);

  proceedBtn.disabled = bundle.length < 3;
  proceedBtn.textContent = bundle.length < 3 ? `Add ${3 - bundle.length} Items to Proceed` : "Proceed to Checkout";

   proceedBtn.disabled = bundle.length < 3;
  proceedBtn.textContent = bundle.length < 3 ? `Add ${3 - bundle.length} Items to Proceed` : "Proceed to Checkout";

  // Update progress bar
  const progressPercent = Math.min((bundle.length / 3) * 100, 100);
  progressBar.style.width = progressPercent + "%";
}

function addToBundle(index, button) {
  const item = products[index];
  if (!bundle.includes(item)) {
    bundle.push(item);
    button.textContent = "Added to Bundle";
    button.disabled = true;
    button.parentElement.classList.add("btn-disabled"); 
    updateBundle();
  }
}


products.forEach((product, index) => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div class="product-title">${product.name}</div>
    <div class="price">$${product.price.toFixed(2)}</div>
    <div class="btn-section">
    <button class ="btn-addbundle" onclick="addToBundle(${index}, this)">Add to Bundle  </button>
    <div class="local-icon">
      +
    </div>
  
    `;
    productList.appendChild(div);
  });
  