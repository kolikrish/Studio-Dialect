import { useState, useEffect, useRef } from "react";
import * as Collapsible from "@radix-ui/react-collapsible";
import gsap from "gsap";
// import { Mail } from "lucide-react";

export const PillMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const timelineRef = useRef(null);
  const containerRef = useRef(null);
  const hamburgerRef = useRef(null);
  const menuRef = useRef(null);
  const clickAudioRef = useRef(null);

  // Minimalistic and faster GSAP animation timeline
  useEffect(() => {
    if (!containerRef.current) return;

    const items = gsap.utils.toArray(".menu-item");

    timelineRef.current = gsap.timeline({
      paused: true,
    });

    timelineRef.current
      .to(containerRef.current, {
        height: "650px",
        width: "25rem",
        borderRadius: "24px",
        duration: 0.45, // much quicker
        ease: "power1.out", // snappier ease
      })
      .to(
        items,
        {
          opacity: 1,
          y: 16,      // more subtle entrance
          stagger: 0.07, // quick stagger
          duration: 0.30, // much quicker
          ease: "power1.out",
        },
        "-=0.14"
      );

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  // Play/reverse GSAP timeline
  useEffect(() => {
    if (isOpen) {
      timelineRef.current?.play();
    } else {
      timelineRef.current?.reverse();
    }
  }, [isOpen]);

  const playClickSound = () => {
    const audio = clickAudioRef.current;

    if (!audio) return;

    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  // Click outside listener to collapse menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative z-50 h-12 w-12 flex items-center justify-center" ref={menuRef}>
      <audio ref={clickAudioRef} src="/audio/click.ogg" preload="auto" />
      <Collapsible.Root open={isOpen} onOpenChange={setIsOpen}>
        {/* Animated container with white background */}
        <div
          ref={containerRef}
          className="absolute top-0 right-0 h-12 w-12 rounded-xl will-change-[height,width,border-radius]"
          style={{
            backgroundColor: '#ffffff',
          }}
        >
          <div className="flex items-center h-12 justify-end relative w-full px-1">
            {isOpen && (
              <div className="absolute left-10 top-1/2 -translate-y-1/2 flex items-center gap-1.5 select-none"></div>
            )}

            {/* Hamburger Button */}
            <Collapsible.Trigger asChild>
              <button
                className="w-8 h-8 text-[#181818] rounded-xl transition-all duration-200 cursor-pointer border-0 outline-none bg-transparent"
                onClick={playClickSound}
              >
                <div
                  ref={hamburgerRef}
                  className="flex flex-col justify-center items-center w-5 h-5 relative"
                >
                  {/* Morphing lines */}
                  <div
                    className={`w-5 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                      isOpen ? "rotate-45 translate-y-1" : ""
                    }`}
                  ></div>
                  <div
                    className={`w-5 h-0.5 bg-current mt-1 transition-all duration-300 ease-in-out ${
                      isOpen ? "opacity-0" : ""
                    }`}
                  ></div>
                  <div
                    className={`w-5 h-0.5 bg-current mt-1 transition-all duration-300 ease-in-out ${
                      isOpen ? "-rotate-45 -translate-y-1" : ""
                    }`}
                  ></div>
                </div>
              </button>
            </Collapsible.Trigger>
          </div>

          {/* Menu Items List */}
          <Collapsible.Content forceMount>
            <div className="flex flex-col justify-center items-center w-full h-140 pt-16 gap-10">
              <h2 className="menu-item opacity-0 translate-y-4 text-5xl font-[Poppins] font-light transition-all duration-100 text-[#181818]">
                Works
              </h2>
              <h2 className="menu-item opacity-0 translate-y-4 text-5xl font-[Poppins] font-light transition-all duration-100 text-[#181818]">
                About
              </h2>
              <h2 className="menu-item opacity-0 translate-y-4 text-5xl font-[Poppins] font-light transition-all duration-100 text-[#181818]">
                Contact
              </h2>
            </div>
          </Collapsible.Content>
        </div>
      </Collapsible.Root>
    </div>
  );
};
