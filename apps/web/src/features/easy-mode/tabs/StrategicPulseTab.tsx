import React from 'react';
import { StrategicPulseResults } from "../result_components/StrategicPulseResults";
import { TabTemplate } from "./TabTemplate";
import { TAB_CONFIGS } from "../tabConfigs";
import type { Answers } from '../types';
import type { TabConfig } from './TabTemplate';

interface StrategicPulseTabProps {
  isGenerated: boolean;
  onGenerate: (answers: Answers) => void;
  incomeProjection: unknown[];
  activeScenario: "optimistic" | "pessimistic";
  setActiveScenario: (val: "optimistic" | "pessimistic") => void;
  scenarios: unknown;
  uvpData: unknown[];
  checklistStep: "setup" | "marketing" | "launch";
  setChecklistStep: (val: "setup" | "marketing" | "launch") => void;
  completedItems: Record<string, boolean>;
  toggleItem: (id: string) => void;
  isActivating: boolean;
  handleActivate: () => void;
  checklistData: unknown;
  answers: Answers | null;
}

export const StrategicPulseTab = (props: StrategicPulseTabProps) => {
  return (
    <TabTemplate 
      config={TAB_CONFIGS.strategic_pulse as TabConfig}
      isGenerated={props.isGenerated}
      onGenerate={props.onGenerate}
      renderResults={() => (
        <StrategicPulseResults />
      )}
    />
  );
};
