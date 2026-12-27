export interface FunnyPhoto {
  id: string;
  /** 放入 public/photos/ 嘅相片路徑 */
  imageUrl: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  /** 正確答案嘅 index（由 0 開始） */
  correctIndex: number;
  /** 答啱時嘅搞笑讚美 */
  rightFeedback: string;
  /** 答錯時嘅搞笑吐槽 */
  wrongFeedback: string;
}

export interface WheelSlice {
  id: string;
  label: string;
  shortLabel: string;
  emoji: string;
  /** 視覺上佔據嘅角度權重（總和會自動按比例換算成 360°） */
  visualWeight: number;
  /** 轉盤扇形顏色 */
  color: string;
  /** 文字顏色 */
  textColor: string;
  /** 是否容許真正被抽中（false = 永遠唔會中！） */
  canWin: boolean;
  /** 中獎後嘅詳細介紹 / 兌換說明 */
  description: string;
  /** 獎品標籤 */
  badge?: string;
}

/** 每條問答題嘅限時（秒） */
export const QUIZ_TIME_LIMIT_SECONDS = 15;

/**
 * 1. 首頁搞笑相片清單（全部 14 張 WebP 輕量加速版，共約 308KB，原圖保留喺 public/photos/）
 */
export const FUNNY_PHOTOS: FunnyPhoto[] = [
  { id: 'img-0068', imageUrl: '/photos-web/IMG_0068.webp' },
  { id: 'img-0266', imageUrl: '/photos-web/IMG_0266.webp' },
  { id: 'img-0414', imageUrl: '/photos-web/IMG_0414.webp' },
  { id: 'img-1059', imageUrl: '/photos-web/IMG_1059.webp' },
  { id: 'img-1388', imageUrl: '/photos-web/IMG_1388.webp' },
  { id: 'img-1549', imageUrl: '/photos-web/IMG_1549.webp' },
  { id: 'img-1598', imageUrl: '/photos-web/IMG_1598.webp' },
  { id: 'img-4941', imageUrl: '/photos-web/IMG_4941.webp' },
  { id: 'img-5427', imageUrl: '/photos-web/IMG_5427.webp' },
  { id: 'img-5523', imageUrl: '/photos-web/IMG_5523.webp' },
  { id: 'img-6965', imageUrl: '/photos-web/IMG_6965.webp' },
  { id: 'img-7589', imageUrl: '/photos-web/IMG_7589.webp' },
  { id: 'img-8513', imageUrl: '/photos-web/IMG_8513.webp' },
  { id: 'img-9437', imageUrl: '/photos-web/IMG_9437.webp' },
];

/**
 * 2. 小問答比賽題庫（每題限時 15 秒，超時未答自動當錯並跳去下一題）
 * 規則：只要答錯任何 1 題，完成問答後就會進入「小懲罰兌換券」抽獎（只抽一次）；
 *       全部答啱就可以免懲罰直接抽新年大獎！
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: '你寶寶去歐洲 trip 最喜歡嘅城市係邊一個？',
    options: ['巴黎', '佛羅倫薩', '羅馬', 'Strasburg'],
    correctIndex: 1,
    rightFeedback: '答啱咗！就係佛羅倫薩！好記性～ 💖',
    wrongFeedback: '錯咗呀！正確答案係 B. 佛羅倫薩！😈',
  },
  {
    id: 'q2',
    question: '你今年生日收到嘅禮物係乜嘢？',
    options: ['頸鏈', '包包', '銀包', '外套'],
    correctIndex: 2,
    rightFeedback: '無錯！係靚靚銀包！滿分記憶力～ 👛✨',
    wrongFeedback: '喂呀！今年生日禮物都唔記得？係 C. 銀包呀！😤',
  },
  {
    id: 'q3',
    question: '你高啲定係王子俞高啲？',
    options: ['你高啲', '王子俞高啲', '一樣高'],
    correctIndex: 1,
    rightFeedback: '算你誠實！梗係王子俞高啲啦哈哈哈哈！🤣',
    wrongFeedback: '喂！唔好呃自己啦！明明係 B. 王子俞高啲！😈',
  },
];

/**
 * 3. 小懲罰兌換券轉盤（只抽一次，無論答錯幾多題都只抽一個）
 */
