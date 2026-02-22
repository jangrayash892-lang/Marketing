import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LocateFixed } from 'lucide-react';

const competitors = [
  { name: 'Nestle ProActive', x: 85, y: 85, color: 'hsl(var(--primary))', isMain: true },
  { name: 'ON/Gold Standard', x: 90, y: 40, color: 'hsl(var(--secondary))', isMain: false },
  { name: 'Amul Pro', x: 30, y: 80, color: 'gray', isMain: false },
  { name: 'Local Whey Brands', x: 20, y: 20, color: 'lightgray', isMain: false },
];

export function PositioningMap() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <LocateFixed className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Positioning Map</h2>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Perceptual Map: Trust vs. Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-square md:aspect-video w-full border rounded-xl bg-muted/10 perceptual-map overflow-hidden">
            {/* Axis Labels */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 font-bold text-xs uppercase tracking-widest text-muted-foreground">
              Trust Level (Low → High)
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-bold text-xs uppercase tracking-widest text-muted-foreground">
              Performance (Low → High)
            </div>

            {/* Quadrant Labels */}
            <div className="absolute top-8 right-8 text-xs font-bold text-primary/40 uppercase">Strategic Winner</div>
            <div className="absolute top-8 left-8 text-xs font-bold text-muted-foreground/40 uppercase">Trust Niche</div>
            <div className="absolute bottom-12 right-8 text-xs font-bold text-muted-foreground/40 uppercase">Performance Niche</div>
            <div className="absolute bottom-12 left-8 text-xs font-bold text-muted-foreground/40 uppercase">Value Players</div>

            {/* Competitive Landscape Plot */}
            <div className="absolute inset-0 p-12">
              <div className="relative h-full w-full">
                {competitors.map((comp, i) => (
                  <div
                    key={i}
                    className="absolute transition-all hover:scale-110"
                    style={{ left: `${comp.x}%`, bottom: `${comp.y}%` }}
                  >
                    <div className="flex flex-col items-center">
                      <div 
                        className={`h-4 w-4 rounded-full shadow-lg ${comp.isMain ? 'animate-pulse ring-4 ring-primary/20' : ''}`}
                        style={{ backgroundColor: comp.color }}
                      />
                      <span className={`text-[10px] font-bold whitespace-nowrap mt-1 ${comp.isMain ? 'text-primary' : 'text-muted-foreground'}`}>
                        {comp.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <span className="text-xs font-medium">Nestle ProActive (Target Position)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-secondary" />
              <span className="text-xs font-medium">International Standards (ON)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-gray-400" />
              <span className="text-xs font-medium">Local Brands</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}