// order constructor
export class Order {
    constructor(id, userId, restaurantId, products, status = 'pending') {
        this.id = id;
        this.userId = userId;
        this.restaurantId = restaurantId;
        this.products = products; 
        this.status = status;
    }
}
