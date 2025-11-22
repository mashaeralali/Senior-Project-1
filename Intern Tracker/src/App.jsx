import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Dashboard from "./Pages/Dashboard";
import Students from "./Pages/Students";
import Companies from "./Pages/Companies";
import Internships from "./Pages/Internships";
import EmployerPortal from "./Pages/EmployerPortal";
import AdvisorPortal from "./Pages/AdvisorPortal";
import MyProfile from "./Pages/MyProfile";
import Notifications from "./Pages/Notifications";
import Apply from "./Pages/Apply";
import PdfViewer from "./Pages/PDFViewer";
import StudentDetails from "./Pages/StudentDetails";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";

import ProtectedRoute from "./components/ProtectedRoute"; // <-- IMPORT

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
        <Route path="/companies" element={<ProtectedRoute><Companies /></ProtectedRoute>} />
        <Route path="/internships" element={<ProtectedRoute><Internships /></ProtectedRoute>} />
        <Route path="/employer" element={<ProtectedRoute><EmployerPortal /></ProtectedRoute>} />
        <Route path="/advisor" element={<ProtectedRoute><AdvisorPortal /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        <Route path="/apply" element={<ProtectedRoute><Apply /></ProtectedRoute>} />
        <Route path="/viewer" element={<ProtectedRoute><PdfViewer /></ProtectedRoute>} />
        <Route path="/student-details" element={<ProtectedRoute><StudentDetails /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
