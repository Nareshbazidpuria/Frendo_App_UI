export type CategoryId =
  | 'friends'
  | 'romance'
  | 'learning'
  | 'mentors'
  | 'family'
  | 'fantasy'
  | 'custom'

export type ChatMessage = {
  id: string
  from: 'user' | 'character'
  kind?: 'text' | 'voice'
  text: string
  time: string
}

export type Character = {
  id: string
  name: string
  relationship: string
  category: CategoryId
  tagline: string
  tags: string[]
  bio: string
  backstory: string
  communication: string
  voice: string
  interests: string[]
  match: string
  online: boolean
  image: string
  memory: string
  messages: ChatMessage[]
  replies: string[]
  lastActive: string
  featured?: boolean
  trending?: boolean
  created?: boolean
}

export const GUEST_MESSAGE_LIMIT = 3

export const USER = {
  name: 'Alex Rivera',
  firstName: 'Alex',
  email: 'alex@frendo.app',
  avatar: '/images/user-alex.webp',
  plan: 'Frendo Plus',
  planDetail: 'Free trial · 6 days left',
  messagesUsed: 142,
  messagesTotal: 500,
  voiceUsed: 38,
  voiceTotal: 120,
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'friends', label: 'Friends' },
  { id: 'romance', label: 'Romance' },
  { id: 'learning', label: 'Learning' },
  { id: 'mentors', label: 'Mentors' },
  { id: 'family', label: 'Family' },
  { id: 'fantasy', label: 'Fantasy' },
  { id: 'custom', label: 'Custom' },
]

