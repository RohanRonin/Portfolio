import React from 'react';
import type { HistoryItem } from '../../utils/types';

interface OutputProps {
    history: HistoryItem[];
}

const Output: React.FC<OutputProps> = ({ history }) => {
    return (
        <div className="output-area">
            {history.map((item) => (
                <div key={item.id} className="history-item" style={{ marginBottom: '8px' }}>
                    <div className="command-line" style={{ display: 'flex' }}>
                        <span className="prompt" style={{ color: 'var(--prompt-color)', marginRight: '8px' }}>
                            visitor@rohan.me:~$
                        </span>
                        <span className="command">{item.command}</span>
                    </div>
                    <div className="output-content" style={{ whiteSpace: 'pre-wrap', marginTop: '4px' }}>
                        {item.output}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Output;
