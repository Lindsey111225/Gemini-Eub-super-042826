
export interface MDRules {
  version: string;
  law_reference: string;
  description: string;
  base_docs: Record<string, string>;
  scenarios: Scenario[];
}

export interface Scenario {
  id: string;
  name: string;
  conditions: Record<string, any>;
  req: string[]; // Required documents (O)
  cond: string[]; // Conditional documents (Delta)
}

export interface ApplicationFact {
  origin?: 'IMPORT' | 'DOMESTIC';
  risk?: 'CLASS_1' | 'CLASS_2' | 'CLASS_3';
  type?: 'STANDARD' | 'SIMPLIFIED';
  change_item?: string;
  path?: string;
  [key: string]: any;
}

export interface RuleEngineResult {
  required: string[];
  conditional: string[];
  matchedScenario?: Scenario;
}
