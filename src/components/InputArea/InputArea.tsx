import React, { useEffect, useRef } from 'react';

interface InputAreaProps {
    command: string;
    setCommand: (value: string) => void;
    onSubmit: (command: string) => void;
    onHistory: (direction: 'up' | 'down') => void;
    promptLabel?: string;
}

const InputArea: React.FC<InputAreaProps> = ({
    command,
    setCommand,
    onSubmit,
    onHistory,
    promptLabel = 'visitor@rohan.me:~$',
}) => {
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Keep focus on input
        const handleFocus = () => inputRef.current?.focus();
        window.addEventListener('click', handleFocus);
        return () => window.removeEventListener('click', handleFocus);
    }, []);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            onSubmit(command);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            onHistory('up');
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            onHistory('down');
        }
    };

    return (
        <div className="input-area" style={{ display: 'flex', alignItems: 'center' }}>
            <span className="prompt" style={{ color: 'var(--prompt-color)', marginRight: '8px' }}>
                {promptLabel}
            </span>
            <input
                ref={inputRef}
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={handleKeyDown}
                className="terminal-input"
                autoFocus
                style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: 'var(--text-color)',
                    fontFamily: 'inherit',
                    fontSize: 'inherit',
                    flex: 1,
                    outline: 'none',
                    caretColor: 'var(--text-color)',
                }}
                autoComplete="off"
                spellCheck="false"
            />
        </div>
    );
};

export default InputArea;
