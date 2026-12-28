'use client';

import Image from 'next/image';
import { ChangeEvent, useActionState, useEffect, useState } from 'react';

import { cn, getMatchState } from 'src/utils/utils';
import { MATCH_STATE_CONST, MatchState, STRING_CONST } from '~helper/const';

type NewsletterState = {
  error: string | null;
  // 결과가 어느 주소에 대한 것인지 알아야 입력이 바뀌었을 때 메시지를 내릴 수 있다
  submitted: string | null;
};

const initialState: NewsletterState = {
  error: null,
  submitted: null
};

const LENGTH_ERROR_MESSAGE = 'email must be at least three characters long';
const INVALID_MESSAGE = 'Please enter a valid email!';
const SUCCESS_MESSAGE = 'Thanks for subscribing!';

// 구독 안내를 띄워 두는 시간. 테스트가 같은 값을 보도록 내보낸다.
export const SUBSCRIBED_DURATION = 2000;

const BORDER_BY_STATE: Record<MatchState, string> = {
  [MATCH_STATE_CONST.INIT]: 'border-white',
  [MATCH_STATE_CONST.SUCCESS]: 'border-green-valid hover:border-green-valid',
  [MATCH_STATE_CONST.ERROR]: 'border-red-invalid hover:border-red-invalid'
};

// 성공은 즉시, 에러는 blur 이후에만 반영한다 (타이핑 중 빨간 테두리 방지)
const getBorderState = (matchState: MatchState, isBlurred: boolean): MatchState => {
  if (matchState === MATCH_STATE_CONST.SUCCESS) return MATCH_STATE_CONST.SUCCESS;
  if (isBlurred && matchState === MATCH_STATE_CONST.ERROR) return MATCH_STATE_CONST.ERROR;

  return MATCH_STATE_CONST.INIT;
};

const getMessage = (showError: boolean, isSubscribed: boolean, submitError: string | null) => {
  if (showError) return INVALID_MESSAGE;
  if (isSubscribed) return SUCCESS_MESSAGE;

  return submitError ?? STRING_CONST.BLANK;
};

export async function updatEmail(
  _prevState: NewsletterState,
  formData: FormData
): Promise<NewsletterState> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const email = formData.get('email');

  if (typeof email !== 'string') {
    return { error: LENGTH_ERROR_MESSAGE, submitted: null };
  }

  if (email.trim().length < 3) {
    return { error: LENGTH_ERROR_MESSAGE, submitted: email };
  }

  return { error: null, submitted: email };
}

export function NewsletterForm() {
  const [state, submitAction, isPending] = useActionState(updatEmail, initialState);
  const [email, setEmail] = useState<string>(STRING_CONST.BLANK);
  // 한 번 포커스를 떠난 뒤부터 에러를 노출한다
  const [isBlurred, setIsBlurred] = useState(false);
  // 안내를 이미 내린 제출 결과. 어느 결과였는지 기억해야 같은 결과로 다시 띄우지 않는다.
  const [dismissedResult, setDismissedResult] = useState<NewsletterState | null>(null);

  const matchState = getMatchState(email);
  const isSuccess = matchState === MATCH_STATE_CONST.SUCCESS;
  const showError = isBlurred && matchState === MATCH_STATE_CONST.ERROR;

  /*
   * state는 제출이 끝날 때마다 새 객체다.
   * 그래서 같은 주소를 다시 구독해도 직전에 내린 결과와는 다른 객체라 안내가 다시 뜬다.
   */
  const isSubscribed =
    state.submitted !== null && state.error === null && state !== dismissedResult;

  // 오류는 제출한 그 주소에만 유효하다. 한 글자라도 고치면 내린다.
  const submitError = email === state.submitted ? state.error : null;

  const borderState = getBorderState(matchState, isBlurred);
  const message = getMessage(showError, isSubscribed, submitError);

  /*
   * 구독 안내는 SUBSCRIBED_DURATION 뒤에 스스로 사라지고 폼은 처음 상태로 돌아간다.
   * "시간이 지났다"는 렌더에서 알 수 없어 타이머가 필요하다.
   * 이펙트는 끄기만 한다. 켜는 쪽까지 맡으면 제출마다 연쇄 렌더가 난다.
   */
  useEffect(() => {
    if (!isSubscribed) return;

    const timer = setTimeout(() => {
      setDismissedResult(state);
      setEmail(STRING_CONST.BLANK);
      setIsBlurred(false);
    }, SUBSCRIBED_DURATION);

    return () => clearTimeout(timer);
  }, [isSubscribed, state]);

  const onChangeEmail = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    // 다시 입력을 시작하면 직전 구독 안내는 더 이상 이 입력의 결과가 아니다
    setDismissedResult(state);
  };

  const onBlurEmail = () => {
    setIsBlurred(true);
  };

  return (
    <form
      action={submitAction}
      className="max-w-[500px] mt-[60px] lg:mt-[106px] w-full px-[20px] sm:px-0 text-center"
    >
      <label htmlFor="email" className="font-bold leading-[1.2]">
        Subscribe to our newsletter
      </label>
      <div className="mt-[16px] relative">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          className={cn(
            'h-[50px] w-full rounded-[7px] border px-[8px] py-[16px] bg-black-input_bg',
            'outline-none transition-colors text-white backdrop-blur-[5px]',
            '_autofill-glass leading-[1.2]',
            BORDER_BY_STATE[borderState]
          )}
          value={email}
          onChange={onChangeEmail}
          onBlur={onBlurEmail}
          aria-invalid={showError}
          aria-describedby="newsletter-message"
        />
        <button
          type="submit"
          disabled={isPending || !isSuccess || isSubscribed}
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
          'mt-[9px] h-[20px] text-sm text-left ml-[16px] leading-[20px]',
          'transition-opacity',
          isSubscribed ? 'text-green-valid' : 'text-red-invalid',
          message ? 'opacity-100' : 'opacity-0'
        )}
      >
        {message}
      </p>
    </form>
  );
}
