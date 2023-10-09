
import aboutImg from "../../assets/Online Doctor-pana.svg";

const About = () => {
  return (
    <div>
      <div>
        <h1 className="text-5xl font-bold text-center">
          About <span className="text-red-400">Us</span>
        </h1>
      </div>
      <div className="flex justify-center">
        <img className="w-1/2 h-1/2" src={aboutImg} alt="" />
      </div>
      <div className=" flex justify-center my-10 p-10">
        <div className="border p-10 w-3/4">
          <p className="">
            Welcome to Green Health Care, where we are dedicated to promoting a
            healthier and happier community. We believe that everyone deserves
            the opportunity to prioritize their well-being and lead fulfilling
            lives. Our team is passionate about creating meaningful health and
            wellness experiences that empower individuals to make positive
            changes in their lives. Our approach is built on the foundational
            belief that well-being is not a privilege, but a fundamental human
            right. We understand that the pursuit of well-being is a deeply
            personal and unique journey for each person, and we are here to
            provide the guidance, support, and resources necessary to help
            individuals navigate their path towards a healthier and more
            fulfilling life. What sets Green Health Care apart is our passionate
            and dedicated team of professionals who are driven by a shared
            mission: to create meaningful health and wellness experiences that
            empower individuals to make lasting, positive changes in their
            lives. We recognize that true well-being encompasses physical
            health, mental and emotional wellness, and a sense of purpose and
            fulfillment. As such, our programs and initiatives are designed to
            address the whole person, promoting holistic health and nurturing
            personal growth.
          </p>
        </div>
      </div>

    </div>
  );
};

export default About;
