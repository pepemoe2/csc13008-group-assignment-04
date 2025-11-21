import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage.jsx";
import TodoPage from "./pages/TodoPage.jsx"

function App() {
  return (    
    <Router>
      <div className="h-full flex flex-col bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-800">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/todo" element={<TodoPage />} />        
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App



