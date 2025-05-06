
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Message } from "./MeetingLayout";
import { Share, Bot, Camera, ShieldAlert } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

interface AgentPanelProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  onShareMessage: (messageId: string) => void;
  title: string;
  subtitle: string;
  icon: "bot" | "camera" | "shield-alert";
}

const AgentPanel = ({ messages, onSendMessage, onShareMessage, title, subtitle, icon }: AgentPanelProps) => {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [shownAlerts, setShownAlerts] = useState<Set<string>>(new Set());
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  useEffect(() => {
    // Mark alerts as shown when they appear in the messages
    messages.forEach(message => {
      if ((message.isProactive || message.isDeepfakeAlert) && !shownAlerts.has(message.id)) {
        setShownAlerts(prev => {
          const newSet = new Set(prev);
          newSet.add(message.id);
          return newSet;
        });
      }
    });
  }, [messages, shownAlerts]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput("");
    }
  };

  const renderIcon = () => {
    switch (icon) {
      case "camera":
        return <Camera size={16} />;
      case "shield-alert":
        return <ShieldAlert size={16} />;
      case "bot":
      default:
        return <Bot size={16} />;
    }
  };

  const getBgColor = () => {
    switch (icon) {
      case "shield-alert":
        return "bg-red-600";
      case "camera":
        return "bg-blue-600";
      case "bot":
      default:
        return "bg-teams-purple";
    }
  };
  
  return (
    <div className="w-full bg-white border-l border-gray-200 flex flex-col h-full teams-shadow">
      <div className="p-3 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center">
          <div className={`w-7 h-7 rounded-full ${getBgColor()} flex items-center justify-center text-white text-sm font-medium mr-2`}>
            {renderIcon()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
            <p className="text-xs text-gray-500">{subtitle}</p>
          </div>
        </div>
      </div>
      
      <ScrollArea className="flex-1 p-3">
        <div className="space-y-3">
          {messages.map((message) => {
            // Check if this is a deepfake alert - only animate the first one we show
            const shouldAnimateDeepfake = message.isDeepfakeAlert && 
                              shownAlerts.has(message.id) && 
                              messages.filter(m => 
                                m.isDeepfakeAlert && 
                                m.id !== message.id
                              ).length === 0;
            
            // For regular proactive messages
            const shouldAnimateProactive = message.isProactive && 
                              !message.isDeepfakeAlert &&
                              shownAlerts.has(message.id) && 
                              messages.filter(m => 
                                m.isProactive && 
                                !m.isDeepfakeAlert && 
                                m.id !== message.id
                              ).length === 0;
            
            return (
              <div 
                key={message.id} 
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div 
                  className={`max-w-[80%] rounded-lg p-2.5 ${
                    message.sender === "user" 
                      ? "bg-teams-blue text-white" 
                      : message.isProactive && shouldAnimateProactive
                      ? "relative bg-gray-100 text-gray-800 shimmer-container" 
                      : message.isDeepfakeAlert && shouldAnimateDeepfake
                      ? "relative bg-red-50 text-gray-800 deepfake-shimmer-container border border-red-200" 
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {message.isProactive && shouldAnimateProactive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-100 to-transparent shimmer-effect"></div>
                  )}
                  
                  {message.isDeepfakeAlert && shouldAnimateDeepfake && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-100 to-transparent deepfake-shimmer-effect"></div>
                  )}
                  
                  <div className="text-sm whitespace-pre-line relative z-10">{message.content}</div>
                  
                  {message.confidenceLevel && (
                    <div className="mt-2 relative z-10">
                      <div className="text-xs font-medium mb-1">Confidence: {message.confidenceLevel}%</div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-red-500 h-1.5 rounded-full" 
                          style={{ width: `${message.confidenceLevel}%` }}
                        ></div>
                      </div>
                      <div className="mt-1">
                        <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200 text-xs">
                          <Camera className="h-3 w-3 mr-1" />
                          Video Analysis
                        </Badge>
                      </div>
                    </div>
                  )}
                  
                  <div className="text-xs mt-1 opacity-70 flex items-center justify-between relative z-10">
                    <span>{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    
                    {message.sender === "agent" && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="ml-2 h-5 text-xs hover:bg-gray-200"
                        onClick={() => onShareMessage(message.id)}
                      >
                        <Share className="h-3 w-3 mr-1" />
                        Share
                      </Button>
                    )}
                  </div>
                  {message.isProactive && shouldAnimateProactive && (
                    <div className="absolute top-0 right-0 transform -translate-y-1/2 translate-x-1/4">
                      <span className="flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                      </span>
                    </div>
                  )}
                  {message.isDeepfakeAlert && shouldAnimateDeepfake && (
                    <div className="absolute top-0 right-0 transform -translate-y-1/2 translate-x-1/4">
                      <span className="flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      
      <form onSubmit={handleSubmit} className="p-3 border-t border-gray-200">
        <div className="flex">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask the agent something..."
            className="flex-1 bg-gray-100 border-0 focus-visible:ring-1 focus-visible:ring-teams-blue"
          />
          <Button 
            type="submit" 
            className="ml-2 bg-teams-blue hover:bg-teams-blue/90"
            disabled={!input.trim()}
          >
            Send
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AgentPanel;
