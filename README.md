# Wolt App - Full Stack Delivery System

A comprehensive food delivery platform modeled after Wolt. The system features a **React Web client**, a **React Native Mobile client**, a **Node.js/C++ backend**, and persists data using **MongoDB**. 
The application allows users to browse restaurants, view menus, and place orders, while restaurant owners can manage their restaurants, menus, and business operations across both platforms.

> **Note to grader:** For detailed documentation, screenshots, and system flows, please refer to the `wiki` folder in this repository.

## Workflow & Methodology
This project was developed using Agile methodology and managed in Jira. Our workflow included:
* **Sprints & Tasks:**
Planning tasks via Jira Epics, Stories, and Sub-tasks.
* **Version Control:**
Working strictly with Feature Branches.
* **Code Reviews:**
Merging code into the main branch only via Pull Requests, requiring review and approval from other team members.

## App execution
Before you execute, please ensure you have Docker, Docker Compose, and Windows PowerShell installed on your machine.

### Build and Run with Seeded Data:
To start the entire environment (MongoDB, Node server, C++ server, Web app, and Mobile app) with pre-created restaurants and users:

### Run Commands with defults Ports:
   ```
   .\run_project.ps1
    ```

### Run Commands with selected Ports:
    Build and start the services using the following command (you can customize the ports via environment variables):
#### make sure you are following the following instructions:
- Choose valid port numbers between **1024–65535**
- Make sure all ports are **free**
- Node.js, C++ and React_app servers **must all use different ports**
- Replace all values written inside `< >` with actual values before running the command.


# Wolt App - Food Delivery System
A comprehensive food delivery platform modeled after Wolt. The system allows users to browse restaurants, view menus, and place orders, while restaurant owners can manage their restaurants, menus, and business operations.

## App execution
Before you execute please ensure you have Docker and Docker Compose installed on your machine.


### Build and Run with a Clean Environment:
To start the system without pre-loaded data:
```
$env:PORT=<NODE_PORT>; $env:MY_CPP_PORT=<CPP_PORT>; $env:REACT_PORT=<REACT_PORT>; docker-compose --ansi never up --build --abort-on-container-exit
```
### Build and Run with Seeded Data:
To start the system with pre-created restaurants (Zuzubra, Giraffe, Nono) and initial menu items:
```
$env:PORT=<NODE_PORT>; $env:MY_CPP_PORT=<CPP_PORT>; $env:REACT_PORT=<REACT_PORT>; docker-compose --profile seed --ansi never up --build --abort-on-container-exit
```
<img width="958" height="476" alt="image" src="https://github.com/user-attachments/assets/0dbacff7-2cc2-4487-9429-a725bc5ffbe8" />

## Permissions, Users, and Roles:
The app supports two types of users: regular customers (Users) and restaurant owners (Owners).
### Protected Routes:
We implemented specific routing components (UserRoute and OwnerRoute) that check the user's role and block access to unauthorized pages.
### Secure Communication: 
Every request to the server that needs authorization goes through a special wrapper (AuthenticatedFetch) that automatically attaches the JWT Token.  
### Global State Management:
We used the Context API (AuthContext) to manage the user's login state globally. This allows components like the Navbar to update automatically based on the user's role and login status.

<img width="959" height="478" alt="image" src="https://github.com/user-attachments/assets/349fd008-a58a-4a78-813b-e273bbf6c51c" />
<img width="959" height="473" alt="image" src="https://github.com/user-attachments/assets/c353befd-378b-410e-89db-711da8ada61d" />

## User Experience (UX) and Dynamic Interface:
We focused a lot on creating a smooth experience similar to the real app:
### Location-based Distance Calculation:
We added logic to calculate geographical distances so we can sort restaurants under the "Closest to me" category based on the user's active address.
### Dark/Light Mode:
We implemented a theme switcher that changes the app's colors in real-time.

<img width="959" height="474" alt="image" src="https://github.com/user-attachments/assets/94aee248-ec8b-42f6-88f4-9f714c3fb738" />
<img width="959" height="475" alt="image" src="https://github.com/user-attachments/assets/05d7ccb1-2291-4ba9-8a20-16a682bf8464" />

## Personal Area and Shopping Cart:
### Advanced Shopping Cart:
The cart is managed using a Custom Hook (useCart) that handles adding items, updating quantities, calculating the total price, and adding special notes to a dish.
<img width="1170" height="2532" alt="IMG_9530" src="https://github.com/user-attachments/assets/a08e22b7-9a0b-47dd-9741-7850d4e0ca89" />


### Rich User Profile:
The profile area is divided into tabs. Users can edit their personal details, add and manage addresses (like setting a home address), view a detailed order history, and manage their favorite restaurants.
<img width="959" height="478" alt="image" src="https://github.com/user-attachments/assets/b7554fa5-345d-4b6c-b6cd-7659612c4d39" />

## Restaurant Owner Dashboard:
Restaurant owners get a dedicated management interface to create new restaurants, update details (opening hours, location, categories), and fully manage their menu.
This includes CRUD operations for products and uploading images. 
The forms include strict client-side validation (like checking coordinates and validating passwords) before sending data to the server. This saves unnecessary API calls and gives immediate, clear feedback to the user. 

<img width="959" height="473" alt="image" src="https://github.com/user-attachments/assets/b137f090-4a31-4f12-a00a-734d3d4bddfb" />
<img width="958" height="476" alt="image" src="https://github.com/user-attachments/assets/d44f54df-5636-47d1-b567-e54ae9bbce02" />
