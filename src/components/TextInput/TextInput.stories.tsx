
import type { Meta, StoryObj } from '@storybook/react-vite';
import TextInput from './TextInput';
import { useArgs } from 'storybook/internal/preview-api';

const meta: Meta<typeof TextInput> = {
    title: 'Components/TextInput/TextInput',
    component: TextInput,

    argTypes: {
        label: {
            control: 'text'
        },
        placeholder: {
            control: 'text'
        },
        value: {
            control: 'text'
        },
        disabled: {
            control: 'boolean'
        },
        onChange: {
            control: false
        }
    }
};

export default meta;

type Story = StoryObj<typeof TextInput>;

export const Default: Story = {
    args: {
        label: '',
        placeholder: 'Enter text',
        value: '',
        disabled: false,
        onChange: () => { },
    },
};

export const WithLabelAndPlaceholder: Story = {
    args: {
        label: 'Full Name',
        placeholder: 'Enter your full name',
        value: '',
        disabled: false,
        onChange: () => { },
    },
};

export const Disabled: Story = {
    args: {
        label: 'Email',
        placeholder: 'Enter your email',
        value: '',
        disabled: true,
        onChange: () => { },
    },
};

export const WithExistingValue: Story = {
    args: {
        label: 'Username',
        placeholder: 'Enter username',
        value: 'vamshi123',
        disabled: false,
        onChange: () => { },
    },
};



export const Interactive: Story = {
    render: function Render() {
        const [
            { label, placeholder, value, disabled },
            updateArgs,
        ] = useArgs();

        return (
            <TextInput
                label={label}
                placeholder={placeholder}
                value={value}
                disabled={disabled}
                onChange={(newValue) =>
                    updateArgs({ value: newValue })
                }
            />
        );
    },

    args: {
        label: 'Interactive TextInput',
        placeholder: 'Start typing...',
        value: '',
        disabled: false,
    },
};
