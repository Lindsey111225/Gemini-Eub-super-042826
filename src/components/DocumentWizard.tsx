import React, { useState, useEffect } from 'react';
import { MDRules, ApplicationFact, RuleEngineResult } from '../types';
import { calculateDocuments } from '../lib/ruleEngine';
import { CheckCircle2, AlertCircle, FileText, ChevronRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  rules: MDRules;
}

export const DocumentWizard: React.FC<Props> = ({ rules }) => {
  const [fact, setFact] = useState<ApplicationFact>({
    origin: 'IMPORT',
    risk: 'CLASS_2',
    change_item: 'NAME_CN'
  });
  const [result, setResult] = useState<RuleEngineResult>({ required: [], conditional: [] });

  useEffect(() => {
    setResult(calculateDocuments(rules, fact));
  }, [rules, fact]);

  const updateFact = (key: string, value: any) => {
    setFact(prev => ({ ...prev, [key]: value }));
  };

  const changeItems = [
    { value: 'NAME_CN', label: '中文品名變更' },
    { value: 'NAME_EN', label: '英文品名變更' },
    { value: 'LABEL', label: '標籤/說明書變更' },
    { value: 'SPEC', label: '成分/材料變更' },
    { value: 'SPEC_ADD', label: '規格/型號增列' },
    { value: 'INTENDED_USE', label: '效能/用途變更' },
    { value: 'MFG_NAME', label: '製造業者名稱變更' },
    { value: 'MFG_ADDR', label: '製造業者地址變更' },
    { value: 'OWNER_TRANSFER', label: '許可證讓與' },
    { value: 'MFG_AUTH_NO', label: '製造許可編號變更' },
  ];

  const paths = [
    { value: '', label: '一般變更程序' },
    { value: 'REISSUE_LOST', label: '許可證遺失補發' },
    { value: 'EXCHANGE_DEFACED', label: '許可證污損換發' },
    { value: 'LABEL_LOST', label: '標籤遺失補發' },
    { value: 'LOA_CHANGE', label: '代理權移轉' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 max-w-7xl mx-auto">
      {/* Selection Panel */}
      <section className="space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 border-b pb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" />
          申請條件設定
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">產品來源 (Origin)</label>
            <div className="flex gap-2">
              {['IMPORT', 'DOMESTIC'].map(o => (
                <button
                  key={o}
                  onClick={() => updateFact('origin', o)}
                  className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                    fact.origin === o 
                      ? 'bg-blue-50 border-blue-600 text-blue-700' 
                      : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {o === 'IMPORT' ? '輸入' : '國產'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">風險分級 (Risk Class)</label>
            <div className="flex gap-2">
              {['CLASS_1', 'CLASS_2', 'CLASS_3'].map(r => (
                <button
                  key={r}
                  onClick={() => updateFact('risk', r)}
                  className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                    fact.risk === r 
                      ? 'bg-blue-50 border-blue-600 text-blue-700' 
                      : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {r.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {!fact.path && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">變更項目 (Change Item)</label>
              <select
                value={fact.change_item || ''}
                onChange={(e) => updateFact('change_item', e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-200 text-gray-700 bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                {changeItems.map(item => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">特殊流程 (Specific Path)</label>
            <select
              value={fact.path || ''}
              onChange={(e) => updateFact('path', e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 text-gray-700 bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
              {paths.map(p => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-xs">
             <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={!!fact.is_rezoning} 
                  onChange={(e) => updateFact('is_rezoning', e.target.checked)}
                  className="rounded text-blue-600"
                />
                門牌整編
             </label>
             <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={!!fact.is_china_origin} 
                  onChange={(e) => updateFact('is_china_origin', e.target.checked)}
                  className="rounded text-blue-600"
                />
                中國產地
             </label>
             <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={!!fact.is_move} 
                  onChange={(e) => updateFact('is_move', e.target.checked)}
                  className="rounded text-blue-600"
                />
                遷廠涉及機具移動
             </label>
          </div>
        </div>
      </section>

      {/* Results Panel */}
      <section className="bg-gray-50 p-6 rounded-2xl border border-gray-200 flex flex-col h-full min-h-[600px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            文件清單判定結果
          </h2>
          {result.matchedScenario && (
            <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-1 rounded uppercase font-bold tracking-widest">
              ID: {result.matchedScenario.id}
            </span>
          )}
        </div>

        {!result.matchedScenario ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
            <div className="bg-gray-100 p-4 rounded-full">
              <AlertCircle className="w-12 h-12 text-gray-400" />
            </div>
            <div>
              <p className="text-gray-900 font-medium text-lg">無匹配場景</p>
              <p className="text-gray-500 text-sm max-w-xs mx-auto">
                請調整條件設定，或前往邏輯管理頁面新增此情境的判定規則。
              </p>
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 space-y-6 overflow-y-auto pr-2"
          >
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-4">
              <p className="text-sm text-gray-500 mb-1">匹配場景：</p>
              <p className="text-lg font-bold text-gray-800">{result.matchedScenario.name}</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span> 
                ○ 應檢附文件 ({result.required.length})
              </h3>
              {result.required.map(docId => (
                <motion.div 
                  key={docId}
                  className="bg-white p-4 rounded-xl border-l-4 border-green-500 flex items-center gap-4 group hover:shadow-md transition-all shadow-sm"
                >
                  <span className="text-xs font-bold text-gray-400 w-8">{docId}</span>
                  <span className="text-gray-700 text-sm flex-1">{rules.base_docs[docId]}</span>
                </motion.div>
              ))}
            </div>

            {result.conditional.length > 0 && (
              <div className="space-y-3 pt-4">
                <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-400 rounded-full"></span> 
                  △ 視個案要求 ({result.conditional.length})
                </h3>
                {result.conditional.map(docId => (
                  <motion.div 
                    key={docId}
                    className="bg-white p-4 rounded-xl border-l-4 border-orange-400 flex items-center gap-4 shadow-sm opacity-90 group hover:opacity-100 transition-all"
                  >
                    <span className="text-xs font-bold text-gray-400 w-8">{docId}</span>
                    <span className="text-gray-700 text-sm flex-1">{rules.base_docs[docId]}</span>
                    <Info className="w-4 h-4 text-gray-300 group-hover:text-orange-400 transition-colors" />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </section>
    </div>
  );
};
