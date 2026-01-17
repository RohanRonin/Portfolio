import React from 'react';

export interface HistoryItem {
    id: number;
    date: Date;
    command: string;
    output: React.ReactNode | string;
}

export interface CommandContext {
    setTheme: (theme: string) => void;
}

export interface Command {
    description: string;
    usage?: string;
    action: (args: string[], context: CommandContext) => Promise<React.ReactNode | string> | React.ReactNode | string;
}
