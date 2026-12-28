import { ssrImagefetch } from '~lib/handler';

const IMAGE_RESPONSE = { urls: { full: 'https://image.test/full.jpg' } };

const okResponse = () => ({ ok: true, json: async () => IMAGE_RESPONSE }) as unknown as Response;

const calledUrl = (callIndex: number) =>
  String(vi.mocked(globalThis.fetch).mock.calls[callIndex][0]);

/*
 * fetch 스파이는 restoreMocks 옵션이 테스트마다 자동 복원한다.
 * 실제 네트워크를 타지 않도록 매 테스트 시작 시 성공 응답으로 초기화한다.
 */
describe('ssrImagefetch 단위테스트', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(okResponse());
  });

  it('경로 앞 슬래시 유무와 관계없이 동일한 URL로 호출한다', async () => {
    await ssrImagefetch('photos/abc');
    await ssrImagefetch('/photos/abc');

    expect(calledUrl(0)).toBe(calledUrl(1));
  });

  it('경로를 생략하면 루트 경로로 호출한다', async () => {
    await ssrImagefetch();

    expect(calledUrl(0)).toContain('/?client_id=');
  });

  it('JSON 응답을 기대하는 GET 요청으로 호출한다', async () => {
    await ssrImagefetch('/photos/abc');

    expect(vi.mocked(globalThis.fetch)).toHaveBeenCalledWith(expect.any(String), {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
  });

  it('응답이 성공이면 파싱된 JSON을 반환한다', async () => {
    const result = await ssrImagefetch('/photos/abc');

    expect(result).toEqual(IMAGE_RESPONSE);
  });

  it('응답이 실패하면 상태 코드를 담은 예외를 던진다', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    } as Response);

    await expect(ssrImagefetch('/photos/abc')).rejects.toThrow('404');
  });
});
