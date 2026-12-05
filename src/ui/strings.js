/** UI labels for the new systems (zh / en / ms). Content text (quests, labs) lives in the config files. */
const S = {
  zh: {
    level: '等级', xp: '经验', coins: '金币', you: '你',
    journal: '任务日志', tabActive: '进行中', tabAvailable: '可接取', tabDaily: '每日', tabDone: '已完成', tabAch: '成就',
    track: '追踪', tracking: '追踪中', accept: '接受任务', abandon: '放弃', close: '关闭',
    noActive: '还没有进行中的任务——去「可接取」里看看，或者和角色聊天。', noAvail: '暂时没有新任务。和更多角色聊聊，或者先完成当前任务。',
    noDone: '还没有完成的任务。', dailyResets: '每日任务每天零点刷新', rewards: '奖励', reward: '奖励',
    questAccepted: '接受任务', questDone: '任务完成', objective: '目标完成', levelUp: '升级！', newTitle: '新称号',
    achievement: '成就解锁', xpGain: '经验', offer: '📜 任务：', offerAccept: '接受', difficulty: { easy: '简单', normal: '普通', hard: '困难' },
    from: '委托人', progress: '进度', ach: { unlocked: '已解锁', locked: '未解锁' }, tracker: '当前任务', journalHint: '按 J 打开任务日志',
    daily: '今日任务', expired: '已过期', completedOn: '完成于',
  },
  en: {
    level: 'Level', xp: 'XP', coins: 'Coins', you: 'You',
    journal: 'Quest Journal', tabActive: 'Active', tabAvailable: 'Available', tabDaily: 'Daily', tabDone: 'Completed', tabAch: 'Achievements',
    track: 'Track', tracking: 'Tracking', accept: 'Accept quest', abandon: 'Abandon', close: 'Close',
    noActive: 'No active quests — check "Available", or talk to the characters around campus.', noAvail: 'No new quests right now. Talk to more characters or finish your current ones.',
    noDone: 'Nothing completed yet.', dailyResets: 'Daily missions refresh every day at midnight', rewards: 'Rewards', reward: 'Reward',
    questAccepted: 'Quest accepted', questDone: 'Quest complete', objective: 'Objective complete', levelUp: 'Level up!', newTitle: 'New title',
    achievement: 'Achievement unlocked', xpGain: 'XP', offer: '📜 Quest: ', offerAccept: 'Accept', difficulty: { easy: 'Easy', normal: 'Normal', hard: 'Hard' },
    from: 'Given by', progress: 'Progress', ach: { unlocked: 'Unlocked', locked: 'Locked' }, tracker: 'Current quest', journalHint: 'Press J for the Quest Journal',
    daily: 'Today', expired: 'Expired', completedOn: 'Completed',
  },
  ms: {
    level: 'Tahap', xp: 'XP', coins: 'Syiling', you: 'Anda',
    journal: 'Jurnal Misi', tabActive: 'Aktif', tabAvailable: 'Tersedia', tabDaily: 'Harian', tabDone: 'Selesai', tabAch: 'Pencapaian',
    track: 'Jejak', tracking: 'Dijejak', accept: 'Terima misi', abandon: 'Tinggalkan', close: 'Tutup',
    noActive: 'Tiada misi aktif — lihat "Tersedia" atau berbual dengan watak di kampus.', noAvail: 'Tiada misi baharu sekarang. Berbual dengan lebih ramai watak atau siapkan misi semasa.',
    noDone: 'Belum ada yang selesai.', dailyResets: 'Misi harian dikemas kini setiap hari pada tengah malam', rewards: 'Ganjaran', reward: 'Ganjaran',
    questAccepted: 'Misi diterima', questDone: 'Misi selesai', objective: 'Objektif selesai', levelUp: 'Naik tahap!', newTitle: 'Gelaran baharu',
    achievement: 'Pencapaian dibuka', xpGain: 'XP', offer: '📜 Misi: ', offerAccept: 'Terima', difficulty: { easy: 'Mudah', normal: 'Biasa', hard: 'Sukar' },
    from: 'Diberi oleh', progress: 'Kemajuan', ach: { unlocked: 'Dibuka', locked: 'Terkunci' }, tracker: 'Misi semasa', journalHint: 'Tekan J untuk Jurnal Misi',
    daily: 'Hari ini', expired: 'Tamat tempoh', completedOn: 'Selesai',
  },
};
export const ui = (lang, key) => (S[lang] ?? S.en)[key] ?? S.en[key] ?? key;
export const uiObj = (lang) => S[lang] ?? S.en;
