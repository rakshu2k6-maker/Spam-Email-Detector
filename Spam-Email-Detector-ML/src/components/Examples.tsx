import React from "react";
import { useGetExamples, getGetExamplesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FileCode2, ArrowRight } from "lucide-react";

interface ExamplesProps {
  onSelect: (subject: string, text: string) => void;
}

export function Examples({ onSelect }: ExamplesProps) {
  const { data: examples, isLoading } = useGetExamples({
    query: { queryKey: getGetExamplesQueryKey() }
  });

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <FileCode2 className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-mono font-semibold">Test Corpus</h2>
      </div>
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-[200px] w-full" />
          <Skeleton className="h-[200px] w-full" />
          <Skeleton className="h-[200px] w-full" />
          <Skeleton className="h-[200px] w-full" />
        </div>
      ) : examples ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {examples.map((ex) => (
            <Card key={ex.id} className="border-border bg-card/40 hover:bg-card/60 transition-colors flex flex-col">
              <CardHeader className="pb-3 flex-row items-start justify-between space-y-0">
                <div className="space-y-1.5">
                  <Badge variant={ex.label === 'spam' ? 'destructive' : 'secondary'} className={ex.label === 'ham' ? 'bg-emerald-500/20 text-emerald-400' : ''}>
                    {ex.label.toUpperCase()}
                  </Badge>
                  <CardTitle className="text-base font-medium leading-tight line-clamp-1">{ex.subject}</CardTitle>
                  <CardDescription className="text-xs font-mono line-clamp-2">{ex.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-end">
                <div className="p-3 bg-background/50 rounded text-xs font-mono text-muted-foreground line-clamp-3 mb-4">
                  {ex.text}
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full font-mono text-xs border-primary/30 hover:border-primary hover:text-primary group"
                  onClick={() => onSelect(ex.subject, ex.text)}
                >
                  LOAD EXAMPLE
                  <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
