import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import { Send, Hash, Pin } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ChatRoom {
  id: string;
  name: string;
  pinnedMessage?: string;
}

interface Message {
  id: string;
  content: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userRole: string;
  createdAt: string;
  likes: number;
  isHelpful: boolean;
}

export default function ChatPage() {
  const { userData } = useAuth();
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");

  const { data: rooms, isLoading: roomsLoading } = useQuery<ChatRoom[]>({
    queryKey: ["/api/chat/rooms"],
  });

  const { data: messages, isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/chat/messages", selectedRoom],
    enabled: !!selectedRoom,
  });

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    // TODO: Send message via API
    setMessageInput("");
  };

  if (!userData) return null;

  return (
    <div className="h-[calc(100vh-4rem)] md:h-[calc(100vh-2rem)] pb-16 md:pb-0">
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] h-full gap-0 md:gap-4">
        {/* Room List - Mobile: Show only when no room selected */}
        <div className={`${selectedRoom ? "hidden md:block" : "block"} h-full`}>
          <Card className="h-full flex flex-col">
            <CardHeader className="pb-4">
              <CardTitle>Discussion Rooms</CardTitle>
              <CardDescription>Join conversations about lessons</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
              <ScrollArea className="h-full">
                <div className="space-y-1 p-4 pt-0">
                  {roomsLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <Skeleton key={i} className="h-12 w-full" />
                    ))
                  ) : rooms && rooms.length > 0 ? (
                    rooms.map((room) => (
                      <button
                        key={room.id}
                        onClick={() => setSelectedRoom(room.id)}
                        className={`w-full text-left px-3 py-2 rounded-md hover-elevate transition-colors ${
                          selectedRoom === room.id
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "hover:bg-accent"
                        }`}
                        data-testid={`button-room-${room.id}`}
                      >
                        <div className="flex items-center gap-2">
                          <Hash className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium text-sm">{room.name}</span>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-8 text-sm text-muted-foreground">
                      No rooms available yet
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Chat Area */}
        <div className={`${!selectedRoom ? "hidden md:flex" : "flex"} flex-col h-full`}>
          {!selectedRoom ? (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="text-center space-y-2 py-12">
                <Hash className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold">Select a room</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Choose a discussion room from the sidebar to start chatting with other learners
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full flex flex-col">
              {/* Room Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden"
                      onClick={() => setSelectedRoom(null)}
                      data-testid="button-back-to-rooms"
                    >
                      ←
                    </Button>
                    <Hash className="w-5 h-5 text-muted-foreground" />
                    <CardTitle className="text-lg">
                      {rooms?.find((r) => r.id === selectedRoom)?.name}
                    </CardTitle>
                  </div>
                </div>
                {rooms?.find((r) => r.id === selectedRoom)?.pinnedMessage && (
                  <div className="flex items-start gap-2 mt-3 p-3 bg-accent/50 rounded-md text-sm">
                    <Pin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      {rooms.find((r) => r.id === selectedRoom)?.pinnedMessage}
                    </p>
                  </div>
                )}
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-hidden p-0">
                <ScrollArea className="h-full p-4">
                  {messagesLoading ? (
                    <div className="space-y-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex gap-3">
                          <Skeleton className="w-10 h-10 rounded-full" />
                          <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-12 w-full" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : messages && messages.length > 0 ? (
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <MessageItem key={message.id} message={message} />
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center space-y-2">
                        <p className="text-muted-foreground">No messages yet</p>
                        <p className="text-sm text-muted-foreground">
                          Be the first to start the conversation!
                        </p>
                      </div>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>

              {/* Input */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    data-testid="input-message"
                  />
                  <Button onClick={handleSendMessage} data-testid="button-send-message">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Earn +5 XP for helpful contributions
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function MessageItem({ message }: { message: Message }) {
  const roleColors = {
    student: "default",
    teacher: "default",
    parent: "secondary",
  } as const;

  return (
    <div className="flex gap-3 group">
      <Avatar className="w-10 h-10">
        <AvatarImage src={message.userAvatar} />
        <AvatarFallback className="bg-primary text-primary-foreground text-sm">
          {message.userName.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-sm">{message.userName}</span>
          <Badge variant={roleColors[message.userRole as keyof typeof roleColors]} className="text-xs">
            {message.userRole}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
          </span>
        </div>
        <div className="text-sm bg-muted/50 rounded-md px-3 py-2">
          {message.content}
        </div>
        {message.isHelpful && (
          <div className="mt-1">
            <Badge variant="outline" className="text-xs">
              Marked as Helpful
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}
