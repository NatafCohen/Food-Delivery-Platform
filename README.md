# Wolt App - Full Stack Delivery System

A comprehensive food delivery platform modeled after Wolt. The system features a React Web client, a React Native Mobile client, a Node.js/C++ backend, and persists data using MongoDB. The application allows users to browse restaurants, view menus, and place orders, while restaurant owners can manage their restaurants, menus, and business operations across both platforms.

### Wiki Folder:
**Please note:** You can find more detailed explanations in the `wiki` folder, which contains the following files:
* `Authentication-and-Roles.md`
* `CRUD-Operations.md`
* `Environment-Setup.md`
* `UI-UX-and-Features.md`
* `photos/`: This folder holds screenshots of the app and a file named `screenshots.md` which includes details for each photo.

## Workflow & Methodology
This project was developed using Agile methodology and managed in Jira. Our workflow included:
* **Sprints & Tasks:** Planning tasks via Jira Epics, Stories, and Sub-tasks.
* **Version Control:** Working strictly with Feature Branches.
* **Code Reviews:** Merging code into the main branch only via Pull Requests, requiring review and approval from other team members.

## App execution
Before you execute, please ensure you have Docker, Docker Compose, and Windows PowerShell installed on your machine.

### Build and Run with Seeded Data:
To start the entire environment (MongoDB, Node server, C++ server, Web app, and Mobile app) with pre-created restaurants and users:

### Run Commands with defults Ports:
```
.\run_project.ps1
 ```

### Run Commands with selected Ports:
#### make sure you are following the following instructions:
- Choose valid port numbers between **1024–65535**
- Make sure all ports are **free**
- Node.js, C++, React_app and React_native servers **must all use different ports**
- Replace all values written inside `< >` with actual values before running the command.

Build and start the services using the following command (you can customize the ports via environment variables):
```
.\run-project.ps1 -NodePort <NODE_PORT> -CppPort <CPP_PORT> -ReactPort <REACT_PORT> -ReactNativePort <REACT_NATIVE_PORT>
```

## Permissions, Users, and Roles:
The app supports two types of users: regular customers (Users) and restaurant owners (Owners).
### Protected Routes:
We implemented specific routing components (UserRoute and OwnerRoute) that check the user's role and block access to unauthorized pages.
### Secure Communication: 
Every request to the server that needs authorization goes through a special wrapper (AuthenticatedFetch) that automatically attaches the JWT Token.  
### Global State Management:
We used the Context API (AuthContext) to manage the user's login state globally. This allows components like the Navbar to update automatically based on the user's role and login status.

<img width="1170" height="2532" alt="IMG_9490" src="https://github.com/user-attachments/assets/349ce40a-e055-4f3b-aef7-b3559859dcd9" />
<img width="1170" height="2532" alt="IMG_9489" src="https://github.com/user-attachments/assets/2f2e39ad-09f3-4b97-9a31-031a4ea363bc" />

## User Experience (UX) and Dynamic Interface:
We focused a lot on creating a smooth experience similar to the real app:
### Location-based Distance Calculation:
We added logic to calculate geographical distances so we can sort restaurants under the "Closest to me" category based on the user's active address.
### Dark/Light Mode:
We implemented a theme switcher that changes the app's colors in real-time.

<img width="1170" height="2532" alt="IMG_9492" src="https://github.com/user-attachments/assets/4e3ae229-4229-4e81-af6f-f10c7c0f1aad" />
<img width="1170" height="2532" alt="IMG_9493" src="https://github.com/user-attachments/assets/67492297-d1e1-4c56-a4c0-ccd6f9ece80a" />

## Personal Area and Shopping Cart:
### Advanced Shopping Cart:
The cart is managed using a Custom Hook (useCart) that handles adding items, updating quantities, calculating the total price, and adding special notes to a dish.
<img width="959" height="473" alt="image" src="https://github.com/user-attachments/assets/93fbc395-97b4-4d24-853b-982b5a7266dd" />

### Rich User Profile:
The profile area is divided into tabs. Users can edit their personal details, add and manage addresses (like setting a home address), view a detailed order history, and manage their favorite restaurants.
<img width="1170" height="2532" alt="IMG_9501" src="https://github.com/user-attachments/assets/82dbda8d-a7d8-4f55-9ea5-bdc1ce96ed1c" />

## Restaurant Owner Dashboard:
Restaurant owners get a dedicated management interface to create new restaurants, update details (opening hours, location, categories), and fully manage their menu.
This includes CRUD operations for products and uploading images. 
The forms include strict client-side validation (like checking coordinates and validating passwords) before sending data to the server. This saves unnecessary API calls and gives immediate, clear feedback to the user. 

<img width="1170" height="2532" alt="IMG_9504" src="https://github.com/user-attachments/assets/33e9dd17-7502-4db2-8f09-d6b88eea3277" />
<img width="1170" height="2532" alt="IMG_9506" src="https://github.com/user-attachments/assets/c354f5da-6af8-4b5a-9dde-f35a9fb9d108" />
<img width="1170" height="2532" alt="IMG_9507" src="https://github.com/user-attachments/assets/c6d6bfc7-b170-4e75-b7f9-38b8b608ece7" />


