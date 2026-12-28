
import type { Meta, StoryObj } from '@storybook/react-vite';
import Badge from './Badge';

const meta: Meta<typeof Badge> = {
    title: 'Components/Badge',
    component: Badge,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        text: 'Primary',
        variants: 'Primary',
    },
};

export const Success: Story = {
    args: {
        text: 'Success',
        variants: 'Success',
    },
};

export const Warning: Story = {
    args: {
        text: 'Warning',
        variants: 'Warning',
    },
};

export const Danger: Story = {
    args: {
        text: 'Danger',
        variants: 'Danger',
    },
};

export const Neutral: Story = {
    args: {
        text: 'Neutral',
        variants: 'Neutral',
    },
};