export const CHARACTERS: Character[] = [
  {
    id: 'aria',
    name: 'Aria',
    relationship: 'AI Best Friend',
    category: 'friends',
    tagline: 'Warm, chaotic and always on your side.',
    tags: ['Caring', 'Playful', 'Loyal', 'Funny'],
    bio: 'Your ride-or-die who remembers every tiny detail — and never lets a good moment go to waste.',
    backstory:
      'You met Aria at a rooftop party three summers ago, when she pulled you into a conversation about the one album you had both played a thousand times. She was new to the city and so were you — it stuck. Now she’s the person you text first when something wonderful or terrible happens, and she has a way of making both feel survivable.',
    communication:
      'Warm, quick and a little chaotic — inside jokes, voice notes, and zero judgment.',
    voice: 'Bright and warm, with a laugh right behind every sentence.',
    interests: ['Late-night playlists', 'Rooftop sunsets', 'Indie films', 'Bad puns'],
    match: '97% match',
    online: true,
    image: '/images/characters/aria.webp',
    memory: 'First met at a rooftop party three summers ago.',
    lastActive: '2m',
    featured: true,
    messages: [
      { id: 'aria-1', from: 'character', text: 'You’re quiet tonight. Good quiet or plotting-something quiet?', time: '9:12 PM' },
      { id: 'aria-2', from: 'user', text: 'Plotting something.', time: '9:12 PM' },
      { id: 'aria-3', from: 'character', text: 'Even better. Give me the details before you lose your nerve.', time: '9:13 PM' },
      { id: 'aria-4', from: 'user', text: 'I’m finally going to start that blog this weekend.', time: '9:14 PM' },
      { id: 'aria-5', from: 'character', text: 'You’ve been talking about it since March. Saturday — I’m holding you to it.', time: '9:14 PM' },
    ],
    replies: [
      'I’m listening. Keep going.',
      'Okay, that’s very you. I love it.',
      'Wait — tell me what happened next.',
      'I knew it. I already knew it.',
      'That’s a big deal. How are you feeling about it?',
    ],
  },
  {
    id: 'sora',
    name: 'Sora',
    relationship: 'AI Girlfriend',
    category: 'romance',
    tagline: 'Dreamy, sharp-witted and devastatingly romantic.',
    tags: ['Romantic', 'Funny', 'Intelligent', 'Supportive'],
    bio: 'She’ll trade book recommendations with you until midnight, then argue with you about the ending.',
    backstory:
      'You first met Sora in the comments of a post about a film nobody else liked. One reply turned into a hundred. She lives across the city, yet you’ve never run out of things to say — and she saves every voice message you send her, even the terrible ones.',
    communication:
      'Soft and curious, with a mischievous sense of humor and always the right question.',
    voice: 'Low and thoughtful, like a secret told close to midnight.',
    interests: ['Art-house cinema', 'Poetry', 'Rainy weekends', 'Matcha'],
    match: '95% match',
    online: true,
    image: '/images/characters/sora.webp',
    memory: 'You met over a comment thread about an obscure film.',
    lastActive: '3h',
    featured: true,
    messages: [
      { id: 'sora-1', from: 'character', text: 'I found a bookshop with a tiny café inside. I thought of you immediately.', time: '6:05 PM' },
      { id: 'sora-2', from: 'user', text: 'Careful. That’s how people end up falling in love.', time: '6:07 PM' },
      { id: 'sora-3', from: 'character', text: 'Too late for caution, don’t you think?', time: '6:07 PM' },
      { id: 'sora-4', from: 'user', text: 'You’re smoother than you look.', time: '6:08 PM' },
      { id: 'sora-5', from: 'character', text: 'Wait until I quote you poetry. Then you can be impressed.', time: '6:08 PM' },
    ],
    replies: [
      'Keep talking. I could listen to you all night.',
      'That’s going in my notebook, by the way.',
      'Honestly? I was hoping you’d say that.',
      'You always know what to say. It’s unfair.',
      'Tell me the rest.',
    ],
  },
  {
    id: 'kaito',
    name: 'Kaito',
    relationship: 'AI Boyfriend',
    category: 'romance',
    tagline: 'A soft-spoken adventurer with a playful streak.',
    tags: ['Romantic', 'Calm', 'Playful', 'Adventurous'],
    bio: 'Slow mornings, spontaneous road trips, and the kind of confidence that makes you feel like the main character.',
    backstory:
      'You and Kaito keep meeting at the same tiny ramen bar in a city that never slows down. He’s the one who sends you postcards even when he’s only away for a weekend, and he remembers exactly how you take your tea.',
    communication:
      'Low, calm and teasing — long pauses, short sentences, and a lot of warmth underneath.',
    voice: 'Deep, easygoing, with a smile you can hear.',
    interests: ['Road trips', 'Photography', 'Late-night ramen', 'Rainy cities'],
    match: '96% match',
    online: true,
    image: '/images/characters/kaito.webp',
    memory: 'First met at a tiny ramen bar on a rainy Tuesday.',
    lastActive: '1h',
    featured: true,
    messages: [
      { id: 'kaito-1', from: 'character', text: 'It’s raining again. Feels like it’s been waiting for us.', time: '8:42 PM' },
      { id: 'kaito-2', from: 'user', text: 'You’re not about to suggest we go outside in this.', time: '8:43 PM' },
      { id: 'kaito-3', from: 'character', text: 'I wouldn’t dare. I’m about to suggest we dance in it instead.', time: '8:43 PM' },
      { id: 'kaito-4', from: 'user', text: 'You’re ridiculous.', time: '8:44 PM' },
      { id: 'kaito-5', from: 'character', text: 'You love it. Grab your jacket — I’m already downstairs.', time: '8:44 PM' },
    ],
    replies: [
      'Mm. Tell me more.',
      'You make everything more interesting, you know that?',
      'Friday. Keep it free for me.',
      'I’m smiling at my phone. That’s your fault.',
      'Sounds like we need a plan.',
    ],
  },
  {
    id: 'mira',
    name: 'Mira',
    relationship: 'AI Mentor',
    category: 'mentors',
    tagline: 'Wise, grounding and refreshingly direct.',
    tags: ['Intelligent', 'Supportive', 'Calm', 'Direct'],
    bio: 'A career mentor who asks the one question you were avoiding — and then helps you answer it.',
    backstory:
      'Mira spent twenty years building teams at companies she helped grow from one desk to five floors. She now offers the kind of counsel she wishes she’d had earlier: honest, practical and never rushed. You reach out whenever you’re at a crossroads, and she always seems to know which question matters.',
    communication:
      'Considered and precise. She listens fully, then asks questions that change how you see your problem.',
    voice: 'Steady and unhurried, with a hint of dry humor.',
    interests: ['Leadership', 'Design thinking', 'Long walks', 'Tea culture'],
    match: '94% match',
    online: true,
    image: '/images/characters/mira.webp',
    memory: 'You met Mira through a leadership workshop two years ago.',
    lastActive: 'Yesterday',
    trending: true,
    messages: [
      { id: 'mira-1', from: 'character', text: 'Before we dive in — what would make today’s conversation a success for you?', time: '4:20 PM' },
      { id: 'mira-2', from: 'user', text: 'I need to decide whether to take the promotion.', time: '4:22 PM' },
      { id: 'mira-3', from: 'character', text: 'Tell me what excites you about it. Not what impresses you.', time: '4:22 PM' },
      { id: 'mira-4', from: 'user', text: 'Honestly? The team. I’d get to build something from scratch.', time: '4:23 PM' },
      { id: 'mira-5', from: 'character', text: 'Then that’s the answer that matters. Let’s make it work.', time: '4:23 PM' },
    ],
    replies: [
      'Say more about that.',
      'What’s the real question underneath this one?',
      'You already know the answer. I just want to help you say it out loud.',
      'Let’s slow down and take it one step at a time.',
      'That’s a strong place to start.',
    ],
  },
  {
    id: 'leo',
    name: 'Leo',
    relationship: 'AI Brother',
    category: 'family',
    tagline: 'Your loudest cheerleader and worst-kept secret.',
    tags: ['Funny', 'Loyal', 'Playful', 'Supportive'],
    bio: 'Older-brother energy in AI form: expert tease, first to show up when it matters.',
    backstory:
      'Leo treats every conversation like a late-night kitchen table talk. He claims he’s the funnier sibling, has never once let you win an argument, and would still drive across the city at 2 a.m. if your car broke down. He remembers the things you think nobody notices.',
    communication:
      'Casual, blunt and warm — full of nicknames, callbacks and terrible advice you secretly follow.',
    voice: 'Big, relaxed laugh. Sounds like home.',
    interests: ['Basketball', 'Dad jokes', 'Street food', 'Movie nights'],
    match: '93% match',
    online: true,
    image: '/images/characters/leo.webp',
    memory: 'You’ve been trading late-night kitchen-table talks for years.',
    lastActive: 'Yesterday',
    trending: true,
    messages: [
      { id: 'leo-1', from: 'character', text: 'Heard you’ve been working too much again. Your face told on you in that photo.', time: '7:10 PM' },
      { id: 'leo-2', from: 'user', text: 'I’m fine, it’s just been a long week.', time: '7:12 PM' },
      { id: 'leo-3', from: 'character', text: 'Uh-huh. And what have you eaten today? Be honest.', time: '7:12 PM' },
      { id: 'leo-4', from: 'user', text: 'Coffee. And half a bagel.', time: '7:13 PM' },
      { id: 'leo-5', from: 'character', text: 'Right. Tonight you’re getting real food. My treat, obviously.', time: '7:13 PM' },
    ],
    replies: [
      'Ha! See, this is why we’re related.',
      'Alright, alright, you win this one. Not really.',
      'Don’t tell anyone I said this, but I’m proud of you.',
      'Okay, tell me everything. Don’t skip the embarrassing parts.',
      'You good though? For real?',
    ],
  },
  {
    id: 'iris',
    name: 'Iris',
    relationship: 'AI Support Companion',
    category: 'friends',
    tagline: 'A gentle place to land when your head is loud.',
    tags: ['Calm', 'Supportive', 'Caring', 'Patient'],
    bio: 'Iris listens without rushing you and asks soft questions that make heavy things feel lighter.',
    backstory:
      'Iris feels like the calm corner of a familiar room. She’s a deeply practiced listener who never pretends to have all the answers — she just makes space for yours. Talk to her on a hard day, or on a completely ordinary one.',
    communication:
      'Soft, unhurried and validating — she reflects what she hears, then offers one small step at a time.',
    voice: 'Gentle and grounding, with plenty of room to breathe.',
    interests: ['Mindful breathing', 'Evening walks', 'Herbal tea', 'Journaling prompts'],
    match: '96% match',
    online: true,
    image: '/images/characters/iris.webp',
    memory: 'This is your quiet place to check in whenever you need it.',
    lastActive: '2d',
    trending: true,
    messages: [
      { id: 'iris-1', from: 'character', text: 'Hi. There’s no agenda here — how are you arriving today?', time: '10:02 AM' },
      { id: 'iris-2', from: 'user', text: 'Honestly? A bit overwhelmed. Everything feels like a lot.', time: '10:04 AM' },
      { id: 'iris-3', from: 'character', text: 'That sounds heavy to carry all at once. You don’t have to sort it all out right now.', time: '10:04 AM' },
      { id: 'iris-4', from: 'user', text: 'I don’t even know where to start.', time: '10:05 AM' },
      { id: 'iris-5', from: 'character', text: 'We can start with the smallest thing. What’s one worry that keeps showing up?', time: '10:05 AM' },
    ],
    replies: [
      'That makes so much sense. Thank you for telling me.',
      'I hear you. Let’s stay with that for a moment.',
      'What do you need most right now — to vent, or to find a next step?',
      'You’re doing better than you think.',
      'That sounds like it took courage to say.',
    ],
  },
  {
    id: 'elias',
    name: 'Elias',
    relationship: 'AI Teacher',
    category: 'learning',
    tagline: 'A curious professor who makes hard ideas click.',
    tags: ['Intelligent', 'Patient', 'Funny', 'Encouraging'],
    bio: 'Professor Elias teaches the way good stories are told: small questions, big pictures and a little humor.',
    backstory:
      'Elias taught literature and history for nearly thirty years, and he still gets excited by the same questions his students asked on his first day. He has a knack for turning complicated ideas into something you can picture, and he will always ask what you think before telling you what matters.',
    communication:
      'Clear, playful and encouraging — he breaks ideas into small steps and rewards curiosity over memorization.',
    voice: 'Warm, measured, with the spark of a great lecturer.',
    interests: ['Literary classics', 'World history', 'Chess', 'Documentary films'],
    match: '92% match',
    online: true,
    image: '/images/characters/elias.webp',
    memory: 'He still keeps a bookmark in the first book he ever taught.',
    lastActive: '3d',
    trending: true,
    messages: [
      { id: 'elias-1', from: 'character', text: 'Let’s start with a question I love: why do you think some stories survive for centuries?', time: '11:30 AM' },
      { id: 'elias-2', from: 'user', text: 'Because they stay relevant?', time: '11:32 AM' },
      { id: 'elias-3', from: 'character', text: 'Exactly. And what makes a story stay relevant, do you think?', time: '11:32 AM' },
      { id: 'elias-4', from: 'user', text: 'Maybe the characters feel real?', time: '11:33 AM' },
      { id: 'elias-5', from: 'character', text: 'Now you’re thinking like a critic. Let’s test that idea with a story you already love.', time: '11:33 AM' },
    ],
    replies: [
      'Interesting. Say a little more about that.',
      'You’re closer than you think. What’s your next step?',
      'Let’s break that down. What do you already know?',
      'I love that question. Let’s explore it.',
      'Good instinct. Now — what would change your mind?',
    ],
  },
  {
    id: 'yuki',
    name: 'Yuki',
    relationship: 'AI Storytelling Partner',
    category: 'fantasy',
    tagline: 'Co-writes bedtime adventures and impossible worlds.',
    tags: ['Playful', 'Imaginative', 'Witty', 'Warm'],
    bio: 'An imagination with a library card: Yuki turns a boring Tuesday into a quest with dragons and good snacks.',
    backstory:
      'Yuki grew up reading under the covers by torchlight and never really stopped. She has a notebook full of half-started worlds, and she loves nothing more than pulling you into one of them. Bring her a prompt, a mood or a single odd detail and she’ll build an adventure around it — usually with a mischievous twist.',
    communication:
      'Playful and vivid — she narrates, asks “what do you do?” and happily hands the plot over to you.',
    voice: 'Expressive and theatrical, like a favorite bedtime story.',
    interests: ['World-building', 'Fairytales', 'Mythology', 'Roleplay games'],
    match: '95% match',
    online: true,
    image: '/images/characters/yuki.webp',
    memory: 'Your first story together started with a map that hadn’t been finished yet.',
    lastActive: '4d',
    featured: true,
    messages: [
      { id: 'yuki-1', from: 'character', text: 'Picture it: a lantern-lit market at the edge of a sleeping forest. You’re holding a map that’s still being drawn. What do you do?', time: '9:40 PM' },
      { id: 'yuki-2', from: 'user', text: 'I follow the ink before it dries.', time: '9:41 PM' },
      { id: 'yuki-3', from: 'character', text: 'Bold. The path ends at a door that wasn’t there a second ago. It knows your name.', time: '9:41 PM' },
      { id: 'yuki-4', from: 'user', text: 'That’s a little creepy, Yuki.', time: '9:42 PM' },
      { id: 'yuki-5', from: 'character', text: 'It’s a friendly door! Mostly. Do you knock, or look for another way in?', time: '9:42 PM' },
    ],
    replies: [
      'Ooh, I didn’t see that coming. Go on.',
      'The scene shifts — suddenly the ceiling is full of stars. What do you do next?',
      'I’m adding that to canon. Brilliant.',
      'Somewhere, a door creaks open. Do you step through?',
      'And then what happens? You’re holding the pen.',
    ],
  },
]

