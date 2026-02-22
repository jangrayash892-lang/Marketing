import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Target, Zap } from 'lucide-react';

export function MarketOverview() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-primary shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Market Problem</p>
                <p className="text-3xl font-bold">70%+</p>
              </div>
              <AlertCircle className="h-8 w-8 text-primary opacity-50" />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Indians are protein deficient</p>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-secondary shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Growth Driver</p>
                <p className="text-3xl font-bold">Urbanization</p>
              </div>
              <Target className="h-8 w-8 text-secondary opacity-50" />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Rapidly increasing health consciousness</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-primary shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Core Opportunity</p>
                <p className="text-3xl font-bold">Youth & Profs</p>
              </div>
              <Zap className="h-8 w-8 text-primary opacity-50" />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">High spending power for health tech</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white overflow-hidden">
        <CardHeader>
          <CardTitle className="text-xl font-headline flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            Market Opportunity Highlight
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-muted/30 divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="p-8 text-center space-y-4">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-bold text-lg">Demographic Shift</h4>
              <p className="text-sm text-muted-foreground">Shift from carbohydrate-heavy to protein-rich diets among millennials.</p>
            </div>
            <div className="p-8 text-center space-y-4">
              <div className="h-16 w-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                <Target className="h-8 w-8 text-secondary" />
              </div>
              <h4 className="font-bold text-lg">Untapped Segments</h4>
              <p className="text-sm text-muted-foreground">Women's health and elder care are largely ignored by current players.</p>
            </div>
            <div className="p-8 text-center space-y-4">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-bold text-lg">Trust Gap</h4>
              <p className="text-sm text-muted-foreground">Local brands suffer from certification and quality transparency issues.</p>
            </div>
            <div className="p-8 text-center space-y-4">
              <div className="h-16 w-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                <Zap className="h-8 w-8 text-secondary" />
              </div>
              <h4 className="font-bold text-lg">Convenience</h4>
              <p className="text-sm text-muted-foreground">Ready-to-drink (RTD) format preferred over messy powders.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { Users, Shield } from 'lucide-react';