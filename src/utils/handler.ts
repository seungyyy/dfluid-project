'use cache';

import { STRING_CONST } from '~helper/const/index';

export const ssrImagefetch = async (url: string = STRING_CONST.BLANK) => {
  const endpoint = url.startsWith(STRING_CONST.SLASH) ? url : `${STRING_CONST.SLASH}${url}`;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_IMAGE_API_URL}${endpoint}?client_id=${process.env.NEXT_PUBLIC_IMAGE_ACCESS_KEY}`,
    { method: 'GET', headers: { Accept: 'application/json' } }
  );

  if (!response.ok) {
    throw new Error(`[ssrImagefetch] ${response.status} ${response.statusText} <- ${endpoint}`);
  }

  return response.json();
};
