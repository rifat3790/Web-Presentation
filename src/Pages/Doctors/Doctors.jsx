import { useLoaderData } from "react-router-dom";
import Doctor from "./Doctor";

const Doctors = () => {

    const doctors = useLoaderData();

    return (
        <div>
            <h2 className="text-2xl md:text-3xl lg:text-5xl text-center font-bold my-10">Our Medical Service</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {
                doctors.map(doctor => <Doctor key={doctor.id} doctor={doctor} ></Doctor>)
            }
            </div>
        </div>
    );
};

export default Doctors;