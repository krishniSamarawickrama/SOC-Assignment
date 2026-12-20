 export const saveactivity = async(activitytype, country,setType, setMsg) => {
     try {
      const res = await fetch("http://localhost:8000/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ activitytype, information:country}),
      });
      const respons = await res.json();
      if (!respons.success) {
        setType("error");
        setMsg(respons.message);
      }
    } catch (e) {
      console.log(e);
      setType("error");
      setMsg("Not found");
    }
  }