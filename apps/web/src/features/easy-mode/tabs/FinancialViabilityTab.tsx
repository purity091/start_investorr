import React from 'react';
import { TabTemplate } from "./TabTemplate";
import { TAB_CONFIGS } from "../tabConfigs";
import type { Answers } from '../types';
import type { TabConfig } from './TabTemplate';
import { FinancialResults } from "../result_components/FinancialResults";

interface FinancialViabilityTabProps {
  isGenerated: boolean;
  onGenerate: (answers: Answers) => void;
  incomeProjection: unknown[];
}

export const FinancialViabilityTab = (props: FinancialViabilityTabProps) => {
  return (
    <TabTemplate 
      config={TAB_CONFIGS.financial_viability as TabConfig}
      isGenerated={props.isGenerated}
      onGenerate={props.onGenerate}
      renderResults={() => (
        <FinancialResults />
      )}
    />
  );
};
