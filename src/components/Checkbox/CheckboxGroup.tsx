import { useState } from "react";
import Checkbox from "./Checkbox";

function CheckboxGroup() {
    const [selected, setSelected] = useState<string[]>([]);
    const options = ['React', 'TypeScript', 'JavaScript', 'Next.js'];
    const handleChange = (option: string, checked: boolean) => {
        setSelected((previous) => {
            if (checked) {
                return [...previous, option];
            }
            return previous.filter((item) => item !== option);
        });
    }
    return (
        <div>
            <h1>Technology Selection:</h1>
            {options.map((option) => (
                <div key={option}>
                    <Checkbox
                        label={option}
                        checked={selected.includes(option)}
                        disabled={false}
                        onChange={(checked) => handleChange(option, checked)}
                    />
                </div>
            ))}
            <h3>Selected values:</h3>
            <p>{selected.join(", ")}</p>
        </div>
    );
}
export default CheckboxGroup;