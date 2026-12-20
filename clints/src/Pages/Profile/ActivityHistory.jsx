import { useEffect, useState,useRef } from "react";
export default function ActivityHistory({ setType, setMsg }) {
  const [Recent_Activity, setRecentActivity] = useState([])
  const [Older_Activity, setOlderActivity] = useState([])
  const effectRan = useRef(false);
 const getActivity = async () => {
    try {
      const res = await fetch("http://localhost:8000/activity", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      const respons = await res.json();
      if (respons.success) {
        setRecentActivity(respons.Recent_Activity);
        setOlderActivity(respons.Older_Activity);
      } else {
        setType("error");
        setMsg(respons.message);
      }
    } catch (e) {
      console.error(e);
      setType("error");
      setMsg("Not found");
    }
  };

useEffect(() => {
  if (effectRan.current) return;
  effectRan.current = true;
  getActivity();
}, []);
function timeAgo(isoString) {
  const now = new Date();
  const past = new Date(isoString);
  const diff = now - past; // difference in milliseconds

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days > 0) return days === 1 ? "1 day ago" : `${days} days ago`;
  if (hours > 0) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  if (minutes > 0) return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`;
  return seconds <= 1 ? "just now" : `${seconds} seconds ago`;
}
  const a ={
   "Currency Conversion": "M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z",
    "Weather Check": "M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z",
    "Country Information": "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM101.63,168h52.74C149,186.34,140,202.87,128,215.89,116,202.87,107,186.34,101.63,168ZM98,152a145.72,145.72,0,0,1,0-48h60a145.72,145.72,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.79a161.79,161.79,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154.37,88H101.63C107,69.66,116,53.13,128,40.11,140,53.13,149,69.66,154.37,88Zm19.84,16h38.46a88.15,88.15,0,0,1,0,48H174.21a161.79,161.79,0,0,0,0-48Zm32.16-16H170.94a142.39,142.39,0,0,0-20.26-45A88.37,88.37,0,0,1,206.37,88ZM105.32,43A142.39,142.39,0,0,0,85.06,88H49.63A88.37,88.37,0,0,1,105.32,43ZM49.63,168H85.06a142.39,142.39,0,0,0,20.26,45A88.37,88.37,0,0,1,49.63,168Zm101.05,45a142.39,142.39,0,0,0,20.26-45h35.43A88.37,88.37,0,0,1,150.68,213Z",
    "Saved Trip": "M240,144a16,16,0,0,0-16-16H224V104a16,16,0,0,0-16-16H48A16,16,0,0,0,32,104v24H32a16,16,0,0,0,0,32v24a16,16,0,0,0,16,16h16a16,16,0,0,0,32,0h64a16,16,0,0,0,32,0h16a16,16,0,0,0,16-16V176A16,16,0,0,0,240,144ZM64,176a16,16,0,1,1,16-16A16,16,0,0,1,64,176Zm128,0a16,16,0,1,1,16-16A16,16,0,0,1,192,176Z",
    "Delete Trip": "M216 56H168l-8-16a8 8 0 0 0-7-4H103a8 8 0 0 0-7 4l-8 16H40a8 8 0 0 0 0 16h8v144a16 16 0 0 0 16 16h128a16 16 0 0 0 16-16V72h8a8 8 0 0 0 0-16zM96 72h64l4-8H92zM192 216H64V72h128z",
  }
    return (
        <>
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Recent Activity</h3>
       
        {Recent_Activity.length > 0 ? (Recent_Activity.map((acyivity, idx) => (
         
          <div key={idx} className="flex items-center gap-4 bg-[#1a1a1a] px-4 min-h-[72px] py-2">
            <div className="text-white flex items-center justify-center rounded-lg bg-[#363636] shrink-0 size-12" data-icon="CurrencyDollar" data-size="24px" data-weight="regular">
              <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                <path
                  d={a[acyivity.activitytype]}
                ></path>
              </svg>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-white text-base font-medium leading-normal line-clamp-1">{acyivity.activitytype +" : "+ acyivity.information}</p>
              <p className="text-[#adadad] text-sm font-normal leading-normal line-clamp-2">{timeAgo(acyivity.createdAt)}</p>
            </div>
          </div>
          ))
) : (
  <p className="text-gray-400 text-center py-4">No recent activity found</p>
)}
            <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Older Activity</h3>
          {Older_Activity.length > 0 ? (Older_Activity.map((acyivity, idx) => (
         
          <div key={idx} className="flex items-center gap-4 bg-[#1a1a1a] px-4 min-h-[72px] py-2">
            <div className="text-white flex items-center justify-center rounded-lg bg-[#363636] shrink-0 size-12" data-icon="CurrencyDollar" data-size="24px" data-weight="regular">
              <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                <path
                  d={a[acyivity.activitytype]}
                ></path>
              </svg>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-white text-base font-medium leading-normal line-clamp-1">{acyivity.activitytype +" : "+ acyivity.information}</p>
              <p className="text-[#adadad] text-sm font-normal leading-normal line-clamp-2">{timeAgo(acyivity.createdAt)}</p>
            </div>
          </div>
          ))
) : (
  <p className="text-gray-400 text-center py-4">No recent activity found</p>
)}
        </>
    );
}