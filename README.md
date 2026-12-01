# Server Logs Bot — Messages, Members, Bans & Voice

> A Discord bot that logs server activity into one channel: deleted and edited messages (before and after), member joins and leaves with account age, bans and unbans with the moderator and reason, and voice activity.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/logs-bot) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/logs_bot.zip)

**Version:** 1.1.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `Logs` `Moderation` `discord.js` `Dark Studio`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal
3. Enable **Server Members Intent** and **Message Content Intent** in the Bot tab
4. Set the token in `DISCORD_TOKEN` and the log channel ID in `LOG_CHANNEL_ID`
5. Give the bot the View Audit Log permission (to see who issued a ban) and permission to send messages in the log channel
6. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
7. Start it with the {{Run command}}
8. Test it by deleting or editing a message; the log appears in the channel right away

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal
3. فعّل **Server Members Intent** و**Message Content Intent** من تبويب Bot
4. أضف التوكن إلى `DISCORD_TOKEN` وآيدي روم السجلات إلى `LOG_CHANNEL_ID`
5. أعطِ البوت صلاحية View Audit Log (لمعرفة من نفّذ الحظر) وصلاحية الإرسال في روم السجلات
6. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
7. شغّل المشروع عن طريق {{أمر التشغيل}}
8. جرّب بحذف رسالة أو تعديلها، وسيظهر السجل مباشرة في الروم

## 📝 بالعربي

**بوت سجلات السيرفر**

بوت ديسكورد يسجّل نشاط السيرفر في روم واحد: الرسائل المحذوفة والمعدّلة (قبل وبعد)، دخول وخروج الأعضاء مع عمر الحساب، الحظر وفك الحظر مع اسم المسؤول والسبب، والنشاط الصوتي.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/logs-bot/releases)
