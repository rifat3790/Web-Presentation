import { useLoaderData } from "react-router-dom";
import Banner from "../../Components/Header/Banner/Banner";
import EventCard from "../../Components/Header/Evens/EventCard";

const Home = () => {
  const events = useLoaderData();
  // console.log(events);

  return (
    <div>
      <h2 className="text-3xl">This is home</h2>
      <Banner></Banner>
      
      <div className="mt-20">
      <h1 className="mb-10 text-5xl text-center font-bold">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {events?.map((event) => (
          <EventCard key={event.id} event={event}></EventCard>
        ))}
      </div>
      </div>
    </div>
  );
};

export default Home;
