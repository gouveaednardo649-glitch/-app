import { RehabTask } from '../types';

export const EXERCISE_LIBRARY: Omit<RehabTask, 'scheduledTime' | 'isCompleted' | 'durationMinutes'>[] = [
  // --- UPPER LIMB (上肢) ---
  {
    id: 'ex_upper_1',
    title: 'Bobath 握手手指伸展',
    description: '双手交叉紧握，患手拇指在最上方，健侧手带动患侧手上举过头顶，保持肘部伸直，缓慢上下。',
    videoPlaceholderKw: 'arm stretching',
    difficulty: 'easy',
    category: 'physical'
  },
  {
    id: 'ex_upper_2',
    title: '患侧手推滚筒训练',
    description: '坐在桌前，双手交叉握住水瓶或滚筒，向前推至手肘伸直，利用躯干力量带动，再慢慢拉回。',
    videoPlaceholderKw: 'arm rolling table',
    difficulty: 'medium',
    category: 'physical'
  },
  {
    id: 'ex_upper_3',
    title: '患肢负重支撑',
    description: '患侧手伸直支撑在床边或桌面上，身体重心向患侧移动，保持肘部伸直，防止塌陷。',
    videoPlaceholderKw: 'weight bearing arm',
    difficulty: 'hard',
    category: 'physical'
  },
  {
    id: 'ex_upper_4',
    title: '磨砂板打磨运动',
    description: '利用磨砂板或擦桌子动作，双侧手共同参与，进行大幅度的肩肘关节活动。',
    videoPlaceholderKw: 'table wiping exercise',
    difficulty: 'medium',
    category: 'physical'
  },

  // --- LOWER LIMB (下肢) ---
  {
    id: 'ex_lower_1',
    title: '坐姿踝泵运动',
    description: '坐在椅子上，脚跟著地，尽可能向上勾脚尖（背屈），保持3秒后用力踩下（跖屈），促进血液循环。',
    videoPlaceholderKw: 'ankle pumps',
    difficulty: 'easy',
    category: 'physical'
  },
  {
    id: 'ex_lower_2',
    title: '坐位伸膝训练',
    description: '端坐位，大腿固定不动，缓慢将小腿向上踢直，脚尖勾起，保持5秒后缓慢放下。',
    videoPlaceholderKw: 'knee extension seated',
    difficulty: 'medium',
    category: 'physical'
  },
  {
    id: 'ex_lower_3',
    title: '坐立转移训练',
    description: '双手交叉前伸，身体重心充分前倾，利用腿部力量慢慢站起，站稳后再慢慢坐下。需家属在旁看护。',
    videoPlaceholderKw: 'sit to stand exercise',
    difficulty: 'hard',
    category: 'physical'
  },
  {
    id: 'ex_lower_4',
    title: '桥式运动 (Bridging)',
    description: '仰卧位，双腿屈膝踩床，用力将臀部抬离床面，保持身体呈一条直线，锻炼腰背及臀部力量。',
    videoPlaceholderKw: 'glute bridge',
    difficulty: 'medium',
    category: 'physical'
  },

  // --- HAND (手部精细) ---
  {
    id: 'ex_hand_1',
    title: '毛巾抓握练习',
    description: '在桌上放一条小毛巾，用手指将其抓皱成一团，再利用手指慢慢将其铺平。',
    videoPlaceholderKw: 'towel scrunch hand',
    difficulty: 'easy',
    category: 'physical'
  },
  {
    id: 'ex_hand_2',
    title: '手指对指捏物',
    description: '用拇指依次与食指、中指、无名指、小指指腹对捏，力度适中，形成"O"型。',
    videoPlaceholderKw: 'finger opposition',
    difficulty: 'medium',
    category: 'physical'
  },
  {
    id: 'ex_hand_3',
    title: '捡豆子/硬币训练',
    description: '将混合在一起的豆子或硬币一颗颗捡起放入杯中，训练指尖捏力和协调性。',
    videoPlaceholderKw: 'picking up coins',
    difficulty: 'hard',
    category: 'physical'
  },

  // --- SPEECH (语言) ---
  {
    id: 'ex_speech_1',
    title: '呼吸控制发音',
    description: '深吸气，呼气时平稳发"a—"音，尽量延长发音时间，目标超过10秒。',
    videoPlaceholderKw: 'vowel sounds speech therapy',
    difficulty: 'easy',
    category: 'speech'
  },
  {
    id: 'ex_speech_2',
    title: '口腔肌肉操 (唇部)',
    description: '用力抿嘴唇（像涂口红），保持5秒；然后用力咧嘴笑（露齿），交替进行。',
    videoPlaceholderKw: 'oral motor exercises',
    difficulty: 'medium',
    category: 'speech'
  },
  {
    id: 'ex_speech_3',
    title: '看图命名',
    description: '观看生活常见物品图片（如苹果、杯子），快速准确地说出名称。',
    videoPlaceholderKw: 'naming therapy',
    difficulty: 'medium',
    category: 'speech'
  },

  // --- COGNITIVE (认知) ---
  {
    id: 'ex_cog_1',
    title: '物品分类归纳',
    description: '准备不同颜色的积木或豆子，按照颜色或形状进行分类摆放。',
    videoPlaceholderKw: 'sorting colors',
    difficulty: 'easy',
    category: 'cognitive'
  },
  {
    id: 'ex_cog_2',
    title: '数字记忆广度',
    description: '家属读出3-5个数字（如2-5-8），患者尝试复述，逐渐增加长度。',
    videoPlaceholderKw: 'memory game',
    difficulty: 'hard',
    category: 'cognitive'
  }
];