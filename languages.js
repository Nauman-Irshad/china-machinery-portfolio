"use strict";
// Translations are shared by every page. Preserve original nodes for switching back.
const phrases=[
["Contact and appointments","联系与预约","お問い合わせ・予約","رابطہ اور ملاقاتیں","संपर्क और अपॉइंटमेंट","যোগাযোগ ও অ্যাপয়েন্টমেন্ট"],
["Equipment for your process","适合您的工艺设备","工程に合った設備","آپ کے عمل کے لیے مشینری","आपकी प्रक्रिया के लिए मशीनें","আপনার প্রক্রিয়ার জন্য যন্ত্র"],
["Export enquiries from neighbouring markets","周边市场出口咨询","近隣市場からの輸出相談","پڑوسی منڈیوں سے برآمدی استفسارات","पड़ोसी बाजारों से निर्यात पूछताछ","প্রতিবেশী বাজার থেকে রপ্তানি অনুসন্ধান"],
["From enquiry to delivery planning","从咨询到交付规划","お問い合わせから納品計画まで","استفسار سے ترسیل کی منصوبہ بندی تک","पूछताछ से डिलीवरी योजना तक","অনুসন্ধান থেকে ডেলিভারি পরিকল্পনা"],
["Looking for a specific machine?","寻找特定设备？","特定の機械をお探しですか？","کسی خاص مشین کی تلاش ہے؟","कोई खास मशीन चाहिए?","বিশেষ কোনো যন্ত্র খুঁজছেন?"],
["Request actual operating footage","请求实际运行视频","実際の稼働映像を依頼","اصل آپریشن کی ویڈیو مانگیں","असली संचालन वीडियो माँगें","প্রকৃত চলার ভিডিও চান"],
["Second-hand machinery for growing food businesses.","为成长中的食品企业提供二手机械。","成長する食品企業向けの中古機械。","بڑھتے فوڈ کاروباروں کے لیے استعمال شدہ مشینری۔","बढ़ते खाद्य व्यवसायों के लिए पुरानी मशीनरी।","বর্ধনশীল খাদ্য ব্যবসার জন্য ব্যবহৃত যন্ত্রপাতি।"],
["Before placing an order","下单前","注文前に","آرڈر سے پہلے","ऑर्डर देने से पहले","অর্ডারের আগে"],
["Commercial quotation","商业报价","商業見積もり","تجارتی قیمت","व्यावसायिक कोटेशन","বাণিজ্যিক মূল্যপ্রস্তাব"],
["Condition & inspection","状况与检验","状態・検査","حالت اور معائنہ","स्थिति और निरीक्षण","অবস্থা ও পরিদর্শন"],
["Equipment sourcing","设备采购","設備調達","مشینری کی فراہمی","मशीन की आपूर्ति","যন্ত্র সংগ্রহ"],
["Export coordination","出口协调","輸出調整","برآمدی رابطہ","निर्यात समन्वय","রপ্তানি সমন্বয়"],
["Where are you importing to?","您要进口到哪里？","輸入先はどちらですか？","آپ کہاں درآمد کر رہے ہیں؟","आप कहाँ आयात कर रहे हैं?","কোথায় আমদানি করছেন?"],
["Your quotation request","您的报价请求","お見積もり依頼","آپ کی قیمت کی درخواست","आपका कोटेशन अनुरोध","আপনার মূল্যপ্রস্তাব অনুরোধ"],

["Home","首页","ホーム","ہوم","होम","হোম"],
["Equipment","设备","設備","مشینری","मशीनें","যন্ত্রপাতি"],
["Solutions","解决方案","ソリューション","حل","समाधान","সমাধান"],
["Services","服务","サービス","خدمات","सेवाएँ","সেবা"],
["About","关于","会社情報","ہمارے بارے میں","हमारे बारे में","আমাদের সম্পর্কে"],
["Contact","联系我们","お問い合わせ","رابطہ","संपर्क","যোগাযোগ"],
["SECOND-HAND FOOD PROCESSING EQUIPMENT","二手食品加工设备","中古食品加工設備","استعمال شدہ فوڈ پروسیسنگ مشینری","सेकंड-हैंड खाद्य प्रसंस्करण मशीनरी","ব্যবহৃত খাদ্য প্রক্রিয়াকরণ যন্ত্রপাতি"],
["Practical machinery.","实用机械。","実用的な機械。","عملی مشینری۔","उपयोगी मशीनरी।","ব্যবহারিক যন্ত্রপাতি।"],
["Real production value.","真正的生产价值。","生産に確かな価値を。","پیداوار کی حقیقی قدر۔","उत्पादन में वास्तविक मूल्य।","উৎপাদনে প্রকৃত মূল্য।"],
["Source pre-owned food processing machinery from China. Explore our equipment, review technical references and request machine-specific pricing, condition information and operating videos.","从中国采购二手食品加工机械。浏览设备、查看技术资料并询问价格、状况和运行视频。","中国の中古食品加工機械を探せます。設備や技術資料を確認し、価格、状態、動作動画をお問い合わせください。","چین سے استعمال شدہ فوڈ پروسیسنگ مشینری حاصل کریں۔ آلات دیکھیں اور قیمت، حالت اور ویڈیوز کی درخواست کریں۔","चीन से इस्तेमाल की गई खाद्य प्रसंस्करण मशीनरी देखें। कीमत, स्थिति और संचालन वीडियो का अनुरोध करें।","চীন থেকে ব্যবহৃত খাদ্য প্রক্রিয়াকরণ যন্ত্রপাতি দেখুন। দাম, অবস্থা ও ভিডিওর জন্য অনুরোধ করুন।"],
["Browse equipment","浏览设备","設備を見る","مشینری دیکھیں","मशीनें देखें","যন্ত্রপাতি দেখুন"],
["Request a quotation","请求报价","見積もりを依頼","قیمت کی درخواست","कोटेशन माँगें","দামের প্রস্তাব চান"],
["EQUIPMENT DIRECTORY","设备目录","設備一覧","مشینری کی فہرست","मशीन निर्देशिका","যন্ত্রের তালিকা"],
["Explore by category","按类别浏览","カテゴリー別に見る","زمرے کے لحاظ سے دیکھیں","श्रेणी के अनुसार देखें","বিভাগ অনুযায়ী দেখুন"],
["Browse all machinery","浏览所有机械","全機械を見る","تمام مشینری دیکھیں","सभी मशीनें देखें","সব যন্ত্রপাতি দেখুন"],
["Cutting & slicing","切割与切片","切断・スライス","کٹائی اور سلائسنگ","कटिंग और स्लाइसिंग","কাটা ও স্লাইসিং"],
["Thermal processing","热处理","加熱処理","حرارتی پروسیسنگ","ताप प्रसंस्करण","তাপ প্রক্রিয়াকরণ"],
["Dewatering & pressing","脱水与压榨","脱水・圧搾","پانی نکالنا اور دبانا","जल निकासी और प्रेसिंग","পানি অপসারণ ও প্রেসিং"],
["Material handling","物料输送","搬送","مواد کی ترسیل","सामग्री परिवहन","উপাদান পরিবহন"],
["MACHINERY CATALOG","机械目录","機械カタログ","مشینری کیٹلاگ","मशीनरी कैटलॉग","যন্ত্রের ক্যাটালগ"],
["Featured equipment","精选设备","注目の設備","نمایاں مشینری","प्रमुख मशीनें","বিশেষ যন্ত্রপাতি"],
["All machinery","所有机械","すべての機械","تمام مشینیں","सभी मशीनें","সব যন্ত্র"],
["Cutting","切割","切断","کٹائی","कटिंग","কাটা"],
["Thermal","热处理","加熱","حرارتی","ताप","তাপ"],
["Dewatering","脱水","脱水","پانی نکالنا","जल निकासी","পানি অপসারণ"],
["Conveying","输送","搬送","ترسیل","परिवहन","পরিবহন"],
["Search machinery","搜索机械","機械を検索","مشینری تلاش کریں","मशीन खोजें","যন্ত্র খুঁজুন"],
["Sort:","排序：","並び替え","ترتیب","क्रम","সাজান"],
["Featured","精选","おすすめ","نمایاں","प्रमुख","বিশেষ"],
["Name A–Z","名称排序","名前順","نام کے مطابق","नाम के अनुसार","নাম অনুযায়ী"],
["Category","类别","カテゴリー","زمرہ","श्रेणी","বিভাগ"],
["View details","查看详情","詳細を見る","تفصیلات دیکھیں","विवरण देखें","বিস্তারিত দেখুন"],
["Price & video","价格与视频","価格・動画","قیمت اور ویڈیو","कीमत और वीडियो","দাম ও ভিডিও"],
["Add to cart","加入购物车","カートに追加","کارٹ میں شامل کریں","कार्ट में जोड़ें","কার্টে যোগ করুন"],
["Added to cart","已加入购物车","カートに追加済み","کارٹ میں شامل ہے","कार्ट में जोड़ा गया","কার্টে যোগ হয়েছে"],
["Cart","购物车","カート","کارٹ","कार्ट","কার্ট"],
["Request an appointment","预约","予約を依頼","ملاقات کی درخواست","अपॉइंटमेंट का अनुरोध","অ্যাপয়েন্টমেন্ট চান"],
["Request price & video","询问价格与视频","価格・動画を依頼","قیمت اور ویڈیو مانگیں","कीमत और वीडियो माँगें","দাম ও ভিডিও চান"],
["Full name","姓名","氏名","پورا نام","पूरा नाम","পুরো নাম"],
["Business name","企业名称","会社名","کاروبار کا نام","व्यवसाय का नाम","ব্যবসার নাম"],
["Email or phone","邮箱或电话","メールまたは電話","ای میل یا فون","ईमेल या फोन","ইমেইল বা ফোন"],
["Destination country","目的地国家","配送先の国","منزل کا ملک","गंतव्य देश","গন্তব্য দেশ"],
["Equipment and requirements","设备与需求","設備と要件","مشینری اور ضروریات","मशीन और आवश्यकताएँ","যন্ত্র ও প্রয়োজন"],
["Prepare request","准备请求","依頼を作成","درخواست تیار کریں","अनुरोध तैयार करें","অনুরোধ তৈরি করুন"],
["Contact supplier","联系供应商","業者に連絡","سپلائر سے رابطہ","आपूर्तिकर्ता से संपर्क","সরবরাহকারীর সঙ্গে যোগাযোগ"],
["WhatsApp","WhatsApp","WhatsApp","WhatsApp","WhatsApp","WhatsApp"],
["Centrifuge outlet conveyor","离心机出口输送机","遠心機排出コンベヤー","سینٹری فیوج آؤٹ لیٹ کنویئر","सेंट्रीफ्यूज आउटलेट कन्वेयर","সেন্ট্রিফিউজ আউটলেট কনভেয়র"],
["Vegetable dewatering centrifuge","蔬菜脱水离心机","野菜脱水遠心機","سبزیوں کا پانی نکالنے والا سینٹری فیوج","सब्जी डीवॉटरिंग सेंट्रीफ्यूज","সবজি পানি অপসারণ সেন্ট্রিফিউজ"],
["Rotary blancher","旋转式漂烫机","ロータリーブランチャー","روٹری بلانچر","रोटरी ब्लांचर","রোটারি ব্লাঞ্চার"],
["Vegetable dicing machine","蔬菜切丁机","野菜ダイサー","سبزی کاٹنے کی مشین","सब्जी डाइसिंग मशीन","সবজি ডাইসিং মেশিন"],
["Blanching kettle","漂烫锅","ブランチング釜","بلانچنگ کیٹل","ब्लांचिंग केतली","ব্লাঞ্চিং কেটলি"],
["Belt press","带式压榨机","ベルトプレス","بیلٹ پریس","बेल्ट प्रेस","বেল্ট প্রেস"],
["Garlic slicer","大蒜切片机","ニンニクスライサー","لہسن سلائسر","लहसुन स्लाइसर","রসুন স্লাইসার"]
];
const langs=['en','zh','ja','ur','hi','bn'];
const picker=document.getElementById('language-select');
const original=new WeakMap();
let language='en';
try{language=localStorage.getItem('eastbridge-language')||'en'}catch(e){}
if(!langs.includes(language))language='en';
function translate(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;
 while(node=walker.nextNode()){
  if(!node.parentElement||node.parentElement.closest('script,style,svg,textarea,option,select,.language-picker'))continue;
  if(!original.has(node))original.set(node,node.nodeValue);
  const raw=original.get(node),key=raw.trim();
  const row=phrases.find(r=>r[0]===key);
  const value=row?row[langs.indexOf(language)]:key;
  const next=raw.replace(key,value);
  if(node.nodeValue!==next)node.nodeValue=next;
 }
}
function setLanguage(l){
 language=langs.includes(l)?l:'en';picker.value=language;
 document.documentElement.lang=language;document.documentElement.dir=language==='ur'?'rtl':'ltr';
 try{localStorage.setItem('eastbridge-language',language)}catch(e){}
 translate(document.body);
}
picker.addEventListener('change',()=>setLanguage(picker.value));
setLanguage(language);
new MutationObserver(records=>{
 for(const r of records)for(const n of r.addedNodes){
  if(n.nodeType===1)translate(n);
  else if(n.nodeType===3&&n.parentElement)translate(n.parentElement);
 }
}).observe(document.body,{childList:true,subtree:true});
