import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Wand2 } from "lucide-react";

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
}

const promptSuggestions = [
  "A cyberpunk cityscape at sunset with neon lights",
  "A mystical forest with glowing mushrooms",
  "An astronaut floating in a nebula",
  "A steampunk mechanical dragon",
  "A serene Japanese garden in autumn",
  "A futuristic underwater city",
];

export function PromptInput({ onGenerate, isLoading }: PromptInputProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt.trim());
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-primary rounded-xl opacity-30 group-hover:opacity-50 blur transition-opacity duration-300" />
          <div className="relative glass rounded-xl border border-border/50 overflow-hidden">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to create..."
              className="w-full h-32 p-4 bg-transparent text-foreground placeholder:text-muted-foreground resize-none focus:outline-none font-sans text-base"
              disabled={isLoading}
            />
            <div className="flex items-center justify-between p-3 border-t border-border/50">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Sparkles className="w-3 h-3" />
                <span>Powered by Gemini AI</span>
              </div>
              <Button
                type="submit"
                variant="glow"
                size="lg"
                disabled={!prompt.trim() || isLoading}
                className="min-w-[140px]"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    <span>Creating...</span>
                  </div>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Generate
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>

      <div className="mt-6">
        <p className="text-sm text-muted-foreground mb-3">Try these prompts:</p>
        <div className="flex flex-wrap gap-2">
          {promptSuggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="px-3 py-1.5 text-xs rounded-full border border-border/50 bg-muted/30 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-muted/50 transition-all duration-200"
              disabled={isLoading}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
