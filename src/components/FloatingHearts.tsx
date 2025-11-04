import { Heart, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

interface FloatingElement {
  id: number;
  left: string;
  delay: string;
  duration: string;
  icon: 'heart' | 'sparkle';
}

export const FloatingHearts = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const newElements: FloatingElement[] = [];
    for (let i = 0; i < 15; i++) {
      newElements.push({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        duration: `${6 + Math.random() * 4}s`,
        icon: Math.random() > 0.5 ? 'heart' : 'sparkle'
      });
    }
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute animate-float opacity-30"
          style={{
            left: element.left,
            animationDelay: element.delay,
            animationDuration: element.duration,
            top: `${Math.random() * 100}%`
          }}
        >
          {element.icon === 'heart' ? (
            <Heart className="w-6 h-6 fill-primary text-primary" />
          ) : (
            <Sparkles className="w-5 h-5 text-accent" />
          )}
        </div>
      ))}
    </div>
  );
};
