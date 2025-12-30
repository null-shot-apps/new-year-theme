'use client';

import { useEffect, useState, useRef } from 'react';

export default function NewYearCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isNewYear, setIsNewYear] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [notificationShown, setNotificationShown] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      const newYear = new Date(currentYear + 1, 0, 1, 0, 0, 0);
      const difference = newYear.getTime() - now.getTime();

      if (difference <= 0) {
        setIsNewYear(true);
        setShowFireworks(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      // Check if 10 minutes before midnight
      const tenMinutesInMs = 10 * 60 * 1000;
      if (difference <= tenMinutesInMs && !notificationShown) {
        setNotificationShown(true);
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('🎉 New Year Alert!', {
            body: '10 minutes until the New Year! Get ready to celebrate! 🎊',
            icon: '🎆'
          });
        }
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    return () => clearInterval(timer);
  }, [notificationShown]);

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
      audioRef.current.loop = true;
    }

    if (musicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setMusicPlaying(!musicPlaying);
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-black text-white">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-stars" />
      <div className="absolute inset-0 bg-aurora-layer-1" />
      <div className="absolute inset-0 bg-aurora-layer-2" />
      
      {/* Fireworks effect when countdown ends */}
      {showFireworks && (
        <>
          <div className="firework firework-1" />
          <div className="firework firework-2" />
          <div className="firework firework-3" />
          <div className="firework firework-4" />
          <div className="firework firework-5" />
        </>
      )}

      {/* Floating balloons */}
      <div className="balloon balloon-1">🎈</div>
      <div className="balloon balloon-2">🎈</div>
      <div className="balloon balloon-3">🎈</div>
      <div className="balloon balloon-4">🎊</div>
      <div className="balloon balloon-5">🎉</div>

      {/* Main content */}
      <main className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        {isNewYear ? (
          <div className="text-center animate-bounce-in">
            <h1 className="text-[clamp(40px,8vw,120px)] font-bold mb-6 animate-pulse">
              🎉 Happy New Year! 🎉
            </h1>
            <p className="text-[clamp(24px,4vw,48px)] font-light">
              {new Date().getFullYear()}
            </p>
          </div>
        ) : (
          <>
            <h1 className="text-center text-[clamp(32px,6vw,72px)] font-bold tracking-tight mb-8">
              🎆 New Year Countdown 🎆
            </h1>
            
            {/* Countdown display */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12">
              <div className="countdown-box">
                <div className="countdown-number">{timeLeft.days}</div>
                <div className="countdown-label">Days</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-number">{timeLeft.hours}</div>
                <div className="countdown-label">Hours</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-number">{timeLeft.minutes}</div>
                <div className="countdown-label">Minutes</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-number">{timeLeft.seconds}</div>
                <div className="countdown-label">Seconds</div>
              </div>
            </div>

            {/* Champagne bottle */}
            <div className="text-8xl mb-8 animate-bounce-slow">
              🍾
            </div>

            <p className="text-xl md:text-2xl text-center text-white/80 font-light">
              Until {new Date().getFullYear() + 1}
            </p>
          </>
        )}

        {/* Music toggle button */}
        <button
          onClick={toggleMusic}
          className="mt-8 px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-all duration-300 flex items-center gap-2"
        >
          {musicPlaying ? '🔊 Pause Music' : '🎵 Play Music'}
        </button>
      </main>
    </div>
  );
}

