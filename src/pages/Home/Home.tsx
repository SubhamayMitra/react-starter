import React from 'react';
import './Home.module.scss';
import Button from '@/components/Button';

const Home: React.FC = () => {
    const handleClick = () => {
        alert('Button clicked!');
    };

    return (
        <div className='home-container'>
            <h1 className='home-title'>Welcome to the Home Page</h1>
            <h2 className='home-subtitle'>This is a simple subtitle</h2>
            <div className='home-content'>
                <p>This is some content for the home page.</p>
            </div>
            <Button onClick={handleClick}>Click Me</Button>
        </div>
    );
};

export default Home;