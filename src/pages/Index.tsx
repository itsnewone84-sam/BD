import { useState } from "react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { HeroSection } from "@/components/HeroSection";
import { LoveGameSection } from "@/components/LoveGameSection";
import { MemoriesSection } from "@/components/MemoriesSection";
import { MessageSection } from "@/components/MessageSection";

const Index = () => {
  const [showContent, setShowContent] = useState(false);

  const handleStartCelebration = () => {
    setShowContent(true);
    document.getElementById('love-game')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background overflow-x-hidden">
      <FloatingHearts />
      
      <HeroSection onStartCelebration={handleStartCelebration} />
      
      {showContent && (
        <>
          <div id="love-game">
            <LoveGameSection />
          </div>
          <MemoriesSection />
          <MessageSection />
        </>
      )}
    </div>
  );
};

export default Index;
