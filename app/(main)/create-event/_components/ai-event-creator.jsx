"use client";

import { useState, useEffect, useRef } from "react";
import { Sparkles, Loader2, Wand2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useAIEventCreatorStore } from "@/lib/store";

// need to create an event for for software engineering for new graduated engineers to integrate to
// Create a 2-day "Software Engineering Jumpstart" event from December 15-16 targeting recent Computer Science graduates (0-2 years experience) seeking full-time roles. Feature hands-on workshops on modern frameworks, resume reviews by industry professionals, and networking sessions with recruiters from tech companies like Google, Amazon, and Microsoft, preferably hosted at a modern co-working space or university campus in a tech hub like Silicon Valley or New York City, culminating in a mock interview competition with prizes.

export default function AIEventCreator({ onEventGenerated }) {
  // const [isOpen, setIsOpen] = useState(false);
  // const [prompt, setPrompt] = useState("");
  // const [loading, setLoading] = useState(false);
  // const [enhancing, setEnhancing] = useState(false);
  // const [showEnhanceButton, setShowEnhanceButton] = useState(false);
  // const [enhanceButtonUsed, setEnhanceButtonUsed] = useState(false);
  const {
    isOpen,
    prompt,
    loading,
    enhancing,
    showEnhanceButton,
    enhanceButtonUsed,
    setIsOpen,
    setPrompt,
    setLoading,
    setEnhancing,
    setShowEnhanceButton,
    setEnhanceButtonUsed,
    resetForNextGeneration,
    closeModal,
  } = useAIEventCreatorStore();
  const typingTimeoutRef = useRef(null);

  // Show enhance button after user stops typing for 2 seconds
  useEffect(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    if (prompt.trim() && !enhanceButtonUsed) {
      typingTimeoutRef.current = setTimeout(() => {
        setShowEnhanceButton(true);
      }, 2000);
    } else {
      setShowEnhanceButton(false);
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [prompt, enhanceButtonUsed, setShowEnhanceButton]);

  const enhancePrompt = async () => {
    if (!prompt.trim() || enhancing || enhanceButtonUsed) return;

    setEnhancing(true);
    try {
      const response = await fetch("/api/enhance-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (data.enhancedPrompt) {
        setPrompt(data.enhancedPrompt);
        toast.success("Prompt enhanced with AI!");
        setEnhanceButtonUsed(true);
        setShowEnhanceButton(false);
      } else {
        toast.error("Failed to enhance prompt");
      }
    } catch (error) {
      toast.error("Failed to enhance prompt. Please try again.");
      console.error(error);
    } finally {
      setEnhancing(false);
    }
  };

  const generateEvent = async () => {
    if (!prompt.trim()) {
      toast.error("Please describe your event");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/generate-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      onEventGenerated(data);
      toast.success("Event details generated! Review and customize below.");
      // setIsOpen(false);
      // setPrompt("");
      // setEnhanceButtonUsed(false); // Reset enhance button for next session
      // setShowEnhanceButton(false);

      // Reset for next generation but keep modal open
      resetForNextGeneration();
      setPrompt(""); // Clear prompt after successful generation
    } catch (error) {
      toast.error("Failed to generate event. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenChange = (open) => {
    if (!open) {
      // Only close if explicitly requested (click outside, close button, or escape)
      closeModal();
    }
    setIsOpen(open);
  };

  const handleClose = () => {
    closeModal();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setIsOpen(true)}
          >
            <Sparkles className="w-4 h-4" />
            Generate with AI
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            {/* <div className="flex items-center justify-between"> */}
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              AI Event Creator
            </DialogTitle>
            {/* <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={handleClose}
              >
                <X className="h-4 w-4" />
              </Button>
            </div> */}
            <DialogDescription>
              Describe your event idea and let AI create the details for you
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="relative">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: A tech meetup about React 19 for developers in Tunis. It should cover new features like Actions and use hook improvements..."
                rows={6}
                className="resize-none pr-24"
              />

              {/* Enhance Button - appears after 2 seconds of no typing */}
              {showEnhanceButton && (
                <div className="absolute bottom-2 right-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={enhancePrompt}
                    disabled={enhancing || enhanceButtonUsed}
                    className="gap-1 text-xs h-7 px-2"
                  >
                    {enhancing ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Enhancing...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-3 h-3" />
                        Enhance
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={generateEvent}
                disabled={loading || !prompt.trim()}
                className="flex-1 gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
