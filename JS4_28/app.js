// node app.js 로 결과 확인
// 정답 :
// 08:30에 출발하는 A123 항공편의 게이트가 5로 변경되었습니다.
// 09:45에 B456 항공편은 게이트 2에서 출발합니다
// 11:00에 출발하는 C789 항공편의 게이트가 7로 변경되었습니다.
// 12:15에 D101 항공편은 게이트 4에서 출발합니다

// 항공편 정보를 담고 있는 객체들의 배열입니다.
// 각 항공편은 편명(number), 게이트(gate), 출발 시간(time) 정보를 가집니다.
const flightsInfo = [
  { number: "A123", gate: "1", time: "08:30" },
  { number: "B456", gate: "2", time: "09:45" },
  { number: "C789", gate: "3", time: "11:00" },
  { number: "D101", gate: "4", time: "12:15" },
];

// 게이트 변경 정보를 담고 있는 객체입니다.
// key는 항공편명(number), value는 새로운 게이트 번호입니다.
// 이 객체를 사용해 특정 항공편의 게이트 변경 여부를 쉽게 확인할 수 있습니다.
const gateUpdates = {
  A123: "5",
  C789: "7",
};

// 1. 원본 항공편 정보(flightsInfo)를 업데이트합니다.
// forEach를 사용해 flightsInfo 배열의 각 항공편(flight)을 순회합니다.
flightsInfo.forEach((flight) => {
  // gateUpdates 객체에 현재 항공편 번호(flight.number)와 일치하는 키가 있는지 확인합니다.
  // (예: gateUpdates['A123']는 '5'를 반환하므로 true, gateUpdates['B456']는 undefined를 반환하므로 false)
  if (gateUpdates[flight.number]) {
    // 일치하는 키가 있다면, 해당 항공편의 게이트(flight.gate)를 새로운 게이트 번호로 변경합니다.
    // 이 코드는 원본 flightsInfo 배열의 내용을 직접 수정합니다(mutation).
    flight.gate = gateUpdates[flight.number];
  }
});

// 2. 사용자에게 보여줄 안내 메시지를 생성합니다.
// map을 사용해 (업데이트된) flightsInfo 배열을 기반으로 새로운 메시지 배열(flightsInfoMsg)을 생성합니다.
const flightsInfoMsg = flightsInfo.map((flight) => {
  // 다시 한번 게이트 변경이 있었던 항공편인지 확인합니다.
  if (gateUpdates[flight.number]) {
    // 게이트가 변경된 항공편에 대한 안내 메시지를 생성하여 반환합니다.
    return `${flight.time}에 출발하는 ${flight.number} 항공편의 게이트가 ${
      gateUpdates[flight.number] // 변경된 새 게이트 번호를 사용합니다.
    }로 변경되었습니다.`;
  } else {
    // 게이트 변경이 없는 항공편에 대한 안내 메시지를 생성하여 반환합니다.
    return `${flight.time}에 ${flight.number} 항공편은 게이트 ${flight.gate}에서 출발합니다`;
  }
});

// 3. 생성된 메시지를 콘솔에 출력합니다.
// forEach를 사용해 flightsInfoMsg 배열의 각 메시지를 순회하며 콘솔에 출력합니다.
flightsInfoMsg.forEach((infoMessage) => {
  console.log(infoMessage);
});
