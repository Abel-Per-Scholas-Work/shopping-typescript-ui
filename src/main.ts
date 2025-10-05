//import
import PhysicalProduct from "./models/PhysicalProduct";
import DigitalProduct from "./models/DigitalProduct";
import Product from "./models/Product";
import { getSKU } from "./utils/helpers";

//variables
const allProducts: Product[] = [];

//DOM
const form = document.querySelector("#addProduct") as HTMLFormElement;
const name = document.querySelector("#productName") as HTMLInputElement;
const price = document.querySelector("#productPrice") as HTMLInputElement;
const specific = document.querySelector("#productSpecific") as HTMLInputElement;
const productType = document.querySelector("#productType") as HTMLSelectElement;
const productDisplay = document.querySelector(
	"#productDisplay"
) as HTMLDivElement;

form.addEventListener("submit", (e: SubmitEvent) => {
	e.preventDefault();
	let newProduct: Product;
	//check product type
	if (productType.value === "physicalProduct") {
		newProduct = new PhysicalProduct(
			getSKU(),
			name.value,
			Number(price.value),
			Number(specific.value)
		);
	} else {
		newProduct = new DigitalProduct(
			getSKU(),
			name.value,
			Number(price.value),
			Number(specific.value)
		);
	}
	//add the product to the list
	allProducts.push(newProduct);
	console.log(allProducts);
	//display products
	productDisplay.innerHTML = displayAllProducts().join("");
	form.reset();
});

//display Products
function displayAllProducts(): string[] {
	if (!allProducts.length) {
		return [];
	}

	return allProducts.map(
		(item) =>
			` <div class="card" style="width: 18rem;">
  <img src="https://placehold.co/600x400" class="card-img-top" alt=${item.name}>
  <div class="card-body">
  <div class="d-flex justify-content-between"
    <h5 class="card-title">${item.name}</h5>
    <p class="card-text">${item.price}</p>
    </div>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>`
	);
}
