import React from 'react';
import { TabTemplate } from "./TabTemplate";
import { TAB_CONFIGS } from "../tabConfigs";
import type { Answers } from '../types';
import type { TabConfig } from './TabTemplate';
import { GrowthResults } from "../result_components/GrowthResults";

interface GrowthPlanTabProps {
  isGenerated: boolean;
  onGenerate: (answers: Answers) => void;
}

export const GrowthPlanTab = (props: GrowthPlanTabProps) => {
  return (
    <TabTemplate 
      config={TAB_CONFIGS.growth_plan as TabConfig}
      isGenerated={props.isGenerated}
      onGenerate={props.onGenerate}
      renderResults={() => (
        <GrowthResults />
      )}
    />
  );
};
