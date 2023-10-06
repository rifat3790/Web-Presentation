import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home/Home";
import Doctors from "../Pages/Doctors/Doctors";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";
import Login from './../Pages/Login/Login';
import Register from "../Pages/Register/Register";
import DoctorsDetais from "../Components/DoctorsDetails/DoctorsDetais";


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
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/register',
                element: <Register></Register>
            },
            {
                path: 'doctors/:id',
                element: <DoctorsDetais></DoctorsDetais>,
                loader: () => fetch('/doctors.json')
            }
        ]
    }
])

export default route;