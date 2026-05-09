import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ChatWidget from "../components/ChatWidget.jsx";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[var(--text)]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <ChatWidget />
      <Footer />
    </div>
  );
}
