import type { Meta, StoryObj } from '@storybook/react-vite';
import Typography from './Typography';

const meta: Meta<typeof Typography> = {
    title: 'Components/Typography',
    component: Typography,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Heading: Story = {
    args: {
        variants: 'heading',
        size: 'xlarge',
        weight: 'bold',
        children: 'Welcome to Fint UI',
    },
};

export const Paragraph: Story = {
    args: {
        variants: 'paragraph',
        size: 'medium',
        weight: 'standard',
        children: 'Typography provides consistent text styling across applications.',
    },
};

export const Caption: Story = {
    args: {
        variants: 'caption',
        size: 'small',
        weight: 'standard',
        children: 'Last updated today',
    },
};