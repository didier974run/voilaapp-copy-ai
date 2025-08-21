'use client'

import { useState, useEffect } from 'react';
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MessageCircle, Sparkles, X } from "lucide-react";

export function VoilaChat() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isWidgetLoaded, setIsWidgetLoaded] = useState(false);

  useEffect(() => {
    // Load Dappier widget script
    const script = document.createElement('script');
    script.src = 'https://assets.dappier.com/widget/dappier-loader.min.js';
    script.setAttribute('widget-id', 'wd_01jyfn7zbcf0arz2sq7m04eg4x');
    script.onload = () => {
      setIsWidgetLoaded(true);
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector('script[src="https://assets.dappier.com/widget/dappier-loader.min.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const handleStartChatting = () => {
    setIsChatOpen(true);
  };

  return (
    <section className="py-20 bg-background" id="voila-chat">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet <span className="bg-gradient-to-r from-trueview-green to-trueview-purple bg-clip-text text-transparent">Voila Chat</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your AI-powered assistant for creating stunning property videos. Chat with our intelligent robot to get instant help and guidance.
          </p>
        </div>

        <Card className="w-full h-[600px] bg-black/[0.96] relative overflow-hidden">
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="white"
          />
          
          <div className="flex h-full">
            {/* Left content */}
            <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-trueview-green to-trueview-purple rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                  Interactive AI Chat
                </h1>
              </div>
              
              <p className="mt-4 text-neutral-300 max-w-lg text-lg leading-relaxed">
                Experience the future of property marketing with our AI assistant. Get instant answers, 
                personalized recommendations, and step-by-step guidance for creating your perfect property video.
              </p>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-neutral-300">
                  <div className="w-2 h-2 bg-trueview-green rounded-full"></div>
                  <span>Real-time assistance and support</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-300">
                  <div className="w-2 h-2 bg-trueview-purple rounded-full"></div>
                  <span>Personalized video recommendations</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-300">
                  <div className="w-2 h-2 bg-trueview-green rounded-full"></div>
                  <span>Smart property analysis</span>
                </div>
              </div>

              <div className="mt-8">
                <Button 
                  onClick={handleStartChatting}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg shadow-lg transition-all duration-200 hover:scale-105 flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Start Chatting Now
                </Button>
              </div>
            </div>

            {/* Right content - 3D Scene */}
            <div className="flex-1 relative">
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
              
              {/* Overlay gradient for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>
        </Card>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-0 hover:bg-card/80 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-trueview-green/20 to-trueview-purple/20 rounded-lg flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-trueview-green" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Smart Conversations</h3>
            <p className="text-muted-foreground">
              Our AI understands your property needs and provides tailored advice for creating the perfect video.
            </p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-0 hover:bg-card/80 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-trueview-green/20 to-trueview-purple/20 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-trueview-purple" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Instant Guidance</h3>
            <p className="text-muted-foreground">
              Get immediate help with video styles, music selection, and optimization tips for your property type.
            </p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-0 hover:bg-card/80 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-trueview-green/20 to-trueview-purple/20 rounded-lg flex items-center justify-center mb-4">
              <div className="w-6 h-6 bg-gradient-to-r from-trueview-green to-trueview-purple rounded-full"></div>
            </div>
            <h3 className="text-xl font-semibold mb-3">24/7 Availability</h3>
            <p className="text-muted-foreground">
              Our AI assistant is always ready to help, providing support whenever you need it, day or night.
            </p>
          </Card>
        </div>
      </div>

      {/* AI Chat Modal */}
      <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
        <DialogContent className="sm:max-w-4xl max-h-[80vh] p-0 overflow-hidden">
          <DialogHeader className="p-6 pb-0">
            <div className="flex items-center justify-between">
              <DialogTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-semibold">Voila AI Assistant</span>
              </DialogTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsChatOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </DialogHeader>
          
          <div className="flex-1 p-6 pt-0">
            {isWidgetLoaded ? (
              <div 
                id="dappier-ask-ai-widget" 
                className="w-full h-[500px] rounded-lg overflow-hidden"
              >
                <dappier-ask-ai-widget 
                  widgetId="wd_01jyfn7zbcf0arz2sq7m04eg4x"
                />
              </div>
            ) : (
              <div className="w-full h-[500px] flex items-center justify-center bg-muted rounded-lg">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Loading AI Assistant...</p>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}