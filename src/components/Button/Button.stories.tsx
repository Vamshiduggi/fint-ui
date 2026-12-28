
import type { Meta, StoryObj } from '@storybook/react-vite';
import Button from './Button';

const meta: Meta<typeof Button> = {
    title: 'Components/Button/Button',
    component: Button,

    argTypes: {
        label: {
            control: 'text',
        },
        variant: {
            control: 'select',
            options: ['primary', 'secondary'],
        },
        disabled: {
            control: 'boolean',
        },
        onClick: {
            control: false,
        },
    },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
    args: {
        label: 'Primary Button',
        variant: 'primary',
        disabled: false,
        onClick: () => alert('Primary button clicked!'),
    },
};

export const Secondary: Story = {
    args: {
        label: 'Secondary Button',
        variant: 'secondary',
        disabled: false,
        onClick: () => alert('Secondary button clicked!'),
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled Button',
        variant: 'primary',
        disabled: true,
        onClick: () => alert('This should not appear!'),
    },
};
