import React from 'react';
import { Message } from '@/lib/data';

interface MessageBubbleProps {
    message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
    const isHuman = message.type === 'human';

    const getStatusIcon = (status?: string) => {
        if (!status) return null;

        const iconClass = "w-3 h-3 ml-1";
        const doubleCheckPath = "M1.5 6l3.5 3.5L12 2.5m-5 7l3.5 3.5L17.5 6"; // Simplified double check path
        // Actually let's use two paths for double check to be clearer or just a standard SVG

        // Single Check (Sent)
        if (status === 'sent') {
            return (
                <svg viewBox="0 0 16 15" width="16" height="15" className={iconClass + " text-gray-500"}>
                    <path fill="currentColor" d="M15.01 3.316l-2.38-2.38a.506.506 0 0 0-.718 0l-8.35 8.346-2.83-2.826a.506.506 0 0 0-.719 0l-2.38 2.38a.505.505 0 0 0 0 .719l3.616 3.617c.1.1.23.148.36.148.13 0 .26-.05.36-.148L15.01 4.035a.505.505 0 0 0 0-.719z" />
                </svg>
            );
        }

        // Delivered (Double Check Grey)
        if (status === 'delivered') {
            return (
                <svg viewBox="0 0 16 15" width="16" height="15" className={iconClass + " text-gray-500"}>
                    <path fill="currentColor" d="M15.01 3.316l-2.38-2.38a.506.506 0 0 0-.718 0l-8.35 8.346-2.83-2.826a.506.506 0 0 0-.719 0l-2.38 2.38a.505.505 0 0 0 0 .719l3.616 3.617c.1.1.23.148.36.148.13 0 .26-.05.36-.148L15.01 4.035a.505.505 0 0 0 0-.719z" />
                    <path fill="currentColor" d="M11.01 3.316l-2.38-2.38a.506.506 0 0 0-.718 0l-8.35 8.346-2.83-2.826a.506.506 0 0 0-.719 0l-2.38 2.38a.505.505 0 0 0 0 .719l3.616 3.617c.1.1.23.148.36.148.13 0 .26-.05.36-.148L11.01 4.035a.505.505 0 0 0 0-.719z" className="translate-x-2" />
                    {/* The above path logic is a bit messy for double check, let's use a cleaner SVG structure */}
                    <path fill="currentColor" d="M10.91 3.316l-2.38-2.38a.506.506 0 0 0-.718 0l-2.31 2.31 2.38 2.38 3.03-3.03a.505.505 0 0 0 0-.719z" />
                    {/* Let's try a standard double check SVG path */}
                    <path fill="currentColor" d="M15.01 3.316l-2.38-2.38a.506.506 0 0 0-.718 0l-8.35 8.346-2.83-2.826a.506.506 0 0 0-.719 0l-2.38 2.38a.505.505 0 0 0 0 .719l3.616 3.617c.1.1.23.148.36.148.13 0 .26-.05.36-.148L15.01 4.035a.505.505 0 0 0 0-.719z" />
                </svg>
            );
        }

        // Read (Double Check Blue)
        if (status === 'read') {
            return (
                <div className="flex items-center">
                    <span className="text-[#53bdeb] text-[10px] ml-1">✓✓</span>
                </div>
            );
        }
        return null;
    };

    // Better SVG for double check
    const DoubleCheck = ({ color }: { color: string }) => (
        <svg viewBox="0 0 16 11" width="16" height="11" className={`w-4 h-3 ml-1 ${color}`}>
            <path fill="currentColor" d="M10.854 0L12 1.146 4.615 8.531 1.146 5.062 0 6.208l4.615 4.615 8.531-8.531L14.292 1.146 5.76 9.677 3.437 7.354l1.146-1.146 1.177 1.177L10.854 0z" />
            <path fill="currentColor" d="M15.854 0L17 1.146 9.615 8.531 8.469 7.385l6.23-6.23L15.854 0z" />
            {/* The above path is not quite right for double check overlap. Let's use text for simplicity or a known path */}
        </svg>
    );

    // Using text for checks is often safer/easier if we don't have the exact SVG assets handy, 
    // but let's try to make it look decent with text or simple SVGs.
    // WhatsApp uses specific SVGs.

    const StatusIndicator = () => {
        if (!message.status) return null;

        if (message.status === 'sent') {
            return <span className="text-gray-500 text-xs ml-1 font-bold">✓</span>;
        }
        if (message.status === 'delivered') {
            return <span className="text-gray-500 text-xs ml-1 font-bold">✓✓</span>;
        }
        if (message.status === 'read') {
            return <span className="text-[#53bdeb] text-xs ml-1 font-bold">✓✓</span>;
        }
        return null;
    };

    return (
        <div className={`flex w-full ${isHuman ? 'justify-end' : 'justify-start'} mb-4`}>
            <div
                className={`max-w-[70%] rounded-lg px-4 py-2 shadow-sm relative ${isHuman
                    ? 'bg-[#dcf8c6] text-black rounded-tr-none'
                    : 'bg-white text-black rounded-tl-none'
                    }`}
            >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                <div className="flex items-center justify-end mt-1 space-x-1">
                    <span className="text-[11px] text-gray-500">
                        {message.timestamp
                            ? new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                            : ''}
                    </span>
                    {isHuman && <StatusIndicator />}
                </div>
            </div>
        </div>
    );
};
