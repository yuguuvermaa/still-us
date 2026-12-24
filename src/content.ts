/*
  EVERYTHING ANANYA READS LIVES IN THIS FILE.
  Words, dates, captions, which photo goes where. Edit a line, save, done.

  In the letters, an empty line '' is a pause, and a line starting with '* ' is
  shown a little bigger.

  Photos are referred to by their short id. The ids are the list at the top of
  scripts/prepare-photos.sh. Each one is described once in `photos` below.
*/

export type PhotoId =
  | 'first-photo' | 'bday-2025' | 'may26' | 'jun4' | 'jun26' | 'sep8' | 'sep8-kiss' | 'sep30'
  | 'oct5' | 'oct5-b' | 'nov24' | 'dec2' | 'jan2' | 'feb22' | 'mar15' | 'mar15-her' | 'apr11'
  | 'may31' | 'jun19' | 'jul22' | 'aug20' | 'sep6' | 'sep15' | 'oct15' | 'nov8' | 'nov8-b' | 'car-hands'

/** what each photo shows, for anyone using a screen reader. `focus` is where to crop around. */
export const photos: Record<PhotoId, { alt: string; focus?: string }> = {
  'first-photo': { alt: 'our first photo ever. ananya in a yellow dupatta, yuri in a white kurta.', focus: '50% 25%' },
  'bday-2025': { alt: 'yuri looking at ananya, ananya in a pink dress looking at the camera.', focus: '50% 30%' },
  may26: { alt: 'a red rose held up in the car.', focus: '50% 70%' },
  jun4: { alt: 'ananya pouting in the car, a hand squishing her cheek.', focus: '38% 50%' },
  jun26: { alt: 'a selfie of us, ananya in red bandhani with a flower in her hair.', focus: '50% 30%' },
  sep8: { alt: 'us both in blue, squinting in the sun.', focus: '55% 40%' },
  'sep8-kiss': { alt: 'yuri kissing ananya on the cheek.', focus: '40% 40%' },
  sep30: { alt: 'us smiling, ananya in red bandhani.', focus: '50% 30%' },
  oct5: { alt: 'us smiling, cheek to cheek, a flower on ananya’s forehead.', focus: '50% 35%' },
  'oct5-b': { alt: 'ananya scrunching her nose, yuri laughing next to her.', focus: '50% 30%' },
  nov24: { alt: 'yuri grinning, ananya pouting in a cream hoodie.', focus: '50% 45%' },
  dec2: { alt: 'two photos in one. a speed limit sign that says 20, and the two of us on the road.', focus: '50% 80%' },
  jan2: { alt: 'a lift mirror photo, ananya looking down and smiling.', focus: '45% 50%' },
  feb22: { alt: 'yuri laughing, ananya hiding her face with her hand.', focus: '50% 60%' },
  mar15: { alt: 'us looking at each other on a terrace, ananya in a wine red dress.', focus: '45% 78%' },
  'mar15-her': { alt: 'ananya leaning on her hands at a café table.', focus: '55% 65%' },
  apr11: { alt: 'ananya under a tree full of lights at night.', focus: '45% 85%' },
  may31: { alt: 'us laughing in front of a wall of pink bougainvillea.', focus: '55% 65%' },
  jun19: { alt: 'ananya laughing with her eyes closed.', focus: '45% 65%' },
  jul22: { alt: 'ananya in a blue striped shirt, smiling at the camera.', focus: '50% 30%' },
  aug20: { alt: 'ananya in white, in front of a green hedge.', focus: '55% 65%' },
  sep6: { alt: 'us standing under a little orange tree.', focus: '45% 40%' },
  sep15: { alt: 'ananya holding ganpati bappa, covered in marigolds.', focus: '55% 65%' },
  oct15: { alt: 'ananya in a pink top and jeans, mid walk.', focus: '45% 45%' },
  nov8: { alt: 'ananya in a saree with a rose in her hair, eyes closed.', focus: '45% 45%' },
  'nov8-b': { alt: 'ananya in a saree by a doorway lit with fairy lights.', focus: '45% 55%' },
  'car-hands': { alt: 'our hands, one on top of the other, in the car.', focus: '60% 72%' },
}

