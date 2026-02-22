import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { IndianRupee, ArrowUpCircle } from 'lucide-react';

const tiers = [
  { tier: 'Value', price: '₹45–60', segment: 'Students / First-time users', benefit: 'Basic Nutrition' },
  { tier: 'Standard', price: '₹75–95', segment: 'Office Professionals', benefit: 'Daily Maintenance' },
  { tier: 'Premium', price: '₹100–150', segment: 'Fitness Enthusiasts / Pros', benefit: 'Peak Performance' },
];

export function PricingStrategy() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <IndianRupee className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Pricing Strategy</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Tiered Pricing Matrix</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-bold">Tier</TableHead>
                  <TableHead className="font-bold">Price Range</TableHead>
                  <TableHead className="font-bold">Target Segment</TableHead>
                  <TableHead className="font-bold">Value Proposition</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tiers.map((t, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-bold">{t.tier}</TableCell>
                    <TableCell className="text-primary font-bold">{t.price}</TableCell>
                    <TableCell className="text-sm">{t.segment}</TableCell>
                    <TableCell className="text-sm italic">{t.benefit}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="shadow-sm bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ArrowUpCircle className="h-5 w-5" />
              Price Ladder Diagram
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-4">
              <div className="bg-white/10 p-4 rounded-lg border border-white/20 ml-12">
                <span className="text-xs font-bold uppercase block mb-1">Premium Tier</span>
                <span className="text-2xl font-bold">₹150</span>
              </div>
              <div className="bg-white/10 p-4 rounded-lg border border-white/20 ml-6">
                <span className="text-xs font-bold uppercase block mb-1">Standard Tier</span>
                <span className="text-2xl font-bold">₹95</span>
              </div>
              <div className="bg-white/10 p-4 rounded-lg border border-white/20">
                <span className="text-xs font-bold uppercase block mb-1">Value Tier</span>
                <span className="text-2xl font-bold">₹60</span>
              </div>
            </div>
            <p className="text-[10px] text-white/70 italic mt-4">
              *Designed to drive market penetration at entry and maximize margins at the top end.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}