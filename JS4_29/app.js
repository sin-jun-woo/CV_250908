// node app.js 로 결과 확인
// 정답 : 화성 탐사 대표 :  김지우

// 화성 탐사 지원자들의 정보를 담고 있는 객체 배열입니다.
// 각 지원자는 이름(name), 나이(age), 우주 비행 경험 유무(hasSpaceExperience) 정보를 가집니다.
const applicants = [
  {
    name: "이태영",
    age: 56,
    hasSpaceExperience: false,
  },
  {
    name: "김지우",
    age: 34,
    hasSpaceExperience: true,
  },
  {
    name: "박하늘",
    age: 29,
    hasSpaceExperience: true,
  },
  {
    name: "최전재",
    age: 41,
    hasSpaceExperience: false,
  },
];

// 1. 자격 요건에 맞는 지원자 필터링
// applicants 배열에서 filter 메서드를 사용해 나이가 50세 미만인 지원자만 골라 새로운 배열(eligibleApplicants)을 만듭니다.
// filter는 조건에 맞는 모든 요소를 찾아 새 배열로 반환합니다.
// 결과: [김지우, 박하늘, 최전재] 객체들이 담긴 배열이 생성됩니다.
const eligibleApplicants = applicants.filter((applicant) => applicant.age < 50);

// 2. 필터링된 지원자 중에서 대표 선발
// eligibleApplicants 배열에서 find 메서드를 사용해 우주 비행 경험이 있는(hasSpaceExperience가 true인) 첫 번째 지원자를 찾습니다.
// find는 조건에 맞는 첫 번째 요소 하나만 찾으면 즉시 검색을 멈추고 해당 요소를 반환합니다.
// 결과: '김지우' 객체가 leader 상수에 할당됩니다.
const leader = eligibleApplicants.find(
  (applicant) => applicant.hasSpaceExperience
);

// 최종적으로 선발된 대표의 이름을 콘솔에 출력합니다.
console.log("화성 탐사 대표 : ", leader.name);