export const site = {
  title: 'still, us.',
  subtitle: 'another chapter. another chance to understand each other. a little more love.',
  central: 'i still want all my tomorrows with you.',
  date: 'december 25, 2026',
  photo: 'car-hands' as PhotoId,
}

/* small words used on buttons and links */
export const ui = {
  contents: 'contents',
  close: 'close',
  back: 'back',
  next: 'next',
  skipOne: 'skip this one',
  resume: 'or pick up where you left off',
  photoFailed: 'this photo didn’t load.',
}

/* ——— one: the invitation ——— */
export const invitation = {
  lines: [
    'heyy guglu.',
    'i made you something.',
    'not because it’s another anniversary. because there’s still so much i want to tell you.',
    'take your time, babyy.',
  ],
  button: 'let’s go back to us.',
}

/* ——— two: before everything became complicated ——— */
export const before = {
  contents: 'before everything became complicated',
  chapters: {
    talking: {
      date: 'november 2024',
      heading: 'when we were just two people talking.',
      body: [
        'i still remember how we started talking properly. the way you looked at me, the way you spoke, the conversations, the way you’d listen to me blabber about absolutely anything.',
        'i didn’t know then how important you were going to become.',
      ],
      photo: 'first-photo' as PhotoId,
      caption: 'our first photo ever, october 2024',
    },
    confession: {
      date: 'march 2025',
      heading: 'the day i finally told you.',
      body: [
        'the metro, that confession, everything i had been keeping inside.',
        'i remember how much courage it took to tell you what was going on in my heart.',
        'and i remember how everything started feeling different after that.',
      ],
      photo: 'bday-2025' as PhotoId,
      caption: '15 march 2025, your birthday',
    },
    beginning: {
      time: '01:20',
      date: 'may 25, 2025',
      heading: 'the beginning of our us.',
      body: [
        'the day i became yours.',
        'i don’t think i’ve ever been happier about a decision in my life.',
        'you made me feel loved in ways i had never experienced before.',
      ],
      photo: 'may26' as PhotoId,
      video: 'may26.mp4', // silent. set to '' to only show the photo
      caption: '26 may 2025, the first morning of being us',
    },
    today: {
      heading: 'and somehow, we’re still writing.',
      body: [
        'we’ve changed a little. we’ve grown a little. we’ve learned things the difficult way too.',
        'but i don’t want the difficult parts to become the only things we remember about us.',
      ],
      photo: 'sep6' as PhotoId,
      caption: '6 september 2026',
    },
  },
  timelineHeading: 'every month after that.',
}

/*
  The filmstrip. One frame per month.
  The captions are the ones from the month 18 website, so nothing here is made up.
  A month without a photo shows as a dark frame with words on it. To give it one,
  add `photo: '…'`.
*/
export type Month = { n: number; date: string; caption: string; photo?: PhotoId }
export const months: Month[] = [
  { n: 1, photo: 'jun4', date: '4 june 2025', caption: 'little pieces of our everyday lives' },
  { n: 2, photo: 'jun26', date: '26 june 2025', caption: 'one more day of being us' },
  { n: 3, date: 'august 2025', caption: 'you slept like a little baby on my shoulder' },
  { n: 4, photo: 'sep8', date: '8 september 2025', caption: 'american brew, and a day with you' },
  { n: 5, photo: 'oct5', date: '5 october 2025', caption: 'the girl who has my whole heart' },
  { n: 6, photo: 'nov24', date: '24 november 2025', caption: 'a day of photos, chaos, and you' },
  { n: 7, photo: 'dec2', date: '2 december 2025', caption: 'a little office meet, a little us' },
  { n: 8, photo: 'jan2', date: '2 january 2026', caption: 'new year, voice notes, and little updates' },
  { n: 9, photo: 'feb22', date: '22 february 2026', caption: 'twenty, with my favourite person' },
  { n: 10, photo: 'mar15-her', date: '15 march 2026', caption: 'twenty-one looks so pretty on you' },
  { n: 11, photo: 'apr11', date: '11 april 2026', caption: 'outfits, opinions, and your approval committee' },
  { n: 12, date: '25 may 2026', caption: '365 days of loving, annoying, and choosing you' },
  { n: 13, photo: 'may31', date: '31 may 2026', caption: 'a request for uncountable photos' },
  { n: 14, photo: 'jul22', date: '22 july 2026', caption: 'a little photo moment in between everything' },
  { n: 15, photo: 'aug20', date: '20 august 2026', caption: 'a little pause between work and everything else' },
  { n: 16, photo: 'sep15', date: '15 september 2026', caption: 'ganpati bappa, and a prayer for us 🧿' },
  { n: 17, photo: 'oct15', date: '15 october 2026', caption: 'another day of you looking pretty' },
  { n: 18, photo: 'nov8', date: '8 november 2026', caption: 'diwali, your saree, and our little memories' },
  { n: 19, date: '25 december 2026', caption: 'this one hasn’t been taken yet' },
]
export const ordinals = [
  '', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth',
  'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth',
]

