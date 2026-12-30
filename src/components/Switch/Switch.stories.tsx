import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Switch from './Switch';

const meta: Meta<typeof Switch> = {
    title: 'Components/Switch',
    component: Switch,
    argTypes: {
        onChange: { action: 'switch changed' },
    },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: 'Enable notifications',
        checked: false,
        disabled: false,
    },
    render: (args) => {
        const [checked, setChecked] = useState(args.checked);

        return (
            <Switch
                {...args}
                checked={checked}
                onChange={(value) => {
                    setChecked(value);
                    args.onChange(value);
                }}
            />
        );
    },
};

export const Enabled: Story = {
    args: {
        label: 'Dark mode',
        checked: true,
        disabled: false,
    },
    render: (args) => {
        const [checked, setChecked] = useState(args.checked);

        return (
            <Switch
                {...args}
                checked={checked}
                onChange={(value) => {
                    setChecked(value);
                    args.onChange(value);
                }}
            />
        );
    }
};

export const Disabled: Story = {
    args: {
        label: 'Account setting',
        checked: false,
        disabled: true,
    },
};
