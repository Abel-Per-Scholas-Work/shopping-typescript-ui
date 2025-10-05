//import
import PhysicalProduct from "./models/PhysicalProduct";
import DigitalProduct from "./models/DigitalProduct";
import Product from "./models/Product";
import { getSKU } from "./utils/helpers";

//variables
const allProducts: Product[] = [];

//form Inputs
const form = document.querySelector("#addProduct") as HTMLFormElement;
const name = document.querySelector("#productName") as HTMLInputElement;
const price = document.querySelector("#productPrice") as HTMLInputElement;
const specific = document.querySelector("#productSpecific") as HTMLInputElement;
const productType = document.querySelector("#productType") as HTMLSelectElement;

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
	form.reset();
});
