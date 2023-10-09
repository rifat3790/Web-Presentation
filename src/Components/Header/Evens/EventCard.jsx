/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';


const EventCard = ({ event }) => {
  const { event_name, image, id, short_description, organizer } = event;
  console.log(event);

//   console.log(event);
  return (
    <div className="card bg-base-100 shadow-xl" data-aos="fade-right">
      <figure>
        <img className="h-[228px] w-full"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{event_name}</h2>
        <div>
          <p className='font-medium'>
            <small>Booking Price: ${organizer.price}</small>
          </p>
        </div>
        <div>
          <p>
            <small>{short_description}</small>
          </p>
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
