const { Telegraf, Markup } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);

const products = {
  'chatgpt': { name: 'ChatGPT Plus', price: 350, cat: 'ai', desc: 'شهر كامل - حساب خاص بيك' },
  'cursor': { name: 'Cursor Pro', price: 400, cat: 'ai', desc: 'شهر - للمبرمجين' },
  'copilot': { name: 'GitHub Copilot', price: 250, cat: 'ai', desc: 'شهر' },
  'midjourney': { name: 'Midjourney', price: 300, cat: 'ai', desc: 'شهر - توليد صور' },
  'canva': { name: 'Canva Pro', price: 120, cat: 'design', desc: 'شهر' },
  'capcut': { name: 'CapCut Pro', price: 150, cat: 'design', desc: 'شهر' },
  'adobe': { name: 'Adobe All Apps', price: 450, cat: 'design', desc: 'شهر - كل برامج ادوبي' },
  'hosting': { name: 'استضافة + دومين', price: 800, cat: 'hosting', desc: 'سنة كاملة' },
  'vps': { name: 'سيرفر VPS', price: 500, cat: 'hosting', desc: 'شهر' },
  'domain': { name: 'دومين .com', price: 350, cat: 'hosting', desc: 'سنة' },
  'netflix': { name: 'Netflix 4K', price: 180, cat: 'fun', desc: 'شهر - 4K' },
  'shahid': { name: 'Shahid VIP', price: 100, cat: 'fun', desc: 'شهر' },
  'bot_service': { name: 'عمل بوت تليجرام', price: 500, cat: 'services', desc: 'يبدأ من 500 - حسب الطلب' },
  'website_service': { name: 'عمل موقع متجر', price: 1500, cat: 'services', desc: 'يبدأ من 1500' },
};

const cats = {
  'ai': '🤖 ذكاء اصطناعي',
  'design': '🎨 تصميم ومونتاج',
  'hosting': '🌐 استضافة وبرمجة',
  'fun': '🎬 حسابات ترفيه',
  'services': '🛠️ خدمات برمجة'
};

let carts = {};

function mainMenu() {
  return Markup.inlineKeyboard([
    [Markup.button.callback('🤖 ذكاء اصطناعي', 'cat_ai')],
    [Markup.button.callback('🎨 تصميم ومونتاج', 'cat_design')],
    [Markup.button.callback('🌐 استضافة وبرمجة', 'cat_hosting')],
    [Markup.button.callback('🎬 حسابات ترفيه', 'cat_fun')],
    [Markup.button.callback('🛠️ خدمات برمجة', 'cat_services')],
    [Markup.button.callback('🛒 سلة التسوق', 'cart')],
  ]);
}

bot.start((ctx) => {
  ctx.reply('اهلا بيك في متجر Dezel 🔥\n\nأدوات برمجة وتطبيقات بأفضل سعر في مصر\n\nاختار القسم:', mainMenu());
});

bot.action(/cat_(.+)/, (ctx) => {
  const cat = ctx.match[1];
  let buttons = [];
  for (let id in products) {
    if (products[id].cat === cat) {
      buttons.push([Markup.button.callback(`${products[id].name} - ${products[id].price} جنيه`, 'prod_' + id)]);
    }
  }
  buttons.push([Markup.button.callback('🔙 رجوع', 'home')]);
  ctx.editMessageText(`قسم ${cats[cat]}:`, Markup.inlineKeyboard(buttons));
});

bot.action(/prod_(.+)/, (ctx) => {
  const p = products[ctx.match[1]];
  ctx.editMessageText(
    `📦 ${p.name}\n\n${p.desc}\n💰 السعر: ${p.price} جنيه`,
    Markup.inlineKeyboard([
      [Markup.button.callback('🛒 أضف للسلة', 'add_' + ctx.match[1])],
      [Markup.button.callback('✅ اطلب دلوقتي', 'buy_' + ctx.match[1])],
      [Markup.button.callback('🔙 رجوع', 'home')],
    ])
  );
});

bot.action(/add_(.+)/, (ctx) => {
  const uid = ctx.from.id;
  if (!carts[uid]) carts[uid] = [];
  carts[uid].push(ctx.match[1]);
  ctx.answerCbQuery('تمت الإضافة للسلة ✅');
});

bot.action('cart', (ctx) => {
  const uid = ctx.from.id;
  const cart = carts[uid] || [];
  if (cart.length === 0) return ctx.editMessageText('سلتك فاضية 😅\nاختار منتج الأول', mainMenu());
  let total = 0, text = '🛒 سلتك:\n\n';
  cart.forEach((id, i) => { text += `${i+1}. ${products[id].name} - ${products[id].price} جنيه\n`; total += products[id].price; });
  text += `\n💰 الإجمالي: ${total} جنيه`;
  ctx.editMessageText(text, Markup.inlineKeyboard([
    [Markup.button.callback('✅ اتمام الطلب', 'checkout')],
    [Markup.button.callback('🗑️ مسح السلة', 'clear')],
    [Markup.button.callback('🔙 رجوع', 'home')],
  ]));
});

bot.action('clear', (ctx) => { carts[ctx.from.id] = []; ctx.editMessageText('تم مسح السلة', mainMenu()); });

bot.action(/buy_(.+)/, (ctx) => {
  const p = products[ctx.match[1]];
  ctx.reply(`تمام يا وحش 🔥\n\nانت طلبت: ${p.name}\nالسعر: ${p.price} جنيه\n\nابعتلي:\n- اسمك\n- رقم الواتساب\n- طريقة الدفع (فودافون كاش / انستا باي)\n\nوهتواصل معاك للتفعيل في اسرع وقت`);
});

bot.action('checkout', (ctx) => {
  ctx.reply('تمام يا وحش 🔥\n\nابعتلي:\n- اسمك\n- رقم الواتساب\n- طريقة الدفع (فودافون كاش / انستا باي)\n\nوهتواصل معاك للتفعيل');
});

bot.action('home', (ctx) => { ctx.editMessageText('اهلا بيك في متجر Dezel 🔥\n\nاختار القسم:', mainMenu()); });

bot.launch();
console.log('البوت اشتغل');
