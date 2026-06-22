import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Classifier } from "@/components/Classifier";
import { HowItWorks } from "@/components/HowItWorks";
import { Examples } from "@/components/Examples";
import { Shield, GitBranch } from "lucide-react";

const queryClient = new QueryClient();

function AppContent() {
  const [selectedExample, setSelectedExample] = useState<{subject: string, text: string} | undefined>();

  const handleSelectExample = (subject: string, text: string) => {
    setSelectedExample({ subject, text });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <header className="border-b border-border/40 bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center border border-primary/50">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h1 className="font-mono font-bold text-sm leading-tight tracking-tight">SpamDetector</h1>
              <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">v1.0.0-rc.1</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <GitBranch className="w-3 h-3" />
            <span>main</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-24">
        <section id="classifier">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-mono font-bold tracking-tight">Naive Bayes Classifier</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              An educational demonstration of probabilistic spam detection. 
              The model explains its predictions by displaying the influential tokens in the text.
            </p>
          </div>
          <Classifier 
            exampleSubject={selectedExample?.subject} 
            exampleText={selectedExample?.text} 
          />
        </section>

        <section id="how-it-works" className="pt-12 border-t border-border/30">
          <HowItWorks />
        </section>

        <section id="examples" className="pt-12 border-t border-border/30 pb-24">
          <Examples onSelect={handleSelectExample} />
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
