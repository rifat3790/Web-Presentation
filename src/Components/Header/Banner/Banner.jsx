import { Link } from 'react-router-dom';
import banner from '../../../assets/banner4.png'

const Banner = () => {
  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <img
          src={banner}
          className="max-w-sm rounded-lg shadow-2xl"
        />
        <div>
          <h1 className="text-5xl font-bold">Box Office News!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat <br /> fugiat ut assumenda
            excepturi exercitationem quasi. <br /> In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <Link to="/doctors"><button className="btn btn-primary">Find Doctors</button></Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;
