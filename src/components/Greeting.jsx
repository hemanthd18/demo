import { useState, useEffect } from 'react';

const Greeting = () => {
    const [greeting, setGreeting] = useState('');
    const [name, setName] = useState(localStorage.getItem('userName') || 'User');
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 18) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');
    }, []);

    const handleNameChange = (e) => {
        setName(e.target.value);
        localStorage.setItem('userName', e.target.value);
    };

    return (
        <div className="glass-panel" style={{ textAlign: 'left' }}>
            <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 'bold' }}>
                {greeting}, <br />
                {isEditing ? (
                    <input
                        type="text"
                        value={name}
                        onChange={handleNameChange}
                        onBlur={() => setIsEditing(false)}
                        autoFocus
                        style={{
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '2px solid white',
                            color: 'white',
                            fontSize: '2.5rem',
                            outline: 'none',
                            width: '100%'
                        }}
                    />
                ) : (
                    <span
                        onClick={() => setIsEditing(true)}
                        style={{ cursor: 'pointer', borderBottom: '1px dashed rgba(255,255,255,0.3)' }}
                        title="Click to edit name"
                    >
                        {name}.
                    </span>
                )}
            </h1>
            <p style={{ marginTop: '10px', color: 'var(--text-secondary)' }}>
                Ready to stay productive today?
            </p>
        </div>
    );
};

export default Greeting;
