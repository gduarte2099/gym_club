//puedes usar es7 para instalar snipets de react
import React from "react";
import "./Hero.css";
import Header from "../Header/Header";
import hero_image from "../../assets/hero_image.png";
import hero_image_back from "../../assets/hero_image_back.png";
import Heart from "../../assets/heart.png";
//import Calories from "../../assets/calories.png";
import { motion } from "framer-motion";
import NumberCounter from "number-counter";

const Hero = () => {
  const transition = { type: "spring", duration: 3 };
  const mobile = window.innerWidth <= 768 ? true : false;
  return (
    <div className="hero">
      <div className="blur hero-blur"></div>
      <div className="left-h">
        <Header />
        {/**LA MEJOR AD */}
        <div className="the-best-ad">
          <motion.div
            initial={{ left: mobile ? "168px" : "238px" }}
            whileInView={{ left: "8px" }}
            transition={{ ...transition, type: "tween" }}
          ></motion.div>
          <span>el mejor club de fitness de la ciudad</span>
        </div>

        {/**TÍTULO HERO */}
        <div className="hero-text">
          <div>
            <span className="stroke-text">Forma&nbsp;</span>
            <span>Tu</span>
          </div>
          <div>
            <span>Cuerpo ideal</span>
          </div>
          <div>
            <span>
              Entrena con nosotros y transforma tu cuerpo. Contamos con los
              mejores entrenadores y las instalaciones más modernas para
              ayudarte a alcanzar tus metas.
            </span>
          </div>
        </div>
        {/**cifras */}
        <div className="figures">
          <div>
            <span>
              <NumberCounter end={140} start={100} delay={4} preFix="+" />
            </span>
            <span>entrenadores expertos</span>
          </div>
          <div>
            <span>
              <NumberCounter end={978} start={800} delay={4} preFix="+" />
            </span>
            <span>miembros registrados</span>
          </div>
          <div>
            <span>
              <NumberCounter end={50} start={20} delay={4} preFix="+" />
            </span>
            <span>programas de fitness</span>
          </div>
        </div>
        {/**botones hero */}
        <div className="hero-buttons">
          <button className="btn">Comenzar</button>
          <button className="btn">Más info</button>
        </div>
      </div>
      <div className="right-h">
        <button className="btn">Únete ahora</button>
        <motion.div
          transition={transition}
          initial={{ right: "-4rem" }}
          whileInView={{ right: "4rem" }}
          className="heart-rate"
        >
          <img src={Heart} alt="" />
          <span>Ritmo Cardíaco</span>
          <span>116 lpm</span>
        </motion.div>
        {/**imágenes hero */}
        <img src={hero_image} alt="" className="hero-image" />
        <motion.img
          initial={{ right: "11rem" }}
          whileInView={{ right: "20rem" }}
          transition={transition}
          src={hero_image_back}
          alt=""
          className="hero-image-back"
        />
        {/**calorías */}
        {/* <div className="calories">
          <img src={Calories} alt="" />
          <div>
            <span>Calorías Quemadas</span>
            <span>220 kcal</span>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Hero;
