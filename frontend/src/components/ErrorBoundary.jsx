import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/'; // redirect to home
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          backgroundColor: 'var(--ink-dark)',
          color: 'var(--bg-parchment)',
          fontFamily: 'var(--font-ui)',
          padding: '40px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '4.5rem', marginBottom: '20px' }}>🧭</div>
          <h1 style={{ fontFamily: 'var(--font-header)', color: 'var(--gold-light)', fontSize: '2rem', marginBottom: '15px' }}>
            Voyage Interrupted
          </h1>
          <p style={{ maxWidth: '500px', fontSize: '0.95rem', opacity: 0.8, lineHeight: 1.6, marginBottom: '25px' }}>
            We encountered a coordinate calculation error while drawing the maps. Don't worry, your compass is still intact.
          </p>
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            padding: '15px',
            borderRadius: '6px',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            color: 'var(--accent-red)',
            marginBottom: '30px',
            border: '1px solid rgba(255,255,255,0.1)',
            maxWidth: '600px',
            overflowX: 'auto',
            width: '100%'
          }}>
            {this.state.error?.toString() || "Unknown rendering exception"}
          </div>
          <button 
            className="btn-vintage" 
            style={{ padding: '12px 24px', fontSize: '0.95rem' }} 
            onClick={this.handleReset}
          >
            Restart Voyage
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
