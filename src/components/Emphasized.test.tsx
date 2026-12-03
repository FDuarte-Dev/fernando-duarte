import { render, screen } from '@testing-library/react';
import { Emphasized } from './Emphasized';

describe('Emphasized', () => {
  it('highlights percentages and multipliers only', () => {
    render(
      <p>
        <Emphasized text="Cut errors by around 95% and scaled traffic by 20x on .NET 8." />
      </p>,
    );
    const metrics = screen.getAllByText(/^\d+(%|x)$/).map((el) => el.textContent);
    expect(metrics).toEqual(['95%', '20x']);
  });

  it('renders plain text unchanged when there is no metric', () => {
    render(
      <p>
        <Emphasized text="No numbers here." />
      </p>,
    );
    expect(screen.getByText('No numbers here.')).toBeInTheDocument();
  });
});