/* ——— three: the letter ——— */
export const letter = {
  contents: 'the letter i couldn’t say properly',
  heading: 'the letter i couldn’t say properly',
  photo: 'sep8-kiss' as PhotoId,
  caption: '8 september 2025',
  body: [
    'babyy,',
    '',
    'i genuinely don’t know how to put everything into words anymore.',
    'i’ve written you paragraphs, sent you voice notes, tried explaining things in person, tried explaining things over calls, and sometimes i’ve said so much that even i don’t know what i was trying to say.',
    '',
    'but i wanted to make something where i could just tell you what i feel.',
    'without an argument waiting at the end.',
    'without either of us trying to prove a point.',
    'without having to defend ourselves.',
    '',
    '* i love you.',
    '',
    'i love you in the most ordinary ways too. in wanting to tell you about my day, in remembering something you said, in wanting to take you somewhere, in wanting to share my smallest achievements with you.',
    '',
    'i still get excited thinking about meeting you.',
    'i still imagine our future.',
    'i still want to be the person you tell everything to.',
    'and i still want to know everything about you.',
    '',
    'not because i want to control your world.',
    'because i want to be a part of it.',
    '',
    'i don’t want us to become two people who only know how to discuss what went wrong.',
    'i want us to remember how to be happy together.',
  ],
}

/* ——— four: the things i need you to understand ——— */
export const understand = {
  contents: 'the things i need you to understand',
  heading: 'the things i need you to understand',
  transparency: {
    heading: 'why transparency means so much to me',
    open: [
      'i think one of the biggest things i’ve wanted from us is transparency.',
      'not just about one person. not just about one situation.',
      'about everything.',
    ],
    // each pair is one sentence: "if something happens at work, tell me."
    pairs: [
      ['if something happens at work,', 'tell me.'],
      ['if someone makes you uncomfortable,', 'tell me.'],
      ['if someone crosses a boundary,', 'tell me.'],
      ['if you feel something is becoming weird,', 'tell me.'],
      ['if you’re upset with me,', 'tell me.'],
      ['if you feel distant from me,', 'tell me.'],
      ['if you ever start questioning something about us,', 'please tell me that too.'],
    ],
    close: [
      'i don’t want you to have to sit with something alone because you’re worried about how i’ll react.',
      'i don’t want you to feel that you need to hide something to keep me happy.',
      'i would much rather hear the truth from you, even when it hurts, than have you feel that you need to protect me from it.',
      'because i want to know the real you.',
      'not just the parts that are easy to tell me.',
    ],
  },
  past: {
    heading: 'why the past still affects me',
    body: [
      'i know we can’t keep living in the past.',
      'i don’t want to either.',
      '',
      'but i need you to understand that some things don’t disappear just because we’ve discussed them once.',
      '',
      'there were days when i genuinely didn’t know what to think.',
      'there were conversations that changed the way i looked at things.',
      'there were moments when i felt like something i had always considered safe wasn’t safe anymore.',
      '',
      'and sometimes, even when nothing new has happened, something small brings those memories back.',
      '',
      'i’m not asking you to carry guilt forever.',
      'i’m not asking you to keep apologising.',
      'i’m asking you to understand why consistency and honesty matter so much to me now.',
      '',
      'i want to reach a point where i don’t have to think twice about trusting what you tell me.',
      'and i want to get there through what we both do, not through promises alone.',
    ],
  },
  boundaries: {
    heading: 'professional life and personal boundaries',
    body: [
      'i know you have a professional life.',
      'i know you work with people.',
      'i know not every conversation can be avoided, and i don’t expect you to stop being yourself or become uncomfortable in your own workplace.',
      'i understand that professional communication is a part of life.',
      '',
      'what i need from us is clarity about the difference between professional interaction and personal closeness that crosses a boundary.',
      'i want us to respect the boundaries we’ve agreed on.',
      'and if something ever feels unclear, i want us to be able to discuss it honestly.',
      '',
      'i don’t want to control who you speak to.',
      'i want to trust that we both know how to protect the relationship we have.',
    ],
  },
  hurting: {
    heading: 'what i need when i’m hurting',
    needs: [
      'sometimes when something triggers me, i don’t need a hundred explanations.',
      'sometimes i need a little reassurance.',
      'sometimes i need you to remind me that we’re okay.',
      'sometimes i need a hug.',
      'sometimes i need you to understand that i’m not trying to fight with you. i’m just trying to make sense of something that still hurts.',
    ],
    body: [
      'and i know i need to work on how i communicate those feelings.',
      'i don’t want to make you feel that every difficult emotion of mine is yours to solve.',
      'i want to become better at handling those moments too.',
      'but i hope you understand that your affection, patience and reassurance mean a lot to me.',
    ],
  },
}

