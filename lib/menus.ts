export type Score = 1 | 2 | 3 | 4 | 5;

export type Menu = {
  id: string;
  name: string;
  ingredients: string[];
  timeMinutes: number;
  cheapness: Score;
  fullness: Score;
  kidFriendly: Score;
  note: string;
};

export const menus: Menu[] = [
  {
    id: 'yakisoba',
    name: '焼きそば',
    ingredients: ['焼きそば麺', '豚こま', 'キャベツ', 'もやし', 'にんじん', 'ソース'],
    timeMinutes: 20,
    cheapness: 5,
    fullness: 5,
    kidFriendly: 5,
    note: 'ホットプレートでも作りやすい定番昼ごはん。',
  },
  {
    id: 'fried-rice',
    name: 'チャーハン',
    ingredients: ['ご飯', '卵', 'ねぎ', 'ハム', '玉ねぎ', 'しょうゆ'],
    timeMinutes: 18,
    cheapness: 5,
    fullness: 4,
    kidFriendly: 5,
    note: '残りご飯と卵で一気に作れる腹持ちメニュー。',
  },
  {
    id: 'tuna-mayo-onigiri-miso',
    name: 'ツナマヨおにぎり＋味噌汁',
    ingredients: ['ご飯', 'ツナ缶', 'マヨネーズ', 'のり', '味噌', '豆腐', 'わかめ'],
    timeMinutes: 25,
    cheapness: 5,
    fullness: 4,
    kidFriendly: 5,
    note: '小さい子にも取り分けやすく、買い足し少なめ。',
  },
  {
    id: 'somen-onigiri',
    name: 'そうめん＋おにぎり',
    ingredients: ['そうめん', 'めんつゆ', 'ご飯', 'のり', 'ツナ缶', 'きゅうり'],
    timeMinutes: 20,
    cheapness: 5,
    fullness: 4,
    kidFriendly: 4,
    note: '暑い日の土曜昼にすぐ出せる組み合わせ。',
  },
  {
    id: 'niku-udon',
    name: '肉うどん',
    ingredients: ['うどん', '牛こま', '玉ねぎ', 'めんつゆ', 'ねぎ'],
    timeMinutes: 25,
    cheapness: 3,
    fullness: 5,
    kidFriendly: 4,
    note: '汁物で満足感があり、幼児にも麺を短くして出せます。',
  },
  {
    id: 'oyakodon',
    name: '親子丼',
    ingredients: ['ご飯', '鶏もも肉', '卵', '玉ねぎ', 'めんつゆ'],
    timeMinutes: 25,
    cheapness: 4,
    fullness: 5,
    kidFriendly: 5,
    note: '甘めの味付けで子供人気が高い丼。',
  },
  {
    id: 'butadon',
    name: '豚丼',
    ingredients: ['ご飯', '豚こま', '玉ねぎ', 'しょうゆ', '砂糖'],
    timeMinutes: 20,
    cheapness: 4,
    fullness: 5,
    kidFriendly: 5,
    note: '安い豚こまで家族分を作りやすいガッツリ丼。',
  },
  {
    id: 'omurice',
    name: 'オムライス',
    ingredients: ['ご飯', '卵', '鶏もも肉', '玉ねぎ', 'ケチャップ'],
    timeMinutes: 30,
    cheapness: 4,
    fullness: 5,
    kidFriendly: 5,
    note: 'ケチャップ味で子供向け度が高い休日メニュー。',
  },
  {
    id: 'curry-udon',
    name: 'カレーうどん',
    ingredients: ['うどん', 'カレールー', '豚こま', '玉ねぎ', 'めんつゆ'],
    timeMinutes: 25,
    cheapness: 4,
    fullness: 5,
    kidFriendly: 4,
    note: '冷凍うどんとルーがあれば短時間で満腹。',
  },
  {
    id: 'egg-don',
    name: '卵とじ丼',
    ingredients: ['ご飯', '卵', '玉ねぎ', 'めんつゆ', 'ねぎ'],
    timeMinutes: 15,
    cheapness: 5,
    fullness: 4,
    kidFriendly: 4,
    note: '肉なしでも作れる節約スピード丼。',
  },
  {
    id: 'soboro-don',
    name: 'そぼろ丼',
    ingredients: ['ご飯', 'ひき肉', '卵', 'しょうゆ', '砂糖', '枝豆'],
    timeMinutes: 25,
    cheapness: 4,
    fullness: 5,
    kidFriendly: 5,
    note: '甘辛そぼろで食べやすく、お弁当風で楽しい。',
  },
  {
    id: 'yaki-udon',
    name: '焼きうどん',
    ingredients: ['うどん', '豚こま', 'キャベツ', 'にんじん', 'めんつゆ', 'かつお節'],
    timeMinutes: 20,
    cheapness: 5,
    fullness: 5,
    kidFriendly: 5,
    note: '冷凍うどんでも作れる、安くて腹持ちのよい一皿。',
  },
];
