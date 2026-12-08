# React Contact Cards

A React single-page application built with React and JavaScript. Users enter contact details in a form and new reusable contact cards appear in the parent `UserList` on the same page.

## Features
- Contact creation form with controlled inputs
- Name, email and phone fields with validation
- Parent `App` owns the contacts state with `useState`
- `ContactForm` sends new contact data to `App` through the `onAddContact` callback prop
- `UserList` receives contacts through props and maps them to reusable `ContactCard` components
- Responsive contact-card layout

## Component structure
```
src/
  components/
    ContactForm.jsx
    ContactCard.jsx
    UserList.jsx
  App.jsx
  main.jsx
  index.css
```

## Run locally
Install Node.js LTS and npm, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
```

## Deploy
This repository is configured for GitHub Pages at `/React-Contact-Cards/`. The GitHub Actions workflow builds the Vite app and publishes the `dist` folder when code is pushed to `main`.

## Learning goals
This project demonstrates reusable React components, props, callback functions, controlled form inputs, array state updates and dynamic rendering. It does not require a database or login.
