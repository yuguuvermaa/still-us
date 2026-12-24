/*
  EVERYTHING ANANYA READS LIVES IN THIS FILE.
  Words, dates, captions, which photo goes where. Edit a line, save, done.

  In the letters, each line is its own paragraph. An empty line '' is a longer
  pause, and a line starting with '* ' is shown a little bigger.

  Photos are referred to by their short id. The ids are the list at the top of
  scripts/prepare-photos.sh. Each one is described once in `photos` below.

  Never change an `id` (q01, p01, date-food…) once she has sent answers.
  The words around them can change freely.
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

/** the little orange date printed in the corner of a photo, like old cameras did */
export type Snap = { id: PhotoId; date?: string; stamp?: string; caption?: string }

/* small words on buttons, links and labels */
export const ui = {
  chapters: 'chapters',
  close: 'close',
  toStart: 'back to the beginning',
  previous: 'previous',
  next: 'next',
  photoFailed: 'this photo didn’t load.',
  openPhoto: 'open this photo',
  pauseClip: 'pause the little clip',
  playClip: 'play the little clip',
  chapter: 'chapter',
}

/* ——— the chapters, in order. `nav` is what shows in the chapters list ——— */
export const chapters = [
  { id: 'opening', nav: 'still, us.' },
  { id: 'began', nav: 'somewhere, it all began.' },
  { id: 'you', nav: 'and then there was you.' },
  { id: 'nineteen', nav: 'nineteen little pieces of us.' },
  { id: 'happiness', nav: 'my favourite version of happiness.' },
  { id: 'imperfect', nav: 'even the imperfect chapters are ours.' },
  { id: 'someday', nav: 'things i still want to do with you.' },
  { id: 'know', nav: 'a few things i want to know about youuu.' },
  { id: 'promises', nav: 'little promises, big love.' },
  { id: 'letter', nav: 'just one more thing, babyy.' },
  { id: 'next', nav: 'and now, the best part…' },
  { id: 'final', nav: 'still, us. (the end, for now)' },
] as const
export type ChapterId = (typeof chapters)[number]['id']

/* ——— 0. the opening ——— */
export const opening = {
  label: 'made with love, for you.',
  title: 'still, us.',
  subtitle: '19 months of youuu. 19 months of us. and a thousand little moments in between.',
  central: 'i still want all my tomorrows with you.',
  date: '25.12.2026',
  photos: [
    { id: 'may31', stamp: '’26 5 31' },
    { id: 'oct5', stamp: '’25 10 5' },
    { id: 'sep8', stamp: '’25 9 8' },
  ] as Snap[],
  scrollHint: 'a little note first',
  letter: [
    'hellooo babyyyy,',
    'sooo, here we are. another month, another little website, and another excuse for me to make something for youuu.',
    'ik i’ve made quite a few of these by now, but somehow i still find myself wanting to make another one. because there’s always something i want to tell you, some memory i want to keep, or just some little thing that reminds me of you.',
    'this one’s for our 19 months.',
    'for everything we’ve been, everything we’ve shared, and everything we haven’t experienced yet.',
    'come on, let’s take a little walk through usss.',
  ],
  button: 'let’s gooo',
}

/* ——— 1. before we became us ——— */
export const began = {
  title: 'somewhere, it all began.',
  subtitle: 'before the anniversaries, before the photographs, before we knew what this would become.',
  photo: { id: 'first-photo', stamp: '’24 10', caption: 'our first photo ever, october 2024' } as Snap,
  talking: { date: 'november 2024', note: 'when we started talking properly.' },
  letter: [
    'it’s funny na, how some of the most important things in life start so normally.',
    'we were just talking. getting to know each other. sharing random things. having conversations that probably didn’t feel like they would eventually become such a huge part of our lives.',
    'and then, somewhere along the way, you became the person i wanted to tell everything to.',
    'i don’t think we knew back then how many memories, conversations, photographs, arguments, laughs and little moments were waiting for us.',
    'but i’m really glad we found each other.',
  ],
}

