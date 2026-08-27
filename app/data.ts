export type HollandType = "R" | "I" | "A" | "S" | "E" | "C";

export interface Question {
  id: number;
  text: string;
  type: HollandType;
  emoji: string;
}

export const HOLLAND_QUESTIONS: Question[] = [
  { id: 1, text: "드론, 3D 프린터 등 새로운 기계를 조작하고 결과물을 만드는 것이 즐겁다.", type: "R", emoji: "🤖" },
  { id: 2, text: "가구 조립이나 전자제품 수리처럼 손끝의 감각을 사용하는 일을 잘한다.", type: "R", emoji: "🔧" },
  { id: 3, text: "실내에 앉아있는 것보다 야외에서 몸을 움직이며 땀 흘리는 활동을 선호한다.", type: "R", emoji: "🏃" },
  { id: 4, text: "식물을 키우거나 동물을 돌보는 등 생명체를 다루는 일에 관심이 있다.", type: "R", emoji: "🌿" },
  { id: 5, text: "복잡한 설계도나 지도를 보고 입체적인 구조를 파악하는 것이 빠르다.", type: "R", emoji: "📐" },
  { id: 6, text: "운동 경기에서 전략보다는 신체적인 능력과 기술을 발휘하는 포지션이 좋다.", type: "R", emoji: "⚽" },
  { id: 7, text: "사회 이슈나 자연 현상을 볼 때 근본적인 원인이 무엇인지 분석하려 한다.", type: "I", emoji: "🔬" },
  { id: 8, text: "수학 난제나 추리 소설의 범인을 찾을 때까지 끈질기게 파고든다.", type: "I", emoji: "🧩" },
  { id: 9, text: "객관적인 데이터와 통계 자료를 근거로 주장하는 것을 선호한다.", type: "I", emoji: "📊" },
  { id: 10, text: "인공지능, 우주, 뇌과학 등 미지의 영역을 탐구하는 다큐멘터리를 즐겨 본다.", type: "I", emoji: "🌌" },
  { id: 11, text: "실험을 통해 가설을 검증하고 새로운 사실을 발견했을 때 희열을 느낀다.", type: "I", emoji: "⚗️" },
  { id: 12, text: "논리적 모순을 찾아내거나 비판적으로 사고하는 토론 수업이 재미있다.", type: "I", emoji: "💭" },
  { id: 13, text: "정해진 양식보다는 나만의 스타일로 PPT나 보고서를 꾸미는 것을 좋아한다.", type: "A", emoji: "🎨" },
  { id: 14, text: "글, 그림, 영상, 음악 등을 통해 나의 감정을 표현하는 것이 익숙하다.", type: "A", emoji: "🎭" },
  { id: 15, text: "남들이 생각하지 못한 기발한 아이디어로 친구들을 놀라게 한 적이 있다.", type: "A", emoji: "💡" },
  { id: 16, text: "자유로운 분위기에서 상상력을 발휘할 수 있는 환경을 선호한다.", type: "A", emoji: "🦋" },
  { id: 17, text: "영화나 소설을 볼 때 등장인물의 감정에 깊이 이입하여 눈물을 흘리곤 한다.", type: "A", emoji: "🎬" },
  { id: 18, text: "유행을 따르기보다 나만의 개성이 드러나는 옷이나 소품을 좋아한다.", type: "A", emoji: "👗" },
  { id: 19, text: "친구의 고민을 들어주고 그들의 감정을 위로해 주는 데서 보람을 느낀다.", type: "S", emoji: "💬" },
  { id: 20, text: "어려운 개념을 친구들이 이해하기 쉽게 설명해 주는 것을 잘한다.", type: "S", emoji: "👨‍🏫" },
  { id: 21, text: "봉사활동이나 멘토링처럼 타인의 성장을 돕는 활동에 적극적이다.", type: "S", emoji: "🤝" },
  { id: 22, text: "혼자 일하는 것보다 팀원들과 협력하여 시너지를 내는 것을 선호한다.", type: "S", emoji: "👥" },
  { id: 23, text: "사회적 약자나 인권 문제에 관심이 많고 이를 개선하고 싶다.", type: "S", emoji: "❤️" },
  { id: 24, text: "낯선 사람과도 금방 친해지고 대화를 이끌어가는 사교성이 있다.", type: "S", emoji: "😊" },
  { id: 25, text: "학급 회장이나 동아리 대표처럼 리더십을 발휘하는 자리가 편하다.", type: "E", emoji: "👑" },
  { id: 26, text: "목표를 달성하기 위해 사람들을 설득하고 협상하는 과정이 즐겁다.", type: "E", emoji: "🎯" },
  { id: 27, text: "실패를 두려워하기보다 도전적인 과제에 부딪혀 성취하는 것을 즐긴다.", type: "E", emoji: "🚀" },
  { id: 28, text: "나의 노력에 따라 보상이 확실하게 주어지는 경쟁적인 환경을 선호한다.", type: "E", emoji: "🏆" },
  { id: 29, text: "경제 흐름, 창업, 마케팅 전략 등 비즈니스 세계에 관심이 많다.", type: "E", emoji: "💼" },
  { id: 30, text: "대중 앞에서 나의 의견을 발표하고 주목받는 것을 즐긴다.", type: "E", emoji: "🎤" },
  { id: 31, text: "계획을 세워 시간과 돈을 체계적으로 관리하는 습관이 있다.", type: "C", emoji: "📅" },
  { id: 32, text: "문서의 오타를 찾거나 숫자를 정확하게 계산하는 꼼꼼함이 있다.", type: "C", emoji: "✏️" },
  { id: 33, text: "정해진 규칙과 매뉴얼을 준수하며 안정적으로 일하는 것을 선호한다.", type: "C", emoji: "📋" },
  { id: 34, text: "복잡한 자료를 보기 좋게 정리하고 분류하는 것을 잘한다.", type: "C", emoji: "📂" },
  { id: 35, text: "예측 불가능한 모험보다는 확실하고 안전한 선택을 하는 편이다.", type: "C", emoji: "🛡️" },
  { id: 36, text: "책임감이 강하고 맡은 일은 끝까지 성실하게 마무리한다.", type: "C", emoji: "💪" },
];

