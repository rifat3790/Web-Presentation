import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import EventDetailsCard from "./EventDetailsCard";

const EventDetails = () => {

    const events = useLoaderData();
     const {id} = useParams();
    const [event, setEvent] = useState({});

    const intId = parseInt(id);
    
    useEffect(()=>{
        const findCard = events?.find(card =>card.id === intId);
        
        setEvent(findCard);

    },[events, intId]);
    // console.log(event);

    return (
        <div>
            <EventDetailsCard event={event}></EventDetailsCard>
        </div>
    );
};

export default EventDetails;