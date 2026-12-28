
export interface SelectOption {
    label: string;
    value: string;
}

export interface SelectProps {
    label: string;
    placeholder: string;
    options: SelectOption[];
    selecttedValues: string;
    disabled: boolean;
    onChange: (value: string) => void;

}

export default function SelectDropdown({ label, placeholder, options, selecttedValues, disabled, onChange }: SelectProps) {
    return (
        <div>
            <label htmlFor="">{label}:</label>
            <select value={selecttedValues} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
                <option value="" disabled>{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}