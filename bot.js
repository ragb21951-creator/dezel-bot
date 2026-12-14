const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const client = new Client({ authStrategy: new LocalAuth(), puppeteer: { args: ['--no-sandbox','--disable-setuid-sandbox'] } });
client.on('qr', (qr) => { console.log('QR:'+qr); qrcode.generate(qr,{small:true}); });
client.on('ready', () => { console.log('البوت اشتغل يا بودا'); });
const products = { "1": "تيشيرت ديزل - 250 جنيه", "2": "كوتشي ديزل - 800 جنيه", "3": "كاب ديزل - 150 جنيه" };
client.on('message', async (msg) => {
  let text = msg.body.trim().toLowerCase(); let reply = "";
  if (text=="هاي"||text=="سلام"||text=="hi"||text=="ازيك") reply = "اهلا بيك في محل Dezel\n\nاكتب رقم المنتج:\n1 - تيشيرت ديزل\n2 - كوتشي ديزل\n3 - كاب ديزل\n\nاكتب اوردر عشان تطلب";
  else if (products[text]) reply = products[text] + "\n\nعايز تطلبه؟ اكتب اوردر واكتب عنوانك";
  else if (text.includes("اوردر")||text.includes("اطلب")) reply = "تمام يا وحش\nابعتلي:\n- اسمك\n- عنوانك\n- رقم المنتج";
  else if (text.includes("سعر")||text.includes("بكام")) reply = "الاسعار:\n1 - تيشيرت 250\n2 - كوتشي 800\n3 - كاب 150";
  else return;
  msg.reply(reply);
});
client.initialize();
