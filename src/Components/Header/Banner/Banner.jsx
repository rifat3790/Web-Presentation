import { Link } from "react-router-dom";


const Banner = () => {
  return (
    <div
    data-aos="fade-right"
      className="hero min-h-screen"
      style={{
        backgroundImage:
          "url(https://i.ibb.co/VwFvJ06/Bannerbg.jpg)",
      }}
    >
      <div className="hero-overlay bg-opacity-80 "></div>
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-md ">
          <h1 className="mb-5 text-5xl font-bold">Wellness Adventure Day</h1>
          <p className="mb-5">
          Join us for a day of adventure and well-being! Embark on a journey of outdoor activities, fitness challenges, and mindfulness practices in a picturesque natural setting. Recharge your body and soul while having fun in the great outdoors.
          </p>
          <Link to="/contact"><button className="btn btn-primary">Contact Us</button></Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;
