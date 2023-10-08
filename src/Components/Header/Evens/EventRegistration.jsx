import swal from 'sweetalert';


const EventRegistration = () => {


    const handleSubmit = (e) => {
        e.preventDefault();
        return swal({
            title: "Are you sure you want to register?",
            text: "Once registered, you won't be able to change your information!",
            icon: "warning",
            buttons: true,
            dangerMode: true,
          })
          .then((willDelete) => {
            if (willDelete) {
              swal("Your Registration successful", {
                icon: "success",
              });
            } else {
              swal("Registration canceled.");
            }
          });
    };

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col ">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Registration Now!!</h1>
          
        </div>
        <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
          <form onSubmit={handleSubmit} className="card-body">
            {/* Your name */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Your Name</span>
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="input input-bordered"
                required
              />
            </div>

            {/* address*/}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Father Name</span>
              </label>
              <input
                type="text"
                placeholder="Your Father Name"
                className="input input-bordered"
                
              />
            </div>

            {/* Phone number */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Phone</span>
              </label>
              <input
                type="number"
                placeholder="Your phone number"
                className="input input-bordered"
                required
              />
            </div>

            {/* Email */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="email"
                className="input input-bordered"
                required
              />
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-primary">Registration</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EventRegistration;
