export default class Product {
	private sku: string;
	public name: string;
	public price: number;
	public inStock: boolean;

	constructor(
		sku: string,
		name: string,
		price: number,
		inStock: boolean = true
	) {
		this.sku = sku;
		this.name = name;
		this.price = price;
		this.inStock = inStock;
	}

	getPrice(): number {
		return this.price;
	}
	getName(): string {
		return this.name;
	}
	getInStock(): boolean {
		return this.inStock;
	}
}
