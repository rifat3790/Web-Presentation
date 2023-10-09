const MeetTeam = () => {
  return (
    <div>
      <div
      data-aos="fade-right"
        className="hero min-h-[60vh] "
        style={{
          backgroundImage:
            "url(https://i.ibb.co/RYRCt79/meet.png)",
        }}
      >
        <div className="hero-overlay bg-opacity-80"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold">Meet The Team</h1>
            <p className="mb-5">
            At Health & Wellness Events, our dedicated team is passionate about helping you embark on a journey to better health and well-being. We are a group of experienced professionals who are committed to guiding you towards a happier and healthier life.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-10">
                <div className="flex flex-col">
                    <img className="" src="https://i.ibb.co/PZ9phnt/member1.png" alt="" />
                    <h1 className="font-bold">Masud</h1>
                    <h3>Event Spotlight</h3>
                </div>
                <div className="flex flex-col">
                    <img className="" src="https://i.ibb.co/0fFLd4w/member2.png" alt="" />
                    <h1 className="font-bold">Sbila</h1>
                    <h3>Speaker Showcase</h3>
                </div>
                <div className="flex flex-col">
                    <img className="" src="https://i.ibb.co/W040p2r/member3.png" alt="" />
                    <h1 className="font-bold">Keramot</h1>
                    <h3>Wellness Blog</h3>
                    
                </div>
                <div className="flex flex-col">
                    <img className="" src="https://i.ibb.co/4V1BN5T/member4.png" alt="" />
                    <h1 className="font-bold">Meem</h1>
                    <h3>Community Connection</h3>
                </div>
            </div>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetTeam;
