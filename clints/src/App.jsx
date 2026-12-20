import './index.css';
import Body from './Body.jsx';
import { BrowserRouter as Router } from "react-router-dom";
import './App.css';
import { useState } from 'react';
import Header from './components/Header/Header.jsx';
import GoogleLoginPopup from './Components/Login/Login.jsx';
import Showmsg from './Components/Msg/msg.jsx';

function App() {
  const [type, settype] = useState("");
  const [msgs, setmsgs] = useState("");

  return (
    <Router>
      <div className="app-layout">
        <Header className="header" />
        <Body className="main"setType={settype} setMsg={setmsgs}/>
        <GoogleLoginPopup />
        <Showmsg type={type} msgs={msgs} setMsgs={setmsgs}/>
      </div>
    </Router>
  );
}
export default App;
