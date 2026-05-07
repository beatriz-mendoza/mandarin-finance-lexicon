import { Volume2, VolumeX, Loader2 } from "lucide-react";
import { useSpeech } from "@/hooks/use-speech";
import { cn } from "@/lib/utils";

interface SpeakButtonProps {
  text: string;
  size?: "sm" | "md";
  className?: string;
  light?: boolean;
}

export function SpeakButton({ text, size = "md", className, light }: SpeakButtonProps) {
  const { isSupported, isSpeaking, speak, stop } = useSpeech();

  if (!isSupported) return null;

  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  const btnSize = size === "sm" ? "w-7 h-7" : "w-9 h-9";

  function handleClick(e: React.MouseEvent) {
    e.stopPropagation();
    if (isSpeaking) { stop(); } else { speak(text); }
  }

  return (
    <button
      onClick={handleClick}
      title={isSpeaking ? "Stop" : "Listen in Mandarin"}
      className={cn(
        "flex items-center justify-center rounded-full border transition-all duration-150",
        btnSize,
        isSpeaking
          ? "border-primary bg-primary/15 text-primary animate-pulse"
          : light
            ? ""
            : "border-border bg-muted/50 text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/10",
        className
      )}
      style={light && !isSpeaking ? {
        background: "rgba(30,45,61,0.12)",
        border: "1px solid rgba(30,45,61,0.10)",
        color: "#1A2A3A",
      } : undefined}
    >
      {isSpeaking
        ? <VolumeX className={iconSize} />
        : <Volume2 className={iconSize} />}
    </button>
  );
}
