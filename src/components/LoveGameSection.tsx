import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Heart, PartyPopper } from "lucide-react";
import confetti from "canvas-confetti";
import loveGame1 from "@/assets/love-game-1.jpg";
import loveGame2 from "@/assets/love-game-2.jpg";
import loveGame3 from "@/assets/love-game-3.jpg";
import loveGame4 from "@/assets/love-game-4.jpg";
import loveGame5 from "@/assets/love-game-5.jpg";
import loveGame6 from "@/assets/love-game-6.jpg";

export const LoveGameSection = () => {
  const [showQuestion, setShowQuestion] = useState(true);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonText, setNoButtonText] = useState("No");
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const loveImages = [loveGame1, loveGame2, loveGame3, loveGame4, loveGame5, loveGame6];

  const noTexts = [
    "NO",
    "Hein?",
    "Yes kardo na!",
    "Please? 🥺",
    "Oye bkc nhi",
    "Bas bas ab yes krdo",
  ];
  const [noTextIndex, setNoTextIndex] = useState(0);

  useEffect(() => {
    if (containerRef.current && noButtonRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const buttonRect = noButtonRef.current.getBoundingClientRect();
      
      setNoButtonPosition({
        x: (containerRect.width - buttonRect.width) / 2,
        y: 0
      });
    }
  }, []);

  const handleNoHover = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const buttonRect = noButtonRef.current.getBoundingClientRect();

    const maxX = containerRect.width - buttonRect.width - 20;
    const maxY = containerRect.height - buttonRect.height - 20;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoButtonPosition({ x: newX, y: newY });
    setNoTextIndex((prev) => (prev + 1) % noTexts.length);
    setCurrentImageIndex((prev) => (prev + 1) % loveImages.length);
    setYesButtonSize((prev) => Math.min(prev + 0.1, 1.5));
  };

  const handleYesClick = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF69B4', '#FF1493', '#FFC0CB', '#FFB6C1']
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF69B4', '#FF1493', '#FFC0CB']
      });
    }, 200);

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF69B4', '#FF1493', '#FFC0CB']
      });
    }, 400);

    setShowQuestion(false);
  };

  if (!showQuestion) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10">
        <div className="text-center space-y-8 animate-fade-in-up max-w-2xl">
          <PartyPopper className="w-20 h-20 mx-auto text-primary animate-pulse-love" />
          <h2 className="text-4xl md:text-6xl font-bold text-primary">
            I Looooove You Tooooooo! 🥰
          </h2>
          <div className="space-y-4 text-lg md:text-xl text-foreground/80">
            <p>
              Bhao khana kam karo thoda.... Saksham paglu 🙃
            </p>
            <p>
              Aree han, band bhi kese hi karogi... mujhe khane ki aadat jo lag gyi hai aapko😏
            </p>
            <p className="font-semibold text-primary">
              Wish you Happy Birth-day (or should I wish for the night? 🤤)... afterall you make me Happy Every-day❤️
            </p>
          </div>
          <Button
            onClick={() => setShowQuestion(true)}
            variant="outline"
            className="mt-8"
          >
            Play Again 🎮
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10">
      <div className="text-center space-y-12 w-full max-w-4xl">
        <div className="space-y-4 animate-fade-in-up">
          <Heart className="w-16 h-16 mx-auto text-primary fill-primary animate-pulse-love" />
          <h2 className="text-4xl md:text-6xl font-bold text-primary">
            Do You Love Me? 💖
          </h2>
        </div>

        <div className="max-w-md mx-auto mb-8 animate-fade-in-up">
          <img 
            src={loveImages[currentImageIndex]} 
            alt="Romantic illustration" 
            className="w-full h-64 object-cover rounded-2xl shadow-xl transition-all duration-500 border-4 border-primary/20"
          />
        </div>
        
        <div 
          ref={containerRef}
          className="relative h-64 md:h-80 w-full max-w-2xl mx-auto"
        >
          <div className="absolute inset-0 flex items-center justify-center gap-8">
            <Button
              onClick={handleYesClick}
              size="lg"
              style={{ transform: `scale(${yesButtonSize})` }}
              className="bg-primary hover:bg-primary/90 text-white px-12 py-6 text-xl rounded-full shadow-lg transition-transform duration-300"
            >
              Yes! ❤️
            </Button>
            
            <Button
              ref={noButtonRef}
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              variant="outline"
              size="lg"
              style={{
                position: 'absolute',
                left: `${noButtonPosition.x}px`,
                top: `${noButtonPosition.y}px`,
                transition: 'all 0.3s ease-out'
              }}
              className="px-8 py-6 text-xl rounded-full border-2 border-muted-foreground"
            >
              {noTexts[noTextIndex]}
            </Button>
          </div>
        </div>

        <p className="text-muted-foreground text-sm italic animate-fade-in-up">
          Try clicking "No"... if you dare! 😏
        </p>
      </div>
    </section>
  );
};
