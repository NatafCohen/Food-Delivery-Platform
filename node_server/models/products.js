// product constructor
export class Product {
    constructor(id, restaurantId, name, price, description, category, image) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.restaurantId = restaurantId;
        this.category = category;
        this.image = image;
    }
}