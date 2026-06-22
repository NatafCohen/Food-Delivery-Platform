// restaurant constructor
export class Restaurant {
    constructor(id, name, address, location, ownerID, openingHours = { open: '09:00', close: '22:00' }, image, categories = []) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.location = location;
        this.owner = ownerID;
        this.openingHours = openingHours; 
        this.image = image;
        this.categories = categories;
    }
}
