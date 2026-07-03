import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Layout from "./features/auth/components/Layout";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
import Profile from "./features/auth/pages/Profile";


export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/interview/:interviewId",
                element: <Interview />
            },
            {
                path: "/profile",
                element: <Profile />
            }
        ]
    }
])