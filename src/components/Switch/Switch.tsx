
import './Switch.css';

export interface SwitchProps {
    label: string;
    checked: boolean;
    disabled: boolean;
    onChange: (checked: boolean) => void;
}

function Switch({
    label,
    checked,
    disabled,
    onChange
}: SwitchProps) {
    return (
        <label className={`switch-container ${disabled ? 'switch-disabled' : ''}`}>
            <span className="switch-label">{label}</span>

            <input
                type="checkbox"
                className="switch-input"
                checked={checked}
                disabled={disabled}
                onChange={(e) => onChange(e.target.checked)}
            />

            <span className="switch-slider"></span>
        </label>
    );
}

export default Switch;
