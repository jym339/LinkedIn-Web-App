import React, { useState } from 'react';
import { Tone, Audience, PostGenerationParams } from '../types';
import { generateLinkedInPost } from '../services/geminiService';
import { Button } from './ui/Button';
import { Card, CardBody, CardHeader } from './ui/Card';

export const PostGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<Tone>(Tone.PROFESSIONAL);
  const [audience, setAudience] = useState<Audience>(Audience.GENERAL);
  const [keyPointsInput, setKeyPointsInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPost, setGeneratedPost] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    
    setIsGenerating(true);
    setCopied(false);
    
    try {
      const params: PostGenerationParams = {
        topic,
        tone,
        audience,
        keyPoints: keyPointsInput.split('\n').filter(line => line.trim() !== '')
      };
      
      const result = await generateLinkedInPost(params);
      setGeneratedPost(result);
    } catch (e) {
      console.error(e);
      alert("Failed to generate post. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (generatedPost) {
      navigator.clipboard.writeText(generatedPost);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Input Section */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-800 flex items-center">
              <span className="bg-blue-100 text-blue-600 p-1.5 rounded-md mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </span>
              Draft Your Post
            </h2>
          </CardHeader>
          <CardBody className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Main Topic</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="e.g. The future of remote work..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tone</label>
                <select 
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
                  value={tone}
                  onChange={(e) => setTone(e.target.value as Tone)}
                >
                  {Object.values(Tone).map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Audience</label>
                <select 
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value as Audience)}
                >
                  {Object.values(Audience).map(a => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Key Points <span className="text-slate-400 font-normal">(Optional, one per line)</span>
              </label>
              <textarea 
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all h-32 resize-none"
                placeholder="- Productivity tips&#10;- Burnout prevention&#10;- Tools needed"
                value={keyPointsInput}
                onChange={(e) => setKeyPointsInput(e.target.value)}
              />
            </div>

            <Button 
              onClick={handleGenerate} 
              isLoading={isGenerating} 
              disabled={!topic} 
              className="w-full"
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a2.1 2.1 0 0 0-.6 1.5l.04 1.5a1 1 0 0 0 1 1l1.5.04a2.1 2.1 0 0 0 1.5-.6l16.24-16.24a1.21 1.21 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>}
            >
              Generate Magic Post
            </Button>
          </CardBody>
        </Card>
      </div>

      {/* Output Section */}
      <div className="space-y-6">
        <Card className="h-full flex flex-col">
          <CardHeader className="flex justify-between items-center bg-gradient-to-r from-slate-50 to-slate-100">
            <h2 className="text-lg font-semibold text-slate-800">Preview</h2>
            {generatedPost && (
               <Button 
                 variant="outline" 
                 size="sm" 
                 onClick={handleCopy}
                 className={`text-xs px-3 py-1 h-8 ${copied ? 'bg-green-50 text-green-600 border-green-200' : ''}`}
               >
                 {copied ? (
                    <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        Copied!
                    </span>
                 ) : 'Copy Text'}
               </Button>
            )}
          </CardHeader>
          <CardBody className="flex-grow bg-slate-50">
            {generatedPost ? (
              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm h-full overflow-y-auto max-h-[600px]">
                <div className="flex items-center mb-4 space-x-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 animate-pulse flex-shrink-0"></div>
                    <div className="flex-1 space-y-2">
                        <div className="h-4 bg-slate-200 rounded w-1/3 animate-pulse"></div>
                        <div className="h-3 bg-slate-100 rounded w-1/4 animate-pulse"></div>
                    </div>
                </div>
                <div className="prose prose-slate max-w-none whitespace-pre-wrap font-sans text-slate-800 leading-relaxed">
                  {generatedPost}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3 min-h-[300px]">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>
                <p>Your viral post will appear here.</p>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
};