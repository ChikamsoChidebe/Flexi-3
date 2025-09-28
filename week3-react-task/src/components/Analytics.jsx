import React, { Component } from 'react';
import { MdAnalytics, MdCheckCircle, MdPause } from 'react-icons/md';

// Advanced Class Component demonstrating all lifecycle methods
class Analytics extends Component {
  constructor(props) {
    super(props);
    this.state = {
      viewCount: 0,
      sessionTime: 0,
      interactions: 0,
      isTracking: true
    };
    
    this.startTime = Date.now();
  }

  // Legacy lifecycle method (still supported)
  componentWillMount() {
    console.log('Analytics: Component will mount (legacy method)');
  }

  componentDidMount() {
    console.log('Analytics: Component mounted - starting analytics tracking');
    
    // Start session timer
    this.sessionTimer = setInterval(() => {
      this.setState(prevState => ({
        sessionTime: prevState.sessionTime + 1
      }));
    }, 1000);

    // Track page visibility
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    
    // Simulate analytics data collection
    this.collectInitialMetrics();
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log('Analytics: Component updated');
    
    // Track interactions when cart or favorites change
    if (prevProps.cartItems?.length !== this.props.cartItems?.length ||
        prevProps.favorites?.length !== this.props.favorites?.length) {
      this.setState(prevState => ({
        interactions: prevState.interactions + 1
      }));
    }
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log('Analytics: Getting snapshot before update');
    return {
      scrollPosition: window.pageYOffset,
      timestamp: Date.now()
    };
  }

  componentWillUnmount() {
    console.log('Analytics: Component will unmount - cleaning up analytics');
    
    if (this.sessionTimer) {
      clearInterval(this.sessionTimer);
    }
    
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    
    // Send final analytics data
    this.sendAnalyticsData();
  }

  handleVisibilityChange = () => {
    if (document.hidden) {
      console.log('Analytics: Page hidden - pausing tracking');
      this.setState({ isTracking: false });
    } else {
      console.log('Analytics: Page visible - resuming tracking');
      this.setState({ isTracking: true });
      this.incrementViewCount();
    }
  }

  collectInitialMetrics = () => {
    this.setState({
      viewCount: 1
    });
  }

  incrementViewCount = () => {
    this.setState(prevState => ({
      viewCount: prevState.viewCount + 1
    }));
  }

  sendAnalyticsData = () => {
    const analyticsData = {
      sessionDuration: this.state.sessionTime,
      totalInteractions: this.state.interactions,
      pageViews: this.state.viewCount,
      cartItems: this.props.cartItems?.length || 0,
      favorites: this.props.favorites?.length || 0
    };
    
    console.log('Analytics: Sending data to server:', analyticsData);
    // In real app, this would send to analytics service
  }

  render() {
    const { 
      viewCount, 
      sessionTime, 
      interactions, 
      isTracking
    } = this.state;

    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
      <div className="analytics-panel">
        <h3><MdAnalytics /> Live Analytics</h3>
        <div className="react-label">📍 All Lifecycle Methods</div>
        
        <div className="analytics-grid">
          <div className="metric-card">
            <div className="metric-value">{viewCount}</div>
            <div className="metric-label">Page Views</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-value">{formatTime(sessionTime)}</div>
            <div className="metric-label">Session Time</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-value">{interactions}</div>
            <div className="metric-label">Interactions</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-value">{this.props.cartItems?.length || 0}</div>
            <div className="metric-label">Cart Items</div>
          </div>
        </div>

        <div className="performance-info">
          <p>
            <strong>Status:</strong> 
            <span className={`status ${isTracking ? 'active' : 'paused'}`}>
              {isTracking ? <><MdCheckCircle /> Tracking</> : <><MdPause /> Paused</>}
            </span>
          </p>
        </div>
      </div>
    );
  }
}

export default Analytics;