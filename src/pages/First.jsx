/* eslint-disable */

import { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { Scene } from '../components/Scene';
import { HeroUI } from '../components/HeroUI';
import { About } from '../components/About';
import Navbar from '../components/Navbar';

function First() {
  const [lenis, setLenis] = useState(null);
  const [hoveredTitle, setHoveredTitle] = useState(null);
  const [hoveredMesh, setHoveredMesh] = useState(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicBlocked, setIsMusicBlocked] = useState(false);
  const audioRef = useRef(null);
  const tooltipRef = useRef(null);

  useEffect(() => {
    const lenisInstance = new Lenis({ autoRaf: true });
    setLenis(lenisInstance);

    return () => {
      lenisInstance.destroy();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.volume = 0.35;

    const playAmbient = async () => {
      try {
        await audio.play();
        setIsMusicPlaying(true);
        setIsMusicBlocked(false);
      } catch {
        setIsMusicPlaying(false);
        setIsMusicBlocked(true);
      }
    };

    playAmbient();
  }, []);

  const toggleAmbientMusic = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsMusicPlaying(true);
        setIsMusicBlocked(false);
      } catch {
        setIsMusicPlaying(false);
        setIsMusicBlocked(true);
      }
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    setIsMusicPlaying(false);
    setIsMusicBlocked(false);
  };

  return (
    <div id="app">
      <audio
        ref={audioRef}
        src="/audio/ambient.ogg"
        preload="auto"
        loop
      />
      <Navbar />
      <HeroUI hoveredTitle={hoveredTitle} tooltipRef={tooltipRef}>
        <Scene 
          setHoveredTitle={setHoveredTitle} 
          setHoveredMesh={setHoveredMesh}
          hoveredMesh={hoveredMesh}
          tooltipRef={tooltipRef}
          lenis={lenis} 
        />
      </HeroUI>
      <About />
      <button
        className="ambient-audio-btn"
        type="button"
        onClick={toggleAmbientMusic}
        aria-pressed={isMusicPlaying}
        aria-label={isMusicPlaying ? 'Stop ambient music' : 'Play ambient music'}
      >
        <span className="ambient-audio-dot" aria-hidden="true"></span>
        {isMusicPlaying ? 'STOP AUDIO' : isMusicBlocked ? 'PLAY AUDIO' : 'AUDIO OFF'}
      </button>
    </div>
  );
}

export default First;