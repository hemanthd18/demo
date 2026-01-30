import { useState, useEffect } from 'react';

const TodoWidget = () => {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : [];
    });
    const [input, setInput] = useState('');

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
        setInput('');
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const removeTodo = (id) => {
        setTodos(todos.filter(t => t.id !== id));
    };

    return (
        <div className="glass-panel" style={{ height: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{
                margin: '0 0 20px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '1.5rem',
                borderBottom: '1px solid var(--glass-border)',
                paddingBottom: '15px'
            }}>
                <span style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.4))' }}>✨</span> Priority Tasks
            </h3>

            <form onSubmit={addTodo} style={{ display: 'flex', gap: '12px', marginBottom: '25px' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="What's your focus today?"
                    style={{
                        flex: 1,
                        background: 'rgba(0, 0, 0, 0.2)',
                        border: '1px solid var(--glass-border)',
                        padding: '12px 18px',
                        borderRadius: '12px',
                        color: 'white',
                        outline: 'none',
                        fontSize: '1rem',
                        transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-color)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                />
                <button
                    type="submit"
                    style={{
                        background: 'linear-gradient(135deg, var(--accent-color), #09b853)',
                        border: 'none',
                        borderRadius: '12px',
                        width: '48px',
                        color: '#0f0c29',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        boxShadow: '0 4px 15px rgba(0, 242, 96, 0.3)'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                    +
                </button>
            </form>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1, overflowY: 'auto', paddingRight: '5px' }}>
                {todos.map((todo, index) => (
                    <li
                        key={todo.id}
                        style={{
                            background: todo.completed ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.05)',
                            marginBottom: '10px',
                            padding: '14px',
                            borderRadius: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            color: todo.completed ? 'var(--text-secondary)' : '#fff',
                            transition: 'all 0.3s ease',
                            animation: `fadeIn 0.5s ease backwards ${index * 0.1}s`,
                            borderLeft: todo.completed ? '4px solid transparent' : '4px solid var(--accent-color)'
                        }}
                    >
                        <span
                            onClick={() => toggleTodo(todo.id)}
                            style={{ cursor: 'pointer', flex: 1, display: 'flex', alignItems: 'center', gap: '15px' }}
                        >
                            <div style={{
                                width: '22px',
                                height: '22px',
                                borderRadius: '6px',
                                border: `2px solid ${todo.completed ? 'var(--accent-color)' : 'rgba(255,255,255,0.4)'}`,
                                background: todo.completed ? 'var(--accent-color)' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '14px',
                                color: '#0f0c29',
                                transition: 'all 0.2s'
                            }}>
                                {todo.completed && '✓'}
                            </div>
                            <span style={{ fontSize: '1.05rem' }}>{todo.text}</span>
                        </span>
                        <button
                            onClick={() => removeTodo(todo.id)}
                            style={{
                                background: 'rgba(255, 107, 107, 0.1)',
                                border: 'none',
                                color: '#ff6b6b',
                                cursor: 'pointer',
                                padding: '8px',
                                borderRadius: '8px',
                                transition: 'background 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(255, 107, 107, 0.2)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(255, 107, 107, 0.1)'}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </li>
                ))}
                {todos.length === 0 && (
                    <div style={{
                        textAlign: 'center',
                        color: 'var(--text-secondary)',
                        marginTop: '40px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '10px'
                    }}>
                        <span style={{ fontSize: '3rem', opacity: 0.5 }}>☕</span>
                        <span>All caught up! Time to relax.</span>
                    </div>
                )}
            </ul>
            <style>
                {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
            </style>
        </div>
    );
};

export default TodoWidget;
