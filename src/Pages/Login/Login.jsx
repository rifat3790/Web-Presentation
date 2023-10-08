import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";
import swal from 'sweetalert';

/* eslint-disable react/no-unescaped-entities */
const Login = () => {


  const {signIn} = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  console.log(location);


  const handleLogin= (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    console.log(e.currentTarget);

    const email = form.get('email');
    const password = form.get('password');

    console.log(email, password);
    signIn(email, password)
    .then(result => {
      swal("Success!", "Login successful", "success");
      console.log(result.user);

      navigate(location?.state ? location.state: '/')
    })
    .catch(error =>{
      swal("Error", error.message, "error");
      console.error(error);
    })

  };

  return (
    <div className="">
      <div className="hero min-h-screen bg-base-200 ">
  <div className="hero-content flex-col ">
    <div className="text-center">
      <h1 className="text-5xl font-bold">Login now!</h1>
    </div>
    <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
      <form onSubmit={handleLogin} className="card-body">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input type="email" placeholder="Email"
          name="email"
           className="input input-bordered" required />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input type="password" placeholder="Password" 
          name="password"
          className="input input-bordered" required />
          <label className="label">
            <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
          </label>
        </div>
        <div className="form-control mt-6">
          <button className="btn btn-primary">Login</button>
          <hr className="mt-3" />
          <h2 className="text-xl text-center font-medium">Or</h2>
          <hr />
          <button className="mt-3 btn btn-success">Google</button>
        </div>
      </form>
      <p>Don't have an account? please <Link className="font-bold text-blue-600" to="/register">Register</Link></p>
    </div>
  </div>
</div>
    </div>
  );
};

export default Login;
