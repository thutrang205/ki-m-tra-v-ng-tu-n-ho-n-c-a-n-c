export type QuestionType = 'mcq' | 'true_false' | 'matching' | 'ordering';

export type TeacherExpression =
  | 'greeting'
  | 'smiling'
  | 'pointing'
  | 'thinking'
  | 'surprised'
  | 'happy'
  | 'encouraging'
  | 'explaining';

export type OptionIconType =
  | 'sun'
  | 'snowflake'
  | 'sun-off'
  | 'cold-glass'
  | 'puddle-sun'
  | 'ice'
  | 'freeze'
  | 'droplets'
  | 'vanish'
  | 'cloud-drops'
  | 'factory'
  | 'dust'
  | 'check'
  | 'cross'
  | 'heavy-drops'
  | 'sun-pull'
  | 'cloud-fade'
  | 'river'
  | 'roof'
  | 'vapor';

export interface McqOption {
  id: string;
  label: string;
  text: string;
  icon: OptionIconType;
}

export interface MatchingPair {
  id: string;
  leftText: string;
  rightId: string;
  rightText: string;
}

export interface OrderingItem {
  id: string;
  text: string;
  correctOrder: number; // 1-based
}

export interface QuizQuestion {
  id: number;
  groupTitle: string;
  type: QuestionType;
  points: number;
  question: string;
  illustrationId: number;
  teacherIntro: string;
  introExpression: TeacherExpression;
  hints: [string, string];
  wrongFeedback: string;
  correctFeedback: string;
  explanation: string;
  options?: McqOption[];
  correctOptionId?: string;
  matchingPairs?: MatchingPair[];
  shuffledRightOptions?: { id: string; text: string }[];
  orderingItems?: OrderingItem[];
  initialOrderIds?: string[];
  scientificNote?: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    groupTitle: 'Nhóm 1 · Bay hơi',
    type: 'mcq',
    points: 8,
    question: 'Nước bay hơi khi nào?',
    illustrationId: 1,
    teacherIntro:
      'Chào con! Hôm nay chúng ta cùng khám phá vòng tuần hoàn của nước nhé! Con có biết điều gì xảy ra với nước khi được Mặt Trời làm nóng không?',
    introExpression: 'greeting',
    hints: [
      'Cô có một gợi ý nhỏ dành cho con đây: con hãy nhớ lại những ngày nắng nóng, nước ở vũng nước ngoài sân thường thay đổi như thế nào?',
      'Ánh nắng Mặt Trời mang nhiệt lượng làm nước ấm lên. Khi nhận đủ nhiệt, nước lỏng sẽ chuyển thành hơi bay lên không khí đấy con ạ!',
    ],
    wrongFeedback:
      'Không sao đâu, con hãy thử lại nhé! Con hãy quan sát thật kỹ hình ảnh Mặt Trời chiếu xuống mặt hồ và suy nghĩ thêm một chút nào!',
    correctFeedback:
      'Chính xác! Nhiệt giúp nước bay hơi và chuyển thành hơi nước. Con giỏi lắm!',
    explanation:
      'Khi nhận được nhiệt (như ánh nắng Mặt Trời hoặc đun nóng), nước chuyển từ thể lỏng sang thể khí (hơi nước) và bay vào không khí.',
    options: [
      { id: 'A', label: 'A', text: 'Khi nhận được nhiệt', icon: 'sun' },
      { id: 'B', label: 'B', text: 'Khi được làm lạnh', icon: 'snowflake' },
      { id: 'C', label: 'C', text: 'Khi không có ánh sáng', icon: 'sun-off' },
    ],
    correctOptionId: 'A',
  },
  {
    id: 2,
    groupTitle: 'Nhóm 1 · Bay hơi',
    type: 'mcq',
    points: 8,
    question: 'Hiện tượng nào cho thấy nước đang bay hơi?',
    illustrationId: 2,
    teacherIntro:
      'Con hãy quan sát thật kỹ những hình ảnh này và tìm xem hiện tượng nào cho thấy nước đang bay hơi nhé!',
    introExpression: 'pointing',
    hints: [
      'Bay hơi là quá trình nước chuyển từ thể lỏng thành hơi nước bay vào không khí khi nhận được nhiệt.',
      'Con hãy tìm xem hiện tượng nào có nước giảm dần dưới ánh nắng ấm áp của Mặt Trời nhé!',
    ],
    wrongFeedback:
      'Chưa đúng rồi con ạ, không sao đâu! Con hãy nhớ lại: bay hơi làm nước lỏng biến thành hơi bay lên, không phải nước đóng đá hay đọng giọt bên ngoài cốc lạnh nhé.',
    correctFeedback:
      'Rất tốt! Nước trong vũng có thể bay hơi vào không khí, khiến vũng nước nhỏ dần. Con làm tốt lắm!',
    explanation:
      'Dưới trời nắng, nước trong vũng nhận nhiệt nên bay hơi dần vào không khí, làm vũng nước nhỏ dần và khô đi.',
    options: [
      { id: 'A', label: 'A', text: 'Nước đọng bên ngoài cốc lạnh', icon: 'cold-glass' },
      { id: 'B', label: 'B', text: 'Vũng nước nhỏ dần và khô đi dưới trời nắng', icon: 'puddle-sun' },
      { id: 'C', label: 'C', text: 'Nước đông thành đá', icon: 'ice' },
    ],
    correctOptionId: 'B',
  },
  {
    id: 3,
    groupTitle: 'Nhóm 2 · Ngưng tụ',
    type: 'mcq',
    points: 8,
    question: 'Hơi nước bay lên cao, gặp không khí lạnh hơn có thể xảy ra hiện tượng gì?',
    illustrationId: 3,
    teacherIntro:
      'Con có nhớ hơi nước sẽ thay đổi như thế nào khi bay lên cao và gặp lạnh không?',
    introExpression: 'explaining',
    hints: [
      'Con hãy liên tưởng đến những giọt nước xuất hiện bên ngoài một chiếc cốc đựng nước lạnh nhé!',
      'Khi hơi nước gặp lạnh, chúng sẽ chuyển từ thể khí trở lại thành những giọt nước lỏng nhỏ li ti đấy con.',
    ],
    wrongFeedback:
      'Con thử suy nghĩ thêm một chút nhé! Khi hơi nước trong không khí gặp thành cốc nước lạnh thì bên ngoài cốc xuất hiện gì nhỉ?',
    correctFeedback:
      'Chính xác! Hơi nước có thể ngưng tụ thành những giọt nước nhỏ khi gặp lạnh. Con hiểu bài rất nhanh!',
    explanation:
      'Sự chuyển từ thể khí (hơi nước) sang thể lỏng (giọt nước nhỏ) khi gặp lạnh gọi là sự ngưng tụ.',
    options: [
      { id: 'A', label: 'A', text: 'Đông đặc ngay lập tức', icon: 'freeze' },
      { id: 'B', label: 'B', text: 'Ngưng tụ thành những giọt nước nhỏ', icon: 'droplets' },
      { id: 'C', label: 'C', text: 'Biến mất hoàn toàn', icon: 'vanish' },
    ],
    correctOptionId: 'B',
  },
  {
    id: 4,
    groupTitle: 'Nhóm 2 · Ngưng tụ',
    type: 'mcq',
    points: 8,
    question: 'Những đám mây được hình thành chủ yếu từ đâu?',
    illustrationId: 4,
    teacherIntro:
      'Nhìn lên bầu trời, con có thấy những đám mây trắng không? Con hãy cho cô biết chúng được hình thành như thế nào nhé!',
    introExpression: 'smiling',
    hints: [
      'Con hãy nhớ lại kiến thức ở câu trước: hơi nước bay lên cao gặp lạnh sẽ ngưng tụ thành gì?',
      'Hàng triệu giọt nước nhỏ li ti hoặc tinh thể băng tập hợp lại trên bầu trời tạo thành mây đấy con!',
    ],
    wrongFeedback:
      'Không sao đâu, con hãy thử lại nhé! Con hãy nhớ lại quá trình ngưng tụ vừa học xem hơi nước trên bầu trời tạo ra gì nào.',
    correctFeedback:
      'Đúng rồi! Rất nhiều giọt nước nhỏ hoặc tinh thể băng tập hợp trong khí quyển tạo nên mây. Cô khen con!',
    explanation:
      'Hơi nước bay lên cao gặp lạnh sẽ ngưng tụ thành vô số giọt nước nhỏ li ti và tinh thể băng lơ lửng, kết hợp tạo thành các đám mây.',
    options: [
      { id: 'A', label: 'A', text: 'Các giọt nước nhỏ hình thành do hơi nước ngưng tụ', icon: 'cloud-drops' },
      { id: 'B', label: 'B', text: 'Khói từ các nhà máy', icon: 'factory' },
      { id: 'C', label: 'C', text: 'Bụi trên bầu trời', icon: 'dust' },
    ],
    correctOptionId: 'A',
  },
  {
    id: 5,
    groupTitle: 'Nhóm 3 · Mưa',
    type: 'true_false',
    points: 8,
    question: 'Đúng hay sai: Mưa là một dạng nước rơi từ khí quyển xuống mặt đất.',
    illustrationId: 5,
    teacherIntro:
      'Con hãy đọc thật kỹ nhận định này và cho cô biết nhận định đúng hay sai nhé!',
    introExpression: 'pointing',
    hints: [
      'Con hãy quan sát bầu trời khi trời mưa: những hạt mưa rơi từ đâu xuống đâu?',
      'Khí quyển bao quanh Trái Đất là nơi chứa các đám mây. Nước từ mây rơi xuống mặt đất chính là mưa đấy con!',
    ],
    wrongFeedback:
      'Con hãy đọc lại thật chậm nhận định nhé! Khi trời mưa, nước rơi từ đám mây trên bầu trời (trong khí quyển) xuống mặt đất, đúng không con?',
    correctFeedback:
      'Chính xác! Mưa là một dạng giáng thủy, đưa nước từ khí quyển trở lại bề mặt Trái Đất. Con giỏi lắm!',
    explanation:
      'Mưa là hiện tượng nước ở thể lỏng rơi từ các đám mây trong khí quyển xuống bề mặt Trái Đất.',
    options: [
      { id: 'TRUE', label: 'Đúng', text: 'Đúng — Mưa rơi từ khí quyển xuống mặt đất', icon: 'check' },
      { id: 'FALSE', label: 'Sai', text: 'Sai — Mưa không rơi từ khí quyển', icon: 'cross' },
    ],
    correctOptionId: 'TRUE',
  },
  {
    id: 6,
    groupTitle: 'Nhóm 3 · Mưa',
    type: 'mcq',
    points: 10,
    question: 'Vì sao các giọt nước trong mây có thể rơi xuống thành mưa?',
    illustrationId: 6,
    teacherIntro:
      'Con thử quan sát những giọt nước trong đám mây nhé. Khi chúng lớn dần lên, điều gì có thể xảy ra nhỉ?',
    introExpression: 'thinking',
    hints: [
      'Con hãy nghĩ xem điều gì xảy ra khi một giọt nước trở nên đủ lớn và nặng.',
      'Khi nhiều giọt nước nhỏ kết hợp lại, chúng nặng đến mức không khí không thể nâng đỡ nổi nữa nên sẽ rơi xuống đấy con!',
    ],
    wrongFeedback:
      'Chưa chính xác rồi, nhưng không sao đâu con! Con hãy nhìn kích thước giọt nước trong mây: giọt nhỏ thì bay lơ lửng, còn khi rất nặng thì sao nhỉ?',
    correctFeedback:
      'Rất chính xác! Khi các giọt nước phát triển đủ lớn, chúng có thể rơi xuống dưới dạng mưa. Con làm tốt lắm!',
    explanation:
      'Trong đám mây, các giọt nước nhỏ va chạm và kết hợp với nhau ngày càng lớn hơn. Khi đủ nặng, chúng rơi xuống thành mưa.',
    options: [
      { id: 'A', label: 'A', text: 'Vì các giọt nước lớn dần và đủ nặng để rơi xuống', icon: 'heavy-drops' },
      { id: 'B', label: 'B', text: 'Vì Mặt Trời hút chúng xuống', icon: 'sun-pull' },
      { id: 'C', label: 'C', text: 'Vì mây tự tan biến', icon: 'cloud-fade' },
    ],
    correctOptionId: 'A',
  },
  {
    id: 7,
    groupTitle: 'Nhóm 4 · Dòng chảy & Tích tụ',
    type: 'mcq',
    points: 10,
    question: 'Sau khi mưa, nước có thể đi đâu?',
    illustrationId: 7,
    teacherIntro:
      'Sau một trận mưa, con có thể nhìn thấy nước chảy trên đường, xuống ao hồ hoặc thấm vào đất. Con hãy chọn câu trả lời chính xác nhé!',
    introExpression: 'explaining',
    hints: [
      'Con hãy quan sát hình minh họa: nước mưa rơi xuống đồi núi, chảy về sông hồ và thấm xuống lòng đất.',
      'Nước mưa không biến mất mà tiếp tục chảy trên mặt đất về sông, hồ, biển hoặc thấm vào đất đấy con!',
    ],
    wrongFeedback:
      'Chưa đúng rồi con ơi! Con hãy quan sát thật kỹ đường đi của nước trong bức tranh sau cơn mưa và chọn lại nhé!',
    correctFeedback:
      'Đúng rồi! Nước mưa có thể chảy trên bề mặt đất, thấm xuống đất hoặc tập trung ở sông, hồ và biển. Con giỏi quá!',
    explanation:
      'Nước mưa khi rơi xuống mặt đất một phần chảy tràn về suối, sông, hồ, biển cả; một phần thấm xuống đất tạo thành nước ngầm.',
    options: [
      { id: 'A', label: 'A', text: 'Chỉ biến mất', icon: 'vanish' },
      { id: 'B', label: 'B', text: 'Chảy vào sông, hồ, biển hoặc thấm xuống đất', icon: 'river' },
      { id: 'C', label: 'C', text: 'Chỉ ở lại trên mái nhà', icon: 'roof' },
    ],
    correctOptionId: 'B',
  },
  {
    id: 8,
    groupTitle: 'Nhóm 4 · Dòng chảy & Tích tụ',
    type: 'matching',
    points: 14,
    question: 'Nối hiện tượng với mô tả phù hợp.',
    illustrationId: 8,
    teacherIntro:
      'Con hãy nối từng hiện tượng ở bên trái với mô tả phù hợp ở bên phải để kiểm tra xem mình đã hiểu đến đâu nhé!',
    introExpression: 'pointing',
    hints: [
      'Con hãy nhấn chọn một hiện tượng ở cột bên trái, rồi nhấn vào mô tả đúng nghĩa ở cột bên phải để ghép đôi nhé.',
      'Cô gợi ý cho con: "Bay hơi" tạo thành hơi nước; "Ngưng tụ" tạo giọt nước nhỏ; "Mưa" rơi từ khí quyển; "Dòng chảy" di chuyển trên mặt đất.',
    ],
    wrongFeedback:
      'Vẫn còn cặp nối chưa đúng rồi con ạ! Cô đã giữ lại những cặp chính xác, con hãy kiểm tra và nối lại các ô còn lại nhé!',
    correctFeedback:
      'Xuất sắc! Con đã phân biệt chính xác cả bốn hiện tượng quan trọng của vòng tuần hoàn nước rồi!',
    explanation:
      'Bay hơi là nước chuyển thành hơi nước; Ngưng tụ là hơi nước tạo thành giọt nước nhỏ; Mưa là nước rơi từ khí quyển xuống mặt đất; Dòng chảy là nước di chuyển trên bề mặt đất.',
    matchingPairs: [
      { id: 'evap', leftText: 'Bay hơi', rightId: 'desc-evap', rightText: 'Nước chuyển thành hơi nước' },
      { id: 'cond', leftText: 'Ngưng tụ', rightId: 'desc-cond', rightText: 'Hơi nước tạo thành những giọt nước nhỏ' },
      { id: 'rain', leftText: 'Mưa', rightId: 'desc-rain', rightText: 'Nước rơi từ khí quyển xuống mặt đất' },
      { id: 'runoff', leftText: 'Dòng chảy', rightId: 'desc-runoff', rightText: 'Nước di chuyển trên bề mặt đất' },
    ],
    shuffledRightOptions: [
      { id: 'desc-cond', text: 'Hơi nước tạo thành những giọt nước nhỏ' },
      { id: 'desc-runoff', text: 'Nước di chuyển trên bề mặt đất' },
      { id: 'desc-evap', text: 'Nước chuyển thành hơi nước' },
      { id: 'desc-rain', text: 'Nước rơi từ khí quyển xuống mặt đất' },
    ],
  },
  {
    id: 9,
    groupTitle: 'Nhóm 5 · Tổng hợp & Vận dụng',
    type: 'ordering',
    points: 14,
    question: 'Sắp xếp các giai đoạn chính của vòng tuần hoàn nước theo trình tự khái quát.',
    illustrationId: 9,
    teacherIntro:
      'Con hãy sắp xếp bốn giai đoạn chính của vòng tuần hoàn nước theo trình tự khái quát bằng cách kéo thả hoặc nhấn nút mũi tên nhé!',
    introExpression: 'explaining',
    hints: [
      'Con hãy bắt đầu từ bước đầu tiên: nước nhận nhiệt từ Mặt Trời để bay lên bầu trời là gì nhỉ?',
      'Trình tự khái quát gồm: 1. Bay hơi → 2. Ngưng tụ → 3. Mưa → 4. Nước chảy và tích tụ trở lại các thủy vực.',
    ],
    wrongFeedback:
      'Thứ tự này chưa hợp lý lắm con ạ, không sao đâu! Con hãy suy nghĩ xem nước phải bay hơi lên trước rồi mới ngưng tụ và tạo mưa nhé!',
    correctFeedback:
      'Tuyệt vời! Con đã nắm vững trình tự khái quát của vòng tuần hoàn nước rồi đấy! Cô khen con!',
    explanation:
      'Trình tự khái quát gồm: (1) Bay hơi → (2) Ngưng tụ → (3) Mưa → (4) Nước chảy và tích tụ trở lại các thủy vực.',
    scientificNote:
      'Lưu ý: Đây là mô hình khái quát giúp học sinh nhận biết các giai đoạn, không khẳng định mọi phân tử nước đều đi qua một chuỗi tuyến tính duy nhất.',
    orderingItems: [
      { id: 'step-evap', text: 'Bay hơi', correctOrder: 1 },
      { id: 'step-cond', text: 'Ngưng tụ', correctOrder: 2 },
      { id: 'step-rain', text: 'Mưa', correctOrder: 3 },
      { id: 'step-collect', text: 'Nước chảy và tích tụ trở lại các thủy vực', correctOrder: 4 },
    ],
    initialOrderIds: ['step-rain', 'step-evap', 'step-collect', 'step-cond'],
  },
  {
    id: 10,
    groupTitle: 'Nhóm 5 · Tổng hợp & Vận dụng',
    type: 'mcq',
    points: 12,
    question:
      'Một bạn quan sát thấy nước trong vũng sân trường giảm dần sau những ngày nắng. Hiện tượng này được giải thích như thế nào?',
    illustrationId: 10,
    teacherIntro:
      'Đây là câu hỏi cuối cùng rồi! Con hãy vận dụng những điều đã học để giải thích hiện tượng trong thực tế nhé!',
    introExpression: 'happy',
    hints: [
      'Con hãy nhớ lại: nước có biến mất hoàn toàn không, hay chuyển sang một trạng thái khác?',
      'Ánh nắng Mặt Trời làm nước trong vũng ấm lên và bay hơi vào không khí đấy con!',
    ],
    wrongFeedback:
      'Con thử suy nghĩ thêm một chút nhé! Nước không tự nhiên biến mất hoàn toàn mà chỉ đổi từ thể lỏng sang thể khí bay vào không khí thôi con ạ!',
    correctFeedback:
      'Chính xác! Nước không biến mất mà đã bay hơi vào không khí. Con đã vận dụng kiến thức rất tốt!',
    explanation:
      'Dưới ánh nắng Mặt Trời, nước nhận nhiệt nên bay hơi vào không khí, không phải tự biến mất hoàn toàn.',
    options: [
      { id: 'A', label: 'A', text: 'Nước đã biến mất hoàn toàn', icon: 'vanish' },
      { id: 'B', label: 'B', text: 'Nước bay hơi vào không khí', icon: 'vapor' },
      { id: 'C', label: 'C', text: 'Nước chuyển thành đá', icon: 'ice' },
    ],
    correctOptionId: 'B',
  },
];

export const KEY_TAKEAWAYS = [
  {
    stage: '1. Bay hơi',
    desc: 'Khi nhận nhiệt từ Mặt Trời, nước từ sông, hồ, biển bay hơi vào không khí.',
    color: 'from-amber-400 to-orange-500',
  },
  {
    stage: '2. Ngưng tụ',
    desc: 'Hơi nước bay lên cao, gặp không khí lạnh sẽ ngưng tụ thành các giọt nước nhỏ tạo nên mây.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    stage: '3. Mưa',
    desc: 'Các giọt nước trong mây kết hợp lớn dần, đủ nặng sẽ rơi xuống mặt đất thành mưa.',
    color: 'from-indigo-400 to-blue-600',
  },
  {
    stage: '4. Dòng chảy & Tích tụ',
    desc: 'Nước mưa chảy tràn về sông, hồ, biển hoặc thấm xuống đất, tiếp tục vòng tuần hoàn mới.',
    color: 'from-emerald-400 to-teal-600',
  },
];
