
import './Textarea.css';

export interface TextareaProps {
    label: string;
    placeholder: string;
    value: string;
    rows: number;
    disabled: boolean;
    onChange: (value: string) => void;
}

function Textarea({
    label,
    placeholder,
    value,
    rows,
    disabled,
    onChange
}: TextareaProps) {
    return (
        <div className="textarea-container">
            <label className="textarea-label">
                {label}
            </label>

            <textarea
                className="textarea"
                placeholder={placeholder}
                value={value}
                rows={rows}
                disabled={disabled}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}

export default Textarea;
