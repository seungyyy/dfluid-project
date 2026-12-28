import { MATCH_STATE_CONST } from '~helper/const';
import { getMatchState, shuffleArray } from '~lib/utils';

/*
 * Math.random 스파이는 vitest.config.mts의 restoreMocks 옵션이
 * 테스트마다 자동으로 복원하므로 별도 teardown을 두지 않는다.
 */
describe('shuffleArray 단위테스트', () => {
  it('원본 배열을 변형하지 않는다', () => {
    const origin = [1, 2, 3, 4];

    shuffleArray(origin);

    expect(origin).toEqual([1, 2, 3, 4]);
  });

  it('입력과 동일한 원소를 모두 보존한다', () => {
    const origin = ['a', 'b', 'c', 'd'];

    const result = shuffleArray(origin);

    expect([...result].sort()).toEqual([...origin].sort());
  });

  it('Math.random이 항상 0이면 매 회차 0번 인덱스와 교환한 순서를 반환한다', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    const result = shuffleArray([1, 2, 3, 4]);

    expect(result).toEqual([2, 3, 4, 1]);
  });

  it('Math.random이 1에 수렴하면 매 회차 제자리와 교환하므로 순서가 유지된다', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.999999);

    const result = shuffleArray([1, 2, 3, 4]);

    expect(result).toEqual([1, 2, 3, 4]);
  });
});

describe('getMatchState 단위테스트', () => {
  it('빈 문자열은 INIT을 반환한다', () => {
    expect(getMatchState('')).toBe(MATCH_STATE_CONST.INIT);
  });

  it('형식에 맞는 이메일은 SUCCESS를 반환한다', () => {
    expect(getMatchState('user@example.com')).toBe(MATCH_STATE_CONST.SUCCESS);
  });

  it('@가 없으면 ERROR를 반환한다', () => {
    expect(getMatchState('user.example.com')).toBe(MATCH_STATE_CONST.ERROR);
  });

  it('도메인에 점이 없으면 ERROR를 반환한다', () => {
    expect(getMatchState('user@example')).toBe(MATCH_STATE_CONST.ERROR);
  });

  /*
   * 아래 두 건은 현재 PATTRRN_CONST.EMAIL의 제약을 고정한 것이다.
   * 정규식을 넓히면 이 테스트가 실패하므로, 그때 기대값을 SUCCESS로 바꾸면 된다.
   * - TLD가 [a-zA-Z]{2,3} 이라 4자 이상 최상위 도메인을 받지 못한다
   * - 로컬파트 문자셋에 + 가 없어 별칭 주소를 받지 못한다
   */
  it('4자 이상의 최상위 도메인은 현재 ERROR를 반환한다', () => {
    expect(getMatchState('user@example.info')).toBe(MATCH_STATE_CONST.ERROR);
  });

  it('로컬파트에 +를 포함한 별칭 주소는 현재 ERROR를 반환한다', () => {
    expect(getMatchState('user+tag@example.com')).toBe(MATCH_STATE_CONST.ERROR);
  });
});
