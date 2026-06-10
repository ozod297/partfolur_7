// import { Telegraf } from 'telegraf';
// import PDFDocument from 'pdfkit';

// const bot = new Telegraf(process.env.BOT_TOKEN);

// // GitHub API
// async function getGithubProjects() {
//   try {
//     const response = await fetch('https://api.github.com/users/ozod297/repos?sort=updated&per_page=3');
//     if (!response.ok) return [];
//     const repos = await response.json();
//     return repos.map(repo => ({
//       name: repo.name,
//       description: repo.description || 'Tavsif mavjud emas.',
//       url: repo.html_url
//     }));
//   } catch (error) {
//     console.error('GitHub API xatosi:', error);
//     return [];
//   }
// }

// // PDF yaratish
// function createCV(projects) {
//   return new Promise((resolve, reject) => {
//     try {
//       const doc = new PDFDocument({ size: 'A4', margin: 50 });
//       const buffers = [];

//       doc.on('data', buffers.push.bind(buffers));
//       doc.on('end', () => resolve(Buffer.concat(buffers)));

//       doc.fontSize(24).text('Ozodbek Abdukaharov', { align: 'left' });
//       doc.fontSize(14).text('Junior Frontend Developer');
//       doc.moveDown(1);

//       doc.fontSize(10).text('📍 Tashkent, Uzbekistan  |  🌐 velta.uz');
//       doc.text('📧 ozod20932981@gmail.com  |  💬 @lord_as_09');
//       doc.moveDown(2);

//       doc.fontSize(16).text('TEXNOLOGIYALAR');
//       doc.moveDown(0.5);
//       doc.fontSize(11).text('• Frontend: JavaScript (ES6+), React.js, Vite, Tailwind CSS, daisyUI');
//       doc.text('• Backend & Bot: Node.js, Telegraf, REST API, Serverless Functions');
//       doc.text('• Tools: Git, GitHub, Notion, Vercel');
//       doc.moveDown(2);

//       doc.fontSize(16).text('OXIRGI LOYIHALAR (GitHub API)');
//       doc.moveDown(0.5);

//       if (projects.length === 0) {
//         doc.fontSize(11).text('Loyihalar yuklanishida xatolik yuz berdi.');
//       } else {
//         projects.forEach((repo) => {
//           doc.fontSize(12).text(`• ${repo.name}`);
//           doc.fontSize(10).text(`  Tavsif: ${repo.description}`);
//           doc.fontSize(9).text(`  Link: ${repo.url}`);
//           doc.moveDown(1);
//         });
//       }

//       doc.end();
//     } catch (err) {
//       reject(err);
//     }
//   });
// }

// export default async function handler(req, res) {
//   if (req.method !== 'POST') {
//     return res.status(405).json({ error: 'Method Not Allowed' });
//   }

//   try {
//     const { name, email, phone, message } = req.body;

//     // Saytdan xabar kelganda
//     if (name && message) {
//       if (message.trim().length <= 1) {
//         return res.status(200).json({ success: true, comment: 'Spam ignored' });
//       }

//       const text = `🔔 *Yangi xabar portfoliodan!*\n\n` +
//                    `👤 *Ism:* ${name}\n` +
//                    `📧 *Email:* ${email || 'Ko\'rsatilmagan'}\n` +
//                    `📞 *Telefon:* ${phone || 'Ko\'rsatilmagan'}\n` +
//                    `💬 *Xabar:* ${message}`;
      
//       await bot.telegram.sendMessage(process.env.MY_CHAT_ID, text, { parse_mode: 'Markdown' });
//       return res.status(200).json({ success: true, message: 'Yuborildi' });
//     }

//     // Telegramdan so'rov kelganda
//     if (req.body && req.body.message) {
//       const msgText = req.body.message.text || '';
//       const chatId = req.body.message.chat.id;
//       const messageId = req.body.message.message_id;

