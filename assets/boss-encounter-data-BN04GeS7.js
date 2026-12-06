const MINI_BOSSES = [
  {
    name: "Kappa",
    emoji: "🐢",
    hp: 20,
    miniBoss: true,
    intro: "キャッパ が あらわれた！",
    introVi: "Kappa xuất hiện! Sinh vật nước thần bí!",
    defeatMsg: "Kappa bị đánh bại — chiếc đĩa trên đầu nó bị làm ướt!",
    specialAttack: "💧 Cuộn nước! Bạn mất 20 HP!",
    specialDmgToPlayer: 20,
    rageThreshold: 10
    // activates special when HP drops below this
  },
  {
    name: "Tengu",
    emoji: "👺",
    hp: 25,
    miniBoss: true,
    intro: "テング が あらわれた！",
    introVi: "Quỷ Tengu xuất hiện! Hãy cẩn thận với cánh quạt!",
    defeatMsg: "Tengu bị đánh bại — chiếc mũi dài lảo đảo!",
    specialAttack: "🌪️ Lốc gió! Bạn mất 15 HP và mất lượt!",
    specialDmgToPlayer: 15,
    rageThreshold: 12
  },
  {
    name: "Oni",
    emoji: "👿",
    hp: 35,
    miniBoss: true,
    intro: "オニ が あらわれた！",
    introVi: "Oni xuất hiện! Quỷ sừng đỏ đáng sợ!",
    defeatMsg: "Oni bị đánh bại — cây gậy sắt rơi xuống đất!",
    specialAttack: "🔥 Đòn gậy lửa! Bạn mất 25 HP!",
    specialDmgToPlayer: 25,
    rageThreshold: 15
  },
  {
    name: "Tanuki",
    emoji: "🦝",
    hp: 18,
    miniBoss: true,
    intro: "タヌキ が あらわれた！",
    introVi: "Tanuki xuất hiện! Hắn sẽ biến hình để đánh lừa bạn!",
    defeatMsg: "Tanuki bị đánh bại — phép biến hình tan biến!",
    specialAttack: "✨ Biến hình! Đáp án bị xáo trộn thêm 1 phút.",
    specialDmgToPlayer: 10,
    rageThreshold: 8
  }
];
const SPECIAL_ATTACKS = [
  {
    id: "lightning",
    name: "⚡ Sét đánh!",
    descVi: "Kiến thức của bạn tạo ra năng lượng! Gây thêm {bonus} sát thương!",
    bonusDmg: 20,
    animation: "flash"
  },
  {
    id: "fire",
    name: "🔥 Cột lửa!",
    descVi: "Ngọn lửa trí tuệ bùng cháy! Gây thêm {bonus} sát thương!",
    bonusDmg: 25,
    animation: "shake"
  },
  {
    id: "ice",
    name: "❄️ Phong tỏa băng!",
    descVi: "Kẻ thù bị đóng băng! Gây thêm {bonus} sát thương!",
    bonusDmg: 15,
    animation: "flash"
  },
  {
    id: "beam",
    name: "💫 Tia sáng!",
    descVi: "Ánh sáng trí tuệ chiếu thẳng! Gây thêm {bonus} sát thương!",
    bonusDmg: 30,
    animation: "shake"
  },
  {
    id: "void",
    name: "🌀 Hư không!",
    descVi: "Kẻ thù bị cuốn vào vùng tri thức! Gây thêm {bonus} sát thương!",
    bonusDmg: 22,
    animation: "flash"
  }
];
const BOSS_DIFFICULTY_EXT = {
  easy: { miniBossEvery: 0, specialEvery: 5, rageEnabled: false },
  normal: { miniBossEvery: 0, specialEvery: 5, rageEnabled: true },
  hard: { miniBossEvery: 10, specialEvery: 5, rageEnabled: true },
  nightmare: { miniBossEvery: 7, specialEvery: 5, rageEnabled: true }
};
const VICTORY_MSGS = [
  "Xuất sắc! Trí tuệ của bạn đã chiến thắng!",
  "Tuyệt vời! JLPT N4 đang chờ bạn!",
  "Không thể tin được! Bạn thật sự mạnh mẽ!",
  "Chiến thắng vẻ vang! Tiếp tục học nhé!"
];
const DEFEAT_MSGS = [
  "Đừng nản! Ôn lại và thử lại nhé!",
  "Thất bại là bước đệm của thành công!",
  "Hãy ôn tập thêm rồi quay lại!",
  "Kẻ thù mạnh hơn lần này — nhưng bạn sẽ mạnh hơn sau!"
];
export {
  BOSS_DIFFICULTY_EXT as B,
  DEFEAT_MSGS as D,
  MINI_BOSSES as M,
  SPECIAL_ATTACKS as S,
  VICTORY_MSGS as V
};
