/*
 * Beginner 1 class practice: sentence-level exercises generated from the
 * "Korean Class Beginner 1" in-class slides (weeks 1-10).
 * Plain JS (no JSX) so it loads before the Babel app and is cached offline.
 * Exposes window.KB1Practice for the Practice tab in index.html.
 */
(function () {
"use strict";

/* ================= Korean helpers ================= */
const isHangul = c => c >= 0xAC00 && c <= 0xD7A3;
function batchim(word) {
  const s = String(word).trim();
  const c = s.charCodeAt(s.length - 1);
  if (!isHangul(c)) return /[0136780lmnLMN]$/.test(s); // digits read 영/일/삼/육/칠/팔/십 etc. end in a consonant
  return (c - 0xAC00) % 28 !== 0;
}
const iGa = w => w + (batchim(w) ? "이" : "가");
const eunNeun = w => w + (batchim(w) ? "은" : "는");
const copula = w => w + (batchim(w) ? "이에요" : "예요");
const subj = w => (w === "저" ? "제가" : w === "누구" ? "누가" : iGa(w));

const SINO = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
function under10k(x) {
  let s = "";
  for (const [u, name] of [[1000, "천"], [100, "백"], [10, "십"]]) {
    const q = Math.floor(x / u) % 10;
    if (q) s += (q === 1 ? "" : SINO[q]) + name;
  }
  return s + SINO[x % 10];
}
function sino(n) {
  if (n === 0) return "영";
  const man = Math.floor(n / 10000), rest = n % 10000, parts = [];
  if (man) parts.push((man === 1 ? "" : under10k(man)) + "만");
  if (rest) parts.push(under10k(rest));
  return parts.join(" ");
}
const NATIVE = ["", "하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉"];
const NATIVE_C = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉"];
const TENS = ["", "열", "스물", "서른", "마흔", "쉰", "예순", "일흔", "여든", "아흔"];
function native(n, counter) {
  const t = Math.floor(n / 10), o = n % 10;
  const tw = t ? (counter && t === 2 && o === 0 ? "스무" : TENS[t]) : "";
  return tw + (o ? (counter ? NATIVE_C : NATIVE)[o] : "");
}
const PHONE_D = ["공", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
const phoneRead = s => s.split("-").map(g => [...g].map(d => PHONE_D[+d]).join("")).join("에 ");
const won = n => "₩" + n.toLocaleString("en-US");
const norm = s => String(s).normalize("NFC").replace(/[\s.?!,~·'"]/g, "").toLowerCase();

/* ================= Course content (from the slides) ================= */
const WEEKS = {
  1: "저는 대학생이에요 · countries, 이에요/예요, 뭐/누구",
  2: "Jobs · N1은/는 N2이에요/예요",
  3: "Action verbs · -아요/어요/해요",
  4: "어디에 가요? · places, N에 가요",
  5: "Yes/no questions, N이/가, phone numbers",
  6: "얼마예요? · prices, N이/가 아니에요",
  7: "Numbers, N이/가 있어요/없어요",
  8: "어디에 있어요? · 앞/뒤/옆…, N의, 그리고",
  9: "N하고",
  10: "몇 개? · native numbers & counters"
};

// [korean, english, week, category, alternate Korean answers]
const VOCAB = [
  ["한국","Korea",1,"country"],["중국","China",1,"country"],["프랑스","France",1,"country"],["브라질","Brazil",1,"country"],
  ["미국","the USA",1,"country"],["케냐","Kenya",1,"country"],["호주","Australia",1,"country"],["베트남","Vietnam",1,"country"],
  ["이탈리아","Italy",1,"country"],["멕시코","Mexico",1,"country"],["영국","the UK",1,"country"],["일본","Japan",1,"country"],
  ["사람","person",1,"person"],["나라","country",1,"misc"],["이름","name",1,"misc"],
  ["가방","bag",1,"object"],["차","tea",1,"food"],["운동화","sneakers",1,"object"],["모자","hat",1,"object"],["우산","umbrella",1,"object"],
  ["물","water",1,"food"],["책","book",1,"object"],["학생","student",1,"job"],["선생님","teacher",1,"job"],
  ["할머니","grandmother",1,"person"],["할아버지","grandfather",1,"person"],["가족","family",1,"person"],
  ["뭐","what",1,"qword"],["누구","who",1,"qword"],["어디","where",1,"qword"],["어느 나라","which country",1,"qword"],
  ["의사","doctor",2,"job"],["회사원","office worker",2,"job"],["요리사","chef",2,"job"],["경찰","police officer",2,"job",["경찰관"]],
  ["배우","actor",2,"job"],["영화배우","movie actor",2,"job"],["가수","singer",2,"job"],["대학생","college student",2,"job"],
  ["운동선수","athlete",2,"job"],["축구 선수","soccer player",2,"job"],["변호사","lawyer",2,"job"],["주부","homemaker",2,"job"],
  ["교수","professor",2,"job"],["간호사","nurse",2,"job"],["대사관 직원","embassy employee",2,"job"],["친구","friend",2,"person"],
  ["저","I (humble)",2,"misc"],["제","my (humble)",2,"misc",["저의"]],["직업","job / occupation",2,"misc"],
  ["몽골","Mongolia",2,"country"],["인도네시아","Indonesia",2,"country"],["필리핀","the Philippines",2,"country"],["태국","Thailand",2,"country"],["러시아","Russia",2,"country"],
  ["집","house / home",4,"place"],["방","room",4,"place"],["학교","school",4,"place"],["교실","classroom",4,"place"],["회사","company",4,"place"],
  ["사무실","office",4,"place"],["화장실","restroom",4,"place"],["식당","restaurant",4,"place"],["카페","café",4,"place"],
  ["옷 가게","clothing store",4,"place"],["과일 가게","fruit store",4,"place"],["신발 가게","shoe store",4,"place"],["가방 가게","bag store",4,"place"],
  ["수영장","swimming pool",4,"place"],["여기","here",4,"misc"],["지금","now",4,"misc"],
  ["한국어","Korean (language)",5,"misc"],["중국어","Chinese (language)",5,"misc"],["커피","coffee",5,"food"],["아침","morning",5,"misc"],
  ["저녁","evening",5,"misc"],["안경","glasses",5,"object"],["오이","cucumber",5,"food"],["비","rain",5,"misc"],["드라마","TV drama",5,"misc"],
  ["기분","mood / feeling",5,"misc"],["숙제","homework",5,"misc"],["밥","rice / meal",5,"food"],["전화번호","phone number",5,"misc"],
  ["병원","hospital",5,"place"],["여자","woman",5,"person"],["남자","man",5,"person"],["누가","who (as subject)",5,"qword"],
  ["빵","bread",6,"food"],["콜라","cola",6,"food"],["카메라","camera",6,"object"],["치약","toothpaste",6,"object"],["주스","juice",6,"food"],
  ["과일","fruit",6,"food"],["원","won (₩)",6,"misc"],["얼마","how much",6,"qword"],["네","yes",6,"misc",["예"]],["아니요","no",6,"misc",["아니오"]],["그럼","then / in that case",6,"misc"],
  ["컴퓨터","computer",7,"object"],["과자","snacks / cookies",7,"food"],["꽃","flower",7,"object"],["핸드폰","cell phone",7,"object",["휴대폰","휴대전화"]],
  ["시계","clock / watch",7,"object"],["지갑","wallet",7,"object"],["필통","pencil case",7,"object"],["침대","bed",7,"furniture"],
  ["의자","chair",7,"furniture"],["소파","sofa",7,"furniture"],["티브이","TV",7,"furniture",["텔레비전","tv"]],["거실","living room",7,"place"],
  ["식탁","dining table",7,"furniture"],["냉장고","refrigerator",7,"furniture"],["탁자","small table",7,"furniture"],["책상","desk",7,"furniture"],
  ["앞","front",8,"loc"],["뒤","back / behind",8,"loc"],["옆","side / next to",8,"loc"],["위","top / on / above",8,"loc"],
  ["아래","bottom / under",8,"loc",["밑"]],["안","inside",8,"loc"],["밖","outside",8,"loc"],["달력","calendar",8,"object"],["창문","window",8,"object"],
  ["차 ","car",8,"object"],["아이","child",8,"person"],["강아지","puppy",8,"animal"],["공","ball",8,"object"],["그리고","and (joins sentences)",8,"misc"],
  ["노트북","laptop",9,"object"],["남동생","younger brother",9,"person"],["어머니","mother",9,"person"],["오빠","older brother (a woman's)",9,"person"],
  ["남자 친구","boyfriend",9,"person"],["우유","milk",9,"food"],["바나나","banana",9,"food"],["딸기","strawberry",9,"food"],["불고기","bulgogi",9,"food"],
  ["비빔밥","bibimbap",9,"food"],["녹차","green tea",9,"food"],["근처","nearby area",9,"misc"],["마트","supermarket",9,"place"],["같이","together",9,"misc"],
  ["열심히","hard / diligently",9,"misc"],["서울","Seoul",9,"place"],["주세요","please give me",9,"misc"],
  ["몇","how many",10,"qword"],["개","(counter) items",10,"counter"],["명","(counter) people",10,"counter"],["마리","(counter) animals",10,"counter"],
  ["잔","(counter) cups",10,"counter"],["병","(counter) bottles",10,"counter"],["권","(counter) books",10,"counter"],["장","(counter) flat things, tickets",10,"counter"],
  ["송이","(counter) flowers",10,"counter"],["살","(counter) years of age",10,"counter"],["고양이","cat",10,"animal"],["장미","rose",10,"object"],
  ["표","ticket",10,"object"],["케이크","cake",10,"food"],["칫솔","toothbrush",10,"object"]
].map(([ko, en, week, cat, alts]) => ({ ko: ko.trim(), en, week, cat, alts: alts || [] }));

// [dictionary form, polite present, english, week]
const VERBS = [
  ["가다","가요","to go",3],["일하다","일해요","to work",3],["만나다","만나요","to meet",3],["먹다","먹어요","to eat",3],
  ["마시다","마셔요","to drink",3],["자다","자요","to sleep",3],["공부하다","공부해요","to study",3],["읽다","읽어요","to read",3],
  ["전화하다","전화해요","to call (on the phone)",3],["운동하다","운동해요","to exercise",3],["쉬다","쉬어요","to rest",3],
  ["이야기하다","이야기해요","to talk",3],["하다","해요","to do",3],["수영하다","수영해요","to swim",4],
  ["샤워하다","샤워해요","to shower",5],["알다","알아요","to know",5],["쓰다","써요","to write / to wear (glasses)",5],
  ["숙제하다","숙제해요","to do homework",5],["좋아하다","좋아해요","to like",5],["보다","봐요","to watch / to see",5],
  ["있다","있어요","to have / to be (somewhere)",5],["좋다","좋아요","to be good",5],["없다","없어요","to not have / to not be there",7],
  ["사다","사요","to buy",9]
].map(([dict, pol, en, week]) => ({ dict, pol, en, week }));

const NAMES = ["마크","마이클","사카","다니엘","환환","리나","지영","알리","사라","케리","아서","마리아","제인","메이","요한","민준","수아","루이","지윤","로라","왕밍","소희","유미","수지","안나"];

const TRANSLATE = [
  ["Who is it? — It's the teacher.","누구예요? 선생님이에요.",1],
  ["What country are you from?","어느 나라 사람이에요?",1],
  ["Michael is American.","마이클 씨는 미국 사람이에요.",1],
  ["What is it? — It's a book.","뭐예요? 책이에요.",1],
  ["I am a student.","저는 학생이에요.",2],
  ["My friend is a doctor.","제 친구는 의사예요.",2],
  ["My name is Jiyoung.","제 이름은 지영이에요.",2],
  ["What are you doing? — I'm reading a book.","뭐 해요? 책 읽어요.",3],
  ["Mei is resting.","메이 씨는 쉬어요.",3],
  ["Where are you going? — I'm going to school.","어디에 가요? 학교에 가요.",4],
  ["Where is this place? — It's the restroom.","여기는 어디예요? 화장실이에요.",4],
  ["I work today. I am going to the office.","저는 오늘 일해요. 사무실에 가요.",4],
  ["What is your phone number?","전화번호가 뭐예요?",5],
  ["Who is sleeping? — The police officer is sleeping.","누가 자요? 경찰이 자요.",5],
  ["Do you like rain?","비 좋아해요?",5],
  ["Do you watch Korean dramas?","한국 드라마 봐요?",5],
  ["Anna is not Korean. She is Japanese.","안나 씨는 한국 사람이 아니에요. 일본 사람이에요.",6],
  ["Is it a hat? — No, it isn't a hat. It's an umbrella.","모자예요? 아니요, 모자가 아니에요. 우산이에요.",6],
  ["How much is the coffee? — It's 2,800 won.","커피가 얼마예요? 이천팔백 원이에요.",6],
  ["Is there a TV in the living room?","거실에 티브이가 있어요?",7],
  ["I don't have a wallet.","지갑이 없어요.",7],
  ["Is there an umbrella in your bag? — Yes, there is.","가방에 우산이 있어요? 네, 있어요.",7],
  ["Where is the computer? — It's on the desk.","컴퓨터가 어디에 있어요? 책상 위에 있어요.",8],
  ["The puppy is behind the car.","강아지가 차 뒤에 있어요.",8],
  ["Where is Mark's bag?","마크 씨의 가방이 어디에 있어요?",8],
  ["What is in the room? — There is a book. And there is a clock.","방에 뭐가 있어요? 책이 있어요. 그리고 시계가 있어요.",8],
  ["There is a bed and a desk in my room.","제 방에 침대하고 책상이 있어요.",9],
  ["Coffee and green tea, please.","커피하고 녹차 주세요.",9],
  ["How much are the toothpaste and toothbrush?","치약하고 칫솔이 얼마예요?",9],
  ["I buy bread and milk at the supermarket.","마트에서 빵하고 우유 사요.",9],
  ["I have two cats. They are on the bed.","고양이가 두 마리 있어요. 침대 위에 있어요.",10],
  ["There are three books.","책이 세 권 있어요.",10],
  ["I am twenty years old.","저는 스무 살이에요.",10],
  ["How many people are there?","몇 명 있어요?",10]
].map(([en, ko, week]) => ({ en, ko, week }));

const PRICES = [["빵",800],["가방",35000],["콜라",1820],["책",13000],["카메라",298000],["치약",2650],["주스",3740],["모자",8000],["운동화",25000],["가방",55000],["과자",1000],["꽃",5000],["안경",32000],["컴퓨터",780000],["핸드폰",450000],["시계",12000],["커피",2800],["빵",2000],["우산",9500],["지갑",41000],["물",600],["필통",4300]];

const COUNTABLE = [
  ["강아지","마리","puppy","puppies"],["고양이","마리","cat","cats"],["친구","명","friend","friends"],["학생","명","student","students"],
  ["선생님","명","teacher","teachers"],["책","권","book","books"],["커피","잔","cup of coffee","cups of coffee"],["주스","잔","glass of juice","glasses of juice"],
  ["녹차","잔","cup of green tea","cups of green tea"],["콜라","병","bottle of cola","bottles of cola"],["물","병","bottle of water","bottles of water"],
  ["표","장","ticket","tickets"],["장미","송이","rose","roses"],["꽃","송이","flower","flowers"],["의자","개","chair","chairs"],
  ["가방","개","bag","bags"],["모자","개","hat","hats"],["케이크","개","cake","cakes"],["사과","개","apple","apples"]
];

const LOCS = [["앞","in front of"],["뒤","behind"],["옆","next to"],["위","on"],["아래","under"],["안","inside"],["밖","outside"]];
// small things you can carry around (for "in my bag" style sentences)
const PORTABLE = ["책","핸드폰","지갑","안경","우산","필통","모자","카메라","노트북","치약","칫솔","시계","공","꽃","과자"];
// big reference objects for location sentences; true = you can be inside/outside it
const ANCHORS = [["책상",0],["의자",0],["침대",0],["소파",0],["식탁",0],["탁자",0],["냉장고",1],["가방",1],["차 ",1],["집",1],["학교",1],["컴퓨터",0],["티브이",0],["창문",0]];
// verbs that make a complete sentence with no object
const SOLO = ["가다","일하다","자다","공부하다","전화하다","운동하다","쉬다","이야기하다","수영하다","샤워하다","숙제하다","먹다","마시다","읽다"];

/* ================= RNG ================= */
let rand = Math.random;
function seeded(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pick = arr => arr[Math.floor(rand() * arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const between = (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const enShort = v => v.en.split(" / ")[0].replace(/^the /, "");

/* context passed to generators */
function ctx(sel) {
  const max = Math.max(...sel);
  const known = VOCAB.filter(v => v.week <= max);
  const verbs = VERBS.filter(v => v.week <= max);
  const of = (...cats) => known.filter(v => cats.includes(v.cat));
  return { sel, max, known, verbs, of, has: w => max >= w };
}
const person = c => {
  const pool = [...NAMES.map(n => n + " 씨"), ...c.of("job").map(v => v.ko)];
  return pick(pool);
};

/* ================= Exercise generators ================= */
// item: { key, prompt (html), answers [], show (string), mc?: {options, correct}, self?: true }
const GENS = [
  { id: "en2ko", week: 0, title: "한국어로 쓰세요.", en: "Write the Korean word.",
    make(c) {
      const pool = VOCAB.filter(v => c.sel.includes(v.week) && v.cat !== "counter").map(v => ({ ko: v.ko, en: v.en, alts: v.alts }))
        .concat(VERBS.filter(v => c.sel.includes(v.week)).map(v => ({ ko: v.dict, en: v.en, alts: [] })));
      if (!pool.length) return null;
      const v = pick(pool);
      return { key: v.ko, prompt: `<span class="en">${esc(v.en)}</span>`, answers: [v.ko, ...v.alts], show: v.ko };
    } },
  { id: "ko2en", week: 0, title: "알맞은 뜻을 고르세요.", en: "Choose the meaning.",
    make(c) {
      const pool = VOCAB.filter(v => c.sel.includes(v.week));
      if (pool.length < 2) return null;
      const v = pick(pool);
      const same = VOCAB.filter(x => x.cat === v.cat && x.en !== v.en && x.ko !== v.ko);
      const other = VOCAB.filter(x => x.en !== v.en && x.ko !== v.ko);
      const distract = shuffle(same.length >= 3 ? same : other).slice(0, 3).map(x => x.en);
      const options = shuffle([v.en, ...distract]);
      return { key: v.ko + v.en, prompt: `<span lang="ko">${esc(v.ko)}</span>`, mc: { options, correct: v.en }, show: v.en };
    } },
  { id: "copula", week: 1, title: "‘이에요/예요’를 붙여서 쓰세요.", en: "Add 이에요 or 예요.",
    pattern: "<b>N + 이에요</b> after a final consonant (책이에요) · <b>N + 예요</b> after a vowel (모자예요)",
    make(c) {
      const pool = c.of("object", "job", "person", "food", "place", "furniture").map(v => v.ko)
        .concat(c.of("country").map(v => v.ko + " 사람"));
      const w = pick(pool);
      return { key: w, prompt: `${esc(w)} → ＿＿＿`, answers: [copula(w)], show: copula(w) };
    } },
  { id: "topic", week: 2, title: "<보기>와 같이 문장을 만드세요.", en: "Make a sentence: N1은/는 N2이에요/예요.",
    pattern: "<b>저 / 요리사</b> → 저는 요리사예요. · 받침 O → 은 / 이에요, 받침 X → 는 / 예요",
    make(c) {
      const who = pick(["저", "이 사람", "제 친구", "선생님", ...NAMES.slice(0, 14).map(n => n + " 씨")]);
      const what = rand() < .6 ? pick(c.of("job").filter(v => v.ko !== who)).ko : pick(c.of("country")).ko + " 사람";
      const s = `${eunNeun(who)} ${copula(what)}`;
      return { key: who + what, prompt: `${esc(who)} / ${esc(what)}`, answers: [s], show: s + "." };
    } },
  { id: "conj", week: 3, title: "‘-아요/어요/해요’로 바꾸세요.", en: "Change to the polite present form.",
    pattern: "<b>ㅏ/ㅗ → 아요</b> (가다 → 가요) · <b>other → 어요</b> (먹다 → 먹어요) · <b>하다 → 해요</b>",
    make(c) {
      const v = pick(c.verbs);
      return { key: v.dict, prompt: `${esc(v.dict)} <span class="en">(${esc(v.en)})</span> → ＿＿＿`, answers: [v.pol], show: v.pol };
    } },
  { id: "doing", week: 3, title: "뭐 해요? 대답하세요.", en: "Answer what the person is doing.",
    pattern: "가: 마크 씨는 뭐 해요? · 나: <b>마크 씨는 가요.</b>",
    make(c) {
      const who = person(c);
      const v = pick(c.verbs.filter(x => SOLO.includes(x.dict)));
      const full = `${eunNeun(who)} ${v.pol}`;
      return { key: who + v.dict, prompt: `가: ${esc(eunNeun(who))} 뭐 해요? <span class="tag">${esc(v.dict)}</span>`, answers: [full, v.pol], show: full + "." };
    } },
  { id: "here", week: 4, title: "여기는 어디예요?", en: "Say what place this is.",
    pattern: "가: 여기는 어디예요? · 나: <b>N이에요/예요.</b>",
    make(c) {
      const p = pick(c.of("place"));
      return { key: p.ko, prompt: `가: 여기는 어디예요? <span class="en">(${esc(enShort(p))})</span>`, answers: [copula(p.ko), "여기는 " + copula(p.ko)], show: copula(p.ko) + "." };
    } },
  { id: "go", week: 4, title: "<보기>와 같이 문장을 만드세요.", en: "Who goes where? N1은/는 N2에 가요.",
    pattern: "<b>경찰 / 식당</b> → 경찰은 식당에 가요.",
    make(c) {
      const who = pick(["저", ...c.of("job").map(v => v.ko), ...NAMES.slice(10, 22).map(n => n + " 씨")]);
      const p = pick(c.of("place")).ko;
      const s = `${eunNeun(who)} ${p}에 가요`;
      return { key: who + p, prompt: `${esc(who)} / ${esc(p)}`, answers: [s, `${subj(who)} ${p}에 가요`], show: s + "." };
    } },
  { id: "yesno", week: 5, title: "질문을 만드세요.", en: "Turn it into a yes/no question.",
    pattern: "<b>커피 마시다</b> → 커피 마셔요? (same form, rising tone)",
    make(c) {
      const list = [["한국어","공부하다"],["커피","마시다"],["아침에","샤워하다"],["중국어","알다"],["안경","쓰다"],["","운동하다"],["저녁에","숙제하다"],
        ["오이","먹다"],["비","좋아하다"],["한국 드라마","보다"],["한국 친구","있다"],["기분이","좋다"],["책","읽다"],["친구","만나다"],["밥","먹다"],["주스","마시다"]];
      const [n, d] = pick(list);
      const v = VERBS.find(x => x.dict === d);
      const q = (n ? n + " " : "") + v.pol + "?";
      return { key: n + d, prompt: `${esc((n ? n + " " : "") + d)}`, answers: [q], show: q };
    } },
  { id: "subject", week: 5, title: "누가 해요? 대답하세요.", en: "Answer with N이/가.",
    pattern: "가: 누가 공부해요? · 나: <b>학생이 공부해요.</b> (받침 O → 이, 받침 X → 가)",
    make(c) {
      const who = pick([...c.of("job").map(v => v.ko), "여자", "남자", "친구", ...NAMES.slice(0, 10).map(n => n + " 씨")]);
      const v = pick(c.verbs.filter(x => SOLO.includes(x.dict)));
      const s = `${iGa(who)} ${v.pol}`;
      return { key: who + v.dict, prompt: `가: 누가 ${esc(v.pol)}? <span class="tag">${esc(who)}</span>`, answers: [s], show: s + "." };
    } },
  { id: "phone", week: 5, title: "전화번호를 한국어로 쓰세요.", en: "Write the phone number the way you'd say it.",
    pattern: "Read each digit with Sino-Korean numbers · 0 = <b>공</b> · the dash = <b>에</b> → 473-2481: 사칠삼에 이사팔일",
    make(c) {
      const d = n => Array.from({ length: n }, () => between(0, 9)).join("");
      const num = rand() < .4 ? `010-${d(4)}-${d(4)}` : `${between(2, 9)}${d(2)}-${d(4)}`;
      const place = pick(["세종학당", "병원", "집", "회사", "학교", "식당", "카페"].filter(p => c.max >= 4 || ["세종학당","집"].includes(p)));
      return { key: num, prompt: `${esc(place)} 전화번호: <span class="tag">${num}</span>`, answers: [phoneRead(num), phoneRead(num) + "이에요"], show: phoneRead(num) };
    } },
  { id: "neg", week: 6, title: "아니에요로 대답하세요.", en: "Say no, then say what it really is.",
    pattern: "가: 모자예요? · 나: <b>아니요, 모자가 아니에요. 우산이에요.</b>",
    make(c) {
      const pool = c.of("object", "job", "food", "place", "furniture");
      const a = pick(pool), b = pick(pool.filter(x => x.cat === a.cat && x.ko !== a.ko).concat(pool.filter(x => x.ko !== a.ko)).slice(0, 8));
      const s = `아니요, ${iGa(a.ko)} 아니에요. ${copula(b.ko)}`;
      return { key: a.ko, prompt: `가: ${esc(copula(a.ko))}? <span class="x">✗</span> <span class="tag">${esc(b.ko)}</span>`, answers: [s, `아니요 ${iGa(a.ko)} 아니에요 ${copula(b.ko)}`], show: s + "." };
    } },
  { id: "price", week: 6, title: "얼마예요? 한글로 대답하세요.", en: "Say the price in Hangul.",
    pattern: "가: 빵이 얼마예요? · 나: <b>팔백 원이에요.</b> (1,000 = 천, 10,000 = 만, no 일 in front)",
    make(c) {
      let item, price;
      if (rand() < .55) [item, price] = pick(PRICES);
      else { item = pick(PRICES)[0]; price = pick([between(1, 99) * 100, between(1, 99) * 1000, between(11, 99) * 50]); }
      const s = `${sino(price)} 원이에요`;
      return { key: item + price, prompt: `가: ${esc(iGa(item))} 얼마예요? <span class="tag">${won(price)}</span>`, answers: [s], show: s + "." };
    } },
  { id: "sino", week: 7, title: "숫자를 읽고 쓰세요.", en: "Write the number in Hangul (Sino-Korean).",
    pattern: "39 → 삼십구 · 748 → 칠백사십팔 · 76,325 → 칠만 육천삼백이십오",
    make() {
      const n = pick([between(11, 99), between(101, 999), between(1001, 9999), between(10001, 99999), between(100001, 999999)]);
      return { key: n, prompt: `<span class="tag">${n.toLocaleString("en-US")}</span>`, answers: [sino(n)], show: sino(n) };
    } },
  { id: "exist", week: 7, title: "있어요/없어요", en: "Make the question, or answer it.",
    pattern: "가: <b>N1이/가 N2에 있어요?</b> · 나: 네, (N2에) 있어요. / 아니요, (N2에) 없어요.",
    make(c) {
      const where = pick(["방", "가방", "거실", "교실", "사무실", "집", "회사"]);
      const thing = pick(c.known.filter(v => where === "가방" ? PORTABLE.includes(v.ko) : (PORTABLE.includes(v.ko) || v.cat === "furniture"))).ko;
      if (rand() < .5) {
        const q = `${iGa(thing)} ${where}에 있어요?`;
        return { key: "q" + thing + where, prompt: `질문 · question: ${esc(thing)} / ${esc(where)}`, answers: [q], show: q };
      }
      const yes = rand() < .5;
      const s = yes ? "네, 있어요" : "아니요, 없어요";
      return { key: "a" + thing + where, prompt: `가: ${esc(where)}에 ${esc(iGa(thing))} 있어요? <span class="${yes ? "o" : "x"}">${yes ? "✓" : "✗"}</span>`,
        answers: [s, yes ? `네, ${where}에 있어요` : `아니요, ${where}에 없어요`], show: s + "." };
    } },
  { id: "loc", week: 8, title: "어디에 있어요? 한국어로 쓰세요.", en: "Write where it is: 앞 · 뒤 · 옆 · 위 · 아래 · 안 · 밖",
    pattern: "<b>N1이/가 N2 [위치]에 있어요.</b> → 남자가 차 안에 있어요.",
    make(c) {
      const known = new Map(c.known.map(v => [v.ko + (v.en === "car" ? " " : ""), v]));
      const things = c.known.filter(v => PORTABLE.includes(v.ko) || ["강아지","고양이","아이","남자","여자"].includes(v.ko));
      const t = pick(things);
      const alive = ["animal", "person"].includes(t.cat);
      const [ak, container] = pick(ANCHORS.filter(([k]) => known.has(k) && k !== t.ko));
      const p = known.get(ak);
      const building = ["집", "학교"].includes(p.ko);
      const [l, le] = pick(LOCS.filter(([x]) => (container || !["안","밖"].includes(x)) && !(alive && x === "위") && !(building && ["위","아래"].includes(x))));
      const s = `${iGa(t.ko)} ${p.ko} ${l}에 있어요`;
      return { key: t.ko + p.ko + l, prompt: `<span class="en">The ${esc(enShort(t))} is ${le} the ${esc(enShort(p))}.</span>`,
        answers: [s, `${eunNeun(t.ko)} ${p.ko} ${l}에 있어요`], show: s + "." };
    } },
  { id: "what", week: 8, title: "뭐가 있어요? ‘그리고’로 대답하세요.", en: "Answer with two sentences joined by 그리고.",
    pattern: "가: 방에 뭐가 있어요? · 나: <b>책이 있어요. 그리고 창문이 있어요.</b>",
    make(c) {
      const where = pick(["방", "가방", "책상 위", "거실", "교실"]);
      const small = ["가방", "책상 위"].includes(where);
      const items = shuffle(c.known.filter(v => small ? PORTABLE.includes(v.ko) : (PORTABLE.includes(v.ko) || v.cat === "furniture"))).slice(0, 2).map(v => v.ko);
      const s = `${iGa(items[0])} 있어요. 그리고 ${iGa(items[1])} 있어요`;
      return { key: where + items.join(), prompt: `가: ${esc(where)}에 뭐가 있어요? <span class="tag">${esc(items[0])}</span> <span class="tag">${esc(items[1])}</span>`, answers: [s], show: s + "." };
    } },
  { id: "poss", week: 8, title: "‘의’를 써서 쓰세요.", en: "Say whose it is with 의.",
    pattern: "<b>N1의 N2</b> → 마크 씨의 가방 · my = <b>제</b> (저의)",
    make(c) {
      const thing = pick(c.of("object").filter(v => v.ko !== "차").map(v => v).concat([{ ko: "집", en: "house" }, { ko: "이름", en: "name" }, { ko: "친구", en: "friend" }]));
      const r = rand();
      if (r < .25) return { key: "my" + thing.ko, prompt: `<span class="en">my ${esc(enShort(thing))}</span>`, answers: [`제 ${thing.ko}`, `저의 ${thing.ko}`], show: `제 ${thing.ko}` };
      if (r < .4) return { key: "t" + thing.ko, prompt: `<span class="en">the teacher's ${esc(enShort(thing))}</span>`, answers: [`선생님의 ${thing.ko}`, `선생님 ${thing.ko}`], show: `선생님의 ${thing.ko}` };
      const n = pick(NAMES), roman = { 마크: "Mark", 마이클: "Michael", 사카: "Saka", 다니엘: "Daniel", 리나: "Lina", 지영: "Jiyoung", 사라: "Sarah", 메이: "Mei", 로라: "Laura", 안나: "Anna", 수지: "Suji", 유미: "Yumi", 민준: "Minjun", 제인: "Jane" }[n];
      if (!roman) return { key: "m" + thing.ko, prompt: `<span class="en">Mark's ${esc(enShort(thing))}</span>`, answers: [`마크 씨의 ${thing.ko}`, `마크 씨 ${thing.ko}`], show: `마크 씨의 ${thing.ko}` };
      return { key: n + thing.ko, prompt: `<span class="en">${roman}'s ${esc(enShort(thing))}</span>`, answers: [`${n} 씨의 ${thing.ko}`, `${n} 씨 ${thing.ko}`, `${n}의 ${thing.ko}`], show: `${n} 씨의 ${thing.ko}` };
    } },
  { id: "hago", week: 9, title: "‘하고’로 문장을 완성하세요.", en: "Join the two nouns with 하고 and finish the sentence.",
    pattern: "<b>N1하고 N2</b> → 커피하고 녹차 주세요. · the particle goes on the last noun only: 핸드폰하고 지갑<b>이</b> 있어요.",
    make(c) {
      const t = pick([
        { frame: "가방에 ＿＿ 있어요.", cats: ["object", "food"], only: PORTABLE, part: true, pre: "가방에 ", post: " 있어요" },
        { frame: "제 방에 ＿＿ 있어요.", cats: ["furniture"], part: true, pre: "제 방에 ", post: " 있어요" },
        { frame: "＿＿ 주세요.", cats: ["food"], part: false, pre: "", post: " 주세요" },
        { frame: "마트에서 ＿＿ 사요.", cats: ["food"], part: false, pre: "마트에서 ", post: " 사요" },
        { frame: "집에 ＿＿ 있어요.", cats: ["person"], part: true, pre: "집에 ", post: " 있어요" }
      ]);
      const pool = c.of(...t.cats).filter(v => !["사람","가족","차"].includes(v.ko) && (!t.only || t.only.includes(v.ko)));
      const [a, b] = shuffle(pool).slice(0, 2).map(v => v.ko);
      if (!b) return null;
      const blank = `${a}하고 ${t.part ? iGa(b) : b}`;
      const full = t.pre + blank + t.post;
      return { key: t.frame + a + b, prompt: `${esc(t.frame)} <span class="tag">${esc(a)} / ${esc(b)}</span>`, answers: [full, blank], show: full + "." };
    } },
  { id: "count", week: 10, title: "몇 개예요? 고유어 숫자로 쓰세요.", en: "Count with native Korean numbers and the right counter.",
    pattern: "하나→<b>한</b>, 둘→<b>두</b>, 셋→<b>세</b>, 넷→<b>네</b>, 스물→<b>스무</b> before a counter · 강아지 세 마리, 책 다섯 권",
    make() {
      if (rand() < .18) {
        const n = between(15, 49);
        const s = `${native(n, true)} 살`;
        return { key: "age" + n, prompt: `<span class="en">${n} years old</span>`, answers: [s, `${s}이에요`, `저는 ${s}이에요`], show: s };
      }
      const [noun, ctr, sg, pl] = pick(COUNTABLE);
      const n = rand() < .75 ? between(1, 10) : between(11, 20);
      const s = `${noun} ${native(n, true)} ${ctr}`;
      return { key: noun + n, prompt: `<span class="en">${n} ${n === 1 ? sg : pl}</span>`, answers: [s, `${iGa(noun)} ${native(n, true)} ${ctr} 있어요`], show: s };
    } },
  { id: "trans", week: 0, title: "한국어로 번역하세요.", en: "Translate into Korean, then compare with the model answer.",
    make(c) {
      let pool = TRANSLATE.filter(t => c.sel.includes(t.week));
      if (!pool.length) pool = TRANSLATE.filter(t => t.week <= c.max);
      const t = pick(pool);
      return { key: t.en, prompt: `<span class="en">${esc(t.en)}</span>`, answers: [t.ko], show: t.ko, self: true };
    } }
];
const GEN_LABEL = { en2ko: "Vocabulary → Korean", ko2en: "Vocabulary meaning", copula: "이에요 / 예요", topic: "N은/는 N이에요", conj: "Verb -아요/어요", doing: "뭐 해요?", here: "여기는 어디예요?", go: "N에 가요", yesno: "Yes/no questions", subject: "N이/가 (누가?)", phone: "Phone numbers", neg: "N이/가 아니에요", price: "Prices 얼마예요?", sino: "Sino-Korean numbers", exist: "있어요 / 없어요", loc: "Location words", what: "뭐가 있어요? 그리고", poss: "N의 (possessive)", hago: "N하고", count: "Native numbers + counters", trans: "Translation" };


/* ================= Building a practice set ================= */
function buildItems(weeks, offTypes, total, seed) {
  rand = seeded(seed);
  const sel = [...weeks].sort((a, b) => a - b);
  const types = GENS.filter(g => (g.week === 0 || weeks.has(g.week)) && !offTypes.has(g.id));
  if (!sel.length || !types.length) return [];
  const c = ctx(sel);
  const k = Math.min(types.length, Math.max(1, Math.ceil(total / 4)));
  const picked = shuffle(types).slice(0, k);
  const chosen = GENS.filter(g => picked.includes(g));
  const per = Math.ceil(total / chosen.length);
  const out = [];
  for (const g of chosen) {
    const seen = new Set();
    let n = 0;
    for (let t = 0; n < per && t < per * 25; t++) {
      let it = null;
      try { it = g.make(c); } catch (e) { it = null; }
      if (!it || seen.has(it.key)) continue;
      seen.add(it.key); out.push({ gid: g.id, it }); n++;
    }
  }
  // trim from the largest groups so every chosen type keeps some questions
  while (out.length > total) {
    const counts = {};
    out.forEach(x => counts[x.gid] = (counts[x.gid] || 0) + 1);
    const big = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    let last = -1; out.forEach((x, i) => { if (x.gid === big) last = i; });
    out.splice(last, 1);
  }
  return out;
}
const isRight = (it, given) => { const v = norm(given); return v.length > 0 && it.answers.some(a => norm(a) === v); };

window.KB1Practice = { WEEKS, GENS, GEN_LABEL, buildItems, isRight, shuffle: arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, sino, native, phoneRead };
})();
