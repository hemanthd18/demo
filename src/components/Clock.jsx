import { useState, useEffect } from 'react';

const Clock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="glass-panel" style={{ textAlign: 'center', minWidth: '320px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <h2 style={{
                margin: 0,
                fontSize: '1rem',
                color: 'var(--accent-color)',
                textTransform: 'uppercase',
                letterSpacing: '4px',
                fontWeight: '600',
                marginBottom: '10px'
            }}>
                Current Time
            </h2>
            <div style={{
                fontSize: '5rem',
                fontWeight: '800',
                color: '#fff',
                textShadow: '0 0 20px rgba(255,255,255,0.3)',
                lineHeight: 1,
                position: 'relative',
                display: 'inline-block'
            }}>
                {formatTime(time)}
                <span style={{
                    fontSize: '1.5rem',
                    color: 'var(--text-secondary)',
                    position: 'absolute',
                    top: '10px',
                    right: '-40px',
                    fontWeight: '400'
                }}>
                    {time.getSeconds().toString().padStart(2, '0')}
                </span>
            </div>
            <div style={{
                marginTop: '15px',
                fontSize: '1.2rem',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
            }}>
                <span style={{ height: '1px', width: '30px', background: 'var(--glass-border)' }}></span>
                {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                <span style={{ height: '1px', width: '30px', background: 'var(--glass-border)' }}></span>
            </div>
        </div>
    );
};

export default Clock;
