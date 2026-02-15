"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Terminal, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="py-32 relative overflow-hidden bg-background"
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card/30 backdrop-blur-md border border-border rounded-xl overflow-hidden shadow-2xl">
            {/* Terminal Header */}
            <div className="bg-secondary/50 p-4 border-b border-border flex justify-between items-center">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="font-mono text-xs text-muted-foreground flex items-center gap-2">
                <Terminal className="w-3 h-3" />
                secure_contact_protocol.sh
              </div>
              <div className="w-16" /> {/* Spacer */}
            </div>

            <div className="grid md:grid-cols-2">
              {/* Form Side */}
              <div className="p-8 border-r border-border/50">
                <h2 className="text-3xl font-display font-bold mb-6 text-primary">
                  Init <span className="text-foreground">Contact</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-foreground ml-1">
                      var user_name =
                    </label>
                    <Input
                      placeholder='"John Doe"'
                      className="bg-background/50 border-border/50 font-mono text-sm focus:border-primary/50 transition-colors"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-foreground ml-1">
                      const user_email =
                    </label>
                    <Input
                      type="email"
                      placeholder='"john@example.com"'
                      className="bg-background/50 border-border/50 font-mono text-sm focus:border-primary/50 transition-colors"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-foreground ml-1">
                      function get_message() {"{"}
                    </label>
                    <Textarea
                      placeholder='return "Let us build something incredible together...";'
                      className="bg-background/50 border-border/50 font-mono text-sm min-h-[150px] focus:border-primary/50 transition-colors"
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      required
                    />
                    <div className="text-xs font-mono text-muted-foreground ml-1">
                      {"}"}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-background font-bold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Transmitting...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" /> Execute
                      </>
                    )}
                  </Button>

                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-sm font-mono text-green-500 bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-3"
                    >
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      Transmission sent successfully!
                    </motion.div>
                  )}
                </form>
              </div>

              {/* Info Side */}
              <div className="p-8 bg-secondary/10 flex flex-col justify-between">
                <div>
                  <div className="mb-8">
                    <h3 className="font-mono font-bold text-accent mb-4 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" /> System_Status
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-background/50 p-4 rounded-lg border border-border/50">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-xs font-mono text-muted-foreground">
                            Open for opportunities
                          </span>
                        </div>
                        <p className="text-sm text-foreground">
                          Currently accepting new contracts and collaboration
                          requests. Response time: &lt; 24h.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono font-bold text-accent mb-4 flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Direct_Link
                    </h3>
                    <a
                      href="mailto:rahim.rafin.1@gmail.com"
                      className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors block"
                    >
                      rahim.rafin.1@gmail.com
                    </a>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border/50">
                  <div className="font-mono text-[10px] text-muted-foreground opacity-50">
                    <p>ENCRYPTION: AES-256</p>
                    <p>LOCATION: Chittagong, BD</p>
                    <p>IP: 127.0.0.1 (Local)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
