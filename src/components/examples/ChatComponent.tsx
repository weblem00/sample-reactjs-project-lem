import React from 'react';
import socketIO from 'socket.io-client';
import { Button } from '../ui/button';

// Define message interfaces
interface Message {
    id: string;
    content: string;
    sender: string;
    timestamp: string;
}

interface ChatProps {
    userId: string;
    username: string;
    roomId?: string;
    serverUrl?: string;
}

const ChatComponent: React.FC<ChatProps> = ({
    userId,
    username,
    roomId = 'general',
    serverUrl = 'http://localhost:3001'
}) => {
    const [socket, setSocket] = React.useState<any | null>(null);
    const [connected, setConnected] = React.useState<boolean>(false);
    const [messages, setMessages] = React.useState<Message[]>([]);
    const [inputMessage, setInputMessage] = React.useState<string>('');
    const [typingUsers, setTypingUsers] = React.useState<string[]>([]);
    const [error, setError] = React.useState<string | null>(null);

    const messagesEndRef = React.useRef<HTMLDivElement>(null);
    const typingTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    // Connect to socket server
    React.useEffect(() => {
        const newSocket = socketIO(serverUrl, {
            query: { userId, username }
        });

        newSocket.on('connect', () => {
            setConnected(true);
            setError(null);
            console.log('Connected to socket server');

            // Join room
            newSocket.emit('join_room', { roomId, username });
        });

        newSocket.on('connect_error', (err: Error) => {
            console.error('Connection error:', err);
            setError('Không thể kết nối đến máy chủ chat.');
            setConnected(false);
        });

        newSocket.on('disconnect', () => {
            console.log('Disconnected from socket server');
            setConnected(false);
        });

        newSocket.on('message', (message: Message) => {
            setMessages(prev => [...prev, message]);
        });

        newSocket.on('user_typing', ({ username: typingUser }: { username: string }) => {
            if (typingUser !== username) {
                setTypingUsers(prev => {
                    if (!prev.includes(typingUser)) {
                        return [...prev, typingUser];
                    }
                    return prev;
                });

                // Clear typing indicator after 3 seconds
                setTimeout(() => {
                    setTypingUsers(prev => prev.filter(user => user !== typingUser));
                }, 3000);
            }
        });

        setSocket(newSocket);

        // Clean up on unmount
        return () => {
            const timeoutRef = typingTimeoutRef.current;
            if (timeoutRef) {
                clearTimeout(timeoutRef);
            }
            newSocket.disconnect();
        };
    }, [userId, username, roomId, serverUrl]);

    // Auto scroll to bottom when new messages arrive
    React.useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Handle typing event
    const handleTyping = React.useCallback(() => {
        if (socket && connected) {
            socket.emit('typing', { roomId, username });
        }
    }, [socket, connected, roomId, username]);

    // Send message
    const sendMessage = React.useCallback(() => {
        if (inputMessage.trim() && socket && connected) {
            const newMessage = {
                content: inputMessage,
                sender: username,
                timestamp: new Date().toISOString()
            };

            socket.emit('send_message', { ...newMessage, roomId });
            setInputMessage('');
        }
    }, [inputMessage, socket, connected, username, roomId]);

    // Handle Enter key press
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    };

    return (
        <div className="flex flex-col h-[400px] border rounded-md overflow-hidden">
            {/* Header */}
            <div className="bg-primary text-white p-3 flex items-center justify-between">
                <div>
                    <h3 className="font-medium">Room: {roomId}</h3>
                    {connected ? (
                        <span className="text-xs flex items-center">
                            <span className="h-2 w-2 bg-green-400 rounded-full inline-block mr-1"></span>
                            Đã kết nối
                        </span>
                    ) : (
                        <span className="text-xs flex items-center">
                            <span className="h-2 w-2 bg-red-400 rounded-full inline-block mr-1"></span>
                            Mất kết nối
                        </span>
                    )}
                </div>
                <div className="text-sm">Đăng nhập với tên: {username}</div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                {error && (
                    <div className="p-2 mb-2 bg-red-50 text-red-700 rounded text-sm">
                        {error}
                    </div>
                )}

                {messages.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-gray-400">
                        Không có tin nhắn. Hãy bắt đầu cuộc trò chuyện!
                    </div>
                ) : (
                    messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`mb-3 ${msg.sender === username ? 'text-right' : ''}`}
                        >
                            <div
                                className={`inline-block p-2 rounded-lg max-w-[80%] break-words
                  ${msg.sender === username
                                        ? 'bg-blue-500 text-white rounded-br-none'
                                        : 'bg-white border rounded-bl-none'
                                    }`}
                            >
                                {msg.sender !== username && (
                                    <div className="font-medium text-xs mb-1">
                                        {msg.sender}
                                    </div>
                                )}
                                <div>{msg.content}</div>
                                <div className="text-xs mt-1 opacity-70">
                                    {new Date(msg.timestamp).toLocaleTimeString()}
                                </div>
                            </div>
                        </div>
                    ))
                )}

                {typingUsers.length > 0 && (
                    <div className="text-sm italic text-gray-500 mt-2">
                        {typingUsers.length === 1
                            ? `${typingUsers[0]} đang nhập...`
                            : `${typingUsers.length} người đang nhập...`
                        }
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t bg-white">
                <div className="flex">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        onInput={handleTyping}
                        placeholder="Nhập tin nhắn..."
                        className="flex-1 px-3 py-2 border rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary"
                        disabled={!connected}
                    />
                    <Button
                        onClick={sendMessage}
                        disabled={!connected || !inputMessage.trim()}
                        className="rounded-l-none"
                    >
                        Gửi
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ChatComponent;