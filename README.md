# 🛒 Our Blinkit – E-Commerce Web Application

A Blinkit-inspired grocery delivery web application built using **React.js, Vite and Tailwind CSS**.
The project provides an e-commerce experience where users can browse products, navigate through categories, and interact with the shopping interface.

This project was also evaluated from a **Software Testing / Quality Assurance perspective**, focusing on functional testing, UI validation, usability, negative testing and regression testing.

🔗 **Live Application:** https://our-blinkit.vercel.app/

---

## 🎯 Project Objective

The main objective of this project is to develop and test an e-commerce web application that provides a smooth and reliable shopping experience.

From a QA perspective, the application is tested to verify:

* Functional correctness of important user flows
* UI consistency and usability
* Navigation between pages
* Product-related interactions
* Cart-related functionality
* Input validation
* Negative and boundary scenarios
* Regression of previously working features
* Basic responsive behavior

---

## 🛠️ Technology Stack

### Development

* React.js
* Vite
* JavaScript
* React Router
* Tailwind CSS
* HTML5
* CSS3

### Testing / QA

* Manual Testing
* Functional Testing
* UI Testing
* Regression Testing
* Smoke Testing
* Sanity Testing
* Negative Testing
* Boundary Value Testing
* Exploratory Testing
* Browser Compatibility Testing
* Responsive Testing
* Bug Reporting
* Test Case Design

---

# 🧪 QA Testing Scope

The application was analyzed and tested from an end-user perspective.

### 1. Functional Testing

Major application functionalities were verified to ensure that they work according to the expected behavior.

Testing areas include:

* Homepage
* Product listing
* Product categories
* Product details
* Search/navigation
* Add to Cart
* Remove from Cart
* Cart quantity
* Price/quantity calculations
* Navigation between pages
* User interactions
* Checkout-related flow

---

### 2. UI Testing

The UI was checked for:

* Correct alignment of elements
* Button visibility
* Text visibility
* Image loading
* Consistent spacing
* Product card layout
* Navigation elements
* Cart UI
* Error/validation messages
* Consistency across different screen sizes

---

### 3. Negative Testing

Negative scenarios were considered to verify how the application behaves with invalid or unexpected inputs.

Examples:

* Empty search input
* Invalid search text
* Invalid quantity
* Repeated clicks
* Removing unavailable items
* Empty cart operations
* Invalid/unsupported user actions
* Navigation to unexpected states

---

### 4. Boundary Value Testing

Boundary conditions were considered for areas such as:

* Minimum product quantity
* Maximum product quantity
* Empty cart
* Single product in cart
* Multiple products in cart
* Zero/invalid values

---

### 5. Regression Testing

After changes or fixes, previously working functionality should be re-tested to make sure that new changes do not break existing features.

Important regression areas:

* Product browsing
* Category navigation
* Add to Cart
* Remove from Cart
* Quantity updates
* Cart calculations
* Page navigation

---

### 6. Smoke Testing

Basic smoke testing can be performed before detailed testing to verify that the major application flow is working.

**Smoke Test Flow:**

```text
Open Website
      ↓
Homepage Loads
      ↓
Browse Products
      ↓
Open Product
      ↓
Add Product to Cart
      ↓
Open Cart
      ↓
Verify Cart Details
```

---

# 📋 Sample Test Cases

| Test ID | Test Scenario                | Expected Result                                   |
| ------- | ---------------------------- | ------------------------------------------------- |
| TC-001  | Open application             | Homepage should load successfully                 |
| TC-002  | Navigate to product/category | Correct page should open                          |
| TC-003  | Open product details         | Correct product information should display        |
| TC-004  | Add product to cart          | Product should be added successfully              |
| TC-005  | Add multiple products        | All selected products should appear in cart       |
| TC-006  | Increase product quantity    | Quantity should update correctly                  |
| TC-007  | Decrease product quantity    | Quantity should decrease correctly                |
| TC-008  | Remove product from cart     | Product should be removed                         |
| TC-009  | Open empty cart              | Appropriate empty-cart state should be displayed  |
| TC-010  | Verify product price         | Displayed price should match product information  |
| TC-011  | Verify cart total            | Total should be calculated correctly              |
| TC-012  | Test invalid/empty input     | Application should handle input appropriately     |
| TC-013  | Refresh application          | Application should remain stable                  |
| TC-014  | Test page navigation         | Correct page should open                          |
| TC-015  | Test responsive UI           | UI should remain usable on different screen sizes |

