Our platform supports strict authentication and role-based access for two types of users:
Regular Customers (`Users`) and Restaurant Owners (`Owners`).

## Registration & Login
Both web and mobile platforms enforce strict validation before any API request is sent:
* All fields in the registration form are mandatory.
* **Password Rules:**
 Must be at least 8 characters, containing uppercase, lowercase, and a digit.
* **Visual Feedback:**
 Inline error messages appear immediately if validation fails or if the server returns an error (e.g., "Username already exists" or "Incorrect credentials").
* Users can optionally upload profile picture directly from their device.

## Security & Architecture
To ensure a secure flow matching the real Wolt app:
* **Global State Management:**
 We use the Context API (`AuthContext`) to manage the user's login state globally. This allows the UI (like navigation bars) to update dynamically based on whether the user is a guest, a logged-in customer, or an owner.
* **Protected Routes:**
 We implemented specific wrapper components (`UserRoute` and `OwnerRoute`) that verify the user's role and block access to unauthorized pages.
* **Secure Communication:**
 Every HTTP request requiring authorization uses an `AuthenticatedFetch` wrapper that automatically attaches the JWT Token to the headers.
* **Logout:**
 Logging out clears the secure token and immediately redirects the user to the login screen.

