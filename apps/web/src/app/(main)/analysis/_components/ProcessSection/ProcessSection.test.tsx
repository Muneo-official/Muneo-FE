import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ProcessSection } from './ProcessSection';

describe('진단 공정 접기와 문제 요약', () => {
  it('닫힌 상태에서 문제 건수를 보여주고, 펼칠 때만 상세를 렌더링한다', async () => {
    const user = userEvent.setup();
    render(
      <ProcessSection
        section={{
          id: 'bathroom',
          name: '욕실 공사',
          items: [
            {
              id: 'missing',
              status: '누락',
              title: '방수 공사 누락',
              description: '방수 시공 범위가 없어요.',
              actionNote: '',
            },
            {
              id: 'unclear',
              status: '불분명',
              title: '타일 규격 불분명',
              description: '타일 규격을 확인해 주세요.',
              actionNote: '',
            },
            { id: 'duplicate', status: '중복', title: '운반비 중복', description: '', actionNote: '' },
          ],
        }}
      />
    );
    const toggle = screen.getByRole('button', { name: /욕실 공사.*누락 1건.*불분명 1건.*중복 1건/ });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('방수 시공 범위가 없어요.')).not.toBeInTheDocument();
    await user.click(toggle);
    expect(screen.getByText('방수 시공 범위가 없어요.')).toBeVisible();
    expect(screen.getByText('방수 공사')).toBeVisible();
    await user.click(toggle);
    expect(screen.getByText('방수 시공 범위가 없어요.').closest('[data-collapsible]')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
