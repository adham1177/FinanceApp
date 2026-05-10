import { createBrowserRouter } from "react-router";
import App from "../App";
import CompanyPage from "../Pages/CompanyPage/CompanyPage";
import ExplorePage from "../Pages/ExplorePage/ExplorePage";
import HomePage from "../Pages/HomePage/HomePage";
import DesignPage from "../Pages/DesignPage/DesignPage";
import LoginPage from "../Pages/LoginPage/LoginPage";
import RegisterPage from "../Pages/RegisterPage/RegisterPage";
import ProtectedRoutes from "./ProtectedRoutes";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "",
                element: <HomePage />
            },
            {
                path: "login",
                element: <LoginPage />
            },
            {
                path: "register",
                element: <RegisterPage />
            },
            {
                path: "explore",
                element: <ExplorePage />
            },
            {
                path: "design-guide",
                element: <DesignPage />
            },
            {
                path: "company/:ticker",
                element: <ProtectedRoutes><CompanyPage /></ProtectedRoutes>
            }
        ]
    }
])