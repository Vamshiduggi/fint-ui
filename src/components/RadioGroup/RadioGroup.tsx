
import { useId } from 'react';
import './RadioGroup.css';

export interface RadioOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export interface RadioGroupProps {
    label: string;
    options: RadioOption[];
    value: string;
    disabled: boolean;
    onChange: (value: string) => void;
}

function RadioGroup({ label, options, value, disabled, onChange }: RadioGroupProps) {

    const groupId = useId();

    return (
        <fieldset className="radio-group" disabled={disabled}>
            <legend className="radio-group-label">
                {label}
            </legend>

            {options.length === 0 ? (
                <p className="radio-group-empty">
                    No options available.
                </p>
            ) : (
                options.map((option) => (
                    <label
                        key={option.value}
                        className={`radio-option ${option.disabled ? 'radio-option-disabled' : ''}`}
                        htmlFor={`${groupId}-${option.value}`}
                    >
                        <input
                            id={`${groupId}-${option.value}`}
                            type="radio"
                            name={groupId}
                            value={option.value}
                            checked={value === option.value}
                            disabled={option.disabled}
                            onChange={() => onChange(option.value)}
                        />

                        <span>{option.label}</span>
                    </label>
                ))
            )}
        </fieldset>
    );
}

export default RadioGroup;
