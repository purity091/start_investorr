import React from 'react';
import { TabTemplate } from "./TabTemplate";
import { TAB_CONFIGS } from "../tabConfigs";
import type { Answers } from '../types';
import type { TabConfig } from './TabTemplate';
import { FinalDecisionResults } from "../result_components/FinalDecisionResults";

interface FinalDecisionTabProps {
  isGenerated: boolean;
  onGenerate: (answers: Answers) => void;
}

export const FinalDecisionTab = (props: FinalDecisionTabProps) => {
  return (
    <TabTemplate 
      config={TAB_CONFIGS.final_decision as TabConfig}
      isGenerated={props.isGenerated}
      onGenerate={props.onGenerate}
      renderResults={() => (
        <FinalDecisionResults />
      )}
    />
  );
};
