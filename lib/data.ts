'use server';

import { supabase } from './supabase';

export type MessageType = 'human' | 'system';

export interface Message {
  type: MessageType;
  content: string;
  additional_kwargs: Record<string, unknown>;
  response_metadata: Record<string, unknown>;
  status?: 'sent' | 'delivered' | 'read';
  timestamp?: string;
}

export async function getMessages(sessionID: string): Promise<Message[]> {
  console.log(`[DEBUG] Starting getMessages for sessionID: ${sessionID}`);

  try {
    console.log('[DEBUG] Querying Supabase table: conversions_whatsapp');

    const { data, error } = await supabase
      .from('conversions_whatsapp')
      .select('message')
      .eq('session_id', sessionID)
      .order('id', { ascending: true });

    if (error) {
      console.error('[DEBUG] Supabase error:', error);
      throw new Error(error.message);
    }

    console.log(`[DEBUG] Query successful. Found ${data?.length || 0} rows.`);

    const rawMessages = (data || []).map((row, index) => {
      try {
        const parsed = typeof row.message === 'string' ? JSON.parse(row.message) : row.message;
        const message = parsed as Message;

        // Since the DB doesn't have a created_at column, we'll generate a timestamp
        // We'll use the current time, but ideally this should come from the DB
        if (!message.timestamp) {
          message.timestamp = new Date().toISOString();
        }

        return message;
      } catch (parseError) {
        console.error(`[DEBUG] Error parsing message at row ${index}:`, parseError, row.message);
        return null;
      }
    }).filter((msg): msg is Message => msg !== null);

    // Process messages to merge status updates
    const processedMessages: Message[] = [];

    for (const msg of rawMessages) {
      // Check if this is a status update system message
      const isStatusUpdate = msg.type === 'system' &&
        ['sent', 'delivered', 'read'].includes(msg.content.toLowerCase().trim());

      if (isStatusUpdate) {
        // Find the last human message to update its status
        // We iterate backwards to find the most recent human message
        for (let i = processedMessages.length - 1; i >= 0; i--) {
          if (processedMessages[i].type === 'human') {
            processedMessages[i].status = msg.content.toLowerCase().trim() as 'sent' | 'delivered' | 'read';
            break; // Only update the most recent one
          }
        }
        // Do not add the status message itself to the list
      } else {
        processedMessages.push(msg);
      }
    }

    console.log(`[DEBUG] Successfully parsed and processed ${processedMessages.length} messages.`);

    return processedMessages;
  } catch (err) {
    console.error('[DEBUG] Critical error in getMessages:', err);
    throw err;
  }
}

export async function sendMessage(sessionID: string, content: string): Promise<void> {
  const url = 'https://automations.auguste.io/webhook/559f8a2b-40bd-4aeb-9416-159fb9b7e521/chat';
  const body = [
    {
      "action": "sendMessage",
      "chatInput": content,
      "metadata": {
        "sessionId": sessionID
      }
    }
  ];

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`Failed to send message: ${response.statusText}`);
    }
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
}
