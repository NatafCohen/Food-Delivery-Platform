// user constructor
export class User {
    constructor(id, username, phone, addresses, displayName, userImage, password) {
        this.id = id;
        this.name = username;
        this.phone = phone;
        this.addresses = addresses || [];
        this.displayName = displayName;
        this.image = userImage;
        this.password = password; 
    }
}