---

# 🐞 Bug Reporting Approach

Any defect identified during testing should be documented with the following information:

* Bug ID
* Bug Title
* Module
* Environment
* Steps to Reproduce
* Expected Result
* Actual Result
* Severity
* Priority
* Status
* Screenshot / Evidence

### Example Bug Report Format

```text
Bug ID: BUG-001

Title:
Cart quantity does not update correctly

Module:
Shopping Cart

Severity:
Medium

Priority:
High

Steps to Reproduce:
1. Open the application
2. Add a product to the cart
3. Increase the product quantity
4. Observe the cart

Expected Result:
Product quantity and total price should update correctly.

Actual Result:
Quantity/total does not update as expected.

Status:
Open
```

---

# 🔍 Testing Types Covered

| Testing Type          | Purpose                              |
| --------------------- | ------------------------------------ |
| Functional Testing    | Verify application functionality     |
| UI Testing            | Verify interface and visual elements |
| Smoke Testing         | Verify basic application stability   |
| Sanity Testing        | Verify specific changes/fixes        |
| Regression Testing    | Ensure existing features still work  |
| Negative Testing      | Validate invalid scenarios           |
| Boundary Testing      | Test minimum/maximum conditions      |
| Exploratory Testing   | Discover unexpected issues           |
| Responsive Testing    | Verify different screen sizes        |
| Compatibility Testing | Verify browser behavior              |

---

# 🌐 Browser & Responsive Testing

The application can be validated across commonly used browsers and screen sizes.

### Browsers

* Google Chrome
* Microsoft Edge
* Mozilla Firefox

### Responsive Testing

* Desktop
* Laptop
* Tablet
* Mobile

The objective is to verify that:

* Layout remains consistent
* Buttons remain accessible
* Product cards remain usable
* Navigation works properly
* Text does not overlap
* Images are displayed correctly

---

# 🧩 QA Process Followed

The testing process follows a basic Software Testing Life Cycle approach:

```text
Requirement Understanding
          ↓
Test Scenario Identification
          ↓
Test Case Design
          ↓
Test Execution
          ↓
Defect Identification
          ↓
Bug Reporting
          ↓
Retesting
          ↓
Regression Testing
          ↓
Test Summary
```

---

# 📊 QA Deliverables

The following QA artifacts can be maintained for this project:

* Test Scenarios
* Test Cases
* Bug Reports
* Test Execution Report
* Regression Checklist
* Smoke Test Checklist
* Screenshots / Test Evidence

---

# 🚀 How to Run the Project

### Prerequisites

* Node.js
* npm
* Git

### Installation

```bash
git clone https://github.com/manishkumar1421/Our_Blinkit.git
```

```bash
cd Our_Blinkit
```

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

The project uses Vite and its package configuration provides `dev`, `build`, `lint`, and `preview` scripts.

---

# 📁 Project Structure

```text
Our_Blinkit/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   └── ...
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

# 🎓 Skills Demonstrated

### Software Testing

* Manual Testing
* Test Case Design
* Functional Testing
* Regression Testing
* Smoke Testing
* Sanity Testing
* Negative Testing
* Boundary Value Analysis
* Exploratory Testing
* UI Testing
* Responsive Testing
* Bug Reporting

### Development

* React.js
* JavaScript
* Vite
* React Router
* Tailwind CSS
* Git & GitHub

---

# 💼 QA Portfolio Value

This project demonstrates the ability to look at an e-commerce application from both:

**Developer Perspective**
→ Building user interfaces and application functionality.

**QA Perspective**
→ Validating functionality, identifying defects, designing test scenarios, performing regression testing and ensuring a reliable user experience.

The QA focus is intended to demonstrate practical understanding of the software testing lifecycle rather than only application development.

---

## 👨‍💻 Author

**Manish Kumar**

B.Tech – Computer Science & Engineering (IoT)

GitHub:
https://github.com/manishkumar1421

Project Repository:
https://github.com/manishkumar1421/Our_Blinkit

---

## ⭐ Project

If you find this project useful for learning or QA practice, feel free to explore the repository and review the testing approach.
