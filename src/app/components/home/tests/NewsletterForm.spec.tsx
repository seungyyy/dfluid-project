import { render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { NewsletterForm, SUBSCRIBED_DURATION, updatEmail } from '~components/home/NewsletterForm';

const EMAIL_LABEL = 'Subscribe to our newsletter';
const SUBMIT_LABEL = '전송';
const INVALID_MESSAGE = 'Please enter a valid email!';
const SUCCESS_MESSAGE = 'Thanks for subscribing!';
const LENGTH_ERROR_MESSAGE = 'email must be at least three characters long';

// 액션이 1초를 기다리므로 findBy*의 기본 1초 제한으로는 모자란다
const ACTION_TIMEOUT = { timeout: 3000 };
const DISMISS_TIMEOUT = { timeout: SUBSCRIBED_DURATION + 2000 };
// 액션 1초와 안내 노출 2초를 실제로 기다리는 테스트가 있어 기본 5초로는 모자란다
const SLOW_TEST_TIMEOUT = 20000;

const initialState = { error: null, submitted: null };

const createFormData = (email: string) => {
  const formData = new FormData();
  formData.set('email', email);

  return formData;
};

const emailInput = () => screen.getByLabelText(EMAIL_LABEL);
const submitButton = () => screen.getByRole('button', { name: SUBMIT_LABEL });

const subscribe = async (email: string) => {
  await userEvent.type(emailInput(), email);
  await userEvent.click(submitButton());

  return screen.findByText(SUCCESS_MESSAGE, undefined, ACTION_TIMEOUT);
};

const waitForDismiss = () =>
  waitForElementToBeRemoved(() => screen.queryByText(SUCCESS_MESSAGE), DISMISS_TIMEOUT);

describe('updatEmail 단위테스트', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('3자 미만 이메일은 에러 메시지와 제출한 주소를 함께 반환한다', async () => {
    const result = updatEmail(initialState, createFormData('ab'));

    await vi.advanceTimersByTimeAsync(1000);

    await expect(result).resolves.toEqual({
      error: LENGTH_ERROR_MESSAGE,
      submitted: 'ab'
    });
  });

  it('3자 이상 이메일은 에러 없이 제출한 주소를 반환한다', async () => {
    const result = updatEmail(initialState, createFormData('user@example.com'));

    await vi.advanceTimersByTimeAsync(1000);

    await expect(result).resolves.toEqual({
      error: null,
      submitted: 'user@example.com'
    });
  });

  it('email 필드가 없으면 에러와 함께 제출한 주소를 비워 반환한다', async () => {
    const result = updatEmail(initialState, new FormData());

    await vi.advanceTimersByTimeAsync(1000);

    await expect(result).resolves.toEqual({
      error: LENGTH_ERROR_MESSAGE,
      submitted: null
    });
  });
});

describe('NewsletterForm 입력 검증', () => {
  it('형식이 올바르지 않아도 포커스를 잃기 전에는 오류 메시지를 노출하지 않는다', async () => {
    render(<NewsletterForm />);

    await userEvent.type(emailInput(), 'invalid');

    expect(screen.queryByText(INVALID_MESSAGE)).not.toBeInTheDocument();
  });

  it('포커스를 잃은 뒤 형식이 올바르지 않으면 오류 메시지를 노출한다', async () => {
    render(<NewsletterForm />);

    await userEvent.type(emailInput(), 'invalid');
    await userEvent.tab();

    expect(screen.getByText(INVALID_MESSAGE)).toBeInTheDocument();
  });

  it('포커스를 잃은 뒤 형식이 올바르지 않으면 입력을 aria-invalid로 표시한다', async () => {
    render(<NewsletterForm />);

    await userEvent.type(emailInput(), 'invalid');
    await userEvent.tab();

    expect(emailInput()).toHaveAttribute('aria-invalid', 'true');
  });

  it('형식이 올바르지 않은 동안에는 제출 버튼이 비활성화된다', async () => {
    render(<NewsletterForm />);

    await userEvent.type(emailInput(), 'invalid');

    expect(submitButton()).toBeDisabled();
  });

  it('형식이 올바른 이메일을 입력하면 제출 버튼이 활성화된다', async () => {
    render(<NewsletterForm />);

    await userEvent.type(emailInput(), 'user@example.com');

    expect(submitButton()).toBeEnabled();
  });
});

describe('NewsletterForm 구독 완료 안내', () => {
  it('제출 중에는 중복 제출을 막기 위해 버튼이 다시 비활성화된다', async () => {
    render(<NewsletterForm />);

    await userEvent.type(emailInput(), 'user@example.com');
    await userEvent.click(submitButton());

    expect(submitButton()).toBeDisabled();
  });

  it('제출이 끝나면 구독 완료 메시지를 노출한다', async () => {
    render(<NewsletterForm />);

    await subscribe('user@example.com');

    expect(screen.getByText(SUCCESS_MESSAGE)).toBeInTheDocument();
  });

  it('안내가 떠 있는 동안에는 같은 주소로 다시 제출하지 못한다', async () => {
    render(<NewsletterForm />);

    await subscribe('user@example.com');

    expect(submitButton()).toBeDisabled();
  });

  it(
    '안내가 사라지면 입력을 비워 처음 상태로 되돌린다',
    async () => {
      render(<NewsletterForm />);

      await subscribe('user@example.com');
      await waitForDismiss();

      expect(emailInput()).toHaveValue('');
    },
    SLOW_TEST_TIMEOUT
  );

  it(
    '같은 주소를 다시 구독해도 완료 안내를 다시 노출한다',
    async () => {
      render(<NewsletterForm />);

      await subscribe('user@example.com');
      await waitForDismiss();
      await subscribe('user@example.com');

      expect(screen.getByText(SUCCESS_MESSAGE)).toBeInTheDocument();
    },
    SLOW_TEST_TIMEOUT
  );

  it(
    '안내가 사라진 뒤 같은 주소를 다시 입력해도 안내가 되살아나지 않는다',
    async () => {
      render(<NewsletterForm />);

      await subscribe('user@example.com');
      await waitForDismiss();
      await userEvent.type(emailInput(), 'user@example.com');

      expect(screen.queryByText(SUCCESS_MESSAGE)).not.toBeInTheDocument();
    },
    SLOW_TEST_TIMEOUT
  );

  it('제출한 주소를 다른 주소로 고치면 완료 안내를 내리고 버튼을 다시 활성화한다', async () => {
    render(<NewsletterForm />);

    await subscribe('user@example.com');
    await userEvent.clear(emailInput());
    await userEvent.type(emailInput(), 'other@example.com');

    expect(screen.queryByText(SUCCESS_MESSAGE)).not.toBeInTheDocument();
    expect(submitButton()).toBeEnabled();
  });

  it(
    '안내가 사라지기 전에 입력한 다른 주소는 지우지 않는다',
    async () => {
      render(<NewsletterForm />);

      await subscribe('user@example.com');
      await userEvent.clear(emailInput());
      await userEvent.type(emailInput(), 'other@example.com');
      await new Promise((resolve) => setTimeout(resolve, SUBSCRIBED_DURATION + 500));

      expect(emailInput()).toHaveValue('other@example.com');
    },
    SLOW_TEST_TIMEOUT
  );
});