export interface JobData {
  code: string;
  money: number;
  wlb: number;
  culture: number;
  location: number;
  stability: number;
  company: string;
  salary: string;
  region: string;
  high_general: string[];
  high_career: string[];
  majors: string[];
  universities: string[];
  curriculum: Record<string, string[]>;
  certificates: string[];
  experience: string[];
  internships: string[];
  steps: string[];
}

export const JOBS_DATA: Record<string, JobData> = {
  "소프트웨어 개발자": {
    code: "IR", money: 50, wlb: 25, culture: 35, location: 15, stability: 20,
    company: "세종/청주 IT 기업", salary: "45~55M", region: "청주, 세종",
    high_general: ["수학I/II", "미적분", "물리학I", "정보"],
    high_career: ["인공지능 수학", "정보과학"],
    majors: ["컴퓨터공학", "소프트웨어학", "정보보안"],
    universities: ["충북대학교", "한국교통대학교", "청주대학교"],
    curriculum: {
      "1학년": ["프로그래밍 기초", "자료구조", "컴퓨터 구조", "이산수학"],
      "2학년": ["알고리즘", "웹 프로그래밍", "데이터베이스", "운영체제"],
      "3학년": ["고급 프로그래밍", "AI/ML 기초", "소프트웨어 엔지니어링", "캡스톤 프로젝트"],
      "4학년": ["취업 준비", "포트폴리오 구축", "인턴십/현장실습"],
    },
    certificates: ["정보처리기사", "AWS 공인 자격증"],
    experience: ["개인 프로젝트·포트폴리오", "코딩테스트 준비(백준, 프로그래머스)", "오픈소스 기여"],
    internships: ["세종시 AI 스타트업", "청주 IT 기업 인턴", "KAIST 대덕 인턴"],
    steps: ["1학년: CS 기초 마스터", "2학년: 프로젝트 경험", "3학년: 코딩테스트 준비", "4학년: 취업"],
  },
  "AI 연구원": {
    code: "IR", money: 50, wlb: 20, culture: 30, location: 10, stability: 25,
    company: "KAIST 대덕캠퍼스", salary: "50~60M", region: "대덕",
    high_general: ["확률과 통계", "미적분", "정보"],
    high_career: ["실용통계", "고급 수학"],
    majors: ["컴퓨터공학", "수학", "통계학", "산업공학"],
    universities: ["KAIST", "충북대학교 수학과"],
    curriculum: {
      "1학년": ["선형대수", "확률통계", "미적분", "프로그래밍 기초"],
      "2학년": ["머신러닝 기초", "Python 데이터 분석", "수치해석", "데이터베이스"],
      "3학년": ["딥러닝", "NLP", "강화학습", "논문 읽기"],
      "4학년": ["석사 진학 또는 인턴십"],
    },
    certificates: ["데이터분석 관련 자격(ADsP, SQLD 등)"],
    experience: ["Kaggle 대회 참가", "연구실 세미나·논문 스터디", "GitHub 포트폴리오"],
    internships: ["KAIST 연구실 인턴", "대덕 공공기관 인턴"],
    steps: ["1학년: 수학 기초", "2학년: ML 입문", "3학년: 논문 리뷰", "4학년: 석사 진학"],
  },
  "반도체 공정 엔지니어": {
    code: "RI", money: 50, wlb: 15, culture: 15, location: 10, stability: 30,
    company: "SK하이닉스", salary: "48~58M", region: "음성",
    high_general: ["물리학I/II", "화학I", "미적분"],
    high_career: ["공학 일반", "고급 물리학"],
    majors: ["전자공학", "신소재공학", "화학공학"],
    universities: ["충북대학교 공과대학", "한국교통대학교"],
    curriculum: {
      "1학년": ["회로이론", "물리학", "화학", "기초공학설계"],
      "2학년": ["전자기학", "반도체 공학", "재료공학", "실험"],
      "3학년": ["공정 시뮬레이션", "반도체 소자", "신소재", "VLSI 설계"],
      "4학년": ["캡스톤 프로젝트", "현장실습"],
    },
    certificates: ["전자·반도체 관련 산업기사/기사"],
    experience: ["학부 연구실 실습", "반도체 관련 대외활동·공모전"],
    internships: ["SK하이닉스 인턴십", "삼성디스플레이"],
    steps: ["1학년: 기초과학", "2학년: 반도체 입문", "3학년: 실습 중심", "4학년: 취업"],
  },
  "공무원 (행정직)": {
    code: "CE", money: 35, wlb: 35, culture: 10, location: 30, stability: 60,
    company: "세종시청, 환경부", salary: "28~35M", region: "세종",
    high_general: ["정치와 법", "한국사", "경제"],
    high_career: ["국제 정치", "지역 이해"],
    majors: ["행정학", "경제학", "정치외교학"],
    universities: ["충북대학교 사회과학대학"],
    curriculum: {
      "1학년": ["행정학개론", "정치학", "경제학 기초"],
      "2학년": ["행정법", "공공정책론", "행정관리론"],
      "3학년": ["지방행정론", "정부예산론", "PSAT 준비"],
      "4학년": ["공무원 시험 준비"],
    },
    certificates: ["한국사능력검정시험"],
    experience: ["PSAT·공인 영어성적 준비", "모의 면접 스터디"],
    internships: ["세종시청 인턴", "중앙부처 인턴"],
    steps: ["1학년: 기초 공부", "2학년: 법령 학습", "3학년: PSAT 준비", "4학년: 필기+면접"],
  },
  "중등 교사": {
    code: "SA", money: 30, wlb: 35, culture: 25, location: 35, stability: 55,
    company: "충북 시도교육청", salary: "30~40M", region: "충북 전역",
    high_general: ["교육학", "전공 관련 과목"],
    high_career: ["교육학", "심리학"],
    majors: ["사범대학 (해당 전공)"],
    universities: ["충북대학교 사범대학", "한국교통대학교"],
    curriculum: {
      "1학년": ["교육학개론", "심리학", "전공기초"],
      "2학년": ["교재와 교수법", "전공심화", "교과실습"],
      "3학년": ["교실경영", "임용고시 대비", "봉사활동"],
      "4학년": ["임용고시 합격", "교생실습"],
    },
    certificates: ["교원자격증(중등 2급 정교사)", "임용고시 합격"],
    experience: ["교육봉사", "방과후·멘토링 활동"],
    internships: ["충북 학교 교생실습"],
    steps: ["1학년: 교육학 기초", "2학년: 전공 심화", "3학년: 임용 준비", "4학년: 합격"],
  },
  "경영 컨설턴트": {
    code: "EC", money: 55, wlb: 5, culture: 40, location: 25, stability: 15,
    company: "전략 컨설팅 회사", salary: "50~70M", region: "세종, 청주",
    high_general: ["경제", "사회문화", "영어회화"],
    high_career: ["국제 경제", "사회문제 탐구"],
    majors: ["경영학", "경제학", "산업공학"],
    universities: ["충북대학교 경영대학"],
    curriculum: {
      "1학년": ["경영학개론", "경제학", "회계학 기초"],
      "2학년": ["마케팅", "재무관리", "조직론"],
      "3학년": ["전략경영론", "데이터 분석", "케이스 스터디"],
      "4학년": ["컨설팅 인턴십"],
    },
    certificates: ["GMAT 또는 관련 적성·어학 시험"],
    experience: ["케이스 스터디 동아리", "인턴십 경험", "CPA 등 관련 자격 준비"],
    internships: ["컨설팅 펌 인턴", "기업 전략실 인턴"],
    steps: ["1학년: 경영 기초", "2학년: 함수 능력", "3학년: Case 분석", "4학년: 컨설팅펌"],
  },
  "의사": {
    code: "SI", money: 60, wlb: 10, culture: 15, location: 20, stability: 60,
    company: "대학병원, 종합병원", salary: "60~80M", region: "청주, 세종",
    high_general: ["생명과학I", "화학I", "미적분"],
    high_career: ["생명과학II", "화학II"],
    majors: ["의예과 → 의학과"],
    universities: ["충북대학교 의과대학"],
    curriculum: {
      "1~2학년": ["기초의학 (해부학, 생리학, 약리학)"],
      "3~4학년": ["임상의학 실습"],
      "5~6학년": ["인턴/레지던트 준비"],
    },
    certificates: ["의사 국가고시", "전문의 자격"],
    experience: ["임상실습", "학술 동아리·봉사활동"],
    internships: ["의과대학 임상실습", "병원 인턴"],
    steps: ["1학년: 기초과학", "2학년: 의학 입문", "3~4학년: 임상실습", "5~6학년: 전문의"],
  },
};

export const VALUE_KEYS = ["돈", "워라밸", "문화", "근무지", "안정성"] as const;
export type ValueKey = (typeof VALUE_KEYS)[number];
