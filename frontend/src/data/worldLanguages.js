/**
 * Comprehensive Global Languages & Country Locales Catalog
 * Used for OpenAI / Gemini Multilingual Prompting, Web Speech Recognition (STT),
 * and Text-to-Speech Voice Synthesis (TTS) across all world regions.
 */

export const WORLD_LANGUAGES = [
  // Global / North America / Oceania English
  { id: 'en-US', name: 'English (United States)', shortName: 'English (US)', nativeName: 'English', country: 'United States', region: 'Americas', flag: '🇺🇸', speechCode: 'en-US', greeting: 'Hello! Here is your interview question:' },
  { id: 'en-GB', name: 'English (United Kingdom)', shortName: 'English (UK)', nativeName: 'English', country: 'United Kingdom', region: 'Europe', flag: '🇬🇧', speechCode: 'en-GB', greeting: 'Hello! Here is your interview question:' },
  { id: 'en-IN', name: 'English (India)', shortName: 'English (IN)', nativeName: 'English (India)', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'en-IN', greeting: 'Hello! Here is your interview question:' },
  { id: 'en-CA', name: 'English (Canada)', shortName: 'English (CA)', nativeName: 'English', country: 'Canada', region: 'Americas', flag: '🇨🇦', speechCode: 'en-CA', greeting: 'Hello! Here is your interview question:' },
  { id: 'en-AU', name: 'English (Australia)', shortName: 'English (AU)', nativeName: 'English', country: 'Australia', region: 'Oceania', flag: '🇦🇺', speechCode: 'en-AU', greeting: 'Hello! Here is your interview question:' },
  { id: 'en-NZ', name: 'English (New Zealand)', shortName: 'English (NZ)', nativeName: 'English', country: 'New Zealand', region: 'Oceania', flag: '🇳🇿', speechCode: 'en-NZ', greeting: 'Hello! Here is your interview question:' },
  { id: 'en-IE', name: 'English (Ireland)', shortName: 'English (IE)', nativeName: 'English', country: 'Ireland', region: 'Europe', flag: '🇮🇪', speechCode: 'en-IE', greeting: 'Hello! Here is your interview question:' },
  { id: 'en-SG', name: 'English (Singapore)', shortName: 'English (SG)', nativeName: 'English', country: 'Singapore', region: 'Asia', flag: '🇸🇬', speechCode: 'en-SG', greeting: 'Hello! Here is your interview question:' },
  { id: 'en-ZA', name: 'English (South Africa)', shortName: 'English (ZA)', nativeName: 'English', country: 'South Africa', region: 'Africa', flag: '🇿🇦', speechCode: 'en-ZA', greeting: 'Hello! Here is your interview question:' },

  // South Asia
  { id: 'hi-IN', name: 'Hindi (India)', shortName: 'Hindi', nativeName: 'हिन्दी', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'hi-IN', greeting: 'नमस्ते! आपका इंटरव्यू सवाल यह है:' },
  { id: 'hinglish', name: 'Hinglish (India)', shortName: 'Hinglish', nativeName: 'Hinglish', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'hi-IN', fallbackSpeechCode: 'en-IN', greeting: 'Hello candidate! Aapka agla interview question ye raha:' },
  { id: 'bn-IN', name: 'Bengali (India)', shortName: 'Bengali (IN)', nativeName: 'বাংলা', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'bn-IN', greeting: 'নমস্কার! আপনার ইন্টারভিউ প্রশ্নটি হলো:' },
  { id: 'bn-BD', name: 'Bengali (Bangladesh)', shortName: 'Bengali (BD)', nativeName: 'বাংলা', country: 'Bangladesh', region: 'Asia', flag: '🇧🇩', speechCode: 'bn-BD', fallbackSpeechCode: 'bn-IN', greeting: 'হ্যালো! আপনার ইন্টারভিউ প্রশ্নটি হলো:' },
  { id: 'ta-IN', name: 'Tamil (India)', shortName: 'Tamil', nativeName: 'தமிழ்', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'ta-IN', greeting: 'வணக்கம்! உங்கள் நேர்காணல் கேள்வி இதோ:' },
  { id: 'te-IN', name: 'Telugu (India)', shortName: 'Telugu', nativeName: 'తెలుగు', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'te-IN', greeting: 'నమస్కారం! మీ ఇంటర్వ్యూ ప్రశ్న ఇక్కడ ఉంది:' },
  { id: 'mr-IN', name: 'Marathi (India)', shortName: 'Marathi', nativeName: 'मराठी', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'mr-IN', greeting: 'नमस्कार! तुमचा मुलाखतीचा प्रश्न असा आहे:' },
  { id: 'gu-IN', name: 'Gujarati (India)', shortName: 'Gujarati', nativeName: 'ગુજરાતી', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'gu-IN', greeting: 'નમસ્તે! તમારો ઇન્ટરવ્યૂ પ્રશ્ન અહીં છે:' },
  { id: 'kn-IN', name: 'Kannada (India)', shortName: 'Kannada', nativeName: 'ಕನ್ನಡ', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'kn-IN', greeting: 'ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಸಂದರ್ಶನದ ಪ್ರಶ್ನೆ ಇಲ್ಲಿದೆ:' },
  { id: 'ml-IN', name: 'Malayalam (India)', shortName: 'Malayalam', nativeName: 'മലയാളം', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'ml-IN', greeting: 'നമസ്കാരം! നിങ്ങളുടെ ഇന്റർവ്യൂ ചോദ്യം ഇതാ:' },
  { id: 'pa-IN', name: 'Punjabi (India)', shortName: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', country: 'India', region: 'Asia', flag: '🇮🇳', speechCode: 'pa-IN', greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਤੁਹਾਡਾ ਇੰਟਰਵਿਊ ਸਵਾਲ ਇਹ ਹੈ:' },
  { id: 'ur-PK', name: 'Urdu (Pakistan)', shortName: 'Urdu', nativeName: 'اردو', country: 'Pakistan', region: 'Asia', flag: '🇵🇰', speechCode: 'ur-PK', fallbackSpeechCode: 'hi-IN', greeting: 'السلام علیکم! آپ کا انٹرویو سوال یہ ہے:' },
  { id: 'ne-NP', name: 'Nepali (Nepal)', shortName: 'Nepali', nativeName: 'नेपाली', country: 'Nepal', region: 'Asia', flag: '🇳🇵', speechCode: 'ne-NP', fallbackSpeechCode: 'hi-IN', greeting: 'नमस्ते! तपाईंको अन्तर्वार्ता प्रश्न यहाँ छ:' },
  { id: 'si-LK', name: 'Sinhala (Sri Lanka)', shortName: 'Sinhala', nativeName: 'සිංහල', country: 'Sri Lanka', region: 'Asia', flag: '🇱🇰', speechCode: 'si-LK', greeting: 'ආයුබෝවන්! ඔබේ සම්මුඛ පරීක්ෂණ ප්‍රශ්නය මෙන්න:' },

  // East & Southeast Asia
  { id: 'zh-CN', name: 'Chinese Simplified (China)', shortName: 'Chinese (CN)', nativeName: '中文 (简体)', country: 'China', region: 'Asia', flag: '🇨🇳', speechCode: 'zh-CN', greeting: '你好！这是您的面试问题：' },
  { id: 'zh-TW', name: 'Chinese Traditional (Taiwan)', shortName: 'Chinese (TW)', nativeName: '中文 (繁體)', country: 'Taiwan', region: 'Asia', flag: '🇹🇼', speechCode: 'zh-TW', greeting: '您好！這是您的面試問題：' },
  { id: 'zh-HK', name: 'Cantonese (Hong Kong)', shortName: 'Cantonese', nativeName: '廣東話', country: 'Hong Kong', region: 'Asia', flag: '🇭🇰', speechCode: 'zh-HK', greeting: '你好！呢個係你嘅面試問題：' },
  { id: 'ja-JP', name: 'Japanese (Japan)', shortName: 'Japanese', nativeName: '日本語', country: 'Japan', region: 'Asia', flag: '🇯🇵', speechCode: 'ja-JP', greeting: 'こんにちは！面接の質問はこちらです：' },
  { id: 'ko-KR', name: 'Korean (South Korea)', shortName: 'Korean', nativeName: '한국어', country: 'South Korea', region: 'Asia', flag: '🇰🇷', speechCode: 'ko-KR', greeting: '안녕하세요! 면접 질문입니다:' },
  { id: 'vi-VN', name: 'Vietnamese (Vietnam)', shortName: 'Vietnamese', nativeName: 'Tiếng Việt', country: 'Vietnam', region: 'Asia', flag: '🇻🇳', speechCode: 'vi-VN', greeting: 'Xin chào! Đây là câu hỏi phỏng vấn của bạn:' },
  { id: 'th-TH', name: 'Thai (Thailand)', shortName: 'Thai', nativeName: 'ไทย', country: 'Thailand', region: 'Asia', flag: '🇹🇭', speechCode: 'th-TH', greeting: 'สวัสดีครับ นี่คือคำถามสัมภาษณ์ของคุณ:' },
  { id: 'id-ID', name: 'Indonesian (Indonesia)', shortName: 'Indonesian', nativeName: 'Bahasa Indonesia', country: 'Indonesia', region: 'Asia', flag: '🇮🇩', speechCode: 'id-ID', greeting: 'Halo! Berikut pertanyaan wawancara Anda:' },
  { id: 'ms-MY', name: 'Malay (Malaysia)', shortName: 'Malay', nativeName: 'Bahasa Melayu', country: 'Malaysia', region: 'Asia', flag: '🇲🇾', speechCode: 'ms-MY', greeting: 'Hai! Berikut ialah soalan temu duga anda:' },
  { id: 'fil-PH', name: 'Filipino / Tagalog (Philippines)', shortName: 'Filipino', nativeName: 'Filipino', country: 'Philippines', region: 'Asia', flag: '🇵🇭', speechCode: 'fil-PH', fallbackSpeechCode: 'en-PH', greeting: 'Kumusta! Narito ang iyong tanong sa panayam:' },
  { id: 'my-MM', name: 'Burmese (Myanmar)', shortName: 'Burmese', nativeName: 'မြန်မာဘာသာ', country: 'Myanmar', region: 'Asia', flag: '🇲🇲', speechCode: 'my-MM', greeting: 'မင်္ဂလာပါ! သင့်အင်တာဗျူးမေးခွန်းမှာ-' },
  { id: 'km-KH', name: 'Khmer (Cambodia)', shortName: 'Khmer', nativeName: 'ភាសាខ្មែរ', country: 'Cambodia', region: 'Asia', flag: '🇰🇭', speechCode: 'km-KH', greeting: 'សួស្តី! នេះគឺជាសំណួរសម្ភាសន៍របស់អ្នក៖' },
  { id: 'lo-LA', name: 'Lao (Laos)', shortName: 'Lao', nativeName: 'ລາວ', country: 'Laos', region: 'Asia', flag: '🇱🇦', speechCode: 'lo-LA', greeting: 'ສະບາຍດີ! ນີ້ແມ່ນຄຳຖາມສຳພາດຂອງທ່ານ:' },
  { id: 'mn-MN', name: 'Mongolian (Mongolia)', shortName: 'Mongolian', nativeName: 'Монгол', country: 'Mongolia', region: 'Asia', flag: '🇲🇳', speechCode: 'mn-MN', greeting: 'Сайн байна уу! Таны ярилцлагын асуулт:' },

  // Central Asia & Caucasus
  { id: 'kk-KZ', name: 'Kazakh (Kazakhstan)', shortName: 'Kazakh', nativeName: 'Қазақ тілі', country: 'Kazakhstan', region: 'Asia', flag: '🇰🇿', speechCode: 'kk-KZ', fallbackSpeechCode: 'ru-RU', greeting: 'Сәлеметсіз бе! Сұхбат сұрағы:' },
  { id: 'uz-UZ', name: 'Uzbek (Uzbekistan)', shortName: 'Uzbek', nativeName: 'Oʻzbekcha', country: 'Uzbekistan', region: 'Asia', flag: '🇺🇿', speechCode: 'uz-UZ', greeting: 'Assalomu alaykum! Intervyu savolingiz:' },
  { id: 'ka-GE', name: 'Georgian (Georgia)', shortName: 'Georgian', nativeName: 'ქართული', country: 'Georgia', region: 'Europe', flag: '🇬🇪', speechCode: 'ka-GE', greeting: 'გამარჯობა! გასაუბრების კითხვა:' },
  { id: 'hy-AM', name: 'Armenian (Armenia)', shortName: 'Armenian', nativeName: 'Հայերեն', country: 'Armenia', region: 'Europe', flag: '🇦🇲', speechCode: 'hy-AM', greeting: 'Բարև ձեզ։ Հարցազրույցի հարցը հետևյալն է՝' },
  { id: 'az-AZ', name: 'Azerbaijani (Azerbaijan)', shortName: 'Azerbaijani', nativeName: 'Azərbaycan dili', country: 'Azerbaijan', region: 'Asia', flag: '🇦🇿', speechCode: 'az-AZ', greeting: 'Salam! Müsahibə sualınız:' },

  // Middle East & North Africa
  { id: 'ar-SA', name: 'Arabic (Saudi Arabia)', shortName: 'Arabic (SA)', nativeName: 'العربية', country: 'Saudi Arabia', region: 'Middle East', flag: '🇸🇦', speechCode: 'ar-SA', greeting: 'مرحباً! هذا هو سؤال المقابلة الخاص بك:' },
  { id: 'ar-AE', name: 'Arabic (UAE)', shortName: 'Arabic (UAE)', nativeName: 'العربية (الإمارات)', country: 'United Arab Emirates', region: 'Middle East', flag: '🇦🇪', speechCode: 'ar-AE', fallbackSpeechCode: 'ar-SA', greeting: 'مرحباً! هذا هو سؤال المقابلة الخاص بك:' },
  { id: 'ar-EG', name: 'Arabic (Egypt)', shortName: 'Arabic (EG)', nativeName: 'العربية (مصر)', country: 'Egypt', region: 'Africa', flag: '🇪🇬', speechCode: 'ar-EG', fallbackSpeechCode: 'ar-SA', greeting: 'أهلاً بك! إليك سؤال المقابلة:' },
  { id: 'ar-MA', name: 'Arabic (Morocco)', shortName: 'Arabic (MA)', nativeName: 'العربية (المغرب)', country: 'Morocco', region: 'Africa', flag: '🇲🇦', speechCode: 'ar-MA', fallbackSpeechCode: 'ar-SA', greeting: 'مرحباً! إليك سؤال المقابلة:' },
  { id: 'ar-QA', name: 'Arabic (Qatar)', shortName: 'Arabic (QA)', nativeName: 'العربية (قطر)', country: 'Qatar', region: 'Middle East', flag: '🇶🇦', speechCode: 'ar-QA', fallbackSpeechCode: 'ar-SA', greeting: 'مرحباً! هذا هو سؤال المقابلة الخاص بك:' },
  { id: 'ar-JO', name: 'Arabic (Jordan)', shortName: 'Arabic (JO)', nativeName: 'العربية (الأردن)', country: 'Jordan', region: 'Middle East', flag: '🇯🇴', speechCode: 'ar-JO', fallbackSpeechCode: 'ar-SA', greeting: 'مرحباً! هذا هو سؤال المقابلة الخاص بك:' },
  { id: 'tr-TR', name: 'Turkish (Turkey)', shortName: 'Turkish', nativeName: 'Türkçe', country: 'Turkey', region: 'Middle East', flag: '🇹🇷', speechCode: 'tr-TR', greeting: 'Merhaba! Mülakat sorunuz burada:' },
  { id: 'fa-IR', name: 'Persian / Farsi (Iran)', shortName: 'Persian', nativeName: 'فارسی', country: 'Iran', region: 'Middle East', flag: '🇮🇷', speechCode: 'fa-IR', greeting: 'سلام! سوال مصاحبه شما این است:' },
  { id: 'he-IL', name: 'Hebrew (Israel)', shortName: 'Hebrew', nativeName: 'עברית', country: 'Israel', region: 'Middle East', flag: '🇮🇱', speechCode: 'he-IL', greeting: 'שלום! הנה שאלת הראיון שלך:' },

  // Europe
  { id: 'es-ES', name: 'Spanish (Spain)', shortName: 'Spanish (ES)', nativeName: 'Español', country: 'Spain', region: 'Europe', flag: '🇪🇸', speechCode: 'es-ES', greeting: '¡Hola! Aquí está su pregunta de entrevista:' },
  { id: 'fr-FR', name: 'French (France)', shortName: 'French (FR)', nativeName: 'Français', country: 'France', region: 'Europe', flag: '🇫🇷', speechCode: 'fr-FR', greeting: "Bonjour ! Voici votre question d'entretien :" },
  { id: 'de-DE', name: 'German (Germany)', shortName: 'German (DE)', nativeName: 'Deutsch', country: 'Germany', region: 'Europe', flag: '🇩🇪', speechCode: 'de-DE', greeting: 'Hallo! Hier ist Ihre Interviewfrage:' },
  { id: 'de-AT', name: 'German (Austria)', shortName: 'German (AT)', nativeName: 'Deutsch (Österreich)', country: 'Austria', region: 'Europe', flag: '🇦🇹', speechCode: 'de-AT', fallbackSpeechCode: 'de-DE', greeting: 'Hallo! Hier ist Ihre Interviewfrage:' },
  { id: 'de-CH', name: 'German (Switzerland)', shortName: 'German (CH)', nativeName: 'Deutsch (Schweiz)', country: 'Switzerland', region: 'Europe', flag: '🇨🇭', speechCode: 'de-CH', fallbackSpeechCode: 'de-DE', greeting: 'Grüezi! Hier ist Ihre Interviewfrage:' },
  { id: 'it-IT', name: 'Italian (Italy)', shortName: 'Italian', nativeName: 'Italiano', country: 'Italy', region: 'Europe', flag: '🇮🇹', speechCode: 'it-IT', greeting: 'Ciao! Ecco la tua domanda di colloquio:' },
  { id: 'pt-PT', name: 'Portuguese (Portugal)', shortName: 'Portuguese (PT)', nativeName: 'Português', country: 'Portugal', region: 'Europe', flag: '🇵🇹', speechCode: 'pt-PT', fallbackSpeechCode: 'pt-BR', greeting: 'Olá! Aqui está a sua pergunta de entrevista:' },
  { id: 'nl-NL', name: 'Dutch (Netherlands)', shortName: 'Dutch (NL)', nativeName: 'Nederlands', country: 'Netherlands', region: 'Europe', flag: '🇳🇱', speechCode: 'nl-NL', greeting: 'Hallo! Hier is uw sollicitatievraag:' },
  { id: 'nl-BE', name: 'Dutch (Belgium)', shortName: 'Dutch (BE)', nativeName: 'Nederlands (België)', country: 'Belgium', region: 'Europe', flag: '🇧🇪', speechCode: 'nl-BE', fallbackSpeechCode: 'nl-NL', greeting: 'Hallo! Hier is uw sollicitatievraag:' },
  { id: 'pl-PL', name: 'Polish (Poland)', shortName: 'Polish', nativeName: 'Polski', country: 'Poland', region: 'Europe', flag: '🇵🇱', speechCode: 'pl-PL', greeting: 'Cześć! Oto Twoje pytanie rekrutacyjne:' },
  { id: 'ru-RU', name: 'Russian (Russia)', shortName: 'Russian', nativeName: 'Русский', country: 'Russia', region: 'Europe', flag: '🇷🇺', speechCode: 'ru-RU', greeting: 'Здравствуйте! Вот ваш вопрос для собеседования:' },
  { id: 'uk-UA', name: 'Ukrainian (Ukraine)', shortName: 'Ukrainian', nativeName: 'Українська', country: 'Ukraine', region: 'Europe', flag: '🇺🇦', speechCode: 'uk-UA', greeting: 'Вітаю! Ось ваше запитання для співбесіди:' },
  { id: 'ro-RO', name: 'Romanian (Romania)', shortName: 'Romanian', nativeName: 'Română', country: 'Romania', region: 'Europe', flag: '🇷🇴', speechCode: 'ro-RO', greeting: 'Bună! Iată întrebarea de interviu:' },
  { id: 'cs-CZ', name: 'Czech (Czechia)', shortName: 'Czech', nativeName: 'Čeština', country: 'Czechia', region: 'Europe', flag: '🇨🇿', speechCode: 'cs-CZ', greeting: 'Dobrý den! Zde je otázka k pohovoru:' },
  { id: 'sk-SK', name: 'Slovak (Slovakia)', shortName: 'Slovak', nativeName: 'Slovenčina', country: 'Slovakia', region: 'Europe', flag: '🇸🇰', speechCode: 'sk-SK', greeting: 'Dobrý deň! Tu je otázka na pohovor:' },
  { id: 'hu-HU', name: 'Hungarian (Hungary)', shortName: 'Hungarian', nativeName: 'Magyar', country: 'Hungary', region: 'Europe', flag: '🇭🇺', speechCode: 'hu-HU', greeting: 'Üdvözlöm! Íme az interjúkérdés:' },
  { id: 'el-GR', name: 'Greek (Greece)', shortName: 'Greek', nativeName: 'Ελληνικά', country: 'Greece', region: 'Europe', flag: '🇬🇷', speechCode: 'el-GR', greeting: 'Γεια σας! Ορίστε η ερώτηση της συνέντευξης:' },
  { id: 'sv-SE', name: 'Swedish (Sweden)', shortName: 'Swedish', nativeName: 'Svenska', country: 'Sweden', region: 'Europe', flag: '🇸🇪', speechCode: 'sv-SE', greeting: 'Hej! Här är din intervjufråga:' },
  { id: 'nb-NO', name: 'Norwegian (Norway)', shortName: 'Norwegian', nativeName: 'Norsk', country: 'Norway', region: 'Europe', flag: '🇳🇴', speechCode: 'nb-NO', greeting: 'Hei! Her er intervjuspørsmålet ditt:' },
  { id: 'da-DK', name: 'Danish (Denmark)', shortName: 'Danish', nativeName: 'Dansk', country: 'Denmark', region: 'Europe', flag: '🇩🇰', speechCode: 'da-DK', greeting: 'Hej! Her er dit interviewspørgsmål:' },
  { id: 'fi-FI', name: 'Finnish (Finland)', shortName: 'Finnish', nativeName: 'Suomi', country: 'Finland', region: 'Europe', flag: '🇫🇮', speechCode: 'fi-FI', greeting: 'Hei! Tässä on haastattelukysymyksesi:' },
  { id: 'is-IS', name: 'Icelandic (Iceland)', shortName: 'Icelandic', nativeName: 'Íslenska', country: 'Iceland', region: 'Europe', flag: '🇮🇸', speechCode: 'is-IS', greeting: 'Halló! Hér er viðtalsspurningin þín:' },
  { id: 'bg-BG', name: 'Bulgarian (Bulgaria)', shortName: 'Bulgarian', nativeName: 'Български', country: 'Bulgaria', region: 'Europe', flag: '🇧🇬', speechCode: 'bg-BG', greeting: 'Здравейте! Ето вашия въпрос за интервю:' },
  { id: 'hr-HR', name: 'Croatian (Croatia)', shortName: 'Croatian', nativeName: 'Hrvatski', country: 'Croatia', region: 'Europe', flag: '🇭🇷', speechCode: 'hr-HR', greeting: 'Pozdrav! Evo vašeg pitanja za intervju:' },
  { id: 'sr-RS', name: 'Serbian (Serbia)', shortName: 'Serbian', nativeName: 'Српски', country: 'Serbia', region: 'Europe', flag: '🇷🇸', speechCode: 'sr-RS', greeting: 'Здраво! Ево вашег питања за интервју:' },
  { id: 'sl-SI', name: 'Slovenian (Slovenia)', shortName: 'Slovenian', nativeName: 'Slovenščina', country: 'Slovenia', region: 'Europe', flag: '🇸🇮', speechCode: 'sl-SI', greeting: 'Pozdravljeni! Tukaj je vaše vprašanje za razgovor:' },
  { id: 'et-EE', name: 'Estonian (Estonia)', shortName: 'Estonian', nativeName: 'Eesti', country: 'Estonia', region: 'Europe', flag: '🇪🇪', speechCode: 'et-EE', greeting: 'Tere! Siin on teie intervjuuküsimus:' },
  { id: 'lv-LV', name: 'Latvian (Latvia)', shortName: 'Latvian', nativeName: 'Latviešu', country: 'Latvia', region: 'Europe', flag: '🇱🇻', speechCode: 'lv-LV', greeting: 'Sveiki! Šeit ir jūsu intervijas jautājums:' },
  { id: 'lt-LT', name: 'Lithuanian (Lithuania)', shortName: 'Lithuanian', nativeName: 'Lietuvių', country: 'Lithuania', region: 'Europe', flag: '🇱🇹', speechCode: 'lt-LT', greeting: 'Sveiki! Štai jūsų interviu klausimas:' },
  { id: 'sq-AL', name: 'Albanian (Albania)', shortName: 'Albanian', nativeName: 'Shqip', country: 'Albania', region: 'Europe', flag: '🇦🇱', speechCode: 'sq-AL', greeting: 'Përshëndetje! Ja pyetja juaj e intervistës:' },
  { id: 'ca-ES', name: 'Catalan (Spain / Andorra)', shortName: 'Catalan', nativeName: 'Català', country: 'Andorra', region: 'Europe', flag: '🇦🇩', speechCode: 'ca-ES', greeting: "Hola! Aquí tens la teva pregunta d'entrevista:" },
  { id: 'ga-IE', name: 'Irish (Ireland)', shortName: 'Irish', nativeName: 'Gaeilge', country: 'Ireland', region: 'Europe', flag: '🇮🇪', speechCode: 'ga-IE', fallbackSpeechCode: 'en-IE', greeting: 'Dia duit! Seo do cheist agallaimh:' },
  { id: 'mt-MT', name: 'Maltese (Malta)', shortName: 'Maltese', nativeName: 'Malti', country: 'Malta', region: 'Europe', flag: '🇲🇹', speechCode: 'mt-MT', greeting: 'Bonġu! Hawn hi l-mistoqsija tal-intervista tiegħek:' },

  // Latin America & Caribbean
  { id: 'pt-BR', name: 'Portuguese (Brazil)', shortName: 'Portuguese (BR)', nativeName: 'Português', country: 'Brazil', region: 'Americas', flag: '🇧🇷', speechCode: 'pt-BR', greeting: 'Olá! Aqui está a sua pergunta da entrevista:' },
  { id: 'es-MX', name: 'Spanish (Mexico)', shortName: 'Spanish (MX)', nativeName: 'Español (México)', country: 'Mexico', region: 'Americas', flag: '🇲🇽', speechCode: 'es-MX', fallbackSpeechCode: 'es-ES', greeting: '¡Hola! Aquí está tu pregunta de entrevista:' },
  { id: 'es-AR', name: 'Spanish (Argentina)', shortName: 'Spanish (AR)', nativeName: 'Español (Argentina)', country: 'Argentina', region: 'Americas', flag: '🇦🇷', speechCode: 'es-AR', fallbackSpeechCode: 'es-ES', greeting: '¡Hola! Acá tenés tu pregunta de entrevista:' },
  { id: 'es-CO', name: 'Spanish (Colombia)', shortName: 'Spanish (CO)', nativeName: 'Español (Colombia)', country: 'Colombia', region: 'Americas', flag: '🇨🇴', speechCode: 'es-CO', fallbackSpeechCode: 'es-ES', greeting: '¡Hola! Aquí está tu pregunta de entrevista:' },
  { id: 'es-CL', name: 'Spanish (Chile)', shortName: 'Spanish (CL)', nativeName: 'Español (Chile)', country: 'Chile', region: 'Americas', flag: '🇨🇱', speechCode: 'es-CL', fallbackSpeechCode: 'es-ES', greeting: '¡Hola! Aquí está tu pregunta de entrevista:' },
  { id: 'es-PE', name: 'Spanish (Peru)', shortName: 'Spanish (PE)', nativeName: 'Español (Perú)', country: 'Peru', region: 'Americas', flag: '🇵🇪', speechCode: 'es-PE', fallbackSpeechCode: 'es-ES', greeting: '¡Hola! Aquí está tu pregunta de entrevista:' },
  { id: 'fr-CA', name: 'French (Canada)', shortName: 'French (CA)', nativeName: 'Français (Canada)', country: 'Canada', region: 'Americas', flag: '🇨🇦', speechCode: 'fr-CA', fallbackSpeechCode: 'fr-FR', greeting: "Bonjour ! Voici votre question d'entrevue :" },

  // Sub-Saharan Africa
  { id: 'sw-KE', name: 'Swahili (Kenya / Tanzania)', shortName: 'Swahili', nativeName: 'Kiswahili', country: 'Kenya', region: 'Africa', flag: '🇰🇪', speechCode: 'sw-KE', fallbackSpeechCode: 'en-KE', greeting: 'Habari! Hili hapa ni swali lako la usaili:' },
  { id: 'am-ET', name: 'Amharic (Ethiopia)', shortName: 'Amharic', nativeName: 'አማርኛ', country: 'Ethiopia', region: 'Africa', flag: '🇪🇹', speechCode: 'am-ET', greeting: 'ሰላም! የቃለ መጠይቅ ጥያቄዎ እነሆ:' },
  { id: 'af-ZA', name: 'Afrikaans (South Africa)', shortName: 'Afrikaans', nativeName: 'Afrikaans', country: 'South Africa', region: 'Africa', flag: '🇿🇦', speechCode: 'af-ZA', greeting: 'Hallo! Hier is jou onderhoudsvraag:' },
  { id: 'zu-ZA', name: 'Zulu (South Africa)', shortName: 'Zulu', nativeName: 'isiZulu', country: 'South Africa', region: 'Africa', flag: '🇿🇦', speechCode: 'zu-ZA', fallbackSpeechCode: 'en-ZA', greeting: 'Sawubona! Nanku umbuzo wakho wenhlolokhono:' },
  { id: 'yo-NG', name: 'Yoruba (Nigeria)', shortName: 'Yoruba', nativeName: 'Èdè Yorùbá', country: 'Nigeria', region: 'Africa', flag: '🇳🇬', speechCode: 'yo-NG', fallbackSpeechCode: 'en-NG', greeting: 'Pẹ̀lẹ́ o! Ìbéèrè ìfọ̀rọ̀wánilẹ́nuwò rẹ rèé:' },
  { id: 'ha-NG', name: 'Hausa (Nigeria / Niger)', shortName: 'Hausa', nativeName: 'Hausa', country: 'Nigeria', region: 'Africa', flag: '🇳🇬', speechCode: 'ha-NG', fallbackSpeechCode: 'en-NG', greeting: 'Sannu! Ga tambayar hirarku:' },
  { id: 'so-SO', name: 'Somali (Somalia)', shortName: 'Somali', nativeName: 'Soomaali', country: 'Somalia', region: 'Africa', flag: '🇸🇴', speechCode: 'so-SO', greeting: 'Salaan! Waa kan su’aasha wareysigaaga:' },
  { id: 'rw-RW', name: 'Kinyarwanda (Rwanda)', shortName: 'Kinyarwanda', nativeName: 'Ikinyarwanda', country: 'Rwanda', region: 'Africa', flag: '🇷🇼', speechCode: 'rw-RW', fallbackSpeechCode: 'fr-FR', greeting: 'Muraho! Dore ikibazo cyawe cy’ikiganiro:' },

  // Oceania Indigenous
  { id: 'mi-NZ', name: 'Māori (New Zealand)', shortName: 'Māori', nativeName: 'Te Reo Māori', country: 'New Zealand', region: 'Oceania', flag: '🇳🇿', speechCode: 'mi-NZ', fallbackSpeechCode: 'en-NZ', greeting: 'Kia ora! Anei tō pātai uiui:' }
];

export const LANGUAGE_REGIONS = ['All', 'Asia', 'Europe', 'Americas', 'Middle East', 'Africa', 'Oceania'];

export const POPULAR_LANGUAGE_IDS = [
  'en-US', 'hi-IN', 'hinglish', 'es-ES', 'fr-FR', 'de-DE', 'ja-JP', 'zh-CN', 'ar-SA', 'pt-BR', 'ru-RU', 'ko-KR'
];