/* ——— five: taking responsibility ——— */
export const better = {
  contents: 'there are things i need to do better too',
  heading: 'there are things i need to do better too.',
  body: [
    'i know my anger has sometimes become bigger than the conversation itself.',
    'i know i’ve repeated questions when i was scared.',
    'i know there have been times when my overthinking made things exhausting.',
    'and i know that when i reacted the way i did, it made you scared of telling me things.',
    '',
    'i don’t want that.',
    'i don’t ever want you to feel that telling me the truth means preparing yourself for a fight.',
    '',
    'i can’t promise that i’ll never feel hurt.',
    'i can’t promise that every difficult conversation will be easy.',
    'but i can promise that i’ll work on how i respond.',
    '',
    'i’ll listen before reacting.',
    'i’ll communicate directly.',
    'i’ll give myself time to process things.',
    'i’ll stop turning every uncomfortable feeling into the same conversation over and over again.',
    '',
    'and when you tell me something difficult, i want to remember that you chose to be honest with me.',
    'i want to make honesty feel safe between us.',
  ],
}

/* ——— shown before anything she can answer ——— */
export const privacy = {
  disclosure: 'your responses will be shared privately with yuri. take your time and answer only what feels genuine.',
  drafts:
    'nothing is sent while you write. your words are saved as a draft in this browser, on this device only, so you can leave and come back. they reach me only if you press send at the end.',
  notConnected:
    'sending isn’t set up on this site yet. you can write, and your draft stays on this device, but it can’t be sent to yuri from here.',
}

/* ——— six: the questions ———
   Never change an `id` once she has answered. The words can change freely. */
