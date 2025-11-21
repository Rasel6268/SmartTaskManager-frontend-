import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";
import Home from "../pages/Home";
import UserLayout from "../layouts/UserLayout/UserLayout";
import Dashboard from "../pages/user/Dashboard";
import LoginPage from "../pages/auth/Login";
import RegisterPage from "../pages/auth/Register";
import ProtectedRoute from "./ProtectedRoute";
import Projects from "../pages/user/Projects";
import Teams from "../pages/user/Teams";
import Tesks from "../pages/user/Tesks";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/login",
        element: <LoginPage></LoginPage>,
      },
      {
        path: "/register",
        element: <RegisterPage></RegisterPage>,
      },
    ],
  },
  {
    path: "/user",
    element: <UserLayout></UserLayout>,
    children: [
      {
        path: "/user/dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard></Dashboard>
          </ProtectedRoute>
        ),
      },
      {
        path: "/user/projects",
        element: (
          <ProtectedRoute>
            <Projects />
          </ProtectedRoute>
        ),
      },
      {
        path: "/user/teams",
        element: (
          <ProtectedRoute>
            <Teams />
          </ProtectedRoute>
        ),
      },
      {
        path: "/user/tasks",
        element: (
          <ProtectedRoute>
           <Tesks />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
export default router;
