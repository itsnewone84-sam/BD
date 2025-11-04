import { Heart } from "lucide-react";
import { Button } from "./ui/button";

interface HeroSectionProps {
  onStartCelebration: () => void;
}

export const HeroSection = ({ onStartCelebration }: HeroSectionProps) => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative z-10">
      <div className="text-center space-y-6 animate-fade-in-up">
        <div className="inline-block mb-4">
          <Heart className="w-16 h-16 text-primary animate-pulse-love fill-primary" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          HAPPY BIRTHDAY, MY Ninnuu 💕 MY Ghewar 💕 MY Pyaz Kachori 💕 MY Nariyal barfi 💕 MY  Love 💕 💕 💕 💕 💕
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto">
          This how an engineer shows love to THE ONE who brings most joy to his life
        </p>
        <Button
          onClick={onStartCelebration}
          size="lg"
          className="mt-8 bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_30px_hsl(340,85%,65%,0.5)] transition-all duration-300 text-lg px-8 py-6 rounded-full"
        >
          Ready!! 🎉
        </Button>
      </div>
    </section>
  );
};
