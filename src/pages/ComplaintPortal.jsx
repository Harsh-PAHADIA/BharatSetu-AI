import React, { useState } from 'react';
import { askBharatSetu } from '../ai/civicBrain';
import { Loader2, AlertOctagon, Save, Activity, Users, Clock, AlertTriangle } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';

export default function ComplaintPortal() {
  const { language } = useGlobalContext();
  const [formData, setFormData] = useState({ title: '', location: '', description: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSaved(false);
    
    const query = `Create a formal complaint for: Title: ${formData.title}, Location: ${formData.location}, Description: ${formData.description}.`;
    
    try {
      const response = await askBharatSetu(query, language);
      const trackingId = `BS-2026-${Math.floor(Math.random() * 90000) + 10000}`;
      
      let cleanResponse = response;
      let impactData = null;

      // Parse the IMPACT_ANALYZER block
      const impactIndex = response.indexOf('[IMPACT_ANALYZER]');
      if (impactIndex !== -1) {
        const impactText = response.substring(impactIndex).replace('[IMPACT_ANALYZER]', '').trim();
        cleanResponse = response.substring(0, impactIndex).trim();
        
        impactData = {
          score: impactText.match(/Impact Score: (.+)/)?.[1] || 'N/A',
          urgency: impactText.match(/Urgency: (.+)/)?.[1] || 'N/A',
          citizens: impactText.match(/Citizens Affected: (.+)/)?.[1] || 'N/A',
          timeline: impactText.match(/Resolution Timeline: (.+)/)?.[1] || 'N/A',
        };
      }

      const newComplaint = {
        id: trackingId,
        title: formData.title,
        date: new Date().toISOString(),
        status: 'Submitted',
        details: cleanResponse,
        impact: impactData
      };
      
      setResult(newComplaint);
      
      // Save to localStorage
      const existing = JSON.parse(localStorage.getItem('bharatsetu_complaints') || '[]');
      localStorage.setItem('bharatsetu_complaints', JSON.stringify([newComplaint, ...existing]));
      setSaved(true);
      
    } catch (err) {
      console.error(err);
      alert("Error generating complaint.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="glass-card p-6 border-t-4 border-t-red-500 h-fit">
        <div className="flex items-center space-x-3 mb-6">
          <AlertOctagon size={28} className="text-red-500" />
          <h2 className="text-2xl font-bold">Report Public Issue</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Issue Title</label>
            <input required name="title" onChange={handleChange} placeholder="e.g. Broken Streetlight" className="w-full p-2 rounded-md border dark:border-slate-600 bg-white dark:bg-slate-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input required name="location" onChange={handleChange} placeholder="Landmark, City, Pincode" className="w-full p-2 rounded-md border dark:border-slate-600 bg-white dark:bg-slate-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea required name="description" onChange={handleChange} rows={4} placeholder="Describe the issue in detail..." className="w-full p-2 rounded-md border dark:border-slate-600 bg-white dark:bg-slate-800 resize-none" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition flex justify-center space-x-2">
            {loading ? <Loader2 className="animate-spin" /> : <span>Generate & Submit Complaint</span>}
          </button>
        </form>
      </div>

      <div className="space-y-6 relative">
        {loading && <div className="absolute inset-0 bg-white/50 dark:bg-slate-900/50 flex items-center justify-center backdrop-blur-sm z-10 rounded-2xl"><Loader2 className="animate-spin text-red-500 w-10 h-10" /></div>}
        
        {result?.impact && (
          <div className="glass-card p-6 border-l-4 border-l-blue-500 animate-in slide-in-from-top-4">
            <h3 className="text-xl font-bold mb-4 flex items-center space-x-2 border-b dark:border-slate-700 pb-2">
              <Activity className="text-blue-500"/>
              <span>Civic Impact Analyzer</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
                <span className="text-xs text-slate-500 font-medium">IMPACT SCORE</span>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.impact.score}</div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
                <span className="text-xs text-slate-500 font-medium">URGENCY</span>
                <div className="text-xl font-bold text-orange-600 dark:text-orange-400 flex items-center gap-1">
                  <AlertTriangle size={18}/> {result.impact.urgency}
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
                <span className="text-xs text-slate-500 font-medium">CITIZENS AFFECTED</span>
                <div className="text-lg font-bold flex items-center gap-1">
                  <Users size={16} className="text-green-600"/> {result.impact.citizens}
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
                <span className="text-xs text-slate-500 font-medium">RESOLUTION</span>
                <div className="text-lg font-bold flex items-center gap-1">
                  <Clock size={16} className="text-purple-600"/> {result.impact.timeline}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="glass-card p-6 min-h-[300px]">
          <h3 className="text-xl font-bold mb-4 border-b dark:border-slate-700 pb-2">AI Complaint Draft</h3>
          {result ? (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 p-3 rounded-lg flex items-center justify-between border border-green-200 dark:border-green-800/50">
                <div>
                  <strong>Tracking ID:</strong> <span className="font-mono">{result.id}</span>
                </div>
                {saved && <span className="text-sm flex items-center font-medium"><Save size={16} className="mr-1"/> Saved</span>}
              </div>
              <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap text-sm border p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                {result.details}
              </div>
            </div>
          ) : (
            <div className="text-slate-400 text-center py-20">
              Submit the form to generate a formal complaint letter and tracking ID.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
