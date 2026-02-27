import { Card } from './Card';
import React from 'react';

interface StandardIntroCardProps {
    title: string;
    children: React.ReactNode;
}

export function StandardIntroCard({ title, children }: StandardIntroCardProps) {
    return (
        <div style={{ maxWidth: '500px', width: '100%', margin: '0 auto' }}>
            <Card title={title}>
                {children}
            </Card>
        </div>
    );
}
