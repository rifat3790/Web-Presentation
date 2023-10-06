/* eslint-disable react/prop-types */
const Doctor = ({ doctor }) => {
  const { image, name, qualification, specialist } = doctor;
  console.log(doctor);
  return (
    // <div className="card bg-base-100 shadow-xl">
    //   <figure>
    //     <img className="h-[328px] w-full"
    //       src={image}
    //       alt="Shoes"
    //     />
    //   </figure>
    //   <div className="card-body">
    //     <h2 className="card-title">{name}</h2>
    //     <div className="flex">
    //     <p>{specialist}</p>
    //     <p>({qualification})</p>
    //     </div>
    //     <div className="card-actions justify-end">
    //       <button className="btn btn-primary">Buy Now</button>
    //     </div>
    //   </div>
    // </div>

    <div className="card bg-base-100 shadow-xl">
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
        <div className="w-full">
            <button className="btn btn-primary w-full">See Details</button>
        </div>
      </div>
    </div>
  );
};

export default Doctor;
