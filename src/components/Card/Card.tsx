import type { ReactNode } from "react";
import './Card.css';
export interface CardProps {
    title: string;
    description: string;
    image?: string;
    footer?: ReactNode;
    children?: ReactNode;
}

function Card({ title, description, image, footer, children }: CardProps) {
    return (
        <div className="card">
            {image && <img src={image} alt={title} />}
            <h3>{title}</h3>
            <p>{description}</p>
            {footer && <footer>{footer}</footer>}
            {children}

        </div>
    );
}
export default Card;