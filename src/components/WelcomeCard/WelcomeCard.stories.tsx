
import type { Meta, StoryObj } from '@storybook/react-vite';
import WelcomeCard from './WelcomeCard';

const meta: Meta<typeof WelcomeCard> = {
    title: 'Components/WelcomeCard/WelcomeCard',
    component: WelcomeCard,
};

export default meta;

type Story = StoryObj<typeof WelcomeCard>;

export const Default: Story = {};