export const PENALTY_SLICES: WheelSlice[] = [
  {
    id: 'penalty-shower',
    label: '立即沖涼兌換券',
    shortLabel: '立即沖涼券',
    emoji: '🚿',
    visualWeight: 120,
    color: '#6366F1',
    textColor: '#FFFFFF',
    canWin: true,
    badge: '懲罰兌換券',
    description: '男朋友將來隨時可以出示呢張兌換券，要求你「立即去沖涼」，唔准拖、唔准碌手機！',
  },
  {
    id: 'penalty-wakeup',
    label: '早上唔准賴床兌換券',
    shortLabel: '唔准賴床券',
    emoji: '⏰',
    visualWeight: 120,
    color: '#F59E0B',
    textColor: '#1F2937',
    canWin: true,
    badge: '懲罰兌換券',
    description: '男朋友將來隨時可以出示呢張兌換券，要求你朝早「唔准賴床，立即起身」，即刻彈起身！',
  },
  {
    id: 'penalty-brush',
    label: '立即去刷牙兌換券',
    shortLabel: '立即刷牙券',
    emoji: '🪥',
    visualWeight: 120,
    color: '#EC4899',
    textColor: '#FFFFFF',
    canWin: true,
    badge: '懲罰兌換券',
    description: '男朋友將來隨時可以出示呢張兌換券，要求你「立即去刷牙」，乖乖聽話唔准偷懶！',
  },
];

/**
 * 4. 終極新年大獎轉盤
 * - 「沒有中獎」視覺上佔據最大面積（165° / 360°，接近一半！）
 * - 但後台設定 canWin: false，保證 100% 絕對唔會抽到「沒有中獎」！
 */
export const GRAND_PRIZE_SLICES: WheelSlice[] = [
  {
    id: 'no-prize',
    label: '沒有中獎',
    shortLabel: '沒有中獎',
    emoji: '😭',
    visualWeight: 165, // 視覺上佔最大部分！
    color: '#64748B',
    textColor: '#F8FAFC',
    canWin: false, // 後台鎖死：永遠唔會抽中！
    description: '（此選項已由男朋友喺後台悄悄封印，永遠唔會抽中！）',
  },
  {
    id: 'levis-jeans',
    label: "Levi's 牛仔褲",
    shortLabel: "Levi's 牛仔褲",
    emoji: '👖',
    visualWeight: 40,
    color: '#E63946',
    textColor: '#FFFFFF',
    canWin: true,
    badge: '特等大獎',
    description: "恭喜抽中大獎！男朋友送你一條全新 Levi's 牛仔褲，款式尺碼任你去門市試到啱為止！",
  },
  {
    id: 'new-year-cake',
    label: '新年蛋糕',
    shortLabel: '新年蛋糕',
    emoji: '🎂',
    visualWeight: 40,
    color: '#F59E0B',
    textColor: '#451A03',
    canWin: true,
    badge: '甜蜜大獎',
    description: '恭喜抽中新年蛋糕一個！由你話事揀邊間餅店、邊款口味，一齊甜甜蜜蜜過新年！',
  },
  {
    id: 'meltykiss',
    label: 'Meltykiss 巧克力',
    shortLabel: 'Meltykiss',
    emoji: '🍫',
    visualWeight: 40,
    color: '#8B5CF6',
    textColor: '#FFFFFF',
    canWin: true,
    badge: '限定滋味獎',
    description: '恭喜抽中冬季限定 Meltykiss 巧克力！入口即溶，同你一樣咁甜～',
  },
  {
    id: 'dress',
    label: '一條裙子',
    shortLabel: '一條裙子',
    emoji: '👗',
    visualWeight: 40,
    color: '#EC4899',
    textColor: '#FFFFFF',
    canWin: true,
    badge: '扮靚大獎',
    description: '恭喜抽中靚裙一條！新年著新衫，去邊度買、揀邊條都由你做主，男朋友負責埋單！',
  },
  {
    id: 'pick-two',
    label: '任選兩項大獎',
    shortLabel: '任選兩項！',
    emoji: '👑',
    visualWeight: 35,
    color: '#FACC15',
    textColor: '#713F12',
    canWin: true,
    badge: '終極神運大獎',
    description: "OMG！！終極大獎降臨！你可以喺 Levi's 牛仔褲、新年蛋糕、Meltykiss 巧克力、一條裙子入面「任選兩項」！",
  },
];
