/* eslint-disable react/prop-types */
import { CiLocationOn } from 'react-icons/ci';
import { BsCalendar2DateFill } from 'react-icons/bs';
import { Link } from 'react-router-dom';


const EventCard = ({ event }) => {
  const { event_name, date, location, image, id } = event;

//   console.log(event);
  return (
    <div className="card bg-base-100 shadow-xl">
      <figure>
        <img className="h-[228px] w-full"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{event_name}</h2>
        <div className="">
            <p className='flex items-center gap-2'><BsCalendar2DateFill></BsCalendar2DateFill> {date}</p>
            <p className='flex items-center gap-2'><CiLocationOn></CiLocationOn> {location}</p>
        </div>
        <Link to={`/event/${id}`}>
        <div className="w-full">
            <button className="btn btn-secondary w-full">See Details</button>
        </div>
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
