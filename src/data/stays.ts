import type { StayItem } from "@/lib/stays/types";

// These rows are presentation fixtures sourced from public YouTube videos.
// They are not yet the production catalog and should be replaced by verified data.
export const STAYS: StayItem[] = [
  {
    id: 1,
    name: "스테이서화",
    type: "독채 스테이",
    address: "경상북도 경주시",
    region: "경북 경주시",
    regionCluster: "경북",
    source: "스메그코리아",
    sourceTitle:
      "유럽 미장 인테리어에 스메그로 포인트를 준 빈티지 감성 숙소",
    sourceUrl: "https://www.youtube.com/watch?v=Xiw2hTf-lt4",
    sourceThumbnailUrl: "https://i.ytimg.com/vi/Xiw2hTf-lt4/hqdefault.jpg",
    mapUrl:
      "https://map.naver.com/p/search/%EC%8A%A4%ED%85%8C%EC%9D%B4%EC%84%9C%ED%99%94",
    highlights: [
      {
        label: "빈티지한 공간",
        description: "미장 마감과 가구가 만드는 공간의 분위기를 영상으로 확인할 수 있어요.",
      },
      {
        label: "한 팀을 위한 머무름",
        description: "객실보다 집에 가까운 독채형 스테이예요.",
      },
    ],
  },
  {
    id: 2,
    name: "스토너리",
    type: "독채 스테이",
    address: "인천광역시 강화군",
    region: "인천 강화군",
    regionCluster: "인천",
    source: "숙소왕",
    sourceTitle: "여기가 요즘 핫한 감성 숙소 | 강화도 스토너리",
    sourceUrl: "https://www.youtube.com/watch?v=UfjIBt915cs",
    sourceThumbnailUrl: "https://i.ytimg.com/vi/UfjIBt915cs/hqdefault.jpg",
    mapUrl:
      "https://map.naver.com/p/search/%EA%B0%95%ED%99%94%EB%8F%84%20%EC%8A%A4%ED%86%A0%EB%84%88%EB%A6%AC",
    highlights: [
      {
        label: "공간 중심의 숙소",
        description: "숙소 자체를 여행의 목적으로 삼기 좋은 독채 스테이예요.",
      },
      {
        label: "서울 근교",
        description: "강화도에서 짧은 일정으로 머물 곳을 찾을 때 살펴볼 수 있어요.",
      },
    ],
  },
  {
    id: 3,
    name: "밀브릿지",
    type: "숲속 숙소",
    address: "강원특별자치도 평창군 진부면",
    region: "강원 평창군",
    regionCluster: "강원",
    source: "파파트래블",
    sourceTitle: "강원 평창 자연 힐링되는 전나무 숲속 독채 펜션 밀브릿지",
    sourceUrl: "https://www.youtube.com/watch?v=KvSiHOxeOzw",
    sourceThumbnailUrl: "https://i.ytimg.com/vi/KvSiHOxeOzw/hqdefault.jpg",
    mapUrl:
      "https://map.naver.com/p/search/%ED%8F%89%EC%B0%BD%20%EB%B0%80%EB%B8%8C%EB%A6%BF%EC%A7%80",
    highlights: [
      {
        label: "전나무 숲",
        description: "숙소 주변의 숲과 산책 환경을 영상에서 함께 볼 수 있어요.",
      },
      {
        label: "독채 객실",
        description: "숲 안에서 독립적으로 머무는 경험에 초점을 둔 숙소예요.",
      },
    ],
  },
  {
    id: 4,
    name: "국립대야산자연휴양림",
    type: "자연휴양림",
    address: "경상북도 문경시 가은읍",
    region: "경북 문경시",
    regionCluster: "경북",
    source: "일짜여행",
    sourceTitle: "대한민국 1위 휴양림! 숲속의 집 트리하우스",
    sourceUrl: "https://www.youtube.com/watch?v=orSb-hWvsPc",
    sourceThumbnailUrl: "https://i.ytimg.com/vi/orSb-hWvsPc/hqdefault.jpg",
    mapUrl:
      "https://map.naver.com/p/search/%EA%B5%AD%EB%A6%BD%EB%8C%80%EC%95%BC%EC%82%B0%EC%9E%90%EC%97%B0%ED%9C%B4%EC%96%91%EB%A6%BC",
    highlights: [
      {
        label: "숲속의 집",
        description: "객실 내부와 숲 전망, 휴양림 동선을 영상으로 확인할 수 있어요.",
      },
      {
        label: "공공 휴양시설",
        description: "숲나들e에서 운영 정보와 예약 일정을 다시 확인해야 해요.",
      },
    ],
  },
  {
    id: 5,
    name: "수락휴",
    type: "숲속 숙소",
    address: "서울특별시 노원구",
    region: "서울 노원구",
    regionCluster: "서울",
    source: "또 떠나는 남자",
    sourceTitle: "이 가격에 이 정도 숙소는 진짜 말이 안 되죠 | 수락산 수락휴",
    sourceUrl: "https://www.youtube.com/watch?v=B-S8tcLiEn0",
    sourceThumbnailUrl: "https://i.ytimg.com/vi/B-S8tcLiEn0/hqdefault.jpg",
    mapUrl:
      "https://map.naver.com/p/search/%EC%88%98%EB%9D%BD%ED%9C%B4",
    highlights: [
      {
        label: "도심 가까운 숲",
        description: "서울 안에서 숲에 머무는 선택지를 찾을 때 살펴볼 수 있어요.",
      },
      {
        label: "영상 숙박기",
        description: "객실과 주변 환경을 실제 숙박 흐름에 따라 볼 수 있어요.",
      },
    ],
  },
  {
    id: 6,
    name: "기억의 사원",
    type: "독채 스테이",
    address: "경기도 가평군",
    region: "경기 가평군",
    regionCluster: "경기",
    source: "숙소왕",
    sourceTitle: "가평 노천탕 펜션 추천, 감성 숙소부터 럭셔리 풀빌라까지",
    sourceUrl: "https://www.youtube.com/watch?v=MBaQXti0v8Q",
    sourceThumbnailUrl: "https://i.ytimg.com/vi/MBaQXti0v8Q/hqdefault.jpg",
    mapUrl:
      "https://map.naver.com/p/search/%EA%B0%80%ED%8F%89%20%EA%B8%B0%EC%96%B5%EC%9D%98%20%EC%82%AC%EC%9B%90",
    highlights: [
      {
        label: "건축적인 공간",
        description: "객실의 형태와 주변 풍경이 머무름의 중심이 되는 스테이예요.",
      },
      {
        label: "가평의 자연",
        description: "도심을 벗어나 숙소 안에서 시간을 보내는 여행에 어울려요.",
      },
    ],
  },
];
