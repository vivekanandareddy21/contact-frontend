import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Dashboard from "./pages/Dashboard";
import AddContact from "./pages/AddContact";
import EditContact from "./pages/EditContact";
import ContactProfile from "./pages/ContactProfile";
import CallHistory from "./pages/CallHistory";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>

      <Routes>

        {/* 📱 Contacts */}
        <Route path="/" element={<Dashboard />} />

        {/* ➕ Add */}
        <Route path="/add" element={<AddContact />} />

        {/* ✏️ Edit */}
        <Route path="/edit/:id" element={<EditContact />} />

        {/* 👤 Profile */}
        <Route path="/profile" element={<ContactProfile />} />

        {/* 📞 Call History */}
        <Route path="/history" element={<CallHistory />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

      </Routes>

    </Router>
  );
}

export default App;