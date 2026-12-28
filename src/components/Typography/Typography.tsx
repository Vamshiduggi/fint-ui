import './Typography.css';
import type { CSSProperties, ReactNode } from 'react';
export type TypographicVariant = "heading" | "paragraph" | "caption";

export type TypographicSize = "small" | "large" | "medium" | "xlarge";

export type TypogrphicWeight = "regular" | "bold" | "semibold" | "standard";

export interface TypographicProps {
    variants: TypographicVariant;
    size?: TypographicSize;
    weight?: TypogrphicWeight;
    children: ReactNode;
    className?: string;
    style: CSSProperties;
}

function Typography({ variants, size = 'medium', weight = 'regular', children, className = '', style }: TypographicProps) {
    const Tag = variants === 'heading' ? 'h2' : variants === 'paragraph' ? 'p' : 'span';
    return (<div>
        <Tag className={`typography typography-${variants} typography-${weight} typography-${size} ${className}`}
            style={style}>
            {children}
        </Tag>
    </div>);
}
export default Typography;