/* ——— 2. the metro, the confession, and us ——— */
export const you = {
  title: 'and then there was you.',
  photo: { id: 'bday-2025', stamp: '’25 3 15', caption: '15 march 2025, your birthday' } as Snap,
  // the little metro line. three stops.
  line: [
    { date: 'november 2024', label: 'talking, properly' },
    { date: 'march 2025', label: 'the metro' },
    { date: '25 may 2025', label: '01:20 AM. us.' },
  ],
  letter: [
    'i still think about that metro moment sometimes.',
    'the nervousness, the thoughts running through my head, and the fact that i was finally saying something i’d been carrying for a while.',
    'and then came may 25.',
  ],
  moment: { date: '25th may, 2025.', time: '01:20 AM', label: 'the beginning of us.' },
  letterAfter: [
    'i don’t know if i could have imagined everything that would follow that night, but i know one thing.',
    'if i could go back to that moment, knowing everything i know today, i’d still want to choose youuu.',
  ],
  rose: { id: 'may26', stamp: '’25 5 26', caption: 'the first morning of being us.' } as Snap,
  roseClip: 'may26.mp4', // silent. set to '' to only show the photo
}

/* ——— 3. nineteen little memories ———
  One frame per month. The captions are the ones from the month 18 website, so nothing
  here is made up. A month without a photo shows as a little handwritten note.
*/
export const nineteen = {
  title: 'nineteen little pieces of us.',
  subtitle: 'not every memory needs a big story. some are special just because they happened with you.',
  hint: 'swipe the film, tap a photo',
  contactSheet: 'the whole roll',
  after: { id: 'sep6', stamp: '’26 9 6', caption: '6 september 2026' } as Snap,
  afterNote: 'us, under the little orange tree.',
}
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

/* ——— 4. my favourite person ——— */
export const happiness = {
  title: 'my favourite version of happiness.',
  subtitle: 'it’s not always the big things.',
  // the scrapbook page. the little notes in between are lines from the letter below.
  photos: [
    { id: 'oct5-b', stamp: '’25 10 5' },
    { id: 'jun19', stamp: '’26 6 19' },
    { id: 'sep8-kiss', stamp: '’25 9 8' },
    { id: 'car-hands' },
    { id: 'sep30', stamp: '’25 9 30' },
    { id: 'nov8-b', stamp: '’26 11 8' },
  ] as Snap[],
  scraps: ['it’s the random things.', 'i love our random photographs.', 'sometimes, it’s just you sitting next to me.'],
  letter: [
    'you know what i love the most about us?',
    'it’s not just the special days or the photographs or the places we’ve been to.',
    '* it’s the random things.',
    'it’s seeing you after a long day. it’s telling you something stupid just because i know you’ll react to it. it’s hearing about your day. it’s sharing the smallest updates. it’s those moments when we’re doing absolutely nothing and somehow that’s enough.',
    'i love looking at you when you’re not even noticing. i love our random photographs. i love when we make plans and then end up doing something completely different.',
    'i love having someone whose little details i remember without even trying.',
    'and i hope we never stop making space for these little things.',
    'because somewhere in all of this, i’ve realised that happiness doesn’t always have to be something extraordinary.',
    '* sometimes, it’s just you sitting next to me.',
  ],
}

/* ——— 5. even the imperfect chapters are ours ——— */
export const imperfect = {
  title: 'even the imperfect chapters are ours.',
  letter: [
    'i know the past few days haven’t been the easiest.',
    'there have been moments when we’ve both felt hurt, moments when conversations became difficult, and moments when we probably didn’t understand each other as well as we wanted to.',
    'i know i have things to learn too. i know there are ways i could have handled certain moments better, and i genuinely want to keep working on that.',
    'i don’t want us to pretend that difficult things never happened. but i also don’t want those things to become the only things we remember about us.',
    '* there is so much more here.',
    'there’s the girl i fell for, the memories we’ve made, the laughter, the photographs, the silly conversations, and all the little things that make you you.',
    'i want us to keep learning each other, understanding each other, and treating each other with more patience.',
    'not because we have to make everything perfect.',
    'but because what we share means so much to me.',
  ],
}

/* ——— 6. our little list of someday ———
   Tapping a card just marks it, on her phone. Nothing here is sent anywhere. */
export type Doodle =
  | 'car' | 'bag' | 'plate' | 'camera' | 'cake' | 'sun' | 'sparkle' | 'cloud' | 'clapper' | 'pin' | 'cup'
  | 'star' | 'heart' | 'flower' | 'sprig' | 'envelope' | 'ticket'
