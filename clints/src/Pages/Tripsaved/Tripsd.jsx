import { useEffect,useState } from "react";

export default function SavedTrips() {
  const [saved, sersaved] = useState([]);
  const [showPopup, setShowPopup] = useState({isshow:false,imageUrl:""});
 useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await fetch("http://localhost:8000/savedTrips", {
          method: "GET", 
          credentials: "include",
        });

        const data = await res.json();
        sersaved(data)
      } catch (e) {
        console.error(e);
      }
    };

    fetchTrips();
  }, []);

  
 function formatDate(dateString) {
  const date = new Date(dateString);
  
  const options = {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  };

  return date.toLocaleDateString(undefined, options);
}

  return (
    <div className="relative flex min-h-screen flex-col bg-[#1a1a1a] overflow-x-hidden" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      <div className="px-40 flex flex-1 justify-center py-5">
        <div className="flex flex-col max-w-[960px] flex-1">

          {/* Section Title */}
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <div className="flex min-w-72 flex-col gap-3">
              <p className="text-white tracking-light text-[32px] font-bold leading-tight">Saved Trips</p>
              <p className="text-[#adadad] text-sm font-normal leading-normal">
                Access your saved travel plans and itineraries.
              </p>
            </div>
          </div>

          {/* Trips Grid */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(188px,2fr))] gap-3 p-4">
            {saved.map((trip) => (
              <div key={trip._id} className="flex flex-col gap-3 pb-3">
                <div
                  onClick={() => setShowPopup({isshow:true, imageUrl:`url(${trip.cityImage})`})}
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl"
                  style={{ backgroundImage: `url(${trip.cityImage})` }}
                ></div>
                {showPopup.isshow && (
                  <div
                    style={{
                      backgroundImage: showPopup.imageUrl,
                      backgroundSize: "contain",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "center",
                    }}
                    onClick={() => setShowPopup({ isShow: false, imageUrl: "" })}
                    className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
                  >
                  </div>
                )}
                <div>
                  <p className="text-white text-base font-medium leading-normal">{trip.cityName}</p>
                  <p className="text-white text-amber-400 text-sm font-normal leading-normal">{trip.description}</p>
                  <p className="text-[#adadad] text-sm font-normal leading-normal">{formatDate(trip.fromData)+" - "+ formatDate(trip.toData)}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
