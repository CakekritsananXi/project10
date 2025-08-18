
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from '@jest/globals';
import LoadingState from '../LoadingState';

describe('LoadingState Component', () => {
  it('should render loading spinner with default message', () => {
    render(<LoadingState />);
    
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('should render custom message', () => {
    const customMessage = 'Loading dashboard data...';
    render(<LoadingState message={customMessage} />);
    
    expect(screen.getByText(customMessage)).toBeInTheDocument();
  });

  it('should render fullscreen version', () => {
    render(<LoadingState fullScreen />);
    
    const container = screen.getByRole('status').parentElement;
    expect(container).toHaveClass('fixed', 'inset-0');
  });

  it('should render inline version by default', () => {
    render(<LoadingState />);
    
    const container = screen.getByRole('status').parentElement;
    expect(container).toHaveClass('flex', 'items-center', 'justify-center', 'p-8');
    expect(container).not.toHaveClass('fixed', 'inset-0');
  });
});
