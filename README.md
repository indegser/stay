# Stay

`stay.indegser.com`에서 운영할 영상 기반 취향 숙소 탐색 서비스입니다.

공개 숙소는 유튜브 영상에서 소개된 장소를 중심으로 구성합니다. 자연휴양림,
글램핑, 독채 스테이, 한옥과 같이 머무는 공간 자체가 여행의 이유가 되는 곳을
다룹니다.

## Development

```bash
pnpm install
pnpm dev
```

검증:

```bash
pnpm run lint
pnpm run build
```

현재 `src/data/stays.ts`는 화면과 검색 동작을 검증하기 위한 출처 기반 fixture입니다.
운영 데이터 파이프라인이 연결되면 검증된 DB 조회로 교체합니다.

## Structure

- `src/app`: Next.js App Router 화면과 API
- `src/lib/stays`: 숙소 검색 모델과 쿼리
- `src/data/stays.ts`: 초기 화면 fixture
- `docs/ui-contract.md`: Tastyroad와 공유하는 스타일·UX 계약
- `tasks`: 프로젝트 작업 기록과 누적 교훈

Tastyroad와 저장소·데이터·배포는 분리하지만, 목록 탐색 UX와 디자인 언어는 같은
제품군으로 유지합니다.