//       // Tasodifiy bitta harf yozilganda bot jim turadi
//       if (msgText.trim().length === 1) {
//         return res.status(200).send('OK');
//       }

//       // --- CHATNI TOZALASH BUYRUG'I ---
//       if (msgText === '/clear') {
//         // Oxirgi yuborilgan xabardan boshlab, orqaga qarab 50 ta xabarni o'chirishga urunib ko'radi
//         for (let i = 0; i < 50; i++) {
//           try {
//             await bot.telegram.deleteMessage(chatId, messageId - i);
//           } catch (e) {
//             // Agar xabar eski bo'lsa (48 soatdan ko'p) yoki allaqachon o'chgan bo'lsa, xatolikni o'tkazib yuboradi
//             continue;
//           }
//         }
        
//         // Chat tozalanganidan keyin foydalanuvchiga bildirishnoma yuboramiz
//         const infoMsg = await bot.telegram.sendMessage(chatId, '🧹 *Chat muvaffaqiyatli tozalandi!*', { parse_mode: 'Markdown' });
        
//         // Bu bildirishnoma xabarini ham 5 soniyadan keyin avtomatik o'chirib tashlaydi (Chat butkul toza qolishi uchun)
//         setTimeout(async () => {
//           try {
//             await bot.telegram.deleteMessage(chatId, infoMsg.message_id);
//           } catch (e) {}
//         }, 5000);

//         return res.status(200).send('OK');
//       }

//       // CV buyrug'i
//       if (msgText === '/cv') {
//         await bot.telegram.sendChatAction(chatId, 'upload_document');
        
//         const projects = await getGithubProjects();
//         const pdfBuffer = await createCV(projects);

//         await bot.telegram.sendDocument(chatId, {
//           source: pdfBuffer,
//           filename: 'Ozodbek_Abdukaharov_CV.pdf'
//         }, {
//           caption: '📄 *Siz so\'ragan onlayn rezume!*',
//           parse_mode: 'Markdown'
//         });

//         return res.status(200).send('OK');
//       }
//     }

//     await bot.handleUpdate(req.body, res);

//   } catch (error) {
//     console.error('Serverless Error:', error);
//     return res.status(200).send('OK');
//   }
// }

// ///////////////////////

import { Telegraf } from 'telegraf';
import PDFDocument from 'pdfkit';

const bot = new Telegraf(process.env.BOT_TOKEN);

// Xizmatlar ro'yxati
const services = [
  { name: 'Landing Page', price: '100$ dan', desc: 'Zamonaviy va tezkor veb-sayt.' },
  { name: 'Telegram Bot', price: '50$ dan', desc: 'Avtomatlashtirilgan botlar.' },
  { name: 'API Integration', price: '80$ dan', desc: 'Tizimlararo bog\'liqlik.' }
];

// --- Eski funksiyalaringiz (GitHub va PDF) ---
async function getGithubProjects() {
  try {
    const response = await fetch('https://api.github.com/users/ozod297/repos?sort=updated&per_page=3');
    if (!response.ok) return [];
    const repos = await response.json();
    return repos.map(repo => ({
      name: repo.name,
      description: repo.description || 'Tavsif mavjud emas.',
      url: repo.html_url
    }));
  } catch (error) { return []; }
}

function createCV(projects) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const buffers = [];
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.fontSize(24).text('Ozodbek Abdukaharov', { align: 'left' });
      doc.fontSize(14).text('Junior Frontend Developer');
      doc.moveDown(1);
      doc.fontSize(10).text('📍 Tashkent, Uzbekistan  |  🌐 velta.uz');
      doc.text('📧 ozod20932981@gmail.com  |  💬 @lord_as_09');
      doc.moveDown(2);
      doc.fontSize(16).text('OXIRGI LOYIHALAR');
      doc.moveDown(0.5);
      projects.forEach((repo) => {
        doc.fontSize(12).text(`• ${repo.name}`);
        doc.fontSize(10).text(`   Tavsif: ${repo.description}`);
        doc.moveDown(0.5);
      });
      doc.end();
    } catch (err) { reject(err); }
  });
}

