import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import ContactsApp from "./Components/ContactsApp";
import RegsiterPage from "./Components/RegisterPage";
import LoginPage from "./Components/LoginPage";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegsiterPage />} />
          <Route path="/contacts" element={<ContactsApp />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
