'use client';

import { size } from 'lodash';
import Image from 'next/image';
import { ChangeEvent, useActionState, useState } from 'react';

import { MATCH_STATE_CONST, MatchState, PATTRRN_CONST, STRING_CONST } from '~helper/const';
import { cn } from '~lib/utils';

type NewsletterState = {
  error: string | null;
  submitted: FormData | null;
};

const initialState: NewsletterState = {
  error: null,
  submitted: null
};

const BORDER_BY_STATE: Record<MatchState, string> = {
  [MATCH_STATE_CONST.INIT]: 'border-white',
  [MATCH_STATE_CONST.SUCCESS]: 'border-green-valid hover:border-green-valid',
  [MATCH_STATE_CONST.ERROR]: 'border-red-invalid hover:border-red-invalid'
};

const getMatchState = (value: string): MatchState => {
  if (size(value) === 0) return MATCH_STATE_CONST.INIT;

  const match = PATTRRN_CONST.EMAIL.exec(value);

  return match ? MATCH_STATE_CONST.SUCCESS : MATCH_STATE_CONST.ERROR;
};

export async function updatEmail(
  _prevState: NewsletterState,
  formData: FormData
): Promise<NewsletterState> {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const email = formData.get('email');
  if (typeof email !== 'string' || email.trim().length < 3) {
    return {
      error: 'email must be at least three characters long',
      submitted: formData
    };
  }
  return {
    error: null,
    submitted: null
  };
}

export function NewsletterForm() {
  const [state, submitAction, isPending] = useActionState(updatEmail, initialState);
  const [matchState, setMatchState] = useState<MatchState>(MATCH_STATE_CONST.INIT);
  // 한 번 포커스를 떠난 뒤부터 에러를 노출한다 (타이핑 중 빨간 테두리 방지)
  const [isBlurred, setIsBlurred] = useState(false);

  const isSuccess = matchState === MATCH_STATE_CONST.SUCCESS;
  const showError = isBlurred && matchState === MATCH_STATE_CONST.ERROR;

  // 성공은 즉시, 에러는 blur 이후에만 반영
  const borderState = showError
    ? MATCH_STATE_CONST.ERROR
    : isSuccess
      ? MATCH_STATE_CONST.SUCCESS
      : MATCH_STATE_CONST.INIT;

  const message = showError ? 'Please enter a valid email!' : (state.error ?? STRING_CONST.BLANK);

  const onChangeEmail = (event: ChangeEvent<HTMLInputElement>) => {
    setMatchState(getMatchState(event.target.value));
  };

  const onBlurEmail = () => {
    setIsBlurred(true);
  };

  return (
    <form
      action={submitAction}
      className="max-w-[500px] mt-[60px] lg:mt-[106px] w-full px-[20px] sm:px-0 text-center"
    >
      <label htmlFor="email" className="font-bold">
        Subscribe to our newsletter
      </label>
      <div className="mt-[16px] relative">
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          className={cn(
            'h-[50px] w-full rounded-[7px] border px-[8px] py-[16px] bg-black-input_bg',
            'outline-none transition-colors text-white backdrop-blur-[5px]',
            '_autofill-glass',
            BORDER_BY_STATE[borderState]
          )}
          defaultValue={state.submitted?.get('email')?.toString() ?? STRING_CONST.BLANK}
          onChange={onChangeEmail}
          onBlur={onBlurEmail}
          aria-invalid={showError}
          aria-describedby="newsletter-message"
        />
        <button
          type="submit"
          disabled={isPending || !isSuccess}
          className="absolute w-[56px] p-[12px] right-0 top-[50%] translate-y-[-50%] enabled:hover:cursor-pointer"
          aria-label="전송"
        >
          <Image
            width={32}
            height={32}
            src="/static/png/icon-send.png"
            alt="구독하기"
            style={{ opacity: isSuccess ? '100%' : '50%' }}
          />
        </button>
      </div>
      {/* 메시지 영역의 높이를 항상 확보해 레이아웃 밀림을 막는다 */}
      <p
        id="newsletter-message"
        aria-live="polite"
        className={cn(
          'mt-[9px] h-[20px] text-sm text-left ml-[16px] leading-[20px] text-red-invalid',
          'transition-opacity',
          message ? 'opacity-100' : 'opacity-0'
        )}
      >
        {message}
      </p>
    </form>
  );
}
