import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Flag, Settings, Lightbulb, Calendar, Activity } from 'lucide-react';

export function GSTICPanel() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Flag className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">G-STIC Strategic Control Panel</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Goals & Strategy */}
        <Card className="shadow-sm border-t-4 border-t-primary">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Flag className="h-5 w-5 text-primary" /> Goals & Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Core Goals</p>
              <div className="bg-muted p-3 rounded-lg flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="font-bold">5% Market Share Year 1</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Strategy</p>
              <div className="bg-muted p-3 rounded-lg flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-yellow-600" />
                <span className="font-medium">Differentiation via Science & Transparency</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tactics & Timeline */}
        <Card className="shadow-sm border-t-4 border-t-secondary">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="h-5 w-5 text-secondary" /> Tactics & Roadmap
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase">Q1: Development</span>
                <Badge variant="outline">Done</Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase text-secondary">Q2: Pilot (Metros)</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-bold uppercase">Q3: Pan-India Scale</span>
                <span>Scheduled</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-bold uppercase">Q4: Audit & Evaluate</span>
                <span>Scheduled</span>
              </div>
            </div>
            <div className="bg-secondary/10 p-3 rounded-lg">
              <p className="text-xs font-bold uppercase mb-1">Key Tactics</p>
              <p className="text-xs text-secondary-foreground">Metro Launch + Influencers + Tiered pricing</p>
            </div>
          </CardContent>
        </Card>

        {/* KPIs */}
        <Card className="shadow-sm border-t-4 border-t-primary">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" /> Performance KPIs
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-muted rounded-lg text-center">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Sales Volume</p>
              <p className="text-xl font-bold">120k+</p>
              <p className="text-[8px] text-green-600">+12% vs FC</p>
            </div>
            <div className="p-3 bg-muted rounded-lg text-center">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Brand Trust</p>
              <p className="text-xl font-bold">4.8/5</p>
              <p className="text-[8px] text-green-600">Top Quartile</p>
            </div>
            <div className="p-3 bg-muted rounded-lg text-center">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Trial Rate</p>
              <p className="text-xl font-bold">18.5%</p>
              <p className="text-[8px] text-secondary">Target: 15%</p>
            </div>
            <div className="p-3 bg-muted rounded-lg text-center">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Repeat Rate</p>
              <p className="text-xl font-bold">42%</p>
              <p className="text-[8px] text-primary">Benchmark: 35%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}