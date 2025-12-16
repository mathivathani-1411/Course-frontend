import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "30px", background: "#f8fafc", minHeight: "100vh" }}>
        <Outlet />
      </main>
    </>
  );
}
