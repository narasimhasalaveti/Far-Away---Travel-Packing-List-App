## How to Run This Application

1. Delete the `node_modules` folder (if it exists).
2. Run `npm install` to install all required dependencies from `package.json`.
3. Run `npm start` to start the development server.

---

## Application Description

## Far Away - Travel Packing List App

This is a simple React application to help you manage your travel packing list. You can:

- Add items
- Mark items as packed
- Sort the list
- Clear all items when needed

---

### Components Overview

- **App.js**

  - The main component that manages the state of the packing list.
  - Handles adding, deleting, toggling packed status, and clearing all items.
  - Renders the logo, form, packing list, and stats components.

- **Logo.js**

  - Displays the app's title with travel-themed emojis.

- **Form.js**

  - Provides a form for users to add new items to the packing list.
  - Users can specify the item description and quantity.

- **PackingList.js**

  - Displays the list of items.
  - Allows sorting by input order, description, or packed status.
  - Includes a button to clear the entire list.

- **Item.js**

  - Represents a single item in the packing list.
  - Users can mark items as packed/unpacked and delete individual items.

- **Stats.js**

  - Shows statistics about the packing list, including the total number of items, how many are packed, and the percentage packed.
  - Displays a special message when all items are packed.

- **index.js**

  - Entry point of the React app. Renders the main App component.

- **index.css**

  - Contains all the styles for the app, including layout, colors, fonts, and responsive design.

- **index.html**
  - The HTML template for the app.
