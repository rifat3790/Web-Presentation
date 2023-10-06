import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home/Home";
import Doctors from "../Pages/Doctors/Doctors";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";


const route = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout></MainLayout>,
        children: [
            {
                path: '/',
                element: <Home></Home>
            },
            {
                path: '/doctors',
                element: <Doctors></Doctors>,
                loader: () => fetch('/doctors.json'),
            },
            {
                path: '/about',
                element:<About></About>
            },
            {
                path: '/contact',
                element: <Contact></Contact>
            }
        ]
    }
])

export default route;