export type Question = { id: string; ask: string; explain?: string; options: string[] }
export const questions = {
  contents: 'can i ask you a few things?',
  heading: 'can i ask you a few things?',
  intro: [
    'these aren’t questions you have to answer a certain way.',
    'i don’t want you to click something just because it’s our anniversary.',
    'i want to know what you genuinely feel.',
    'you can disagree with me.',
    'you can tell me i’m wrong.',
    'you can say you need time.',
    'you can tell me something i haven’t understood.',
    'i want your honest answers more than i want perfect ones.',
  ],
  start: 'okay, ask me',
  skipAll: 'not right now, keep reading',
  noteLabel: 'or say it in your own words',
  noteLabelChosen: 'anything you want to add',
  openLabel: 'your answer',
  list: [
    {
      id: 'q01',
      ask: 'when you think about our future, do you still genuinely see me in it?',
      options: [
        'yes, i still imagine that future.',
        'i do, but there are things i’m scared about.',
        'i want that, but i need us to work through some things.',
        'i need time to understand what i feel.',
      ],
    },
    {
      id: 'q02',
      ask: 'can we promise each other that we won’t hide uncomfortable truths just because we’re scared of the other’s reaction?',
      options: [
        'yes, i want complete honesty between us.',
        'yes, but we both need to make difficult conversations feel safer.',
        'i want to talk about what this means to me.',
      ],
    },
    {
      id: 'q03',
      ask: 'can we make it normal for us to tell each other what’s happening in our lives, even when it feels insignificant or uncomfortable?',
      explain: 'work things, personal things, doubts, and what we feel about us. from both of us.',
      options: [
        'yes, i want that kind of openness.',
        'i already try, but i want us to understand each other better.',
        'i want to discuss what feels comfortable and reasonable.',
      ],
    },
    {
      id: 'q04',
      ask: 'can we both take responsibility for maintaining boundaries that protect our relationship?',
      options: ['yes, both of us.', 'i want to revisit some boundaries together.', 'i have something i want to explain.'],
    },
    {
      id: 'q05',
      ask: 'can we both understand that rebuilding trust takes consistent actions, not just reassurance?',
      options: ['yes.', 'i want to work on this together.', 'i think we need to talk about what trust looks like for each of us.'],
    },
    {
      id: 'q06',
      ask: 'when something hurts either of us, can we try to understand each other before defending ourselves?',
      options: [
        'yes, i want us to do that.',
        'i know we both struggle sometimes, but i want to improve.',
        'i want to explain what makes these conversations difficult for me.',
      ],
    },
    {
      id: 'q07',
      ask: 'can we bring back the little things that made us feel loved every day?',
      options: ['yes, i miss those things too.', 'i want us to find our rhythm again.', 'let’s talk about what we both need.'],
    },
    {
      id: 'q08',
      ask: 'if there’s ever something about me or our relationship that makes you unhappy, will you tell me directly, even if it’s difficult?',
      options: [
        'yes, i never want us to hide things from each other.',
        'yes, but i need to know that you’ll listen calmly.',
        'i want to talk about something.',
      ],
    },
    { id: 'q09', ask: 'what is one feeling from the way we used to be that you miss the most?', options: [] },
    {
      id: 'q10',
      ask: 'do you want us to actively work towards becoming happy together again?',
      options: [
        'yes, i genuinely want to work on us.',
        'yes, but i need patience and understanding too.',
        'i want to discuss what that means for both of us.',
      ],
    },
  ] as Question[],
}

/* ——— seven: the promises ——— */
export type PromiseItem = { id: string; title: string; mine: string; together: string }
export const promises = {
  contents: 'promises for ordinary days',
  heading: 'not promises for a screen. promises for ordinary days.',
  intro: ['you don’t have to answer any of these. wanting to talk about one matters just as much as saying yes to it.'],
  start: 'show me',
  skipAll: 'not right now, keep reading',
  mineLabel: 'me',
  togetherLabel: 'us, together',
  options: ['i promise.', 'i want to talk about this.', 'i want to write something of my own.'],
  noteLabels: ['anything you want to add', 'what would you want to talk about?', 'in your own words'],
  list: [
    {
      id: 'p01',
      title: 'we tell the truth.',
      mine: 'i promise to tell you what i’m feeling instead of hiding it until it becomes something bigger.',
      together: 'we will tell each other the truth, even when it is uncomfortable.',
    },
    {
      id: 'p02',
      title: 'we protect our boundaries.',
      mine: 'i promise to respect your individuality and your professional life.',
      together: 'we will both understand and respect the boundaries that protect our relationship.',
    },
    {
      id: 'p03',
      title: 'we make difficult conversations safer.',
      mine: 'i promise to listen, process and respond instead of reacting out of fear.',
      together: 'we will not punish each other for being honest.',
    },
    {
      id: 'p04',
      title: 'we don’t make each other guess.',
      mine: 'i promise to tell you when something is bothering me.',
      together: 'we will communicate rather than make each other guess what is happening.',
    },
    {
      id: 'p05',
      title: 'we make love visible.',
      mine: 'i promise to keep loving you in the little everyday ways.',
      together: 'we will make time for affection, reassurance and the small things.',
    },
    {
      id: 'p06',
      title: 'we don’t turn against each other.',
      mine: 'i promise to remember that you’re my partner, not my opponent.',
      together: 'we will try to solve problems together rather than win arguments against each other.',
    },
    {
      id: 'p07',
      title: 'we keep choosing honesty.',
      mine: 'i promise that i would rather have an uncomfortable honest conversation than a comfortable relationship built on things left unsaid.',
      together: 'we will keep choosing honesty, understanding and respect.',
    },
  ] as PromiseItem[],
}

