import { useState, useRef, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ChatMessage } from "@/components/ChatMessage";
import { LoadingDots } from "@/components/LoadingDots";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Trash2, TestTube } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sqlQuery?: string;
  queryResult?: any[];
  timestamp: string;
}

const Chat = () => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput("");
    setIsLoading(true);

    try {
      // Call backend API - use relative URL to leverage Vite proxy in development
      const API_URL = import.meta.env.VITE_API_URL || '/api';
      const response = await fetch(`${API_URL}/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: userInput }),
      });

      // Read response text once (can only be read once)
      const responseText = await response.text();
      
      if (!response.ok) {
        let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        if (responseText) {
          try {
            const errorData = JSON.parse(responseText);
            errorMessage = errorData.message || errorData.error || errorMessage;
          } catch (e) {
            // If not JSON, use the text as error message
            errorMessage = responseText || errorMessage;
          }
        }
        throw new Error(errorMessage);
      }

      // Parse successful response
      let data;
      if (!responseText) {
        throw new Error('Empty response from server');
      }
      
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        console.error('Failed to parse response:', e);
        console.error('Response text:', responseText);
        throw new Error(`Invalid JSON response from server: ${e instanceof Error ? e.message : 'Unknown error'}`);
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.explanation || "I've generated the SQL query based on your request.",
        sqlQuery: data.sql,
        queryResult: data.result || [],
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Error: ${error instanceof Error ? error.message : 'An unexpected error occurred'}`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, errorMessage]);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : 'Failed to process your query',
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    toast({
      title: "Chat cleared",
      description: "All messages have been removed",
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const testBackendConnection = async () => {
    // Use relative URL to leverage Vite proxy in development
    const API_URL = import.meta.env.VITE_API_URL || '/api';
    const testPrompt = "Hello backend";
    
    console.log('🧪 Testing backend connection...');
    console.log('📍 API URL:', `${API_URL}/query`);
    console.log('📝 Test prompt:', testPrompt);

    try {
      const response = await fetch(`${API_URL}/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: testPrompt }),
      });

      console.log('📡 Response status:', response.status);
      console.log('📡 Response headers:', Object.fromEntries(response.headers.entries()));

      // Read response text once (can only be read once)
      const responseText = await response.text();
      console.log('📡 Response text length:', responseText.length);
      
      let data;
      if (!responseText) {
        throw new Error('Empty response from server');
      }
      
      try {
        data = JSON.parse(responseText);
        console.log('✅ Full API Response:', JSON.stringify(data, null, 2));
      } catch (e) {
        console.error('Failed to parse response:', e);
        console.error('Response text:', responseText.substring(0, 200));
        throw new Error(`Invalid JSON response from server: ${e instanceof Error ? e.message : 'Unknown error'}`);
      }

      if (response.ok) {
        alert(`✅ Backend Connection Successful!\n\nResponse:\n${JSON.stringify(data, null, 2)}`);
        toast({
          title: "Backend Connected",
          description: "Successfully connected to the backend API!",
        });
      } else {
        throw new Error(data.message || data.error || `HTTP ${response.status}: ${response.statusText}`);
      }
    } catch (error) {
      console.error('❌ Backend Connection Error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`❌ Backend Connection Failed!\n\nError: ${errorMessage}\n\nPlease check:\n1. Is the backend server running on port 3000?\n2. Are CORS settings configured correctly?\n3. Check the browser console for more details.`);
      toast({
        title: "Backend Connection Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />

      <main className="flex-1 md:ml-20 lg:ml-64 flex flex-col">
        {/* Header */}
        <header className="glass border-b px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">AI SQL Assistant</h1>
            <p className="text-sm text-muted-foreground">
              Ask me anything about your database
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={testBackendConnection}
              className="text-blue-600 hover:text-blue-700 border-blue-300"
              title="Test backend connection"
            >
              <TestTube className="h-4 w-4 mr-2" />
              Test Backend
            </Button>
            {messages.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearChat}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear Chat
              </Button>
            )}
            <ThemeToggle />
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center space-y-4 max-w-md animate-fade-in">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-glow overflow-hidden">
                  <img
                    src={"/robot.png"}
                    alt="SQL Chatbot Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <h2 className="text-2xl font-bold">Start a Conversation</h2>
                <p className="text-muted-foreground">
                  Try asking me something like:
                </p>
                <div className="space-y-2 text-left">
                  <div className="glass rounded-lg p-3 text-sm cursor-pointer hover:shadow-glow transition-all duration-300"
                       onClick={() => setInput("Find all users older than 30")}>
                    💡 Find all users older than 30
                  </div>
                  <div className="glass rounded-lg p-3 text-sm cursor-pointer hover:shadow-glow transition-all duration-300"
                       onClick={() => setInput("Show me the top 5 products by revenue")}>
                    💡 Show me the top 5 products by revenue
                  </div>
                  <div className="glass rounded-lg p-3 text-sm cursor-pointer hover:shadow-glow transition-all duration-300"
                       onClick={() => setInput("List all orders from the last week")}>
                    💡 List all orders from the last week
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <ChatMessage key={message.id} {...message} />
              ))}
              {isLoading && (
                <div className="flex gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow" />
                  <div className="glass rounded-2xl p-4">
                    <LoadingDots />
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="glass border-t p-4">
          <div className="max-w-4xl mx-auto flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your data..."
              className="flex-1 glass border-border/50 focus:shadow-glow transition-all duration-300"
              disabled={isLoading}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="gradient-primary text-white shadow-glow hover:opacity-90 transition-all duration-300"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chat;
