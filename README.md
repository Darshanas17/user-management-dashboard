# User Management Web Application

A simple, responsive web application to manage users with functionalities to **view, add, edit, and delete** user details using a mock backend API.

---

## Table of Contents

* [Project Objective](#project-objective)
* [Features](#features)
* [Tech Stack](#tech-stack)
* [Setup and Installation](#setup-and-installation)
* [Usage](#usage)
* [Assumptions](#assumptions)
* [Challenges & Future Improvements](#challenges--future-improvements)

---

## Project Objective

Develop a simple web application where users can view, add, edit, and delete user details. The app interacts with a **mock backend API** (JSONPlaceholder) and provides a modern, responsive user interface with filtering, sorting, pagination, and validations.

---

## Features

* **User Interface**
  * Display users with details: **ID, First Name, Last Name, Email, Department**.
  * Buttons/links for **Add**, **Edit**, **Delete** actions.
  * Form for adding new users or editing existing users.
  * Pagination with limits: 10, 25, 50, 100.
  * Filter popup to filter by first name, last name, email, or department.
  * Search and sorting functionality.
  * Fully responsive design for desktop and mobile devices.

* **Backend Interaction**
  * Fetch, add, edit, and delete users using JSONPlaceholder `/users` endpoint.
  * Simulate API responses for add/edit/delete actions (JSONPlaceholder does not persist changes).

* **Error Handling & Validations**
  * Display error messages when API requests fail.
  * Client-side validation for user input forms.

---

## Tech Stack

* **Frontend:** React with HTML, CSS, and JavaScript
* **Backend / API:** JSONPlaceholder (mock REST API)
* **State Management:** `useState` & `useEffect` hooks
* **Data Handling:** `fetch` API for API requests
* **UI Enhancements:**
  * Loading spinners: `react-loader-spinner`
  * Icons: `react-icons`

---

## Setup and Installation

1. **Clone the repository**

```bash
git clone https://github.com/Darshanas17/user-management-dashboard.git
cd user-management-dashboard
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the application**

```bash
npm start
```

4. **Open in browser**

Navigate to [http://localhost:3000](http://localhost:3000)

---

## Usage

1. **View Users:** List all users fetched from JSONPlaceholder `/users`.
2. **Add User:** Open the form, fill details, and submit (simulated success response).
3. **Edit User:** Click edit on a user, modify details, and submit (simulated).
4. **Delete User:** Click delete to remove a user (simulated).
5. **Search / Sort / Filter:** Use the search bar or filter popup to find specific users.
6. **Pagination:** Navigate through pages.

---

## Assumptions

* JSONPlaceholder is a **mock API**; changes (add/edit/delete) will not persist.
* **Departments** are represented using the `company.name` field from the JSONPlaceholder API, as no separate department field exists.
* Validation is done on the client-side to ensure proper input format (e.g., valid email).
* Pagination and filtering are handled **client-side** since the API provides limited user data.
* User ID is **unique** and fetched from the API.

---

## Challenges & Future Improvements

### Challenges

* Working with a mock API that **does not persist changes**, which required simulating state updates on the frontend.

### Future Improvements

* Integrate a **real backend** with database for persistent user management.
* Add **authentication & role-based access** for secure operations.
* Implement **server-side pagination and filtering** for better performance with large datasets.
