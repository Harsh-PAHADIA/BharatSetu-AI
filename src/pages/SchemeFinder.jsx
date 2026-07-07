import React, { useState } from 'react';
import { askBharatSetu } from '../ai/civicBrain';
import { Loader2, Landmark, Info } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';

export default function SchemeFinder() {
  const { language } = useGlobalContext();
  const [formData, setFormData] = useState({
    name: '', age: '', state: '', occupation: '', income: '', category: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const query = `Find government schemes for: Name: ${formData.name}, Age: ${formData.age}, State: ${formData.state}, Occupation: ${formData.occupation}, Annual Income: ${formData.income}, Category: ${formData.category}. List benefits, eligibility, required documents, and application process.`;
    
    try {
      const response = await askBharatSetu(query, language);
      setResult(response);
    } catch (err) {
      setResult("Error generating scheme recommendations.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="glass-card p-6">
        <div className="flex items-center space-x-3 mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
          <div className="bg-primary-saffron p-2 rounded-lg text-white">
            <Landmark size={24} />
          </div>
          <h2 className="text-2xl font-bold">Find Eligible Schemes</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input required name="name" onChange={handleChange} className="w-full p-2 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-saffron outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Age</label>
              <input required type="number" name="age" onChange={handleChange} className="w-full p-2 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-saffron outline-none" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">State</label>
              <input required name="state" onChange={handleChange} className="w-full p-2 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-saffron outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <select name="category" onChange={handleChange} className="w-full p-2 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-saffron outline-none">
                <option value="">Select Category</option>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Occupation</label>
            <input required name="occupation" onChange={handleChange} className="w-full p-2 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-saffron outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Annual Income (₹)</label>
            <input required type="number" name="income" onChange={handleChange} className="w-full p-2 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-saffron outline-none" />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-primary-saffron to-orange-600 text-white font-bold rounded-lg hover:shadow-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <span>Find My Schemes</span>}
          </button>
        </form>
      </div>

      <div className="glass-card p-6 min-h-[500px]">
        <h3 className="text-xl font-bold mb-4 flex items-center space-x-2 border-b border-slate-200 dark:border-slate-700 pb-2">
          <Info size={20} className="text-primary-blue dark:text-blue-400" />
          <span>AI Recommendations</span>
        </h3>
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
            <Loader2 className="animate-spin text-primary-saffron" size={48} />
            <p>BharatSetu AI is analyzing policies...</p>
          </div>
        ) : result ? (
          <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap">
            {result}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400 text-center">
            Fill the form on the left to see personalized scheme recommendations powered by Gemini AI.
          </div>
        )}
      </div>
    </div>
  );
}
