// Lists the chats that recently messaged the enquiry bot, with their IDs for TELEGRAM_CHAT_ID.
// Usage: put TELEGRAM_BOT_TOKEN in .env.local, message the bot (or add it to a group and send a
// message there), then run: pnpm telegram:chat-id

const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
if (!token) {
  console.error("Set TELEGRAM_BOT_TOKEN in .env.local first.");
  process.exit(1);
}

const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
const data = await response.json().catch(() => null);
if (!data?.ok) {
  console.error(`Telegram said: ${data?.description ?? response.status}`);
  process.exit(1);
}

const chats = new Map();
for (const update of data.result) {
  const event =
    update.message ?? update.edited_message ?? update.channel_post ?? update.my_chat_member;
  const chat = event?.chat;
  if (!chat) continue;
  const name =
    chat.title ?? ([chat.first_name, chat.last_name].filter(Boolean).join(" ") || chat.username);
  chats.set(chat.id, `${chat.type}: ${name}`);
}

if (chats.size === 0) {
  console.log(
    "No chats yet. Send the bot a message (or add it to a group and send a message there), then run this again.",
  );
} else {
  console.log("Put the ID of the chat that should receive enquiries in TELEGRAM_CHAT_ID:\n");
  for (const [id, label] of chats) console.log(`  ${id}   ${label}`);
}
