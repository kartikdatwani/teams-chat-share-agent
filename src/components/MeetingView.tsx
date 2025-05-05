
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Video, ScreenShare, PhoneOff, Users, MoreHorizontal } from "lucide-react";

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
                      <MicOff className="h-4 w-4" />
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
    </div>
  );
};

export default MeetingView;
