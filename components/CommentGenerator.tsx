import React, { useState } from 'react';
import { CommentStance, CommentGenerationParams } from '../types';
import { generateLinkedInComments } from '../services/geminiService';
import { Button } from './ui/Button';
import { Card, CardBody, CardHeader } from './ui/Card';

export const CommentGenerator: React.FC = () => {
  const [postContent, setPostContent] = useState('');
  const [stance, setStance] = useState<CommentStance>(CommentStance.AGREE_AND_ADD);
  const [isGenerating, setIsGenerating] = useState(false);
  const [comments, setComments] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!postContent) return;
    
    setIsGenerating(true);
    setComments([]);
    
    try {
      const params: CommentGenerationParams = {
        postContent,
        stance
      };
      
      const result = await generateLinkedInComments(params);
      setComments(result);
    } catch (e) {
      console.error(e);
      alert("Failed to generate comments. Please check your input and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Input Section */}
      <div className="lg:col-span-5 space-y-6">
        <Card className="h-full">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-800 flex items-center">
              <span className="bg-purple-100 text-purple-600 p-1.5 rounded-md mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </span>
              Post to Comment On
            </h2>
          </CardHeader>
          <CardBody className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Paste the original LinkedIn post here
              </label>
              <textarea 
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all h-60 resize-none text-sm"
                placeholder="Paste the content of the post you want to comment on..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Your Stance / Strategy</label>
              <select 
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all appearance-none"
                value={stance}
                onChange={(e) => setStance(e.target.value as CommentStance)}
              >
                {Object.values(CommentStance).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <Button 
              onClick={handleGenerate} 
              isLoading={isGenerating} 
              disabled={!postContent} 
              className="w-full bg-purple-600 hover:bg-purple-700 focus:ring-purple-500"
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>}
            >
              Generate Smart Comments
            </Button>
          </CardBody>
        </Card>
      </div>

      {/* Output Section */}
      <div className="lg:col-span-7 space-y-6">
        <Card className="min-h-[500px]">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-800">Suggested Comments</h2>
          </CardHeader>
          <CardBody className="bg-slate-50 min-h-[440px]">
            {comments.length > 0 ? (
              <div className="space-y-4">
                {comments.map((comment, index) => (
                  <div 
                    key={index} 
                    className="group relative bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all hover:border-purple-200"
                  >
                    <p className="text-slate-700 leading-relaxed text-sm mb-4 pr-8">{comment}</p>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                            onClick={() => handleCopy(comment, index)}
                            className={`p-1.5 rounded-md transition-colors ${copiedIndex === index ? 'text-green-600 bg-green-50' : 'text-slate-400 hover:text-purple-600 hover:bg-purple-50'}`}
                            title="Copy comment"
                        >
                            {copiedIndex === index ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                            )}
                        </button>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
                        <span>{(comment.length / 5).toFixed(0)}s read</span>
                        <span>{comment.length} chars</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3 pt-20">
                 <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                 </div>
                <p>Paste a post on the left to generate comments.</p>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
};