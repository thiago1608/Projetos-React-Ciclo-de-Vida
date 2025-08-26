import React from "react";

export class Counter extends React.Component {
  constructor() {
    super();

    this.state = { contador: 0 };
    console.log("Construindo a classe Counter!");
  }

  UNSAFE_componentWillMount() {
    console.log("O nosso contador esta sendo montado");
  }

  componentDidMount() {
    console.log("O componente foi montado! ");
  }

  shouldComponentUpdate() {
    if (this.state.contador === 2) return false;
    return true;
  }
  UNSAFE_componentWillUpdate() {
    console.log("Componente atualizado.");
  }
  componentDidUpdate() {
    console.log("O cpmponente foi atualizado");
  }

  componentWillUnmount() {
    console.log("o componente vai ser desmontado");
  }
  render() {
    console.log("Renderizando o componente Counter...");
    return (
      <div>
        <h1>this.stade.contador</h1>

        <button
          onClick={() => this.setState({ contador: this.state.contador - 1 })}
        >
          Diminuir
        </button>
        <button
          onClick={() => this.setState({ contador: this.state.contador + 1 })}
        >
          Aumentar
        </button>
      </div>
    );
  }
}
