import React, { useState } from 'react';
import { Send, Search, Plus, MessageCircle, Users, Bell, Phone, Video } from 'lucide-react';
import { Message } from '../../types';

const Messages: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>('1');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data
  const conversations = [
    {
      id: '1',
      name: 'John Doe (Parent)',
      lastMessage: 'Thank you for the update on Sarah\'s progress.',
      timestamp: '2 min ago',
      unread: 0,
      avatar: 'JD',
      type: 'parent',
    },
    {
      id: '2',
      name: 'Math Teachers Group',
      lastMessage: 'Meeting scheduled for tomorrow at 3 PM',
      timestamp: '1 hour ago',
      unread: 3,
      avatar: 'MT',
      type: 'group',
    },
    {
      id: '3',
      name: 'Principal Office',
      lastMessage: 'Please submit the monthly report by Friday',
      timestamp: '3 hours ago',
      unread: 1,
      avatar: 'PO',
      type: 'admin',
    },
    {
      id: '4',
      name: 'Sarah Johnson (Student)',
      lastMessage: 'Can you help me with the assignment?',
      timestamp: '1 day ago',
      unread: 0,
      avatar: 'SJ',
      type: 'student',
    },
  ];

  const messages: Message[] = [
    {
      id: '1',
      senderId: 'parent1',
      receiverId: 'teacher1',
      content: 'Hello, I wanted to discuss my child\'s progress in mathematics.',
      timestamp: '2025-01-20T10:00:00Z',
      isRead: true,
      type: 'direct',
    },
    {
      id: '2',
      senderId: 'teacher1',
      receiverId: 'parent1',
      content: 'Hello! I\'d be happy to discuss Sarah\'s progress. She\'s doing very well in class.',
      timestamp: '2025-01-20T10:05:00Z',
      isRead: true,
      type: 'direct',
    },
    {
      id: '3',
      senderId: 'parent1',
      receiverId: 'teacher1',
      content: 'That\'s great to hear! Are there any areas where she could improve?',
      timestamp: '2025-01-20T10:10:00Z',
      isRead: true,
      type: 'direct',
    },
    {
      id: '4',
      senderId: 'teacher1',
      receiverId: 'parent1',
      content: 'She could work on her problem-solving speed, but overall she\'s performing excellently.',
      timestamp: '2025-01-20T10:15:00Z',
      isRead: true,
      type: 'direct',
    },
    {
      id: '5',
      senderId: 'parent1',
      receiverId: 'teacher1',
      content: 'Thank you for the update on Sarah\'s progress.',
      timestamp: '2025-01-20T10:20:00Z',
      isRead: false,
      type: 'direct',
    },
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const getConversationTypeColor = (type: string) => {
    switch (type) {
      case 'parent':
        return 'from-blue-500 to-blue-600';
      case 'student':
        return 'from-green-500 to-green-600';
      case 'group':
        return 'from-purple-500 to-purple-600';
      case 'admin':
        return 'from-red-500 to-red-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600">Communicate with parents, students, and staff</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
            <Bell className="h-4 w-4" />
            <span>Announcements</span>
          </button>
          <button className="flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-sky-600 hover:to-purple-700 transition-colors duration-200">
            <Plus className="h-4 w-4" />
            <span>New Message</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" style={{ height: '600px' }}>
        <div className="flex h-full">
          {/* Conversations List */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
                    selectedConversation === conversation.id ? 'bg-sky-50 border-sky-200' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${getConversationTypeColor(conversation.type)} flex items-center justify-center`}>
                      <span className="text-white font-medium text-sm">{conversation.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {conversation.name}
                        </p>
                        <p className="text-xs text-gray-500">{conversation.timestamp}</p>
                      </div>
                      <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                    </div>
                    {conversation.unread > 0 && (
                      <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-medium">{conversation.unread}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedConv ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${getConversationTypeColor(selectedConv.type)} flex items-center justify-center`}>
                        <span className="text-white font-medium text-sm">{selectedConv.avatar}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{selectedConv.name}</p>
                        <p className="text-sm text-gray-500">Online</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                        <Phone className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                        <Video className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === 'teacher1' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.senderId === 'teacher1'
                            ? 'bg-gradient-to-r from-sky-500 to-purple-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.senderId === 'teacher1' ? 'text-sky-100' : 'text-gray-500'
                        }`}>
                          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <button
                      onClick={handleSendMessage}
                      className="p-2 bg-gradient-to-r from-sky-500 to-purple-600 text-white rounded-lg hover:from-sky-600 hover:to-purple-700 transition-colors duration-200"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-lg font-medium text-gray-900">Select a conversation</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Choose a conversation from the list to start messaging
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Broadcast Message</h3>
          </div>
          <p className="text-gray-600 mb-4">Send announcements to multiple recipients</p>
          <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-colors duration-200">
            Create Broadcast
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Bell className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Emergency Alert</h3>
          </div>
          <p className="text-gray-600 mb-4">Send urgent notifications to all users</p>
          <button className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-colors duration-200">
            Send Alert
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <MessageCircle className="h-5 w-5 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Message Templates</h3>
          </div>
          <p className="text-gray-600 mb-4">Use pre-written message templates</p>
          <button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-colors duration-200">
            View Templates
          </button>
        </div>
      </div>
    </div>
  );
};

export default Messages;