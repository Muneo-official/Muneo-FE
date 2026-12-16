import { act, fireEvent, render, screen } from '@testing-library/react';
import { useRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useExitAnimation } from './useExitAnimation';

const originalAnimate = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'animate');
afterEach(() => {
  if (originalAnimate) {
    Object.defineProperty(HTMLElement.prototype, 'animate', originalAnimate);
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, 'animate');
  }
});

function Dismissible({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const exit = useExitAnimation(ref);
  return (
    <>
      <button onClick={() => setOpen(true)}>열기</button>
      {open && (
        <div ref={ref} role="dialog" aria-label="안내">
          <button
            onClick={() =>
              exit(() => {
                setOpen(false);
                onClose();
              })
            }
          >
            닫기
          </button>
        </div>
      )}
    </>
  );
}

const installAnimation = () => {
  let finish: () => void = () => {};
  const cancel = vi.fn();
  const animate = vi.fn(function (this: HTMLElement) {
    return {
      effect: { target: this },
      finished: new Promise<void>((resolve) => {
        finish = resolve;
      }),
      cancel,
    };
  });
  Object.defineProperty(HTMLElement.prototype, 'animate', { configurable: true, value: animate });
  return { animate, cancel, finish: () => finish() };
};

describe('닫기 모션', () => {
  it('완료 후 한 번만 닫히고 DOM을 다시 열어도 닫기를 사용할 수 있다', async () => {
    const animation = installAnimation();
    const onClose = vi.fn();
    render(<Dismissible onClose={onClose} />);
    fireEvent.click(screen.getByText('닫기'));
    fireEvent.click(screen.getByText('닫기'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
    expect(animation.animate).toHaveBeenCalledTimes(1);
    await act(async () => {
      animation.finish();
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('열기'));
    fireEvent.click(screen.getByText('닫기'));
    await act(async () => {
      animation.finish();
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('페이지를 떠나면 실행 중인 모션을 취소하고 뒤늦은 닫기 콜백을 실행하지 않는다', async () => {
    const animation = installAnimation();
    const onClose = vi.fn();
    const { unmount } = render(<Dismissible onClose={onClose} />);
    fireEvent.click(screen.getByText('닫기'));
    unmount();
    await act(async () => {
      animation.finish();
    });
    expect(animation.cancel).toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });
});
