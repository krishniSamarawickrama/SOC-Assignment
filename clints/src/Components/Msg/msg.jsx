import { useState, useEffect } from "react";
import { FaTimesCircle, FaCheckCircle } from "react-icons/fa";

export default function Showmsg({ type, msgs, setMsgs }) {
  const [msg, setMsg] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (msgs) {
      setMsg(msgs);
      setVisible(true);
      if (localStorage.getItem("noti") === "true") {
       type ==="error" ?  new Audio("../../sounds/erro.mp3").play() : new Audio("../../sounds/success.mp3").play();
      }

      const timer = setTimeout(() => {
        setVisible(false);
        setMsgs("");
        setMsg("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [msgs, type]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 flex items-start justify-end p-4 bg-black bg-opacity-0">
      <div className="bg-white rounded-2xl p-4 shadow-xl  flex items-center">
        <p
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            textAlign: "center",
            gap: "8px",
          }}
          className={`${type === "error" ? "text-red-900" : "text-green-900"} font-semibold`}
        >
          {type === "error" ? (
            <FaTimesCircle size={24} color="red" />
          ) : (
            <FaCheckCircle size={24} color="green" />
          )}
          {msg}
        </p>
      </div>
    </div>
  );
}
