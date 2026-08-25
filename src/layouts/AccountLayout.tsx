import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ToastViewport } from "../components/ui/toast";

export function AccountLayout() {
  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 py-8">
      <Outlet />
    </div>
  );
}

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-stone-100">
      <Outlet />
    </div>
  );
}