export const someday = {
  title: 'things i still want to do with you.',
  subtitle: 'things we haven’t done yet. places we haven’t seen. memories that are still waiting.',
  hint: 'tap the ones you want first',
  hintNote: '(just for fun. these stay on your phone.)',
  marked: 'first!',
  list: [
    { id: 's01', text: 'a random long drive with no fixed destination.', doodle: 'car' },
    { id: 's02', text: 'a weekend getaway.', doodle: 'bag' },
    { id: 's03', text: 'trying a restaurant we’ve never been to.', doodle: 'plate' },
    { id: 's04', text: 'taking photographs somewhere new.', doodle: 'camera' },
    { id: 's05', text: 'celebrating birthdays together.', doodle: 'cake' },
    { id: 's06', text: 'watching a sunset somewhere beautiful.', doodle: 'sun' },
    { id: 's07', text: 'going on a spontaneous date.', doodle: 'sparkle' },
    { id: 's08', text: 'having a day where neither of us worries about work.', doodle: 'cloud' },
    { id: 's09', text: 'making more silly videos.', doodle: 'clapper' },
    { id: 's10', text: 'exploring a new city.', doodle: 'pin' },
    { id: 's11', text: 'doing absolutely nothing together.', doodle: 'cup' },
  ] as { id: string; text: string; doodle: Doodle }[],
  letter: [
    'i want so many more firsts with youuu.',
    'new places, new photographs, new restaurants, new stories, new inside jokes.',
    'i want to know what our next favourite place will be. i want to see what we’ll be laughing about a year from now. i want to keep collecting little memories that we won’t even realise are special until we look back at them.',
    'there’s still so much i want to experience with you.',
    '* and i hope we get to.',
  ],
}

/* ——— 7. a few things i want to know about youuu ——— */
export const know = {
  title: 'a few things i want to know about youuu.',
  subtitle: 'because there’s always something new to discover about my favourite person.',
  intro: [
    'not because i don’t know you, but because there’s always something new to discover about you.',
    'answer whatever you feel like. skip whatever you want.',
    'i just want to know what’s going on inside that pretty little head of yours.',
  ],
  questions: [
    { id: 'q01', ask: 'what’s one memory of us that you wish you could relive?' },
    { id: 'q02', ask: 'what’s something we haven’t done together yet but you really want to?' },
    { id: 'q03', ask: 'what’s your idea of a perfect day with me?' },
    { id: 'q04', ask: 'what’s one little thing i do that makes you smile?' },
    { id: 'q05', ask: 'if we could disappear for a weekend, where would you take us?' },
    { id: 'q06', ask: 'what’s something you’d like us to do more often?' },
    { id: 'q07', ask: 'what’s one thing about us that you hope never changes?' },
    { id: 'q08', ask: 'what’s a random thing you’ve wanted to tell me but never got around to?' },
    { id: 'q09', ask: 'what should our next little adventure be?' },
    { id: 'q10', ask: 'describe these 19 months in three words.' },
  ],
  answerLabel: 'your answer',
  skip: 'skip this one',
  next: 'next',
  back: 'back',
  card: 'question',
  done: 'that’s all ten. you can flip back to any of them.',
  date: {
    title: 'okayyy, plan our next date.',
    vibeLabel: 'the vibe',
    vibes: [
      { id: 'cozy', label: 'cozy' },
      { id: 'adventurous', label: 'adventurous' },
      { id: 'fancy', label: 'fancy' },
      { id: 'spontaneous', label: 'spontaneous' },
      { id: 'peaceful', label: 'peaceful' },
    ] as { id: VibeId; label: string }[],
    ownVibe: 'my own idea',
    ownVibeLabel: 'your idea for the vibe',
    fields: [
      { id: 'food', label: 'food', hint: 'what are we eating?' },
      { id: 'place', label: 'place', hint: 'where are we going?' },
      { id: 'activity', label: 'activity', hint: 'and what are we doing?' },
      { id: 'note', label: 'anything else?', hint: 'anything else i should know?' },
    ] as { id: DateFieldId; label: string; hint: string }[],
    admit: 'admit two',
  },
  wish: {
    title: 'one wish for our next 19 months.',
    prompt: 'if you could wish for one thing for us in the next 19 months, what would it be?',
    label: 'your wish',
  },
  closing: 'i could ask you a thousand things and still find something new to love about you.',
  notSentYet: 'psst. nothing’s been sent yet. everything you write stays saved on this device until you choose to send it, at the end of the next chapter.',
}
export type DateFieldId = 'food' | 'place' | 'activity' | 'note'
export type VibeId = 'cozy' | 'adventurous' | 'fancy' | 'spontaneous' | 'peaceful'

