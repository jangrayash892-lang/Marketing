import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Users2, Star } from 'lucide-react';

const segments = [
  { name: 'Urban Professionals', age: '25–40', income: 'High', motivation: 'Efficiency/Health', sensitivity: 'Low', priority: 'Primary', score: 'High' },
  { name: 'Fitness Youth', age: '18–28', income: 'Mid', motivation: 'Performance/Gains', sensitivity: 'Medium', priority: 'Secondary', score: 'High' },
  { name: 'Health-Conscious Women', age: '22–45', income: 'Mid-High', motivation: 'Well-being/Weight', sensitivity: 'Medium', priority: 'Secondary', score: 'Medium' },
  { name: 'Price-Sensitive Students', age: '16–22', income: 'Low', motivation: 'Daily Protein', sensitivity: 'High', priority: 'Opportunistic', score: 'Low' },
];

export function SegmentationSTP() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Users2 className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Segmentation & STP Dashboard</h2>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Segment Comparison Matrix</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-bold">Segment</TableHead>
                  <TableHead className="font-bold text-center">Age</TableHead>
                  <TableHead className="font-bold text-center">Income</TableHead>
                  <TableHead className="font-bold">Key Motivation</TableHead>
                  <TableHead className="font-bold text-center">Price Sensitivity</TableHead>
                  <TableHead className="font-bold text-center">Target Priority</TableHead>
                  <TableHead className="font-bold text-center">Attractiveness</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {segments.map((seg, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-bold">{seg.name}</TableCell>
                    <TableCell className="text-center text-sm">{seg.age}</TableCell>
                    <TableCell className="text-center text-sm">{seg.income}</TableCell>
                    <TableCell className="text-sm italic">"{seg.motivation}"</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="font-normal">{seg.sensitivity}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={seg.priority === 'Primary' ? 'default' : 'secondary'}>{seg.priority}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex gap-0.5">
                          {[...Array(seg.score === 'High' ? 3 : seg.score === 'Medium' ? 2 : 1)].map((_, j) => (
                            <Star key={j} className="h-3 w-3 fill-primary text-primary" />
                          ))}
                        </div>
                        <span className="text-[10px] font-bold uppercase">{seg.score}</span>
                      </div>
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