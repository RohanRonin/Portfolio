import { useState, useCallback } from 'react';
import type { HistoryItem } from '../utils/types';

export const useHistory = () => {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [commandHistory, setCommandHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState<number>(-1);

    const pushToHistory = useCallback((command: string, output: React.ReactNode | string) => {
        const newItem: HistoryItem = {
            id: Date.now(),
            date: new Date(),
            command,
            output,
        };
        setHistory((prev) => [...prev, newItem]);
    }, []);

    const pushToCommandHistory = useCallback((command: string) => {
        setCommandHistory((prev) => [command, ...prev]);
        setHistoryIndex(-1); // Reset index
    }, []);

    const clearHistory = useCallback(() => {
        setHistory([]);
    }, []);

    const getCommandFromHistory = useCallback((direction: 'up' | 'down') => {
        setHistoryIndex((prevIndex) => {
            let newIndex = prevIndex;
            if (direction === 'up') {
                newIndex = Math.min(prevIndex + 1, commandHistory.length - 1);
            } else {
                newIndex = Math.max(prevIndex - 1, -1);
            }
            return newIndex;
        });
    }, [commandHistory]);

    const currentHistoryCommand = historyIndex === -1 ? '' : commandHistory[historyIndex];

    return {
        history,
        pushToHistory,
        commandHistory,
        pushToCommandHistory,
        clearHistory,
        getCommandFromHistory,
        historyIndex,
        currentHistoryCommand
    };
};
