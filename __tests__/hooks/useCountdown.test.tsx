import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { useCountdown } from '../../src/hooks/useCountdown';

function CountdownHarness({
  initial,
  onSnapshot,
}: {
  initial: number;
  onSnapshot: (value: ReturnType<typeof useCountdown>) => void;
}) {
  const state = useCountdown(initial);
  onSnapshot(state);
  return null;
}

describe('useCountdown', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('formats, ticks down, restarts cleanly, and clears interval on unmount', () => {
    const clearSpy = jest.spyOn(globalThis, 'clearInterval');
    let latest!: ReturnType<typeof useCountdown>;
    let tree!: ReactTestRenderer.ReactTestRenderer;

    act(() => {
      tree = ReactTestRenderer.create(
        <CountdownHarness initial={3} onSnapshot={v => (latest = v)} />,
      );
    });

    expect(latest.formatted).toBe('00:03');
    expect(latest.isFinished).toBe(false);

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(latest.formatted).toBe('00:02');

    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(latest.formatted).toBe('00:00');
    expect(latest.isFinished).toBe(true);

    act(() => {
      latest.restart();
    });
    expect(latest.formatted).toBe('00:03');
    expect(latest.isFinished).toBe(false);

    act(() => {
      tree.unmount();
    });
    expect(clearSpy).toHaveBeenCalled();
    clearSpy.mockRestore();
  });
});
