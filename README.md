# Map - React Data Rendering Project

A React learning project demonstrating list rendering and data filtering techniques using the `.map()` method with reusable components.

## Project Overview

This project showcases multiple React components that handle different data rendering scenarios, including product displays, data filtering, and conditional rendering. It's built with React 19.2.0 and uses Create React App as the foundation.

## Features

- **Product Component**: Displays a product catalog with images, names, prices, and "Add to Cart" functionality
- **Fruits Component**: Renders a list of fruit names with numbering
- **High Component**: Demonstrates filtering and displaying premium/high-value items
- **Odd Component**: Filters and displays odd numbers from a list
- **True Component**: Displays user contact information with status filtering based on active/inactive boolean values

## Project Structure

```
src/
├── App.js                 # Main application component (currently renders Product)
├── App.css                # Application styles
├── Fruits.js              # Fruits list component
├── Fruits.css             # Fruits component styles
├── High.js                # High-value items component
├── High.css               # High component styles
├── Odd.js                 # Odd numbers filter component
├── Odd.css                # Odd component styles
├── True.js                # User status filter component
├── True.css               # True component styles
├── Product.js             # Product catalog component (currently active)
├── Product.css            # Product component styles
├── index.js               # React entry point
├── index.css              # Global styles
└── setupTests.js          # Test configuration

public/
├── index.html             # HTML template
├── manifest.json          # PWA manifest
└── robots.txt             # SEO robots file
```

## Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd map
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Available Scripts

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) in your browser to view it. The page will reload when you make changes, and you'll see any lint errors in the console.

### `npm test`
Launches the test runner in interactive watch mode. See the [testing documentation](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`
Builds the app for production to the `build` folder. The build is minified and optimized for the best performance. Filenames include hashes for caching purposes. Your app is ready to be deployed.

### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

This removes the dependency on Create React App's build configuration and gives you full control over configuration files (webpack, Babel, ESLint, etc.).

## Technologies Used

- **React**: 19.2.0 - UI library
- **React DOM**: 19.2.0 - DOM rendering
- **React Scripts**: 5.0.1 - Build and dev tools
- **Testing Library**: React 16.3.0, DOM 10.4.1, Jest DOM 6.9.1
- **Web Vitals**: 2.1.4 - Performance metrics

## Components

### Product Component
Displays a product catalog with items including prices in Pakistani Rupees (RS.). Currently active in the main App. Includes product images, names, and "Add to Cart" buttons.

### Fruits Component
Maps through an array of fruit objects and renders them dynamically. Demonstrates basic list rendering with objects containing numbered items.

### High Component
Similar structure to Fruits component, used for displaying high-value or premium items.

### Odd Component
Filters through a number array and displays only odd numbers using conditional rendering (ternary operator).

### True Component
Displays user contact data with active status filtering. Demonstrates filtering based on boolean properties and conditional rendering.

## Learning Concepts Demonstrated

- ✅ Array mapping with `.map()` method
- ✅ Component reusability
- ✅ Data rendering from objects and arrays
- ✅ Conditional rendering
- ✅ Component importing and exporting
- ✅ CSS module organization
- ✅ Props and data manipulation

## Browser Support

The app targets:
- **Production**: >0.2% browser market share (excluding dead browsers and Opera Mini)
- **Development**: Latest versions of Chrome, Firefox, and Safari

## Getting Started

1. **Install dependencies**: `npm install`
2. **Start development server**: `npm start`
3. **Uncomment a component** in `src/App.js` to view different features
4. **Build for production**: `npm run build`

## Notes

- Currently, the `Product` component is the active component in App.js
- Other components (`Fruits`, `Odd`, `High`, `True`) are commented out and can be enabled for testing
- Each component demonstrates different filtering and rendering techniques

## Learn More

- [Create React App Documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [React Documentation](https://react.dev)
- [JavaScript Array.map() Method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)

## License

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).
