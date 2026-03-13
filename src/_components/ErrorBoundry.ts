"use client"
import { Component, type ReactNode } from "react";

interface State {
    hasError: boolean;
}
interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

class ErrorBoundry extends Component<Props> {
    state: State = { hasError: false }

    static getDerivedStateFromError(_: Error) {
        return { hasError: true };
    }
    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        console.log(error, errorInfo,);
    }
    render(): React.ReactNode {
        if (this.state.hasError) return this.props.fallback || "Error Happent"
        else return this.props.children
    }
}

export { ErrorBoundry }