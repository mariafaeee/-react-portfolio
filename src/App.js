import React, { useState } from "react";

import Navbar from "./components/NavBar/Navbar";  // Navbar component
import Header from "./components/header";        // Header component
import Projects from "./components/project";     // Projects component
import Contact from "./components/contact";      // Contact component
import Popup from "./components/popup";          // Popup component

function App() {
  const [popupData, setPopupData] = useState({ title: "", desc: "", open: false });

  const showDetails = (title, desc) => {
    setPopupData({ title, desc, open: true });
  };

  const closePopup = () => {
    setPopupData({ ...popupData, open: false });
  };

  return (
    <div className="App">
      <Header />
      <Navbar />
       <section id="projects" className="section">
        <Projects showDetails={showDetails} />
      </section>
      <div style={{ marginTop: "70px"}}>
        <Contact />
      </div>

      {popupData.open && (
        <Popup 
          title={popupData.title} 
          desc={popupData.desc} 
          closePopup={closePopup} 
        />
      )}
    </div>
  );
}

export default App;
