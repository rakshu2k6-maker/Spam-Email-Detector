import React, { useState } from "react";
import { useClassifyEmail } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, AlertTriangle, ShieldCheck, Mail, ShieldAlert } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ClassifierProps {
  onAnalyzeExample?: (subject: string, text: string) => void;
  exampleSubject?: string;
  exampleText?: string;
}

export function Classifier({ exampleSubject = "", exampleText = "" }: ClassifierProps) {
  const [subject, setSubject] = useState(exampleSubject);
  const [text, setText] = useState(exampleText);
  
  // React to prop changes (when an example is clicked)
  React.useEffect(() => {
    if (exampleSubject !== undefined) setSubject(exampleSubject);
    if (exampleText !== undefined) setText(exampleText);
  }, [exampleSubject, exampleText]);

  const { mutate, data: result, isPending } = useClassifyEmail();

  const handleAnalyze = () => {
    if (!text) return;
    mutate({ data: { subject, text } });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-mono text-primary flex items-center gap-2">
            <Mail className="w-5 h-5" />
            SpamModel.classify()
          </CardTitle>
          <CardDescription className="text-muted-foreground font-mono text-sm">
            Input email content below. The model will analyze it and show its reasoning.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-mono text-muted-foreground">Subject (optional)</label>
            <Input 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. URGENT: Your account needs verification"
              className="font-mono bg-background/50 border-muted"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-mono text-muted-foreground">Body</label>
            <Textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste email body here..."
              className="min-h-[200px] font-mono bg-background/50 border-muted"
            />
          </div>
          <Button 
            onClick={handleAnalyze} 
            disabled={isPending || !text}
            className="w-full font-mono font-bold tracking-wider"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ANALYZING...
              </>
            ) : (
              "RUN ANALYSIS"
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="border-border bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4">
          <CardHeader className="border-b border-border/50 pb-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="font-mono flex items-center gap-2">
                  Result:
                  {result.isSpam ? (
                    <Badge variant="destructive" className="font-bold text-base px-3 py-1">
                      <ShieldAlert className="w-4 h-4 mr-1" />
                      SPAM
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 font-bold text-base px-3 py-1">
                      <ShieldCheck className="w-4 h-4 mr-1" />
                      HAM
                    </Badge>
                  )}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{result.explanation}</p>
              </div>
              <div className="text-right">
                <div className="font-mono text-2xl font-bold">
                  {(result.spamProbability * 100).toFixed(1)}%
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Spam Probability</div>
              </div>
            </div>
            
            <div className="pt-4 space-y-2">
              <div className="flex justify-between text-xs font-mono text-muted-foreground">
                <span>0% (Ham)</span>
                <span>100% (Spam)</span>
              </div>
              <Progress 
                value={result.spamProbability * 100} 
                className={`h-2 ${result.isSpam ? 'bg-destructive/20 [&>div]:bg-destructive' : 'bg-emerald-500/20 [&>div]:bg-emerald-500'}`} 
              />
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <h3 className="font-mono text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wider">Top Influencing Words</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.topWords.map((word, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded bg-background/50 border border-border/50">
                  <span className="font-mono font-medium">{word.word}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-muted-foreground">
                      {word.found ? "Present" : "Missing"}
                    </span>
                    <Badge 
                      variant="outline" 
                      className={
                        word.spamScore > 0 
                          ? "border-destructive/50 text-destructive bg-destructive/10" 
                          : "border-emerald-500/50 text-emerald-400 bg-emerald-500/10"
                      }
                    >
                      {word.spamScore > 0 ? "+" : ""}{word.spamScore.toFixed(3)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
