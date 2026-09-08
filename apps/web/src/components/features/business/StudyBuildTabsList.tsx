import React from 'react';

import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export type StudyBuildTabItem = {
  value: string;
  label: React.ReactNode;
  icon: React.ElementType;
  meta?: React.ReactNode;
  indicator?: React.ReactNode;
};

export function StudyBuildTabsList({
  items,
  className,
}: {
  items: StudyBuildTabItem[];
  className?: string;
}) {
  return (
    <TabsList
      className={cn(
        'flex h-auto w-full max-w-full justify-start gap-4 overflow-x-auto rounded-none border-0 bg-transparent px-0 pt-2 pb-1 scrollbar-none sm:gap-6',
        className,
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <TabsTrigger
            key={item.value}
            value={item.value}
            className={cn(
              'relative flex h-auto shrink-0 items-center gap-2 rounded-none border-0 px-0 pb-3 text-[11px] font-bold whitespace-nowrap text-muted-foreground shadow-none transition-all hover:bg-transparent hover:text-foreground sm:text-sm',
              'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-sky-500 after:opacity-0 after:transition-opacity',
              'data-[state=active]:bg-transparent data-[state=active]:font-extrabold data-[state=active]:text-sky-600 data-[state=active]:shadow-none dark:data-[state=active]:text-sky-400 data-[state=active]:after:opacity-100',
            )}
          >
            <span className="flex items-center gap-2">
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
              {item.meta ? <span className="text-[10px] font-semibold opacity-70">{item.meta}</span> : null}
              {item.indicator}
            </span>
          </TabsTrigger>
        );
      })}
    </TabsList>
  );
}

export function StudyBuildStepNav({
  items,
  activeValue,
  onSelect,
  className,
}: {
  items: StudyBuildTabItem[];
  activeValue: string;
  onSelect: (value: string) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={cn(
        'flex w-full max-w-full gap-4 overflow-x-auto pt-2 pb-1 scrollbar-none sm:gap-6',
        className,
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = item.value === activeValue;

        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(item.value)}
            className={cn(
              'relative flex h-auto shrink-0 cursor-pointer items-center gap-2 border-0 px-0 pb-3 text-[11px] font-bold whitespace-nowrap text-muted-foreground transition-all hover:text-foreground sm:text-sm',
              'after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-sky-500 after:opacity-0 after:transition-opacity',
              isActive && 'font-extrabold text-sky-600 after:opacity-100 dark:text-sky-400',
            )}
          >
            <span className="flex items-center gap-2">
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
              {item.meta ? <span className="text-[10px] font-semibold opacity-70">{item.meta}</span> : null}
              {item.indicator}
            </span>
          </button>
        );
      })}
    </div>
  );
}
