// Seoul Traditional Market Course Recommender & Trivia Quiz
// Full 4-language support (ko / en / ja / zh). Reacts to main.js "seoulmarket:langchange" events.
(function () {
    "use strict";

    const SUPPORTED_LANGS = ["ko", "en", "ja", "zh"];
    const LANG_ATTR = { ko: "ko", en: "en", ja: "ja", zh: "zh-CN" };

    const COURSE_LINKS = {
        food_clear: "guides/mangwon.html",
        food_indoor: "guides/gwangjang.html",
        shopping_clear: "guides/dongmyo.html",
        shopping_indoor: "guides/dongdaemun.html",
        grocery_family: "guides/garak.html",
        grocery_night: "guides/noryangjin.html",
        walk_seochon: "guides/tongin.html",
        walk_kmedi: "guides/gyeongdong.html"
    };

    // Correct answer index for each of the 10 quiz questions (same for every language)
    const QUIZ_ANSWERS = [0, 1, 2, 1, 0, 2, 1, 0, 1, 1];

    const I18N = {
        ko: {
            docTitle: "서울 전통시장 맞춤 코스 추천 & 미식 퀴즈 - 서울 전통시장 블로그",
            h1: "서울 전통시장 맞춤 코스 & 미식 퀴즈",
            subtitle: "오늘의 동행과 날씨를 선택해 딱 맞는 서울 시장 반나절 나들이 동선을 짜고, 전통시장 상식 퀴즈에도 도전해 보세요.",
            plannerHeading: "1. 나만의 서울 전통시장 반나절 코스 추천기",
            plannerDesc: "방문 목적, 동행, 날씨 조건을 선택하면 가장 쾌적하고 알찬 3단계 시장 산책 동선을 추천해 드립니다.",
            purposeLabel: "주요 방문 목적",
            purposeOptions: {
                food: "노포 길거리 미식 탐방",
                shopping: "빈티지·원단·생활 쇼핑",
                grocery: "신선 농수산물·한우·회 장보기",
                walk: "한옥·한강 감성 산책"
            },
            companionLabel: "함께 가는 사람",
            companionOptions: {
                couple: "연인·친구 (데이트/핫플)",
                family: "가족·부모님 (편의성/식사)",
                solo: "혼자 떠나는 로컬 산책"
            },
            weatherLabel: "오늘의 날씨",
            weatherOptions: {
                clear: "맑고 선선한 야외 나들이",
                indoor: "비·폭염·추위 (아케이드/실내 추천)"
            },
            recommendBtn: "맞춤 코스 추천받기",
            guideLink: "상세 가이드 보기 →",
            quizHeading: "2. 나는 서울 전통시장 박사? 10문항 미식·역사 퀴즈",
            quizDesc: "서울 각 시장의 숨은 역사와 대표 먹거리, 이용 팁을 퀴즈로 재미있게 알아보세요.",
            quizCounter: "문제 {n} / {total}",
            scoreLabel: "현재 점수: {score}점",
            nextBtn: "다음 문제 →",
            restartBtn: "처음부터 다시 풀기",
            correctFeedback: "정답입니다! (+10점)",
            wrongFeedback: "아쉽네요! 정답은 '{answer}'입니다.",
            finalScore: "최종 점수: {score} / 100점",
            gradeLabel: "등급",
            ranks: [
                "서울 전통시장 새내기 여행자",
                "주말 시장 나들이 단골 손님",
                "골목 노포를 꿰뚫는 미식 탐험가",
                "서울 17대 전통시장 마스터 에디터"
            ],
            editorialHeading: "계절과 시간대별 서울 전통시장 즐기기 노하우",
            editorialSub: "같은 시장도 언제, 누구와 가느냐에 따라 전혀 다른 표정을 보여줍니다.",
            editorialCards: [
                {
                    h3: "봄·가을 맑은 날의 한강 피크닉 코스",
                    p: "선선한 바람이 부는 봄과 가을에는 시장에서 먹거리를 포장해 야외로 나가는 동선이 인기입니다. 6호선 <strong>망원시장</strong>에서 닭강정과 수제 고로케를 담아 도보 10분 거리의 망원 한강공원으로 향하거나, <strong>자양전통시장</strong>에서 꽈배기를 사서 뚝섬 한강공원에서 노을을 감상해 보세요."
                },
                {
                    h3: "비 오는 날에도 걱정 없는 아케이드 코스",
                    p: "장마철이나 갑작스러운 비 소식에는 비가림 아케이드나 현대화 실내 공간을 갖춘 시장이 제격입니다. <strong>광장시장</strong>과 <strong>수유시장</strong>은 전 구간 지붕이 이어져 우산 없이도 이동이 편하며, <strong>가락몰</strong>과 <strong>노량진수산시장</strong>은 냉난방이 완비된 실내에서 장보기와 식사를 해결할 수 있습니다."
                },
                {
                    h3: "새벽부터 밤까지, 시장의 24시간 활용법",
                    p: "활어 경매의 생동감을 보고 싶다면 새벽 1~3시 <strong>노량진수산시장</strong>이나 밤 경매가 한창인 <strong>가락시장</strong>을, 오전 장보기는 <strong>남대문·경동시장</strong>을 추천합니다. 저녁 퇴근 후 가벼운 안주와 함께하는 골목 정취가 그립다면 <strong>영동전통시장</strong>과 <strong>서울중앙시장</strong>이 가장 활기찬 시간대입니다."
                }
            ],
            courses: {
                food_clear: {
                    badge: "마포구 · 6호선 망원역 2번 출구",
                    title: "망원시장 미식 포장 & 망원 한강공원 피크닉 코스",
                    summary: "맑은 날 가장 인기 높은 서북권 코스입니다. 닭강정과 수제 고로케, 바삭한 고추튀김을 포장해 걸어서 10분 거리인 망원 한강공원 잔디밭에서 즐겨보세요.",
                    steps: [
                        { time: "1단계 · 오후 2:00", title: "망원시장 간식 투어", desc: "망원역 2번 출구에서 시장으로 진입해 닭강정, 수제 고로케, 홍두깨 손칼국수로 배를 채웁니다." },
                        { time: "2단계 · 오후 3:30", title: "망리단길 소품샵·카페 산책", desc: "시장 옆 포은로 골목의 개성 있는 독립서점과 디저트 카페를 천천히 둘러봅니다." },
                        { time: "3단계 · 오후 5:00", title: "망원 한강공원 노을 감상", desc: "보행 육교(망원나들목)를 건너 한강공원에서 피크닉과 서울의 황금빛 노을을 만끽합니다." }
                    ]
                },
                food_indoor: {
                    badge: "종로구 · 1호선 종로5가역 7·8번 출구",
                    title: "광장시장 아케이드 전천후 먹거리 탐방 코스",
                    summary: "전 구역에 비가림 아케이드가 설치되어 비나 눈이 와도 우산 없이 쾌적하게 다닐 수 있는 100년 전통 미식 코스입니다.",
                    steps: [
                        { time: "1단계 · 오후 2:30", title: "2층 구제상가 & 한복·직물 골목", desc: "식사 피크 시간 전 한적한 2층 빈티지 의류 상가와 1층 자개·한복 상점을 먼저 구경합니다." },
                        { time: "2단계 · 오후 4:00", title: "맷돌 녹두빈대떡·육회 본점 투어", desc: "지글지글 부쳐내는 녹두빈대떡과 겨자소스 마약김밥, 신선한 육회 한 접시를 맛봅니다." },
                        { time: "3단계 · 오후 5:30", title: "인근 방산시장 또는 종로 카페", desc: "시장 바로 건너편 방산시장 베이킹 골목을 구경하거나 종로 따뜻한 찻집에서 마무리합니다." }
                    ]
                },
                shopping_clear: {
                    badge: "종로구 · 1·6호선 동묘앞역 3번 출구",
                    title: "동묘 벼룩시장 빈티지 보물찾기 & 서울풍물시장 연계 코스",
                    summary: "구제 의류부터 LP판, 필름 카메라, 골동품까지 세상에 하나뿐인 아이템을 건질 수 있는 레트로 덕후 필수 코스입니다.",
                    steps: [
                        { time: "1단계 · 오후 1:30", title: "동묘앞역 ~ 동관왕묘 빈티지 골목", desc: "동묘 담벼락을 따라 늘어선 구제 의류와 헌책, 레코드 좌판을 보물찾기하듯 둘러봅니다." },
                        { time: "2단계 · 오후 3:00", title: "동묘 명물 고기튀김·토스트 간식", desc: "시장 안쪽 노포에서 저렴하고 바삭한 고기튀김과 계란 토스트로 에너지를 보충합니다." },
                        { time: "3단계 · 오후 4:00", title: "도보 10분 서울풍물시장 청춘1번가", desc: "신설동 방향 청계천을 건너 서울풍물시장 실내 2층에서 7080 추억 소품을 구경합니다." }
                    ]
                },
                shopping_indoor: {
                    badge: "종로구 · 1·4호선 동대문역 8·9번 출구",
                    title: "동대문종합시장 원단·5층 액세서리 DIY 실내 코스",
                    summary: "거대한 실내 동(N·A·B·C·D동)이 모두 연결되어 계절과 날씨 영향을 받지 않고 수천 개 원단·비즈·액세서리 점포를 쇼핑할 수 있습니다.",
                    steps: [
                        { time: "1단계 · 오전 11:00", title: "5층 액세서리·키링 부자재 상가", desc: "국내 최대 규모의 비즈, 체인, 키링 파츠 상가에서 나만의 DIY 재료를 고릅니다." },
                        { time: "2단계 · 오후 1:30", title: "동대문 닭한마리 & 생선구이 골목", desc: "시장 바로 옆 먹자골목에서 진한 육수의 닭한마리 칼국수 사리로 든든히 점심을 먹습니다." },
                        { time: "3단계 · 오후 3:30", title: "2~4층 패브릭·홈데코 & DDP 전시", desc: "침구·커튼 원단 구경을 마친 뒤 지하철 연결 통로를 통해 DDP 실내 전시관으로 이동합니다." }
                    ]
                },
                grocery_family: {
                    badge: "송파구 · 3·8호선 가락시장역 2·2-1번 출구",
                    title: "가락시장(가락몰) 쾌적 장보기 & 3층 식당가 가족 코스",
                    summary: "대형 지하주차장과 깔끔한 냉난방 실내 매장이 갖춰져 유모차를 동반한 가족 단위나 부모님 모시고 가기에 가장 쾌적한 도매시장 코스입니다.",
                    steps: [
                        { time: "1단계 · 오후 3:30", title: "가락몰 1층 청과·건어물 알뜰 쇼핑", desc: "제철 과일과 견과류를 시중보다 저렴한 도소매 가격으로 구경하고 구매합니다." },
                        { time: "2단계 · 오후 4:40", title: "수산·축산 코너 횟감 & 한우 픽업", desc: "원하는 모둠회나 한우 부위를 고르고 점포에서 안내해 주는 상차림 식당으로 연결합니다." },
                        { time: "3단계 · 오후 5:30", title: "3층 식당가 저녁 & 석촌호수 산책", desc: "3층 전문 식당가에서 매운탕·한우 구이를 즐긴 뒤 인근 석촌호수로 이동해 산책합니다." }
                    ]
                },
                grocery_night: {
                    badge: "동작구 · 1·9호선 노량진역 7·9번 출구",
                    title: "노량진수산시장 활어회 & 여의도 한강 야경 코스",
                    summary: "지하철역과 바로 연결되는 현대화 건물에서 싱싱한 제철 해산물을 고르고, 한강·여의도 전망을 바라보며 식사하는 서울 대표 해산물 코스입니다.",
                    steps: [
                        { time: "1단계 · 오후 5:00", title: "1층 활어 판매장 구경 & 시세 비교", desc: "여러 점포를 둘러보며 광어·방어·대게 등 제철 수산물 상태를 직접 확인하고 회를 뜹니다." },
                        { time: "2단계 · 오후 6:00", title: "2·5층 초장집 매운탕 만찬", desc: "식당가에서 상차림을 받아 방금 뜬 회와 얼큰한 서더리 매운탕을 즐깁니다." },
                        { time: "3단계 · 오후 7:30", title: "옥상 하늘광장 여의도 야경 감상", desc: "식사 후 수산시장 옥상 전망대에 올라 여의도 스카이라인과 63빌딩 야경을 사진으로 남깁니다." }
                    ]
                },
                walk_seochon: {
                    badge: "종로구 · 3호선 경복궁역 2번 출구",
                    title: "통인시장 엽전 도시락 & 서촌 한옥 골목 산책 코스",
                    summary: "조선 시대 엽전으로 반찬을 담아 먹는 특별한 경험과 경복궁 서촌의 고즈넉한 한옥 풍경이 어우러져 연인·혼자 산책객 모두에게 인기입니다.",
                    steps: [
                        { time: "1단계 · 오전 11:30", title: "통인시장 고객만족센터 엽전 교환", desc: "시장 중간 지점에서 엽전 꾸러미를 구입하고 원조 기름떡볶이와 떡갈비, 전을 담습니다." },
                        { time: "2단계 · 오후 1:00", title: "도시락 카페 취식 & 전통 찻집", desc: "2층 도시락 카페에서 밥·국과 함께 도시락을 먹고 서촌 골목의 한옥 카페로 이동합니다." },
                        { time: "3단계 · 오후 2:30", title: "윤동주 문학관 · 대오서점 산책", desc: "서울에서 가장 오래된 서점 대오서점과 수성동 계곡까지 서촌의 고즈넉한 골목을 걷습니다." }
                    ]
                },
                walk_kmedi: {
                    badge: "동대문구 · 1호선 제기동역 2번 출구",
                    title: "경동시장 서울약령시 & 폐극장 카페(경동1960) 감성 코스",
                    summary: "은은한 한약재 향기가 감도는 시장 골목에서 시작해 1960년대 옛 극장을 개조한 이색 대형 카페로 이어지는 레트로·모던 공존 코스입니다.",
                    steps: [
                        { time: "1단계 · 오후 1:00", title: "서울약령시 & 한의약박물관 관람", desc: "한약재 거리를 걸으며 한방 족욕 체험이나 건강 간식(대추·생강차)을 구경합니다." },
                        { time: "2단계 · 오후 2:30", title: "신관 3층 청년몰 & 노포 안동집", desc: "생활한복·수공예 청년 상점을 둘러보고 지하 칼국수 노포에서 소박한 점심을 즐깁니다." },
                        { time: "3단계 · 오후 4:00", title: "경동극장 개조 스타벅스 경동1960점", desc: "극장 계단식 좌석과 스크린 조명이 어우러진 독특한 공간에서 커피 한 잔으로 마무리합니다." }
                    ]
                }
            },
            quiz: [
                {
                    q: "1905년 대한민국 최초의 상설시장으로 세워졌으며, 맷돌 녹두빈대떡과 육회 골목으로 유명한 종로구의 시장은?",
                    options: ["광장시장", "망원시장", "가락시장", "영동전통시장"],
                    explain: "광장시장은 1905년 조선 상인들이 세운 '광장주식회사'에서 출발한 대한민국 최초의 상설시장입니다."
                },
                {
                    q: "조선 시대 '엽전'으로 바꿔 시장 가맹점에서 원하는 반찬을 골라 담는 '도시락 카페'로 유명한 서촌의 시장은?",
                    options: ["서울중앙시장", "통인시장", "수유시장", "암사종합시장"],
                    explain: "경복궁 서쪽 통인시장의 엽전 도시락 카페(월요일·셋째 일요일 등 휴무 확인)에서는 엽전으로 기름떡볶이와 떡갈비 등을 골라 담을 수 있습니다."
                },
                {
                    q: "1960년대 옛 폐극장 공간을 리모델링해 독특한 극장식 계단 좌석을 갖춘 '스타벅스 경동1960점'이 있는 시장은?",
                    options: ["동대문종합시장", "남대문시장", "경동시장", "서울풍물시장"],
                    explain: "제기동역 인근 경동시장 본관 3·4층에는 옛 경동극장을 되살린 경동1960점과 청년몰이 자리해 있습니다."
                },
                {
                    q: "숭례문 옆에 위치해 아동복·주방용품·카메라 등 만물 도소매 상권과 '갈치조림 골목'이 유명한 시장은?",
                    options: ["영등포전통시장", "남대문시장", "자양전통시장", "마장 축산물시장"],
                    explain: "남대문시장 중앙 골목에는 매콤달콤한 갈치조림 노포와 손칼국수 골목이 형성되어 있습니다."
                },
                {
                    q: "닭강정과 수제 고로케를 포장해 도보 10분 거리의 한강공원으로 피크닉을 떠나기 가장 좋은 마포구의 시장은?",
                    options: ["망원시장", "동묘 벼룩시장", "가락시장", "경동시장"],
                    explain: "6호선 망원역 2번 출구 앞 망원시장은 망리단길 카페거리 및 망원 한강공원과 연계된 서울 대표 핫플 시장입니다."
                },
                {
                    q: "서울 전통시장에서 모바일·카드형 온누리상품권을 사용하면 상시 충전 할인 외에 연말정산 소득공제 혜택은 몇 %일까요?",
                    options: ["15%", "25%", "40%", "60%"],
                    explain: "전통시장에서 지출한 금액은 일반 신용카드 공제율보다 높은 40%의 전통시장 소득공제 혜택을 받을 수 있습니다."
                },
                {
                    q: "1층 정육점에서 고른 신선한 한우를 2층 먹자골목 식당에서 상차림비를 내고 바로 구워 먹는 성동구의 시장은?",
                    options: ["노량진수산시장", "마장 축산물시장", "서울중앙시장", "수유시장"],
                    explain: "마장 축산물시장에서는 고기 부위를 직접 보고 구매한 뒤 인근 정육식당에서 숯불 구이로 바로 즐길 수 있습니다."
                },
                {
                    q: "동관왕묘(보물) 담벼락을 따라 형성되어 구제 빈티지 의류와 LP판, 고서적을 고르는 재미가 있는 시장은?",
                    options: ["동묘 벼룩시장", "통인시장", "암사종합시장", "영동전통시장"],
                    explain: "동묘앞역 3번 출구 앞 동묘 벼룩시장은 어르신들의 쉼터이자 젊은 층이 찾는 빈티지 패션의 성지입니다."
                },
                {
                    q: "옷·가방 부자재와 키링·비즈 등 액세서리 DIY 재료를 구매하려는 사람들이 모이는 '5층 액세서리 상가'가 있는 곳은?",
                    options: ["남대문시장", "동대문종합시장", "서울풍물시장", "자양전통시장"],
                    explain: "동대문역 8·9번 출구 앞 동대문종합시장 A~C동 5층은 국내 최대 규모의 액세서리 DIY 부자재 상가입니다."
                },
                {
                    q: "현대화 시설인 '가락몰'을 갖추어 1층에서 회·과일을 사고 3층 식당가에서 바로 먹을 수 있는 송파구 도매시장은?",
                    options: ["노량진수산시장", "가락시장", "영등포전통시장", "수유시장"],
                    explain: "송파구 가락시장역 2·2-1번 출구와 연결된 가락몰은 쾌적한 실내 환경과 대형 주차장을 갖춘 수도권 최대 도소매 시장입니다."
                }
            ]
        },
        en: {
            docTitle: "Seoul Traditional Market Custom Course Recommender & Food Quiz - Seoul Traditional Market Blog",
            h1: "Seoul Traditional Market Custom Courses & Food Quiz",
            subtitle: "Pick today's companion and weather to plan the perfect Seoul market half-day route, and test your traditional market knowledge with our quiz.",
            plannerHeading: "1. Your Own Seoul Traditional Market Half-Day Course Recommender",
            plannerDesc: "Choose your purpose, companion and weather to get the most comfortable and rewarding 3-step market walking route.",
            purposeLabel: "Main Purpose of Visit",
            purposeOptions: {
                food: "Longtime street-food alley tour",
                shopping: "Vintage, fabric & lifestyle shopping",
                grocery: "Fresh produce, Hanwoo beef & sashimi groceries",
                walk: "Hanok & Han River scenic walk"
            },
            companionLabel: "Who's Coming Along",
            companionOptions: {
                couple: "Couple / Friends (date & hotspots)",
                family: "Family / Parents (comfort & dining)",
                solo: "Solo local stroll"
            },
            weatherLabel: "Today's Weather",
            weatherOptions: {
                clear: "Clear and cool outdoor outing",
                indoor: "Rain, heatwave or cold (arcade / indoor recommended)"
            },
            recommendBtn: "Get My Custom Course",
            guideLink: "Read Full Guide →",
            quizHeading: "2. Are You a Seoul Traditional Market Expert? 10-Question Food & History Quiz",
            quizDesc: "Learn the hidden history, signature foods and visitor tips of Seoul's markets with a fun quiz.",
            quizCounter: "Question {n} / {total}",
            scoreLabel: "Current score: {score} pts",
            nextBtn: "Next Question →",
            restartBtn: "Play Again from the Start",
            correctFeedback: "Correct! (+10 pts)",
            wrongFeedback: "Not quite! The correct answer is '{answer}'.",
            finalScore: "Final Score: {score} / 100 pts",
            gradeLabel: "Rank",
            ranks: [
                "Seoul Traditional Market Rookie Traveler",
                "Weekend Market Regular",
                "Foodie Explorer Who Knows Every Alley",
                "Master Editor of Seoul's 17 Traditional Markets"
            ],
            editorialHeading: "Tips for Enjoying Seoul Traditional Markets by Season and Time of Day",
            editorialSub: "The same market shows a completely different face depending on when you go and who you go with.",
            editorialCards: [
                {
                    h3: "Han River Picnic Course on Clear Spring and Autumn Days",
                    p: "In spring and autumn, when the breeze is cool, packing food from the market and heading outdoors is a popular route. Pick up dakgangjeong and handmade croquettes at Line 6 <strong>Mangwon Market</strong> and head to Mangwon Hangang Park, a 10-minute walk away, or buy twist doughnuts (kkwabaegi) at <strong>Jayang Traditional Market</strong> and watch the sunset at Ttukseom Hangang Park."
                },
                {
                    h3: "Arcade Courses with No Worries Even on Rainy Days",
                    p: "During the monsoon season or on a sudden rainy day, markets with rain shelters or modern indoor spaces are ideal. <strong>Gwangjang Market</strong> and <strong>Suyu Market</strong> have roofs running the whole length, so you can move around easily without an umbrella, while <strong>Garak Mall</strong> and <strong>Noryangjin Fisheries Market</strong> let you shop and dine indoors with full air conditioning and heating."
                },
                {
                    h3: "From Dawn to Night: How to Use a Market's 24 Hours",
                    p: "To see the lively spectacle of live fish auctions, visit <strong>Noryangjin Fisheries Market</strong> between 1 and 3 AM or <strong>Garak Market</strong> during its busy night auctions; for morning shopping we recommend <strong>Namdaemun and Gyeongdong Markets</strong>. If you crave alley atmosphere with light snacks after work, <strong>Yeongdong Traditional Market</strong> and <strong>Seoul Jungang Market</strong> are at their liveliest in the evening."
                }
            ],
            courses: {
                food_clear: {
                    badge: "Mapo-gu · Line 6 Mangwon Stn Exit 2",
                    title: "Mangwon Market Street-Food Takeout & Mangwon Hangang Park Picnic Course",
                    summary: "The most popular northwest Seoul course on a clear day. Pack up dakgangjeong (sweet crispy chicken), handmade croquettes and crunchy chili fritters, then enjoy them on the lawn of Mangwon Hangang Park, just a 10-minute walk away.",
                    steps: [
                        { time: "Step 1 · 2:00 PM", title: "Mangwon Market Snack Tour", desc: "Enter the market from Mangwon Station Exit 2 and fill up on dakgangjeong, handmade croquettes and knife-cut noodles with aged kimchi." },
                        { time: "Step 2 · 3:30 PM", title: "Stroll Through Mangnidan-gil Shops & Cafes", desc: "Wander slowly through the independent bookstores and dessert cafes along Poeun-ro, just beside the market." },
                        { time: "Step 3 · 5:00 PM", title: "Sunset at Mangwon Hangang Park", desc: "Cross the pedestrian overpass (Mangwon Naru) and enjoy a picnic with Seoul's golden sunset over the Han River." }
                    ]
                },
                food_indoor: {
                    badge: "Jongno-gu · Line 1 Jongno 5-ga Stn Exits 7·8",
                    title: "Gwangjang Market All-Weather Arcade Food Tour Course",
                    summary: "With rain-sheltering arcades across the entire market, this 100-year-old food course lets you wander comfortably without an umbrella, rain or shine.",
                    steps: [
                        { time: "Step 1 · 2:30 PM", title: "2F Vintage Market & Hanbok·Fabric Alleys", desc: "Beat the meal rush with a quiet stroll through the 2F vintage clothing arcade and the 1F mother-of-pearl and hanbok shops." },
                        { time: "Step 2 · 4:00 PM", title: "Stone-Ground Mung Bean Pancake & Yukhoe Alley", desc: "Sizzling mung bean pancakes (bindaetteok), mustard-sauced 'mayak' gimbap and a plate of fresh yukhoe (Korean beef tartare)." },
                        { time: "Step 3 · 5:30 PM", title: "Bangsan Market or a Jongno Cafe", desc: "Browse the baking alleys of Bangsan Market right across the street, or wrap up at a cozy tea house in Jongno." }
                    ]
                },
                shopping_clear: {
                    badge: "Jongno-gu · Lines 1·6 Dongmyo Stn Exit 3",
                    title: "Dongmyo Flea Market Vintage Treasure Hunt & Seoul Folk Flea Market Course",
                    summary: "A must-do retro course for thrift lovers, where you can hunt down one-of-a-kind finds — from secondhand clothes and vinyl records to film cameras and antiques.",
                    steps: [
                        { time: "Step 1 · 1:30 PM", title: "Dongmyo Stn to Donggwanwangmyo Vintage Alley", desc: "Treasure-hunt through the stalls of secondhand clothes, old books and records lined up along the Dongmyo shrine wall." },
                        { time: "Step 2 · 3:00 PM", title: "Dongmyo's Famous Fried Meat & Toast Snacks", desc: "Recharge with cheap, crispy fried meat and egg toast at a longtime stall inside the market." },
                        { time: "Step 3 · 4:00 PM", title: "10-Min Walk to Seoul Folk Flea Market Youth 1st Avenue", desc: "Cross Cheonggyecheon toward Sinseol-dong and explore the '70s–'80s nostalgia goods on the indoor 2F of Seoul Folk Flea Market." }
                    ]
                },
                shopping_indoor: {
                    badge: "Jongno-gu · Lines 1·4 Dongdaemun Stn Exits 8·9",
                    title: "Dongdaemun Complex Market Fabric & 5F Accessory DIY Indoor Course",
                    summary: "The huge indoor buildings (N·A·B·C·D) are all connected, so you can browse thousands of fabric, bead and accessory shops regardless of season or weather.",
                    steps: [
                        { time: "Step 1 · 11:00 AM", title: "5F Accessories & Keyring Supplies Arcade", desc: "Pick your own DIY materials at Korea's largest market for beads, chains and keyring parts." },
                        { time: "Step 2 · 1:30 PM", title: "Dongdaemun Dakhanmari Chicken & Grilled Fish Alley", desc: "Enjoy a hearty lunch of dakhanmari (whole chicken soup) with kalguksu noodles at the food alley right beside the market." },
                        { time: "Step 3 · 3:30 PM", title: "2F–4F Fabric·Home Decor & DDP Exhibition", desc: "After browsing bedding and curtain fabrics, take the subway link corridor to the indoor DDP exhibition halls." }
                    ]
                },
                grocery_family: {
                    badge: "Songpa-gu · Lines 3·8 Garak Market Stn Exits 2·2-1",
                    title: "Garak Market (Garak Mall) Comfortable Shopping & 3F Food Court Family Course",
                    summary: "With a large underground parking lot and clean, air-conditioned indoor stores, this is the most comfortable wholesale market course for families with strollers or outings with parents.",
                    steps: [
                        { time: "Step 1 · 3:30 PM", title: "Garak Mall 1F Fruit & Dried Seafood Bargain Shopping", desc: "Browse and buy seasonal fruit and nuts at wholesale-retail prices lower than ordinary stores." },
                        { time: "Step 2 · 4:40 PM", title: "Seafood & Meat Corners: Sashimi and Hanwoo Pickup", desc: "Choose your assorted sashimi or cuts of Hanwoo beef and head to the partner restaurant the shop recommends." },
                        { time: "Step 3 · 5:30 PM", title: "3F Food Court Dinner & Seokchon Lake Walk", desc: "Enjoy spicy fish stew or grilled Hanwoo at the 3F restaurant zone, then stroll by nearby Seokchon Lake." }
                    ]
                },
                grocery_night: {
                    badge: "Dongjak-gu · Lines 1·9 Noryangjin Stn Exits 7·9",
                    title: "Noryangjin Fisheries Market Fresh Sashimi & Yeouido Han River Night View Course",
                    summary: "Choose fresh seasonal seafood in a modern building connected directly to the subway station, and dine while gazing at the Han River and Yeouido skyline — Seoul's signature seafood course.",
                    steps: [
                        { time: "Step 1 · 5:00 PM", title: "1F Live Fish Market Tour & Price Comparison", desc: "Look around several stalls to check the condition of seasonal catches like flatfish, yellowtail and king crab, then have your fish prepared." },
                        { time: "Step 2 · 6:00 PM", title: "2F·5F Sashimi Restaurant Dinner", desc: "Get table service at the restaurant zone and enjoy the freshly sliced sashimi with spicy fish-bone stew (maeuntang)." },
                        { time: "Step 3 · 7:30 PM", title: "Rooftop Sky Plaza Yeouido Night View", desc: "After dinner, go up to the rooftop observatory to photograph the Yeouido skyline and the 63 Building illuminated at night." }
                    ]
                },
                walk_seochon: {
                    badge: "Jongno-gu · Line 3 Gyeongbokgung Stn Exit 2",
                    title: "Tongin Market Brass-Coin Dosirak & Seochon Hanok Alley Walk Course",
                    summary: "A popular course for couples and solo walkers alike, pairing the unique experience of filling a lunchbox with Joseon-era brass coins with the tranquil hanok scenery of Seochon beside Gyeongbokgung.",
                    steps: [
                        { time: "Step 1 · 11:30 AM", title: "Exchange Coins at Tongin Market Customer Center", desc: "Buy a packet of brass coins at the center of the market and fill up on original fried tteokbokki, tteokgalbi and jeon." },
                        { time: "Step 2 · 1:00 PM", title: "Lunch at the Dosirak Cafe & Traditional Tea House", desc: "Eat your lunchbox with rice and soup at the 2F Dosirak Cafe, then move on to a hanok cafe in the Seochon alleys." },
                        { time: "Step 3 · 2:30 PM", title: "Yun Dong-ju Literature House & Daeo Bookstore Walk", desc: "Walk the quiet alleys of Seochon, from Daeo Bookstore — Seoul's oldest bookstore — to Suseongdong Valley." }
                    ]
                },
                walk_kmedi: {
                    badge: "Dongdaemun-gu · Line 1 Jegi-dong Stn Exit 2",
                    title: "Gyeongdong Market Seoul Yangnyeongsi & Old Theater Cafe (Gyeongdong 1960) Course",
                    summary: "A course where retro and modern coexist, starting in market alleys scented with herbal medicine and leading to a unique large cafe converted from a 1960s movie theater.",
                    steps: [
                        { time: "Step 1 · 1:00 PM", title: "Seoul Yangnyeongsi & Museum of Korean Medicine", desc: "Stroll the herbal medicine street and try a medicinal foot bath or healthy snacks like jujube and ginger tea." },
                        { time: "Step 2 · 2:30 PM", title: "New Building 3F Youth Mall & Andong-jip Restaurant", desc: "Browse the hanbok and craft shops run by young entrepreneurs, then enjoy a simple lunch of kalguksu at a basement eatery." },
                        { time: "Step 3 · 4:00 PM", title: "Starbucks Gyeongdong 1960, Converted from Gyeongdong Theater", desc: "Wrap up with a cup of coffee in a distinctive space where theater-style tiered seating meets screen lighting." }
                    ]
                }
            },
            quiz: [
                {
                    q: "Which Jongno-gu market was established in 1905 as Korea's first permanent market and is famous for its stone-ground mung bean pancakes and yukhoe alley?",
                    options: ["Gwangjang Market", "Mangwon Market", "Garak Market", "Yeongdong Traditional Market"],
                    explain: "Gwangjang Market originated from 'Gwangjang Co., Ltd.', founded by Joseon merchants in 1905, making it Korea's first permanent market."
                },
                {
                    q: "Which market in Seochon is famous for its 'Dosirak Cafe', where you exchange for Joseon-era brass coins and fill your lunchbox with side dishes from participating shops?",
                    options: ["Seoul Jungang Market", "Tongin Market", "Suyu Market", "Amsa Comprehensive Market"],
                    explain: "At Tongin Market's brass-coin Dosirak Cafe, west of Gyeongbokgung (check closures such as Mondays and the third Sunday), you can use coins to pick fried tteokbokki, tteokgalbi and more."
                },
                {
                    q: "Which market houses 'Starbucks Gyeongdong 1960', remodeled from a derelict 1960s movie theater with distinctive tiered theater seating?",
                    options: ["Dongdaemun Complex Market", "Namdaemun Market", "Gyeongdong Market", "Seoul Folk Flea Market"],
                    explain: "On the 3rd and 4th floors of Gyeongdong Market's main building near Jegi-dong Station are Gyeongdong 1960, reviving the old Gyeongdong Theater, and the Youth Mall."
                },
                {
                    q: "Located beside Sungnyemun Gate, which market is famous for its everything-wholesale-retail district of children's clothing, kitchenware and cameras, plus its 'Braised Hairtail Alley'?",
                    options: ["Yeongdeungpo Traditional Market", "Namdaemun Market", "Jayang Traditional Market", "Majang Meat Market"],
                    explain: "In the central alleys of Namdaemun Market are longtime spicy-sweet braised hairtail (galchi-jorim) restaurants and a hand-cut noodle alley."
                },
                {
                    q: "Which Mapo-gu market is best for packing up dakgangjeong and handmade croquettes for a picnic at the Han River park, just a 10-minute walk away?",
                    options: ["Mangwon Market", "Dongmyo Flea Market", "Garak Market", "Gyeongdong Market"],
                    explain: "Mangwon Market, right outside Mangwon Station Exit 2 on Line 6, is a trending Seoul market linked with the Mangnidan-gil cafe street and Mangwon Hangang Park."
                },
                {
                    q: "When you use mobile or card-type Onnuri Gift Certificates at Seoul traditional markets, what percentage income tax deduction do you get at year-end settlement, on top of the usual top-up discount?",
                    options: ["15%", "25%", "40%", "60%"],
                    explain: "Spending at traditional markets qualifies for a 40% traditional market income tax deduction, higher than the standard credit card deduction rate."
                },
                {
                    q: "At which Seongdong-gu market can you pick fresh Hanwoo beef at a 1F butcher, pay a table-setting fee at a 2F restaurant, and grill it right away?",
                    options: ["Noryangjin Fisheries Market", "Majang Meat Market", "Seoul Jungang Market", "Suyu Market"],
                    explain: "At Majang Meat Market you choose and buy the cut yourself, then grill it over charcoal at a nearby butcher restaurant."
                },
                {
                    q: "Which market stretches along the wall of Donggwanwangmyo (a treasure) and offers the joy of picking vintage secondhand clothes, vinyl LPs and old books?",
                    options: ["Dongmyo Flea Market", "Tongin Market", "Amsa Comprehensive Market", "Yeongdong Traditional Market"],
                    explain: "Dongmyo Flea Market, outside Dongmyo Station Exit 3, is a resting place for elders and a vintage fashion mecca for younger crowds."
                },
                {
                    q: "Where is the '5F Accessory Arcade' that draws shoppers looking for DIY materials like beads and keyrings, plus clothing and bag trimmings?",
                    options: ["Namdaemun Market", "Dongdaemun Complex Market", "Seoul Folk Flea Market", "Jayang Traditional Market"],
                    explain: "On the 5th floor of Buildings A–C of Dongdaemun Complex Market, outside Dongdaemun Station Exits 8·9, is Korea's largest accessory DIY supplies arcade."
                },
                {
                    q: "Which Songpa-gu wholesale market has the modern 'Garak Mall', where you can buy sashimi and fruit on the 1F and eat right away at the 3F food court?",
                    options: ["Noryangjin Fisheries Market", "Garak Market", "Yeongdeungpo Traditional Market", "Suyu Market"],
                    explain: "Garak Mall, connected to Garak Market Station Exits 2·2-1 in Songpa-gu, is the largest wholesale-retail market in the capital area, with a comfortable indoor environment and a large parking lot."
                }
            ]
        },
        ja: {
            docTitle: "ソウル伝統市場 おすすめコース＆グルメクイズ - ソウル伝統市場ブログ",
            h1: "ソウル伝統市場 おすすめコース＆グルメクイズ",
            subtitle: "今日の同行者と天気を選んでぴったりのソウル市場半日散策コースを組み、伝統市場クイズにも挑戦してみましょう。",
            plannerHeading: "1. 自分だけのソウル伝統市場 半日コースおすすめツール",
            plannerDesc: "訪問目的・同行者・天気を選ぶと、最も快適で充実した3ステップの市場散策コースをおすすめします。",
            purposeLabel: "主な訪問目的",
            purposeOptions: {
                food: "老舗の屋台グルメ探訪",
                shopping: "ヴィンテージ・生地・生活雑貨ショッピング",
                grocery: "新鮮な農水産物・韓牛・刺身の買い出し",
                walk: "韓屋・漢江の情緒あふれる散歩"
            },
            companionLabel: "一緒に行く人",
            companionOptions: {
                couple: "カップル・友人（デート／ホットプレイス）",
                family: "家族・ご両親（快適さ／食事）",
                solo: "ひとりでローカル散歩"
            },
            weatherLabel: "今日の天気",
            weatherOptions: {
                clear: "晴れて涼しい屋外のお出かけ",
                indoor: "雨・猛暑・寒さ（アーケード／屋内がおすすめ）"
            },
            recommendBtn: "おすすめコースを見る",
            guideLink: "詳細ガイドを見る →",
            quizHeading: "2. あなたはソウル伝統市場博士？ 10問グルメ・歴史クイズ",
            quizDesc: "ソウル各市場の隠れた歴史と名物グルメ、利用のコツをクイズで楽しく学びましょう。",
            quizCounter: "問題 {n} / {total}",
            scoreLabel: "現在のスコア: {score}点",
            nextBtn: "次の問題 →",
            restartBtn: "最初からやり直す",
            correctFeedback: "正解です！(+10点)",
            wrongFeedback: "惜しい！正解は「{answer}」です。",
            finalScore: "最終スコア: {score} / 100点",
            gradeLabel: "称号",
            ranks: [
                "ソウル伝統市場 新米旅行者",
                "週末市場通いの常連さん",
                "路地裏老舗を知り尽くすグルメ探検家",
                "ソウル17大伝統市場マスターエディター"
            ],
            editorialHeading: "季節と時間帯別 ソウル伝統市場の楽しみ方",
            editorialSub: "同じ市場でも、いつ誰と行くかによってまったく違う表情を見せてくれます。",
            editorialCards: [
                {
                    h3: "春・秋の晴れた日の漢江ピクニックコース",
                    p: "涼しい風が吹く春と秋は、市場で食べ物をテイクアウトして屋外へ出るルートが人気です。6号線<strong>望遠市場</strong>でタッカンジョンと手作りコロッケを買って徒歩10分の望遠漢江公園へ向かうか、<strong>紫陽伝統市場</strong>でこねり揚げを買ってトゥクソム漢江公園で夕焼けを眺めましょう。"
                },
                {
                    h3: "雨の日も安心なアーケードコース",
                    p: "梅雨や急な雨予報の日には、雨よけアーケードや近代的な屋内空間を備えた市場がぴったりです。<strong>広蔵市場</strong>と<strong>水踰市場</strong>は全区間に屋根が続き傘なしでも移動が楽で、<strong>可楽モール</strong>と<strong>鷺梁津水産市場</strong>は冷暖房完備の屋内で買い物と食事を済ませられます。"
                },
                {
                    h3: "夜明けから夜まで、市場の24時間活用術",
                    p: "活魚の競りの活気を見たいなら深夜1～3時の<strong>鷺梁津水産市場</strong>や夜の競りが本番の<strong>可楽市場</strong>を、午前の買い出しなら<strong>南大門・京東市場</strong>がおすすめです。仕事帰りに軽いおつまみと路地の風情を味わいたいなら、<strong>永東伝統市場</strong>と<strong>ソウル中央市場</strong>が最も活気づく時間帯です。"
                }
            ],
            courses: {
                food_clear: {
                    badge: "麻浦区 · 6号線 望遠駅 2番出口",
                    title: "望遠市場グルメテイクアウト＆望遠漢江公園ピクニックコース",
                    summary: "晴れた日に一番人気の西北圏コースです。タッカンジョン、手作りコロッケ、サクサクの唐辛子フライを買って、歩いて10分の望遠漢江公園の芝生で味わいましょう。",
                    steps: [
                        { time: "ステップ1 · 午後2:00", title: "望遠市場スナックツアー", desc: "望遠駅2番出口から市場に入り、タッカンジョン、手作りコロッケ、棒押し手打ちカルグクスでお腹を満たします。" },
                        { time: "ステップ2 · 午後3:30", title: "望里団路（マンリダンキル）の雑貨店・カフェ散歩", desc: "市場隣のポウン路の個性的な独立書店やデザートカフェをゆっくり見て回ります。" },
                        { time: "ステップ3 · 午後5:00", title: "望遠漢江公園で夕日を満喫", desc: "歩道橋（望遠ナドゥル）を渡り、漢江公園でピクニックとソウルの黄金色の夕日を楽しみます。" }
                    ]
                },
                food_indoor: {
                    badge: "鐘路区 · 1号線 鐘路5街駅 7・8番出口",
                    title: "広蔵市場 アーケード全天候型グルメ探訪コース",
                    summary: "全区間に雨よけアーケードが設置され、雨や雪の日でも傘なしで快適に歩ける100年の伝統を持つグルメコースです。",
                    steps: [
                        { time: "ステップ1 · 午後2:30", title: "2階ヴィンテージ市場＆韓服・生地通り", desc: "食事のピーク前に、静かな2階の古着市場と1階の螺鈿・韓服の店を先にのぞきます。" },
                        { time: "ステップ2 · 午後4:00", title: "石臼挽き緑豆ピンデトッ・ユッケ本店ツアー", desc: "ジュージュー焼き上がる緑豆のピンデトッ、辛子ソースの「麻薬キンパ」、新鮮なユッケを一皿堪能します。" },
                        { time: "ステップ3 · 午後5:30", title: "近くの防山市場または鐘路のカフェ", desc: "市場のすぐ向かいにある防山市場のパン屋通りを散歩するか、鐘路の温かいお茶屋で締めくくります。" }
                    ]
                },
                shopping_clear: {
                    badge: "鐘路区 · 1・6号線 東廟前駅 3番出口",
                    title: "東廟蚤の市 ヴィンテージ宝探し＆ソウル風物市場 連携コース",
                    summary: "古着からレコード、フィルムカメラ、骨董品まで、世界に一つだけの掘り出し物に出会えるレトロ好き必見のコースです。",
                    steps: [
                        { time: "ステップ1 · 午後1:30", title: "東廟前駅～東関王廟 ヴィンテージ横丁", desc: "東廟の塀沿いに並ぶ古着、古本、レコードの露店を宝探し気分で眺めます。" },
                        { time: "ステップ2 · 午後3:00", title: "東廟名物 揚げ肉・トースト軽食", desc: "市場奥の老舗で、安くてサクサクの肉揚げと卵トーストでエネルギー補給。" },
                        { time: "ステップ3 · 午後4:00", title: "徒歩10分 ソウル風物市場 青春1番街", desc: "新設洞方面へ清渓川を渡り、ソウル風物市場の屋内2階で70～80年代の懐かし雑貨を楽しみます。" }
                    ]
                },
                shopping_indoor: {
                    badge: "鐘路区 · 1・4号線 東大門駅 8・9番出口",
                    title: "東大門総合市場 生地・5階アクセサリーDIY 屋内コース",
                    summary: "巨大な屋内棟（N・A・B・C・D棟）がすべて連結しているため、季節や天候を気にせず数千の生地・ビーズ・アクセサリー店を楽しめます。",
                    steps: [
                        { time: "ステップ1 · 午前11:00", title: "5階 アクセサリー・キーホルダー資材商店", desc: "韓国最大規模のビーズ、チェーン、キーホルダーパーツ商店で自分だけのDIY材料を選びます。" },
                        { time: "ステップ2 · 午後1:30", title: "東大門 タッカンマリ＆焼き魚横丁", desc: "市場すぐ隣のグルメ横丁で、濃厚スープのタッカンマリにカルグクスを入れてしっかりランチ。" },
                        { time: "ステップ3 · 午後3:30", title: "2～4階 ファブリック・ホームデコ＆DDP展示", desc: "寝具・カーテン生地を眺めた後、地下鉄連絡通路からDDP屋内展示館へ移動します。" }
                    ]
                },
                grocery_family: {
                    badge: "松坡区 · 3・8号線 可楽市場駅 2・2-1番出口",
                    title: "可楽市場（可楽モール）快適お買い物＆3階食堂街 家族コース",
                    summary: "大型地下駐車場と清潔な冷暖房完備の屋内売場が揃い、ベビーカー連れの家族やご両親とのお出かけに一番快適な卸売市場コースです。",
                    steps: [
                        { time: "ステップ1 · 午後3:30", title: "可楽モール1階 青果・乾物お得ショッピング", desc: "旬の果物やナッツを、市中より安い卸・小売価格で見て買えます。" },
                        { time: "ステップ2 · 午後4:40", title: "水産・畜産コーナー 刺身・韓牛選び", desc: "お好みの刺身盛り合わせや韓牛の部位を選び、店舗が案内する食卓セッティング食堂へ。" },
                        { time: "ステップ3 · 午後5:30", title: "3階食堂街で夕食＆石村湖散歩", desc: "3階の専門食堂街でメウンタンや韓牛焼きを楽しんだ後、近くの石村湖へ移動して散策します。" }
                    ]
                },
                grocery_night: {
                    badge: "銅雀区 · 1・9号線 鷺梁津駅 7・9番出口",
                    title: "鷺梁津水産市場 活魚刺身＆汝矣島 漢江夜景コース",
                    summary: "地下鉄駅と直結する近代的な建物で旬の鮮魚を選び、漢江・汝矣島の眺めを楽しみながら食事をするソウル代表の海鮮コースです。",
                    steps: [
                        { time: "ステップ1 · 午後5:00", title: "1階 活魚売場の見学＆相場チェック", desc: "何軒かのお店を回り、ヒラメ・ブリ・タラバガニなど旬の魚介の状態を確かめて刺身にしてもらいます。" },
                        { time: "ステップ2 · 午後6:00", title: "2・5階 刺身食堂でメウンタン晩餐", desc: "食堂街でセッティングを受け、さばきたての刺身と辛いアラ入りメウンタンを堪能します。" },
                        { time: "ステップ3 · 午後7:30", title: "屋上 天空広場で汝矣島の夜景観賞", desc: "食後は水産市場の屋上展望台に上がり、汝矣島のスカイラインと63ビルの夜景を写真に収めます。" }
                    ]
                },
                walk_seochon: {
                    badge: "鐘路区 · 3号線 景福宮駅 2番出口",
                    title: "通仁市場 葉銭弁当＆西村 韓屋横丁お散歩コース",
                    summary: "朝鮮時代の葉銭でおかずを選んで食べる特別な体験と、景福宮・西村の静かな韓屋風景が調和する、カップルにも一人散歩にも人気のコースです。",
                    steps: [
                        { time: "ステップ1 · 午前11:30", title: "通仁市場 顧客満足センターで葉銭両替", desc: "市場の中央にある案内所で葉銭の束を購入し、元祖油トッポッキやトッカルビ、チヂミを詰めます。" },
                        { time: "ステップ2 · 午後1:00", title: "お弁当カフェで昼食＆伝統茶屋", desc: "2階のお弁当カフェでご飯とスープと一緒にいただき、西村の路地裏の韓屋カフェへ移動します。" },
                        { time: "ステップ3 · 午後2:30", title: "尹東柱文学館・大悟書店お散歩", desc: "ソウル最古の書店・大悟書店から水声洞渓谷まで、西村の落ち着いた路地を散策します。" }
                    ]
                },
                walk_kmedi: {
                    badge: "東大門区 · 1号線 祭基洞駅 2番出口",
                    title: "京東市場 ソウル薬令市＆廃劇場カフェ（京東1960）感性コース",
                    summary: "ほのかな漢方薬の香りが漂う市場の路地から始まり、1960年代の旧劇場を改装した個性的な大型カフェへと続く、レトロとモダンが共存するコースです。",
                    steps: [
                        { time: "ステップ1 · 午後1:00", title: "ソウル薬令市＆韓医学博物館見学", desc: "漢方薬材の通りを歩きながら、漢方足湯体験や健康おやつ（ナツメ・生姜茶）をのぞきます。" },
                        { time: "ステップ2 · 午後2:30", title: "新館3階 青年モール＆老舗アンドン家", desc: "生活韓服・工芸品の若者ショップを巡り、地下のカルグクスの老舗で素朴なランチを楽しみます。" },
                        { time: "ステップ3 · 午後4:00", title: "京東劇場改装 スターバックス京東1960店", desc: "劇場の階段状座席とスクリーン照明が調和するユニークな空間で、一杯のコーヒーで締めくくります。" }
                    ]
                }
            },
            quiz: [
                {
                    q: "1905年に大韓民国初の常設市場として開設され、石臼挽きの緑豆ピンデトッとユッケ通りで有名な鐘路区の市場は？",
                    options: ["広蔵市場", "望遠市場", "可楽市場", "永東伝統市場"],
                    explain: "広蔵市場は1905年に朝鮮の商人たちが設立した「広蔵株式会社」を起源とする、大韓民国初の常設市場です。"
                },
                {
                    q: "朝鮮時代の「葉銭」に両替し、市場の加盟店で好きなおかずを選んで詰める「お弁当カフェ」で有名な西村の市場は？",
                    options: ["ソウル中央市場", "通仁市場", "水踰市場", "岩寺総合市場"],
                    explain: "景福宮西側の通仁市場の葉銭お弁当カフェ（月曜日・第3日曜日など休業日要確認）では、葉銭で油トッポッキやトッカルビなどを選んで詰められます。"
                },
                {
                    q: "1960年代の廃劇場をリノベーションし、劇場式の階段状座席が特徴の「スターバックス 京東1960店」がある市場は？",
                    options: ["東大門総合市場", "南大門市場", "京東市場", "ソウル風物市場"],
                    explain: "祭基洞駅近くの京東市場本館3・4階には、旧京東劇場を復活させた京東1960店と青年モールがあります。"
                },
                {
                    q: "崇礼門のすぐ隣に位置し、子ども服・キッチン用品・カメラなど何でも揃う卸小売商店街と「太刀魚の煮付け通り」で有名な市場は？",
                    options: ["永登浦伝統市場", "南大門市場", "紫陽伝統市場", "馬場畜産物市場"],
                    explain: "南大門市場の中央の路地には、甘辛い太刀魚の煮付けの老舗と手打ちカルグクスの横丁があります。"
                },
                {
                    q: "タッカンジョンと手作りコロッケをテイクアウトし、歩いて10分の漢江公園へピクニックに行くのに最適な麻浦区の市場は？",
                    options: ["望遠市場", "東廟蚤の市", "可楽市場", "京東市場"],
                    explain: "6号線望遠駅2番出口前の望遠市場は、望里団路カフェ通りや望遠漢江公園とあわせて楽しめるソウルの人気市場です。"
                },
                {
                    q: "ソウルの伝統市場でモバイル・カード型オンヌリ商品券を使うと、常時のチャージ割引に加えて年末精算の所得控除は何％になるでしょうか？",
                    options: ["15%", "25%", "40%", "60%"],
                    explain: "伝統市場で使った金額は、一般のクレジットカード控除率より高い40％の伝統市場所得控除を受けられます。"
                },
                {
                    q: "1階の精肉店で選んだ新鮮な韓牛を、2階の飲食横丁の食堂でセッティング代を払ってすぐ焼いて食べられる城東区の市場は？",
                    options: ["鷺梁津水産市場", "馬場畜産物市場", "ソウル中央市場", "水踰市場"],
                    explain: "馬場畜産物市場では、肉の部位を自分の目で見て買い、近くの精肉食堂で炭火焼きにしてすぐ楽しめます。"
                },
                {
                    q: "東関王廟（宝物）の塀沿いに広がり、古着・ヴィンテージ衣料やレコード、古書を選ぶ楽しさがある市場は？",
                    options: ["東廟蚤の市", "通仁市場", "岩寺総合市場", "永東伝統市場"],
                    explain: "東廟前駅3番出口前の東廟蚤の市は、お年寄りの憩いの場であり、若者に人気のヴィンテージファッションの聖地です。"
                },
                {
                    q: "服・かばんの副資材やキーホルダー・ビーズなど、アクセサリーDIY材料を買う人が集まる「5階アクセサリー商店街」があるのは？",
                    options: ["南大門市場", "東大門総合市場", "ソウル風物市場", "紫陽伝統市場"],
                    explain: "東大門駅8・9番出口前の東大門総合市場A～C棟5階は、韓国最大規模のアクセサリーDIY副資材商店街です。"
                },
                {
                    q: "近代化施設「可楽モール」を備え、1階で刺身や果物を買って3階の食堂街ですぐ食べられる松坡区の卸売市場は？",
                    options: ["鷺梁津水産市場", "可楽市場", "永登浦伝統市場", "水踰市場"],
                    explain: "松坡区可楽市場駅2・2-1番出口と直結する可楽モールは、快適な屋内環境と大型駐車場を備えた首都圏最大の卸小売市場です。"
                }
            ]
        },
        zh: {
            docTitle: "首尔传统市场定制路线推荐 & 美食问答 - 首尔传统市场博客",
            h1: "首尔传统市场定制路线 & 美食问答",
            subtitle: "选择今天的同行者和天气，规划最适合你的首尔市场半日游路线，再挑战一下传统市场知识问答吧。",
            plannerHeading: "1. 专属首尔传统市场半日路线推荐器",
            plannerDesc: "选择访问目的、同行者和天气条件，为您推荐最舒适充实的3步市场漫步路线。",
            purposeLabel: "主要访问目的",
            purposeOptions: {
                food: "老店街头美食探访",
                shopping: "复古·布料·生活购物",
                grocery: "新鲜农水产·韩牛·生鱼片采购",
                walk: "韩屋·汉江文艺漫步"
            },
            companionLabel: "同行的人",
            companionOptions: {
                couple: "情侣·朋友（约会/网红打卡）",
                family: "家人·父母（便利/用餐）",
                solo: "独自本地漫步"
            },
            weatherLabel: "今日天气",
            weatherOptions: {
                clear: "晴朗凉爽的户外出游",
                indoor: "下雨·酷暑·严寒（推荐拱廊/室内）"
            },
            recommendBtn: "获取定制路线",
            guideLink: "查看详细指南 →",
            quizHeading: "2. 你是首尔传统市场达人吗？10题美食·历史问答",
            quizDesc: "通过有趣的问答了解首尔各市场的隐藏历史、代表美食和实用贴士。",
            quizCounter: "第 {n} 题 / 共 {total} 题",
            scoreLabel: "当前得分：{score}分",
            nextBtn: "下一题 →",
            restartBtn: "从头再来",
            correctFeedback: "回答正确！(+10分)",
            wrongFeedback: "很遗憾！正确答案是“{answer}”。",
            finalScore: "最终得分：{score} / 100分",
            gradeLabel: "等级",
            ranks: [
                "首尔传统市场 新手旅行者",
                "周末逛市场的常客",
                "吃透胡同老店的美食探险家",
                "首尔17大传统市场 专家编辑"
            ],
            editorialHeading: "按季节和时间段玩转首尔传统市场的诀窍",
            editorialSub: "同一个市场，何时去、和谁去，都会展现出完全不同的面貌。",
            editorialCards: [
                {
                    h3: "春秋晴朗日子的汉江野餐路线",
                    p: "微风凉爽的春天和秋天，从市场打包美食去户外的路线很受欢迎。在6号线<strong>望远市场</strong>买炸鸡块和手工可乐饼，步行10分钟到望远汉江公园；或在<strong>紫阳传统市场</strong>买麻花，到纛岛汉江公园欣赏晚霞。"
                },
                {
                    h3: "下雨天也无需担心的拱廊路线",
                    p: "梅雨季或突降大雨时，有防雨拱廊或现代化室内空间的市场最合适。<strong>广藏市场</strong>和<strong>水逾市场</strong>全程屋顶相连，不用撑伞也能轻松通行；<strong>可乐商城</strong>和<strong>鹭梁津水产市场</strong>可在冷暖空调齐全的室内完成采购和用餐。"
                },
                {
                    h3: "从凌晨到夜晚，市场的24小时用法",
                    p: "想看活鱼拍卖的热闹场面，推荐凌晨1～3点的<strong>鹭梁津水产市场</strong>或夜间拍卖正酣的<strong>可乐市场</strong>；上午采购推荐<strong>南大门·京东市场</strong>。下班后想在小酒馆配点小菜感受胡同情趣，<strong>永东传统市场</strong>和<strong>首尔中央市场</strong>是最热闹的时段。"
                }
            ],
            courses: {
                food_clear: {
                    badge: "麻浦区 · 6号线 望远站 2号口",
                    title: "望远市场美食打包 & 望远汉江公园野餐路线",
                    summary: "晴天最受欢迎的西北圈路线。打包炸鸡块、手工可乐饼和酥脆辣椒炸物，在步行10分钟的望远汉江公园草坪上享用。",
                    steps: [
                        { time: "第1步 · 下午2:00", title: "望远市场小吃巡礼", desc: "从望远站2号口进入市场，用炸鸡块、手工可乐饼和擀面杖手切面填饱肚子。" },
                        { time: "第2步 · 下午3:30", title: "望远团街小店·咖啡漫步", desc: "慢慢逛逛市场旁浦恩路胡同上个性十足的独立书店和甜品咖啡店。" },
                        { time: "第3步 · 下午5:00", title: "望远汉江公园赏落日", desc: "走过人行天桥（望远出入口），在汉江公园野餐，饱览首尔的金色夕阳。" }
                    ]
                },
                food_indoor: {
                    badge: "钟路区 · 1号线 钟路5街站 7·8号口",
                    title: "广藏市场 拱廊全天候美食探访路线",
                    summary: "全区设有防雨拱廊，无论下雨下雪都能不用撑伞舒适逛吃，是一条百年传统美食路线。",
                    steps: [
                        { time: "第1步 · 下午2:30", title: "二楼复古市场 & 韩服·布料胡同", desc: "趁用餐高峰前，先逛逛清静的二楼的复古服装市场和一楼螺钿·韩服店铺。" },
                        { time: "第2步 · 下午4:00", title: "石磨绿豆煎饼·生拌牛肉本店巡礼", desc: "品尝滋滋煎出的绿豆煎饼、芥末酱“麻药紫菜包饭”和新鲜生拌牛肉。" },
                        { time: "第3步 · 下午5:30", title: "附近的芳山市场或钟路咖啡馆", desc: "逛逛市场正对面的芳山市场烘焙胡同，或在钟路温馨的茶馆收尾。" }
                    ]
                },
                shopping_clear: {
                    badge: "钟路区 · 1·6号线 东庙前站 3号口",
                    title: "东庙跳蚤市场 复古淘宝 & 首尔风物市场联动路线",
                    summary: "从二手衣到黑胶唱片、胶片相机、古董，淘到天下独一无二的宝贝，复古迷必走的路线。",
                    steps: [
                        { time: "第1步 · 下午1:30", title: "东庙前站～东关王庙复古胡同", desc: "沿着东庙围墙排列的二手衣、旧书和唱片地摊，像寻宝一样慢慢逛。" },
                        { time: "第2步 · 下午3:00", title: "东庙名物 炸肉·吐司小吃", desc: "在市场里的老店用便宜酥脆的炸肉和鸡蛋吐司补充能量。" },
                        { time: "第3步 · 下午4:00", title: "步行10分钟 首尔风物市场青春1番街", desc: "朝新设洞方向跨过清溪川，到首尔风物市场室内二楼欣赏七八十年代的怀旧小物。" }
                    ]
                },
                shopping_indoor: {
                    badge: "钟路区 · 1·4号线 东大门站 8·9号口",
                    title: "东大门综合市场 布料·5楼饰品DIY 室内路线",
                    summary: "巨大的室内楼栋（N·A·B·C·D栋）全部连通，不受季节和天气影响，可逛数千家布料、串珠、饰品店铺。",
                    steps: [
                        { time: "第1步 · 上午11:00", title: "5楼 饰品·钥匙扣辅料商街", desc: "在国内最大规模的串珠、链条、钥匙扣配件商街挑选专属DIY材料。" },
                        { time: "第2步 · 下午1:30", title: "东大门 一只鸡 & 烤鱼胡同", desc: "在市场旁的饮食胡同，用浓郁汤头的一只鸡加刀切面吃顿饱午餐。" },
                        { time: "第3步 · 下午3:30", title: "2～4楼 家纺·家居装饰 & DDP展览", desc: "看完寝具、窗帘布料后，经地铁连通通道前往DDP室内展馆。" }
                    ]
                },
                grocery_family: {
                    badge: "松坡区 · 3·8号线 可乐市场站 2·2-1号口",
                    title: "可乐市场（可乐商城）舒适采购 & 3楼美食街家庭路线",
                    summary: "配备大型地下停车场和干净的冷暖空调室内卖场，是最适合推婴儿车的家庭或带父母出行的批发市场路线。",
                    steps: [
                        { time: "第1步 · 下午3:30", title: "可乐商城1楼 水果·干货实惠购物", desc: "以比市面更便宜的批发零售价挑选购买应季水果和坚果。" },
                        { time: "第2步 · 下午4:40", title: "水产·肉类区 生鱼片 & 韩牛选购", desc: "挑选喜欢的综合生鱼片或韩牛部位，再到店铺介绍的餐桌餐厅用餐。" },
                        { time: "第3步 · 下午5:30", title: "3楼美食街晚餐 & 石村湖散步", desc: "在3楼专业美食街享用鱼汤、烤韩牛后，前往附近的石村湖散步。" }
                    ]
                },
                grocery_night: {
                    badge: "铜雀区 · 1·9号线 鹭梁津站 7·9号口",
                    title: "鹭梁津水产市场 活鱼生鱼片 & 汝矣岛汉江夜景路线",
                    summary: "在地铁站直连的现代化大楼里挑选新鲜应季海鲜，一边欣赏汉江·汝矣岛景观一边用餐，是首尔代表性海鲜路线。",
                    steps: [
                        { time: "第1步 · 下午5:00", title: "1楼活鱼卖场参观 & 比价", desc: "逛几家店铺，亲眼确认比目鱼、黄尾鱼、帝王蟹等应季水产的状态后再切片。" },
                        { time: "第2步 · 下午6:00", title: "2·5楼生鱼片餐厅 鱼汤晚餐", desc: "在美食街享受摆桌服务，品尝刚切好的生鱼片和香辣鱼骨汤。" },
                        { time: "第3步 · 下午7:30", title: "楼顶天空广场 汝矣岛夜景", desc: "餐后登上水产市场楼顶观景台，拍下汝矣岛天际线和63大厦的夜景。" }
                    ]
                },
                walk_seochon: {
                    badge: "钟路区 · 3号线 景福宫站 2号口",
                    title: "通仁市场 铜钱盒饭 & 西村韩屋胡同漫步路线",
                    summary: "用朝鲜时代的铜钱挑选小菜装进盒饭的特别体验，搭配景福宫西村宁静的韩屋风景，情侣和独自散步者都很喜欢。",
                    steps: [
                        { time: "第1步 · 上午11:30", title: "通仁市场顾客满意中心兑换铜钱", desc: "在市场中央买一串铜钱，盛上元祖油炒年糕、肉饼和煎饼。" },
                        { time: "第2步 · 下午1:00", title: "盒饭咖啡厅用餐 & 传统茶馆", desc: "在二楼盒饭咖啡厅配饭和汤吃盒饭，再前往西村胡同的韩屋咖啡馆。" },
                        { time: "第3步 · 下午2:30", title: "尹东柱文学馆 · 大悟书店漫步", desc: "从首尔最古老的书店大悟书店走到水声洞溪谷，漫步西村静谧的胡同。" }
                    ]
                },
                walk_kmedi: {
                    badge: "东大门区 · 1号线 祭基洞站 2号口",
                    title: "京东市场 首尔药令市 & 废弃剧场咖啡馆（京东1960）文艺路线",
                    summary: "从飘着淡淡中药材香的胡同一路走到由1960年代旧剧场改造的独特大型咖啡馆，是一条复古与现代共存的路线。",
                    steps: [
                        { time: "第1步 · 下午1:00", title: "首尔药令市 & 韩医药博物馆参观", desc: "漫步药材街，体验韩方足浴或看看健康零食（红枣·姜茶）。" },
                        { time: "第2步 · 下午2:30", title: "新馆3楼青春商城 & 老店安东家", desc: "逛逛生活韩服、手工艺的青年店铺，在地下刀切面老店吃顿朴素的午餐。" },
                        { time: "第3步 · 下午4:00", title: "京东剧场改造的星巴克京东1960店", desc: "在剧场阶梯式座位与银幕灯光交织的独特空间里，用一杯咖啡收尾。" }
                    ]
                }
            },
            quiz: [
                {
                    q: "1905年作为大韩民国最早的常设市场而建，以石磨绿豆煎饼和生拌牛肉胡同闻名的钟路区市场是？",
                    options: ["广藏市场", "望远市场", "可乐市场", "永东传统市场"],
                    explain: "广藏市场起源于1905年朝鲜商人成立的“广藏株式会社”，是大韩民国最早的常设市场。"
                },
                {
                    q: "用朝鲜时代的“铜钱”兑换后，在市场加盟店挑选喜欢的小菜装满盒饭的“盒饭咖啡厅”而闻名的西村市场是？",
                    options: ["首尔中央市场", "通仁市场", "水逾市场", "岩寺综合市场"],
                    explain: "景福宫西侧通仁市场的铜钱盒饭咖啡厅（周一、第三个周日等休息，请提前确认）可以用铜钱挑选油炒年糕、肉饼等。"
                },
                {
                    q: "由1960年代废弃剧场改造，拥有独特剧场式阶梯座位的“星巴克京东1960店”所在的市场是？",
                    options: ["东大门综合市场", "南大门市场", "京东市场", "首尔风物市场"],
                    explain: "祭基洞站附近的京东市场本馆3·4楼，有重现旧京东剧场的京东1960店和青春商城。"
                },
                {
                    q: "位于崇礼门旁，以童装、厨房用品、相机等万货批发零售商圈和“炖带鱼胡同”闻名的市场是？",
                    options: ["永登浦传统市场", "南大门市场", "紫阳传统市场", "马场畜产品市场"],
                    explain: "南大门市场中央胡同里聚集着香辣甜口的炖带鱼老店和手切面胡同。"
                },
                {
                    q: "打包炸鸡块和手工可乐饼，步行10分钟就能到汉江公园野餐，最合适的麻浦区市场是？",
                    options: ["望远市场", "东庙跳蚤市场", "可乐市场", "京东市场"],
                    explain: "6号线望远站2号口前的望远市场，是与望远团街咖啡街和望远汉江公园相连的首尔代表网红市场。"
                },
                {
                    q: "在首尔传统市场使用手机·卡型 Onnuri商品券，除了常时充值优惠外，年末结算所得扣除比例是多少？",
                    options: ["15%", "25%", "40%", "60%"],
                    explain: "在传统市场消费的金额可享受高于普通信用卡扣除率的40%传统市场所得扣除优惠。"
                },
                {
                    q: "在一楼肉铺挑选新鲜韩牛，到二楼美食胡同餐厅付摆桌费就能马上烤着吃的城东区市场是？",
                    options: ["鹭梁津水产市场", "马场畜产品市场", "首尔中央市场", "水逾市场"],
                    explain: "在马场畜产品市场可以亲眼挑选部位购买后，在附近的烤肉餐厅用炭火现烤现吃。"
                },
                {
                    q: "沿东关王庙（宝物）围墙形成，可以淘二手复古衣服、黑胶唱片和老书的乐趣市场是？",
                    options: ["东庙跳蚤市场", "通仁市场", "岩寺综合市场", "永东传统市场"],
                    explain: "东庙前站3号口前的东庙跳蚤市场，既是长辈们的休息处，也是年轻人喜爱的复古时尚圣地。"
                },
                {
                    q: "聚集了想买服装·箱包辅料及钥匙扣·串珠等饰品DIY材料的人的“5楼饰品商街”在哪里？",
                    options: ["南大门市场", "东大门综合市场", "首尔风物市场", "紫阳传统市场"],
                    explain: "东大门站8·9号口前的东大门综合市场A～C栋5楼，是国内最大规模的饰品DIY辅料商街。"
                },
                {
                    q: "设有现代化设施“可乐商城”，一楼买生鱼片、水果能在三楼美食街马上吃的松坡区批发市场是？",
                    options: ["鹭梁津水产市场", "可乐市场", "永登浦传统市场", "水逾市场"],
                    explain: "与松坡区可乐市场站2·2-1号口相连的可乐商城，拥有舒适的室内环境和大型停车场，是首都圈最大的批发零售市场。"
                }
            ]
        }
    };

    function getStoredLang() {
        try {
            const stored = localStorage.getItem("lang") || "ko";
            return SUPPORTED_LANGS.indexOf(stored) !== -1 ? stored : "ko";
        } catch (err) {
            return "ko";
        }
    }

    let currentLang = getStoredLang();
    let pendingLang = null;

    document.addEventListener("seoulmarket:langchange", function (e) {
        const lang = e && e.detail && e.detail.lang;
        if (!lang || SUPPORTED_LANGS.indexOf(lang) === -1) return;
        if (typeof window.__playApplyLang === "function") {
            window.__playApplyLang(lang);
        } else {
            pendingLang = lang;
        }
    });

    document.addEventListener("DOMContentLoaded", function () {
        const purposeEl = document.getElementById("course-purpose");
        const companionEl = document.getElementById("course-companion");
        const weatherEl = document.getElementById("course-weather");
        const recommendBtn = document.getElementById("recommend-course-btn");

        const badgeEl = document.getElementById("course-badge");
        const titleEl = document.getElementById("course-title");
        const guideLinkEl = document.getElementById("course-guide-link");
        const summaryEl = document.getElementById("course-summary");
        const stepsEl = document.getElementById("course-steps");

        const counterEl = document.getElementById("quiz-counter");
        const scoreEl = document.getElementById("quiz-score-label");
        const questionEl = document.getElementById("quiz-question");
        const optionsEl = document.getElementById("quiz-options");
        const feedbackEl = document.getElementById("quiz-feedback");
        const nextBtn = document.getElementById("quiz-next-btn");
        const restartBtn = document.getElementById("quiz-restart-btn");

        let currentIdx = 0;
        let score = 0;
        let answered = false;
        let selectedIdx = null;

        function courseKeyForSelection() {
            const purpose = purposeEl ? purposeEl.value : "food";
            const companion = companionEl ? companionEl.value : "couple";
            const weather = weatherEl ? weatherEl.value : "clear";
            if (purpose === "food") return weather === "clear" ? "food_clear" : "food_indoor";
            if (purpose === "shopping") return weather === "clear" ? "shopping_clear" : "shopping_indoor";
            if (purpose === "grocery") return companion === "family" ? "grocery_family" : "grocery_night";
            if (purpose === "walk") return weather === "clear" ? "walk_seochon" : "walk_kmedi";
            return "food_indoor";
        }

        function renderCourse() {
            if (!badgeEl || !titleEl || !summaryEl || !stepsEl) return;
            const t = I18N[currentLang] || I18N.ko;
            const key = courseKeyForSelection();
            const selected = t.courses[key] || t.courses.food_indoor;

            badgeEl.textContent = selected.badge;
            titleEl.textContent = selected.title;
            if (guideLinkEl) guideLinkEl.href = COURSE_LINKS[key] || COURSE_LINKS.food_indoor;
            summaryEl.textContent = selected.summary;
            stepsEl.innerHTML = selected.steps.map(function (step) {
                return '<div class="course-step-item">' +
                    '<span class="course-step-time">' + step.time + '</span>' +
                    '<strong>' + step.title + '</strong>' +
                    '<p style="font-size: 0.88rem; color: var(--text-color-secondary); margin-top: 6px;">' + step.desc + '</p>' +
                    '</div>';
            }).join("");
        }

        if (recommendBtn) {
            recommendBtn.addEventListener("click", renderCourse);
            purposeEl.addEventListener("change", renderCourse);
            companionEl.addEventListener("change", renderCourse);
            weatherEl.addEventListener("change", renderCourse);
        }

        function rankForScore(s) {
            const t = I18N[currentLang] || I18N.ko;
            if (s >= 90) return t.ranks[3];
            if (s >= 70) return t.ranks[2];
            if (s >= 50) return t.ranks[1];
            return t.ranks[0];
        }

        function renderQuiz() {
            if (!counterEl || !scoreEl || !questionEl || !optionsEl || !feedbackEl || !nextBtn || !restartBtn) return;
            const t = I18N[currentLang] || I18N.ko;
            const quiz = t.quiz;
            const item = quiz[currentIdx];

            counterEl.textContent = t.quizCounter.replace("{n}", String(currentIdx + 1)).replace("{total}", String(quiz.length));
            scoreEl.textContent = t.scoreLabel.replace("{score}", String(score));
            questionEl.textContent = item.q;

            optionsEl.innerHTML = "";
            item.options.forEach(function (opt, idx) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "quiz-option-btn";
                btn.textContent = (idx + 1) + ". " + opt;
                btn.addEventListener("click", function () { handleAnswer(idx); });
                if (answered) {
                    btn.disabled = true;
                    if (idx === QUIZ_ANSWERS[currentIdx]) btn.classList.add("correct");
                    if (selectedIdx === idx && selectedIdx !== QUIZ_ANSWERS[currentIdx]) btn.classList.add("wrong");
                }
                optionsEl.appendChild(btn);
            });

            const isFinal = answered && currentIdx === quiz.length - 1;

            if (answered) {
                let fb;
                if (selectedIdx === QUIZ_ANSWERS[currentIdx]) {
                    fb = '<strong style="color: #16a34a;">' + t.correctFeedback + "</strong> " + item.explain;
                } else {
                    fb = '<strong style="color: #dc2626;">' +
                        t.wrongFeedback.replace("{answer}", item.options[QUIZ_ANSWERS[currentIdx]]) +
                        "</strong> " + item.explain;
                }
                if (isFinal) {
                    fb += '<hr style="margin: 14px 0; border: 0; border-top: 1px solid var(--border-color);">' +
                        "<strong>" + t.finalScore.replace("{score}", String(score)) + "</strong> — " +
                        t.gradeLabel + ": <strong>" + rankForScore(score) + "</strong>";
                }
                feedbackEl.innerHTML = fb;
                feedbackEl.hidden = false;
            } else {
                feedbackEl.hidden = true;
                feedbackEl.textContent = "";
            }

            nextBtn.textContent = t.nextBtn;
            nextBtn.hidden = !(answered && currentIdx < quiz.length - 1);
            restartBtn.textContent = t.restartBtn;
            restartBtn.hidden = !isFinal;
        }

        function handleAnswer(idx) {
            if (answered) return;
            answered = true;
            selectedIdx = idx;
            if (idx === QUIZ_ANSWERS[currentIdx]) {
                score += 10;
            }
            renderQuiz();
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                if (currentIdx < I18N[currentLang].quiz.length - 1) {
                    currentIdx += 1;
                    answered = false;
                    selectedIdx = null;
                    renderQuiz();
                }
            });
        }

        if (restartBtn) {
            restartBtn.addEventListener("click", function () {
                currentIdx = 0;
                score = 0;
                answered = false;
                selectedIdx = null;
                renderQuiz();
            });
        }

        function setText(selector, value) {
            const el = document.querySelector(selector);
            if (el) el.textContent = value;
        }

        function setHtml(selector, value) {
            const el = document.querySelector(selector);
            if (el) el.innerHTML = value;
        }

        function applyStaticTranslations(t) {
            document.title = t.docTitle;
            setText(".header-main h1", t.h1);
            setText(".header-main .subtitle", t.subtitle);
            setText("#course-planner-heading", t.plannerHeading);
            const plannerSection = document.querySelector('section[aria-labelledby="course-planner-heading"]');
            if (plannerSection) {
                Array.prototype.forEach.call(plannerSection.children, function (child) {
                    if (child.tagName === "P") child.textContent = t.plannerDesc;
                });
            }
            setText('label[for="course-purpose"]', t.purposeLabel);
            setText('label[for="course-companion"]', t.companionLabel);
            setText('label[for="course-weather"]', t.weatherLabel);

            if (purposeEl) {
                Array.prototype.forEach.call(purposeEl.options, function (opt) {
                    if (t.purposeOptions[opt.value]) opt.textContent = t.purposeOptions[opt.value];
                });
            }
            if (companionEl) {
                Array.prototype.forEach.call(companionEl.options, function (opt) {
                    if (t.companionOptions[opt.value]) opt.textContent = t.companionOptions[opt.value];
                });
            }
            if (weatherEl) {
                Array.prototype.forEach.call(weatherEl.options, function (opt) {
                    if (t.weatherOptions[opt.value]) opt.textContent = t.weatherOptions[opt.value];
                });
            }
            if (recommendBtn) recommendBtn.textContent = t.recommendBtn;
            if (guideLinkEl) guideLinkEl.textContent = t.guideLink;

            setText("#quiz-section-heading", t.quizHeading);
            const quizSection = document.querySelector('section[aria-labelledby="quiz-section-heading"]');
            if (quizSection) {
                Array.prototype.forEach.call(quizSection.children, function (child) {
                    if (child.tagName === "P") child.textContent = t.quizDesc;
                });
            }

            const editorial = document.querySelector("main section.section-block");
            if (editorial) {
                const h2 = editorial.querySelector(".section-title");
                const sub = editorial.querySelector(".section-subtitle");
                if (h2) h2.textContent = t.editorialHeading;
                if (sub) sub.textContent = t.editorialSub;
                const cards = editorial.querySelectorAll(".guide-card");
                t.editorialCards.forEach(function (card, i) {
                    if (!cards[i]) return;
                    const cH3 = cards[i].querySelector("h3");
                    const cP = cards[i].querySelector("p");
                    if (cH3) cH3.textContent = card.h3;
                    if (cP) cP.innerHTML = card.p;
                });
            }
        }

        function applyLanguage(lang) {
            if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = "ko";
            currentLang = lang;
            const t = I18N[lang] || I18N.ko;
            document.documentElement.setAttribute("lang", LANG_ATTR[lang] || "ko");
            applyStaticTranslations(t);
            renderCourse();
            renderQuiz();
            if (guideLinkEl) guideLinkEl.textContent = t.guideLink;
        }

        window.__playApplyLang = applyLanguage;

        const initialLang = pendingLang || getStoredLang();
        pendingLang = null;
        applyLanguage(initialLang);
    });
})();
