import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor() {
    super()
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 text-center">
          <h2 className="text-xl font-bold text-red-600">
            Something went wrong
          </h2>
          <p className="text-slate-500 mt-2">
            Please refresh the page
          </p>
        </div>
      )
    }

    return this.props.children
  }
}