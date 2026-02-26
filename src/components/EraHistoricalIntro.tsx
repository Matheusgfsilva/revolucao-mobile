import { ReactNode } from 'react';
import { Card } from './Card';

interface EraHistoricalIntroProps {
    title: string;
    years: string;
    description: ReactNode;
    images: { src: string; caption: string; style?: React.CSSProperties }[];
    onStart: () => void;
    onExit?: () => void;
}

export function EraHistoricalIntro({ title, years, description, images, onStart, onExit }: EraHistoricalIntroProps) {
    return (
        <div className="screen center-content">
            {onExit && (
                <button
                    style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }}
                    className="btn-outline"
                    onClick={onExit}
                >
                    Sair
                </button>
            )}
            <Card title="">
                <div className="historical-intro">
                    <h2 className="intro-title" style={{ marginBottom: '0.5rem', color: 'var(--accent)' }}>{title}</h2>
                    <h3 className="intro-years" style={{ marginBottom: '1.5rem', opacity: 0.8 }}>{years}</h3>

                    <div className="intro-description">
                        {description}
                    </div>

                    {images && images.length > 0 && (
                        <div className="historical-images-grid">
                            {images.map((img, index) => (
                                <div key={index} className="historical-image-card">
                                    <img src={img.src} alt={img.caption} style={img.style} />
                                    <p className="image-caption">{img.caption}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    <button onClick={onStart} className="btn-accent" style={{ width: '100%', padding: '1rem', marginTop: '2rem', fontSize: '1.1rem' }}>
                        Começar Desafio
                    </button>
                </div>
            </Card>
        </div>
    );
}
