
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SharedMessage } from "./MeetingLayout";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MeetingChatProps {
  messages: SharedMessage[];
  onClose: () => void;
}

const MeetingChat = ({ messages, onClose }: MeetingChatProps) => {
  const [input, setInput] = useState("");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInput("");
    // In a real app, we would send the message to the chat
  };
  
  return (
    <div className="w-full bg-white border-l border-gray-200 flex flex-col h-full teams-shadow">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Meeting Chat</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-8 w-8 p-0 rounded-full" 
          onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </Button>
      </div>
      
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="space-y-1">
              <div className="flex items-center">
                <span className="font-medium text-sm">{message.sender}</span>
                <span className="text-xs text-gray-500 ml-2">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              
              <div className="text-sm">
                {message.isAgentShare ? (
                  <div className="border border-gray-200 rounded-md p-3 bg-gray-50">
                    <div className="whitespace-pre-line">{message.content}</div>
                    <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-teams-purple flex items-center justify-center text-white text-xs mr-2">
                          M
                        </div>
                        <span className="text-xs font-medium">M365 Agent</span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-7 text-xs bg-white hover:bg-gray-50 border-teams-purple text-teams-purple"
                      >
                        Install Agent
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p>{message.content}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      
      <form onSubmit={handleSubmit} className="p-3 border-t border-gray-200">
        <div className="flex">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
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

export default MeetingChat;
