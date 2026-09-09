import { Component } from 'react';

// A CLASS component — included specifically to demonstrate classic
// React lifecycle methods (componentDidMount, componentDidUpdate,
// componentWillUnmount), which hooks replace but which the exercise
// asks to be shown explicitly.
//
// It wraps any section component, timing how long that section takes
// to mount/update using performance.now(), and reports the timing
// upward via the onTiming callback prop so it can be tracked in
// Redux and shown on the Performance Dashboard.
class MountTracker extends Component {
  constructor(props) {
    super(props);
    this.mountStart = performance.now();
  }

  componentDidMount() {
    const renderMs = performance.now() - this.mountStart;
    this.props.onTiming({
      name: this.props.name,
      phase: 'mount',
      renderMs: Number(renderMs.toFixed(3)),
      mountedAt: new Date().toLocaleTimeString(),
    });
  }

  componentDidUpdate() {
    const renderMs = performance.now() - this.mountStart;
    this.props.onTiming({
      name: this.props.name,
      phase: 'update',
      renderMs: Number(renderMs.toFixed(3)),
    });
  }

  componentWillUnmount() {
    // eslint-disable-next-line no-console
    console.log(`[MountTracker] ${this.props.name} unmounted`);
  }

  render() {
    return <div className="mount-tracker">{this.props.children}</div>;
  }
}

export default MountTracker;
