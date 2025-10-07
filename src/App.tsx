import axios from 'axios';
import React from 'react';
import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import styled from 'styled-components';
import './App.css';
import ShadcnUIExample from './components/examples/ShadcnUIExample';
import { Button } from './components/ui/button';
import './globals.css';

// Define types
interface TodoData {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

// Styled components example
const StyledContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

// Home component
const Home: React.FC = () => {
    const [data, setData] = React.useState<string>('');
    const [count, setCount] = React.useState<number>(0);

    const fetchData = async (): Promise<void> => {
        try {
            // Example API call with Axios
            const response = await axios.get<TodoData>('https://jsonplaceholder.typicode.com/todos/1');
            setData(JSON.stringify(response.data));
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    return (
        <div style={{ padding: '32px', fontFamily: 'Arial, sans-serif' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px', color: '#333' }}>
                React App with TypeScript and Libraries
            </h1>

            <section style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '16px' }}>Counter Example</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Button onClick={() => setCount(count - 1)} variant="outline">-</Button>
                    <span style={{ fontSize: '1.125rem' }}>{count}</span>
                    <Button onClick={() => setCount(count + 1)}>+</Button>
                </div>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Axios Example</h2>
                <Button onClick={fetchData} variant="secondary" className="mb-2">Fetch Data</Button>
                {data && (
                    <div className="p-4 bg-muted rounded-md">
                        <pre>{data}</pre>
                    </div>
                )}
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Styled Components Example</h2>
                <StyledContainer className="bg-accent p-4 rounded-md">
                    <p>This container is styled with styled-components</p>
                </StyledContainer>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4">shadcn UI Button Examples</h2>
                <div className="flex flex-wrap gap-2">
                    <Button variant="default">Default</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                </div>
            </section>

            <section>
                <h2 className="text-xl font-semibold mb-4">React Router Example</h2>
                <nav className="flex gap-4">
                    <Link to="/" className="text-blue-500 hover:underline">Home</Link>
                    <Link to="/about" className="text-blue-500 hover:underline">About</Link>
                    <Link to="/ui-examples" className="text-blue-500 hover:underline">UI Components</Link>
                </nav>
            </section>
        </div>
    );
};

// About component
const About: React.FC = () => {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">About Page</h1>
            <p className="mb-4">This is the about page demonstrating React Router.</p>
            <Link to="/" className="text-blue-500 hover:underline">Go back home</Link>
        </div>
    );
};

// Simple Test Component
const SimpleTest: React.FC = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Test Page - React is Working!</h1>
            <p>If you can see this, React is rendering correctly.</p>
            <button onClick={() => alert('Button clicked!')}>Click Me</button>
        </div>
    );
};

// App component
const App: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/test" element={<SimpleTest />} />
                <Route path="/about" element={<About />} />
                <Route path="/ui-examples" element={<ShadcnUIExample />} />
            </Routes>
        </Router>
    );
};

export default App;