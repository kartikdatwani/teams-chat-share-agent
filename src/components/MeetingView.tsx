
import { useState } from "react";
import { Button } from "@/components/ui/button";

const MeetingView = () => {
  const [participantsView, setParticipantsView] = useState<"grid" | "active">("grid");
  const participants = [
    { id: 1, name: "Alex Chen", isActive: true, hasCamera: true, isMuted: false },
    { id: 2, name: "You", isActive: false, hasCamera: true, isMuted: false },
    { id: 3, name: "Sarah Johnson", isActive: false, hasCamera: true, isMuted: true },
    { id: 4, name: "Michael Wilson", isActive: false, hasCamera: false, isMuted: true },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-900">
      <div className="flex-1 p-1 overflow-hidden">
        {participantsView === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 h-full">
            {participants.map((participant) => (
              <div 
                key={participant.id}
                className="relative bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center"
              >
                {participant.hasCamera ? (
                  <div className="w-full h-full">
                    <img 
                      src={`https://randomuser.me/api/portraits/${participant.id % 2 ? 'women' : 'men'}/${participant.id + 30}.jpg`} 
                      alt={participant.name}
                      className="w-full h-full object-cover opacity-90"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-semibold">
                    {participant.name.charAt(0)}
                  </div>
                )}
                
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-2 flex justify-between items-center">
                  <span>{participant.name}{participant.id === 2 ? " (You)" : ""}</span>
                  <div className="flex space-x-1">
                    {participant.isMuted && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="2" x2="22" y1="2" y2="22" />
                        <path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2a7 7 0 0 0-14 0v2a7 7 0 0 0 .11 1.23" />
                        <path d="M8 21h8" />
                        <path d="M12 17v4" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col">
            <div className="flex-1 relative bg-gray-800 rounded-lg overflow-hidden">
              <img 
                src="https://randomuser.me/api/portraits/men/31.jpg" 
                alt="Active speaker"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-2">
                <span>Alex Chen (Active Speaker)</span>
              </div>
            </div>
            <div className="h-24 mt-1 flex space-x-1">
              {participants.filter(p => p.id !== 1).map((participant) => (
                <div 
                  key={participant.id}
                  className="relative bg-gray-800 rounded-lg overflow-hidden flex-1"
                >
                  {participant.hasCamera ? (
                    <img 
                      src={`https://randomuser.me/api/portraits/${participant.id % 2 ? 'women' : 'men'}/${participant.id + 30}.jpg`} 
                      alt={participant.name}
                      className="w-full h-full object-cover opacity-80"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-semibold">
                        {participant.name.charAt(0)}
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1">
                    {participant.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="h-16 bg-[#292929] flex items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" className="bg-gray-700 hover:bg-gray-600 text-white rounded-full w-10 h-10 p-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2c-1.7 0-3 1.2-3 2.6v6.8c0 1.4 1.3 2.6 3 2.6s3-1.2 3-2.6V4.6C15 3.2 13.7 2 12 2Z" />
              <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18.4v3.3M8 22h8" />
            </svg>
          </Button>
          
          <Button variant="ghost" className="bg-gray-700 hover:bg-gray-600 text-white rounded-full w-10 h-10 p-0 hidden sm:flex">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 10v4" />
              <path d="M12 6v12" />
              <path d="M17 10v4" />
            </svg>
          </Button>
          
          <Button variant="ghost" className="bg-gray-700 hover:bg-gray-600 text-white rounded-full w-10 h-10 p-0 hidden sm:flex">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
              <rect width="7" height="5" x="16" y="3" rx="1" />
              <rect width="7" height="5" x="16" y="16" rx="1" />
              <rect width="7" height="5" x="3" y="16" rx="1" />
            </svg>
          </Button>
        </div>
        
        <Button variant="ghost" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md">
          End Call
        </Button>
        
        <Button 
          variant="ghost" 
          className="text-white text-sm"
          onClick={() => setParticipantsView(prev => prev === "grid" ? "active" : "grid")}
        >
          {participantsView === "grid" ? "Speaker View" : "Gallery View"}
        </Button>
      </div>
    </div>
  );
};

export default MeetingView;
