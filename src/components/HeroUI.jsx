import React, { useEffect, useState } from 'react';

export const HeroUI = ({ hoveredTitle, tooltipRef, children }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="hero">
      {/* Background Content (Behind WebGL) */}
      <div className="hero-background-content">
        <div className="bg-paragraph">
          <div className="small-logo"></div>
          <p>
            Award-winning motion, design and interactive<br />
            experiences that connect culture, technology,<br />
            and contemporary aesthetics.
          </p>
        </div>
      </div>

      <div className="ui-layer">
        <div 
          className="spiral-tooltip" 
          id="spiral-tooltip"
          ref={tooltipRef}
        >
          <div className="tooltip-square"></div>
          <div className="tooltip-text">{hoveredTitle || 'FACE YOUR FEARS'}</div>
        </div>

        {/* Huge Text */}
        <h1 className="title">
          <div className="line1">EXPERT&nbsp;DIGITAL</div>
          <div className="line2">PRODUCTION</div>
        </h1>

        {/* UI Utils Bar */}
        <div className="hero-ui-bar pointer-events-auto">
          <div className="logo">DIALECT</div>

          <div className="right-utils">
            <div className="coords">
              X : <span>{mousePos.x}</span> &nbsp; Y : <span>{mousePos.y}</span>
            </div>
            <button className="menu-btn">[ MENU ]</button>
          </div>
        </div>

        {/* Grid Overlays */}
        <div className="grid-vertical"></div>
        <div className="crosshair ch-left">
          <div className="v"></div>
          <div className="h"></div>
        </div>
        <div className="crosshair ch-right">
          <div className="v"></div>
          <div className="h"></div>
        </div>
      </div>

      {/* WebGL Canvas is injected here */}
      {children}
    </section>
  );
};
