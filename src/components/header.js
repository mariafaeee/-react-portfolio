import React from "react";
import "../styles.css";


function Header() {
  return (
    <header className="profile-section">
      <div className="profile-text">
        <h1>Maria Fae Escobin</h1>
        <p>BS Computer Science Student at De La Salle Lipa</p>
      </div>

      <div className="profile-photo">
        <img src="/Pp.jpg" alt="Maria Fae Escobin" />
      </div>
    </header>
  );
}

export default Header;
