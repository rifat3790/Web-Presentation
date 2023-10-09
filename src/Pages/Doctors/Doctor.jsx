import { Link } from "react-router-dom";

/* eslint-disable react/prop-types */
const Doctor = ({ doctor }) => {
  const { image, name, qualification, specialist,id } = doctor;
//   console.log(doctor);
  return (

    <div data-aos="fade-right" className="card bg-base-100 shadow-xl">
      <figure className="">
        <img
          src={image}
          alt="Shoes"
          className="h-[328px] w-full rounded-xl"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{name}</h2>
        <div className="flex gap-2">
            <p>{specialist}</p>
            <p>({qualification})</p>
        </div>
        <Link to={`${id}`}>
        <div className="w-full">
            <button className="btn btn-primary w-full">See Details</button>
        </div>
        </Link>
      </div>
    </div>
  );
};

export default Doctor;
