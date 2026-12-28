import './Badge.css';
export type BadgeVariant = 'Primary' | 'Success' | 'Warning' | 'Danger' | 'Neutral';

export interface BadgeProps {
    text: string;
    variants: BadgeVariant;
}

function Badge({ text, variants }: BadgeProps) {
    return (
        <div>
            <span className={`badge badge-${variants}`}>{text}</span>
        </div>
    );
}

export default Badge;