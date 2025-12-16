export function LoadingAnimation() {
  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="relative aspect-square rounded-2xl overflow-hidden border border-border/50 glass">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Outer ring */}
            <div className="w-24 h-24 rounded-full border-2 border-primary/20 animate-spin-slow" />
            
            {/* Middle ring */}
            <div className="absolute inset-2 rounded-full border-2 border-t-primary border-r-secondary border-b-accent border-l-transparent animate-spin" />
            
            {/* Inner glow */}
            <div className="absolute inset-4 rounded-full bg-gradient-primary opacity-20 blur-md animate-pulse-glow" />
            
            {/* Center dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-gradient-primary animate-pulse" />
            </div>
          </div>
        </div>
        
        {/* Animated lines */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-shimmer"
              style={{
                top: `${20 + i * 15}%`,
                left: "-100%",
                right: "-100%",
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>
        
        {/* Corner decorations */}
        <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/30 rounded-tl-lg" />
        <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-secondary/30 rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-accent/30 rounded-bl-lg" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/30 rounded-br-lg" />
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-muted-foreground animate-pulse">
          Creating your masterpiece...
        </p>
      </div>
    </div>
  );
}
