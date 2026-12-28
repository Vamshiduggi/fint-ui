
import type { Meta, StoryObj } from '@storybook/react-vite';
import Textarea from './TextArea';

const meta: Meta<typeof Textarea> = {
    title: 'Components/Textarea',
    component: Textarea,
    argTypes: {
        onChange: { action: 'text changed' },
        value: {
            control: 'text',
        }
    },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: 'Description',
        placeholder: 'Enter your description...',
        value: '',
        rows: 4,
        disabled: false,
    },
};

export const WithText: Story = {
    args: {
        label: 'Comments',
        placeholder: 'Enter comments...',
        value: 'This is an example comment.',
        rows: 4,
        disabled: false,
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled Textarea',
        placeholder: 'You cannot edit this field',
        value: '',
        rows: 4,
        disabled: true,
    },
};