/* ——— eight: my side ——— */
export const mySide = {
  contents: 'the things i want you to see in me',
  heading: 'these are the things i want you to see in me.',
  commitments: [
    'i will communicate without turning every fear into an argument.',
    'i will listen to your perspective.',
    'i will respect your need for space.',
    'i will not make you responsible for every emotion i experience.',
    'i will not use the past as a weapon.',
    'i will acknowledge when i am wrong.',
    'i will make sure my actions reflect the love i keep telling you about.',
  ],
  body: [
    'i don’t want to be someone who only asks you to make things better.',
    'i want to become someone who makes things better too.',
    '',
    'i want you to feel comfortable talking to me.',
    'i want you to feel loved.',
    'i want you to feel respected.',
    'and i want you to know that you can tell me something difficult without having to prepare for my reaction.',
    '',
    'i’ll work on that. not just because i’ve written it here, but because i genuinely want to be a better partner to you.',
  ],
}

/* ——— nine: your side ——— */
export const yourSide = {
  contents: 'now, your side',
  heading: 'there’s so much i want to hear from you too.',
  intro: ['no options this time. just space. write a lot, write one line, or leave any of it empty.'],
  start: 'okay',
  skipAll: 'not right now, keep reading',
  label: 'your words',
  list: [
    { id: 'o01', ask: 'what is something you wish i understood about how you have been feeling?' },
    { id: 'o02', ask: 'what makes it difficult for you to share uncomfortable things?' },
    { id: 'o03', ask: 'what can i do differently to make difficult conversations feel safer?' },
    { id: 'o04', ask: 'what do you need from me when you’re emotionally overwhelmed?' },
    { id: 'o05', ask: 'is there anything about our relationship that you have been wanting to talk about?' },
    { id: 'o06', ask: 'what is one thing you would love to bring back into our relationship?' },
    { id: 'o07', ask: 'what is one thing you want to promise me, in your own words?' },
  ],
}

/* ——— reading it back, and sending ——— */
export const send = {
  contents: 'read your answers back, and send',
  heading: 'everything you’ve written.',
  lead: 'read it once. change anything. you don’t have to send all of it, or any of it.',
  empty: 'you haven’t written anything yet, and that’s completely okay.',
  edit: 'change',
  remove: 'remove',
  sections: { q: 'what i asked', p: 'the promises', o: 'your side' },
  button: 'send this to yuri',
  buttonAgain: 'send the updated version',
  sending: 'sending…',
  sentHeading: 'it’s with me now.',
  sentBody: 'thank you for telling me.',
  sentAt: 'sent',
  sentNote: 'if you think of something else, you can change your answers and send them again.',
  changed: 'you’ve changed something since you last sent this. the new version hasn’t been sent.',
  failed: 'this did not send. nothing has reached yuri. your words are still safe on this device, so you can try again in a bit.',
  offline: 'you seem to be offline, so this did not send. your words are still safe on this device.',
  copy: 'copy my words instead',
  copied: 'copied',
  copyFailed: 'couldn’t copy. you can select the text above instead.',
  clear: 'delete my draft from this device',
  clearConfirm: 'yes, delete it',
  clearCancel: 'keep it',
  keepReading: 'there’s a little more',
}

