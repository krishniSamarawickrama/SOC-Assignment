import { useState, useEffect } from "react";
import Loading from "../../Components/Loadin/Loding";
import getTodayAndNextWeek from "../../../Hooks/UseState";
import { saveactivity } from '../../../Hooks/API';



export default function Country({ setType, setMsg }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [country, setCountry] = useState("");
  const [countryData, setCountryData] = useState(null);
  const [input, setInput] = useState("");
  const [cityData, setCityData] = useState([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [cityname, setCityName] = useState([]);
  const [showPopup, setShowPopup] = useState({ isshow: false, imageUrl: "" });
  // Incremental fetch of city info + images
  async function getCitiesByCountry(country, maxImages = 10) {
    setLoadingCities(true);
    setType("success");
    setMsg("new country data detected");
    const newCityData = [];
    try {
      const res = await fetch("https://countriesnow.space/api/v0.1/countries/cities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country }),
      });
      const data = await res.json();
      const cities = data.data.slice(0, 100);
      let count = 0;

      for (const city of cities) {
        if (count >= maxImages) break;
        try {
          const imgRes = await fetch(
            `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&titles=${encodeURIComponent(
              city
            )}&piprop=original`
          );
          const imgData = await imgRes.json();
          const pages = imgData.query.pages;
          const pageId = Object.keys(pages)[0];
          const imageUrl = pages[pageId]?.original?.source;
          if (!imageUrl) continue;

          const infoRes = await fetch(
            `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(
              city
            )}&country=${encodeURIComponent(country)}&format=json`
          );
          const infoData = await infoRes.json();
          const info = infoData[0] || {};

          // Add to local array
          newCityData.push({
            city,
            info: {
              lat: info.lat,
              lon: info.lon,
              display_name: info.display_name,
            },
            imageUrl,
          });

          count++;
        } catch {
          continue;
        }
      }

      // Update state with all collected data
      setCityData(prev => [...prev, ...newCityData]);

      // Save the local data (not state)
      savedata(newCityData, country);
    } catch {
      setType("error");
      setMsg("Error fetching cities!");
    } finally {
      setLoadingCities(false);
    }
  }

  const savedata = async (cityData, country) => {
    try {
      const res = await fetch("http://localhost:8000/savedTrips/country", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ country, cityData }),
      });
      const respons = await res.json();
      if (respons.success) {
        setType("success");
        setMsg(respons.message);
      } else {
        setType("error");
        setMsg(respons.message);
      }
    } catch (e) {
      console.log(e);
      setType("error");
      setMsg("Not found");
    }
  };

  useEffect(() => {
    if (!country) return;
    setCityData([]);
    setCountryData(null);
    restcountries(country)
  }, [country]);

  const countrydata = (country) => {
    fetch(`http://localhost:8000/savedTrips/countrydata/?Countrys=${country}`, {
      method: "Get",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.data.cityData) {
          setCityData(data.data.cityData);
        } else {
          getCitiesByCountry(country);
        }
      })
      .catch(() => {
        setType("error");
        setMsg("Server error!");
      });
  }

  const savedTrips = () => {
    fetch("http://localhost:8000/savedTrips", {
      method: "Get",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setCityName(data.map((city) => city.cityName))
        } else {
          setType("error");
          setMsg(data.message);
        }

      })
      .catch(() => {
        setType("error");
        setMsg("Server error!");
      });
  }
  const restcountries = (country) => {
    fetch(`https://restcountries.com/v3.1/name/${country}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data[0]) {
          setCountryData(data[0]);
          countrydata(country)
          savedTrips();
          saveactivity("Country Information", country, setType, setMsg)

        } else {
          setType("error");
          setMsg("Country not found!");
        }
      })
      .catch(() => {
        setType("error");
        setMsg("Server error!");
      });
  }

  const savedtrip = async (image, city, display_name) => {
    const { today, nextWeek } = getTodayAndNextWeek();
    try {
      const res = await fetch("http://localhost:8000/savedTrips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ image, city, display_name, today, nextWeek }),
      });
      const respons = await res.json();
      if (respons.success) {
        setType("success");
        setMsg(respons.message);
        setCityName((prev) => [...prev, city]);
        saveactivity("Saved Trip", country + " -> " + city, setType, setMsg)
      } else {
        setType("error");
        setMsg(respons.message);
      }
    } catch (e) {
      console.log(e);
      setType("error");
      setMsg("Not found");
    }
  };

  const DeleteTrip = async (city) => {
    try {
      const res = await fetch(`http://localhost:8000/savedTrips/${city}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      const respons = await res.json();
      if (respons.success) {
        setType("success");
        setMsg(respons.message);
        setCityName((prev) => prev.filter((c) => c !== city));
        saveactivity("Delete Trip", country + " -> " + city, setType, setMsg)
      } else {
        setType("error");
        setMsg(respons.message);
      }
    } catch (e) {
      console.log(e);
      setType("error");
      setMsg("Error deleting");
    }
  };


  return (
    <div
      className="relative flex min-h-screen flex-col bg-[#1a1a1a] overflow-x-hidden"
      style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
    >
      <div className="px-40 flex flex-1 justify-center py-5">
        <div className="flex flex-col max-w-[960px] flex-1">
          <div className="px-4 py-3">
            <label className="flex flex-col min-w-40 h-12 w-full">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-[#adadad] flex border-none bg-[#363636] items-center justify-center pl-4 rounded-l-lg border-r-0">
                  🔍
                </div>
                <input
                  onChange={(e) => setInput(e.target.value)}
                  value={input.toUpperCase()}
                  placeholder="Search for a country"
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#363636] h-full placeholder:text-[#adadad] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                  onKeyDown={(e) => e.key === "Enter" && setCountry(input.toUpperCase())}
                />
              </div>
            </label>
          </div>
          {country ? <>
          <div className="@container">
            <div className="@[480px]:px-4 @[480px]:py-3">
              <div
                className=" bg-center bg-no-repeat  flex flex-col justify-end overflow-hidden bg-[#1a1a1a] @[280px]:rounded-lg min-h-[418px]"
                style={{
                  backgroundImage: countryData
                    ? `url(${countryData.flags?.png})`
                    : `url("https://via.placeholder.com/300x200")`,
                }}
              ></div>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-3 p-4">
            <p className="text-white tracking-light text-[32px] font-bold leading-tight min-w-72">
              {countryData?.name?.common || "Country Name"}
            </p>
          </div>

          <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6"></div>

          
        
            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
              Overview
            </h2>
          <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
            {countryData?.name?.common || "Country Name"} is a vibrant nation
            known for its rich history, diverse landscapes, and welcoming
            culture. From bustling cities to serene natural wonders, it offers a
            unique blend of experiences for every traveler.
            </p> 

          <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
            Visa Requirements
          </h2>
          <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
            Visa requirements vary depending on your nationality. Please check
            with the embassy or consulate of {countryData?.name?.common || "thiscountry"} in your country for the most up-to-date information.
            </p>

          <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
            Top Cities
            </h2>
          </>
            : ""}
          <div className="flex flex-wrap gap-4 px-4 py-6">
            {cityData.length > 0 ? (
              cityData.map((city, idx) => (
                <div
                  key={idx}
                  className="flex min-w-72 flex-1 flex-col gap-2 rounded-lg border border-[#4d4d4d]"
                >
                  <div className="overflow-hidden rounded-t-lg">

                    <img
                      onClick={() => setShowPopup({ isshow: true, imageUrl: city.imageUrl })}
                      src={city.imageUrl}
                      alt={city.city}
                      className="w-full h-40 object-cover transform hover:scale-105 transition-transform duration-300"
                    />
                    {showPopup.isshow && (
                      <div
                        className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
                        onClick={() => setShowPopup(false)}
                      >
                        <img
                          src={showPopup.imageUrl}
                          className="w-4/5 h-auto rounded-xl shadow-xl"
                        />
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex flex-col gap-2">
                    <p className="text-white text-base font-medium leading-normal">
                      {city.city}
                    </p>
                    <p className="text-white text-sm leading-normal">
                      {city?.info?.display_name || "Location info not available"}
                    </p>
                    {cityname?.includes(city.city) ? (
                      <button
                        className="bg-red-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center w-[134px]"
                        onClick={() => DeleteTrip(city.city, user._id)}
                      >
                        <span className="text-white">Deleted Trips</span>
                      </button>
                    ) : (
                      <button
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center w-[125px]"
                        onClick={() =>
                          savedtrip(city.imageUrl, city.city, city.info.display_name)
                        }
                      >
                        <span>Saved Trips</span>
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : loadingCities ? (
              <Loading />
            ) : (
             ""
            )}
          </div>
        </div>
      </div>
    </div>
  );
}