import { Heart } from "lucide-react";
import killerDuo from "@/assets/KillerDuo.jpg";
import killerDuo1 from "@/assets/LostintheArt.jpg";
import killerDuo2 from "@/assets/GroceryShopping!.jpg";
import killerDuo3 from "@/assets/NamasteJi .jpg";
import killerDuo4 from "@/assets/Second_best.jpg";
import killerDuo5 from "@/assets/Not_edit.jpg";

interface Memory {
  image: string;
  caption: string;
}

export const MemoriesSection = () => {
  const memories: Memory[] = [
    {
      image: killerDuo1,
      caption: "Lost in the Art of Love"
    },
    {
      image: killerDuo2,
      caption: "Grocery Shopping!"
    },
    {
      image: killerDuo3,
      caption: "Namaste Didi Ji"
    },
    {
      image: killerDuo4,
      caption: "Second best outfit"
    },
    {
      image: killerDuo5,
      caption: "Best unedited photo"
    },
    {
      image: killerDuo,
      caption: "The best duo ever"
    },
    
  ];

  return (
    <section className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Beautiful Memories
          </h2>
          <p className="text-xl text-foreground/70">
            Every moment with you is a treasure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {memories.map((memory, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={memory.image}
                  alt={memory.caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                <div className="text-center space-y-2">
                  <Heart className="w-8 h-8 mx-auto text-white fill-white animate-pulse-love" />
                  <p className="text-white font-semibold text-lg">{memory.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
