
import React, { useState, useRef, useEffect } from 'react';
import { Message, ChatState } from './types';
import { geminiService } from './services/geminiService';
import Ticker from './components/Ticker';
import Typewriter from './components/Typewriter';

const App: React.FC = () => {
  const [state, setState] = useState<ChatState>({
    messages: [
      {
        id: '1',
        role: 'ai',
        content: '我是杠精大赛的终极冠军。输入你所谓的“真理”，让我来告诉你为什么你是错的。',
        timestamp: Date.now(),
      }
    ],
    isLoading: false,
    error: null,
  });
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [state.messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || state.isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: Date.now(),
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));
    setInputValue('');

    try {
      const rebuttal = await geminiService.generateRebuttal(inputValue);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: rebuttal,
        timestamp: Date.now(),
      };
      setState(prev => ({
        ...prev,
        messages: [...prev.messages, aiMessage],
        isLoading: false,
      }));
    } catch (err) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: '逻辑核心熔断（服务连接失败）',
      }));
    }
  };

  return (
    <div className="h-screen w-full cyber-bg flex flex-col relative overflow-hidden">
      <div className="scanline"></div>
      
      {/* Header */}
      <header className="flex-shrink-0 z-20">
        <div className="p-4 md:px-8 flex justify-between items-center bg-black/60 backdrop-blur-md border-b border-pink-500/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-pink-500 flex items-center justify-center rounded-sm rotate-45 border-2 border-white shadow-[0_0_15px_rgba(236,72,153,0.8)]">
              <span className="text-black font-black text-xl -rotate-45">G</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tighter glitch-text italic uppercase">
              AI 杠精大赛 <span className="text-pink-500 text-sm align-top">v2.0</span>
            </h1>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">System Status: <span className="text-green-400">Aggressive</span></p>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">Logic Cores: <span className="text-blue-400">Hyper-Biased</span></p>
          </div>
        </div>
        <Ticker />
      </header>

      {/* Main Chat Area */}
      <main className="flex-grow overflow-hidden flex flex-col p-4 md:p-8 relative z-10">
        <div className="flex-grow overflow-y-auto custom-scrollbar space-y-6 pb-24 max-w-5xl mx-auto w-full">
          {state.messages.map((msg, idx) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}
            >
              <div className={`max-w-[85%] md:max-w-[70%] group relative`}>
                {/* Role Label */}
                <div className={`text-[10px] font-mono mb-1 uppercase tracking-widest opacity-60 ${msg.role === 'user' ? 'text-right text-blue-400' : 'text-left text-pink-500'}`}>
                  {msg.role === 'user' ? 'The Gullible Human' : 'The Truth Master'}
                </div>
                
                {/* Bubble Wrapper */}
                <div className={`
                  relative px-6 py-4 rounded-lg border shadow-lg transition-all duration-300
                  ${msg.role === 'user' 
                    ? 'bg-blue-900/40 border-blue-500/50 text-blue-50 rounded-tr-none' 
                    : 'bg-gray-900/80 border-pink-500/40 text-gray-100 rounded-tl-none ring-1 ring-pink-500/20'
                  }
                `}>
                  <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap font-sans">
                    {msg.role === 'ai' && idx === state.messages.length - 1 ? (
                      <Typewriter text={msg.content} speed={20} />
                    ) : (
                      msg.content
                    )}
                  </div>

                  {/* Aesthetic Decor */}
                  {msg.role === 'ai' && (
                    <>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-pink-500/50 -mr-1 -mt-1"></div>
                      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-pink-500/50 -ml-1 -mb-1"></div>
                    </>
                  )}
                </div>
                
                {/* Timestamp */}
                <div className={`text-[8px] mt-1 font-mono text-gray-500 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {state.isLoading && (
            <div className="flex justify-start animate-pulse">
               <div className="bg-gray-900/80 border border-pink-500/40 px-6 py-4 rounded-lg rounded-tl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                  <span className="text-[10px] text-pink-500 font-mono mt-2 block">DECONSTRUCTING LOGIC...</span>
               </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </main>

      {/* Control Panel */}
      <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 bg-gradient-to-t from-black via-black/80 to-transparent z-20">
        <div className="max-w-5xl mx-auto flex gap-4 items-end">
          <div className="flex-grow relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="输入一个你认为无法反驳的真理..."
              className="w-full bg-black/80 border-2 border-blue-500/30 text-blue-50 p-4 pr-12 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none min-h-[60px] max-h-[150px] custom-scrollbar placeholder:text-blue-900"
              rows={1}
            />
            <div className="absolute bottom-4 right-4 text-[10px] text-blue-500/50 font-mono pointer-events-none">
              TRUTH_INPUT.SYS
            </div>
          </div>
          <button
            onClick={handleSend}
            disabled={state.isLoading || !inputValue.trim()}
            className={`
              h-[60px] px-8 rounded-lg font-black uppercase tracking-tighter flex items-center justify-center transition-all duration-300
              ${state.isLoading || !inputValue.trim() 
                ? 'bg-gray-800 text-gray-600 cursor-not-allowed border border-gray-700' 
                : 'bg-pink-600 hover:bg-pink-500 text-white shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:shadow-[0_0_30px_rgba(236,72,153,0.6)] border border-pink-400 active:scale-95'
              }
            `}
          >
            {state.isLoading ? '杠中...' : '开杠'}
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-500 font-mono mt-4 uppercase tracking-[0.2em] opacity-40">
          Powered by Gemini logic-reversal engine &bull; No feelings were considered during this interaction
        </p>
      </div>

      {/* Decorative Overlays */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none border-[12px] border-black/10 z-50"></div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-1 h-32 bg-pink-500/20 blur-sm"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1 h-32 bg-blue-500/20 blur-sm"></div>
    </div>
  );
};

export default App;
