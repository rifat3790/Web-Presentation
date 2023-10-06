import contact from '../../assets/Contact.webp'


const Contact = () => {
  return (
    // <div className="hero min-h-screen ">
    //   <div className="hero-content flex-col lg:flex-row">
    //     <div className='flex-1'>
    //     <img
    //       src={contact}
    //       className="max-w-sm rounded-lg shadow-2xl h-[340px]"
    //     />
    //     </div>
    //     <div className="flex flex-col gap-4 flex-1">
    //     <input type="text" placeholder="Name" className="input input-bordered input-secondary w-full max-w-xs" />
    //     <input type="email" placeholder="Email" className="input input-bordered input-secondary w-full max-w-xs" />
    //     <input type="number" placeholder="Phone" className="input input-bordered input-secondary w-full max-w-xs" />
    //     <textarea className="textarea textarea-secondary w-full" placeholder="Bio"></textarea>
    //     <button className="btn btn-secondary">Send</button>
    //     </div>
    //   </div>
    // </div>

    <div className='container mx-auto'>
        <div className='flex flex-col lg:flex-row justify-between'>
        <div className='flex-1'>
            <img className='p-5 rounded-xl ' src={contact} alt="" />
        </div>
        <div className="mt-5 lg:ml-10 flex flex-col gap-4 flex-1">
        <input type="text" placeholder="Name" className="input input-bordered input-secondary w-full max-w-xs" />
        <input type="email" placeholder="Email" className="input input-bordered input-secondary w-full max-w-xs" />
        <input type="number" placeholder="Phone" className="input input-bordered input-secondary w-full max-w-xs" />
        <textarea className="textarea textarea-secondary w-3/4" placeholder="Message"></textarea>
        <button className="btn btn-secondary">Send</button>
        </div>
    </div>
    </div>
  );
};

export default Contact;
