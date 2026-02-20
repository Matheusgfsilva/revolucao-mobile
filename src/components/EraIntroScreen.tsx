import { ReactNode } from 'react';
import { Card } from './Card';

interface EraIntroScreenProps {
    title: string;
    description: ReactNode;
    onStart: () => void;
}

export function EraIntroScreen({ title, description, onStart }: EraIntroScreenProps) {
    return (
        <div className="screen center-content">
            <Card title={title}>
                <div style={{ textAlign: 'left', marginBottom: '2rem', lineHeight: '1.6' }}>
                    {description}
                </div>
                <button onClick={onStart} className="btn-accent" style={{ width: '100%', padding: '1rem' }}>
                    Começar Desafio
                </button>
            </Card>
        </div>
    );
}
