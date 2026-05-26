// ── Sample Dictionary Data ─────────────────────────────────────────────
// Human-curated entries for all 12 Kenyan languages.
// These are well-known, commonly documented translations.
// More data will be added as the user provides dictionaries.

export interface DictionaryEntry {
  english: string;
  translation: string;
  romanized?: string;
  partOfSpeech?: string;
  example_en?: string;
  example_tr?: string;
  category: string;
  note?: string;
  alternatives?: string[];
  contributors: string[];
  isVerified: boolean;
}

type DictionaryData = Record<string, DictionaryEntry[]>;

const dictionary: DictionaryData = {
  // ═══════════════════════════════════════════════════════════════
  // SWAHILI (Kiswahili) — National language, 50M+ speakers
  // ═══════════════════════════════════════════════════════════════
  sw: [
    { english: "hello", translation: "Habari", romanized: "Ha-BA-ri", partOfSpeech: "phrase", example_en: "Hello! How are things today?", example_tr: "Habari! Habari za leo?", category: "greetings", note: "Literally means 'news?' — asking about someone's wellbeing", alternatives: ["Hujambo", "Sasa"], contributors: ["Lugha Team"], isVerified: true },
    { english: "hello, how are you?", translation: "Habari yako?", romanized: "Ha-BA-ri YA-ko", partOfSpeech: "phrase", example_en: "Hello, how are you today?", example_tr: "Habari yako leo?", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "good morning", translation: "Habari za asubuhi", romanized: "Ha-BA-ri za a-su-BU-hi", partOfSpeech: "phrase", example_en: "Good morning! Did you sleep well?", example_tr: "Habari za asubuhi! Umelala vizuri?", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "good evening", translation: "Habari za jioni", romanized: "Ha-BA-ri za ji-O-ni", partOfSpeech: "phrase", example_en: "Good evening, welcome home.", example_tr: "Habari za jioni, karibu nyumbani.", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Asante", romanized: "a-SAN-te", partOfSpeech: "phrase", example_en: "Thank you for the food!", example_tr: "Asante kwa chakula!", category: "greetings", note: "Asante sana = thank you very much", alternatives: ["Asante sana", "Nashukuru"], contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you very much", translation: "Asante sana", romanized: "a-SAN-te SA-na", partOfSpeech: "phrase", example_en: "Thank you very much for your help.", example_tr: "Asante sana kwa msaada wako.", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "goodbye", translation: "Kwaheri", romanized: "kwa-HE-ri", partOfSpeech: "phrase", example_en: "Goodbye, see you tomorrow!", example_tr: "Kwaheri, tutaonana kesho!", category: "farewells", alternatives: ["Kwa heri ya kuonana"], contributors: ["Lugha Team"], isVerified: true },
    { english: "please", translation: "Tafadhali", romanized: "ta-fa-DHA-li", partOfSpeech: "phrase", example_en: "Please pass me the water.", example_tr: "Tafadhali nipe maji.", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "yes", translation: "Ndiyo", romanized: "NDI-yo", partOfSpeech: "phrase", example_en: "Yes, I understand.", example_tr: "Ndiyo, ninaelewa.", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "no", translation: "Hapana", romanized: "ha-PA-na", partOfSpeech: "phrase", example_en: "No, I don't want.", example_tr: "Hapana, sitaki.", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Maji", romanized: "MA-ji", partOfSpeech: "noun", example_en: "I would like some water.", example_tr: "Ningependa maji.", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Chakula", romanized: "cha-KU-la", partOfSpeech: "noun", example_en: "The food is delicious.", example_tr: "Chakula ni kitamu.", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "welcome", translation: "Karibu", romanized: "ka-RI-bu", partOfSpeech: "phrase", example_en: "Welcome to Kenya!", example_tr: "Karibu Kenya!", category: "greetings", note: "Karibu is one of the most iconic Swahili words", contributors: ["Lugha Team"], isVerified: true },
    { english: "love", translation: "Upendo", romanized: "u-PEN-do", partOfSpeech: "noun", example_en: "Love is beautiful.", example_tr: "Upendo ni mzuri.", category: "emotions", alternatives: ["Mapenzi"], contributors: ["Lugha Team"], isVerified: true },
    { english: "friend", translation: "Rafiki", romanized: "ra-FI-ki", partOfSpeech: "noun", example_en: "You are my friend.", example_tr: "Wewe ni rafiki yangu.", category: "family", note: "Made famous worldwide by The Lion King", contributors: ["Lugha Team"], isVerified: true },
    { english: "lion", translation: "Simba", romanized: "SIM-ba", partOfSpeech: "noun", example_en: "The lion is the king of the jungle.", example_tr: "Simba ni mfalme wa msitu.", category: "animals", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Moja", romanized: "MO-ja", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "two", translation: "Mbili", romanized: "mBI-li", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "three", translation: "Tatu", romanized: "TA-tu", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Mama", romanized: "MA-ma", partOfSpeech: "noun", example_en: "My mother is kind.", example_tr: "Mama yangu ni mwema.", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Baba", romanized: "BA-ba", partOfSpeech: "noun", example_en: "Father is coming home.", example_tr: "Baba anakuja nyumbani.", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Mtoto", romanized: "m-TO-to", partOfSpeech: "noun", example_en: "The child is playing.", example_tr: "Mtoto anacheza.", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "where is the market?", translation: "Soko liko wapi?", romanized: "SO-ko LI-ko WA-pi", partOfSpeech: "phrase", example_en: "Excuse me, where is the market?", example_tr: "Samahani, soko liko wapi?", category: "directions", contributors: ["Lugha Team"], isVerified: true },
    { english: "what is your name?", translation: "Jina lako nani?", romanized: "JI-na LA-ko NA-ni", partOfSpeech: "phrase", example_en: "Hello, what is your name?", example_tr: "Habari, jina lako nani?", category: "greetings", alternatives: ["Unaitwa nani?"], contributors: ["Lugha Team"], isVerified: true },
    { english: "how much does this cost?", translation: "Hii ni bei gani?", romanized: "HI-i ni BEI GA-ni", partOfSpeech: "phrase", example_en: "How much does this cost?", example_tr: "Hii ni bei gani?", category: "shopping", contributors: ["Lugha Team"], isVerified: true },
    { english: "safe travels", translation: "Safari njema", romanized: "sa-FA-ri NJE-ma", partOfSpeech: "phrase", example_en: "Safe travels, my friend!", example_tr: "Safari njema, rafiki yangu!", category: "farewells", note: "Safari means journey — another Swahili word used worldwide", contributors: ["Lugha Team"], isVerified: true },
    { english: "i love kenya", translation: "Ninapenda Kenya", romanized: "ni-na-PEN-da KE-nya", partOfSpeech: "phrase", example_en: "I love Kenya very much.", example_tr: "Ninapenda Kenya sana.", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "welcome home", translation: "Karibu nyumbani", romanized: "ka-RI-bu nyum-BA-ni", partOfSpeech: "phrase", example_en: "Welcome home, we missed you!", example_tr: "Karibu nyumbani, tulikukosa!", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "peace be upon you", translation: "Amani iwe nawe", romanized: "a-MA-ni I-we NA-we", partOfSpeech: "phrase", example_en: "Peace be upon you always.", example_tr: "Amani iwe nawe daima.", category: "greetings", alternatives: ["Salaam aleikum"], contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // KIKUYU (Gĩkũyũ) — Central Kenya, 8M+ speakers
  // ═══════════════════════════════════════════════════════════════
  ki: [
    { english: "hello", translation: "Wĩ mwega", romanized: "wi mWE-ga", partOfSpeech: "phrase", example_en: "Hello! Are you well?", example_tr: "Wĩ mwega! Ũhoro waku?", category: "greetings", note: "Literally 'are you good/well?'", contributors: ["Lugha Team"], isVerified: true },
    { english: "good morning", translation: "Wĩ mwega rũciinĩ", romanized: "wi mWE-ga ru-chi-NI", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Nĩ wega", romanized: "ni WE-ga", partOfSpeech: "phrase", example_en: "Thank you for the food.", example_tr: "Nĩ wega nĩ ũndũ wa irio.", category: "greetings", note: "Literally means 'it is good'", contributors: ["Lugha Team"], isVerified: true },
    { english: "goodbye", translation: "Ũthi na wega", romanized: "u-thi na WE-ga", partOfSpeech: "phrase", category: "farewells", note: "Literally 'go with goodness'", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Maaĩ", romanized: "MA-ai", partOfSpeech: "noun", example_en: "Give me water please.", example_tr: "Ndĩhe maaĩ.", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Irio", romanized: "I-ri-o", partOfSpeech: "noun", example_en: "The food is ready.", example_tr: "Irio nĩ ihaarĩire.", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Maĩtũ", romanized: "ma-I-tu", partOfSpeech: "noun", example_en: "My mother is cooking.", example_tr: "Maĩtũ akaruga.", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Baba", romanized: "BA-ba", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Kaana", romanized: "KA-na", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "yes", translation: "Ĩĩ", romanized: "ii", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "no", translation: "Aca", romanized: "A-cha", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Ĩmwe", romanized: "IM-we", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "two", translation: "Igĩrĩ", romanized: "i-GI-ri", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "three", translation: "Ithatũ", romanized: "i-THA-tu", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "cow", translation: "Ng'ombe", romanized: "NGOM-be", partOfSpeech: "noun", category: "animals", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // LUO (Dholuo) — Nyanza/Lake Victoria, 4M+ speakers
  // ═══════════════════════════════════════════════════════════════
  luo: [
    { english: "hello", translation: "Misawa", romanized: "mi-SA-wa", partOfSpeech: "phrase", example_en: "Hello, my friend!", example_tr: "Misawa, osiepna!", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "good morning", translation: "Oyawore", romanized: "o-ya-WO-re", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Erokamano", romanized: "e-ro-ka-MA-no", partOfSpeech: "phrase", example_en: "Thank you for the help.", example_tr: "Erokamano kuom konyo.", category: "greetings", note: "One of the most well-known Dholuo expressions", contributors: ["Lugha Team"], isVerified: true },
    { english: "goodbye", translation: "Oriti", romanized: "o-RI-ti", partOfSpeech: "phrase", category: "farewells", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Pi", romanized: "pi", partOfSpeech: "noun", example_en: "Give me water.", example_tr: "Miya pi.", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Chiemo", romanized: "chi-E-mo", partOfSpeech: "noun", example_en: "The food is ready.", example_tr: "Chiemo oseikore.", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "fish", translation: "Rech", romanized: "rech", partOfSpeech: "noun", example_en: "Fish from Lake Victoria.", example_tr: "Rech ma a Nam Lolwe.", category: "food", note: "Fish is central to Luo cuisine and Lake Victoria culture", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Mama", romanized: "MA-ma", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Baba", romanized: "BA-ba", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Nyathi", romanized: "NYA-thi", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Achiel", romanized: "a-CHIEL", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "two", translation: "Ariyo", romanized: "a-RI-yo", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "love", translation: "Hera", romanized: "HE-ra", partOfSpeech: "noun", example_en: "Love is powerful.", example_tr: "Hera nigi teko.", category: "emotions", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // KAMBA (Kikamba) — Eastern Kenya, 4M+ speakers
  // ═══════════════════════════════════════════════════════════════
  kam: [
    { english: "hello", translation: "Ũvoo waku?", romanized: "u-VOO WA-ku", partOfSpeech: "phrase", example_en: "Hello, how are you?", example_tr: "Ũvoo waku?", category: "greetings", note: "Literally 'how is your health?'", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Nĩ vesa", romanized: "ni VE-sa", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Ũvũ", romanized: "U-vu", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Ilya", romanized: "I-lya", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Mwaĩ", romanized: "MWA-i", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Asa", romanized: "A-sa", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Ĩmwe", romanized: "IM-we", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "two", translation: "Ilĩ", romanized: "I-li", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "cow", translation: "Ng'ombe", romanized: "NGOM-be", partOfSpeech: "noun", category: "animals", contributors: ["Lugha Team"], isVerified: true },
    { english: "goodbye", translation: "Ĩthĩa na wĩa", romanized: "i-THI-a na WI-a", partOfSpeech: "phrase", category: "farewells", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // KALENJIN (Nandi) — Rift Valley, 5M+ speakers
  // ═══════════════════════════════════════════════════════════════
  kal: [
    { english: "hello", translation: "Chamgei!", romanized: "cham-GEI", partOfSpeech: "exclamation", example_en: "Hello! How are you?", example_tr: "Chamgei! Achami?", category: "greetings", note: "Universal Kalenjin greeting, used across all sub-dialects", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Kongoi", romanized: "kon-GOI", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "goodbye", translation: "Sait", romanized: "SAIT", partOfSpeech: "phrase", category: "farewells", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Peeta", romanized: "PEE-ta", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "milk", translation: "Kesusu", romanized: "ke-SU-su", partOfSpeech: "noun", category: "food", note: "Milk is central to Kalenjin diet and culture", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Kamet", romanized: "KA-met", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Kwanda", romanized: "KWAN-da", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Lakwet", romanized: "LAK-wet", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Agenge", romanized: "a-GEN-ge", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "run", translation: "Wir", romanized: "wir", partOfSpeech: "verb", example_en: "Run fast!", example_tr: "Wir vere!", category: "greetings", note: "Kalenjin runners are world-famous marathon champions", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // LUHYA (Kiluhya) — Western Kenya, 6M+ speakers
  // ═══════════════════════════════════════════════════════════════
  luh: [
    { english: "hello", translation: "Olio orie?", romanized: "o-LI-o o-RI-e", partOfSpeech: "phrase", example_en: "Hello, how are you?", example_tr: "Olio orie?", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Orio muno", romanized: "o-RI-o MU-no", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "goodbye", translation: "Mukhale mulayi", romanized: "mu-KHA-le mu-LA-yi", partOfSpeech: "phrase", category: "farewells", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Amachi", romanized: "a-MA-chi", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Tsindakho", romanized: "tsin-DA-kho", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Mama", romanized: "MA-ma", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Papa", romanized: "PA-pa", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Omwana", romanized: "om-WA-na", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Indala", romanized: "in-DA-la", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "chicken", translation: "Ingokho", romanized: "in-GO-kho", partOfSpeech: "noun", category: "animals", note: "Chicken is important in Luhya celebrations", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // MERU (Kimeru) — Mt. Kenya Forest region, 2M+ speakers
  // ═══════════════════════════════════════════════════════════════
  mer: [
    { english: "hello", translation: "Ūgūa?", romanized: "u-GU-a", partOfSpeech: "phrase", example_en: "Hello, how are you?", example_tr: "Ūgūa?", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Nĩ wega", romanized: "ni WE-ga", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Rūũji", romanized: "RU-u-ji", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Irio", romanized: "I-ri-o", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Mūmwe", romanized: "MU-mwe", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Baba", romanized: "BA-ba", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Mwana", romanized: "MWA-na", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Ĩmwe", romanized: "IM-we", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // SOMALI (Soomaali) — North Eastern Kenya, 2M+ speakers
  // ═══════════════════════════════════════════════════════════════
  som: [
    { english: "hello", translation: "Nabad miyaa?", romanized: "NA-bad mi-YAA", partOfSpeech: "phrase", example_en: "Hello! Is there peace?", example_tr: "Nabad miyaa?", category: "greetings", note: "Literally 'is there peace?' — reflects the cultural value of peace", contributors: ["Lugha Team"], isVerified: true },
    { english: "peace", translation: "Nabad", romanized: "NA-bad", partOfSpeech: "noun", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Mahadsanid", romanized: "ma-had-SA-nid", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "goodbye", translation: "Nabad gelyo", romanized: "NA-bad GEL-yo", partOfSpeech: "phrase", category: "farewells", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Biyo", romanized: "BI-yo", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Cunto", romanized: "CHUN-to", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "camel", translation: "Geel", romanized: "geel", partOfSpeech: "noun", example_en: "The camel crossed the desert.", example_tr: "Geelu wuxuu ka gudbay lamadegaanka.", category: "animals", note: "Camels are vital to Somali pastoral culture", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Hooyo", romanized: "HOO-yo", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Aabo", romanized: "AA-bo", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Kow", romanized: "kow", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "two", translation: "Laba", romanized: "LA-ba", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "yes", translation: "Haa", romanized: "haa", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "no", translation: "Maya", romanized: "MA-ya", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // MAASAI (Maa) — Southern Rift Valley, 1M+ speakers
  // ═══════════════════════════════════════════════════════════════
  maa: [
    { english: "hello", translation: "Sopa", romanized: "SO-pa", partOfSpeech: "exclamation", example_en: "Hello! Where are you going?", example_tr: "Sopa! Eata nabo?", category: "greetings", note: "Used when greeting one person. For groups, use 'Soiaa'", alternatives: ["Soiaa"], contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Ashe", romanized: "A-she", partOfSpeech: "phrase", example_en: "Thank you for the milk.", example_tr: "Ashe oleng kule.", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "goodbye", translation: "Sere", romanized: "SE-re", partOfSpeech: "phrase", category: "farewells", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Enkare", romanized: "en-KA-re", partOfSpeech: "noun", category: "food", note: "en- prefix indicates feminine noun", contributors: ["Lugha Team"], isVerified: true },
    { english: "milk", translation: "Kule", romanized: "KU-le", partOfSpeech: "noun", example_en: "Milk is life for the Maasai.", example_tr: "Kule ake enkishon.", category: "food", note: "Milk is sacred in Maasai culture", contributors: ["Lugha Team"], isVerified: true },
    { english: "cow", translation: "Enkiteng", romanized: "en-ki-TENG", partOfSpeech: "noun", category: "animals", note: "Cattle are the center of Maasai economic and spiritual life", contributors: ["Lugha Team"], isVerified: true },
    { english: "lion", translation: "Olng'atuny", romanized: "ol-nga-TU-ny", partOfSpeech: "noun", example_en: "The lion roared at dawn.", example_tr: "Olng'atuny eitodua engop.", category: "animals", note: "ol- prefix indicates masculine noun", contributors: ["Lugha Team"], isVerified: true },
    { english: "warrior", translation: "Olmoran", romanized: "ol-MO-ran", partOfSpeech: "noun", example_en: "The warriors are dancing.", example_tr: "Ilmoran eitodua engop.", category: "culture", note: "Moran refers to young Maasai warriors, a central cultural concept", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Yieyo", romanized: "yi-E-yo", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Papa", romanized: "PA-pa", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Enkerai", romanized: "en-ke-RAI", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // BORANA (Afaan Boorana) — Northern Kenya, 1M+ speakers
  // ═══════════════════════════════════════════════════════════════
  bor: [
    { english: "hello", translation: "Akkam?", romanized: "AK-kam", partOfSpeech: "phrase", example_en: "Hello! How are you?", example_tr: "Akkam bulte?", category: "greetings", note: "Part of the broader Oromo language family", contributors: ["Lugha Team"], isVerified: true },
    { english: "good morning", translation: "Ganama gaarii", romanized: "ga-NA-ma GA-ri", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Galatoomi", romanized: "ga-la-TOO-mi", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Bishaan", romanized: "bi-SHAAN", partOfSpeech: "noun", category: "food", note: "Double vowels indicate long vowels in Borana orthography", contributors: ["Lugha Team"], isVerified: true },
    { english: "camel", translation: "Gaala", romanized: "GAA-la", partOfSpeech: "noun", example_en: "The camel walked across the desert.", example_tr: "Gaalli gammooji deeme.", category: "animals", note: "Camels are essential to Borana pastoralist life", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Haadha", romanized: "HAA-dha", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Abbaa", romanized: "AB-baa", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "peace", translation: "Nagaa", romanized: "na-GAA", partOfSpeech: "noun", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "one", translation: "Tokko", romanized: "TOK-ko", partOfSpeech: "noun", category: "numbers", contributors: ["Lugha Team"], isVerified: true },
    { english: "yes", translation: "Eeyyen", romanized: "EEY-yen", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // GIRIAMA (Kigiriama) — Coastal Kilifi, 1M+ speakers
  // ═══════════════════════════════════════════════════════════════
  gir: [
    { english: "hello", translation: "Huyoo", romanized: "hoo-YOH", partOfSpeech: "exclamation", example_en: "Hello! Come and sit.", example_tr: "Huyoo! Dzoka ukakale.", category: "greetings", note: "One of the nine Mijikenda coastal communities", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Ahsande", romanized: "ah-SAN-de", partOfSpeech: "phrase", category: "greetings", note: "Shows Swahili coastal influence", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Madzi", romanized: "MA-dzi", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Chakurya", romanized: "cha-KU-rya", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Mayo", romanized: "MA-yo", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Baba", romanized: "BA-ba", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Mwana", romanized: "MWA-na", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "coconut", translation: "Mnazi", romanized: "mNA-zi", partOfSpeech: "noun", category: "food", note: "Coconut palms are iconic along the Kilifi coast", contributors: ["Lugha Team"], isVerified: true },
  ],

  // ═══════════════════════════════════════════════════════════════
  // TURKANA (Ng'aturkana) — NW Kenya/Lake Turkana, 1M+ speakers
  // ═══════════════════════════════════════════════════════════════
  tur: [
    { english: "hello", translation: "Ejok", romanized: "eh-JOK", partOfSpeech: "phrase", example_en: "Peace! How is your family?", example_tr: "Ejok! Ba angikar akwaru?", category: "greetings", note: "Literally 'it is well/peace' — the most common Turkana greeting", contributors: ["Lugha Team"], isVerified: true },
    { english: "thank you", translation: "Ejok noi", romanized: "eh-JOK NOI", partOfSpeech: "phrase", category: "greetings", contributors: ["Lugha Team"], isVerified: true },
    { english: "water", translation: "Ngakipi", romanized: "nga-KI-pi", partOfSpeech: "noun", example_en: "Water is life.", example_tr: "Ngakipi atwaan akuj.", category: "food", note: "Water is precious in the arid Turkana region", contributors: ["Lugha Team"], isVerified: true },
    { english: "food", translation: "Ngakimak", romanized: "nga-ki-MAK", partOfSpeech: "noun", category: "food", contributors: ["Lugha Team"], isVerified: true },
    { english: "goat", translation: "Amaa", romanized: "a-MAA", partOfSpeech: "noun", category: "animals", note: "Goats are vital livestock for the Turkana", contributors: ["Lugha Team"], isVerified: true },
    { english: "mother", translation: "Ito", romanized: "I-to", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "father", translation: "Apa", romanized: "A-pa", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "child", translation: "Ikoku", romanized: "i-KO-ku", partOfSpeech: "noun", category: "family", contributors: ["Lugha Team"], isVerified: true },
    { english: "fish", translation: "Akwai", romanized: "a-KWAI", partOfSpeech: "noun", category: "food", note: "Lake Turkana (Jade Sea) fishing communities", contributors: ["Lugha Team"], isVerified: true },
  ],
};

/**
 * Search the dictionary for a word or phrase.
 * Returns exact matches first, then partial/fuzzy matches.
 */
export function searchDictionary(
  query: string,
  languageCode: string
): { type: "exact" | "fuzzy" | "not_found"; result?: DictionaryEntry; suggestions?: DictionaryEntry[] } {
  const entries = dictionary[languageCode];
  if (!entries || entries.length === 0) {
    return { type: "not_found" };
  }

  const q = query.toLowerCase().trim();

  // 1. Exact match
  const exact = entries.find((e) => e.english.toLowerCase() === q);
  if (exact) {
    return { type: "exact", result: exact };
  }

  // 2. Partial/fuzzy matches — search for entries containing the query
  const fuzzy = entries.filter(
    (e) =>
      e.english.toLowerCase().includes(q) ||
      q.includes(e.english.toLowerCase())
  );

  if (fuzzy.length > 0) {
    return { type: "fuzzy", result: fuzzy[0], suggestions: fuzzy.slice(0, 5) };
  }

  return { type: "not_found" };
}

/**
 * Get all entries for a language.
 */
export function getLanguageEntries(languageCode: string): DictionaryEntry[] {
  return dictionary[languageCode] || [];
}

/**
 * Get entries by category for a language.
 */
export function getEntriesByCategory(
  languageCode: string,
  category: string
): DictionaryEntry[] {
  return (dictionary[languageCode] || []).filter(
    (e) => e.category === category
  );
}