/* ——— ten: the life i still want ——— */
export const life = {
  contents: 'the life i still want to live with you',
  heading: 'the life i still want to live with you',
  groups: [
    { photos: ['oct5-b', 'jun19'] as PhotoId[], things: ['random dates.', 'long drives.', 'trying new restaurants.', 'travelling together.'] },
    { photos: ['nov8-b', 'sep30'] as PhotoId[], things: ['more photographs.', 'more birthdays.', 'more anniversaries.', 'celebrating each other’s achievements.'] },
    {
      photos: ['feb22', 'jan2'] as PhotoId[],
      things: ['meeting after a tiring day.', 'doing absolutely nothing together.', 'laughing over the most ridiculous things.', 'building the future we’ve imagined.'],
    },
  ],
  body: [
    'i don’t know exactly what every tomorrow will look like.',
    'but i know there are so many things i still want to experience with you.',
    '',
    'i want more memories than we know what to do with.',
    'i want more photographs.',
    'more silly conversations.',
    'more random plans.',
    'more ordinary days that somehow become the best days.',
    '',
    'i don’t want us to spend all our time trying to recover what we lost.',
    'i want us to create something new too.',
  ],
  photo: 'may31' as PhotoId,
}

/* ——— eleven: the final letter ——— */
export const finalLetter = {
  contents: 'one last letter',
  photo: 'mar15' as PhotoId,
  body: [
    'babyy,',
    '',
    'pata hai, sometimes i think about how we used to be.',
    'how happy we’d get just by meeting each other.',
    'how a little time together could make an entire day better.',
    'how we’d talk about absolutely anything.',
    'and how there was always something to look forward to.',
    '',
    '* i miss that.',
    'i miss the excitement of seeing you.',
    'i miss being able to tell you everything without thinking twice.',
    'i miss those little moments when we didn’t need anything else because we had each other.',
    '',
    'and i know things haven’t been that simple lately.',
    'i know we’ve had too many conversations that have left both of us tired.',
    'i know there have been moments when i’ve hurt you too.',
    '',
    'but i want you to know something.',
    '',
    'i haven’t stopped wanting a life with you.',
    'i haven’t stopped imagining the ordinary things.',
    'i haven’t stopped wanting to share my achievements with you, tell you about my day, annoy you, make you laugh, hold your hand and be there when you need me.',
    '',
    'and there’s one thing i really want you to understand.',
    'please never feel that you have to hide something from me.',
    '',
    'not because i’m asking you to tell me every little thing as an obligation.',
    'because i want to be the person you can tell anything to.',
    '',
    'even when it’s difficult.',
    'even when it’s uncomfortable.',
    'even when you think i might not like what you’re saying.',
    'even when you’re confused about your own feelings.',
    '',
    'i don’t want you to feel alone with those thoughts.',
    '',
    'i want to know when you’re happy.',
    'i want to know when you’re upset.',
    'i want to know when something at work bothers you.',
    'i want to know when someone makes you uncomfortable.',
    'i want to know when you’re unhappy with me.',
    'i want to know when you feel distant.',
    'i want to know when you have doubts.',
    'i want to know the things you don’t know how to explain yet.',
    '',
    'and i want to give you the same honesty in return.',
    '',
    'i know trust takes time.',
    'i know some things can’t be fixed through one conversation or one beautiful website.',
    'i know we’ll have to show each other through our actions.',
    '',
    'but i want to do that.',
    'i want to keep learning how to love you better.',
    'i want to become someone you never have to be afraid to be honest with.',
    'and i want us to find our way back to that happiness we once had.',
    '',
    'not by pretending nothing happened.',
    'but by understanding what happened, learning from it, and choosing to do things differently.',
    '',
    '* i love you, ananya.',
    'i love you on the easy days.',
    'i love you on the difficult days.',
    '',
    'and i still want all those ordinary tomorrows with you.',
    '',
    '* happy anniversary, babyy.',
    'here’s to another chapter.',
    '',
    'with more honesty.',
    'more laughter.',
    'more hugs.',
    'more memories.',
    '',
    'and hopefully, a thousand more little reasons to be happy together.',
    '',
    'yours,',
    'yuri.',
  ],
}

export const ending = {
  title: 'Still, us.',
  sub: 'one day, one conversation, one little promise at a time.',
  quiet: 'maan jaa laadle.',
  answers: 'back to my answers',
  start: 'back to the start',
}
