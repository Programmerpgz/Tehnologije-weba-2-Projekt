import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Neočekivana pogreška pri prikazu aplikacije.', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="container py-5">
          <div className="alert alert-danger" role="alert">
            <h1 className="h4">Dogodila se neočekivana pogreška.</h1>
            <p>Aplikaciju nije moguće prikazati. Pokušajte je osvježiti.</p>
            <button type="button" className="btn btn-outline-danger" onClick={() => window.location.reload()}>
              Osvježi aplikaciju
            </button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
