import './Button.css';
export interface ButtonProps {
    label: string;
    variant: 'primary' | 'secondary';
    disabled: boolean;
    onClick: () => void;
}

function Button({ label, variant, disabled, onClick }: ButtonProps) {
    return (
        <button
            className={`button button-${variant}`}
            disabled={disabled}
            onClick={onClick}
        >
            {label}
        </button>
    );
}

export default Button;
