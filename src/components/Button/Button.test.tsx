import React from 'react';
import { render } from '@testing-library/react';
import { fireEvent } from '@testing-library/dom';
import Button from './Button';

describe('Button', () => {
    it('renders children correctly', () => {
        const { getByText } = render(<Button>Click Me</Button>);
        expect(getByText('Click Me')).toBeInTheDocument();
    });

    it('passes props to the button element', () => {
        const { getByRole } = render(<Button type="submit">Submit</Button>);
        const button = getByRole('button');
        expect(button).toHaveAttribute('type', 'submit');
    });

    it('calls onClick handler when clicked', () => {
        const handleClick = jest.fn();
        const { getByRole } = render(<Button onClick={handleClick}>Click</Button>);
        fireEvent.click(getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('applies className "button"', () => {
        const { getByRole } = render(<Button>Test</Button>);
        expect(getByRole('button')).toHaveClass('button');
    });

    it('is disabled when disabled prop is true', () => {
        const { getByRole } = render(<Button disabled>Disabled</Button>);
        expect(getByRole('button')).toBeDisabled();
    });
});

// We recommend installing an extension to run jest tests.