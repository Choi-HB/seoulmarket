// Seoul Traditional Market Film Photo Lab
// Full 4-language support (ko / en / ja / zh). Reacts to main.js "seoulmarket:langchange" events.
(function () {
    "use strict";

    const SUPPORTED_LANGS = ["ko", "en", "ja", "zh"];
    const LANG_ATTR = { ko: "ko", en: "en", ja: "ja", zh: "zh-CN" };

    const GUIDE_LINK_STYLE = "color: var(--accent-color); font-weight: 700;";

    const I18N = {
        ko: {
            docTitle: "서울 전통시장 사진관 & 기록 아카이브 - 서울 전통시장 블로그",
            h1: "서울 전통시장 추억 사진관 & 기록 아카이브",
            subtitle: "시장 골목에서 담아온 사진을 1970년대 흑백 필름·세피아·야시장 톤으로 인화하고, 서울 전통시장 출사 명소와 100년 기록을 만나보세요.",
            photolabHeading: "옛 시장 감성 필름 현상소",
            photolabDesc: "업로드한 사진은 서버에 저장되지 않고 내 브라우저 안에서만 안전하게 처리됩니다. 아래 샘플 사진으로도 바로 체험해 볼 수 있습니다.",
            sampleLabel: "샘플 사진으로 체험하기:",
            sampleNames: ["광장시장 풍경", "동묘 골목", "통인시장"],
            dropTitle: "사진을 클릭하거나 이곳에 끌어다 놓으세요",
            dropSub: "JPG · PNG · WebP 지원 (최대 1400px 고화질 인화)",
            presetGroupLabel: "필름 톤 선택",
            presets: {
                original: "원본 컬러",
                bw1970: "1970년대 흑백 필름",
                sepia: "따뜻한 세피아",
                night: "야시장 네온 고대비"
            },
            uploadTrigger: "내 사진 불러오기",
            frameLabel: "필름 아카이브 여백·날짜 프레임 추가",
            downloadBtn: "인화 사진 저장하기",
            watermark: "SEOUL TRADITIONAL MARKET ARCHIVE",
            spotsHeading: "필름 감성이 살아있는 서울 전통시장 출사 명소 5선",
            spotsSub: "흑백·세피아 톤이 특히 잘 어울리는 골목 구도와 시간대를 정리했습니다.",
            spotsCards: [
                {
                    h3: "1. 동묘 벼룩시장 · 동관왕묘 돌담길",
                    p: "오후 3~4시 무렵 낮게 기우는 햇살이 붉은 벽돌 담장과 쌓여 있는 빈티지 옷 무더기 위로 드리울 때 셔터를 누르면 1980년대 서울의 정취가 살아납니다. <a href=\"guides/dongmyo.html\" style=\"" + GUIDE_LINK_STYLE + "\">가이드 보기 →</a>"
                },
                {
                    h3: "2. 광장시장 · 중앙 십자로 모락모락 김",
                    p: "어둠이 내리기 시작하는 저녁 무렵, 지글거리는 빈대떡 철판 위 주황빛 전구와 솥에서 피어오르는 하얀 김을 담으면 고대비 야시장 컷의 정석을 만날 수 있습니다. <a href=\"guides/gwangjang.html\" style=\"" + GUIDE_LINK_STYLE + "\">가이드 보기 →</a>"
                },
                {
                    h3: "3. 서울풍물시장 · 청춘1번가 옛 간판",
                    p: "2층 실내 테마존에 재현된 옛 이발소, 만화방, 턴테이블 앞은 비 오는 날에도 흔들림 없이 세피아 톤의 추억 사진을 남기기 좋은 명소입니다. <a href=\"guides/pungmul.html\" style=\"" + GUIDE_LINK_STYLE + "\">가이드 보기 →</a>"
                },
                {
                    h3: "4. 경동시장 · 스타벅스 경동1960 극장 계단",
                    p: "1960년대 극장 구조물을 그대로 살린 계단식 객석과 무대 위 빔프로젝터 텍스트는 광각 렌즈나 흑백 필터와 어우러져 압도적인 공간감을 연출합니다. <a href=\"guides/gyeongdong.html\" style=\"" + GUIDE_LINK_STYLE + "\">가이드 보기 →</a>"
                },
                {
                    h3: "5. 노량진수산시장 · 옥상 하늘광장 노을",
                    p: "시장 구경을 마치고 엘리베이터로 옥상 주차장 전망대에 오르면 63빌딩과 여의도 스카이라인이 한눈에 펼쳐져 서울의 낮과 밤을 한 장에 담을 수 있습니다. <a href=\"guides/noryangjin.html\" style=\"" + GUIDE_LINK_STYLE + "\">가이드 보기 →</a>"
                }
            ],
            timelineHeading: "사진과 기록으로 되짚어보는 서울 전통시장 120년 변천사",
            timelineSub: "대한제국 말기 최초의 상설시장 개설부터 현대화 복합 문화공간으로 거듭난 현재까지",
            timelineHeaders: ["연대", "주요 이정표", "대표 시장 및 변화"],
            timelineRows: [
                [
                    "<strong>1905년</strong>",
                    "대한민국 최초 사설 상설시장 개설",
                    "종로 배오개 일대에 <a href=\"guides/gwangjang.html\">광장시장</a> 설립, 조선 상인 자본으로 상권 형성"
                ],
                [
                    "<strong>1940~50년대</strong>",
                    "도심 생활필수품·피난민 장터 확대",
                    "<a href=\"guides/tongin.html\">통인시장</a> 공설시장 지정(1941), <a href=\"guides/namdaemun.html\">남대문시장</a>·<a href=\"guides/jungang.html\">서울중앙시장</a> 전국 유통 거점화"
                ],
                [
                    "<strong>1960~70년대</strong>",
                    "특화 도매시장 및 약령시 집적",
                    "<a href=\"guides/gyeongdong.html\">경동시장</a> 한약재·농산물 도매 특화, <a href=\"guides/noryangjin.html\">노량진수산시장</a>(1971) 및 <a href=\"guides/dongdaemun.html\">동대문종합시장</a>(1970) 개장"
                ],
                [
                    "<strong>1985년</strong>",
                    "국내 최대 농수산물 현대 도매시장 출범",
                    "송파구 <a href=\"guides/garak.html\">가락시장</a> 개장, 용산에서 청과·수산 경매 기능 이전 및 수도권 공급망 확립"
                ],
                [
                    "<strong>2008~2016년</strong>",
                    "전통시장 아케이드 정비 &amp; 문화관광형 전환",
                    "통인시장 '엽전 도시락'(2012), <a href=\"guides/pungmul.html\">서울풍물시장</a> 개장(2008), 노량진·가락몰 현대화 준공"
                ],
                [
                    "<strong>2020~현재</strong>",
                    "MZ세대 핫플 &amp; 스마트 전통시장 공존",
                    "<a href=\"guides/mangwon.html\">망원시장</a> 로컬 투어, 경동1960 극장카페, 모바일 온누리상품권·디지털 배송 정착"
                ]
            ]
        },
        en: {
            docTitle: "Seoul Traditional Market Photo Studio & Archive - Seoul Traditional Market Blog",
            h1: "Seoul Traditional Market Nostalgia Photo Studio & Archive",
            subtitle: "Develop photos from market alleys in 1970s black-and-white film, sepia and night market tones, and discover Seoul's best market photo spots and a century of history.",
            photolabHeading: "Old Market Vibe Film Lab",
            photolabDesc: "Uploaded photos are not saved on any server and are processed safely only inside your browser. You can also try it right away with the sample photos below.",
            sampleLabel: "Try with a sample photo:",
            sampleNames: ["Gwangjang Market scene", "Dongmyo alley", "Tongin Market"],
            dropTitle: "Click to choose a photo or drag it here",
            dropSub: "Supports JPG · PNG · WebP (prints up to 1400px high quality)",
            presetGroupLabel: "Choose film tone",
            presets: {
                original: "Original Color",
                bw1970: "1970s Black & White Film",
                sepia: "Warm Sepia",
                night: "Night Market Neon High Contrast"
            },
            uploadTrigger: "Load My Photo",
            frameLabel: "Add film archive border & date frame",
            downloadBtn: "Save Developed Photo",
            watermark: "SEOUL TRADITIONAL MARKET ARCHIVE",
            spotsHeading: "5 Seoul Traditional Market Photo Spots Full of Film Vibe",
            spotsSub: "A roundup of alley compositions and times of day that pair especially well with black-and-white and sepia tones.",
            spotsCards: [
                {
                    h3: "1. Dongmyo Flea Market · Donggwanwangmyo Stone Wall Road",
                    p: "Press the shutter around 3–4 PM, when the low afternoon sun falls across the red-brick walls and piles of vintage clothes, and the mood of 1980s Seoul comes alive. <a href=\"guides/dongmyo.html\" style=\"" + GUIDE_LINK_STYLE + "\">View Guide →</a>"
                },
                {
                    h3: "2. Gwangjang Market · Steam Rising at the Central Crossroads",
                    p: "At dusk as darkness falls, capture the orange bulbs over sizzling pancake griddles and the white steam rising from pots to nail the high-contrast night market shot. <a href=\"guides/gwangjang.html\" style=\"" + GUIDE_LINK_STYLE + "\">View Guide →</a>"
                },
                {
                    h3: "3. Seoul Folk Flea Market · Old Signs of Youth 1st Avenue",
                    p: "The recreated old barbershop, comic book shop and turntable in the indoor 2F theme zone are great for shooting shake-free sepia nostalgia photos even on rainy days. <a href=\"guides/pungmul.html\" style=\"" + GUIDE_LINK_STYLE + "\">View Guide →</a>"
                },
                {
                    h3: "4. Gyeongdong Market · Starbucks Gyeongdong 1960 Theater Stairs",
                    p: "The tiered seating that preserves the 1960s theater structure and the projector text above the stage create an overwhelming sense of space with a wide-angle lens or black-and-white filter. <a href=\"guides/gyeongdong.html\" style=\"" + GUIDE_LINK_STYLE + "\">View Guide →</a>"
                },
                {
                    h3: "5. Noryangjin Fisheries Market · Rooftop Sky Plaza Sunset",
                    p: "After touring the market, take the elevator up to the rooftop parking deck observatory, where the 63 Building and Yeouido skyline open up at a glance, letting you capture Seoul's day and night in one frame. <a href=\"guides/noryangjin.html\" style=\"" + GUIDE_LINK_STYLE + "\">View Guide →</a>"
                }
            ],
            timelineHeading: "120 Years of Seoul Traditional Markets in Photos and Records",
            timelineSub: "From the opening of the first permanent market in the late Korean Empire to today's modernized cultural complexes",
            timelineHeaders: ["Period", "Key Milestones", "Representative Markets & Changes"],
            timelineRows: [
                [
                    "<strong>1905</strong>",
                    "Korea's first private permanent market opens",
                    "<a href=\"guides/gwangjang.html\">Gwangjang Market</a> founded around Baeogae, Jongno, forming a market district backed by Joseon merchants' capital"
                ],
                [
                    "<strong>1940s–50s</strong>",
                    "Downtown daily goods and refugee markets expand",
                    "<a href=\"guides/tongin.html\">Tongin Market</a> designated a public market (1941); <a href=\"guides/namdaemun.html\">Namdaemun Market</a> and <a href=\"guides/jungang.html\">Seoul Jungang Market</a> become national distribution hubs"
                ],
                [
                    "<strong>1960s–70s</strong>",
                    "Specialized wholesale markets and herbal medicine district cluster",
                    "<a href=\"guides/gyeongdong.html\">Gyeongdong Market</a> specializes in wholesale herbal medicine and produce; <a href=\"guides/noryangjin.html\">Noryangjin Fisheries Market</a> (1971) and <a href=\"guides/dongdaemun.html\">Dongdaemun Complex Market</a> (1970) open"
                ],
                [
                    "<strong>1985</strong>",
                    "Korea's largest modern agricultural & marine wholesale market launches",
                    "<a href=\"guides/garak.html\">Garak Market</a> opens in Songpa-gu; fruit and seafood auction functions move from Yongsan, establishing the capital area supply network"
                ],
                [
                    "<strong>2008–2016</strong>",
                    "Traditional market arcade upgrades & cultural-tourism transformation",
                    "Tongin Market's brass-coin Dosirak (2012), <a href=\"guides/pungmul.html\">Seoul Folk Flea Market</a> opens (2008), Noryangjin and Garak Mall modernization completed"
                ],
                [
                    "<strong>2020–Present</strong>",
                    "Gen-Z hotspots & smart traditional markets coexist",
                    "<a href=\"guides/mangwon.html\">Mangwon Market</a> local tours, Gyeongdong 1960 theater cafe, mobile Onnuri Gift Certificates and digital delivery take root"
                ]
            ]
        },
        ja: {
            docTitle: "ソウル伝統市場 写真館＆記録アーカイブ - ソウル伝統市場ブログ",
            h1: "ソウル伝統市場 思い出写真館＆記録アーカイブ",
            subtitle: "市場の路地で撮った写真を1970年代のモノクロフィルム・セピア・夜市トーンで現像し、ソウル伝統市場の撮影スポットと100年の記録をご覧ください。",
            photolabHeading: "昔の市場の情緒あふれるフィルム現像所",
            photolabDesc: "アップロードした写真はサーバーに保存されず、ご自身のブラウザ内だけで安全に処理されます。下のサンプル写真でもすぐにお試しいただけます。",
            sampleLabel: "サンプル写真で試す：",
            sampleNames: ["広蔵市場の風景", "東廟の路地", "通仁市場"],
            dropTitle: "写真をクリックするか、ここにドラッグしてください",
            dropSub: "JPG・PNG・WebP対応（最大1400pxの高画質プリント）",
            presetGroupLabel: "フィルムトーンを選択",
            presets: {
                original: "オリジナルカラー",
                bw1970: "1970年代モノクロフィルム",
                sepia: "温かなセピア",
                night: "夜市ネオン高コントラスト"
            },
            uploadTrigger: "自分の写真を読み込む",
            frameLabel: "フィルムアーカイブ余白・日付フレームを追加",
            downloadBtn: "プリント写真を保存",
            watermark: "ソウル伝統市場 アーカイブ",
            spotsHeading: "フィルムの情緒が息づくソウル伝統市場 撮影スポット5選",
            spotsSub: "モノクロ・セピアトーンが特に映える路地の構図と時間帯をまとめました。",
            spotsCards: [
                {
                    h3: "1. 東廟蚤の市・東関王廟の石垣道",
                    p: "午後3～4時ごろ、低く傾く日差しが赤レンガの塀と積み上げられた古着の山に降り注ぐ瞬間にシャッターを切れば、1980年代ソウルの風情がよみがえります。 <a href=\"guides/dongmyo.html\" style=\"" + GUIDE_LINK_STYLE + "\">ガイドを見る →</a>"
                },
                {
                    h3: "2. 広蔵市場・中央十字路に立ちのぼる湯気",
                    p: "闇が下り始める夕暮れ時、ジュージュー焼けるピンデトッの鉄板の上のオレンジ色の電球と、鍋から立ちのぼる白い湯気を写せば、高コントラストの夜市カットの王道に出会えます。 <a href=\"guides/gwangjang.html\" style=\"" + GUIDE_LINK_STYLE + "\">ガイドを見る →</a>"
                },
                {
                    h3: "3. ソウル風物市場・青春1番街の古い看板",
                    p: "2階の屋内テーマゾーンに再現された昔の理髪店、漫画喫茶、ターンテーブルの前は、雨の日でもぶれずにセピアトーンの思い出写真を撮れる名所です。 <a href=\"guides/pungmul.html\" style=\"" + GUIDE_LINK_STYLE + "\">ガイドを見る →</a>"
                },
                {
                    h3: "4. 京東市場・スターバックス京東1960 劇場階段",
                    p: "1960年代の劇場構造をそのまま残した階段状の客席と、舞台の上のプロジェクターテキストは、広角レンズやモノクロフィルターと相まって圧倒的な空間感を生み出します。 <a href=\"guides/gyeongdong.html\" style=\"" + GUIDE_LINK_STYLE + "\">ガイドを見る →</a>"
                },
                {
                    h3: "5. 鷺梁津水産市場・屋上天空広場の夕焼け",
                    p: "市場見学を終えてエレベーターで屋上駐車場の展望台に上がると、63ビルと汝矣島のスカイラインが一望でき、ソウルの昼と夜を一枚に収められます。 <a href=\"guides/noryangjin.html\" style=\"" + GUIDE_LINK_STYLE + "\">ガイドを見る →</a>"
                }
            ],
            timelineHeading: "写真と記録でたどるソウル伝統市場 120年の変遷史",
            timelineSub: "大韓帝国末期の最初の常設市場の開設から、近代化された複合文化空間となった現在まで",
            timelineHeaders: ["年代", "主なマイルストーン", "代表的市場と変化"],
            timelineRows: [
                [
                    "<strong>1905年</strong>",
                    "大韓民国初の民間常設市場が開設",
                    "鐘路・ペオゲ一帯に<a href=\"guides/gwangjang.html\">広蔵市場</a>が設立、朝鮮商人の資本で商業圏が形成"
                ],
                [
                    "<strong>1940～50年代</strong>",
                    "都心の生活必需品・避難民の市場が拡大",
                    "<a href=\"guides/tongin.html\">通仁市場</a>が公設市場に指定（1941）、<a href=\"guides/namdaemun.html\">南大門市場</a>・<a href=\"guides/jungang.html\">ソウル中央市場</a>が全国の流通拠点に"
                ],
                [
                    "<strong>1960～70年代</strong>",
                    "特化型卸売市場と薬令市が集積",
                    "<a href=\"guides/gyeongdong.html\">京東市場</a>が漢方薬材・農産物の卸売を特化、<a href=\"guides/noryangjin.html\">鷺梁津水産市場</a>（1971）と<a href=\"guides/dongdaemun.html\">東大門総合市場</a>（1970）が開場"
                ],
                [
                    "<strong>1985年</strong>",
                    "国内最大の農水産物近代卸売市場が発足",
                    "松坡区に<a href=\"guides/garak.html\">可楽市場</a>が開場、龍山から青果・水産の競り機能が移転し首都圏の供給網を確立"
                ],
                [
                    "<strong>2008～2016年</strong>",
                    "伝統市場のアーケード整備＆文化観光型へ転換",
                    "通仁市場「葉銭弁当」（2012）、<a href=\"guides/pungmul.html\">ソウル風物市場</a>開場（2008）、鷺梁津・可楽モールの近代化が竣工"
                ],
                [
                    "<strong>2020～現在</strong>",
                    "MZ世代のホットスポットとスマート伝統市場が共存",
                    "<a href=\"guides/mangwon.html\">望遠市場</a>のローカルツアー、京東1960劇場カフェ、モバイルオンヌリ商品券・デジタル配送が定着"
                ]
            ]
        },
        zh: {
            docTitle: "首尔传统市场照相馆 & 记录档案 - 首尔传统市场博客",
            h1: "首尔传统市场回忆照相馆 & 记录档案",
            subtitle: "把在市场胡同拍下的照片冲洗成1970年代黑白胶片、棕褐与夜市色调，并探索首尔传统市场的摄影胜地和百年历史记录。",
            photolabHeading: "老市场怀旧胶片冲洗店",
            photolabDesc: "上传的照片不会保存到服务器，只在您的浏览器内安全处理。也可以用下面的示例照片立即体验。",
            sampleLabel: "用示例照片体验：",
            sampleNames: ["广藏市场风景", "东庙胡同", "通仁市场"],
            dropTitle: "点击选择照片或拖放到这里",
            dropSub: "支持 JPG · PNG · WebP（最高1400px高清冲印）",
            presetGroupLabel: "选择胶片色调",
            presets: {
                original: "原色",
                bw1970: "1970年代黑白胶片",
                sepia: "温暖棕褐",
                night: "夜市霓虹高对比"
            },
            uploadTrigger: "载入我的照片",
            frameLabel: "添加胶片档案留白·日期边框",
            downloadBtn: "保存冲印照片",
            watermark: "首尔传统市场 档案",
            spotsHeading: "胶片氛围满满的 首尔传统市场摄影胜地5选",
            spotsSub: "整理了特别适合黑白·棕褐色调的胡同构图和时间段。",
            spotsCards: [
                {
                    h3: "1. 东庙跳蚤市场 · 东关王庙石墙路",
                    p: "下午3～4点，低斜的阳光洒在红砖围墙和堆成小山的复古衣服上时按下快门，1980年代首尔的风情便跃然眼前。<a href=\"guides/dongmyo.html\" style=\"" + GUIDE_LINK_STYLE + "\">查看指南 →</a>"
                },
                {
                    h3: "2. 广藏市场 · 中央十字路口袅袅热气",
                    p: "暮色降临的傍晚，拍下滋滋作响的煎饼铁板上方橘黄色的灯泡和锅里升腾的白色蒸汽，就能得到高对比夜市大片的经典画面。<a href=\"guides/gwangjang.html\" style=\"" + GUIDE_LINK_STYLE + "\">查看指南 →</a>"
                },
                {
                    h3: "3. 首尔风物市场 · 青春1番街的老招牌",
                    p: "二楼室内主题区重现的旧理发店、漫画屋和唱机前，即使下雨天也能稳稳拍下棕褐色调的回忆照片，是绝佳取景地。<a href=\"guides/pungmul.html\" style=\"" + GUIDE_LINK_STYLE + "\">查看指南 →</a>"
                },
                {
                    h3: "4. 京东市场 · 星巴克京东1960 剧场阶梯",
                    p: "完整保留1960年代剧场结构的阶梯式观众席与舞台上方的投影文字，搭配广角镜头或黑白滤镜，营造出极具震撼的空间感。<a href=\"guides/gyeongdong.html\" style=\"" + GUIDE_LINK_STYLE + "\">查看指南 →</a>"
                },
                {
                    h3: "5. 鹭梁津水产市场 · 楼顶天空广场晚霞",
                    p: "逛完市场后乘电梯上到楼顶停车场观景台，63大厦和汝矣岛天际线尽收眼底，一张照片就能装下首尔的白昼与夜晚。<a href=\"guides/noryangjin.html\" style=\"" + GUIDE_LINK_STYLE + "\">查看指南 →</a>"
                }
            ],
            timelineHeading: "透过照片与记录回望 首尔传统市场120年变迁史",
            timelineSub: "从大韩帝国末期开设最早常设市场，到蜕变为现代化复合文化空间的今天",
            timelineHeaders: ["年代", "主要里程碑", "代表市场及变化"],
            timelineRows: [
                [
                    "<strong>1905年</strong>",
                    "大韩民国首个民营常设市场开设",
                    "在钟路培梧开一带设立<a href=\"guides/gwangjang.html\">广藏市场</a>，由朝鲜商人资本形成商圈"
                ],
                [
                    "<strong>1940～50年代</strong>",
                    "市中心生活必需品·难民集市扩大",
                    "<a href=\"guides/tongin.html\">通仁市场</a>被指定为公设市场（1941），<a href=\"guides/namdaemun.html\">南大门市场</a>·<a href=\"guides/jungang.html\">首尔中央市场</a>成为全国流通枢纽"
                ],
                [
                    "<strong>1960～70年代</strong>",
                    "特色批发市场与药材市聚集",
                    "<a href=\"guides/gyeongdong.html\">京东市场</a>专营中药材·农产品批发，<a href=\"guides/noryangjin.html\">鹭梁津水产市场</a>（1971）与<a href=\"guides/dongdaemun.html\">东大门综合市场</a>（1970）开业"
                ],
                [
                    "<strong>1985年</strong>",
                    "国内最大农水产品现代批发市场成立",
                    "松坡区<a href=\"guides/garak.html\">可乐市场</a>开业，果蔬·水产拍卖功能从龙山迁入，建立首都圈供应网络"
                ],
                [
                    "<strong>2008～2016年</strong>",
                    "传统市场拱廊整治 &amp; 向文化旅游型转型",
                    "通仁市场“铜钱盒饭”（2012）、<a href=\"guides/pungmul.html\">首尔风物市场</a>开业（2008）、鹭梁津·可乐商城现代化竣工"
                ],
                [
                    "<strong>2020～至今</strong>",
                    "MZ世代网红地 &amp; 智能传统市场共存",
                    "<a href=\"guides/mangwon.html\">望远市场</a>本地导览、京东1960剧场咖啡馆、手机Onnuri商品券·数码配送落地"
                ]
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

    let pendingLang = null;

    document.addEventListener("seoulmarket:langchange", function (e) {
        const lang = e && e.detail && e.detail.lang;
        if (!lang || SUPPORTED_LANGS.indexOf(lang) === -1) return;
        if (typeof window.__memoryApplyLang === "function") {
            window.__memoryApplyLang(lang);
        } else {
            pendingLang = lang;
        }
    });

    document.addEventListener("DOMContentLoaded", function () {
        const uploadInput = document.getElementById("image-upload");
        const uploadTrigger = document.getElementById("btn-upload-trigger");
        const downloadBtn = document.getElementById("btn-download");
        const canvas = document.getElementById("image-canvas");
        const ctx = canvas ? canvas.getContext("2d", { willReadFrequently: true }) : null;
        const dropZone = document.getElementById("drop-zone");
        const placeholder = document.getElementById("preview-placeholder");
        const presetButtons = document.querySelectorAll(".preset-btn");
        const frameCheckbox = document.getElementById("toggle-frame");
        const sampleButtons = document.querySelectorAll(".sample-link-btn");

        let originalImage = null;
        let currentFilter = "original";
        let currentLang = getStoredLang();

        if (uploadTrigger) {
            uploadTrigger.addEventListener("click", (e) => {
                e.stopPropagation();
                uploadInput.click();
            });
        }

        if (dropZone) {
            dropZone.addEventListener("click", () => uploadInput.click());
            dropZone.addEventListener("dragover", (e) => {
                e.preventDefault();
                dropZone.style.borderColor = "var(--accent-color)";
            });
            dropZone.addEventListener("dragleave", () => {
                dropZone.style.borderColor = "var(--border-color)";
            });
            dropZone.addEventListener("drop", (e) => {
                e.preventDefault();
                dropZone.style.borderColor = "var(--border-color)";
                const file = e.dataTransfer.files[0];
                if (file && file.type.startsWith("image/")) {
                    handleFile(file);
                }
            });
        }

        if (uploadInput) {
            uploadInput.addEventListener("change", (e) => {
                const file = e.target.files[0];
                if (file) handleFile(file);
            });
        }

        sampleButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                const src = btn.getAttribute("data-sample");
                if (!src) return;
                const img = new Image();
                img.onload = () => activateImage(img);
                img.src = src;
            });
        });

        presetButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                if (!originalImage) return;
                presetButtons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                currentFilter = btn.getAttribute("data-filter") || "original";
                renderProcessedImage();
            });
        });

        if (frameCheckbox) {
            frameCheckbox.addEventListener("change", () => {
                if (originalImage) renderProcessedImage();
            });
        }

        if (downloadBtn) {
            downloadBtn.addEventListener("click", () => {
                if (!originalImage) return;
                const link = document.createElement("a");
                link.download = `seoul-market-${currentFilter}-${Date.now()}.png`;
                link.href = canvas.toDataURL("image/png");
                link.click();
            });
        }

        function handleFile(file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => activateImage(img);
                img.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }

        function activateImage(img) {
            originalImage = img;
            presetButtons.forEach(btn => { btn.disabled = false; });
            downloadBtn.disabled = false;
            placeholder.style.display = "none";
            canvas.style.display = "block";
            renderProcessedImage();
        }

        function renderProcessedImage() {
            if (!originalImage || !ctx) return;

            const t = I18N[currentLang] || I18N.ko;
            const maxDim = 1400;
            let width = originalImage.width;
            let height = originalImage.height;
            if (width > maxDim) {
                height = Math.round(height * (maxDim / width));
                width = maxDim;
            }
            if (height > maxDim) {
                width = Math.round(width * (maxDim / height));
                height = maxDim;
            }

            const addFrame = frameCheckbox && frameCheckbox.checked;
            const pad = addFrame ? Math.max(24, Math.round(width * 0.04)) : 0;
            const bottomPad = addFrame ? Math.max(64, Math.round(width * 0.095)) : 0;

            canvas.width = width + pad * 2;
            canvas.height = height + pad + bottomPad;

            if (addFrame) {
                ctx.fillStyle = "#FAF8F5";
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }

            ctx.drawImage(originalImage, pad, pad, width, height);

            if (currentFilter !== "original") {
                const imageData = ctx.getImageData(pad, pad, width, height);
                const data = imageData.data;

                for (let i = 0; i < data.length; i += 4) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];

                    if (currentFilter === "bw1970") {
                        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
                        const contrasted = Math.min(255, Math.max(0, (lum - 128) * 1.18 + 128));
                        data[i] = contrasted;
                        data[i + 1] = contrasted;
                        data[i + 2] = contrasted;
                    } else if (currentFilter === "sepia") {
                        data[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
                        data[i + 1] = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168);
                        data[i + 2] = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131);
                    } else if (currentFilter === "night") {
                        data[i] = Math.min(255, Math.max(0, (r - 118) * 1.25 + 132));
                        data[i + 1] = Math.min(255, Math.max(0, (g - 128) * 1.15 + 124));
                        data[i + 2] = Math.min(255, Math.max(0, (b - 132) * 1.2 + 128));
                    }
                }
                ctx.putImageData(imageData, pad, pad);
            }

            if (addFrame) {
                const fontSize = Math.max(15, Math.round(width * 0.024));
                ctx.fillStyle = "#1C1917";
                ctx.font = `700 ${fontSize}px Pretendard, sans-serif`;
                ctx.textBaseline = "middle";
                ctx.textAlign = "left";
                ctx.fillText(t.watermark, pad, pad + height + bottomPad / 2);

                const today = new Date().toISOString().slice(0, 10);
                ctx.fillStyle = "#C2410C";
                ctx.textAlign = "right";
                ctx.fillText(today, pad + width, pad + height + bottomPad / 2);
            }
        }

        function setText(root, selector, value) {
            const el = (root || document).querySelector(selector);
            if (el) el.textContent = value;
        }

        function applyLanguage(lang) {
            if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = "ko";
            currentLang = lang;
            const t = I18N[lang] || I18N.ko;
            document.documentElement.setAttribute("lang", LANG_ATTR[lang] || "ko");
            document.title = t.docTitle;

            setText(document, ".header-main h1", t.h1);
            setText(document, ".header-main .subtitle", t.subtitle);
            setText(document, "#photolab-heading", t.photolabHeading);

            const photolabPanel = document.querySelector(".photolab-panel");
            if (photolabPanel) {
                Array.prototype.forEach.call(photolabPanel.children, function (child) {
                    if (child.tagName === "P") child.textContent = t.photolabDesc;
                });
            }

            const sampleStrip = document.querySelector(".sample-strip");
            if (sampleStrip) {
                const labelSpan = sampleStrip.querySelector("span");
                if (labelSpan) labelSpan.textContent = t.sampleLabel;
            }
            sampleButtons.forEach(function (btn, i) {
                if (t.sampleNames[i]) btn.textContent = t.sampleNames[i];
            });

            if (placeholder) {
                const ps = placeholder.querySelectorAll("p");
                if (ps[0]) ps[0].textContent = t.dropTitle;
                if (ps[1]) ps[1].textContent = t.dropSub;
            }

            const presetRow = document.querySelector(".preset-row");
            if (presetRow) presetRow.setAttribute("aria-label", t.presetGroupLabel);
            presetButtons.forEach(function (btn) {
                const filter = btn.getAttribute("data-filter");
                if (filter && t.presets[filter]) btn.textContent = t.presets[filter];
            });

            if (uploadTrigger) uploadTrigger.textContent = t.uploadTrigger;
            const frameLabelSpan = document.querySelector(".frame-toggle-label span");
            if (frameLabelSpan) frameLabelSpan.textContent = t.frameLabel;
            if (downloadBtn) downloadBtn.textContent = t.downloadBtn;

            const blocks = document.querySelectorAll("main section.section-block");
            const spotsSec = blocks[0];
            if (spotsSec) {
                const h2 = spotsSec.querySelector(".section-title");
                const sub = spotsSec.querySelector(".section-subtitle");
                if (h2) h2.textContent = t.spotsHeading;
                if (sub) sub.textContent = t.spotsSub;
                const cards = spotsSec.querySelectorAll(".guide-card");
                t.spotsCards.forEach(function (card, i) {
                    if (!cards[i]) return;
                    const cH3 = cards[i].querySelector("h3");
                    const cP = cards[i].querySelector("p");
                    if (cH3) cH3.textContent = card.h3;
                    if (cP) cP.innerHTML = card.p;
                });
            }

            const timelineSec = blocks[1];
            if (timelineSec) {
                const h2 = timelineSec.querySelector(".section-title");
                const sub = timelineSec.querySelector(".section-subtitle");
                if (h2) h2.textContent = t.timelineHeading;
                if (sub) sub.textContent = t.timelineSub;
                timelineSec.querySelectorAll("thead th").forEach(function (th, i) {
                    if (t.timelineHeaders[i]) th.textContent = t.timelineHeaders[i];
                });
                timelineSec.querySelectorAll("tbody tr").forEach(function (trEl, i) {
                    const row = t.timelineRows[i];
                    if (!row) return;
                    const tds = trEl.querySelectorAll("td");
                    if (tds[0]) tds[0].innerHTML = row[0];
                    if (tds[1]) tds[1].textContent = row[1];
                    if (tds[2]) tds[2].innerHTML = row[2];
                });
            }

            if (originalImage) renderProcessedImage();
        }

        window.__memoryApplyLang = applyLanguage;

        const initialLang = pendingLang || getStoredLang();
        pendingLang = null;
        applyLanguage(initialLang);
    });
})();
