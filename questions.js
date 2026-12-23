// DAY별 빈칸 문제. 형식만 Daily Checkup을 따르고 문장은 새로 쓴 것.
// 한 묶음 = 보기 5개(bank) + 문장 4개 [문장, 정답, 해석]
window.CHECKUPS = {
  "1": [
    {
      bank: ["resume", "recruit", "payroll", "degree", "diligent"],
      items: [
        ["Please attach your ___ and a cover letter to the online application form.", "resume", "온라인 지원서에 이력서와 자기소개서를 첨부해 주세요."],
        ["The firm plans to ___ twenty new engineers before the spring.", "recruit", "그 회사는 봄이 되기 전에 신입 엔지니어 20명을 모집할 계획이다."],
        ["Overtime pay will be added to the monthly ___.", "payroll", "초과 근무 수당은 월 급여 명부에 더해집니다."],
        ["A master's ___ in accounting is preferred for this role.", "degree", "이 직무는 회계학 석사 학위 소지자를 우대합니다."]
      ]
    },
    {
      bank: ["requirement", "eligible", "proficiency", "reference", "hire"],
      items: [
        ["Three years of sales experience is a basic ___ for the position.", "requirement", "3년의 영업 경력은 그 직책의 기본 요건이다."],
        ["Only full-time employees are ___ for the dental plan.", "eligible", "정규직 직원만 치과 보험을 받을 자격이 있다."],
        ["Applicants must take a written test to prove their ___ in Japanese.", "proficiency", "지원자는 일본어 능숙도를 증명하기 위해 필기시험을 봐야 한다."],
        ["Ms. Lee asked her former manager to write a ___ letter.", "reference", "이 씨는 전 관리자에게 추천서를 써 달라고 부탁했다."]
      ]
    }
  ],
  "2": [
    {
      bank: ["comply", "refrain", "attire", "access", "exception"],
      items: [
        ["All visitors must ___ with the safety rules inside the factory.", "comply", "모든 방문객은 공장 안에서 안전 수칙을 준수해야 한다."],
        ["Passengers are asked to ___ from using their phones during takeoff.", "refrain", "승객들은 이륙 중 휴대전화 사용을 삼가 달라고 요청받는다."],
        ["Business ___ is expected at the annual shareholders' meeting.", "attire", "연례 주주총회에서는 정장 차림이 요구된다."],
        ["Only managers have ___ to the salary database.", "access", "관리자만 급여 데이터베이스 이용 권한이 있다."]
      ]
    },
    {
      bank: ["approval", "thoroughly", "prohibits", "enable", "regulations"],
      items: [
        ["The budget cannot be spent without the director's ___.", "approval", "그 예산은 이사의 승인 없이 쓸 수 없다."],
        ["Please read the contract ___ before you sign it.", "thoroughly", "서명하기 전에 계약서를 꼼꼼히 읽어 주세요."],
        ["Company policy ___ smoking anywhere in the building.", "prohibits", "회사 방침은 건물 어디에서도 흡연을 금지한다."],
        ["The new software will ___ staff to work from home.", "enable", "새 소프트웨어는 직원들이 재택근무를 할 수 있게 해줄 것이다."]
      ]
    }
  ],
  "3": [
    {
      bank: ["headquarters", "submit", "colleague", "extension", "entire"],
      items: [
        ["The company will move its ___ from Busan to Seoul next year.", "headquarters", "그 회사는 내년에 본사를 부산에서 서울로 옮길 것이다."],
        ["Employees should ___ their vacation requests to the HR office.", "submit", "직원들은 휴가 신청서를 인사과에 제출해야 한다."],
        ["The team could not finish on time, so the client gave them a two-day ___.", "extension", "팀이 제때 끝내지 못하자 고객이 이틀을 연장해 주었다."],
        ["The ___ staff is required to attend the safety training.", "entire", "전 직원이 안전 교육에 참석해야 한다."]
      ]
    },
    {
      bank: ["remind", "efficiently", "demanding", "attendance", "concentrate"],
      items: [
        ["I am writing to ___ you that the meeting starts at 9 a.m.", "remind", "회의가 오전 9시에 시작한다는 것을 다시 알려드리려고 씁니다."],
        ["The new system helps the warehouse process orders more ___.", "efficiently", "새 시스템은 창고가 주문을 더 효율적으로 처리하도록 돕는다."],
        ["___ at the weekly meeting is mandatory for all team leaders.", "attendance", "주간 회의 참석은 모든 팀장에게 의무이다."],
        ["It is hard to ___ on work with construction noise outside.", "concentrate", "밖에서 공사 소음이 나면 일에 집중하기 어렵다."]
      ]
    }
  ],
  "4": [
    {
      bank: ["confidential", "conduct", "responsible", "leading", "hardly"],
      items: [
        ["Employee medical records are strictly ___ and kept in a locked cabinet.", "confidential", "직원의 의료 기록은 엄격히 기밀이며 잠긴 캐비닛에 보관된다."],
        ["The research team will ___ a customer survey next month.", "conduct", "연구팀은 다음 달에 고객 설문조사를 실시할 것이다."],
        ["Mr. Park is ___ for training all new sales staff.", "responsible", "박 씨는 모든 신입 영업 직원의 교육을 책임지고 있다."],
        ["With the highest sales for five years, Hanbit is the ___ brand in the market.", "leading", "5년 연속 최고 매출을 낸 한빛은 업계 선두 브랜드이다."]
      ]
    },
    {
      bank: ["assign", "voluntarily", "satisfied", "adjust", "directory"],
      items: [
        ["The manager will ___ each intern a specific task.", "assign", "관리자는 인턴마다 특정 업무를 배정할 것이다."],
        ["Over thirty staff members ___ joined the weekend cleanup.", "voluntarily", "30명이 넘는 직원이 주말 청소에 자발적으로 참여했다."],
        ["Most customers were ___ with the quick delivery service.", "satisfied", "대부분의 고객은 빠른 배송 서비스에 만족했다."],
        ["You can find her extension number in the company ___.", "directory", "그녀의 내선 번호는 회사 주소록에서 찾을 수 있다."]
      ]
    }
  ],
  "5": [
    {
      bank: ["implement", "outstanding", "promptly", "replacement", "aware"],
      items: [
        ["The city will ___ a new parking policy starting in March.", "implement", "그 시는 3월부터 새 주차 정책을 시행할 것이다."],
        ["Ms. Choi received an award for her ___ customer service.", "outstanding", "최 씨는 뛰어난 고객 응대로 상을 받았다."],
        ["The training session will begin ___ at 10 a.m., so do not be late.", "promptly", "교육은 오전 10시 정각에 시작하니 늦지 마세요."],
        ["If the product is damaged, we will send a free ___ within a week.", "replacement", "제품이 파손되었다면 일주일 안에 무료 교체품을 보내드립니다."]
      ]
    },
    {
      bank: ["compliance", "expertise", "accessible", "compile", "apparently"],
      items: [
        ["All factories are inspected to ensure ___ with environmental laws.", "compliance", "모든 공장은 환경법 준수를 확인하기 위해 점검을 받는다."],
        ["We hired a consultant for her ___ in online marketing.", "expertise", "우리는 온라인 마케팅 전문 지식을 보고 그 컨설턴트를 고용했다."],
        ["The new library is easily ___ by subway.", "accessible", "새 도서관은 지하철로 쉽게 갈 수 있다."],
        ["Please ___ the sales figures from each branch into one report.", "compile", "각 지점의 매출 수치를 하나의 보고서로 모아 주세요."]
      ]
    }
  ]
};
