import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type HealthFactorBarProps = {
  value: number; // value in bps (e.g., 12000 for 1.2)
};

export function HealthFactorBar({ value }: HealthFactorBarProps) {
  const hf = (value / 10000).toFixed(2);
  const progressValue = Math.min((value / 10000 / 2) * 100, 100);

  const isHealthy = value >= 12500;
  const isWarning = value < 12500 && value >= 10000;
  const isDanger = value < 10000;

  return (
    <div className="flex w-32 items-center gap-2" title={`Health Factor: ${hf}`}>
      <div className="flex-grow">
        <Progress 
          value={progressValue} 
          className="h-2"
          indicatorClassName={cn({
            "bg-green-500": isHealthy,
            "bg-yellow-400": isWarning,
            "bg-red-500": isDanger,
        })}/>
      </div>
      <span className={cn("font-mono text-sm font-medium", {
          "text-green-500": isHealthy,
          "text-yellow-500": isWarning,
          "text-red-500": isDanger,
      })}>
        {hf}
      </span>
    </div>
  );
}
