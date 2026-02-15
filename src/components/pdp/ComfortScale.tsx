import { Slider } from '@/components/ui/slider';

interface ComfortScaleProps {
  value: number;
  onChange?: (value: number) => void;
  readonly?: boolean;
}

export function ComfortScale({ value, onChange, readonly = false }: ComfortScaleProps) {
  const getComfortLabel = (val: number) => {
    if (val < 25) return 'Extra Firm';
    if (val < 50) return 'Firm';
    if (val < 75) return 'Balanced';
    return 'Plush';
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="font-ui text-sm font-medium text-charcoal">Comfort Feel</span>
        <span className="font-ui text-sm font-semibold text-terracotta">
          {getComfortLabel(value)}
        </span>
      </div>

      <div className="relative">
        {/* Gradient Background */}
        <div
          className="absolute inset-0 h-3 rounded-full"
          style={{
            background: 'linear-gradient(to right, hsl(var(--sage)), hsl(var(--terracotta)))',
            opacity: 0.3
          }}
        />

        {/* Slider */}
        <Slider
          value={[value]}
          onValueChange={(vals) => !readonly && onChange?.(vals[0])}
          max={100}
          step={1}
          className="relative z-10"
          disabled={readonly}
        />

        {/* Labels */}
        <div className="flex justify-between mt-2">
          <span className="font-ui text-xs text-charcoal/60">Firm</span>
          <span className="font-ui text-xs text-charcoal/60">Plush</span>
        </div>
      </div>
    </div>
  );
}
