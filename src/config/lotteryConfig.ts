export interface FunnyPhoto {
  id: string;
  /** 放入 public/photos/ 嘅相片路徑，例如 '/photos/photo1.jpg'；留空或找不到檔案時會顯示可愛預設搞笑圖 */
  imageUrl?: string;
  /** 相片底下嘅搞笑對白 */
  caption: string;
  /** 預設佔位圖嘅表情 */
  fallbackEmoji: string;
  /** 預設佔位圖嘅背景色 */
  fallbackBg: string;
  /** 相框輕微傾斜角度 */
  tiltDeg: number;
  /** 指向抽獎掣嘅箭咀方向 */
  pointerDirection: 'down-right' | 'down' | 'down-left' | 'up-right' | 'up' | 'up-left';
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

/**
 * 1. 首頁搞笑相片設定
 * 將女朋友嘅搞笑相放入 public/photos/（例如 photo1.jpg ~ photo6.jpg），
 * 就會自動取代預設搞笑插圖！
 */
export const FUNNY_PHOTOS: FunnyPhoto[] = [
  {
    id: 'p1',
    imageUrl: '/photos/photo1.jpg',
    caption: '快啲撳下面個掣啦！',
    fallbackEmoji: '🤪',
    fallbackBg: '#FFE4E6',
    tiltDeg: -6,
    pointerDirection: 'down-right',
  },
  {
    id: 'p2',
    imageUrl: '/photos/photo2.jpg',
    caption: '大獎喺正下面等緊你！',
    fallbackEmoji: '🤩',
    fallbackBg: '#FEF3C7',
    tiltDeg: 2,
    pointerDirection: 'down',
  },
  {
    id: 'p3',
    imageUrl: '/photos/photo3.jpg',
    caption: '唔撳就真係走寶喇～',
    fallbackEmoji: '😜',
    fallbackBg: '#E0E7FF',
    tiltDeg: 5,
    pointerDirection: 'down-left',
  },
  {
    id: 'p4',
    imageUrl: '/photos/photo4.jpg',
    caption: '信我，一定抽到大獎！',
    fallbackEmoji: '🥳',
    fallbackBg: '#DCFCE7',
    tiltDeg: 4,
    pointerDirection: 'up-right',
  },
  {
    id: 'p5',
    imageUrl: '/photos/photo5.jpg',
    caption: '仲睇？快啲撳掣抽獎！',
    fallbackEmoji: '😏',
    fallbackBg: '#FCE7F3',
    tiltDeg: -3,
    pointerDirection: 'up',
  },
  {
    id: 'p6',
    imageUrl: '/photos/photo6.jpg',
    caption: '新年好運爆發啦！！',
    fallbackEmoji: '🥰',
    fallbackBg: '#FFEDD5',
    tiltDeg: -5,
    pointerDirection: 'up-left',
  },
];

/**
 * 2. 小問答比賽題庫（目前為示範題目，之後可以隨時喺呢度改題目同答案！）
 * 規則：只要答錯任何 1 題，完成問答後就會進入「小懲罰兌換券」抽獎（只抽一次）；
 *       全部答啱就可以免懲罰直接抽新年大獎！
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: '【示範題 1】以下邊一樣係男朋友覺得你最可愛嘅時刻？',
    options: ['食嘢食到塊面鼓起晒嗰陣', '賴床唔肯起身嗰陣', '抽獎抽到好興奮嗰陣', '以上全部都係！'],
    correctIndex: 3,
    rightFeedback: '梗係以上全部都係啦！滿分答案～ 💖',
    wrongFeedback: '喂呀！點會得一樣呀，明明係全部都可愛！😈',
  },
  {
    id: 'q2',
    question: '【示範題 2】如果男朋友話「好肚餓」，你最應該點做？',
    options: ['叫佢自己飲水', '即刻同佢一齊搵好嘢食', '笑佢然後自己食零食', '扮聽唔到'],
    correctIndex: 1,
    rightFeedback: '乖女！識得同男朋友一齊搵好嘢食～ 🍜',
    wrongFeedback: '哼！竟然咁對男朋友，記低先！😤',
  },
  {
    id: 'q3',
    question: '【示範題 3】今次新年大抽獎，你覺得邊個最錫你？',
    options: ['隔籬鄰舍', '整呢個網頁俾你玩嘅男朋友', '街邊隻貓', '財神爺'],
    correctIndex: 1,
    rightFeedback: '算你識貨！男朋友錫晒你！🧧✨',
    wrongFeedback: '竟然唔揀男朋友？！等陣準備抽懲罰啦你！🤣',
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
