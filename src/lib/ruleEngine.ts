import { MDRules, ApplicationFact, RuleEngineResult } from './types';

export function calculateDocuments(rules: MDRules, fact: ApplicationFact): RuleEngineResult {
  const result: RuleEngineResult = {
    required: [],
    conditional: [],
  };

  // Find the first matching scenario
  const matchedScenario = rules.scenarios.find(scenario => {
    return Object.entries(scenario.conditions).every(([key, value]) => {
      return fact[key] === value;
    });
  });

  if (matchedScenario) {
    result.required = [...matchedScenario.req];
    result.conditional = [...matchedScenario.cond];
    result.matchedScenario = matchedScenario;
  }

  // Handle common edge cases/attributes if logic allows (extensible)
  // For example: is_china_origin -> D15
  if (fact.is_china_origin && !result.required.includes('D15')) {
    result.required.push('D15');
  }

  return result;
}
