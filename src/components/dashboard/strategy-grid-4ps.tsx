import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LayoutGrid, CheckCircle2 } from 'lucide-react';

const strategy4p = [
  { p: 'Product', strategy: '20g protein, low sugar, FSSAI certified', insight: 'Safety & Quality concerns' },
  { p: 'Price', strategy: 'Tiered architecture (Value → Premium)', insight: 'Extreme price sensitivity' },
  { p: 'Place', strategy: 'Modern trade, Gym kiosks, Quick-commerce', insight: 'Immediate accessibility need' },
  { p: 'Promotion', strategy: 'Expert influencers + QR code transparency', insight: 'Major trust deficit in local players' },
];

export function StrategyGrid4Ps() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <LayoutGrid className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">4Ps Strategy Alignment Grid</h2>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Integration Matrix: Strategy x Consumer Insight</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[100px] font-bold">P-Factor</TableHead>
                  <TableHead className="font-bold">GTM Strategy</TableHead>
                  <TableHead className="font-bold">Consumer Insight Addressed</TableHead>
                  <TableHead className="w-[60px] text-center"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {strategy4p.map((item, i) => (
                  <TableRow key={i} className="hover:bg-primary/5 transition-colors">
                    <TableCell className="font-bold text-secondary uppercase tracking-tighter">{item.p}</TableCell>
                    <TableCell className="font-medium">{item.strategy}</TableCell>
                    <TableCell className="text-muted-foreground italic">{item.insight}</TableCell>
                    <TableCell className="text-center">
                      <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}