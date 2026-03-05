/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export default function App() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('chat message', (msg: string) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (socket && input) {
      socket.emit('chat message', input);
      setInput('');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 flex flex-col">
      <h1 className="text-2xl font-bold mb-4">Black Chat</h1>
      <div className="flex-grow overflow-y-auto mb-4 border border-zinc-800 p-4 rounded-xl">
        {messages.map((msg, i) => (
          <div key={i} className="mb-2">{msg}</div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-grow p-2 bg-zinc-900 rounded-xl border border-zinc-700"
          placeholder="Type a message..."
        />
        <button type="submit" className="p-2 bg-white text-black rounded-xl font-bold">Send</button>
      </form>
    </div>
  );
}
