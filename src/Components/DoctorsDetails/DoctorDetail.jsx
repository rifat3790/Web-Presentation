/* eslint-disable react/prop-types */

const DoctorDetail = ({ card }) => {
  const {
    image,
    name,
    qualification,
    specialist,
    description,
    experience,
    fee,
    id,
  } = card;
  return (
    <div className="my-32">
      <div className="relative flex h-full w-full max-w-[48rem] flex-row rounded-xl bg-white bg-clip-border text-gray-700 shadow-md mx-auto">
        <div className="relative m-0 w-2/5 shrink-0 overflow-hidden rounded-xl rounded-r-none bg-white bg-clip-border text-gray-700">
          <img src={image} alt="image" className="h-full w-full object-cover" />
        </div>
        <div className="p-6">
          <h6 className="mb-4 block font-sans text-base font-semibold uppercase leading-relaxed tracking-normal text-pink-500 antialiased">
            {name}
          </h6>
          <h4 className="mb-2 block font-sans text-2xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">
            <div className="flex gap-2">
              <p>{specialist}</p>
              <p>({qualification})</p>
            </div>
          </h4>
          <p className="mb-8 block font-sans text-base font-normal leading-relaxed text-gray-700 antialiased">
            {description}
          </p>
          <p className="font-bold">Consultation Fee: ${fee} + 5% Vat</p>
          <p>Total Experience: {experience}+ years.</p>
          <div>
          <a className="inline-block" href="#">
            <button
              className="flex select-none items-center gap-2 rounded-lg py-3 px-6 text-center align-middle font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              type="button"
            >
              {/* Open the modal using document.getElementById('ID').showModal() method */}
              <button
                className=""
                onClick={() => document.getElementById(id).showModal()}
              >
                Call For Appoint
              </button>
              <dialog id={id} className="modal">
                <div className="modal-box">
                  <h3 className="font-bold text-lg">{name}</h3>
                  <p className="py-4">
                    {specialist} ({qualification})
                  </p>
                  <div className="modal-action">
                    <form method="dialog">
                      {/* if there is a button in form, it will close the modal */}
                      <button className="btn">Close</button>
                    </form>
                  </div>
                </div>
              </dialog>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                ></path>
              </svg>
            </button>
          </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetail;
