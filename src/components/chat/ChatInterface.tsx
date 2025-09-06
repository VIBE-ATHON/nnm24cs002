import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useWebSocket } from '../../hooks/useWebSocket';
import { Message, User } from '../../types';
import { AgeAdaptiveCard } from '../ui/age-adaptive-card';
import { AgeAdaptiveButton } from '../ui/age-adaptive-button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { 
  Send, 
  Paperclip, 
  Smile, 
  Mic, 
  MoreVertical,
  Phone,
  Video,
  Info
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockUsers } from '../../utils/mockData';

interface ChatInterfaceProps {
  chatId?: string;
  recipientId?: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  chatId = '1', 
  recipientId = '2' 
}) => {
  const { user } = useAuth();
  const { ageGroup } = useTheme();
  const [messageText, setMessageText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { isConnected, sendMessage, messages, typingUsers, setTyping } = useWebSocket(
    chatId, 
    user?.id || '1'
  );

  const recipient = mockUsers.find(u => u.id === recipientId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (messageText.trim() && user) {
      sendMessage({
        chatId,
        senderId: user.id,
        content: messageText.trim(),
        type: 'text',
        isRead: false
      });
      setMessageText('');
      setTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessageText(e.target.value);
    setTyping(e.target.value.length > 0);
  };

  const getMessageBubbleStyles = (message: Message, isOwn: boolean) => {
    const baseStyles = 'max-w-[70%] p-3 rounded-lg break-words';
    
    switch (ageGroup) {
      case 'teen':
        return cn(
          baseStyles,
          'rounded-3xl p-4',
          isOwn 
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white ml-auto shadow-lg' 
            : 'bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 mr-auto'
        );
      
      case 'young-adult':
        return cn(
          baseStyles,
          'rounded-2xl',
          isOwn 
            ? 'bg-primary text-primary-foreground ml-auto' 
            : 'bg-muted mr-auto'
        );
      
      case 'senior':
        return cn(
          baseStyles,
          'rounded-xl p-5 text-lg border-2',
          isOwn 
            ? 'bg-primary text-primary-foreground border-primary ml-auto shadow-md' 
            : 'bg-muted border-border mr-auto'
        );
      
      default:
        return cn(baseStyles, isOwn ? 'bg-primary text-primary-foreground ml-auto' : 'bg-muted mr-auto');
    }
  };

  const getInputStyles = () => {
    switch (ageGroup) {
      case 'teen':
        return 'rounded-full px-6 py-3 text-base border-2 border-purple-200 focus:border-purple-500';
      case 'young-adult':
        return 'rounded-lg px-4 py-2 text-sm';
      case 'senior':
        return 'rounded-xl px-6 py-4 text-lg border-2 min-h-[3rem]';
      default:
        return 'rounded-lg px-4 py-2';
    }
  };

  const getEmojiForAgeGroup = () => {
    switch (ageGroup) {
      case 'teen':
        return ['😊', '😂', '❤️', '🔥', '👍', '🎉', '😍', '🤩'];
      case 'young-adult':
        return ['👍', '👎', '❤️', '😊', '😂', '🤔', '💯', '🚀'];
      case 'senior':
        return ['👍', '❤️', '😊', '👏', '🙏', '💐', '☀️', '🌟'];
      default:
        return ['👍', '❤️', '😊'];
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className={cn(
        'flex items-center justify-between p-4 border-b border-border bg-card',
        ageGroup === 'senior' && 'p-6'
      )}>
        <div className="flex items-center gap-3">
          <Avatar className={ageGroup === 'senior' ? 'w-12 h-12' : 'w-10 h-10'}>
            <AvatarImage src={recipient?.avatar} />
            <AvatarFallback>{recipient?.name?.charAt(0) || '?'}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className={cn(
              'font-semibold',
              ageGroup === 'senior' ? 'text-xl' : 'text-base'
            )}>
              {recipient?.name}
            </h3>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {recipient?.ageGroup === 'teen' ? '👶 Teen' : 
                 recipient?.ageGroup === 'young-adult' ? '🧑 Young Adult' : 
                 '👵 Senior'}
              </Badge>
              {isConnected && (
                <span className={cn(
                  'text-xs text-green-500 flex items-center gap-1',
                  ageGroup === 'senior' && 'text-sm'
                )}>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Online
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {ageGroup !== 'senior' && (
            <>
              <Button variant="ghost" size="icon">
                <Phone className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="w-5 h-5" />
              </Button>
            </>
          )}
          <Button variant="ghost" size="icon">
            <Info className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => {
            const isOwn = message.senderId === user?.id;
            const sender = mockUsers.find(u => u.id === message.senderId);
            
            return (
              <div key={message.id} className={cn('flex', isOwn ? 'justify-end' : 'justify-start')}>
                <div className={cn('flex gap-2 max-w-[80%]', isOwn && 'flex-row-reverse')}>
                  {!isOwn && (
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage src={sender?.avatar} />
                      <AvatarFallback className="text-xs">
                        {sender?.name?.charAt(0) || '?'}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  
                  <div className={getMessageBubbleStyles(message, isOwn)}>
                    <p className={ageGroup === 'senior' ? 'leading-relaxed' : undefined}>
                      {message.content}
                    </p>
                    <div className={cn(
                      'text-xs opacity-70 mt-2',
                      ageGroup === 'senior' && 'text-sm',
                      isOwn ? 'text-right' : 'text-left'
                    )}>
                      {message.timestamp.toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Typing Indicator */}
          {typingUsers.length > 0 && (
            <div className="flex justify-start">
              <div className="flex gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={recipient?.avatar} />
                  <AvatarFallback className="text-xs">
                    {recipient?.name?.charAt(0) || '?'}
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Quick Emoji Reactions (Teen Mode) */}
      {ageGroup === 'teen' && (
        <div className="px-4 py-2 border-t border-border">
          <div className="flex gap-2 overflow-x-auto">
            {getEmojiForAgeGroup().map((emoji, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                className="text-lg hover:scale-110 transition-transform"
                onClick={() => {
                  if (user) {
                    sendMessage({
                      chatId,
                      senderId: user.id,
                      content: emoji,
                      type: 'text',
                      isRead: false
                    });
                  }
                }}
              >
                {emoji}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className={cn(
        'flex items-center gap-2 p-4 border-t border-border bg-card',
        ageGroup === 'senior' && 'p-6 gap-4'
      )}>
        {ageGroup !== 'young-adult' && (
          <Button variant="ghost" size="icon">
            <Paperclip className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
          </Button>
        )}
        
        <div className="flex-1 relative">
          <Input
            value={messageText}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={
              ageGroup === 'teen' ? "What's on your mind? 💭" :
              ageGroup === 'senior' ? "Type your message..." :
              "Type a message..."
            }
            className={getInputStyles()}
          />
        </div>
        
        {ageGroup === 'teen' && (
          <Button variant="ghost" size="icon">
            <Smile className="w-5 h-5" />
          </Button>
        )}
        
        {(ageGroup === 'teen' || ageGroup === 'senior') && (
          <Button
            variant="ghost"
            size="icon"
            onMouseDown={() => setIsRecording(true)}
            onMouseUp={() => setIsRecording(false)}
            className={isRecording ? 'bg-red-100 text-red-600' : ''}
          >
            <Mic className={ageGroup === 'senior' ? 'w-6 h-6' : 'w-5 h-5'} />
          </Button>
        )}
        
        <AgeAdaptiveButton
          onClick={handleSendMessage}
          disabled={!messageText.trim()}
          icon={<Send className="w-4 h-4" />}
          className={ageGroup === 'senior' ? 'px-6 py-3' : undefined}
        >
          {ageGroup === 'senior' ? 'Send Message' : 'Send'}
        </AgeAdaptiveButton>
      </div>
    </div>
  );
};