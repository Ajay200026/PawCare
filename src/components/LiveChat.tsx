import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const LiveChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! Welcome to PawCare. How can I help you with your dog boarding needs today? 🐾',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const typingIntervalRef = useRef<number | null>(null);
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickReplies = [
    "Check availability",
    "Pricing information", 
    "What's included?",
    "Contact details"
  ];

  const intents: Array<{ keywords: string[]; reply: string }> = [
    {
      keywords: ["availability", "available", "dates", "slot", "book"],
      reply:
        "I'd be happy to help you check availability! Please visit our booking page or share your preferred dates and I'll assist you. 👉 /booking",
    },
    {
      keywords: ["price", "pricing", "cost", "fee", "charge"],
      reply:
        "Our boarding is ₹1000 per day with no hidden charges. Includes daily photo updates, exercise, feeding per your instructions, and lots of care.",
    },
    {
      keywords: ["include", "included", "services", "what", "package"],
      reply:
        "Your dog's stay includes: ✓ Daily photo updates ✓ Supervised play ✓ Feeding as per instructions ✓ 24/7 supervision ✓ Clean, comfy rest areas.",
    },
    {
      keywords: ["contact", "phone", "email", "call", "reach"],
      reply:
        "📱 +91-9876543210\n📧 hello@pawcare.com\n📍 Indiranagar, Bangalore\n⏰ Check-in: 8-11 AM | Check-out: 4-7 PM",
    },
    {
      keywords: ["location", "where", "address", "map"],
      reply:
        "We're in Indiranagar, Bangalore. You can find directions on our Contact page. 👉 /contact",
    },
    {
      keywords: ["visit", "tour", "see", "facility"],
      reply:
        "We'd love to show you around! Book a quick visit here 👉 /contact (Schedule Visit).",
    },
  ];

  const getBotReply = (input: string): string => {
    const text = input.toLowerCase();
    let bestScore = 0;
    let bestReply = "Thank you! For specific questions, you can ask about pricing, availability, what's included, or contact info.";
    for (const intent of intents) {
      const score = intent.keywords.reduce((acc, kw) => acc + (text.includes(kw) ? 1 : 0), 0);
      if (score > bestScore) {
        bestScore = score;
        bestReply = intent.reply;
      }
    }
    return bestReply;
  };

  const streamBotReply = (text: string) => {
    const messageId = (Date.now() + 1).toString();
    const createdAt = new Date();
    // Add placeholder bot message
    setMessages(prev => [...prev, { id: messageId, text: "", isBot: true, timestamp: createdAt }]);
    setIsTyping(true);

    let index = 0;
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
    }
    typingIntervalRef.current = window.setInterval(() => {
      index += 1;
      setMessages(prev => prev.map(m => m.id === messageId ? { ...m, text: text.slice(0, index) } : m));
      if (index >= text.length) {
        if (typingIntervalRef.current) {
          clearInterval(typingIntervalRef.current);
          typingIntervalRef.current = null;
        }
        setIsTyping(false);
      }
    }, 20);
  };

  const callEdgeBot = async (history: Message[], userText: string): Promise<string> => {
    try {
      const trimmed = history.slice(-20);
      const chatMessages = trimmed.map(m => ({ role: m.isBot ? 'assistant' : 'user', content: m.text }));
      chatMessages.push({ role: 'user', content: userText });
      const { data, error } = await supabase.functions.invoke('chat-bot', {
        body: { messages: chatMessages },
      });
      if (error) {
        // Surface for developers
        console.error('chat-bot function error:', error);
        throw error;
      }
      if (!data || !data.reply) {
        console.warn('chat-bot returned no reply, falling back to local intent.');
        return getBotReply(userText);
      }
      return data.reply as string;
    } catch (e) {
      // Fallback to local intent-based reply so users still get help
      return getBotReply(userText);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Ask Edge Function for real reply and stream it
    const userText = inputValue;
    const reply = await callEdgeBot(messages, userText);
    streamBotReply(reply);

    setInputValue('');
  };

  const handleQuickReply = (reply: string) => {
    setInputValue(reply);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg hover:shadow-xl animate-glow"
        size="lg"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 z-50 w-80 h-96"
          >
            <Card className="h-full shadow-2xl rounded-2xl border border-border/50 bg-background/80 backdrop-blur supports-[backdrop-filter]:backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2 bg-background/60 text-foreground rounded-t-2xl border-b border-border/50">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold">PawCare Assistant</h3>
                    <p className="text-xs text-muted-foreground">Online • Responds instantly</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-muted/60"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>

              <CardContent className="p-0 flex flex-col h-full">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`flex items-start space-x-2 max-w-[80%] ${message.isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${message.isBot ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          {message.isBot ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
                        </div>
                        <div className={`rounded-2xl px-3 py-2 text-sm ${message.isBot ? 'bg-muted/60 border border-border/50' : 'bg-primary text-primary-foreground'} break-words shadow-sm` }>
                          <p className="whitespace-pre-wrap break-words leading-relaxed">{message.text}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-center space-x-2 max-w-[80%]">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                          <Bot className="h-3 w-3" />
                        </div>
                        <div className="rounded-2xl px-3 py-2 text-sm bg-muted/60 border border-border/50 break-words">
                          <span className="opacity-70">typing…</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={scrollAnchorRef} />
                </div>

                {/* Quick Replies */}
                {messages.length === 1 && (
                  <div className="p-2 border-t border-border/50 bg-background/50">
                    <div className="grid grid-cols-2 gap-1">
                      {quickReplies.map((reply) => (
                        <Button
                          key={reply}
                          variant="outline"
                          size="sm"
                          onClick={() => handleQuickReply(reply)}
                          className="text-xs h-8"
                        >
                          {reply}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input */}
                <div className="p-3 border-t border-border/50 bg-background/60 rounded-b-2xl">
                  <div className="flex space-x-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type your message..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      className="flex-1 rounded-full"
                      disabled={isTyping}
                    />
                    <Button onClick={handleSend} size="sm" disabled={isTyping} className="rounded-full h-9 w-9 p-0">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LiveChat;