/* ——— 8. little promises, big love ——— */
export type PromiseChoice = 'promise' | 'try' | 'differently'
export const promises = {
  title: 'little promises, big love.',
  subtitle: 'some things are worth promising, even if we can’t promise perfection.',
  intro: [
    'i know we can’t promise that every day will be perfect.',
    'we can’t promise that we’ll never disagree, never get upset, or never misunderstand each other.',
    'but i think there are little things we can promise.',
    'little things that make love feel warmer, safer, happier and a little more like home.',
    'so here’s a little collection of promises i’d love for us to make to each other.',
    'not because we have to.',
    '* but because i want us to.',
  ],
  choices: [
    { id: 'promise', label: 'i promise' },
    { id: 'try', label: 'let’s try' },
    { id: 'differently', label: 'i’d put it differently' },
  ] as { id: PromiseChoice; label: string }[],
  ownLabel: 'how would you put it?',
  addNote: 'add a little note',
  noteLabel: 'a little note',
  hideNote: 'never mind the note',
  list: [
    { id: 'p01', title: 'to never stop dating each other.', text: 'even when life gets busy, let’s keep making time for dates, random drives, dressing up, trying new places and making each other feel special.' },
    { id: 'p02', title: 'to celebrate the little things.', text: 'let’s never wait for birthdays or anniversaries to make each other feel loved. even the smallest achievements deserve a little celebration.' },
    { id: 'p03', title: 'to keep being silly together.', text: 'let’s never become too serious for our stupid jokes, random photographs, annoying each other and laughing at absolutely nothing.' },
    { id: 'p04', title: 'to keep choosing kindness.', text: 'even when we’re upset, let’s remember that we’re talking to someone we love. let’s try to understand before reacting, and be gentle with each other.' },
    { id: 'p05', title: 'to make room for each other’s dreams.', text: 'let’s be proud of each other’s growth, celebrate every little achievement and never make the other person feel smaller for dreaming bigger.' },
    { id: 'p06', title: 'to keep discovering each other.', text: 'let’s never assume we know everything about each other. let’s keep asking questions, sharing stories and discovering little things we didn’t know before.' },
    { id: 'p07', title: 'to never stop showing affection.', text: 'let’s never become too comfortable to say i love you, give a compliment, hold hands, hug a little longer or remind each other how special we are.' },
    { id: 'p08', title: 'to make more memories than plans.', text: 'let’s take the random trips, click the unnecessary photographs, try the new food, explore new places and collect stories we’ll laugh about years later.' },
    { id: 'p09', title: 'to make honesty feel safe.', text: 'let’s tell each other what’s on our minds, even when it’s difficult. and let’s make sure that listening to each other never feels scarier than staying silent.' },
    { id: 'p10', title: 'to remember that we’re together.', text: 'it’s never supposed to be you against me. when something gets difficult, let’s try to face it together rather than against each other.' },
  ],
  mine: {
    title: 'and from my side.',
    letter: [
      'and from my side, babyy,',
      'i promise i’ll keep learning how to love you better.',
      'i’ll try to listen more, understand more, and be more thoughtful about the way i express myself.',
      'i’ll celebrate your happiness, support your dreams, respect your space and never take the little things you do for granted.',
      'i want you to feel loved not just through the things i say, but through the way i show up every day.',
      'i know i’ll still have things to learn, and i know i’ll make mistakes sometimes. but i want to keep growing, not just as your partner, but as a person.',
      'and i hope we keep making a life where both of us can be completely ourselves, feel appreciated, and feel at home with each other.',
      'i love youuu. and i want to keep getting better at showing you that.',
    ],
  },
}

/* ——— reading it back, and sending ——— */
export const envelope = {
  title: 'everything you wrote, in one place.',
  lead: 'read it once. change anything, leave out anything. nothing is sent until you press the button at the bottom.',
  empty: 'nothing written yet, and that’s completely okay. there’s no wrong way to read this.',
  sections: { know: 'the things i wanted to know', date: 'our next date', wish: 'your wish', promises: 'your little promises' },
  change: 'change',
  takeOut: 'take out',
  vibe: 'the vibe',
  // shown right above the button. what gets sent, and who sees it.
  disclosure: [
    'once you send this, i’ll be able to read everything on this page: your answers, our date, your wish, your promises and your little notes.',
    'nothing else is sent. not which parts you opened, not what you skipped, not when you were here.',
    'if you change something later and send it again, i’ll see the new one as the latest, and the earlier one stays saved too.',
  ],
  drafts: 'until then, it’s all saved only on this device, so you can close this and come back anytime.',
  buttonPromises: 'send my little promises to youuu',
  buttonWords: 'send these to youuu',
  buttonAgain: 'send the updated version',
  confirm: 'okayyy, sending this to me? i’ll be able to read all of it.',
  confirmYes: 'yes, send it',
  confirmNo: 'wait, not yet',
  sending: 'sending…',
  sentTitle: 'got it, babyy. it reached me.',
  sentBody: 'thank you for these little words. i’ll keep every single one of them.',
  sentAt: 'sent',
  sentNote: 'if you think of something else, change anything and send it again. this version stays saved too.',
  changed: 'you’ve changed something since you sent it. the new version hasn’t been sent yet.',
  failed: 'this didn’t send, so nothing has reached me yet. don’t worry, everything you wrote is still saved on this device. try again in a bit?',
  offline: 'you seem to be offline, so this hasn’t been sent. everything is still saved on this device. try again once you’re connected.',
  notConnected: 'sending isn’t set up on this site yet, so this can’t reach me from here. everything you write stays saved on this device.',
  copy: 'copy my words instead',
  copied: 'copied',
  copyFailed: 'couldn’t copy. you can select the text above instead.',
  clear: 'delete my draft from this device',
  clearConfirm: 'yes, delete it',
  clearCancel: 'keep it',
  unsent: 'you have little words that haven’t been sent yet',
}

