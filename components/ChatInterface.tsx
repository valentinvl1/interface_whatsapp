'use client';

import React, { useEffect, useState } from 'react';
import { Message, getMessages, sendMessage } from '@/lib/data';
import { MessageBubble } from './MessageBubble';

interface ChatInterfaceProps {
    sessionID: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ sessionID }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [inputText, setInputText] = useState('');
    const [sending, setSending] = useState(false);
    const textareaRef = React.useRef<HTMLTextAreaElement>(null);
    const messagesEndRef = React.useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        async function fetchMessages() {
            try {
                setLoading(true);
                const data = await getMessages(sessionID);
                setMessages(data);
            } catch (err) {
                setError('Failed to load messages');
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        if (sessionID) {
            fetchMessages();
        }
    }, [sessionID]);

    const handleSend = async () => {
        if (!inputText.trim() || sending) return;

        const content = inputText.trim();
        setInputText('');
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }
        setSending(true);

        // Optimistic update
        const tempMessage: Message = {
            type: 'human',
            content: content,
            additional_kwargs: {},
            response_metadata: {},
            status: 'sent',
            timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, tempMessage]);

        try {
            await sendMessage(sessionID, content);
            // We could re-fetch messages here to get the system response if it's immediate,
            // but usually webhooks are async. For now, we just send.
        } catch (err) {
            console.error('Failed to send message', err);
            // Optionally show error or revert
        } finally {
            setSending(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-[#e5ded8]">
                <div className="text-gray-600">Chargement de la discussion...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-screen bg-[#e5ded8]">
                <div className="text-red-500">{error}</div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen bg-[#e5ded8]">
            {/* Header */}
            <div className="bg-[#008069] p-4 flex items-center shadow-md z-10 text-white">
                <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 flex items-center justify-center text-gray-600 font-bold">
                    S
                </div>
                <div>
                    <h1 className="font-semibold text-lg">Session {sessionID}</h1>
                    <p className="text-xs text-gray-200">En ligne</p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat">
                {messages.length === 0 ? (
                    <div className="text-center text-gray-500 mt-10 text-sm bg-white/80 p-2 rounded-lg inline-block mx-auto">
                        Aucun message dans cette session.
                    </div>
                ) : (
                    messages.map((msg, index) => (
                        <MessageBubble key={index} message={msg} />
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-[#f0f2f5] p-3 flex items-center">
                <textarea
                    ref={textareaRef}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Écrire un message..."
                    className="flex-1 rounded-2xl px-4 py-2 text-gray-700 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-[#008069] resize-none overflow-y-auto min-h-[40px] max-h-[120px] scrollbar-transparent-track"
                    disabled={sending}
                    rows={1}
                    style={{ height: 'auto', minHeight: '40px' }}
                    onInput={(e) => {
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = 'auto';
                        target.style.height = `${Math.min(target.scrollHeight, 120)}px`;
                    }}
                />
                <button
                    onClick={handleSend}
                    disabled={!inputText.trim() || sending}
                    className={`ml-3 p-2 rounded-full bg-[#008069] text-white transition-opacity ${(!inputText.trim() || sending) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#006d59]'}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                        <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                    </svg>
                </button>
            </div>
        </div>
    );
};
