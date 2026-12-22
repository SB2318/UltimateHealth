import type { FullEditorialData } from "./karimul-haque-editorial";
import { KARIMUL_HAQUE_EDITORIAL } from "./karimul-haque-editorial";

type LocalizedMeta = Pick<
  FullEditorialData,
  "title" | "subtitle" | "location" | "category" | "recognition" | "readButtonLabel" | "verifiedBadgeLabel" | "sourcesHeading" | "editorialNote" | "sections"
>;

const LOCALIZED_EDITORIALS: Record<string, LocalizedMeta> = {
  hi: {
    title: "करीमुल हक: वह इंसान जो अपने गाँव के लिए एम्बुलेंस बन गया",
    subtitle: "एक चाय बागान कर्मकार की असाधारण कहानी, जिसने मोटरसाइकिल से ग्रामीण स्वास्थ्य असमानता को चुनौती दी—गरीबी, उपहास, बीमारी और अधूरे सपनों से जूझते हुए।",
    location: "धलाबाड़ी, जलपाईगुड़ी, पश्चिम बंगाल, भारत",
    category: "स्वास्थ्य सुलभता · सामुदायिक स्वास्थ्य · सामाजिक प्रभाव",
    recognition: "पद्म श्री, 2017",
    readButtonLabel: "पूरा संपादकीय पढ़ें (12 अध्याय)",
    verifiedBadgeLabel: "स्रोत-सत्यापित संपादकीय",
    sourcesHeading: "सत्यापित प्राथमिक स्रोत एवं संदर्भ",
    editorialNote: "UltimateHealth — Minimal Information. Real Information. यह संपादकीय प्रकाशित साक्षात्कारों, संस्थागत रिपोर्टों और समाचार कवरेज पर आधारित है। आरोपों को स्थापित तथ्यों के बजाय रिपोर्ट किए गए आरोपों के रूप में प्रस्तुत किया गया है।",
    sections: [
      { heading: "1. दुनिया के 'एम्बुलेंस दादा' जानने से पहले", paragraphs: ["करीमुल हक, जिन्हें एम्बुलेंस दादा के नाम से जाना जाता है, जलपाईगुड़ी के धलाबाड़ी गाँव के एक चाय बागान कर्मकार थे।", "1991 (अल जज़ीरा) या 1995 (इंफोसिस फाउंडेशन रिपोर्ट) में समय पर एम्बुलेंस न मिलने के कारण उनकी माँ जफरन नेसा का निधन हो गया। इस त्रासदी ने उनके जीवन का उद्देश्य तय किया: कोई और परिवार ऐसी बेबसी न झेले।"] },
      { heading: "2. एक विचार जिस पर पहले लोग हँसे", paragraphs: ["उनके पास अस्पताल या एम्बुलेंस बेड़ा नहीं था—सिर्फ एक साधारण मोटरसाइकिल थी। 2016 में हिंदुस्तान टाइम्स के अनुसार, शुरुआत में लोगों ने उनका मज़ाक उड़ाया।", "जब उनके सहकर्मी अज़ीज़ुल काम के दौरान बेहोश हुए, तो करीमुल ने उन्हें मोटरसाइकिल से ~50 किमी दूर जलपाईगुड़ी सदर अस्पताल पहुँचाया और उनकी जान बचाई।"] },
      { heading: "3. गरीब होते हुए दूसरों की मदद करने की कीमत", paragraphs: ["2016 में हिंदुस्तान टाइम्स ने रिपोर्ट किया कि वे चाय बागान में ~₹4,000 प्रतिमाह कमाते थे और आधी कमाई मरीजों के ईंधन व दवाओं पर खर्च करते थे।", "एक समाज एक व्यक्ति के व्यक्तिगत त्याग पर बुनियादी आपातकालीन परिवहन के लिए निर्भर नहीं रह सकता।"] },
      { heading: "4. जब एक मोटरसाइकिल पूरे समुदाय की जीवनरेखा बनी", paragraphs: ["उनकी सेवा धलाबाड़ी के आसपास लगभग 20 गाँवों तक फैली। उन्होंने आदिवासी क्षेत्रों में स्वास्थ्य शिविर भी लगाए।", "बजाज ऑटो ने उन्हें साइडकार युक्त विशेष मोटरसाइकिल दी और 2017 में भारत सरकार ने उन्हें पद्म श्री से सम्मानित किया।"] },
      { heading: "5. एक-व्यक्ति आपातकालीन सेवा की सीमाएँ", paragraphs: ["एक व्यक्ति हर जगह एक साथ मौजूद नहीं हो सकता। 2021 में द टेलीग्राफ ने रिपोर्ट किया कि कई बार एक मरीज के साथ होने के कारण वे दूसरे तक नहीं पहुँच पाते थे।", "आपातकालीन स्वास्थ्य सेवा के लिए प्रशिक्षित कर्मियों, एम्बुलेंस, सड़कों और अस्पतालों की व्यवस्था आवश्यक है।"] },
      { heading: "6. वह दिन जब टूटे पुल ने मोटरसाइकिल रोक दी", paragraphs: ["सितंबर 2021 में चेल नदी पर अपर्याप्त बाँस के पुल के कारण वे मरीज को मालबाजार सुपर स्पेशियलिटी अस्पताल नहीं ले जा सके।", "एक मोटरसाइकिल संकरी सड़क पार कर सकती है, लेकिन पक्के पुल और सार्वजनिक बुनियादी ढांचे की जगह नहीं ले सकती।"] },
      { heading: "7. दूसरों की मदद करने वाले ने अपने इलाज के लिए संघर्ष किया", paragraphs: ["अगस्त 2019 में पीटीआई ने रिपोर्ट किया कि वे नेत्र रोग से पीड़ित थे, जिसके मासिक इंजेक्शन का खर्च ~₹12,000 था जिसे वे वहन नहीं कर पा रहे थे।", "बाद में एल वी प्रसाद नेत्र संस्थान ने उनका निःशुल्क इलाज किया।"] },
      { heading: "8. अस्पताल का सपना और आर्थिक हकीकत", paragraphs: ["उन्होंने सामुदायिक अस्पताल के लिए अपनी ~0.88 एकड़ भूमि दान की। 2019 में पूर्व सांसद से ₹3.27 लाख मिले और बाद में इंफोसिस फाउंडेशन ने पहली मंजिल के निर्माण में सहायता की।"] },
      { heading: "9. मान्यता, रॉयल्टी और श्रेय का सवाल", paragraphs: ["उनके जीवन पर 'बाइक एम्बुलेंस दादा' किताब और फिल्म बनी। दिसंबर 2026 में उत्तर बंग संबाद ने रिपोर्ट किया कि करीमुल ने कथित ₹25,000 रॉयल्टी को लेकर सवाल उठाए, जिसे लेखक बिस्वजीत झा ने प्रकाशक भुगतान से जोड़कर स्पष्ट किया।"] },
      { heading: "10. सार्वजनिक सम्मान के पीछे का संवेदनशील इंसान", paragraphs: ["जनवरी 2026 में हृदय संबंधी आपात स्थिति के बाद कोलकाता के अस्पताल में उन्हें पेसमेकर लगाया गया (आनंदबाजार पत्रिका)। मदद करने वालों को भी स्वास्थ्य सुरक्षा और गरिमा की आवश्यकता है।"] },
      { heading: "11. ग्रामीण स्वास्थ्य सेवा की संरचनात्मक कमियाँ", paragraphs: ["भौगोलिक और आर्थिक सुलभता, एम्बुलेंस नेटवर्क, सड़कें, पुल और सामुदायिक स्वास्थ्य ढांचा—ये सभी किसी एक व्यक्ति के भरोसे नहीं छोड़े जा सकते।"] },
      { heading: "12. प्रेरणा से आगे: समाज को क्या सीखना चाहिए?", paragraphs: ["किसी को 'हीरो' कहकर संस्थागत जिम्मेदारियों से बचना ठीक नहीं। हमें पूछना चाहिए कि गाँवों में एम्बुलेंस और पक्के पुल क्यों नहीं हैं।"] },
      { heading: "निष्कर्ष: वे वह एम्बुलेंस बने जो उनके गाँव के पास नहीं थी", paragraphs: ["हमें करीमुल हक का सम्मान करना चाहिए, लेकिन ऐसा समाज बनाना चाहिए जहाँ किसी को एम्बुलेंस की कमी के कारण 'एम्बुलेंस दादा' न बनना पड़े।"] }
    ]
  },
  bn: {
    title: "করিমুল হক: গ্রামের অ্যাম্বুলেন্স না থাকায় যিনি নিজেই অ্যাম্বুলেন্স হয়ে উঠেছিলেন",
    subtitle: "একজন চা বাগান শ্রমিকের অসাধারণ গল্প, যিনি মোটরসাইকেল নিয়ে গ্রামীণ স্বাস্থ্য বৈষম্যকে চ্যালেঞ্জ করেছিলেন—দারিদ্র্য, উপহাস, অসুস্থতা ও অপূর্ণ স্বপ্নের মাঝেও।",
    location: "ধলাবাড়ি, জলপাইগুড়ি, পশ্চিমবঙ্গ, ভারত",
    category: "স্বাস্থ্যসেবার সহজলভ্যতা · কমিউনিটি স্বাস্থ্য · সামাজিক প্রভাব",
    recognition: "পদ্মশ্রী, ২০১৭",
    readButtonLabel: "সম্পূর্ণ সম্পাদকীয় পড়ুন (১২টি অধ্যায়)",
    verifiedBadgeLabel: "উৎস-যাচাইকৃত সম্পাদকীয়",
    sourcesHeading: "যাচাইকৃত প্রাথমিক উৎস ও তথ্যসূত্র",
    editorialNote: "UltimateHealth — Minimal Information. Real Information. এই সম্পাদকীয়টি প্রকাশিত সাক্ষাৎকার, প্রাতিষ্ঠানিক প্রতিবেদন ও সংবাদ সূত্রের ওপর ভিত্তি করে রচিত।",
    sections: [
      { heading: "১. 'অ্যাম্বুলেন্স দাদা' হওয়ার আগের কথা", paragraphs: ["জলপাইগুড়ির ধলাবাড়ি গ্রামের চা বাগান শ্রমিক করিমুল হক ১৯৯১ (আল জাজিরা) বা ১৯৯৫ (ইনফোসিস ফাউন্ডেশন) সালে সময়মতো অ্যাম্বুলেন্স না পাওয়ায় তাঁর মা জাফরান নেসাকে হারান।", "সেই শোক থেকেই তিনি প্রতিজ্ঞা করেন—আর কোনো পরিবার যেন চিকিৎসার অভাবে প্রিয়জন না হারায়।"] },
      { heading: "২. যে উদ্যোগে মানুষ প্রথমে হেসেছিল", paragraphs: ["২০১৬ সালে হিন্দুস্তান টাইমস জানায়, মোটরসাইকেলে রোগী বহনের কথা শুনে প্রথমে মানুষ তাঁকে উপহাস করেছিল।", "সহকর্মী আজিজুল অসুস্থ হলে করিমুল তাঁকে ~৫০ কিমি দূরে জলপাইগুড়ি সদর হাসপাতালে নিয়ে গিয়ে প্রাণ বাঁচান।"] },
      { heading: "৩. দরিদ্র হয়েও অন্যকে সাহায্য করার মূল্য", paragraphs: ["চা বাগানে ~₹৪,০০০ মাসিক আয়ের অর্ধেকই তিনি রোগীদের জ্বালানি ও ওষুধে ব্যয় করতেন। ব্যক্তিগত ত্যাগের ওপর কোনো স্বাস্থ্য ব্যবস্থা নির্ভর করতে পারে না।"] },
      { heading: "৪. একটি মোটরসাইকেল যখন ২০টি গ্রামের জীবনরেখা", paragraphs: ["ধলাবাড়ির প্রায় ২০টি গ্রামে তিনি বিনামূল্যে সেবা দেন। বাজাজ অটো তাঁকে সাইডকার মোটরসাইকেল দেয় এবং ২০১৭ সালে ভারত সরকার তাঁকে পদ্মশ্রী প্রদান করে।"] },
      { heading: "৫. একজন মানুষের সীমাবদ্ধতা", paragraphs: ["২০২১ সালে দ্য টেলিগ্রাফ জানায়, এক রোগীকে নিয়ে ব্যস্ত থাকলে অন্য রোগীর কাছে পৌঁছানো তাঁর পক্ষে সম্ভব হতো না।"] },
      { heading: "৬. ভাঙা সেতু যখন মোটরসাইকেল থামিয়ে দিল", paragraphs: ["২০২১ সালের সেপ্টেম্বরে চেল নদীর দুর্বল বাঁশের সেতুর কারণে তিনি রোগী নিয়ে মালবাজার হাসপাতালে পৌঁছাতে পারেননি।"] },
      { heading: "৭. নিজের চিকিৎসার খরচ জোগাতে সংগ্রাম", paragraphs: ["২০১৯ সালে চোখের রেটিনার সমস্যায় তাঁর মাসে ~₹১২,০০০ খরচের প্রয়োজন হয়। পরে এল ভি প্রসাদ আই ইনস্টিটিউট তাঁর চিকিৎসা করে।"] },
      { heading: "৮. হাসপাতালের স্বপ্ন ও আর্থিক বাস্তবতা", paragraphs: ["হাসপাতালের জন্য তিনি ০.৮৮ একর জমি দান করেন। ইনফোসিস ফাউন্ডেশনের অনুদানে দোতলার কাজ শুরু হলেও পূর্ণাঙ্গ হাসপাতাল পরিচালনার জন্য স্থায়ী সহায়তা প্রয়োজন।"] },
      { heading: "৯. স্বীকৃতি ও রয়্যালটি বিতর্ক", paragraphs: ["২০২৬ সালের ডিসেম্বরে উত্তরবঙ্গ সংবাদে প্রকাশিত প্রতিবেদনে জীবনী ও চলচ্চিত্রের রয়্যালটি (অভিযোগ ₹২৫,০০০) নিয়ে বিতর্ক উঠে আসে।"] },
      { heading: "১০. সম্মানের আড়ালে থাকা মানুষটিও দুর্বল", paragraphs: ["২০২৬ সালের জানুয়ারিতে হৃদরোগের পর কলকাতায় তাঁর পেসমেকার বসানো হয় (আনন্দবাজার পত্রিকা)।"] },
      { heading: "১১. গ্রামীণ স্বাস্থ্য পরিকাঠামোর সংকট", paragraphs: ["ভৌগোলিক দূরত্ব, আর্থিক সামর্থ্য, অ্যাম্বুলেন্স ও সেতুর অভাব—এই কাঠামোগত সমস্যাগুলোর সমাধান জরুরি।"] },
      { heading: "১২. অনুপ্রেরণার বাইরে সমাজের শিক্ষা", paragraphs: ["শুধু 'নায়ক' বলে প্রশংসা না করে, গ্রামীণ স্বাস্থ্য পরিকাঠামো শক্তিশালী করার দায়িত্ব প্রতিষ্ঠানের।"] },
      { heading: "উপসংহার: গ্রামের অ্যাম্বুলেন্স না থাকায় যিনি অ্যাম্বুলেন্স হয়েছিলেন", paragraphs: ["আমাদের এমন সমাজ গড়তে হবে যেখানে অ্যাম্বুলেন্সের অভাবে আর কাউকে 'অ্যাম্বুলেন্স দাদা' হতে না হয়।"] }
    ]
  },
  ta: {
    title: "கரிமுல் ஹக்: கிராமத்திற்கு ஆம்புலன்ஸ் இல்லாதபோது தானே ஆம்புலன்ஸாக மாறிய மனிதர்",
    subtitle: "ஏழ்மை, கேலி, உடல்நலக்குறைவு ஆகியவற்றுக்கு இடையிலும் மோட்டார் சைக்கிள் மூலம் கிராமப்புற சுகாதார சமத்துவமின்மையை எதிர்த்துப் போராடிய தேயிலைத் தோட்டத் தொழிலாளரின் கதை.",
    location: "தலாபாரி, ஜல்பைகுரி, மேற்கு வங்காளம், இந்தியா",
    category: "சுகாதார அணுகல் · சமூக சுகாதாரம் · சமூக தாக்கம்",
    recognition: "பத்மஸ்ரீ, 2017",
    readButtonLabel: "முழு கட்டுரையைப் படிக்கவும் (12 அத்தியாயங்கள்)",
    verifiedBadgeLabel: "ஆதாரம்-சரிபார்க்கப்பட்ட கட்டுரை",
    sourcesHeading: "சரிபார்க்கப்பட்ட முதன்மை ஆதாரங்கள்",
    editorialNote: "UltimateHealth — Minimal Information. Real Information. இந்தக் கட்டுரை வெளியிடப்பட்ட நேர்காணல்கள் மற்றும் செய்தி அறிக்கைகளின் அடிப்படையில் உருவாக்கப்பட்டது.",
    sections: [
      { heading: "1. உலகம் 'ஆம்புலன்ஸ் தாதா' என அறிவதற்கு முன்", paragraphs: ["1991 (அல் ஜசீரா) அல்லது 1995 (இன்ஃபோசிஸ் அறிக்கை) இல் ஆம்புலன்ஸ் கிடைக்காததால் தாயார் ஜஃபரான் நேசாவை இழந்த பிறகு, கரிமுல் ஹக் மற்ற குடும்பங்களுக்கு உதவ முடிவு செய்தார்."] },
      { heading: "2. முதலில் கேலி செய்யப்பட்ட யோசனை", paragraphs: ["மோட்டார் சைக்கிளில் நோயாளிகளை அழைத்துச் சென்றபோது மக்கள் சிரித்தனர்; ஆனால் சக ஊழியர் அஜீசுலை ~50 கி.மீ மருத்துவமனைக்குக் கொண்டு சென்று உயிர் காப்பாற்றினார்."] },
      { heading: "3. ஏழ்மையிலும் உதவியதன் விலை", paragraphs: ["~₹4,000 மாதச் சம்பளத்தில் பாதியை எரிபொருள் மற்றும் மருந்துகளுக்குச் செலவிட்டார்."] },
      { heading: "4. 20 கிராமங்களின் உயிர்நாடி", paragraphs: ["சுமார் 20 கிராமங்களுக்கு இலவச சேவை வழங்கினார்; 2017-இல் பத்மஸ்ரீ விருது பெற்றார்."] },
      { heading: "5. ஒரு தனிமனித சேவையின் வரம்புகள்", paragraphs: ["ஒருவரால் எல்லா இடங்களுக்கும் ஒரே நேரத்தில் செல்ல முடியாது; முழுமையான ஆம்புலன்ஸ் கட்டமைப்பு அவசியம்."] },
      { heading: "6. உடைந்த பாலம் தடுத்த நாள்", paragraphs: ["செப்டம்பர் 2021-இல் செல் நதியின் மூங்கில் பாலம் காரணமாக மருத்துவமனைக்குச் செல்ல முடியவில்லை."] },
      { heading: "7. சொந்த சிகிச்சைக்கான போராட்டம்", paragraphs: ["2019-இல் கண் சிகிச்சைக்கு மாதம் ~₹12,000 தேவைப்பட்ட நிலையில் எல்.வி. பிரசாத் கண் மருத்துவமனை உதவியது."] },
      { heading: "8. மருத்துவமனைக் கனவு", paragraphs: ["மருத்துவமனைக்காக 0.88 ஏக்கர் நிலம் தானம் செய்தார்; இன்ஃபோசிஸ் அறக்கட்டளை கட்டுமானத்திற்கு உதவியது."] },
      { heading: "9. அங்கீகாரம் & ராயல்டி சர்ச்சை", paragraphs: ["டிசம்பர் 2026-இல் அவரது வாழ்க்கை வரலாறு மற்றும் திரைப்பட உரிமைத்தொகை (₹25,000) குறித்து சர்ச்சை எழுந்தது."] },
      { heading: "10. மனிதப் பலவீனம்", paragraphs: ["ஜனவரி 2026-இல் இதயப் பிரச்சினை காரணமாக கொல்கத்தாவில் பேஸ்மேக்கர் பொருத்தப்பட்டது."] },
      { heading: "11. கிராமப்புற சுகாதாரப் பாடங்கள்", paragraphs: ["தொலைதூர கிராமங்களுக்கு நம்பகமான ஆம்புலன்ஸ் மற்றும் சாலை வசதிகள் அவசியம்."] },
      { heading: "12. சமூகம் கற்க வேண்டியது", paragraphs: ["ஒரு தனிநபரின் தியாகத்தை மட்டுமே நம்பாமல் அரசு மற்றும் நிறுவனங்கள் பொறுப்பேற்க வேண்டும்."] },
      { heading: "முடிவுரை", paragraphs: ["கிராமத்தில் ஆம்புலன்ஸ் இல்லாததால் யாரும் 'ஆம்புலன்ஸ் தாதா' ஆக வேண்டிய சூழல் இல்லாத சமூகத்தை உருவாக்குவோம்."] }
    ]
  },
  or: {
    title: "କରିମୁଲ ହକ୍: ଗାଁରେ ଆମ୍ବୁଲାନ୍ସ ନଥିବାରୁ ଯିଏ ନିଜେ ଆମ୍ବୁଲାନ୍ସ ପାଲଟିଥିଲେ",
    subtitle: "ଦାରିଦ୍ର୍ୟ, ଉପହାସ ଏବଂ ଅସୁସ୍ଥତା ସତ୍ତ୍ୱେ ମୋଟରସାଇକେଲରେ ଗ୍ରାମୀଣ ସ୍ୱାସ୍ଥ୍ୟ ଅସମାନତା ବିରୁଦ୍ଧରେ ଲଢ଼ିଥିବା ଜଣେ ଚା ବଗିଚା ଶ୍ରମିକଙ୍କ କାହାଣୀ।",
    location: "ଧଳାବାଡ଼ି, ଜଳପାଇଗୁଡ଼ି, ପଶ୍ଚିମବଙ୍ଗ, ଭାରତ",
    category: "ସ୍ୱାସ୍ଥ୍ୟସେବା ସୁଲଭତା · ସାମୁଦାୟିକ ସ୍ୱାସ୍ଥ୍ୟ",
    recognition: "ପଦ୍ମଶ୍ରୀ, ୨୦୧୭",
    readButtonLabel: "ସମ୍ପୂର୍ଣ୍ଣ ସମ୍ପାଦକୀୟ ପଢ଼ନ୍ତୁ (୧୨ ଅଧ୍ୟାୟ)",
    verifiedBadgeLabel: "ଉତ୍ସ-ଯାଞ୍ଚିତ ସମ୍ପାଦକୀୟ",
    sourcesHeading: "ଯାଞ୍ଚିତ ପ୍ରାଥମିକ ଉତ୍ସ ଓ ସନ୍ଦର୍ଭ",
    editorialNote: "UltimateHealth — Minimal Information. Real Information. ଏହି ସମ୍ପାଦକୀୟ ପ୍ରକାଶିତ ସାକ୍ଷାତକାର ଏବଂ ରିପୋର୍ଟ ଉପରେ ଆଧାରିତ।",
    sections: [
      { heading: "୧. 'ଆମ୍ବୁଲାନ୍ସ ଦାଦା' ହେବା ପୂର୍ବରୁ", paragraphs: ["ସମୟରେ ଆମ୍ବୁଲାନ୍ସ ନ ମିଳିବାରୁ ମାଆ ଜାଫରାନ୍ ନେସାଙ୍କୁ ହରାଇବା ପରେ କରିମୁଲ ହକ୍ ଅନ୍ୟମାନଙ୍କୁ ସାହାଯ୍ୟ କରିବାକୁ ନିଷ୍ପତ୍ତି ନେଲେ।"] },
      { heading: "୨. ପ୍ରଥମେ ଉପହାସର ଶିକାର", paragraphs: ["ମୋଟରସାଇକେଲରେ ରୋଗୀ ନେବାରୁ ଲୋକେ ହସିଥିଲେ, କିନ୍ତୁ ସହକର୍ମୀ ଅଜିଜୁଲଙ୍କୁ ୫୦ କିମି ଦୂର ହସ୍ପିଟାଲ ନେଇ ଜୀବନ ବଞ୍ଚାଇଲେ।"] },
      { heading: "୩. ଗରିବୀରେ ସାହାଯ୍ୟର ମୂଲ୍ୟ", paragraphs: ["ମାସିକ ~₹୪,୦୦୦ ଆୟର ଅଧା ସେ ଇନ୍ଧନ ଓ ଔଷଧରେ ଖର୍ଚ୍ଚ କରୁଥିଲେ।"] },
      { heading: "୪. ୨୦ଟି ଗାଁର ଜୀବନରେଖା", paragraphs: ["ପ୍ରାୟ ୨୦ଟି ଗାଁକୁ ମାଗଣା ସେବା ଦେଲେ ଏବଂ ୨୦୧୭ରେ ପଦ୍ମଶ୍ରୀ ସମ୍ମାନ ପାଇଲେ।"] },
      { heading: "୫. ଏକକ ସେବାର ସୀମାବଦ୍ଧତା", paragraphs: ["ଜଣେ ବ୍ୟକ୍ତି ସବୁଠି ପହଞ୍ଚିପାରିବେ ନାହିଁ; ସରକାରୀ ଆମ୍ବୁଲାନ୍ସ ବ୍ୟବସ୍ଥା ଜରୁରୀ।"] },
      { heading: "୬. ଭଙ୍ଗା ପୋଲର ବାଧା", paragraphs: ["୨୦୨୧ରେ ଚେଲ୍ ନଦୀର ବାଉଁଶ ପୋଲ ଯୋଗୁଁ ସେ ରୋଗୀଙ୍କୁ ହସ୍ପିଟାଲ ନେଇପାରିନଥିଲେ।"] },
      { heading: "୭. ନିଜ ଚିକିତ୍ସା ପାଇଁ ସଂଘର୍ଷ", paragraphs: ["୨୦୧୯ରେ ଚକ୍ଷୁ ରୋଗ ପାଇଁ ମାସିକ ~₹୧୨,୦୦୦ ଖର୍ଚ୍ଚ ଅସମ୍ଭବ ଥିଲା; ପରେ ଏଲ୍ ଭି ପ୍ରସାଦ ଆଇ ଇନଷ୍ଟିଚ୍ୟୁଟ୍ ଚିକିତ୍ସା କଲା।"] },
      { heading: "୮. ହସ୍ପିଟାଲ ସ୍ୱପ୍ନ", paragraphs: ["ହସ୍ପିଟାଲ ପାଇଁ ୦.୮୮ ଏକର ଜମି ଦାନ କଲେ ଏବଂ ଇନଫୋସିସ୍ ଫାଉଣ୍ଡେସନ ସହାୟତା କଲା।"] },
      { heading: "୯. ରୟାଲଟି ବିବାଦ", paragraphs: ["ଡିସେମ୍ବର ୨୦୨୬ରେ ତାଙ୍କ ଜୀବନୀ ଓ ଚଳଚ୍ଚିତ୍ର ରୟାଲଟି (₹୨୫,୦୦୦) ନେଇ ବିବାଦ ଦେଖାଦେଇଥିଲା।"] },
      { heading: "୧୦. ବ୍ୟକ୍ତିଗତ ଅସୁସ୍ଥତା", paragraphs: ["ଜାନୁଆରୀ ୨୦୨୬ରେ ହୃଦ୍‌ରୋଗ ପରେ କୋଲକାତାରେ ପେସମେକର ବସାଯାଇଥିଲା।"] },
      { heading: "୧୧. ଗ୍ରାମୀଣ ସ୍ୱାସ୍ଥ୍ୟ ଶିକ୍ଷା", paragraphs: ["ଦୂରଦୂରାନ୍ତ ଗାଁରେ ରାସ୍ତା, ପୋଲ ଓ ଆମ୍ବୁଲାନ୍ସ ସୁବିଧା ଅପରିହାର୍ଯ୍ୟ।"] },
      { heading: "୧୨. ସମାଜର ଦାୟିତ୍ୱ", paragraphs: ["କେବଳ ପ୍ରଶଂସା ନକରି ସ୍ୱାସ୍ଥ୍ୟ ଭିତ୍ତିଭୂମି ସୁଦୃଢ଼ କରିବା ଆବଶ୍ୟକ।"] },
      { heading: "ଉପସଂହାର", paragraphs: ["ଆମ୍ବୁଲାନ୍ସ ଅଭାବରୁ ଯେପରି ଆଉ କାହାକୁ 'ଆମ୍ବୁଲାନ୍ସ ଦାଦା' ହେବାକୁ ନପଡ଼େ, ସେପରି ସମାଜ ଗଢ଼ିବା ଉଚିତ।"] }
    ]
  },
  de: {
    title: "Karimul Haque: Der Mann, der zum Krankenwagen wurde, als sein Dorf keinen hatte",
    subtitle: "Die Geschichte eines Teegartenarbeiters, der mit einem Motorrad gegen ländliche Gesundheitsungleichheit kämpfte – trotz Armut, Spott und eigener Krankheit.",
    location: "Dhalabari, Jalpaiguri, Westbengalen, Indien",
    category: "Gesundheitszugang · Gemeindegesundheit · Soziale Wirkung",
    recognition: "Padma Shri, 2017",
    readButtonLabel: "Vollständigen Leitartikel lesen (12 Kapitel)",
    verifiedBadgeLabel: "Quellenverifizierter Leitartikel",
    sourcesHeading: "Verifizierte Primärquellen & Nachweise",
    editorialNote: "UltimateHealth — Minimal Information. Real Information. Dieser Beitrag basiert auf veröffentlichten Interviews und Medienberichten.",
    sections: [
      { heading: "1. Bevor die Welt ihn als Ambulance Dada kannte", paragraphs: ["Nachdem seine Mutter Jafaran Nesa starb, weil kein Krankenwagen rechtzeitig eintraf (1991 laut Al Jazeera, 1995 laut Infosys Foundation), schwor Karimul Haque, anderen Familien zu helfen."] },
      { heading: "2. Eine Idee, die zunächst belächelt wurde", paragraphs: ["Mit seinem Motorrad rettete er seinen Kollegen Azizul auf einer ~50 km langen Fahrt ins Krankenhaus von Jalpaiguri."] },
      { heading: "3. Der Preis der Hilfe in Armut", paragraphs: ["Von rund ₹4.000 Monatslohn gab er fast die Hälfte für Treibstoff und Medikamente aus."] },
      { heading: "4. Lebensader für 20 Dörfer", paragraphs: ["Er versorgte rund 20 Dörfer kostenlos und erhielt 2017 den Padma Shri."] },
      { heading: "5. Grenzen eines Ein-Mann-Rettungsdienstes", paragraphs: ["Ein einzelner Mensch kann kein ganzes öffentliches Rettungssystem ersetzen."] },
      { heading: "6. Die blockierte Brücke am Chel-Fluss", paragraphs: ["Im September 2021 verhinderte eine unzureichende Bambusbrücke die Fahrt zum Krankenhaus."] },
      { heading: "7. Kampf um die eigene Behandlung", paragraphs: ["2019 konnte er monatliche Augen-Injektionen (~₹12.000) nicht bezahlen; das L V Prasad Eye Institute behandelte ihn."] },
      { heading: "8. Der Traum vom eigenen Krankenhaus", paragraphs: ["Er spendete 0,88 Acres Land; die Infosys Foundation unterstützte den Bau."] },
      { heading: "9. Anerkennung und Tantiemen-Kontroverse", paragraphs: ["Im Dezember 2026 entstand eine Debatte um gemeldete Buch-Tantiemen von ₹25.000 für seine Biografie und den Film."] },
      { heading: "10. Menschliche Verletzlichkeit", paragraphs: ["Im Januar 2026 erhielt er nach einem Herznotfall in Kolkata einen Herzschrittmacher."] },
      { heading: "11. Lehren für die ländliche Versorgung", paragraphs: ["Straßen, Brücken und Krankenwagen sind institutionelle Pflichten."] },
      { heading: "12. Jenseits der Inspiration", paragraphs: ["Gesellschaften sollten Infrastruktur schaffen, statt auf Einzelopfer zu bauen."] },
      { heading: "Fazit", paragraphs: ["Niemand sollte zum Ambulance Dada werden müssen, nur weil seinem Dorf ein Krankenwagen fehlt."] }
    ]
  },
  es: {
    title: "Karimul Haque: El hombre que se convirtió en ambulancia cuando su aldea no tenía ninguna",
    subtitle: "La historia de un trabajador de plantación de té que desafió la desigualdad sanitaria rural en motocicleta, enfrentando pobreza, burlas y enfermedad.",
    location: "Dhalabari, Jalpaiguri, Bengala Occidental, India",
    category: "Accesibilidad Sanitaria · Salud Comunitaria",
    recognition: "Padma Shri, 2017",
    readButtonLabel: "Leer editorial completo (12 capítulos)",
    verifiedBadgeLabel: "Editorial verificado con fuentes",
    sourcesHeading: "Fuentes primarias verificadas",
    editorialNote: "UltimateHealth — Minimal Information. Real Information. Basado en entrevistas publicadas, informes institucionales y cobertura periodística.",
    sections: [
      { heading: "1. Antes de ser conocido como Ambulance Dada", paragraphs: ["Tras perder a su madre Jafaran Nesa por falta de ambulancia (1991 según Al Jazeera; 1995 según Infosys Foundation), decidió ayudar a otras familias."] },
      { heading: "2. Una idea que provocó burlas", paragraphs: ["Rescató a su colega Azizul llevándolo en moto unos 50 km hasta el hospital de Jalpaiguri."] },
      { heading: "3. El costo de ayudar siendo pobre", paragraphs: ["Gastaba casi la mitad de su salario mensual (~₹4.000) en combustible y medicinas."] },
      { heading: "4. Un salvavidas para 20 aldeas", paragraphs: ["Atendió gratuitamente a unas 20 aldeas y recibió el Padma Shri en 2017."] },
      { heading: "5. Límites de un servicio unipersonal", paragraphs: ["Una sola persona no puede reemplazar una red pública de emergencias."] },
      { heading: "6. El puente roto del río Chel", paragraphs: ["En septiembre de 2021, un puente de bambú impidió el paso hacia el hospital."] },
      { heading: "7. Lucha por su propio tratamiento", paragraphs: ["En 2019 no podía pagar inyecciones oculares (~₹12.000/mes); el L V Prasad Eye Institute lo atendió."] },
      { heading: "8. El sueño del hospital comunitario", paragraphs: ["Donó 0,88 acres de tierra y recibió apoyo de la Fundación Infosys."] },
      { heading: "9. Reconocimiento y disputa por regalías", paragraphs: ["En diciembre de 2026 surgió una controversia sobre regalías reportadas de ₹25.000 por su biografía y película."] },
      { heading: "10. Vulnerabilidad humana", paragraphs: ["En enero de 2026 recibió un marcapasos tras una emergencia cardíaca en Calcuta."] },
      { heading: "11. Qué revela sobre la salud rural", paragraphs: ["Sin puentes, carreteras y ambulancias, el acceso sanitario sigue siendo desigual."] },
      { heading: "12. Más allá de la inspiración", paragraphs: ["La responsabilidad institucional no puede recaer en un solo ciudadano."] },
      { heading: "Conclusión", paragraphs: ["Debemos construir una sociedad donde nadie tenga que convertirse en ambulancia por falta de servicios básicos."] }
    ]
  },
  fr: {
    title: "Karimul Haque : L'homme devenu ambulance quand son village n'en avait pas",
    subtitle: "L'histoire d'un ouvrier de plantation de thé qui a défié les inégalités sanitaires rurales à moto, malgré la pauvreté, les moqueries et la maladie.",
    location: "Dhalabari, Jalpaiguri, Bengale-Occidental, Inde",
    category: "Accès aux Soins · Santé Communautaire",
    recognition: "Padma Shri, 2017",
    readButtonLabel: "Lire l'éditorial complet (12 chapitres)",
    verifiedBadgeLabel: "Éditorial vérifié par les sources",
    sourcesHeading: "Sources primaires vérifiées",
    editorialNote: "UltimateHealth — Minimal Information. Real Information. Fondé sur des entretiens publiés, des rapports institutionnels et la presse.",
    sections: [
      { heading: "1. Avant d'être connu comme Ambulance Dada", paragraphs: ["Après avoir perdu sa mère Jafaran Nesa faute d'ambulance (1991 selon Al Jazeera, 1995 selon la Fondation Infosys), Karimul Haque a décidé d'agir."] },
      { heading: "2. Une idée d'abord moquée", paragraphs: ["Il a sauvé son collègue Azizul en le transportant à moto sur environ 50 km jusqu'à l'hôpital de Jalpaiguri."] },
      { heading: "3. Le coût de l'entraide dans la pauvreté", paragraphs: ["Sur un salaire d'environ 4 000 ₹ par mois, il consacrait près de la moitié au carburant et aux médicaments."] },
      { heading: "4. Une bouée de sauvetage pour 20 villages", paragraphs: ["Il a aidé environ 20 villages gratuitement et a reçu le Padma Shri en 2017."] },
      { heading: "5. Les limites d'un secours solitaire", paragraphs: ["Un seul volontaire ne peut remplacer un système complet d'urgences médicales."] },
      { heading: "6. Le pont endommagé de la rivière Chel", paragraphs: ["En septembre 2021, un pont de bambou insuffisant l'a empêché d'atteindre l'hôpital."] },
      { heading: "7. Lutter pour ses propres soins", paragraphs: ["En 2019, il ne pouvait financer ses injections oculaires (~12 000 ₹/mois) ; le L V Prasad Eye Institute l'a pris en charge."] },
      { heading: "8. Le rêve d'un hôpital communautaire", paragraphs: ["Il a donné 0,88 acre de terrain et reçu le soutien de la Fondation Infosys."] },
      { heading: "9. Reconnaissance et controverse sur les droits", paragraphs: ["En décembre 2026, une controverse a éclaté autour de droits d'auteur de 25 000 ₹ liés à sa biographie et à son film."] },
      { heading: "10. Vulnérabilité humaine", paragraphs: ["En janvier 2026, il a reçu un stimulateur cardiaque après une urgence à Calcutta."] },
      { heading: "11. Les leçons pour la santé rurale", paragraphs: ["Routes, ponts et ambulances doivent être garantis par les institutions."] },
      { heading: "12. Au-delà de l'inspiration", paragraphs: ["Célébrer un héros ne doit pas faire oublier la responsabilité publique."] },
      { heading: "Conclusion", paragraphs: ["Personne ne devrait avoir à devenir Ambulance Dada par manque d'ambulance dans son village."] }
    ]
  },
  hr: {
    title: "Karimul Haque: Čovjek koji je postao hitna pomoć kad je njegovo selo nije imalo",
    subtitle: "Priča o radniku na plantaži čaja koji je motociklom prkosio ruralnoj zdravstvenoj nejednakosti unatoč siromaštvu, podsmijehu i bolesti.",
    location: "Dhalabari, Jalpaiguri, Zapadni Bengal, Indija",
    category: "Dostupnost zdravstva · Zdravlje zajednice",
    recognition: "Padma Shri, 2017.",
    readButtonLabel: "Pročitaj cijeli uvodnik (12 poglavlja)",
    verifiedBadgeLabel: "Uvodnik provjeren izvorima",
    sourcesHeading: "Provjereni primarni izvori",
    editorialNote: "UltimateHealth — Minimal Information. Real Information. Temeljeno na objavljenim intervjuima i medijskim izvješćima.",
    sections: [
      { heading: "1. Prije nego što je postao Ambulance Dada", paragraphs: ["Nakon smrti majke Jafaran Nese jer hitna pomoć nije stigla (1991. prema Al Jazeeri, 1995. prema Infosys Foundationu), odlučio je pomoći drugima."] },
      { heading: "2. Ideja kojoj su se prvo smijali", paragraphs: ["Kolegu Azizula prevezao je motociklom oko 50 km do bolnice u Jalpaiguriju i spasio mu život."] },
      { heading: "3. Cijena pomaganja u siromaštvu", paragraphs: ["Od oko 4.000 ₹ mjesečne plaće gotovo je pola trošio na gorivo i lijekove za pacijente."] },
      { heading: "4. Spas za dvadesetak sela", paragraphs: ["Besplatno je prevozio bolesne iz dvadesetak sela i 2017. dobio odlikovanje Padma Shri."] },
      { heading: "5. Ograničenja jednog čovjeka", paragraphs: ["Jedan volonter ne može zamijeniti organizirani javni sustav hitne pomoći."] },
      { heading: "6. Srušeni most na rijeci Chel", paragraphs: ["U rujnu 2021. slab most od bambusa spriječio ga je da stigne do bolnice."] },
      { heading: "7. Borba za vlastito liječenje", paragraphs: ["Godine 2019. nije mogao platiti injekcije za oči (~12.000 ₹/mj.), pa mu je pomogao L V Prasad Eye Institute."] },
      { heading: "8. San o bolnici u zajednici", paragraphs: ["Darovao je 0,88 rali zemlje, a zaklada Infosys Foundation pomogla je u gradnji."] },
      { heading: "9. Priznanje i spor oko tantijema", paragraphs: ["U prosincu 2026. izbila je rasprava oko prijavljenih tantijema od 25.000 ₹ za njegovu biografiju i film."] },
      { heading: "10. Ljudska ranjivost", paragraphs: ["U siječnju 2026. ugrađen mu je pacemaker nakon srčanog hitnog stanja u Kolkati."] },
      { heading: "11. Pouke za ruralno zdravstvo", paragraphs: ["Ceste, mostovi i vozila hitne pomoći moraju biti dostupni svakoj zajednici."] },
      { heading: "12. Više od inspiracije", paragraphs: ["Društvo ne smije ovisiti o žrtvi pojedinca umjesto o javnim institucijama."] },
      { heading: "Zaključak", paragraphs: ["Nitko ne bi smio postati Ambulance Dada samo zato što njegovo selo nema hitnu pomoć."] }
    ]
  }
};

export function getLocalizedKarimulEditorial(locale?: string): FullEditorialData {
  if (!locale || !LOCALIZED_EDITORIALS[locale]) {
    return KARIMUL_HAQUE_EDITORIAL;
  }
  const loc = LOCALIZED_EDITORIALS[locale];
  return {
    ...KARIMUL_HAQUE_EDITORIAL,
    title: loc.title,
    subtitle: loc.subtitle,
    location: loc.location,
    category: loc.category,
    recognition: loc.recognition,
    readButtonLabel: loc.readButtonLabel,
    verifiedBadgeLabel: loc.verifiedBadgeLabel,
    sourcesHeading: loc.sourcesHeading,
    editorialNote: loc.editorialNote,
    sections: loc.sections,
  };
}
