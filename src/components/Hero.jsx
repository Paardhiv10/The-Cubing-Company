import { useRef } from 'react';
import { heroCubes } from '../data/tools.js';
import { useCubesOnScroll } from '../hooks/useCubesOnScroll.js';

export default function Hero() {
  const stageRef = useRef(null);
  useCubesOnScroll(stageRef);

  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <p className="eyebrow">
          <span className="dots" aria-hidden="true">
            <i></i><i></i><i></i><i></i><i></i>
          </span>
          Full-stack speedcubing
        </p>
        <h1 className="hero-title">Premium tools that<br />level up your solves</h1>
        <p className="hero-subtitle">
          Analytics, coaching, competition tracking and more — everything a speedcuber
          needs to train smarter and drop their times, built by cubers, for cubers.
        </p>
        <div className="hero-cta">
          <a href="#tools" className="btn btn-primary">Explore the tools</a>
          <a href="#about" className="btn btn-secondary">Why The Cubing Company</a>
        </div>

        {/* Cubes fly in from the sides into the gutters beside the text */}
        <div className="cubes-stage" id="cubesStage" aria-hidden="true" ref={stageRef}>
          {heroCubes.map((cube, i) => (
            <img
              key={i}
              className="floaty-cube"
              data-side={cube.side}
              data-rot={cube.rot}
              src={cube.img}
              alt=""
              style={cube.style}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
