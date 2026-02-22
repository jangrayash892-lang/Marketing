"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { generateConsumerInsightsWordCloud, type GenerateConsumerInsightsWordCloudOutput } from '@/ai/flows/generate-consumer-insights-word-cloud';
import { compareAIvsRealInterviews, type CompareAIvsRealInterviewsOutput } from '@/ai/flows/compare-ai-vs-real-interviews';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { MessageSquare, PieChart, BarChart3 } from 'lucide-react';

const concernData = [
  { name: 'Safety', value: 85, fill: 'hsl(var(--primary))' },
  { name: 'Price Sensitivity', value: 72, fill: 'hsl(var(--secondary))' },
  { name: 'Sugar Content', value: 90, fill: 'hsl(var(--primary))' },
  { name: 'Brand Trust', value: 95, fill: 'hsl(var(--secondary))' },
  { name: 'Sustainability', value: 65, fill: 'hsl(var(--primary))' },
];

const mockTranscripts = "The consumer is worried about safety and certification. Gym-goers prioritize convenience. Transparency in labeling is key. Price remains a major factor. Trust in Nestle is high but competitors like Amul are catching up. Sustainability is a growing but secondary concern. Certification and protein quality are non-negotiables for the urban youth.";

const aiInterviewsMock = [
  { decisionStyle: 'Analytical', priceSensitivity: 'Medium', brandTrust: 'Moderate', sustainabilityImportance: 'Important' }
];

const realInterviewsMock = [
  { decisionStyle: 'Brand-Loyal', priceSensitivity: 'High', brandTrust: 'High', sustainabilityImportance: 'Minor' }
];

export function ConsumerInsights() {
  const [wordCloud, setWordCloud] = useState<GenerateConsumerInsightsWordCloudOutput | null>(null);
  const [comparison, setComparison] = useState<CompareAIvsRealInterviewsOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [cloud, comp] = await Promise.all([
          generateConsumerInsightsWordCloud({ interviewTranscripts: mockTranscripts }),
          compareAIvsRealInterviews({ aiSimulatedInterviews: aiInterviewsMock, realInterviews: realInterviewsMock })
        ]);
        setWordCloud(cloud);
        setComparison(comp);
      } catch (error) {
        console.error("Error fetching insights:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <BarChart3 className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Consumer Insights Summary</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Key Consumer Concerns (%)</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={concernData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={120} axisLine={false} tickLine={false} className="text-xs font-medium" />
                <Tooltip 
                  cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                  {concernData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              <span>Thematic Insight Map</span>
              <Badge variant="outline" className="font-normal">AI Derived</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] flex flex-wrap items-center justify-center gap-3 p-8">
            {loading ? (
              <div className="flex flex-wrap gap-2">
                {[...Array(12)].map((_, i) => (
                  <Skeleton key={i} className="h-8 w-20" />
                ))}
              </div>
            ) : (
              wordCloud?.wordCloud.map((word, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: `${Math.max(12, Math.min(32, word.value * 2))}px`,
                    opacity: 0.6 + (word.value / 20),
                    color: i % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
                  }}
                  className="font-bold hover:scale-110 transition-transform cursor-default"
                >
                  {word.text}
                </span>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-secondary" />
            Comparison: AI vs Real Interview Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-bold">Dimension</TableHead>
                    <TableHead className="font-bold">AI Simulated Summary</TableHead>
                    <TableHead className="font-bold">Real Consumer Insight</TableHead>
                    <TableHead className="font-bold">Alignment / Discrepancy</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparison?.comparisons.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-semibold text-primary">{item.insight}</TableCell>
                      <TableCell className="text-sm">{item.aiSummary}</TableCell>
                      <TableCell className="text-sm">{item.realSummary}</TableCell>
                      <TableCell>
                        <Badge variant={item.discrepancyOrAlignment.toLowerCase().includes('alignment') ? 'default' : 'secondary'} className="text-[10px] py-0">
                          {item.discrepancyOrAlignment}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}