

interface CardProps {
    children: React.ReactNode;
    title?: string;
}

export function Card({ children, title }: CardProps) {
    return (
        <div className="card">
            {title && <h2>{title}</h2>}
            {children}
        </div>
    );
}
