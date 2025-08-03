# Healthcare Appointment Booking Interface

A responsive web app built using React that allows users to view doctors, check availability, and book appointments.

---

## Features

- View a list of doctors with their specialization and availability
- Search functionality by name or specialization
- Book appointment form with confirmation page
- Fully responsive layout using Bootstrap

---

##  Tools & Libraries Used

- **React** (via Create React App)
- **React Router DOM** (for page routing)
- **Bootstrap 5** (for responsive UI styling)
- **Context API** (for global state sharing between components)
- **JSON mock data** (for doctor profiles and availability)

---
## Challenges Faced & Solutions

### 1. **Page Centering with Bootstrap**
- Challenge: Centering all content vertically and horizontally across screen sizes.
- Solution: Used `vh-100`, `d-flex`, and `justify-content-center`/`align-items-center` strategically on wrapper containers.

### 2. **Context Not Found Errors**
- Challenge: Incorrect import path for `AppContext` inside nested folders.
- Solution: Fixed relative paths (`../../context/AppContext`) and ensured consistent file structure.

### 3. **Bootstrap Not Loading**
- Challenge: App failed to compile due to missing Bootstrap.
- Solution: Installed Bootstrap using `npm install bootstrap` and imported it in `index.js`.


