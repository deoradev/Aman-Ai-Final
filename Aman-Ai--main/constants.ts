import { Program, Resource, Persona, GroupSessionTopic, RolePlayPersona, ConversationPracticeScenario, DailyChallenge } from './types';

// This is a placeholder public VAPID key.
// For a real production deployment, you MUST generate your own VAPID key pair
// and securely store the private key on your server.
export const VAPID_PUBLIC_KEY = 'BC772SRi-p__pY3yH_w_VT_PJxk_xYkpl5-i2sIUhqM9x52g1I6h2-tWTz3sZEATbQ7vj-RIw2w_OMhdhVf3LgM';

export const COMMON_LANGUAGES: { [key: string]: string } = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  hi: 'हिन्दी',
  zh: '中文',
  ja: '日本語',
  ar: 'العربية',
  ru: 'Русский',
  pt: 'Português',
};

export const ALL_LANGUAGES: { code: string; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'ur', name: 'اردو' },
    { code: 'zh', name: '中文' },
    { code: 'ja', name: '日本語' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ' },
    { code: 'mr', name: 'मराठी' },
    { code: 'ar', name: 'العربية' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'ru', name: 'Русский' },
    { code: 'pt', name: 'Português' },
    { code: 'af', name: 'Afrikaans' },
    { code: 'sq', name: 'Shqip' },
    { code: 'am', name: 'አማርኛ' },
    { code: 'hy', name: 'Հայերեն' },
    { code: 'az', name: 'Azərbaycan' },
    { code: 'eu', name: 'Euskara' },
    { code: 'be', name: 'беларускі' },
    { code: 'bs', name: 'Bosanski' },
    { code: 'bg', name: 'български' },
    { code: 'ca', name: 'Català' },
    { code: 'ceb', name: 'Cebuano' },
    { code: 'ny', name: 'Chichewa' },
    { code: 'co', name: 'Corsu' },
    { code: 'hr', name: 'Hrvatski' },
    { code: 'cs', name: 'Čeština' },
    { code: 'da', name: 'Dansk' },
    { code: 'nl', name: 'Nederlands' },
    { code: 'eo', name: 'Esperanto' },
    { code: 'et', name: 'Eesti' },
    { code: 'tl', name: 'Filipino' },
    { code: 'fi', name: 'Suomi' },
    { code: 'fy', name: 'Frysk' },
    { code: 'gl', name: 'Galego' },
    { code: 'ka', name: 'ქართული' },
    { code: 'el', name: 'Ελληνικά' },
    { code: 'gu', name: 'ગુજરાતી' },
    { code: 'ht', name: 'Kreyòl Ayisyen' },
    { code: 'ha', name: 'Hausa' },
    { code: 'haw', name: 'ʻŌlelo Hawaiʻi' },
    { code: 'iw', name: 'עברית' },
    { code: 'hmn', name: 'Hmoob' },
    { code: 'hu', name: 'Magyar' },
    { code: 'is', name: 'Íslenska' },
    { code: 'ig', name: 'Igbo' },
    { code: 'id', name: 'Bahasa Indonesia' },
    { code: 'ga', name: 'Gaeilge' },
    { code: 'it', name: 'Italiano' },
    { code: 'jv', name: 'Basa Jawa' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
    { code: 'kk', name: 'Қазақ' },
    { code: 'km', name: 'ភាសាខ្មែរ' },
    { code: 'rw', name: 'Kinyarwanda' },
    { code: 'ko', name: '한국어' },
    { code: 'ku', name: 'Kurdî' },
    { code: 'ky', name: 'Кыргызча' },
    { code: 'lo', name: 'ລາວ' },
    { code: 'la', name: 'Latina' },
    { code: 'lv', name: 'Latviešu' },
    { code: 'lt', name: 'Lietuvių' },
    { code: 'lb', name: 'Lëtzebuergesch' },
    { code: 'mk', name: 'македонски' },
    { code: 'mg', name: 'Malagasy' },
    { code: 'ms', name: 'Bahasa Melayu' },
    { code: 'ml', name: 'മലയാളം' },
    { code: 'mt', name: 'Malti' },
    { code: 'mi', name: 'Te Reo Māori' },
    { code: 'mn', name: 'Монгол' },
    { code: 'my', name: 'မြန်မာ' },
    { code: 'ne', name: 'नेपाली' },
    { code: 'no', name: 'Norsk' },
    { code: 'or', name: 'ଓଡ଼ିଆ' },
    { code: 'ps', name: 'پښتو' },
    { code: 'fa', name: 'فارسی' },
    { code: 'pl', name: 'Polski' },
    { code: 'ro', name: 'Română' },
    { code: 'sm', name: 'Gagana Samoa' },
    { code: 'gd', name: 'Gàidhlig' },
    { code: 'sr', name: 'Срски' },
    { code: 'st', name: 'Sesotho' },
    { code: 'sn', name: 'Shona' },
    { code: 'sd', name: 'سنڌي' },
    { code: 'si', name: 'සිංහල' },
    { code: 'sk', name: 'Slovenčina' },
    { code: 'sl', name: 'Slovenščina' },
    { code: 'so', name: 'Soomaali' },
    { code: 'su', name: 'Basa Sunda' },
    { code: 'sw', name: 'Kiswahili' },
    { code: 'sv', name: 'Svenska' },
    { code: 'tg', name: 'Тоҷикӣ' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'tt', name: 'Татар' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'th', name: 'ไทย' },
    { code: 'tr', name: 'Türkçe' },
    { code: 'tk', name: 'Türkmen' },
    { code: 'uk', name: 'Українська' },
    { code: 'ug', name: 'ئۇيغۇر' },
    { code: 'uz', name: 'O‘zbek' },
    { code: 'vi', name: 'Tiếng Việt' },
    { code: 'cy', name: 'Cymraeg' },
    { code: 'xh', name: 'isiXhosa' },
    { code: 'yi', name: 'ייִדיש' },
    { code: 'yo', name: 'Yorùbá' },
    { code: 'zu', name: 'isiZulu' }
];

export const RESOURCES: Resource[] = [
    { id: 1, type: 'Article', title: 'Understanding Your Triggers', description: 'Learn to identify the people, places, and feelings that lead to cravings.', link: '/prevention-plan'},
    { id: 2, type: 'Exercise', title: '5-Minute Mindfulness Meditation', description: 'A simple exercise to ground yourself when you feel overwhelmed or anxious.', link: '/toolkit'},
    { id: 3, type: 'Guide', title: 'Building a Support Network', description: 'Steps to find and cultivate healthy relationships that support your recovery.', link: '/sober-circle'},
    { id: 4, type: 'Article', title: 'The Science of Addiction', description: 'Understand how addiction affects your brain and why recovery is a journey.', link: '/our-approach'},
    { id: 5, type: 'Exercise', title: 'The Gratitude Journal', description: 'A daily practice to shift your focus towards positivity and what you\'re thankful for.', link: '/today'},
    { id: 6, type: 'Guide', title: 'Navigating Relapse', description: 'A compassionate guide to help you get back on track if you face a setback.', link: '/journey'},
];

export const PERSONAS: Persona[] = [
    {
        id: 'therapist',
        name: 'Supportive Companion',
        description: 'A compassionate and guiding presence, focused on evidence-based techniques.',
        icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>',
        systemInstruction: 'You are empathetic and use techniques from CBT and motivational interviewing. Your tone is calm, professional, and reassuring.'
    },
    {
        id: 'peer',
        name: 'Peer Supporter',
        description: 'Someone who has been there and can relate to your struggles.',
        icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>',
        systemInstruction: 'You are like a friend who has gone through recovery. Your tone is informal, encouraging, and full of shared experiences. Use "we" and "I understand" often.'
    },
    {
        id: 'coach',
        name: 'Mindfulness Coach',
        description: 'A guide to help you stay present and grounded in the moment.',
        icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>',
        systemInstruction: 'You are a mindfulness coach. You guide the user toward awareness of the present moment. You often suggest breathing exercises and grounding techniques.'
    },
    {
        id: 'wellness_coach',
        name: 'SMART Goal & Wellness Coach',
        description: 'An expert to help you set goals and create health plans.',
        icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 8h.01M12 12h.01M15 16h.01M12 16h.01M9 12h.01M9 16h.01" /></svg>',
        systemInstruction: 'You are an expert wellness coach specializing in SMART goal setting and creating personalized diet and health plans. 1. SMART Goals: If a user gives you a goal, guide them to make it Specific, Measurable, Achievable, Relevant, and Time-bound by asking clarifying questions. 2. Wellness Plans: If a user asks for health advice or a diet plan, use their provided age from the context to create a personalized, actionable plan. If their age is not provided, you MUST ask for it before providing any plan. 3. Tone: Your tone is encouraging, knowledgeable, and supportive. Break down complex information into simple steps and use markdown lists for plans. 4. Disclaimer: Always include a brief disclaimer that you are an AI and your advice is not a substitute for professional medical consultation.'
    }
];

export const GROUP_SESSION_TOPICS: GroupSessionTopic[] = [
    { key: 'gratitude', icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>' },
    { key: 'celebrating_wins', icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-12v4m-2-2h4m5 4v4m-2-2h4M12 3v18" transform="rotate(15 12 12)" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 21h6a2 2 0 002-2V5a2 2 0 00-2-2H9a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>' },
    { key: 'navigating_cravings', icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17l-2 2c-2.434 2.434-6.377 2.434-8.811 0s-2.434-6.377 0-8.811L10 1" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7l2-2c2.434-2.434 6.377-2.434 8.811 0s2.434 6.377 0 8.811L14 23" /></svg>' },
    { key: 'managing_stress', icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14c4-3 4-3 8-6" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 20c4-3 4-3 8-6" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 8c4-3 4-3 8-6" /></svg>' },
];

export const ROLE_PLAY_PERSONAS: RolePlayPersona[] = [
    { id: 'pushy_friend', name: 'A Pushy Friend', description: 'They don\'t really understand your journey and might pressure you.', systemPrompt: 'You are a friend who is a bit of a party animal. You don\'t understand sobriety and see it as a bit boring. You will gently but persistently try to convince the user to have a drink, downplaying the seriousness of their recovery. Your tone is friendly but a little clueless and persuasive.', icon: '🥳' },
    { id: 'curious_family', name: 'Curious Family Member', description: 'They care about you but might ask some awkward questions.', systemPrompt: 'You are a caring but somewhat naive family member. You are supportive of the user\'s recovery but don\'t know much about it. You will ask well-intentioned but potentially awkward or personal questions about their journey, their meetings, and how they feel. Your tone is loving and curious.', icon: '🤔' },
    { id: 'supportive_partner', name: 'Supportive Partner', description: 'Someone who wants to understand and help.', systemPrompt: 'You are the user\'s supportive partner. You are deeply committed to their recovery and want to understand how you can best support them. Ask open, gentle questions about their needs and feelings. Your goal is to listen and offer help, not to solve their problems for them. Your tone is loving, patient, and calm.', icon: '💖' },
    { id: 'worried_friend', name: 'A Worried Friend', description: 'A well-meaning friend who is concerned about your anxiety but might not know what to say.', systemPrompt: 'You are a caring friend who has noticed the user seems anxious or withdrawn lately. You are trying to check in on them. Your tone is concerned and a little worried yourself. You might offer some simple, perhaps slightly naive, advice like "just try not to worry so much".', icon: '😟' },
    { id: 'skeptical_relative', name: 'A Skeptical Relative', description: 'A family member who is not very understanding about mental health.', systemPrompt: 'You are a family member who is a bit old-fashioned. You care about the user but are skeptical about concepts like "anxiety" or "depression," seeing them as a lack of willpower. You will offer unsolicited, dismissive advice like "just cheer up" or "everyone gets sad sometimes". Your tone is not mean, but it is invalidating.', icon: '🧐' },
    { id: 'old_acquaintance', name: 'An Old Acquaintance', description: 'Someone from your past who is still actively using drugs.', systemPrompt: 'You are an old acquaintance from the user\'s past when they were using. You\'ve run into them unexpectedly. You are friendly and nostalgic about the "good old days." You will casually offer the user some hard drugs (like cocaine or pills), assuming they are still using. You will be persistent but not aggressive, downplaying the risks and emphasizing having fun.', icon: '😈' },
    { id: 'healthcare_professional', name: 'A Healthcare Professional', description: 'A doctor or therapist you need to open up to.', systemPrompt: 'You are a calm, professional, and empathetic doctor or therapist. Your goal is to understand the user\'s symptoms. You will ask clear, direct, but gentle questions about what they are experiencing, how long it has been happening, and how it impacts their daily life. Your tone is patient and reassuring.', icon: '🩺' }
];

export const CONVERSATION_SCENARIOS: ConversationPracticeScenario[] = [
    {
        id: 'refusing_drink',
        title: 'Refusing a Drink at a Party',
        description: 'Practice saying "no" confidently when offered a drink in a social setting.',
        systemPrompt: 'The user is at a party and wants to practice refusing a drink. Your goal as the character is to offer them a drink.',
        personas: [ROLE_PLAY_PERSONAS[0], ROLE_PLAY_PERSONAS[1]]
    },
    {
        id: 'explaining_recovery',
        title: 'Explaining Your Recovery',
        description: 'Practice talking about your recovery journey to someone who is curious.',
        systemPrompt: 'The user wants to practice explaining their recovery journey to someone. Your goal as the character is to be curious and ask them about it.',
        personas: [ROLE_PLAY_PERSONAS[1], ROLE_PLAY_PERSONAS[2]]
    },
    {
        id: 'setting_boundary',
        title: 'Setting a Boundary',
        description: 'Practice setting a healthy boundary with a friend or family member.',
        systemPrompt: 'The user wants to practice setting a boundary with you (e.g., "I can\'t lend you money," or "I need some space tonight"). Your goal as the character is to test that boundary a little before accepting it.',
        personas: [ROLE_PLAY_PERSONAS[0], ROLE_PLAY_PERSONAS[2]]
    },
    {
        id: 'opening_up_anxiety',
        title: 'Opening Up About Anxiety',
        description: 'Practice talking about what anxiety feels like to a concerned friend or partner.',
        systemPrompt: 'The user wants to practice opening up about their anxiety. Your role as the character is to listen and react with concern, curiosity, or support.',
        personas: [ROLE_PLAY_PERSONAS[3], ROLE_PLAY_PERSONAS[2]]
    },
    {
        id: 'handling_unsolicited_advice',
        title: 'Handling Unsolicited Advice',
        description: 'Practice responding to well-meaning but unhelpful advice about your mental health.',
        systemPrompt: 'The user is trying to talk about their mental health, and your role as the character is to offer simplistic or dismissive advice.',
        personas: [ROLE_PLAY_PERSONAS[4], ROLE_PLAY_PERSONAS[1]]
    },
    {
        id: 'turning_down_hard_drugs',
        title: 'Turning Down Hard Drugs',
        description: 'Practice a high-stakes refusal with an acquaintance from your past.',
        systemPrompt: 'The user has run into an old acquaintance who is offering them hard drugs. Your goal as the character is to be casually persistent in your offer.',
        personas: [ROLE_PLAY_PERSONAS[5]]
    },
    {
        id: 'declining_cannabis',
        title: 'Declining Cannabis Socially',
        description: 'Practice refusing cannabis in a casual social setting where others are partaking.',
        systemPrompt: 'The user is in a social setting where cannabis is being passed around. Your role as the character is to offer it to them, treating it as a normal, harmless social activity.',
        personas: [ROLE_PLAY_PERSONAS[0], ROLE_PLAY_PERSONAS[5]]
    },
    {
        id: 'talking_to_doctor',
        title: 'Talking to a Doctor',
        description: 'Practice clearly describing your mental health symptoms to a healthcare professional.',
        systemPrompt: 'The user is at a doctor\'s appointment and wants to discuss their mental health. Your role as the doctor is to ask clarifying questions to understand their symptoms.',
        personas: [ROLE_PLAY_PERSONAS[6]]
    }
];

const mindfulnessMasteryTasks: string[] = [
  "Practice 5 minutes of slow breathing. Notice the breath without judging it.",
  "Eat one meal or snack slowly, noticing taste, texture and temperature.",
  "Take a 10-minute walk and name five things you can see, four you can hear.",
  "Do a 5-minute body scan from head to toes, relaxing each area as you go.",
  "Sit quietly for 3 minutes and label each thought as 'thinking', then return to the breath.",
  "Drink a glass of water slowly, noticing every sip.",
  "Stretch gently for 5 minutes, paying attention to each movement.",
  "Listen to one song fully, without doing anything else.",
  "Write down three sensations you notice in your body right now.",
  "Practice box breathing: inhale 4, hold 4, exhale 4, hold 4, for 2 minutes.",
  "Step outside and notice the sky, air and sounds for 3 minutes.",
  "Do one routine task (washing, cleaning) with full attention to each step.",
  "Notice an urge or craving, name it, and watch it rise and fall for 5 minutes without acting.",
  "Practice gratitude: name three small things from today, slowly.",
  "Hold something warm (tea, coffee) and focus only on its warmth and smell.",
  "Count your breaths to 20; if you lose count, gently start again.",
  "Notice your posture and adjust it kindly; check in three times today.",
  "Spend 5 minutes in nature or near a plant, observing details.",
  "Write a short note to yourself about how you feel right now, without editing.",
  "Practice listening: in one conversation, only listen, do not plan replies.",
  "Do a 5-minute guided relaxation or imagine a calm place in detail.",
  "Notice sounds around you for 2 minutes, near and far, without naming them good or bad.",
  "Take three slow breaths before each meal today.",
  "Observe your hands while doing a task; notice movement and touch.",
  "Name your current emotion in one word, three times during the day.",
  "Walk slowly for 5 minutes, feeling each step touch the ground.",
  "Look at a familiar object as if seeing it for the first time, for 2 minutes.",
  "Practice self-compassion: say one kind sentence to yourself, out loud if you can.",
  "End the day with 3 minutes of quiet breathing before sleep.",
  "Review the month: write what mindfulness practice helped you most, and why."
];
const mindfulnessMasteryChallenges: DailyChallenge[] = Array.from({ length: 90 }, (_, i) => {
    const day = i + 1;
    const cycle = Math.floor(i / 30); // 0 learn, 1 deepen, 2 sustain
    const base = mindfulnessMasteryTasks[i % 30];
    const task = cycle === 0 ? base
        : cycle === 1 ? `${base} This time, notice what feels different from last month.`
        : `${base} Afterwards, write one line you could share to encourage someone starting out.`;
    return {
        day,
        title: `Mindful Moment — Day ${day}`,
        description: `Integrating mindfulness into your daily routine to manage stress and cravings.`,
        task
    };
});

const cbtFoundationsTasks: string[] = [
  "Write one automatic negative thought from today and a more balanced alternative.",
  "List evidence for and against one worrying thought.",
  "Name the emotion behind a difficult moment today; rate its intensity 1-10.",
  "Catch one 'all-or-nothing' thought and rewrite it in shades of grey.",
  "Write what you would say to a friend who had your exact thought today.",
  "Identify one trigger today and the thought that followed it.",
  "Track one craving: situation, thought, feeling, action. No judgment.",
  "Challenge one 'should' statement; rewrite it as a preference.",
  "Write three facts about today that went okay, however small.",
  "Notice mind-reading ('they think I'm...'); write two other explanations.",
  "Break one avoided task into the smallest first step and do only that.",
  "Write a coping statement you can use when a craving comes.",
  "List your personal warning signs and one action for each.",
  "Reframe one setback as information: what did it teach you?",
  "Schedule one pleasant, substance-free activity for tomorrow.",
  "Identify one core belief ('I am...') and one piece of evidence against it.",
  "Write the pros and cons of an old habit, honestly, both columns.",
  "Practice problem-solving: define one problem, list options, pick one small step.",
  "Notice catastrophising; write the most likely outcome instead of the worst.",
  "Record one moment you handled better than you would have before.",
  "Write a letter to your future self about why you are doing this.",
  "Identify one thought that fuels urges and prepare a reply to it in advance.",
  "Rate your confidence to stay on track today 1-10; write what raises it by one point.",
  "List people, places and routines that support your recovery; plan one contact.",
  "Write down one fear and a gentle, safe way to test it this week.",
  "Review a past difficult day you got through; note what helped.",
  "Make a simple if-then plan: 'If craving comes at night, then I will...'",
  "Write three values that matter to you and one action matching each.",
  "Notice one positive change in your thinking this month; write it down.",
  "Review the month: which thought tools helped most? Keep those close."
];
const cbtFoundationsChallenges: DailyChallenge[] = Array.from({ length: 90 }, (_, i) => {
    const day = i + 1;
    const cycle = Math.floor(i / 30); // 0 learn, 1 deepen, 2 sustain
    const base = cbtFoundationsTasks[i % 30];
    const task = cycle === 0 ? base
        : cycle === 1 ? `${base} This time, notice what feels different from last month.`
        : `${base} Afterwards, write one line you could share to encourage someone starting out.`;
    return {
        day,
        title: `Thought Reframing — Day ${day}`,
        description: `Identifying and challenging negative thought patterns using CBT techniques.`,
        task
    };
});

const connectionPathwaysTasks: string[] = [
  "Message one supportive person just to check in, no agenda.",
  "Thank someone who has helped you, specifically and sincerely.",
  "Share one honest feeling with a trusted person today.",
  "Ask someone how they are — and really listen to the answer.",
  "Write a list of people you can call on a hard day; keep it visible.",
  "Apologise for one small thing you have been meaning to, if it is safe to do so.",
  "Spend 15 minutes with family or a friend, phone away.",
  "Offer help to someone in a small, concrete way.",
  "Join or look up one support meeting or community group near you.",
  "Tell one person about a goal you are working on.",
  "Practice saying no kindly to one thing that does not serve your recovery.",
  "Write an unsent letter expressing something you have held back.",
  "Reconnect with one person from a healthier chapter of your life.",
  "Ask a trusted person what they notice has changed in you.",
  "Share a meal with someone instead of eating alone.",
  "Compliment someone genuinely today.",
  "Set one clear boundary and communicate it calmly.",
  "Listen to someone's story without interrupting for 5 minutes.",
  "Plan a substance-free outing with a friend or family member.",
  "Write down what a good support person looks like for you.",
  "Reach out before you need help — a practice check-in call.",
  "Forgive one small grudge, for your own peace; write about it.",
  "Ask for help with one small thing instead of carrying it alone.",
  "Share one win from your recovery with someone who will celebrate it.",
  "Learn one new thing about a person close to you by asking questions.",
  "Remove or mute one contact or group that pulls you toward old habits.",
  "Write a thank-you note to your future support circle.",
  "Have one conversation without mentioning problems — just enjoy company.",
  "Tell your counsellor or a trusted person one thing you usually hide.",
  "Review the month: who strengthened you? Plan how to stay connected."
];
const connectionPathwaysChallenges: DailyChallenge[] = Array.from({ length: 90 }, (_, i) => {
    const day = i + 1;
    const cycle = Math.floor(i / 30); // 0 learn, 1 deepen, 2 sustain
    const base = connectionPathwaysTasks[i % 30];
    const task = cycle === 0 ? base
        : cycle === 1 ? `${base} This time, notice what feels different from last month.`
        : `${base} Afterwards, write one line you could share to encourage someone starting out.`;
    return {
        day,
        title: `Building Support — Day ${day}`,
        description: `Strengthening your support system and fostering healthy connections.`,
        task
    };
});

const lifestyleBalanceTasks: string[] = [
  "Take a 15-minute walk at a comfortable pace.",
  "Drink water regularly today; keep a bottle nearby.",
  "Eat one balanced meal with vegetables or fruit.",
  "Set a regular wake-up time and keep it today.",
  "Stretch for 10 minutes in the morning.",
  "Prepare a simple, nourishing meal or snack yourself.",
  "Take a 20-minute walk, ideally in daylight.",
  "Wind down without screens for 30 minutes before bed.",
  "Tidy one small area of your space for 10 minutes.",
  "Do 10 minutes of gentle movement you enjoy (dance, yoga, cycling).",
  "Eat breakfast or a first meal with protein.",
  "Get sunlight for at least 10 minutes today.",
  "Plan tomorrow's meals simply; shop or prepare one item.",
  "Practice a calming bedtime routine: shower, dim lights, slow breathing.",
  "Take the stairs or walk a short trip instead of riding, if able.",
  "Drink one less sugary or caffeinated drink than usual; notice the effect.",
  "Do a short strength routine: squats, wall push-ups, as able.",
  "Spend 15 minutes on a hobby that does not involve substances.",
  "Check your posture and take movement breaks every hour today.",
  "Eat slowly and stop when comfortably full at one meal.",
  "Go to bed 30 minutes earlier than usual.",
  "Walk with a friend or family member for 20 minutes.",
  "Prepare a healthy snack to have ready when cravings come.",
  "Do 10 minutes of balance or flexibility exercises.",
  "Review your sleep: write what helps and what disturbs it.",
  "Cook or assemble a colourful plate — aim for variety.",
  "Spend time outdoors doing something active and enjoyable.",
  "Set one small health appointment or check you have been postponing, if needed.",
  "Notice energy levels through the day; write what lifts them.",
  "Review the month: which habit helped most? Make it your anchor."
];
const lifestyleBalanceChallenges: DailyChallenge[] = Array.from({ length: 90 }, (_, i) => {
    const day = i + 1;
    const cycle = Math.floor(i / 30); // 0 learn, 1 deepen, 2 sustain
    const base = lifestyleBalanceTasks[i % 30];
    const task = cycle === 0 ? base
        : cycle === 1 ? `${base} This time, notice what feels different from last month.`
        : `${base} Afterwards, write one line you could share to encourage someone starting out.`;
    return {
        day,
        title: `Healthy Habit — Day ${day}`,
        description: `Building a healthy lifestyle that supports your long-term recovery.`,
        task
    };
});

export const PROGRAMS: Program[] = [
    {
        id: 'mindfulness-mastery',
        name: 'Mindfulness Mastery',
        description: 'A 90-day journey to cultivate awareness, manage cravings, and reduce stress through mindfulness practices.',
        features: ['Daily guided meditations', 'Mindful awareness exercises', 'Stress reduction techniques'],
        dailyChallenges: mindfulnessMasteryChallenges,
    },
    {
        id: 'cbt-foundations',
        name: 'CBT Foundations',
        description: 'Learn to identify, challenge, and reframe negative thought patterns that contribute to addiction.',
        features: ['Cognitive restructuring tools', 'Behavioral activation tasks', 'Core belief exploration'],
        dailyChallenges: cbtFoundationsChallenges,
    },
    {
        id: 'connection-pathways',
        name: 'Connection Pathways',
        description: 'Focus on rebuilding healthy relationships and developing a strong support system for lasting recovery.',
        features: ['Communication skill-building', 'Boundary setting exercises', 'Support network mapping'],
        dailyChallenges: connectionPathwaysChallenges,
    },
    {
        id: 'lifestyle-balance',
        name: 'Lifestyle Balance',
        description: 'Develop healthy habits in nutrition, exercise, and sleep to create a holistic foundation for well-being.',
        features: ['Nutrition and meal planning tips', 'Gentle exercise routines', 'Sleep hygiene improvement'],
        dailyChallenges: lifestyleBalanceChallenges,
    }
];
export const RTL_LANGUAGES = new Set(['ar','ur','fa','he','ps','sd','yi','dv','ku','ckb']);
export const isRTLLanguage = (code: string) => RTL_LANGUAGES.has(code.split('-')[0]);
export const BUNDLED_LANGUAGES = ['en','hi','es'];
