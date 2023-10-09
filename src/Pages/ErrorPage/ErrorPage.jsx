import { Link } from "react-router-dom";

const ErrorPage = () => {
    return (
        <div className="mt-36 space-y-5">
            <div className="text-center">
            <h1 className="text-blue-500 text-3xl font-bold">Oops!!!!!!</h1>
            <h3 className="text-xl font-bold">404 -  Page not found</h3>
            </div>
            <div className="flex justify-center">
            <Link to="/"><button className="btn btn-primary">Go Back Home</button></Link>
            </div>
        </div>
    );
};

export default ErrorPage;