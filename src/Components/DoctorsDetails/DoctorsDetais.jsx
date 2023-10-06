import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import DoctorDetail from "./DoctorDetail";

const DoctorsDetais = () => {
     const cards = useLoaderData();
     const {id} = useParams();
    const [card, setCard] = useState({});

    const intId = parseInt(id);
    
    useEffect(()=>{
        const findCard = cards?.find(card =>card.id === intId);
        
        setCard(findCard);

    },[cards, intId]);
    console.log(card);
    

    return (
        <div>
            <DoctorDetail card={card}></DoctorDetail>
        </div>
    );
};

export default DoctorsDetais;