import React, { Component } from 'react';

// Class Component demonstrating Lifecycle Methods
class Timer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      seconds: 0
    };
  }

  componentDidMount() {
    console.log('Timer component mounted');
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        seconds: prevState.seconds + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    console.log('Timer component will unmount - cleaning up interval');
    clearInterval(this.interval);
  }

  render() {
    return (
      <div className="timer">
        <h3>Live Timer</h3>
        <div className="react-label">📍 Class Component + Lifecycle</div>
        <p>Running for: {this.state.seconds} seconds</p>
      </div>
    );
  }
}

export default Timer;