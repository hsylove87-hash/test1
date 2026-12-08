// 컨디션, 시간, 목표 조합별 맞춤 운동 데이터베이스 및 루틴 생성기

export const CONDITIONS = [
  {
    id: 'good',
    label: '좋음',
    emoji: '✨',
    subtitle: '에너지가 충분해요',
    badgeClass: 'tone-good',
    advice: '활력 넘치는 컨디션에 맞춰 조금 더 탄탄하고 리듬감 있는 루틴을 준비했어요.'
  },
  {
    id: 'normal',
    label: '보통',
    emoji: '🌿',
    subtitle: '무난한 하루예요',
    badgeClass: 'tone-normal',
    advice: '부담 없이 몸을 깨우고 균형을 잡을 수 있는 적당한 강도의 루틴이에요.'
  },
  {
    id: 'tired',
    label: '피곤함',
    emoji: '🌙',
    subtitle: '가볍게 회복해요',
    badgeClass: 'tone-tired',
    advice: '무리하지 않고 호흡과 이완 중심으로 피로를 풀어주는 저자극 루틴이에요.'
  }
];

export const DURATIONS = [
  { id: 30, label: '30분', subtitle: '가볍게 땀 내는 기본 루틴' },
  { id: 60, label: '1시간', subtitle: '가장 추천하는 균형 루틴' },
  { id: 120, label: '2시간', subtitle: '충분한 집중 트레이닝' }
];

export const GOALS = [
  { id: 'stretching', label: '스트레칭', icon: '🧘', focus: '유연성 · 이완' },
  { id: 'weight_loss', label: '체중 감량', icon: '🔥', focus: '유산소 · 칼로리 소모' },
  { id: 'strength', label: '근력 향상', icon: '💪', focus: '코어 · 전신 근력' },
  { id: 'posture', label: '자세 개선', icon: '🪶', focus: '척추 · 어깨 정렬' }
];

/**
 * 목표 + 컨디션별 운동 풀
 * 각 운동은 baseSec(기본 초), repsByCondition(컨디션별 반복 횟수),
 * desc(설명), intensity(강도 태그), area(부위)를 가짐.
 * 총 운동 시간에 맞춰 3~6개 운동을 선택하고 각 카드의 시간(초/분)을 정확히 배분한다.
 */
