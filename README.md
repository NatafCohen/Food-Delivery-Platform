# Food Delivery Platform

A Wolt-style food delivery system that runs on the web and on mobile. Customers find nearby restaurants, build an order and check out. Restaurant owners run their restaurants and menus from a dashboard. Behind the apps are a Node.js REST API, MongoDB, and a C++ TCP server that recommends products based on what similar users viewed. One command starts everything in Docker.

`React` · `React Native (Expo)` · `Node.js / Express` · `MongoDB` · `C++17` · `GoogleTest` · `JWT` · `Docker Compose`

## About the project

We built this as a team of three in the Advanced Programming course at Bar-Ilan University: **Gali Oved**, **Nataf Cohen** and **Maya Gedalya**. We planned the work in Jira sprints, developed each task on its own feature branch, and merged to `main` only through a reviewed pull request. This repository keeps the team's full commit history.

## How it works

```mermaid
flowchart LR
    Web[React web app] -->|REST + JWT| API[Node.js API<br/>Express]
    Mobile[React Native app] -->|REST + JWT| API
    API -->|Mongoose| DB[(MongoDB)]
    API -->|TCP commands| CPP[C++ recommendation server]
    CPP --> File[(data file)]
```

**Node.js API.** Routes, controllers, services and repositories are separate layers. The repositories talk to a storage interface that has two implementations, MongoDB and in-memory, so the storage can be swapped without touching business logic. Errors go through one central error handler.

**C++ server.** A multi-threaded TCP server that records which products each user viewed and saves them to a file, so the data survives a restart. It accepts `POST`, `PATCH`, `GET`, `DELETE` and `help`, and answers with HTTP-style status codes. Commands are built on an `ICommand` interface, with I/O and storage behind interfaces too, which keeps each part testable on its own.

**Recommendations.** For a user and a product, the server weights every other user by how many viewed products they share with this user. It then scores the products those users viewed alongside the target product, and returns the top 10, leaving out the target product and anything the user already saw.

## Features

**Customers**
- Restaurants sorted by distance from the active address ("Closest to me"), search and categories.
- Menus with a cart that keeps quantities and special notes per dish, then checkout and order tracking.
- A profile with personal details, saved addresses, favorite restaurants and full order history.
- Light and dark themes that switch instantly.

**Restaurant owners**
- Create restaurants and edit hours, location and categories.
- Add, edit and delete menu items, with image upload.
- Forms validate input on the client (coordinates, passwords and more) before calling the API.

## Security

- **Login and roles.** Login returns a JWT. The server checks the token and the role (`user` or `owner`) on every protected route, and owners can only change their own restaurants and products.
- **Protected screens.** On the web, `UserRoute` and `OwnerRoute` block pages a role may not open, and `AuthContext` holds the login state. Requests go through an `AuthenticatedFetch` wrapper that adds the token.
- **Passwords.** Stored as salted scrypt hashes (Node's built-in `crypto`), compared in constant time. Passwords are never stored or returned in plain text.
- **Secrets.** The JWT signing key comes from the `JWT_SECRET` environment variable, and the API refuses to start without it.

## Tests

The C++ server has **56 GoogleTest tests** in [`tests/`](tests):

| Area | Files | Tests |
| --- | --- | ---: |
| Commands and recommendations | `testPost`, `testPatch`, `testGet`, `testDelete`, `testHelp` | 37 |
| File persistence | `testSaveData`, `testLoadData`, `testDeleteData` | 12 |
| TCP server and status codes | `testServer`, `testStatusCode` | 7 |

They cover valid and invalid input, missing users and products, ranking and the 10-result limit, reloading data after a restart, and the server's responses.

```bash
docker build -f Dockerfile.tests -t food-delivery-tests .
docker run --rm food-delivery-tests
```

## Running it

You need Docker Desktop and Windows PowerShell.

```powershell
.\run-project.ps1
```

This starts MongoDB, the Node.js API, the C++ server, the web app and the Expo mobile app, and fills the database with demo data: 21 restaurants across central Israel and 84 dishes, all with photos. It also generates a random `JWT_SECRET` for the run, unless you set one yourself (copy `.env.example` to `.env`).

| Service | Default port |
| --- | --- |
| Web app | http://localhost:3000 |
| Node.js API | 5000 |
| C++ server | 8080 |
| Expo (mobile) | 8081, scan the QR code in the terminal with Expo Go |

To use other ports (1024–65535, all different and free):

```powershell
.\run-project.ps1 -NodePort <NODE_PORT> -CppPort <CPP_PORT> -ReactPort <REACT_PORT> -ReactNativePort <REACT_NATIVE_PORT>
```

**Demo accounts** (password `Password123!` for both):

| Role | Username |
| --- | --- |
| Customer | `demo_customer` |
| Restaurant owner (runs all demo restaurants) | `demo_owner` |

The demo data lives in [`node_server/seed/`](node_server/seed). Food photos are free images from [Unsplash](https://unsplash.com/license).

## Screenshots

The screenshots show the demo data that `run-project.ps1` loads.

### Web app

| Home | Restaurant menu and cart |
| :---: | :---: |
| <img alt="Home page with restaurants sorted by distance" src="docs/screenshots/web-home.jpg" /> | <img alt="Restaurant menu with items in the cart" src="docs/screenshots/web-restaurant-cart.jpg" /> |
| **Dark mode** | **Owner dashboard** |
| <img alt="Home page in dark mode" src="docs/screenshots/web-dark-mode.jpg" /> | <img alt="Owner dashboard with all managed restaurants" src="docs/screenshots/web-owner-dashboard.jpg" /> |

<p align="center"><img width="640" alt="Menu management for restaurant owners" src="docs/screenshots/web-menu-management.jpg" /><br/><em>Menu management for restaurant owners</em></p>

### Mobile app

| Home | Restaurant menu | Cart | Dark mode |
| :---: | :---: | :---: | :---: |
| <img width="190" alt="Home screen" src="docs/screenshots/mobile-home.jpg" /> | <img width="190" alt="Restaurant menu with items added" src="docs/screenshots/mobile-menu.jpg" /> | <img width="190" alt="Shopping cart" src="docs/screenshots/mobile-cart.jpg" /> | <img width="190" alt="Home screen in dark mode" src="docs/screenshots/mobile-dark-mode.jpg" /> |

| Login | Sign up | Profile | Owner home |
| :---: | :---: | :---: | :---: |
| <img width="190" alt="Login screen" src="https://github.com/user-attachments/assets/2f2e39ad-09f3-4b97-9a31-031a4ea363bc" /> | <img width="190" alt="Sign-up screen" src="https://github.com/user-attachments/assets/349ce40a-e055-4f3b-aef7-b3559859dcd9" /> | <img width="190" alt="Profile" src="docs/screenshots/mobile-profile.jpg" /> | <img width="190" alt="Owner home" src="docs/screenshots/mobile-owner-home.jpg" /> |

More screenshots, including the full order flow, are in [wiki/screenshots.md](wiki/screenshots.md).

## More documentation

- [Environment setup](wiki/Environment-Setup.md)
- [Authentication and roles](wiki/Authentication-and-Roles.md)
- [CRUD operations](wiki/CRUD-Operations.md)
- [UI/UX and features](wiki/UI-UX-and-Features.md)
