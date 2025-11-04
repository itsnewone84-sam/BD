import { Heart } from "lucide-react";
import messageRoses from "@/assets/message-roses.jpg";
import messageHands from "@/assets/message-hands.jpg";

export const MessageSection = () => {
  return (
    <section className="py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-primary/20 animate-fade-in-up">
          <div className="text-center mb-8">
            <Heart className="w-12 h-12 mx-auto text-primary fill-primary animate-pulse-love mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              A Special Message for You
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <img 
              src={messageRoses} 
              alt="Beautiful roses" 
              className="w-full h-64 object-cover rounded-2xl shadow-lg"
            />
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
              <p>
                My Dearest Love,
              </p>
              <p>
                On this special day, I want to take a moment to express just how much you mean to me.
                You are the light of my life, the reason behind my smiles, the source of my greatest happiness and peace, the stand of my phone, the keychain of my keys, the water of my bottle, the love of my life and most important, the beat of my heart.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed md:order-1 order-2">
              <p>
                Thanks for giving me everything I ever wanted, even before wishing it. And thanks to those wonderful parents of yours who brought you into this world and raised you to be the incredible person you are today.
              </p>
              <p>
                I am so lucky to have you by my side, and I cherish every moment we spend together. You complete me in every way possible, and I look forward to creating many more beautiful memories with you in the years to come.
              </p>
            </div>
            <img 
              src={messageHands} 
              alt="Hands forming a heart" 
              className="w-full h-64 object-cover rounded-2xl shadow-lg md:order-2 order-1"
            />
          </div>

          <div className="space-y-6 text-lg md:text-xl text-foreground/80 leading-relaxed">
          

            <p className="text-primary font-semibold text-2xl text-center mt-8">
              Happy 20th Birthday, once again! Here's to many more years of laughter, love, and beautiful
              memories together. 💕
            </p>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-love" />
            <Heart className="w-6 h-6 text-accent fill-accent animate-pulse-love" style={{ animationDelay: '0.3s' }} />
            <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-love" style={{ animationDelay: '0.6s' }} />
          </div>
        </div>
      </div>
    </section>
  );
};
