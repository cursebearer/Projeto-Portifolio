import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Logo } from './Logo';
import { Seal } from './Seal';

describe('marca', () => {
  it('logo leva para a home por padrão e aceita outro destino', () => {
    const { rerender } = render(<Logo />);
    expect(screen.getByRole('link', { name: 'DocChain' })).toHaveAttribute('href', '/');

    rerender(<Logo href="/dashboard" />);
    expect(screen.getByRole('link', { name: 'DocChain' })).toHaveAttribute('href', '/dashboard');
  });

  it('selo é decorativo e mostra o texto central quando informado', () => {
    const { container } = render(<Seal center="AUTÊNTICO" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveTextContent('AUTÊNTICO');
  });
});
