"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Send, Bot, User } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ScrollArea } from './ui/scroll-area';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export const AIAdvisor = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI Financial Advisor powered by LLaMA 2. I can help you analyze your invoices, track expenses, and provide financial insights. How can I assist you today?',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputMessage),
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('expense') || lowerQuestion.includes('cost')) {
      return 'Based on your recent invoice data, your total expenses for this month are $212,000, showing an 8.2% increase from last month. The main cost drivers are:\n\n• Tech Solutions: $45,000\n• Marketing Services: $38,000\n• Cloud Services: $29,000\n\nI recommend reviewing your cloud storage subscriptions as there might be optimization opportunities to reduce costs by 15-20%.';
    } else if (lowerQuestion.includes('revenue') || lowerQuestion.includes('income')) {
      return 'Your total revenue is tracking at $328,000 this month, representing a healthy 12.5% growth! 📈\n\nTop revenue sources:\n• Professional Services: 42%\n• Product Sales: 35%\n• Consulting: 23%\n\nThis growth trend is very positive and sustainable based on historical patterns.';
    } else if (lowerQuestion.includes('optimize') || lowerQuestion.includes('save')) {
      return 'Here are my top 3 optimization recommendations:\n\n1. **Consolidate Cloud Providers**: Save ~15% by using a single vendor\n2. **Payment Terms**: Negotiate better terms with your top 5 suppliers\n3. **Early Payment Discounts**: Could save 2-3% annually\n\nImplementing these could save approximately $12,000/month. Would you like a detailed analysis?';
    } else if (lowerQuestion.includes('predict') || lowerQuestion.includes('forecast')) {
      return 'Based on current trends and historical data:\n\n**Next Month Forecast:**\n• Revenue: $342,000 (+4.3%)\n• Expenses: $218,000 (+2.8%)\n• Net Profit Margin: 36.2%\n\nThis forecast has an 87% confidence level based on 6 months of data analysis. The margin is within your target range of 35-40%.';
    } else if (lowerQuestion.includes('cash') || lowerQuestion.includes('flow')) {
      return 'Your cash flow is healthy with a positive trend:\n\n• Average collection period: 28 days\n• Payment cycle: 35 days\n• Net cash position: +$116,000\n\nRecommendation: Consider reducing your collection period to 21 days to improve liquidity by an estimated $45,000.';
    }
    
    return 'I\'ve analyzed your question. I specialize in:\n\n• Revenue & Expense Analysis\n• Cash Flow Management\n• Financial Forecasting\n• Cost Optimization\n• Invoice Insights\n\nCould you please specify which area you\'d like me to focus on? I\'m here to help you make data-driven financial decisions!';
  };

  return (
    <Card className="bg-white flex flex-col h-[calc(100vh-12rem)]">
      <CardHeader className="border-b bg-gradient-to-r from-[#0A2540] to-[#0A2540]/90 text-white">
        <CardTitle className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-[#10B981] flex items-center justify-center">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span>{t('aiAdvisor')}</span>
              <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse"></span>
            </div>
            <p className="text-sm text-white/70 font-normal">
              Powered by LLaMA 2 - Financial Analysis
            </p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-muted/20 to-background">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-4 ${
                  message.sender === 'user'
                    ? 'bg-[#0A2540] text-white'
                    : 'bg-white border border-border shadow-sm'
                }`}
              >
                {message.sender === 'ai' && (
                  <div className="flex items-center gap-2 mb-2">
                    <Bot className="h-4 w-4 text-[#10B981]" />
                    <span className="text-xs font-semibold text-[#10B981]">AI Advisor</span>
                  </div>
                )}
                {message.sender === 'user' && (
                  <div className="flex items-center gap-2 mb-2">
                    <User className="h-4 w-4" />
                    <span className="text-xs font-semibold">You</span>
                  </div>
                )}
                <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                <p className="text-xs opacity-50 mt-2">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-border shadow-sm rounded-2xl p-4 max-w-[80%]">
                <div className="flex items-center gap-2 mb-2">
                  <Bot className="h-4 w-4 text-[#10B981]" />
                  <span className="text-xs font-semibold text-[#10B981]">AI Advisor</span>
                </div>
                <div className="flex gap-1">
                  <div className="h-2 w-2 bg-[#10B981] rounded-full animate-bounce"></div>
                  <div className="h-2 w-2 bg-[#10B981] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="h-2 w-2 bg-[#10B981] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="border-t p-4 bg-white">
          <div className="flex gap-2">
            <Input
              placeholder={t('askAI')}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1 border-[#0A2540]/20 focus:border-[#10B981]"
            />
            <Button
              onClick={sendMessage}
              className="bg-[#10B981] hover:bg-[#10B981]/90 text-white px-6"
              disabled={!inputMessage.trim() || isTyping}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