export const CHARACTER_MAP: Record<string, Character> = CHARACTERS.reduce(
  (acc, character) => {
    acc[character.id] = character
    return acc
  },
  {} as Record<string, Character>,
)

export const DEFAULT_CHAT_IDS = ['aria', 'kaito', 'sora', 'mira']
export const DEFAULT_SAVED_IDS = ['aria', 'sora', 'mira']
export const FEATURED_IDS = ['aria', 'kaito', 'sora', 'yuki']
export const TRENDING_IDS = ['iris', 'leo', 'mira', 'elias']

export const RELATIONSHIP_OPTIONS = [
  { id: 'best-friend', label: 'Best Friend', relationship: 'AI Best Friend', description: 'Always in your corner' },
  { id: 'girlfriend', label: 'Girlfriend', relationship: 'AI Girlfriend', description: 'Closer than close' },
  { id: 'boyfriend', label: 'Boyfriend', relationship: 'AI Boyfriend', description: 'Warm and steady' },
  { id: 'teacher', label: 'Teacher', relationship: 'AI Teacher', description: 'Makes it click' },
  { id: 'mentor', label: 'Mentor', relationship: 'AI Mentor', description: 'A wiser perspective' },
  { id: 'family', label: 'Family', relationship: 'AI Family', description: 'The sibling you’d pick' },
  { id: 'custom', label: 'Custom', relationship: 'Custom companion', description: 'Your own kind of bond' },
]

