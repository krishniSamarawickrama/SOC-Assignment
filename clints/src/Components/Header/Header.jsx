import React, { useState } from 'react';
import { FaBellSlash, FaBell } from "react-icons/fa";
import { Link } from 'react-router-dom';

export default function Navbar() {
const user = JSON.parse(localStorage.getItem("user") || "{}"); 
  const [noti, setNoti] = useState(() => localStorage.getItem('noti') === 'true');
  const toggleNoti = () => {
    const newVal = !noti;
    setNoti(newVal);
    localStorage.setItem('noti', newVal);
    const path = newVal ? "../../sounds/notif.mp3"  : "../../sounds/notis.mp3"  ;
    const audio = new Audio(path);
    
    audio.play()
  };

  return (
    <header className="flex items-center justify-between border-b border-solid border-b-[#363636] px-10 py-3">
      <div className="flex items-center gap-8">
        <Link to="/">
          <div className="flex items-center gap-4 text-white">
            <div className="size-4">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z" fill="currentColor" />
              </svg>
            </div>
            <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">TravelMate</h2>
          </div>
        </Link>

        <div className="flex items-center gap-9">
          <Link className="text-white text-sm font-medium leading-normal" to="/">Dashboard</Link>
          <Link className="text-white text-sm font-medium leading-normal" to="/currency-converter">Currency Converter</Link>
          <Link className="text-white text-sm font-medium leading-normal" to="/weather">Weather</Link>
          <Link className="text-white text-sm font-medium leading-normal" to="/country-info">Country Info</Link>
          <Link className="text-white text-sm font-medium leading-normal" to="/saved-trips">Saved Trips</Link>
        </div>
      </div>

      <div className="flex flex-1 justify-end gap-14">
        <button
          onClick={toggleNoti}
          className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-[#363636] text-white gap-2 text-sm font-bold"
        >
          {noti ? <FaBell size={24} /> : <FaBellSlash size={27} />}
        </button>

        <Link
          to="/profile"
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10  mb-3"
          style={{
            backgroundImage:
              'url("https://www.clipartmax.com/png/middle/258-2582267_circled-user-male-skin-type-1-2-icon-male-user-icon.png")',
          }}
    
        ><p className="text-[10px] mt-10">{user?.displayName}</p></Link>

      </div>
    </header>
  );
}
