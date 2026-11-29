import React from 'react';
import { DraftProjectName } from '@/components/chat/DraftProjectName';
import { BRAND } from '@/lib/brand';

const renderProjectTitle = (title: string, projectLabel: string | null): React.ReactNode => {
    if (!projectLabel) return title;
    const projectIndex = title.indexOf(projectLabel);
    if (projectIndex === -1) return title;

    return (
        <>
            {title.slice(0, projectIndex)}
            <DraftProjectName label={projectLabel} />
            {title.slice(projectIndex + projectLabel.length)}
        </>
    );
};

export const renderDraftTitle = (title: string, projectLabel: string | null): React.ReactNode => (
    <>
        <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.45em] text-muted-foreground">
            {BRAND.name}
        </span>
        {renderProjectTitle(title, projectLabel)}
        <span className="mx-auto mt-3 block max-w-lg text-sm font-normal leading-relaxed tracking-normal text-muted-foreground">
            The engineering intelligence by <span className="font-medium text-foreground">{BRAND.credit}</span>
            {' '}— it plans, builds, reviews and ships, while you keep control.
        </span>
    </>
);
