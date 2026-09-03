import React from 'react';
import { TabTemplate } from "./TabTemplate";
import { TAB_CONFIGS } from "../tabConfigs";
import type { Answers } from '../types';
import type { TabConfig } from './TabTemplate';
import { RoadMapResults } from "../result_components/RoadMapResults";

interface RevenueAccelerationTabProps {
  isGenerated: boolean;
  onGenerate: (answers: Answers) => void;
}

export const RevenueAccelerationTab = (props: RevenueAccelerationTabProps) => {
  return (
    <TabTemplate 
      config={TAB_CONFIGS.revenue_acceleration as TabConfig}
      isGenerated={props.isGenerated}
      onGenerate={props.onGenerate}
      renderResults={() => (
        <RoadMapResults />
      )}
    />
  );
};
