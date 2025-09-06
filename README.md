# 🛍️ React Products Store

A modern, responsive e-commerce product showcase built with React and Context API. This application demonstrates state management using React Context API and fetches product data from an external API.

![React](https://img.shields.io/badge/React-19.1.0-blue?style=for-the-badge&logo=react)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.6-purple?style=for-the-badge&logo=bootstrap)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)

## ✨ Features

- 🎯 **Modern UI/UX** - Clean and responsive design using Bootstrap 5
- 🔄 **Context API** - Efficient state management without external libraries
- 🌐 **API Integration** - Fetches real product data from FakeStore API
- 📱 **Responsive Design** - Works perfectly on all device sizes
- 🚀 **React Router** - Single Page Application with client-side routing
- ⚡ **Fast Loading** - Optimized performance with modern React features

## 🚀 Live Demo

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Click_Here-green?style=for-the-badge)](https://your-demo-link.com)

## 📸 Screenshots

<div align="center">
  <img src="https://via.placeholder.com/800x400/007bff/ffffff?text=Product+List+View" alt="Product List" width="80%"/>
  <p><em>Product listing with responsive grid layout</em></p>
</div>

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.0
- **Styling**: Bootstrap 5.3.6
- **Icons**: Font Awesome 6.7.2
- **HTTP Client**: Axios 1.9.0
- **Routing**: React Router DOM 7.6.2
- **Build Tool**: Create React App

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14.0 or higher)
- npm or yarn package manager

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/MazenGaafer/React-FakeStore-Products-.git
   cd React-FakeStore-Products-
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
react-products/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── Footer.js          # Footer component
│   │   ├── Navbar.js          # Navigation bar
│   │   ├── NotFound.js        # 404 error page
│   │   └── ProductList.js     # Product listing component
│   ├── context/
│   │   └── ProductContext.js  # Context API for state management
│   ├── App.js                 # Main application component
│   ├── App.css               # Application styles
│   ├── index.js              # Application entry point
│   └── index.css             # Global styles
├── package.json
└── README.md
```

## 🔧 Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Runs the app in development mode |
| `npm test` | Launches the test runner |
| `npm run build` | Builds the app for production |
| `npm run eject` | Ejects from Create React App (one-way operation) |

## 🎯 Key Features Explained

### Context API Implementation
The application uses React Context API for state management, providing a clean way to share product data across components without prop drilling.

```javascript
// ProductContext.js
export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  // ... context logic
};
```

### Responsive Product Grid
Products are displayed in a responsive grid layout that adapts to different screen sizes using Bootstrap's grid system.

### API Integration
The app fetches product data from the FakeStore API, demonstrating real-world API integration patterns.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@MazenGaafe](https://github.com/MazenGaafe)
- LinkedIn: [Your LinkedIn](https://www.linkedin.com/in/mazen-ga3fer-833a88275/)

## 🙏 Acknowledgments

- [FakeStore API](https://fakestoreapi.com/) for providing the product data
- [Bootstrap](https://getbootstrap.com/) for the responsive UI components
- [Font Awesome](https://fontawesome.com/) for the beautiful icons
- [React](https://reactjs.org/) team for the amazing framework




<div align="center">
  <p>⭐ If you found this project helpful, please give it a star! ⭐</p>
  <p>Made with ❤️ using React</p>
</div>
