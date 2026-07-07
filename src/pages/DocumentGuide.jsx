import React, { useState } from 'react';
import { askBharatSetu } from '../ai/civicBrain';
import { Loader2, FileText, Search } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';

export default function DocumentGuide() {
  const { language } = useGlobalContext();
  const [service, setService] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!service.trim()) return;
    
    setLoading(true);
    const query = `What are the exact required documents for: ${service}? Please list mandatory documents, optional/alternative documents, missing document workarounds, steps to apply, and estimated timeline.`;
    
    try {
      const response = await askBharatSetu(query, language);
      setResult(response);
    } catch (err) {
      setResult("Error fetching document details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="glass-card p-8 text-center space-y-6 bg-gradient-to-br from-green-500/10 to-teal-500/10">
        <FileText size={48} className="mx-auto text-green-600" />
        <h2 className="text-3xl font-bold">Smart Document Guide</h2>
        <p className="text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
          Not sure what documents to carry? Enter the government service you need, and BharatSetu AI will tell you exactly what to bring.
        </p>
        
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              value={service}
              onChange={(e) => setService(e.target.value)}
              placeholder="e.g. Passport Renewal, Aadhar Card Update..." 
              className="w-full pl-10 p-4 rounded-xl border dark:border-slate-600 bg-white dark:bg-slate-800 shadow-sm focus:ring-2 focus:ring-green-500 outline-none text-lg"
            />
          </div>
          <button 
            type="submit"
            disabled={loading || !service.trim()}
            className="px-8 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition disabled:opacity-50 flex items-center justify-center min-w-[140px]"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Get Guide'}
          </button>
        </form>
      </div>

      {result && (
        <div className="glass-card p-6 md:p-8 animate-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-2xl font-bold mb-6 border-b dark:border-slate-700 pb-4">Document Checklist</h3>
          <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap leading-relaxed">
            {result}
          </div>
        </div>
      )}
    </div>
  );
}
