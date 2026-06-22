import React from "react";
import { useGetModelStats, getGetModelStatsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Database, Network, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function HowItWorks() {
  const { data: stats, isLoading } = useGetModelStats({
    query: { queryKey: getGetModelStatsQueryKey() }
  });

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card className="border-border bg-card/30">
        <CardHeader>
          <CardTitle className="font-mono text-xl flex items-center gap-2">
            <Network className="w-5 h-5 text-accent" />
            Naive Bayes Under the Hood
          </CardTitle>
          <CardDescription className="font-mono">
            How does the model decide what is spam?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <div className="p-4 rounded-md bg-background/50 border border-border font-mono text-xs">
            P(Spam | Words) ∝ P(Spam) × P(Word₁|Spam) × P(Word₂|Spam) × ...
          </div>
          <p>
            The classifier uses Bayes' Theorem. It looks at our training data and calculates the probability of an email being spam based on the words it contains.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Prior Probability:</strong> What is the general chance an email is spam before reading any words?</li>
            <li><strong>Likelihood:</strong> For each word in the email, how often does it appear in spam vs. ham?</li>
            <li><strong>Smoothing:</strong> If a word has never been seen, we give it a tiny non-zero probability (Laplace smoothing) so it doesn't zero out the whole equation.</li>
          </ul>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-[200px] w-full" />
          <Skeleton className="h-[200px] w-full" />
        </div>
      ) : stats ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-border bg-card/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Database className="w-4 h-4" />
                Training Data
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="space-y-1">
                  <div className="text-2xl font-mono text-foreground">{stats.totalTrainingEmails.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground font-mono uppercase">Total Emails</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-mono text-destructive">{stats.spamCount.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground font-mono uppercase">Spam Count</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-mono text-emerald-400">{stats.hamCount.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground font-mono uppercase">Ham Count</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-mono text-accent">{(stats.uniqueSpamWords + stats.uniqueHamWords).toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground font-mono uppercase">Unique Words</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Strongest Indicators
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="w-1/2 space-y-2">
                  <div className="text-xs font-mono font-bold text-destructive mb-3 border-b border-border pb-1">TOP SPAM WORDS</div>
                  {stats.topSpamWords.slice(0, 5).map(w => (
                    <div key={w.word} className="flex justify-between items-center text-xs font-mono">
                      <span className="text-foreground">{w.word}</span>
                      <span className="text-muted-foreground">{w.count}x</span>
                    </div>
                  ))}
                </div>
                <div className="w-1/2 space-y-2">
                  <div className="text-xs font-mono font-bold text-emerald-400 mb-3 border-b border-border pb-1">TOP HAM WORDS</div>
                  {stats.topHamWords.slice(0, 5).map(w => (
                    <div key={w.word} className="flex justify-between items-center text-xs font-mono">
                      <span className="text-foreground">{w.word}</span>
                      <span className="text-muted-foreground">{w.count}x</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
