import RadioGroup from "./RadioGroup";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta: Meta<typeof RadioGroup> = {
    title: 'Components/RadioGroup',
    component: RadioGroup,
    argTypes: {
        onChange: { action: 'selection changed' },
    },
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: 'Select  your payment method',
        options: [
            { label: 'Credit Card', value: 'Card' },
            { label: 'UPI', value: "upi" },
            { label: 'Net Banking', value: "netbanking" },
        ],
        value: "upi",
        disabled: false,
    },
    render: (args) => {
        const [selected, setSelected] = useState(args.value);
        return (
            <RadioGroup
                {...args}
                value={selected}
                onChange={(value) => {
                    setSelected(value);
                    args.onChange(value);
                }}
            />
        );
    }
}

export const Disabled: Story = {
    args: {
        label: 'Select your payment type',
        options: [
            { label: "Basic", value: "basic" },
            { label: "Premium", value: "premium" },
        ],
        value: "basic",
        disabled: true,
    },
}

export const WithDisabledOptions: Story = {
    args: {
        label: "Select your payment type",
        options: [
            { label: "Basic", value: 'basic' },
            { label: 'Premium', value: "premium" },
            { label: "Standard", value: "standard", disabled: true },
        ],
        value: "standard",
        disabled: true,
    }
}

export const Empty: Story = {
    args: {
        label: "No options",
        options: [],
        value: "",
        disabled: true
    }
}