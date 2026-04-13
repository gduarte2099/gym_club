import React from "react";
import "./JoinUs.css";
//import emailJs from '@emailjs/browser'

const JoinUs = () => {
  //const form = useRef();
  return (
    <div className="join-us" id="join-us">
      <div className="left-j">
        <hr />
        <div>
          <span className="stroke-text">LISTO PARA</span>
          <span>SUBIR DE NIVEL</span>
        </div>
        <div>
          <span>TU CUERPO</span>
          <span className="stroke-text">CON NOSOTROS?</span>
        </div>
      </div>
      <div className="right-j">
        <form action="" className="email-container">
          <input
            type="email"
            name="user_email"
            placeholder="Ingresa tu correo"
          />
          <button className="btn btn-j">Únete ahora</button>
        </form>
      </div>
    </div>
  );
};

export default JoinUs;
