'use client';

import { size } from 'lodash';
import Image from 'next/image';
import { ChangeEvent, useActionState, useState } from 'react';

import { PATTRRN_CONST } from '~helper/const';

const initialState = {
  error: null,
  submitted: null
};

export async function updatEmail(_, formData) {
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
  const [matchError, setError] = useState(false);

  const onChangeEmail = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (size(value) === 0) {
      return setError(false);
    }

    const match = PATTRRN_CONST.EMAIL.exec(value);

    if (!match) setError(true);
    else setError(false);
  };

  return (
    <form action={submitAction} className="max-w-[500px] mt-[106px] w-full text-center">
      <label htmlFor="email">Subscribe to our newsletter</label>
      <div className="mt-[16px] relative">
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          className="h-[50px] rounded-[7px] border-1 w-full px-[8px] py-[16px]"
          defaultValue={state.submitted?.get('email') ?? ''}
          onChange={onChangeEmail}
          aria-describedby="newsletter-message"
        />
        <button
          type="submit"
          disabled={isPending || matchError}
          className="absolute w-[56px] p-[12px] right-0 top-[50%] translate-y-[-50%]"
        >
          <Image width={32} height={32} src="/static/png/icon-send.png" alt="구독하기" />
        </button>
      </div>
      {matchError && (
        <p id="newsletter-message" aria-live="polite" className="mt-[8px] text-sm">
          올바른 이메일을 입력하세요
        </p>
      )}
    </form>
  );
}
