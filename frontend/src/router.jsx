import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./features/auth/components/Login";
import Register from "./features/auth/components/Register";
import Home from "./components/Home/Home";
import Profile from "./features/auth/components/Profile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },

  {
    path: "*",
    element: <Navigate to="/" />,
  },
]);

export default router;