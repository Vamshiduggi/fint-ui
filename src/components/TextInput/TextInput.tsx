import './TextInput.css'
export interface TextInputProps {
    label: string;
    placeholder: string;
    value: string;
    disabled: boolean;
    onChange: (value: string) => void;
}

function TextInput({ label, placeholder, value, disabled, onChange }: TextInputProps) {
    return (
        <div className="text-input-container">
            <label className="text-input-label">{label}</label>

            <input
                className="text-input"
                type="text"
                placeholder={placeholder}
                value={value}
                disabled={disabled}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}

export default TextInput;