//import logo from './logo.svg';
import './App.css';
import { Routes, Route, Navigate } from "react-router-dom";
// Make sure to use the updated HomePage implementation
import HomePage from './pages/HomePage_new';
import Register from './pages/Register_new';
import Login from './pages/Login_new';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AppProvider } from './components/layout/AppContext';
import { ThemeProvider } from './components/layout/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <ToastContainer 
          position="top-center" 
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoutes><HomePage /></ProtectedRoutes>} />
        </Routes>
      </AppProvider>
    </ThemeProvider>
  );
}

export function ProtectedRoutes(props) {
  if (localStorage.getItem("user")) {
    return props.children;
  } else {
    return <Navigate to="/login" />;
  }
}

export default App;
