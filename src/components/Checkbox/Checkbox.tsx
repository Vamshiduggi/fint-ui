import './Checkbox.css';
export interface CheckboxProps {
    label: string;
    checked: boolean;
    disabled: boolean;
    onChange: (checked: boolean) => void;
}

function Checkbox({ label, checked, disabled, onChange }: CheckboxProps) {
    return (
        <div className="checkbox-container">
            <input
                id="checkbox"
                type="checkbox"
                checked={checked}
                disabled={disabled}
                onChange={(event) => onChange(event.target.checked)}
            />
            <label htmlFor="checkbox">
                {label}
            </label>
        </div>
    );
}
export default Checkbox;