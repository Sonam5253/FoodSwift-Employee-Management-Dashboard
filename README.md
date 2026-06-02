# FoodSwift Employee Management Dashboard

Production-style React implementation of the FoodSwift Employee Management Dashboard UI.

## Setup

```bash
npm install
```

If PowerShell blocks `npm`, use:

```bash
npm.cmd install
```

## Run

```bash
npm run dev
```

PowerShell-safe:

```bash
npm.cmd run dev
```

## Features

- Employee listing with search by name or employee ID.
- Add employee modal with grouped form sections.
- Action dropdown with outside-click and keyboard closing.
- Box connected, box disconnected, and managers accordions.
- Suspended employees page with tabs, restore buttons, and pagination UI.
- Responsive dashboard layout for laptop and tablet widths.

## Assumptions

- The provided screenshots are treated as fixed visual references.
- Dummy employee records are stored locally in `src/data/employees.js`.
- Navigation is implemented with local React state to keep the app dependency-light.

## Folder Structure

```text
src/
├── assets/
│   ├── images/
│   └── icons/
├── data/
│   └── employees.js
├── layouts/
│   └── DashboardLayout.jsx
├── pages/
│   ├── Employees/
│   │   ├── EmployeesPage.jsx
│   │   └── SuspendedEmployeesPage.jsx
│   └── NotFound.jsx
├── components/
│   ├── Sidebar/
│   ├── Header/
│   ├── Search/
│   ├── Buttons/
│   ├── Employees/
│   ├── Modal/
│   ├── Accordion/
│   └── Common/
├── hooks/
│   └── useEmployees.js
├── App.jsx
├── main.jsx
└── index.css
```
