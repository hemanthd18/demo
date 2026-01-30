import Clock from './components/Clock';
import Greeting from './components/Greeting';
import TodoWidget from './components/TodoWidget';

function App() {
  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem',
      position: 'relative',
      zIndex: 1
    }}>
      {/* Decorative Background Blobs */}
      <div className="animate-float" style={{
        position: 'fixed',
        top: '-10%',
        left: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(118, 75, 162, 0.4) 0%, rgba(0,0,0,0) 70%)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        zIndex: -1
      }}></div>
      <div className="animate-float" style={{
        position: 'fixed',
        bottom: '-10%',
        right: '-5%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(102, 126, 234, 0.4) 0%, rgba(0,0,0,0) 70%)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        zIndex: -1,
        animationDelay: '4s'
      }}></div>

      {/* Main Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

        {/* Full width greeting */}
        <div style={{ gridColumn: '1 / -1' }}>
          <Greeting />
        </div>

        {/* Clock Widget */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <Clock />

          {/* Quote or extra widget could go here */}
          <div className="glass-panel" style={{ marginTop: '2rem', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ fontStyle: 'italic', textAlign: 'center', color: 'var(--text-secondary)' }}>
              "The best way to predict the future is to create it."
            </p>
          </div>
        </div>

        {/* Todo Widget */}
        <div style={{ height: '500px' }}>
          <TodoWidget />
        </div>
      </div>
    </div>
  );
}

export default App;