/* ——— 9. a letter from me to you ——— */
export const letter = {
  title: 'just one more thing, babyy.',
  open: 'open it',
  letter: [
    'babyyy,',
    'sometimes i think about how much of my life has quietly started including you.',
    'there are things i see and immediately want to show you. things that happen during the day that i save just so i can tell you later. random thoughts that make me think of you. little achievements that feel even better when i get to share them with you.',
    'and i think that’s one of my favourite things about loving you.',
    '* you’ve become a part of so many ordinary moments.',
    'i don’t just want the big celebrations with you. i want the normal days too. the boring ones, the busy ones, the days when we’re both tired, the days when we laugh at something absolutely stupid.',
    'i want to keep learning about you. i want to keep seeing you grow, and i want you to see me grow too.',
    'i want to be someone you can share your happiness with, your worries with, your random thoughts with, and all those little things that you might otherwise think aren’t worth telling anyone.',
    'i know we won’t always get everything right. but i hope we keep finding ways to understand each other better and make each other feel loved.',
    'and if there’s one thing i hope you never forget, it’s that i am genuinely so happy that i get to experience this life with you in it.',
    '* i love youuu.',
    'so much more than these little paragraphs could ever explain.',
  ],
}

/* ——— 10. the next chapter ——— */
export const next = {
  title: 'and now, the best part…',
  subtitle: 'we haven’t made these memories yet.',
  frames: [
    'our next favourite restaurant.',
    'the next random drive.',
    'another birthday.',
    'another photograph.',
    'another silly inside joke.',
    'another little adventure.',
    'another anniversary website.',
    'another hundred reasons to smile.',
  ],
  frameDoodles: ['plate', 'car', 'cake', 'camera', 'sparkle', 'pin', 'heart', 'sun'] as Doodle[],
  notYet: 'not taken yet',
  letter: [
    'i don’t know exactly what the next 19 months will look like.',
    'but i hope they’re full of new stories, new places, new memories, and a thousand little moments that we’ll look back at someday.',
    'i hope we keep surprising each other.',
    'i hope we keep laughing.',
    'i hope we keep growing.',
    'and i hope that even years from now, i’ll still find myself wanting to make little things like this for you.',
  ],
}

/* ——— 11. the final letter ——— */
export const final = {
  title: 'still, us.',
  photo: { id: 'mar15', stamp: '’26 3 15', caption: '15 march 2026' } as Snap,
  letter: [
    'and that’s us, babyyy.',
    '* nineteen months.',
    'when i think about it, i don’t just think about a number. i think about everything that has happened in between.',
    'the first conversations, the metro, that one night when we became us, the photographs, the little meetings, the birthdays, the random plans, the laughter, and all the memories that have become such a big part of my life.',
    'i know every chapter hasn’t been perfect. but i wouldn’t want to reduce our entire story to the chapters that were difficult.',
    'there’s so much here that i cherish.',
    'and there’s so much more that i want to experience with you.',
    'i want more mornings, more evenings, more photographs, more dates, more drives, more celebrations, more random conversations, and more of those little moments that make me think, ‘god, i love this girl.’',
    'thank you for these 19 months.',
    'thank you for being a part of my life.',
    'thank you for all the little things you probably don’t even realise i remember.',
    'i hope we keep making this story ours, one day and one memory at a time.',
    '* i loveee youuu, ananya.',
    'happy 19 months, my favourite person.',
    '',
    'yours,',
    'yuri.',
  ],
  big: 'i still want all my tomorrows with you.',
  end: 'still, us.',
  endSub: 'one day, one conversation, one little memory at a time.',
  quiet: 'maan jaa laadle.',
}
