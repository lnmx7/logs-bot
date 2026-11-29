require('./env'); // يقرأ .env
const { Client, GatewayIntentBits, Partials, EmbedBuilder, AuditLogEvent, Options } = require('discord.js');

/* تقليل استهلاك الذاكرة: ما نخزّن إلا اللي يحتاجه البوت فعلاً */
const LEAN = {
  makeCache: Options.cacheWithLimits({ MessageManager: 50, GuildEmojiManager: 0, GuildStickerManager: 0, StageInstanceManager: 0, GuildScheduledEventManager: 0, GuildInviteManager: 0, GuildBanManager: 0, PresenceManager: 0, ReactionManager: 0, ReactionUserManager: 0 }),
  sweepers: { users: { interval: 3600, filter: () => u => u.id !== u.client.user?.id }, messages: { interval: 300, lifetime: 1800 } },
};


const TOKEN = process.env.DISCORD_TOKEN;
const LOG_CHANNEL_ID = process.env.LOG_CHANNEL_ID; // روم السجلات
if (!TOKEN || !LOG_CHANNEL_ID) {
  console.error('❌ لازم تعيّن DISCORD_TOKEN و LOG_CHANNEL_ID');
  process.exit(1);
}

// فعّل Server Members Intent و Message Content Intent من Developer Portal > Bot
const client = new Client({ ...LEAN,
  intents: [
    GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent, GatewayIntentBits.GuildModeration, GatewayIntentBits.GuildVoiceStates,
  ],
  partials: [Partials.Message, Partials.Channel],
});

const C = { red: 0xda373c, green: 0x23a55a, yellow: 0xf0b232, blue: 0x5865f2, gray: 0x2b2d31 };
const cut = (s, n = 1000) => (s && s.length > n ? s.slice(0, n) + '…' : s || '—');

async function log(guild, embed) {
  try {
    const ch = guild.channels.cache.get(LOG_CHANNEL_ID) ?? await guild.channels.fetch(LOG_CHANNEL_ID);
    if (ch && ch.isTextBased()) await ch.send({ embeds: [embed.setTimestamp()] });
  } catch {}
}

client.once('ready', () => console.log(`✅ تم تسجيل الدخول: ${client.user.tag}`));

// ---- الرسائل ----
client.on('messageDelete', (m) => {
  if (!m.guild || m.author?.bot) return;
  log(m.guild, new EmbedBuilder().setColor(C.red).setTitle('🗑️ حذف رسالة')
    .addFields(
      { name: 'الكاتب', value: m.author ? `<@${m.author.id}>` : 'غير معروف', inline: true },
      { name: 'الروم', value: `<#${m.channelId}>`, inline: true },
      { name: 'المحتوى', value: cut(m.content) }));
});

client.on('messageUpdate', (a, b) => {
  if (!b.guild || !b.author || b.author.bot || a.content === b.content) return; /* رسالة غير محمّلة بالكاش = بدون كاتب، كانت تكسر البوت */
  log(b.guild, new EmbedBuilder().setColor(C.yellow).setTitle('✏️ تعديل رسالة')
    .addFields(
      { name: 'الكاتب', value: `<@${b.author.id}>`, inline: true },
      { name: 'الروم', value: `<#${b.channelId}>`, inline: true },
      { name: 'قبل', value: cut(a.content) },
      { name: 'بعد', value: cut(b.content) },
      { name: 'الرابط', value: b.url }));
});

// ---- الأعضاء ----
client.on('guildMemberAdd', (m) =>
  log(m.guild, new EmbedBuilder().setColor(C.green).setTitle('📥 انضمام عضو')
    .setDescription(`<@${m.id}> (${m.user.tag})\nالحساب أُنشئ <t:${Math.floor(m.user.createdTimestamp / 1000)}:R>`)
    .setThumbnail(m.user.displayAvatarURL())));

client.on('guildMemberRemove', (m) =>
  log(m.guild, new EmbedBuilder().setColor(C.gray).setTitle('📤 مغادرة عضو')
    .setDescription(`<@${m.id}> (${m.user.tag})`).setThumbnail(m.user.displayAvatarURL())));

// ---- الحظر (مع اسم المسؤول من سجل التدقيق إن توفرت صلاحية View Audit Log) ----
async function banLog(ban, banned) {
  let by = 'غير معروف', reason = ban.reason || 'بدون سبب';
  try {
    const logs = await ban.guild.fetchAuditLogs({ type: banned ? AuditLogEvent.MemberBanAdd : AuditLogEvent.MemberBanRemove, limit: 1 });
    const e = logs.entries.first();
    if (e && e.targetId === ban.user.id) { by = `<@${e.executorId}>`; reason = e.reason || reason; }
  } catch {}
  log(ban.guild, new EmbedBuilder().setColor(banned ? C.red : C.green)
    .setTitle(banned ? '🔨 حظر عضو' : '♻️ فك حظر')
    .addFields({ name: 'العضو', value: `${ban.user.tag} (${ban.user.id})` }, { name: 'بواسطة', value: by, inline: true }, { name: 'السبب', value: cut(reason, 500), inline: true }));
}
client.on('guildBanAdd', (b) => banLog(b, true));
client.on('guildBanRemove', (b) => banLog(b, false));

// ---- الصوت ----
client.on('voiceStateUpdate', (a, b) => {
  if (a.channelId === b.channelId || !b.member || b.member.user.bot) return;
  const text = !a.channelId ? `دخل <#${b.channelId}>` : !b.channelId ? `خرج من <#${a.channelId}>` : `انتقل من <#${a.channelId}> إلى <#${b.channelId}>`;
  log(b.guild, new EmbedBuilder().setColor(C.blue).setTitle('🔊 نشاط صوتي').setDescription(`<@${b.id}> ${text}`));
});

process.on('unhandledRejection', (e) => console.error('unhandledRejection:', e));
client.on('error', (e) => console.error('client error:', e.message));
client.login(TOKEN);