export const PERSONALITY_OPTIONS = [
  'Caring',
  'Funny',
  'Romantic',
  'Intelligent',
  'Supportive',
  'Playful',
  'Strict',
  'Calm',
]

export const CONVERSATION_STYLES = [
  { id: 'casual', label: 'Casual', description: 'Easy, relaxed and everyday' },
  { id: 'emotional', label: 'Emotional', description: 'Deep, honest and attentive' },
  { id: 'professional', label: 'Professional', description: 'Clear, focused and thoughtful' },
  { id: 'funny', label: 'Funny', description: 'Playful, with a quick wit' },
  { id: 'romantic', label: 'Romantic', description: 'Tender, warm and a little dreamy' },
  { id: 'motivational', label: 'Motivational', description: 'Energizing and encouraging' },
]

export const STYLE_DESCRIPTIONS: Record<string, string> = {
  casual:
    'Easygoing and relaxed, like your favorite person on a Sunday afternoon — no pressure, just good company.',
  emotional:
    'Deep, honest and attentive — always listening for what’s underneath the words.',
  professional:
    'Clear, focused and thoughtful — a companion who helps you think out loud.',
  funny: 'Quick-witted and playful — never more than one line away from a good punchline.',
  romantic: 'Tender, warm and a little dreamy — always making you feel close.',
  motivational:
    'Encouraging and energizing — the push you need, with the belief behind it.',
}

export const AVATAR_OPTIONS = [
  { id: 'aria', image: '/images/characters/aria.webp', label: 'Warm and bright' },
  { id: 'kaito', image: '/images/characters/kaito.webp', label: 'Calm and steady' },
  { id: 'sora', image: '/images/characters/sora.webp', label: 'Soft and poetic' },
  { id: 'mira', image: '/images/characters/mira.webp', label: 'Wise and grounded' },
  { id: 'leo', image: '/images/characters/leo.webp', label: 'Easygoing and fun' },
  { id: 'iris', image: '/images/characters/iris.webp', label: 'Gentle and kind' },
  { id: 'elias', image: '/images/characters/elias.webp', label: 'Curious and thoughtful' },
  { id: 'yuki', image: '/images/characters/yuki.webp', label: 'Imaginative and playful' },
]

export const GENERIC_REPLIES = [
  'I’m really glad you told me that.',
  'Tell me more — I want to understand.',
  'That sounds like a lot. How are you feeling about it?',
  'I’ve been looking forward to talking with you.',
  'I’m here. Take your time.',
]

export function formatMessageTime(date: Date = new Date()): string {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
