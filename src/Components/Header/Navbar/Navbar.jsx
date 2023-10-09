import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../../Provider/AuthProvider";

const Navbar = () => {

  const {user, logout} = useContext(AuthContext);

  const handleSignOut = () => {
    logout()
    .then()
    .catch(error => console.log(error))
  };

  const navLink = (
    <>
      <li>
          <NavLink
            to="/"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "text-[#FF444A] underline" : ""
            }
          >
            Home
          </NavLink>
        </li>
      <li>
          <NavLink
            to="/doctors"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "text-[#FF444A] underline" : ""
            }
          >
            Doctors
          </NavLink>
        </li>
      <li>
          <NavLink
            to="/about"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "text-[#FF444A] underline" : ""
            }
          >
            About Us
          </NavLink>
        </li>
      <li>
          <NavLink
            to="/contact"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "text-[#FF444A] underline" : ""
            }
          >
            Contact Us
          </NavLink>
        </li>
      
    </>
  );

  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {navLink}
          </ul>
        </div>
        <Link to='/' className="btn btn-ghost normal-case text-xl text-green-600">Green Health Care</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="gap-4 menu-horizontal px-1">
            {navLink}
        </ul>
      </div>
      <div className="navbar-end gap-2">
        {
          user ? 
          <>
          <div className="hidden sm:block">
          {
            user.displayName
          }
          </div>
          <img style={{width:'50px', height:'50px', borderRadius:'50%'}} src={user.photoURL} alt="" />
          <button onClick={handleSignOut} className="btn btn-secondary">Sign Out</button>
          </>
          :
          <Link to="/login"><button className="btn btn-secondary">Login</button></Link>
        }

        <div className="hidden sm:block">
        <Link to="/register"><button className="btn btn-primary">Register</button></Link>
        </div>
        
      </div>
    </div>
  );
};

export default Navbar;
