import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";
import swal from 'sweetalert';

const Register = () => {

  const {createUser, updateUserProfile} = useContext(AuthContext);


  const handleRegister= (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    console.log(e.currentTarget);
    const name = form.get('name');
    const photo = form.get('photo');
    const email = form.get('email');
    const password = form.get('password');

    if (password.length < 6) {
      swal("Error", "Password must be at least 6 characters long.", "error");
      return;
    }
  
    const uppercaseRegex = /[A-Z]/;
  
    if (!uppercaseRegex.test(password)) {
      swal("Error", "Password must not contain any uppercase letters.", "error");
      return;
    }
  
    const specialCharRegex = /[^A-Za-z0-9]/;
  

    if (!specialCharRegex.test(password)) {
      swal("Error", "Password must not contain any special characters.", "error");
      return;
    }
  

    console.log(password);
    console.log(email, name, photo);

    createUser(email, password)
    .then(result => {
      swal("Success!", "Your Registration successful.", "success");
      const userInfo = {displayName: name, photoURL: photo};
      updateUserProfile(userInfo)
      .then(() => {console.log('profile updated successfully')})
      .catch(err => console.error('error while update user profile',err));
    })
    .catch(error => {
      swal("Error", error.message, "error");
      console.error(error.message);
    })

  };

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col ">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Registration Now!</h1>
         
        </div>
        <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
          <form onSubmit={handleRegister} className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                placeholder="Name"
                name="name"
                className="input input-bordered"
                
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Image Link</span>
              </label>
              <input
                type="text"
                placeholder="Photo Url"
                name="photo"
                className="input input-bordered"
                
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Email"
                name="email"
                className="input input-bordered"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="Password"
                name="password"
                className="input input-bordered"
                required
              />
              
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-primary">Register</button>
            </div>
          </form>
          <p className="text-center">Already have an account? Please <Link to="/login" className="font-bold text-blue-600">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
