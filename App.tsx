import React, { useState } from 'react';
import { PostGenerator } from './components/PostGenerator';
import { CommentGenerator } from './components/CommentGenerator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'post' | 'comment'>('post');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                LinkGenie
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-6 text-sm text-slate-500">
               <span>Powered by Gemini 2.5 Flash</span>
               <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm inline-flex">
            <button
              onClick={() => setActiveTab('post')}
              className={`px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 flex items-center ${
                activeTab === 'post' 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
              Post Generator
            </button>
            <button
              onClick={() => setActiveTab('comment')}
              className={`px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 flex items-center ${
                activeTab === 'comment' 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"></path></svg>
              Auto-Commenter
            </button>
          </div>
        </div>

        {/* Tool Views */}
        <div className="transition-all duration-300">
          {activeTab === 'post' ? <PostGenerator /> : <CommentGenerator />}
        </div>
      </main>
      
      {/* Simple Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-6 text-center text-slate-400 text-xs">
        <p>&copy; {new Date().getFullYear()} LinkGenie AI. Built for professionals.</p>
      </footer>
    </div>
  );
};

export default App;