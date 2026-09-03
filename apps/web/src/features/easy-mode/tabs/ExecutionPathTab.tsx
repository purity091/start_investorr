import React from 'react';
import { TabTemplate } from "./TabTemplate";
import { TAB_CONFIGS } from "../tabConfigs";
import type { Answers } from '../types';
import type { TabConfig } from './TabTemplate';
import { ExecutionResults } from "../result_components/ExecutionResults";

interface ExecutionPathTabProps {
  isGenerated: boolean;
  onGenerate: (answers: Answers) => void;
  checklistStep: "setup" | "marketing" | "launch";
  setChecklistStep: (val: "setup" | "marketing" | "launch") => void;
  completedItems: Record<string, boolean>;
  toggleItem: (id: string) => void;
  isActivating: boolean;
  handleActivate: () => void;
  checklistData: unknown;
}

export const ExecutionPathTab = (props: ExecutionPathTabProps) => {
  return (
    <TabTemplate 
      config={TAB_CONFIGS.execution_path as TabConfig}
      isGenerated={props.isGenerated}
      onGenerate={props.onGenerate}
      renderResults={() => (
        <ExecutionResults />
      )}
    />
  );
};