// --- Asosiy Handler ---
export default async function handler(req, res) {
  // 1. Veb-saytdan kelgan xabar
  if (req.method === 'POST' && req.body.name && req.body.message) {
    await bot.telegram.sendMessage(process.env.MY_CHAT_ID, `🔔 Portfoliodan xabar: ${req.body.name}\n💬 ${req.body.message}`);
    return res.status(200).json({ success: true });
  }

  // 2. Telegramdan kelgan so'rovlar
  if (req.body.callback_query || req.body.message) {
    try {
      // Callback (Tugmalar)
      if (req.body.callback_query) {
        const cb = req.body.callback_query;
        const chatId = cb.message.chat.id;

        if (cb.data === 'get_cv') {
          const projects = await getGithubProjects();
          const pdfBuffer = await createCV(projects);
          await bot.telegram.sendDocument(chatId, { source: pdfBuffer, filename: 'CV.pdf' });
        } else if (cb.data === 'show_services') {
          await handleServices(chatId);
        } else if (cb.data === 'order_service') {
          await bot.telegram.sendMessage(chatId, '✅ Buyurtma berish uchun ismingiz va telefon raqamingizni shu yerga yozib qoldiring. Men siz bilan bog\'lanaman.');
        } else if (cb.data === 'clear_chat') {
          await handleClear(chatId, cb.message.message_id);
        }
        await bot.telegram.answerCbQuery(cb.id);
      } 
      // Buyruqlar
      else if (req.body.message.text) {
        const text = req.body.message.text;
        const chatId = req.body.message.chat.id;

        if (text === '/start') {
          await bot.telegram.sendMessage(chatId, 'Salom! Men Ozodbekning botiman. Sizga qanday yordam bera olaman?', {
            reply_markup: { 
              inline_keyboard: [
                [{ text: '📄 CV yuklab olish', callback_data: 'get_cv' }],
                [{ text: '🛠 Xizmatlar va Narxlar', callback_data: 'show_services' }],
                [{ text: '🧹 Chatni tozalash', callback_data: 'clear_chat' }]
              ] 
            }
          });
        } else if (text === '/services') {
          await handleServices(chatId);
        } else if (text === '/clear') {
          await handleClear(chatId, req.body.message.message_id);
        } else if (!text.startsWith('/')) {
          // Mijozdan kelgan buyurtma yoki savolni sizga yo'naltirish
          await bot.telegram.sendMessage(process.env.MY_CHAT_ID, `📩 Yangi mijoz xabari (ID: ${chatId}):\n${text}`);
          await bot.telegram.sendMessage(chatId, 'Xabaringiz qabul qilindi. Tez orada siz bilan bog\'lanaman!');
        }
      }
    } catch (e) { console.error(e); }
  }
  return res.status(200).send('OK');
}

// --- Yordamchi funksiyalar ---
async function handleServices(chatId) {
  let text = '🛠 *Mening xizmatlarim va narxlar:*\n\n';
  services.forEach(s => text += `• *${s.name}*\n💰 Narxi: ${s.price}\n📝 ${s.desc}\n\n`);
  await bot.telegram.sendMessage(chatId, text, {
    parse_mode: 'Markdown',
    reply_markup: { inline_keyboard: [[{ text: '🚀 Hozir buyurtma berish', callback_data: 'order_service' }]] }
  });
}

async function handleClear(chatId, messageId) {
  for (let i = 0; i < 50; i++) {
    try { await bot.telegram.deleteMessage(chatId, messageId - i); } catch (e) { continue; }
  }
  const msg = await bot.telegram.sendMessage(chatId, '✅ Chat tozalandi.');
  setTimeout(() => bot.telegram.deleteMessage(chatId, msg.message_id), 3000);
}