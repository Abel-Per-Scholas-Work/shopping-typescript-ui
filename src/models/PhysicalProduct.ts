import Product from "./Product";

export default class PhysicalProducts extends Product {
	weight: number;

	constructor(sku: string, name: string, price: number, weight: number) {
		super(sku, name, price);
		this.weight = weight;
	}

	getWeight(): number {
		return this.weight;
	}
}
