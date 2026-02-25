import React from 'react';
import {
    IconNokia, IconWhatsApp, IconTwitter, IconGemini, IconModernPhone, IconRetroInsta
} from './FloatingIcons';

export function AnimatedBackground() {
    return (
        <>
            <div className="global-bg-gradient" />
            <div className="map-bg-elements">
                <div className="map-bg-icon" style={{ top: '15%', left: '8%', '--float-duration': '8s' } as React.CSSProperties}>
                    <IconNokia />
                </div>
                <div className="map-bg-icon" style={{ top: '65%', left: '85%', '--float-duration': '12s' } as React.CSSProperties}>
                    <IconWhatsApp />
                </div>
                <div className="map-bg-icon" style={{ top: '75%', left: '15%', '--float-duration': '20s' } as React.CSSProperties}>
                    <IconTwitter />
                </div>
                <div className="map-bg-icon" style={{ top: '25%', left: '80%', '--float-duration': '15s' } as React.CSSProperties}>
                    <IconGemini />
                </div>
                <div className="map-bg-icon" style={{ top: '45%', left: '5%', '--float-duration': '18s' } as React.CSSProperties}>
                    <IconRetroInsta />
                </div>
                <div className="map-bg-icon" style={{ top: '85%', left: '60%', '--float-duration': '14s' } as React.CSSProperties}>
                    <IconModernPhone />
                </div>
            </div>
        </>
    );
}
