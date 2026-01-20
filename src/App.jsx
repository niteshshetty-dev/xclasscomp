import "./App.css";
import React from "react";
import Counter from "./Components/Counter";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <div className="App">
        <Counter
          count={this.state.count}
          increment={() => {
            this.increment();
          }}
          decrement={() => {
            this.decrement();
          }}
        />
      </div>
    );
  }
}

export default App;
