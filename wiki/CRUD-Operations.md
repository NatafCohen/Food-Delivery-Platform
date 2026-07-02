All dynamic data in the application is managed via real-time API calls to the Node.js server and stored securely in MongoDB. The system fully supports CRUD operations across both Web and Mobile clients.

## Restaurant Owner Dashboard
Restaurant owners have a dedicated interface to manage their business operations efficiently:
* **Create & Edit:**
Owners can add new restaurants, set locations, define opening hours, and categorize their cuisine.
* **Menu Management (Products):** 
Inside the restaurant editor, owners can dynamically add new menu rows, edit dish details (price, description, name, category), upload images, or delete items before saving.
* **Client-side Validation:** 
Forms include strict client-side checks (like validating geographical coordinates) to save unnecessary API calls and provide immediate feedback.
* **Delete:** 
Owners can remove an entire restaurant from their management list.

## Order Placement & History (Customers)
The core delivery flow follows: `Restaurant Menu -> Cart -> Checkout`.
* **Advanced Cart Management:** 
We implemented a Custom Hook (`useCart`) that handles adding items, calculating total prices, updating quantities, and attaching special notes to specific dishes. Guests are prompted to log in if they attempt to add items without authentication.
* **Cart Restriction:** 
Only items from a single restaurant can be added to the cart at one time.
* **Placing Orders:** 
Upon checkout, the order is saved to the database and linked to the user.
* **Order History:** 
Users can view a detailed history of their past orders (showing date, status, items, and total price) from their Personal Profile area.