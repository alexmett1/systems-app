import React, { Component, ErrorInfo } from 'react';

interface Props { children: React.ReactNode; }
interface State { hasError: boolean; error: Error | null; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };
  static getDerivedStateFromError(error: Error): State { return { hasError: true, error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('[ErrorBoundary]', error, info); }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'100vh', background:'#0A0A0F', padding:32 }}>
          <span style={{ fontSize:40, marginBottom:16 }}>⚠️</span>
          <h2 style={{ color:'#F0F0F8', marginBottom:8, fontSize:20 }}>Something went wrong</h2>
          <p style={{ color:'#8888AA', marginBottom:24, textAlign:'center', fontSize:14 }}>
            {this.state.error?.message ?? 'Please refresh the page.'}
          </p>
          <button onClick={() => this.setState({ hasError:false, error:null })} style={{ background:'#00D4FF', color:'#0A0A0F', border:'none', borderRadius:999, padding:'10px 24px', fontWeight:600, cursor:'pointer' }}>
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
