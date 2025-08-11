import React from 'react';
import { Trash2, MessageSquare } from 'lucide-react';

interface ChatHeaderProps {
  onClearChat: () => void;
  messageCount: number;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ 
  onClearChat, 
  messageCount 
}) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">ChatGPT</h1>
            <p className="text-sm text-gray-500">{messageCount} messages</p>
          </div>
        </div>

        <button
          onClick={onClearChat}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          title="Clear chat"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
