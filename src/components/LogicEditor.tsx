import React, { useState } from 'react';
import { MDRules } from '../types';
import { Upload, Download, Save, RefreshCw, FileCode, CheckCircle, Database, AlertCircle, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  rules: MDRules;
  onUpdate: (newRules: MDRules) => void;
}

export const LogicEditor: React.FC<Props> = ({ rules, onUpdate }) => {
  const [jsonInput, setJsonInput] = useState(JSON.stringify(rules, null, 2));
  const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

  const handleManualUpdate = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      onUpdate(parsed);
      setStatus({ type: 'success', msg: '邏輯已更新至系統！' });
      setTimeout(() => setStatus(null), 3000);
    } catch (e) {
      setStatus({ type: 'error', msg: 'JSON 格式錯誤，請檢查符號。' });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const result = event.target?.result as string;
        const parsed = JSON.parse(result);
        setJsonInput(result);
        onUpdate(parsed);
        setStatus({ type: 'success', msg: '規則檔案上傳成功！' });
      } catch (err) {
        setStatus({ type: 'error', msg: '無效的 JSON 檔案內容。' });
      }
    };
    reader.readAsText(file);
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(rules, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mdpass_rules_v${rules.version || 'custom'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Helper Panel */}
        <div className="md:col-span-1 space-y-6">
          <section className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-600" />
              管理功能
            </h3>
            <div className="space-y-4">
              <label className="block w-full cursor-pointer group">
                <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
                <div className="flex items-center justify-between p-3 rounded-xl border border-dashed border-gray-300 group-hover:border-blue-500 group-hover:bg-blue-50 transition-all">
                  <div className="flex items-center gap-3">
                    <Upload className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                    <span className="text-sm font-medium text-gray-600 group-hover:text-blue-700">上傳核心邏輯</span>
                  </div>
                  <ChevronRight size={16} className="text-gray-300" />
                </div>
              </label>

              <button 
                onClick={handleDownload}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                  <span className="text-sm font-medium text-gray-600 group-hover:text-blue-700">下載目前規則備份</span>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </button>

              <button 
                onClick={handleManualUpdate}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors shadow-lg active:scale-x-95"
              >
                <Save className="w-5 h-5" />
                套用並儲存修改
              </button>

              {status && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-xl text-sm flex items-center gap-3 ${
                    status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  }`}
                >
                  {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  {status.msg}
                </motion.div>
              )}
            </div>
          </section>

          <section className="bg-amber-50 p-6 rounded-2xl border border-amber-100 shadow-sm">
             <h4 className="text-amber-800 font-semibold mb-2 flex items-center gap-2">
               <Info className="w-4 h-4" />
               規則修改說明
             </h4>
             <ul className="text-xs text-amber-900/70 space-y-2 list-disc pl-4">
               <li><strong>base_docs:</strong> 定義所有文件代碼 (D1, D2...) 的中文名稱。</li>
               <li><strong>scenarios:</strong> 定義判定情境。<code>conditions</code> 物件的 Key 必須與設定介面一致。</li>
               <li><strong>req/cond:</strong> req 代表必填 (○)，cond 代表視個案 (△)。</li>
             </ul>
          </section>
        </div>

        {/* JSON Editor Panel */}
        <div className="md:col-span-2 bg-gray-900 rounded-2xl overflow-hidden flex flex-col shadow-xl">
          <div className="p-4 bg-gray-800 flex justify-between items-center border-b border-gray-700">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-mono text-gray-300 uppercase tracking-widest">mdpass_rules.json</span>
            </div>
            <button 
              onClick={() => setJsonInput(JSON.stringify(rules, null, 2))}
              className="text-gray-500 hover:text-white transition-colors p-1"
              title="重置為當前系統邏輯"
            >
              <RefreshCw size={14} />
            </button>
          </div>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="flex-1 w-full bg-transparent p-6 font-mono text-sm text-blue-100 outline-none resize-none min-h-[600px] leading-relaxed"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
};

const ChevronRight = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m9 18 6-6-6-6"/>
  </svg>
);
