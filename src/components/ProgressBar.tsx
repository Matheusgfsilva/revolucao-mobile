

interface ProgressBarProps {
    progress: number; // 0 to 100
    color?: string;
}

export function ProgressBar({ progress, color }: ProgressBarProps) {
    return (
        <div className="progress-container">
            <div
                className="progress-bar"
                style={{ width: `${Math.min(Math.max(progress, 0), 100)}%`, backgroundColor: color }}
            />
        </div>
    );
}
