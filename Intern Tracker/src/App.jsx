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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/employer" element={<EmployerPortal />} />
        <Route path="/advisor" element={<AdvisorPortal />} />
        <Route path="/profile" element={<MyProfile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/viewer" element={<PdfViewer />} />
        <Route path="/student-details" element={<StudentDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* Add more pages here */}
      </Routes>
    </Router>
  );
}

export default App;
