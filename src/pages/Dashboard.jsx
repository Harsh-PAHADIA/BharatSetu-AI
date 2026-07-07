import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bot, Landmark, FileText, AlertOctagon, TrendingUp, Users, CheckCircle } from 'lucide-react';
import { useGlobalContext } from '../context/GlobalContext';
import { translations } from '../utils/translations';

export default function Dashboard() {
  const { language } = useGlobalContext();
  const t = translations[language] || translations['English'];

  const features = [
    { title: t.assistant, icon: <Bot size={32}/>, path: '/assistant', color: 'from-blue-500 to-indigo-600', desc: 'Ask anything in your preferred language' },
    { title: t.schemes, icon: <Landmark size={32}/>, path: '/schemes', color: 'from-orange-500 to-red-600', desc: 'Find government schemes you are eligible for' },
    { title: t.documents, icon: <FileText size={32}/>, path: '/documents', color: 'from-green-500 to-teal-600', desc: 'Know exactly what documents you need' },
    { title: t.complaints, icon: <AlertOctagon size={32}/>, path: '/complaints', color: 'from-purple-500 to-pink-600', desc: 'Report civic issues easily' },
  ];

  const stats = [
    { label: 'Citizens Helped', value: '1.2M+', icon: <Users size={24} className="text-blue-500" /> },
    { label: 'Complaints Resolved', value: '850K+', icon: <CheckCircle size={24} className="text-green-500" /> },
    { label: 'Active Schemes', value: '3,450', icon: <TrendingUp size={24} className="text-orange-500" /> },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      <div className="text-center py-10">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold mb-4"
        >
          {t.welcome} <span className="gradient-text">BharatSetu AI</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
        >
          {t.subtitle}
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + idx * 0.1 }}
            className="glass-card p-6 flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{stat.value}</p>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-full">
              {stat.icon}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + idx * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Link to={feature.path} className="block h-full">
              <div className="glass-card p-6 h-full border-t-4 hover:shadow-2xl transition-all duration-300 group" style={{ borderTopColor: 'transparent' }}>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
