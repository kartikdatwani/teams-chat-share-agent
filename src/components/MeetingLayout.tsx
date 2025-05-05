
import { useState, useEffect } from "react";
import AgentPanel from "./AgentPanel";
import MeetingView from "./MeetingView";
import MeetingChat from "./MeetingChat";
import { useToast } from "@/components/ui/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

export interface Message {
  id: string;
  content: string;
  sender: "user" | "agent";
  timestamp: Date;
}

export interface SharedMessage {
  id: string;
  content: string;
  sender: string;
  timestamp: Date;
  isAgentShare: boolean;
}

const MeetingLayout = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your M365 agent. How can I help you during this meeting?",
      sender: "agent",
      timestamp: new Date(),
    },
    {
      id: "2",
      content: "Can you summarize what we've discussed so far in this meeting?",
      sender: "user",
      timestamp: new Date(Date.now() - 2 * 60000),
    },
    {
      id: "3",
      content: "Based on the discussion so far, the team is planning to focus on three main initiatives for Q2: 1) Improving customer onboarding process, 2) Launching the mobile app version 2.0, and 3) Expanding support for enterprise customers. The current timeline shows a planned release by the end of May.",
      sender: "agent",
      timestamp: new Date(Date.now() - 1.5 * 60000),
    },
    {
      id: "4",
      content: "What are the key action items we've identified?",
      sender: "user",
      timestamp: new Date(Date.now() - 1 * 60000),
    },
    {
      id: "5",
      content: "I've identified the following action items from this meeting:\n\n1. Sarah will finalize the design specs by Friday\n2. Development team to begin work on API improvements next week\n3. Marketing needs to prepare launch materials by April 15\n4. Alex will schedule a follow-up meeting with enterprise customers",
      sender: "agent",
      timestamp: new Date(Date.now() - 0.5 * 60000),
    },
  ]);
  
  const [chatMessages, setChatMessages] = useState<SharedMessage[]>([
    {
      id: "welcome",
      content: "Welcome to the meeting! We'll be discussing the Q2 roadmap today.",
      sender: "Alex Chen",
      timestamp: new Date(Date.now() - 5 * 60000),
      isAgentShare: false,
    },
  ]);

  const [agentPanelOpen, setAgentPanelOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const { toast } = useToast();
  const isMobile = useIsMobile();

  const handleSendMessage = (content: string) => {
    const newUserMessage: Message = {
      id: `user-${Date.now()}`,
      content,
      sender: "user",
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, newUserMessage]);
    
    // Simulate agent response after a delay
    setTimeout(() => {
      const responseContent = getAgentResponse(content);
      const agentResponse: Message = {
        id: `agent-${Date.now()}`,
        content: responseContent,
        sender: "agent",
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, agentResponse]);
    }, 1000);
  };

  const handleShareToChat = (messageId: string) => {
    const messageToShare = messages.find((msg) => msg.id === messageId);
    
    if (messageToShare && messageToShare.sender === "agent") {
      const sharedMessage: SharedMessage = {
        id: `shared-${Date.now()}`,
        content: messageToShare.content,
        sender: "You",
        timestamp: new Date(),
        isAgentShare: true,
      };
      
      setChatMessages((prev) => [...prev, sharedMessage]);
      setChatOpen(true);
      setAgentPanelOpen(false); // Close agent panel when sharing to chat
      
      toast({
        title: "Message shared to meeting chat",
        description: "Everyone in the meeting can now see the agent's response",
      });
    }
  };

  const toggleAgentPanel = () => {
    setAgentPanelOpen((prev) => !prev);
    // If opening agent panel, close chat if it's open
    if (!agentPanelOpen && chatOpen) {
      setChatOpen(false);
    }
  };

  const toggleChat = () => {
    setChatOpen((prev) => !prev);
    // If opening chat, close agent panel if it's open
    if (!chatOpen && agentPanelOpen) {
      setAgentPanelOpen(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-teams-light-gray overflow-hidden">
      {/* Teams header */}
      <div className="bg-[#464775] text-white py-2 px-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="font-semibold">Q2 Planning Meeting</span>
          <span className="text-xs bg-red-500 px-2 py-0.5 rounded-sm">Recording</span>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-1.5 hover:bg-white/10 rounded-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </button>
          <button className="p-1.5 hover:bg-white/10 rounded-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2c-1.7 0-3 1.2-3 2.6v6.8c0 1.4 1.3 2.6 3 2.6s3-1.2 3-2.6V4.6C15 3.2 13.7 2 12 2Z" />
              <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18.4v3.3M8 22h8" />
            </svg>
          </button>
          <button className="p-1.5 hover:bg-white/10 rounded-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 12a5 5 0 1 1 5 5 3 3 0 0 0-3 3" />
              <circle cx="12" cy="8" r="2" />
              <path d="M12 20v1" />
            </svg>
          </button>
          <button 
            className={`p-1.5 hover:bg-white/10 rounded-md ${agentPanelOpen ? 'bg-white/20' : ''}`} 
            onClick={toggleAgentPanel}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M7 10h10" />
              <path d="M7 14h10" />
            </svg>
          </button>
          <button 
            className={`p-1.5 hover:bg-white/10 rounded-md ${chatOpen ? 'bg-white/20' : ''}`} 
            onClick={toggleChat}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Meeting view - responsive width */}
        <div className={`${(agentPanelOpen || chatOpen) ? 'w-3/4' : 'w-full'} h-full`}>
          <MeetingView />
        </div>
        
        {/* Right panel area */}
        {(agentPanelOpen || chatOpen) && (
          <div className="w-1/4 h-full">
            {agentPanelOpen && (
              <AgentPanel 
                messages={messages} 
                onSendMessage={handleSendMessage} 
                onShareMessage={handleShareToChat}
              />
            )}
            
            {chatOpen && (
              <MeetingChat 
                messages={chatMessages} 
                onClose={() => setChatOpen(false)}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Helper function to generate agent responses based on user input
const getAgentResponse = (userMessage: string): string => {
  const lowercaseMessage = userMessage.toLowerCase();
  
  if (lowercaseMessage.includes("summary") || lowercaseMessage.includes("summarize")) {
    return "Based on the discussion so far, the team is planning to focus on three main initiatives for Q2: 1) Improving customer onboarding process, 2) Launching the mobile app version 2.0, and 3) Expanding support for enterprise customers. The current timeline shows a planned release by the end of May.";
  }
  
  if (lowercaseMessage.includes("action") || lowercaseMessage.includes("task")) {
    return "I've identified the following action items from this meeting:\n\n1. Sarah will finalize the design specs by Friday\n2. Development team to begin work on API improvements next week\n3. Marketing needs to prepare launch materials by April 15\n4. Alex will schedule a follow-up meeting with enterprise customers";
  }
  
  if (lowercaseMessage.includes("roadmap") || lowercaseMessage.includes("timeline")) {
    return "The Q2 roadmap includes:\n\n• April: Complete API redesign & begin mobile app development\n• May: Beta testing phase & partner integrations\n• June: Public launch of version 2.0 with new enterprise features";
  }
  
  if (lowercaseMessage.includes("question") || lowercaseMessage.includes("help me")) {
    return "You might want to ask the team about:\n\n• Resource allocation for the mobile development phase\n• Contingency plans if the beta testing reveals significant issues\n• How the new enterprise features will affect existing customers\n• Marketing strategies for the new release";
  }
  
  return "I've analyzed the meeting content and found that the team is discussing the Q2 roadmap with focus on product development milestones, marketing strategy, and customer feedback implementation. Would you like me to provide a more detailed summary of a specific topic?";
};

export default MeetingLayout;
