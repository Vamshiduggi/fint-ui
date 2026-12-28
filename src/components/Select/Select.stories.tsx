import type { Meta, StoryObj } from "@storybook/react-vite";
import SelectDropdown from "./SelectDropdown";

const meta: Meta<typeof SelectDropdown> = {
    title: 'Components/Select',
    component: SelectDropdown,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: 'Technology',
        placeholder: 'select a technology',
        options: [
            { label: 'React', value: 'react' },
            { label: 'TypeScript', value: 'typescript' },
            { label: 'Next.js', value: 'nexjs' },
        ],
        selecttedValues: '',
        disabled: false,
        onChange: (value) => console.log("Selected value :", value),
    }
};

export const Disabled: Story = {
    args: {
        label: 'Technology',
        placeholder: 'select a technology',
        options: [
            { label: 'React', value: 'react' },
            { label: 'TypeScript', value: 'typescript' },
            { label: 'Next.js', value: 'nexjs' },
        ],
        selecttedValues: '',
        disabled: true,
        onChange: (value) => console.log("Selecte :", value),
    }
};

export const Selected: Story = {
    args: {
        label: 'Technology',
        placeholder: 'select a technology',
        options: [
            { label: 'React', value: 'react' },
            { label: 'TypeScript', value: 'typescript' },
            { label: 'Next.js', value: 'nexjs' },
        ],
        selecttedValues: 'react',
        disabled: false,
        onChange: (value) => console.log("Selecte :", value),
    }
};

export const EmptyOptions: Story = {
    args: {
        label: 'Technology',
        placeholder: 'no options',
        options: [],
        selecttedValues: '',
        disabled: false,
        onChange: (value) => console.log("Selecte :", value),
    }
};