import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { StoreLayout } from "./layouts/StoreLayout";
import { AccountLayout, AdminLayout } from "./layouts/AccountLayout";
import ScrollToTop from "./components/ScrollToTop";
import { ToastProvider } from "./components/ui/toast";

const Home = lazy(() => import("./pages/Home"));
const Shop = lazy(() => import("./pages/Shop"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));
const VerifyEmail = lazy(() => import("./pages/auth/VerifyEmail"));
const Account = lazy(() => import("./pages/Account"));
const About = lazy(() => import("./pages/About"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Contact = lazy(() => import("./pages/Contact"));
const Appointment = lazy(() => import("./pages/Appointment"));
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess"));
const Policies = lazy(() => import("./pages/Policies"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts"));
const AdminCategories = lazy(() => import("./pages/admin/AdminCategories"));
const AdminCollections = lazy(() => import("./pages/admin/AdminCollections"));
const AdminCustomers = lazy(() => import("./pages/admin/AdminCustomers"));
const AdminAI = lazy(() => import("./pages/admin/AdminAI"));
const AdminOrders = lazy(() => import("./pages/admin/AdminOrders"));
const AdminCMS = lazy(() => import("./pages/admin/AdminCMS"));

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#faf6f0]">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-amber-900 border-t-transparent" />
            <p className="mt-4 font-[Jost] text-sm tracking-[0.2em] text-amber-900/60">AURELLE</p>
          </div>
        </div>
      }
    >
      <ToastProvider>
        <ScrollToTop />
        <Routes>
          {/* Storefront */}
          <Route element={<StoreLayout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="about" element={<About />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="contact" element={<Contact />} />
            <Route path="appointment" element={<Appointment />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="order-success" element={<OrderSuccess />} />
            <Route path="policies" element={<Policies />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="verify-email" element={<VerifyEmail />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="account" element={<AccountLayout />}>
            <Route index element={<Account />} />
          </Route>

          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="login" element={<AdminLogin />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="collections" element={<AdminCollections />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="ai-records" element={<AdminAI />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="cms" element={<AdminCMS />} />
          </Route>
        </Routes>
      </ToastProvider>
    </Suspense>
  );
}