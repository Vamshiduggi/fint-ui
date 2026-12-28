import type { Meta, StoryObj } from "@storybook/react-vite";
import Checkbox from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
    title: 'Components/Checkbox/Checkbox',
    component: Checkbox,

    argTypes: {
        label: {
            control: 'text'
        },
        checked: {
            control: 'boolean'
        },
        disabled: {
            control: 'boolean'
        },
        onChange: {
            control: false
        }
    }
}

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: 'React',
        checked: false,
        disabled: false,
        onChange: () => { }
    }
}

export const Checked: Story = {
    args: {
        label: 'TypeScript',
        checked: true,
        disabled: false,
        onChange: () => { }
    }
}

export const Disabled: Story = {
    args: {
        label: 'JavaScript',
        checked: false,
        disabled: true,
        onChange: () => { }
    }
}

export const DisabledChecked: Story = {
    args: {
        label: 'Next.js',
        checked: true,
        disabled: true,
        onChange: () => { }
    }
}