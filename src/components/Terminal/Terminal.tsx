import React, { useState, useEffect } from 'react';
import Output from '../Output/Output';
import InputArea from '../InputArea/InputArea';
import { useHistory } from '../../hooks/useHistory';
import { useTheme } from '../../hooks/useTheme';
import commands from '../../utils/commands';

const Terminal: React.FC = () => {
    const {
        history,
        pushToHistory,
        pushToCommandHistory,
        clearHistory,
        getCommandFromHistory,
        currentHistoryCommand,
    } = useHistory();

    const { setTheme } = useTheme();

    const [command, setCommand] = useState<string>('');

    useEffect(() => {
        if (currentHistoryCommand !== undefined) {
            setCommand(currentHistoryCommand);
        }
    }, [currentHistoryCommand]);

    const handleCommand = async (cmdInput: string) => {
        if (!cmdInput) {
            pushToHistory('', '');
            return;
        }

        const trimmedCmd = cmdInput.trim();
        pushToCommandHistory(trimmedCmd);

        const [cmdName, ...args] = trimmedCmd.split(/\s+/);

        if (cmdName === 'clear') {
            clearHistory();
            setCommand('');
            return;
        }

        const commandDef = commands[cmdName];
        if (commandDef) {
            try {
                const output = await commandDef.action(args, { setTheme });
                pushToHistory(trimmedCmd, output);
            } catch (error) {
                pushToHistory(trimmedCmd, `Error executing command: ${error}`);
            }
        } else {
            pushToHistory(trimmedCmd, `Command not found: ${cmdName}. Type 'help' for available commands.`);
        }

        setCommand('');
    };

    return (
        <div className="terminal" style={{ paddingBottom: '20px' }}>
            <Output history={history} />
            <InputArea
                command={command}
                setCommand={setCommand}
                onSubmit={handleCommand}
                onHistory={getCommandFromHistory}
            />
        </div>
    );
};

export default Terminal;