const EXERCISE_POOLS = {
  stretching: {
    good: [
      {
        name: '전신 기지개 & 사이드 벤드',
        area: '전신 · 옆구리',
        reps: '좌우 각 8회',
        desc: '양손을 깍지 끼고 위로 길게 늘린 뒤, 호흡을 내쉬며 옆구리를 시원하게 늘려주세요.',
        weight: 1
      },
      {
        name: '다운독 & 종아리 펌핑',
        area: '등 · 햄스트링',
        reps: '좌우 번갈아 16회',
        desc: '엉덩이를 하늘로 들어 V자를 만들고 뒤꿈치를 번갈아 바닥에 누르며 뒷다리를 풀어줍니다.',
        weight: 1.2
      },
      {
        name: '런지 트위스트 스트레칭',
        area: '고관절 · 흉추',
        reps: '좌우 각 6회',
        desc: '한 발을 앞으로 내딛은 런지 자세에서 상체를 앞다리 쪽으로 비틀어 고관절과 등을 열어주세요.',
        weight: 1.3
      },
      {
        name: '비둘기 자세 (피전 포즈)',
        area: '엉덩이 · 골반',
        reps: '좌우 각 30초 유지 × 2회',
        desc: '앞다리를 접어 바닥에 두고 상체를 천천히 숙여 뭉친 둔근과 골반 주변 긴장을 깊게 풀어줍니다.',
        weight: 1.4
      },
      {
        name: '스탠딩 햄스트링 & 롤업',
        area: '허리 · 허벅지 뒤',
        reps: '천천히 8회',
        desc: '무릎을 살짝 푼 채 상체를 숙였다가 척추 마디마디를 세우듯 부드럽게 올라오세요.',
        weight: 1.1
      }
    ],
    normal: [
      {
        name: '목 & 승모근 릴리즈',
        area: '목 · 어깨',
        reps: '좌우 각 15초 × 2세트',
        desc: '고개를 옆으로 지그시 기울이고 반대쪽 어깨를 아래로 낮춰 목 옆선의 뻐근함을 풀어줍니다.',
        weight: 1
      },
      {
        name: '고양이-소 자세',
        area: '척추 · 코어',
        reps: '10회 반복',
        desc: '네발기기 자세에서 들숨에 등을 오목하게, 날숨에 등을 둥글게 말아 척추 가동성을 높여줍니다.',
        weight: 1.2
      },
      {
        name: '나비 자세 고관절 열기',
        area: '내전근 · 골반',
        reps: '20초 유지 × 3회',
        desc: '발바닥을 마주 대고 앉아 무릎을 위아래로 가볍게 흔든 뒤 상체를 편안한 만큼 숙여주세요.',
        weight: 1.2
      },
      {
        name: '앉아서 상체 비틀기',
        area: '허리 · 등',
        reps: '좌우 각 6회',
        desc: '허리를 곧게 세운 채 한 손을 반대쪽 무릎에 올리고 시선을 뒤로 보내 척추를 부드럽게 회전합니다.',
        weight: 1.1
      },
      {
        name: '누워서 무릎 당기기',
        area: '하부 허리 · 둔근',
        reps: '좌우 각 8회',
        desc: '등을 대고 누워 양 무릎 또는 한쪽 무릎을 가슴 쪽으로 부드럽게 당겨 허리 부담을 덜어주세요.',
        weight: 1.3
      }
    ],
    tired: [
      {
        name: '복식 호흡 & 어깨 힘 빼기',
        area: '호흡 · 전신 이완',
        reps: '깊은 호흡 8회',
        desc: '코로 4초간 숨을 마시고 입으로 6초간 길게 내쉬며 어깨에 들어간 불필요한 힘을 내려놓습니다.',
        weight: 1
      },
      {
        name: '아기 자세 (차일드 포즈)',
        area: '등 · 어깨 · 마음 안정',
        reps: '30초 유지 × 2~3회',
        desc: '무릎을 꿇고 엉덩이를 뒤꿈치에 얹은 뒤 팔을 앞으로 뻗어 이마를 바닥에 대고 편안히 쉽니다.',
        weight: 1.3
      },
      {
        name: '누워서 와이퍼 트위스트',
        area: '허리 · 골반',
        reps: '좌우 번갈아 10회',
        desc: '누워 무릎을 세운 채 양 무릎을 좌우로 천천히 넘기며 굳어 있는 허리 주변을 마사지합니다.',
        weight: 1.2
      },
      {
        name: '벽에 다리 올리기 (L자 다리)',
        area: '하체 순환 · 붓기 완화',
        reps: '호흡에 맞춰 유지',
        desc: '엉덩이를 벽 가까이에 대고 두 다리를 수직으로 올려 하루 동안 쌓인 다리 피로와 붓기를 풀어줍니다.',
        weight: 1.4
      },
      {
        name: '발목 돌리기 & 발가락 스트레칭',
        area: '발목 · 종아리',
        reps: '양방향 각 10회',
        desc: '앉거나 누운 상태에서 발목을 크게 원을 그리듯 돌리고 발가락을 오므렸다 펴며 말초 순환을 돕습니다.',
        weight: 1
      }
    ]
  },

  weight_loss: {
    good: [
      {
        name: '점핑 잭 (팔 벌려 뛰기)',
        area: '전신 유산소',
        reps: '30회 × 2~3세트',
        desc: '발을 벌리며 팔을 머리 위로 크게 모으고, 리드미컬한 템포로 심박수를 빠르게 끌어올립니다.',
        weight: 1
      },
      {
        name: '마운틴 클라이머',
        area: '코어 · 복부 · 심폐',
        reps: '좌우 합산 24회 × 2세트',
        desc: '플랭크 자세에서 엉덩이가 들리지 않게 유지하며 무릎을 가슴 쪽으로 빠르게 번갈아 당깁니다.',
        weight: 1.2
      },
      {
        name: '스쿼트 투 프론트 킥',
        area: '하체 · 둔근 · 코어',
        reps: '좌우 번갈아 16회',
        desc: '앉았다 일어나며 한 다리를 앞으로 힘차게 차올려 하체 근력과 유산소 효과를 동시에 얻습니다.',
        weight: 1.3
      },
      {
        name: '슬로우 버피 (점프 제외 가능)',
        area: '전신 고강도 연소',
        reps: '10~12회 × 2세트',
        desc: '스쿼트 자세에서 손을 짚고 다리를 뒤로 뻗었다가 다시 당겨 일어서며 전신 에너지를 태웁니다.',
        weight: 1.4
      },
      {
        name: '하이 니즈 (제자리 무릎 올리기)',
        area: '하체 · 유산소',
        reps: '30회 × 2세트',
        desc: '팔을 힘차게 흔들며 무릎을 골반 높이까지 번갈아 올려 마무리 심박수와 땀 배출을 유지합니다.',
        weight: 1.1
      }
    ],
    normal: [
      {
        name: '제자리 스텝 & 암 서클',
        area: '워밍업 · 어깨',
        reps: '30회 반복',
        desc: '가볍게 제자리 걷기를 하면서 양팔로 큰 원을 그려 체온을 올리고 관절을 부드럽게 준비합니다.',
        weight: 1
      },
      {
        name: '스텝 잭 (노점프 팔 벌려 뛰기)',
        area: '전신 유산소',
        reps: '좌우 합산 24회 × 2세트',
        desc: '점프 없이 한 발씩 옆으로 딛으며 양팔을 머리 위로 들어 무릎 충격은 줄이고 칼로리를 태웁니다.',
        weight: 1.1
      },
      {
        name: '와이드 스쿼트 펄스',
        area: '허벅지 안쪽 · 엉덩이',
        reps: '15회 × 2세트',
        desc: '다리를 어깨보다 넓게 벌리고 앉아 엉덩이 높이를 낮춘 상태에서 작게 반동을 주며 자극을 줍니다.',
        weight: 1.2
      },
      {
        name: '스탠딩 크로스 니업',
        area: '복부 · 옆구리',
        reps: '좌우 합산 20회 × 2세트',
        desc: '양손을 머리 뒤에 두고 대각선 팔꿈치와 무릎이 만나도록 당기며 복부 지방 연소를 돕습니다.',
        weight: 1.2
      },
      {
        name: '백 런지 교차',
        area: '하체 · 균형감각',
        reps: '좌우 번갈아 14회',
        desc: '한 다리를 뒤로 크게 빼며 무릎을 굽혔다가 앞발 뒤꿈치 힘으로 일어나 큰 근육을 사용합니다.',
        weight: 1.3
      }
    ],
    tired: [
      {
        name: '파워 워킹 제자리 걸음',
        area: '기초 순환 · 유산소',
        reps: '리듬에 맞춰 40걸음 × 2세트',
        desc: '충격 없이 발바닥 전체를 굴리듯 걸으며 팔꿈치를 뒤로 당겨 부드럽게 열량을 소비합니다.',
        weight: 1.1
      },
      {
        name: '사이드 스텝 & 체스트 오픈',
        area: '등 · 가슴 · 하체',
        reps: '좌우 합산 20회',
        desc: '좌우로 한 걸음씩 이동하며 양팔을 옆으로 활짝 벌려 가슴을 펴고 순환을 촉진합니다.',
        weight: 1
      },
      {
        name: '하프 스쿼트 & 카프 레이즈',
        area: '허벅지 · 종아리',
        reps: '12회 × 2세트',
        desc: '깊게 내려가지 않는 가벼운 스쿼트 후 일어나면서 뒤꿈치를 들어 종아리 펌핑을 더해줍니다.',
        weight: 1.2
      },
      {
        name: '스탠딩 사이드 레그 리프트',
        area: '옆 엉덩이 · 코어',
        reps: '좌우 각 12회',
        desc: '의자나 벽을 가볍게 짚고 서서 다리를 옆으로 천천히 들어 올리며 하체 라인을 정리합니다.',
        weight: 1.1
      },
      {
        name: '느린 복부 비틀기 스텝',
        area: '복부 · 허리',
        reps: '좌우 합산 16회',
        desc: '무릎을 살짝 들며 상체를 부드럽게 비틀어 피곤한 날에도 무리 없이 대사를 유지합니다.',
        weight: 1.1
      }
    ]
  },

  strength: {
    good: [
      {
        name: '푸시업 (무릎 대고 가능)',
        area: '가슴 · 삼두 · 어깨',
        reps: '10~15회 × 2세트',
        desc: '몸통을 일직선으로 유지한 채 가슴이 바닥 가까이 갈 때까지 내려갔다 힘있게 밀어 올립니다.',
        weight: 1.2
      },
      {
        name: '딥 바디웨이트 스쿼트',
        area: '대퇴사두 · 둔근',
        reps: '15회 × 2세트',
        desc: '발뒤꿈치에 무게를 싣고 허벅지가 바닥과 평행해질 때까지 앉은 뒤 엉덩이 힘으로 일어납니다.',
        weight: 1.3
      },
      {
        name: '포암 플랭크 홀드',
        area: '코어 전면 · 어깨 안정성',
        reps: '30~40초 유지 × 2세트',
        desc: '팔꿈치를 어깨 아래에 두고 복부와 엉덩이에 힘을 줘 머리부터 발끝까지 단단한 판자를 만듭니다.',
        weight: 1.1
      },
      {
        name: '스플릿 스쿼트 (고정 런지)',
        area: '하체 근력 · 균형',
        reps: '좌우 각 10회 × 2세트',
        desc: '앞뒤로 발을 고정한 상태에서 수직으로 내려갔다 올라오며 허벅지와 엉덩이 근력을 집중 강화합니다.',
        weight: 1.4
      },
      {
        name: '슈퍼맨 백 익스텐션',
        area: '척추기립근 · 둔근',
        reps: '12회 × 2세트',
        desc: '엎드린 상태에서 가슴과 다리를 동시에 들어 올려 등 뒤쪽 근력과 탄탄한 코어 후면을 만듭니다.',
        weight: 1.1
      }
    ],
    normal: [
      {
        name: '인클라인 푸시업 (벽/테이블 활용)',
        area: '상체 · 가슴 · 팔',
        reps: '12회 × 2세트',
        desc: '벽이나 단단한 테이블을 짚고 몸을 기울인 뒤 팔꿈치를 굽혔다 펴며 부담 없이 상체를 단련합니다.',
        weight: 1.1
      },
      {
        name: '기본 체어 스쿼트',
        area: '하체 전반',
        reps: '12~15회 × 2세트',
        desc: '의자에 살짝 걸터앉는 느낌으로 엉덩이를 뒤로 빼며 앉았다가 코어 힘을 주며 일어납니다.',
        weight: 1.2
      },
      {
        name: '글루트 브릿지',
        area: '둔근 · 햄스트링 · 허리',
        reps: '15회 × 2세트',
        desc: '무릎을 세우고 누워 엉덩이를 들어 올려 어깨-골반-무릎이 일직선이 되게 1초간 조여줍니다.',
        weight: 1.2
      },
      {
        name: '버드독 (Bird-Dog)',
        area: '코어 · 등 · 균형',
        reps: '좌우 번갈아 12회',
        desc: '네발기기 자세에서 오른팔과 왼다리를 동시에 길게 뻗어 몸통이 흔들리지 않도록 버텨줍니다.',
        weight: 1.3
      },
      {
        name: '사이드 플랭크 (무릎 대고)',
        area: '옆구리 코어 · 골반',
        reps: '좌우 각 20초 × 2세트',
        desc: '옆으로 누워 아래쪽 팔꿈치로 지지하고 엉덩이를 들어 올려 복사근과 고관절을 안정시킵니다.',
        weight: 1.1
      }
    ],
    tired: [
      {
        name: '월 싯 (벽에 기대어 앉기)',
        area: '허벅지 근지구력',
        reps: '25~30초 유지 × 2세트',
        desc: '벽에 등을 기대고 무릎을 편한 각도로 굽혀 관절 움직임을 최소화하면서 하체 힘을 지킵니다.',
        weight: 1.2
      },
      {
        name: '월 푸시업 (벽 짚고 팔굽혀펴기)',
        area: '가슴 · 어깨 · 팔',
        reps: '12회 × 2세트',
        desc: '벽에서 한 걸음 떨어져 서서 천천히 가슴을 벽 쪽으로 보냈다 밀어내며 가볍게 상체를 자극합니다.',
        weight: 1
      },
      {
        name: '데드 버그 (천천히)',
        area: '속근육 코어 · 허리 보호',
        reps: '좌우 번갈아 10회',
        desc: '허리를 바닥에 밀착시킨 채 팔과 반대쪽 다리를 천천히 내렸다 올려 허리 부담 없는 코어를 키웁니다.',
        weight: 1.3
      },
      {
        name: '슬로우 브릿지 홀드',
        area: '엉덩이 · 허리 안정',
        reps: '10회 (상단 2초 정지)',
        desc: '누운 상태에서 엉덩이를 천천히 올리고 정점에서 2초 머물며 뭉치지 않게 둔근을 활성화합니다.',
        weight: 1.2
      },
      {
        name: '스탠딩 카프 레이즈',
        area: '종아리 · 발목 근력',
        reps: '15회 × 2세트',
        desc: '벽을 짚고 서서 뒤꿈치를 천천히 높게 들었다 내리며 제2의 심장인 종아리 근력을 챙깁니다.',
        weight: 1
      }
    ]
  },

  posture: {
    good: [
      {
        name: '월 엔젤 (벽 대고 날개뼈 움직이기)',
        area: '어깨 · 등 상부',
        reps: '10회 × 2세트',
        desc: '뒤통수, 등, 엉덩이를 벽에 붙이고 팔을 W자에서 Y자로 올리며 굽은 어깨를 펴줍니다.',
        weight: 1.2
      },
      {
        name: 'Y-T-W 숄더 로테이션',
        area: '등 하부 · 회전근개',
        reps: '각 동작 8회 × 2세트',
        desc: '상체를 살짝 숙이거나 엎드려 팔로 Y, T, W 모양을 그리며 말린 어깨를 뒤로 당겨줍니다.',
        weight: 1.3
      },
      {
        name: '오픈 북 흉추 회전',
        area: '가슴 · 등 가운데',
        reps: '좌우 각 8회',
        desc: '옆으로 누워 위쪽 팔을 책장을 넘기듯 반대쪽으로 활짝 열어 굳은 흉추 가동성을 회복합니다.',
        weight: 1.2
      },
      {
        name: '굿모닝 힙 힌지',
        area: '척추 정렬 · 햄스트링',
        reps: '12회 × 2세트',
        desc: '등을 곧게 편 채 고관절을 뒤로 접어 상체를 숙였다 올라오며 바른 허리 각도를 익힙니다.',
        weight: 1.1
      },
      {
        name: '힙 플렉서 & 가슴 열기 런지',
        area: '장요근 · 흉근',
        reps: '좌우 각 20초 유지',
        desc: '앞뒤로 다리를 벌리고 양팔을 위로 뻗어 오래 앉아 짧아진 고관절 앞쪽과 가슴을 펴줍니다.',
        weight: 1.2
      }
    ],
    normal: [
      {
        name: '턱 당기기 (친 턱 · 거북목 교정)',
        area: '경추 · 목 뒤',
        reps: '10회 (3초 유지)',
        desc: '정면을 본 상태에서 턱을 목 쪽으로 수평 이동하듯 가볍게 당겨 앞쪽으로 쏠린 목 정렬을 맞춥니다.',
        weight: 1
      },
      {
        name: '깍지 껴서 가슴 활짝 펴기',
        area: '대흉근 · 쇄골',
        reps: '20초 유지 × 2회',
        desc: '등 뒤에서 손을 깍지 끼고 아래로 내리며 가슴을 앞쪽으로 열어 라운드 숄더를 완화합니다.',
        weight: 1.1
      },
      {
        name: '어깨 으쓱 & 날개뼈 모으기',
        area: '승모근 · 능형근',
        reps: '12회 반복',
        desc: '어깨를 귀 쪽으로 올렸다가 툭 떨어뜨린 뒤, 양 날개뼈 사이로 연필을 끼우듯 뒤로 모아줍니다.',
        weight: 1.1
      },
      {
        name: '네발기기 흉추 로테이션',
        area: '등 상부 · 코어',
        reps: '좌우 각 8회',
        desc: '한 손을 머리 뒤에 대고 팔꿈치를 천장 쪽으로 열어 올리며 굳은 등 근육을 깨워줍니다.',
        weight: 1.3
      },
      {
        name: '골반 틸트 (전·후방 경사 찾기)',
        area: '골반 중립 · 하부 허리',
        reps: '12회 천천히',
        desc: '바르게 서거나 누워 골반을 앞뒤로 부드럽게 기울여 허리에 가장 편안한 중립 자세를 찾습니다.',
        weight: 1.1
      }
    ],
    tired: [
      {
        name: '앉아서 목 옆선 & 후두하근 풀기',
        area: '목 뒤 · 두통 완화',
        reps: '좌우 각 15초 유지',
        desc: '의자에 편히 앉아 손을 머리 위에 가볍게 얹고 목 뒤와 옆선을 부드럽게 늘려 긴장을 풉니다.',
        weight: 1
      },
      {
        name: '문틀/가슴 열기 스트레칭',
        area: '가슴 · 앞쪽 어깨',
        reps: '20초 유지 × 2회',
        desc: '양팔을 양옆으로 살짝 벌려 가슴을 천천히 내밀며 굽었던 상체가 자연스럽게 펴지도록 둡니다.',
        weight: 1.1
      },
      {
        name: '바닥에 누워 날개뼈 내려놓기',
        area: '어깨 · 등 전체',
        reps: '호흡 8회 동안 이완',
        desc: '무릎을 세우고 등을 대고 누워 손등이 하늘을 향하게 팔을 벌리고 중력으로 어깨를 바닥에 붙입니다.',
        weight: 1.3
      },
      {
        name: '누워서 골반 시계 돌리기',
        area: '골반 · 천골 주변',
        reps: '양방향 각 6회',
        desc: '누운 자세에서 골반을 시계 방향과 반시계 방향으로 아주 작게 굴려 골반 불균형을 풀어줍니다.',
        weight: 1.2
      },
      {
        name: '바른 자세 정렬 호흡',
        area: '전신 정렬 · 호흡',
        reps: '깊은 호흡 6회',
        desc: '정수리가 천장에 매달린 듯 척추를 살짝 길게 세우고 복부와 갈비뼈가 고르게 부풀도록 숨 쉽니다.',
        weight: 1
      }
    ]
  }
};

