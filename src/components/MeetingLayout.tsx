
import { useState, useEffect } from "react";
import AgentPanel from "./AgentPanel";
import MeetingView from "./MeetingView";
import MeetingChat from "./MeetingChat";
import DeepfakePanel from "./DeepfakePanel";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Video, ScreenShare, PhoneOff, Users, MoreHorizontal, Headphones, Bot, Camera, CircleAlert, ShieldAlert } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Message {
  id: string;
  content: string;
  sender: "user" | "agent";
  timestamp: Date;
  isProactive?: boolean;
  isDeepfakeAlert?: boolean;
  confidenceLevel?: number;
}

export interface SharedMessage {
  id: string;
  content: string;
  sender: string;
  timestamp: Date;
  isAgentShare: boolean;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  scope: "group" | "private";
  icon: "bot" | "users" | "camera";
  hasProactiveMessage?: boolean;
  hasVideoAccess?: boolean;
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
  
  const [deepfakeMessages, setDeepfakeMessages] = useState<Message[]>([
    {
      id: "deepfake-welcome",
      content: "Deepfake Detector is active and monitoring video feeds for synthetic media.",
      sender: "agent",
      timestamp: new Date(),
    }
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

  const [agents, setAgents] = useState<Agent[]>([
    {
      id: "m365-assistant",
      name: "M365 Assistant",
      description: "Help with documents, calendars, and meeting notes",
      isActive: true,
      scope: "group",
      icon: "bot",
      hasProactiveMessage: false
    },
    {
      id: "transcript-analyzer",
      name: "Transcript Analyzer",
      description: "Analyzes meeting content for insights and action items",
      isActive: true,
      scope: "group",
      icon: "bot",
      hasProactiveMessage: false
    },
    {
      id: "personal-assistant",
      name: "Personal Assistant",
      description: "Your private meeting helper",
      isActive: true,
      scope: "private",
      icon: "bot",
      hasProactiveMessage: false
    },
    {
      id: "deepfake-detector",
      name: "Deepfake Detector",
      description: "Scans video feeds to detect synthetic media",
      isActive: true,
      scope: "private",
      icon: "camera",
      hasVideoAccess: true,
      hasProactiveMessage: false
    },
    {
      id: "research-agent",
      name: "Research Agent",
      description: "Finds relevant information during discussions",
      isActive: false,
      scope: "private",
      icon: "bot",
      hasProactiveMessage: false
    }
  ]);

  const [aiListening, setAiListening] = useState(true);
  const [agentPanelOpen, setAgentPanelOpen] = useState(true);
  const [deepfakePanelOpen, setDeepfakePanelOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [participantsView, setParticipantsView] = useState<"grid" | "active">("grid");
  const [hasNewProactiveMessage, setHasNewProactiveMessage] = useState(false);
  const [hasDeepfakeAlert, setHasDeepfakeAlert] = useState(false);
  const [deepfakeShown, setDeepfakeShown] = useState(false);
  const { toast } = useToast();
  const isMobile = useIsMobile();

  // Simulate a proactive message after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      // Generate proactive message
      const proactiveMessage: Message = {
        id: `proactive-${Date.now()}`,
        content: "I noticed the team mentioned integration with third-party APIs. Would you like me to prepare documentation on our current API capabilities and limitations?",
        sender: "agent",
        timestamp: new Date(),
        isProactive: true
      };
      
      setMessages(prev => [...prev, proactiveMessage]);
      
      // Update agent with notification
      setAgents(prev => 
        prev.map(agent => 
          agent.id === "m365-assistant" 
            ? { ...agent, hasProactiveMessage: true } 
            : agent
        )
      );
      
      // Set global notification flag
      setHasNewProactiveMessage(true);
      
    }, 5000);
    
    return () => clearTimeout(timer);
  }, []);

  // Simulate a deepfake detection after 10 seconds - now only once
  useEffect(() => {
    if (deepfakeShown) {
      return; // Skip if already shown
    }
    
    const timer = setTimeout(() => {
      // Only trigger if the deepfake detector is active and hasn't shown yet
      if (agents.find(a => a.id === "deepfake-detector")?.isActive && !deepfakeShown) {
        const deepfakeConfidence = 87; // Confidence level in percentage
        
        // Generate deepfake alert message
        const deepfakeMessage: Message = {
          id: `deepfake-${Date.now()}`,
          content: `⚠️ POTENTIAL DEEPFAKE DETECTED\n\nI've detected signs of synthetic media in one of the video feeds. The user "Michael Wilson" shows indicators of being AI-generated.`,
          sender: "agent",
          timestamp: new Date(),
          isProactive: true,
          isDeepfakeAlert: true,
          confidenceLevel: deepfakeConfidence
        };
        
        // Add message to deepfake messages, not main messages
        setDeepfakeMessages(prev => [...prev, deepfakeMessage]);
        
        // Update agent with notification
        setAgents(prev => 
          prev.map(agent => 
            agent.id === "deepfake-detector" 
              ? { ...agent, hasProactiveMessage: true } 
              : agent
          )
        );
        
        // Set global notification flags
        setHasNewProactiveMessage(true);
        setHasDeepfakeAlert(true);
        
        // Mark as shown to prevent future alerts
        setDeepfakeShown(true);
        
        // Show toast notification
        toast({
          title: "Deepfake Alert",
          description: "The Deepfake Detector has identified potential synthetic media",
          variant: "destructive"
        });
      }
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [agents, toast, deepfakeShown]);

  const handleToggleAgentActive = (agentId: string) => {
    setAgents(prev => 
      prev.map(agent => 
        agent.id === agentId 
          ? { ...agent, isActive: !agent.isActive } 
          : agent
      )
    );
    
    // Show toast notification
    const agent = agents.find(a => a.id === agentId);
    if (agent) {
      toast({
        title: `${agent.name} ${!agent.isActive ? "activated" : "deactivated"}`,
        description: !agent.isActive 
          ? `${agent.name} is now listening to the meeting` 
          : `${agent.name} is no longer listening to the meeting`
      });
    }
  };

  const toggleAiListening = () => {
    setAiListening(prev => !prev);
    
    toast({
      title: aiListening ? "AI listening paused" : "AI listening resumed",
      description: aiListening 
        ? "All AI agents have stopped listening to the meeting" 
        : "AI agents are now listening to the meeting"
    });
  };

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
    const deepfakeMessageToShare = deepfakeMessages.find((msg) => msg.id === messageId);
    const sourceMessage = messageToShare || deepfakeMessageToShare;
    
    if (sourceMessage && sourceMessage.sender === "agent") {
      const sharedMessage: SharedMessage = {
        id: `shared-${Date.now()}`,
        content: sourceMessage.content,
        sender: "You",
        timestamp: new Date(),
        isAgentShare: true,
      };
      
      setChatMessages((prev) => [...prev, sharedMessage]);
      setChatOpen(true);
      setAgentPanelOpen(false); // Close agent panel when sharing to chat
      setDeepfakePanelOpen(false); // Close deepfake panel when sharing to chat
      
      toast({
        title: "Message shared to meeting chat",
        description: "Everyone in the meeting can now see the agent's response",
      });
    }
  };

  const toggleAgentPanel = () => {
    // Don't open if deepfake panel is open
    if (deepfakePanelOpen && !agentPanelOpen) {
      setDeepfakePanelOpen(false);
    }
    
    setAgentPanelOpen((prev) => !prev);
    
    // If opening agent panel, close chat if it's open
    if (!agentPanelOpen && chatOpen) {
      setChatOpen(false);
    }
    
    // Clear notification when opening the panel
    if (!agentPanelOpen && hasNewProactiveMessage) {
      // Only clear notifications for M365 assistant
      setAgents(prev => 
        prev.map(agent => 
          agent.id === "m365-assistant" && agent.hasProactiveMessage
            ? { ...agent, hasProactiveMessage: false } 
            : agent
        )
      );
      
      // Only clear global notification if deepfake has no notification
      if (!hasDeepfakeAlert) {
        setHasNewProactiveMessage(false);
      }
    }
  };

  const toggleDeepfakePanel = () => {
    // Don't open if agent panel is open
    if (agentPanelOpen && !deepfakePanelOpen) {
      setAgentPanelOpen(false);
    }
    
    setDeepfakePanelOpen((prev) => !prev);
    
    // If opening deepfake panel, close chat if it's open
    if (!deepfakePanelOpen && chatOpen) {
      setChatOpen(false);
    }
    
    // Clear notification when opening the panel
    if (!deepfakePanelOpen && hasDeepfakeAlert) {
      // Clear notification for deepfake detector
      setAgents(prev => 
        prev.map(agent => 
          agent.id === "deepfake-detector" && agent.hasProactiveMessage
            ? { ...agent, hasProactiveMessage: false } 
            : agent
        )
      );
      
      setHasDeepfakeAlert(false);
      
      // Only clear global notification if M365 has no notification
      if (!agents.find(a => a.id === "m365-assistant")?.hasProactiveMessage) {
        setHasNewProactiveMessage(false);
      }
    }
  };

  const toggleChat = () => {
    setChatOpen((prev) => !prev);
    // If opening chat, close agent panel if it's open
    if (!chatOpen) {
      setAgentPanelOpen(false);
      setDeepfakePanelOpen(false);
    }
  };

  const toggleMic = () => {
    setIsMicMuted(!isMicMuted);
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
  };

  const toggleView = () => {
    setParticipantsView(prev => prev === "grid" ? "active" : "grid");
  };

  const endCall = () => {
    toast({
      title: "Meeting ended",
      description: "You have left the meeting"
    });
  };

  return (
    <div className="flex flex-col h-screen bg-teams-light-gray overflow-hidden">
      {/* Teams header */}
      <div className="bg-[#464775] text-white flex items-center h-12 px-4">
        <div className="flex items-center space-x-3 justify-between w-full">
          {/* Left side - AI Status indicator and meeting info */}
          <div className="flex items-center space-x-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className={`text-xs py-1 px-2 h-auto flex items-center gap-1 rounded-md ${
                    aiListening ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${aiListening ? 'bg-white' : 'bg-gray-300'} animate-pulse`}></div>
                  {hasDeepfakeAlert ? (
                    <div className="flex items-center">
                      <span>AI is {aiListening ? 'on' : 'off'}</span>
                      <CircleAlert className="h-3 w-3 ml-1 text-red-200 animate-pulse" />
                    </div>
                  ) : (
                    <span>AI is {aiListening ? 'on' : 'off'}</span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-72 bg-[#2D2A45] text-white border-[#464775]">
                <div className="p-2 flex items-center justify-between">
                  <span className="font-semibold">Meeting AI</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleAiListening}
                    className={`text-xs py-1 px-2 h-auto ${
                      aiListening ? 'text-red-400 hover:text-red-300' : 'text-green-400 hover:text-green-300'
                    }`}
                  >
                    {aiListening ? 'Pause All' : 'Resume All'}
                  </Button>
                </div>
                
                <DropdownMenuSeparator className="bg-gray-700" />
                
                <DropdownMenuLabel>Group Agents</DropdownMenuLabel>
                {agents
                  .filter(agent => agent.scope === "group")
                  .map(agent => (
                    <DropdownMenuItem 
                      key={agent.id}
                      className="flex items-center justify-between cursor-pointer py-2"
                      onClick={() => handleToggleAgentActive(agent.id)}
                    >
                      <div className="flex items-center gap-2">
                        {agent.icon === "camera" ? (
                          <Camera className="h-4 w-4 text-[#9b87f5]" />
                        ) : (
                          <Bot className="h-4 w-4 text-[#9b87f5]" />
                        )}
                        <div className="flex flex-col">
                          <span>{agent.name}</span>
                          <span className="text-xs text-gray-400">{agent.description}</span>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        agent.isActive ? 'bg-green-500' : 'bg-gray-500'
                      }`}></div>
                    </DropdownMenuItem>
                  ))}
                
                <DropdownMenuSeparator className="bg-gray-700" />
                
                <DropdownMenuLabel>Private Agents</DropdownMenuLabel>
                {agents
                  .filter(agent => agent.scope === "private")
                  .map(agent => (
                    <DropdownMenuItem 
                      key={agent.id}
                      className="flex items-center justify-between cursor-pointer py-2"
                      onClick={() => handleToggleAgentActive(agent.id)}
                    >
                      <div className="flex items-center gap-2">
                        {agent.icon === "camera" ? (
                          <Camera className="h-4 w-4 text-[#1EAEDB]" />
                        ) : (
                          <Bot className="h-4 w-4 text-[#1EAEDB]" />
                        )}
                        <div className="flex flex-col">
                          <div className="flex items-center">
                            <span>{agent.name}</span>
                            {agent.hasVideoAccess && (
                              <span className="ml-1.5 text-[0.65rem] bg-blue-700 px-1 py-0.5 rounded-sm flex items-center">
                                <Camera className="h-2 w-2 mr-0.5" />
                                VIDEO
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-gray-400">{agent.description}</span>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        agent.isActive ? 'bg-green-500' : 'bg-gray-500'
                      }`}></div>
                    </DropdownMenuItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <span className="font-semibold">Q2 Planning Meeting</span>
            <span className="text-xs bg-red-500 px-2 py-0.5 rounded-sm">Recording</span>
          </div>

          {/* Center - Meeting controls */}
          <div className="flex items-center space-x-2">
            <Button 
              onClick={toggleMic}
              variant="ghost" 
              className="bg-gray-700 hover:bg-gray-600 text-white rounded-full w-10 h-10 p-0"
            >
              {isMicMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>
            
            <Button 
              onClick={toggleVideo}
              variant="ghost" 
              className="bg-gray-700 hover:bg-gray-600 text-white rounded-full w-10 h-10 p-0"
            >
              <Video className="h-5 w-5" />
            </Button>
            
            <Button 
              onClick={toggleScreenShare}
              variant="ghost" 
              className="bg-gray-700 hover:bg-gray-600 text-white rounded-full w-10 h-10 p-0"
            >
              <ScreenShare className="h-5 w-5" />
            </Button>
            
            <Button 
              onClick={toggleView}
              variant="ghost" 
              className="bg-gray-700 hover:bg-gray-600 text-white rounded-full w-10 h-10 p-0 hidden sm:flex"
            >
              <Users className="h-5 w-5" />
            </Button>

            <Button 
              onClick={endCall}
              variant="ghost" 
              className="bg-red-600 hover:bg-red-700 text-white rounded-full w-10 h-10 p-0"
            >
              <PhoneOff className="h-5 w-5" />
            </Button>
          </div>

          {/* Right side - Additional controls */}
          <div className="flex items-center space-x-2">
            <Button 
              variant="ghost" 
              className="bg-gray-700 hover:bg-gray-600 text-white rounded-full w-10 h-10 p-0 hidden sm:flex"
            >
              <Headphones className="h-5 w-5" />
            </Button>
            
            {/* M365 Agent button */}
            <div className="relative">
              <Button 
                onClick={toggleAgentPanel}
                className={`p-1.5 hover:bg-white/10 rounded-md ${agentPanelOpen ? 'bg-white/20' : ''}`} 
              >
                <Bot className="h-5 w-5" />
              </Button>
              {agents.find(a => a.id === "m365-assistant")?.hasProactiveMessage && !agentPanelOpen && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
                </span>
              )}
            </div>
            
            {/* Deepfake Detector button */}
            <div className="relative">
              <Button 
                onClick={toggleDeepfakePanel}
                className={`p-1.5 hover:bg-white/10 rounded-md ${deepfakePanelOpen ? 'bg-white/20' : ''}`} 
              >
                <ShieldAlert className="h-5 w-5" />
              </Button>
              {agents.find(a => a.id === "deepfake-detector")?.hasProactiveMessage && !deepfakePanelOpen && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
              )}
            </div>
            
            <Button 
              onClick={toggleChat}
              className={`p-1.5 hover:bg-white/10 rounded-md ${chatOpen ? 'bg-white/20' : ''}`} 
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </Button>
            
            <Button 
              variant="ghost" 
              className="p-1.5 hover:bg-white/10 rounded-md"
            >
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Meeting view - responsive width */}
        <div className={`${(agentPanelOpen || deepfakePanelOpen || chatOpen) ? 'w-3/4' : 'w-full'} h-full`}>
          <MeetingView />
        </div>
        
        {/* Right panel area */}
        {(agentPanelOpen || deepfakePanelOpen || chatOpen) && (
          <div className="w-1/4 h-full">
            {agentPanelOpen && (
              <AgentPanel 
                messages={messages} 
                onSendMessage={handleSendMessage} 
                onShareMessage={handleShareToChat}
                title="M365 Assistant"
                subtitle="AI Assistant"
                icon="bot"
              />
            )}
            
            {deepfakePanelOpen && (
              <AgentPanel 
                messages={deepfakeMessages} 
                onSendMessage={handleSendMessage} 
                onShareMessage={handleShareToChat}
                title="Deepfake Detector"
                subtitle="Security Assistant"
                icon="shield-alert"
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
