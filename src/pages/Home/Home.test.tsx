import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Home from './Home';

describe('Home Page', () => {
    beforeEach(() => {
        jest.spyOn(window, 'alert').mockImplementation(() => {});
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('renders the main title', () => {
        render(<Home />);
        expect(screen.getByText('Welcome to the Home Page')).toBeInTheDocument();
    });

    it('renders the subtitle', () => {
        render(<Home />);
        expect(screen.getByText('This is a simple subtitle')).toBeInTheDocument();
    });

    it('renders the content paragraph', () => {
        render(<Home />);
        expect(screen.getByText('This is some content for the home page.')).toBeInTheDocument();
    });

    it('renders the Button component', () => {
        render(<Home />);
        expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });

    it('calls alert when the button is clicked', () => {
        render(<Home />);
        fireEvent.click(screen.getByRole('button', { name: /click me/i }));
        expect(window.alert).toHaveBeenCalledWith('Button clicked!');
    });
});