/**
 * 초 단위 시간을 사람이 읽기 좋은 한국어 텍스트로 포맷 ("1분 30초", "2분", "45초")
 */
export function formatSeconds(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs}초`;
  if (secs === 0) return `${mins}분`;
  return `${mins}분 ${secs}초`;
}

/**
 * 선택된 (컨디션, 시간, 목표)에 맞는 추천 루틴 생성
 * - 30분: 4개 운동
 * - 1시간(60분): 5개 운동
 * - 2시간(120분): 5개 운동
 * - 모든 카드의 운동 시간 합계는 정확히 선택된 시간(1800초 / 3600초 / 7200초)과 일치하도록 1분(60초) 단위로 배분
 */
export function generateRoutine(conditionId, durationMinutes, goalId) {
  const pool = EXERCISE_POOLS[goalId]?.[conditionId] || EXERCISE_POOLS.stretching.normal;
  const conditionMeta = CONDITIONS.find((c) => c.id === conditionId) || CONDITIONS[1];
  const durationMeta = DURATIONS.find((d) => d.id === durationMinutes) || DURATIONS[1];
  const goalMeta = GOALS.find((g) => g.id === goalId) || GOALS[0];

  const cardCount = durationMeta.id === 30 ? 4 : 5;
  const selected = pool.slice(0, cardCount);

  const totalSeconds = durationMeta.id * 60;
  const stepUnit = 60; // 1분 단위로 배분
  const totalUnits = totalSeconds / stepUnit;
  const weightSum = selected.reduce((sum, item) => sum + item.weight, 0);

  // 가중치 비례 배분 후 반올림 오차 보정
  const unitAllocations = selected.map((item) =>
    Math.max(3, Math.round((item.weight / weightSum) * totalUnits))
  );

  let diff = totalUnits - unitAllocations.reduce((sum, u) => sum + u, 0);
  let idx = 0;
  while (diff !== 0) {
    if (diff > 0) {
      unitAllocations[idx % cardCount] += 1;
      diff -= 1;
    } else if (unitAllocations[idx % cardCount] > 3) {
      unitAllocations[idx % cardCount] -= 1;
      diff += 1;
    }
    idx += 1;
  }

  const exercises = selected.map((item, i) => {
    const seconds = unitAllocations[i] * stepUnit;
    return {
      id: `${conditionId}-${durationMeta.id}-${goalId}-${i + 1}`,
      order: i + 1,
      name: item.name,
      area: item.area,
      seconds,
      durationText: formatSeconds(seconds),
      reps: item.reps,
      description: item.desc
    };
  });

  const intensityLabel =
    conditionId === 'good'
      ? '활력 · 집중'
      : conditionId === 'normal'
      ? '균형 · 적정'
      : '저자극 · 회복';

  return {
    title: `${goalMeta.label} ${durationMeta.label} 맞춤 루틴`,
    conditionMeta,
    goalMeta,
    durationMinutes: durationMeta.id,
    durationLabel: durationMeta.label,
    intensityLabel,
    exercises
  };
}
