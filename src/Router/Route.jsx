import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home/Home";
import Doctors from "../Pages/Doctors/Doctors";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";
import Login from './../Pages/Login/Login';
import Register from "../Pages/Register/Register";
import DoctorsDetais from "../Components/DoctorsDetails/DoctorsDetais";
import EventDetails from "../Components/Header/Evens/EventDetails";
import PrivateRoute from "./PrivateRoute";
import EventRegistration from "../Components/Header/Evens/EventRegistration";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";


const route = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout></MainLayout>,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                path: '/',
                element: <Home></Home>,
                loader: () => fetch('/events.json')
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
                element: <PrivateRoute><Contact></Contact></PrivateRoute>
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
                element: <PrivateRoute><DoctorsDetais></DoctorsDetais></PrivateRoute>,
                loader: () => fetch('/doctors.json')
            },
            {
                path: '/event/:id',
                element: <PrivateRoute><EventDetails></EventDetails></PrivateRoute>,
                loader: () => fetch('/events.json')
            },
            {
                path: '/event-registration',
                element:<PrivateRoute><EventRegistration></EventRegistration></PrivateRoute>
            }
        ]
    }
])

export default route;