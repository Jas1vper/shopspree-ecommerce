# ShopSpree — E-Commerce Web Application

## Project Overview

ShopSpree is an individual e-commerce web application project developed to demonstrate the implementation of an online shopping platform. The application provides a web interface for users to browse products and interact with shopping-related features.

The project uses HTML, JavaScript, MySQL and AWS services as part of its application architecture.

## Features

- **User Registration:** Provides a registration interface for new users.
- **User Login:** Allows registered users to access the application.
- **Product Management:** Includes pages for adding and updating products.
- **Product Browsing:** Provides an interface for viewing available products.
- **Shopping Cart:** Includes shopping cart functionality through the backend API.
- **Order Management:** Includes order-related API functionality.
- **About Us Page:** Provides information about the ShopSpree application.

## Technologies Used

- HTML
- JavaScript
- MySQL
- AWS API Gateway
- AWS services for application hosting and backend integration

## Project Structure

```text
ShopSpree/
│
├── about_us.html
├── add_product.html
├── authentication.js
├── function.js
├── login.html
├── register.html
├── shopspree.html
├── update_product.html
├── README.md
└── .gitignore
```

## Running the Project Locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `shopspree.html`.
5. Right-click and select **Open with Live Server**.
6. The website will open in your browser.

Some application functions communicate with AWS API Gateway. These functions require the corresponding backend services to be available.

## Backend Integration

The frontend JavaScript files communicate with API endpoints for functions such as user authentication, product operations, cart operations and order management.

The project includes integration with AWS API Gateway and a MySQL database.
Since i use the school aws account the function wont work this project is just a demo that develop my experience in a web interface API communication and working with backend application

## Project Purpose

This project demonstrates practical experience in developing an e-commerce web interface, implementing JavaScript-based API communication, working with database-backed application functionality and integrating cloud services.

## Disclaimer

This project was developed for individual academic and learning purposes. It is not presented as a production-ready e-commerce platform.
