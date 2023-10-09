/* eslint-disable react/no-unescaped-entities */

import { useLoaderData } from "react-router-dom";
import Banner from "../../Components/Header/Banner/Banner";
import EventCard from "../../Components/Header/Evens/EventCard";
import faq from "../../assets/faq.png"
import MeetTeam from "../../Components/Header/MeetTeam/MeetTeam";

const Home = () => {
  const events = useLoaderData();
  // console.log(events);

  return (
    <div className="mt-10">
      <div className="container mx-auto">
        <Banner></Banner>
      </div>

      <div className="container mx-auto mt-20">
        <h1 className="mb-10 text-5xl text-center font-bold">Our Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {events?.map((event) => (
            <EventCard key={event.id} event={event}></EventCard>
          ))}
        </div>
      </div>

      <div className="container mx-auto my-20">
      <MeetTeam></MeetTeam>
      </div>

      {/* Faq */}
      <div data-aos="fade-right" className="container mx-auto mt-20 mb-20">
        <h1 className="text-5xl text-center font-bold">Frequently Asked <span className="text-[#E76F51]">Questions</span></h1>
      <div className="mt-20 flex flex-col lg:flex-row">
        <div className="flex-1">
          <img src={faq} alt="" />
        </div>

        {/* FaQ only */}
        <div className="space-y-5 flex-1">
        <div className="collapse collapse-arrow bg-base-200">
          <input type="radio" name="my-accordion-2" checked="checked" />
          <div className="collapse-title text-xl font-medium">
          What is a health and wellness event?
          </div>
          <div className="collapse-content">
            <p>A health and wellness event is an organized gathering or activity that focuses on promoting physical, mental, and emotional well-being. These events often include workshops, seminars, fitness classes, and other activities designed to help participants improve their overall health.</p>
          </div>
        </div>
        <div className="collapse collapse-arrow bg-base-200">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title text-xl font-medium">
          Why are health and wellness events important?
          </div>
          <div className="collapse-content">
            <p>Health and wellness events are important because they provide individuals with opportunities to learn about and adopt healthy lifestyles. They offer education, support, and motivation for people looking to make positive changes in their lives.</p>
          </div>
        </div>
        <div className="collapse collapse-arrow bg-base-200">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title text-xl font-medium">
          How can I find local health and wellness events in my area?
          </div>
          <div className="collapse-content">
            <p>You can find local health and wellness events by checking community bulletin boards, searching online event listings, following social media accounts of local fitness centers and wellness organizations, or contacting local health agencies and community centers.</p>
          </div>
        </div>
        <div className="collapse collapse-arrow bg-base-200">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title text-xl font-medium">
          What types of activities are typically offered at health and wellness events?
          </div>
          <div className="collapse-content">
            <p>Health and wellness events may offer a wide range of activities, including yoga and meditation sessions, nutrition workshops, fitness classes, mental health seminars, cooking demonstrations, and health screenings. The specific activities can vary depending on the event's focus and goals.</p>
          </div>
        </div>
        </div>
      </div>
      </div>
      {/* End */}
      
      
    </div>
  );
};

export default Home;
