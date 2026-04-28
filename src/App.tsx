/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MDRules } from './types.ts';
import { DEFAULT_RULES } from './constants.ts';
import { DocumentWizard } from './components/DocumentWizard.tsx';
import { LogicEditor } from './components/LogicEditor.tsx';
import { FileSearch, Settings, ShieldCheck, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'wizard' | 'logic'>('wizard');
  const [rules, setRules] = useState<MDRules>(DEFAULT_RULES);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl text-white shadow-blue-200 shadow-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">MDPASS系統</h1>
              <p className="text-[10px] text-gray-400 font-mono uppercase tracking-[0.2em]">Rule-Based Compliance Engine</p>
            </div>
          </div>

          <nav className="flex bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('wizard')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'wizard' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <FileSearch size={18} />
              文件判定
            </button>
            <button
              onClick={() => setActiveTab('logic')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'logic' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Settings size={18} />
              邏輯管理
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
             <div>
               <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                 {activeTab === 'wizard' ? '醫材案源判定工具' : '規則引擎中心'}
               </h2>
               <p className="text-gray-500 mt-2 text-sm max-w-2xl">
                 {activeTab === 'wizard' 
                   ? '根據法規附件之表格與註記，自動計算各類變更案件、補發案及特殊流程之應檢附文件清單。' 
                   : '透過 JSON 規則檔直接控制判定邏輯。您可以下載目前的規則、在線上修改，或是上傳新的法規更新檔。'}
               </p>
             </div>
             <div className="flex items-center gap-2 text-xs font-medium text-gray-400 bg-white px-4 py-2 rounded-full border border-gray-200">
               <GraduationCap size={14} className="text-blue-500" />
               依據：{rules.law_reference}
             </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'wizard' ? (
            <motion.div
              key="wizard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <DocumentWizard rules={rules} />
            </motion.div>
          ) : (
            <motion.div
              key="logic"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <LogicEditor rules={rules} onUpdate={setRules} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="mt-12 border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4 text-center">
          <div className="flex gap-4">
             <div className="text-xs text-gray-400 flex flex-col items-center gap-1 border-r pr-4 border-gray-200">
                <span className="font-bold text-gray-600">規則版本</span>
                {rules.version}
             </div>
             <div className="text-xs text-gray-400 flex flex-col items-center gap-1">
                <span className="font-bold text-gray-600">支援案源</span>
                {rules.scenarios.length}+ 種應用情境
             </div>
          </div>
          <p className="text-[10px] text-gray-400 max-w-md">
            免責聲明：本工具產出之清單僅供參考，實際應檢附文件仍請依照中央主管機關最新公告及相關法規辦理。
          </p>
        </div>
      </footer>
    </div>
  );
}

