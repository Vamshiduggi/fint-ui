import type { Meta, StoryObj } from "@storybook/react-vite";
import Card from "./Card";

const meta: Meta<typeof Card> = {
    title: 'Components/Card',
    component: Card,
}
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS3s2boyvaKZ5CYIyOVrMoFmzOoRAjjUZipJmrdiVl_g&s=10',
        title: 'Ram Charan',
        description: 'Indian actor',

    }
};

export const Footer: Story = {
    args: {
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS3s2boyvaKZ5CYIyOVrMoFmzOoRAjjUZipJmrdiVl_g&s=10',
        title: 'Ram Charan',
        description: 'Indian actor',
        footer: <button>View Profile</button>,

    }
};

export const Children: Story = {
    args: {
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS3s2boyvaKZ5CYIyOVrMoFmzOoRAjjUZipJmrdiVl_g&s=10',
        title: 'Ram Charan',
        description: 'Indian actor',
        children: (
            <div>
                <p>Know for his performance in India.</p>
                <button>Explore now</button>
            </div>
        )

    }
};