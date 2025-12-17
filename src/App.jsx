import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Pages */
import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import StudentSignup from "./pages/StudentSignup";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import CoursePlayer from "./pages/CoursePlayer";
import Quiz from "./pages/Quiz";
import MyCourses from "./pages/MyCourses";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Certificate from "./pages/Certificate";
import DashboardLayout from "./pages/DashboardLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Student Auth */}
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/register" element={<StudentSignup />} />

        {/* Courses */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/courses/:id/player" element={<CoursePlayer />} />
        <Route path="/courses/:id/quiz" element={<Quiz />} />

        {/* Certificate */}
        <Route
          path="/certificate/:name/:courseId"
          element={<Certificate />}
        />

        {/* Student Dashboard (Nested) */}
        <Route path="/student" element={<DashboardLayout />}>
          <Route path="courses" element={<Courses />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="profile" element={<Profile />} />
          <Route path="edit-profile" element={<EditProfile />} />
        </Route>

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
