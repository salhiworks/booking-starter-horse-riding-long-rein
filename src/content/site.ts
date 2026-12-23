import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to set them in italics.';
const LESSON_WORDS = 'Words from the name of a lesson on your Services page. If no lesson matches, the link is left out.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Hollin Moor', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'Buttons and highlights. Text on it is chosen for you.', default: '#8f5226' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The first thing visitors see.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'Three short words look best: they are set as large as the screen allows.', default: 'We’ll walk first.', maxLength: 80, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'Private riding lessons on the edge of the moor, for people starting out and people starting again. Somebody walks at the horse’s head until you say otherwise.', maxLength: 200 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a first lesson', maxLength: 28, required: true },
        { type: 'text', id: 'hero.service', label: 'Lesson the button books', help: LESSON_WORDS, default: 'First Lesson', maxLength: 60 },
        { type: 'image', id: 'hero.photo', label: 'Photograph', help: 'Wide picture with the horizon about four fifths of the way down, plain sky at the left and the horse at the right.', default: { src: '/photos/moor-1800.webp', alt: 'Thick morning fog over a moor. Far to the right a man in a long coat leads a grey horse with a rider along the horizon', width: 1800, height: 1018 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'lesson',
      label: 'The lesson',
      description: 'Six moments along one line. Visitors slide along it.',
      fields: [
        { type: 'text', id: 'lesson.title', label: 'Heading', help: EMPHASIS, default: 'One lesson, *start to finish.*', maxLength: 60, required: true },
        { type: 'longText', id: 'lesson.intro', label: 'Text', default: 'The riding is the middle third. You do the rest of it too.', maxLength: 140 },
        { type: 'text', id: 'lesson.catch', label: '1 · Name', default: 'Catch', maxLength: 24, required: true },
        { type: 'longText', id: 'lesson.catchText', label: '1 · Text', default: 'He’s in the top field and he has seen you. Walk to his shoulder, not his face.', maxLength: 140 },
        { type: 'image', id: 'lesson.catchPhoto', label: '1 · Photograph', help: 'Tall picture.', default: { src: '/photos/catch-800.webp', alt: 'Seen from behind, a woman leans on a wet field gate with a headcollar over her shoulder and looks at a grey horse standing in the fog', width: 800, height: 1000 }, aspectRatio: 0.8 },
        { type: 'text', id: 'lesson.brush', label: '2 · Name', default: 'Brush', maxLength: 24, required: true },
        { type: 'longText', id: 'lesson.brushText', label: '2 · Text', default: 'The way the hair lies. The brush finds the mud before the saddle does.', maxLength: 140 },
        { type: 'image', id: 'lesson.brushPhoto', label: '2 · Photograph', help: 'Wide picture.', default: { src: '/photos/brush-1000.webp', alt: 'A hand under the strap of a wooden body brush works along a grey horse’s back, dust and loose hair floating in the light from a stable door', width: 1000, height: 667 }, aspectRatio: 1.5 },
        { type: 'text', id: 'lesson.tack', label: '3 · Name', default: 'Tack up', maxLength: 24, required: true },
        { type: 'longText', id: 'lesson.tackText', label: '3 · Text', default: 'The girth goes up one hole at a time. We check it. Then you check it.', maxLength: 140 },
        { type: 'image', id: 'lesson.tackPhoto', label: '3 · Photograph', help: 'Tall picture.', default: { src: '/photos/girth-720.webp', alt: 'Two hands buckling the leather straps of a girth under a saddle flap', width: 720, height: 900 }, aspectRatio: 0.8 },
        { type: 'text', id: 'lesson.walk', label: '4 · Name', default: 'Walk', maxLength: 24, required: true },
        { type: 'longText', id: 'lesson.walkText', label: '4 · Text', default: 'Lead rope on, somebody at his head. Nobody lets go until you ask.', maxLength: 140 },
        { type: 'image', id: 'lesson.walkPhoto', label: '4 · Photograph', help: 'Tall picture.', default: { src: '/photos/walk-800.webp', alt: 'Close to the ground: muddy green boots under a long coat, and just behind them the wet feathered forelegs of a grey cob, in step', width: 800, height: 1000 }, aspectRatio: 0.8 },
        { type: 'text', id: 'lesson.trot', label: '5 · Name', default: 'Trot', maxLength: 24, required: true },
        { type: 'longText', id: 'lesson.trotText', label: '5 · Text', default: 'Bumpy, and then suddenly not. Some people get here on the first day and some don’t.', maxLength: 140 },
        { type: 'image', id: 'lesson.trotPhoto', label: '5 · Photograph', help: 'Wide picture.', default: { src: '/photos/trot-1000.webp', alt: 'A rider in a helmet rises to the trot on a grey cob in a sand arena, the fence behind them almost lost in fog', width: 1000, height: 667 }, aspectRatio: 1.5 },
        { type: 'text', id: 'lesson.away', label: '6 · Name', default: 'Put away', maxLength: 24, required: true },
        { type: 'longText', id: 'lesson.awayText', label: '6 · Text', default: 'Saddle off, feet looked at, back to the field. He’ll roll in the mud straight away.', maxLength: 140 },
        { type: 'image', id: 'lesson.awayPhoto', label: '6 · Photograph', help: 'Tall picture.', default: { src: '/photos/away-760.webp', alt: 'A saddle on its rack and a bridle on a peg against a flaking wall, muddy boots and a bucket below, the stable door open to the field', width: 760, height: 950 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'ground',
      label: 'On the ground',
      description: 'Why every lesson starts with your feet on the floor.',
      fields: [
        { type: 'text', id: 'ground.title', label: 'Heading', help: EMPHASIS, default: 'Everyone starts *on the ground.*', maxLength: 50, required: true },
        { type: 'longText', id: 'ground.text', label: 'Text', default: 'A horse makes up his mind about you before you get on. So the first thing we teach is standing next to one: where your feet go, how to ask him to move over, what his ears are saying.', maxLength: 260 },
        { type: 'longText', id: 'ground.more', label: 'If that is enough', default: 'If that’s as far as you want to go, there’s a lesson that never leaves the ground.', maxLength: 120 },
        { type: 'text', id: 'ground.service', label: 'Lesson the link books', help: LESSON_WORDS, default: 'On the Ground', maxLength: 60 },
        { type: 'image', id: 'ground.photo', label: 'Photograph', help: 'Wide picture with a calm left side. The words stand there.', default: { src: '/photos/neck-1600.webp', alt: 'An open hand resting on the neck of a grey horse, under the mane. The horse’s eye is half closed', width: 1600, height: 900 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'horses',
      label: 'The horses',
      description: 'Three horses side by side and a stick visitors slide to their own height.',
      fields: [
        { type: 'text', id: 'horses.title', label: 'Heading', help: EMPHASIS, default: 'How high *is a horse?*', maxLength: 40, required: true },
        { type: 'longText', id: 'horses.intro', label: 'Text', default: 'Horses are measured in hands, up to the top of the shoulder. A hand is four inches. Slide the stick to your own height and see.', maxLength: 180 },
        { type: 'longText', id: 'horses.note', label: 'Who chooses', default: 'You don’t have to choose. We pick the horse once we’ve met you.', maxLength: 120 },
        { type: 'text', id: 'horses.one', label: 'Left · Name', default: 'Wren', maxLength: 16, required: true },
        { type: 'text', id: 'horses.oneHands', label: 'Left · Hands', help: 'Hands and inches, like 14.2.', default: '10', maxLength: 5, required: true },
        { type: 'longText', id: 'horses.oneText', label: 'Left · One line', default: 'Dun pony. Short legs, strong opinions about hay.', maxLength: 80 },
        { type: 'text', id: 'horses.two', label: 'Middle · Name', default: 'Marl', maxLength: 16, required: true },
        { type: 'text', id: 'horses.twoHands', label: 'Middle · Hands', default: '14', maxLength: 5, required: true },
        { type: 'longText', id: 'horses.twoText', label: 'Middle · One line', default: 'Grey cob. As wide as a sofa and about as excitable.', maxLength: 80 },
        { type: 'text', id: 'horses.three', label: 'Right · Name', default: 'Bracken', maxLength: 16, required: true },
        { type: 'text', id: 'horses.threeHands', label: 'Right · Hands', default: '16.1', maxLength: 5, required: true },
        { type: 'longText', id: 'horses.threeText', label: 'Right · One line', default: 'Bay. A long stride, and he likes a quiet rider.', maxLength: 80 },
        { type: 'image', id: 'horses.photo', label: 'Photograph', help: 'Very wide picture: three horses side on, all standing on one level line. With your own picture the stick lies under it, because the line is measured on this one. The three sentences still work.', default: { src: '/photos/horses-1800.webp', alt: 'Three horses side by side in fog, drawn to one scale: a small dun pony, a grey cob with feathered feet and a tall bay', width: 1800, height: 771 }, aspectRatio: 2.33 },
      ],
    },
    {
      id: 'services',
      label: 'Lessons & prices',
      description: 'The words around your lessons. The lessons themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'What a lesson *costs.*', maxLength: 50, required: true },
        { type: 'longText', id: 'services.intro', label: 'Text', default: 'One rider, one instructor, one horse, and the hat is in the price. You pay at the yard.', maxLength: 140 },
      ],
    },
    {
      id: 'weather',
      label: 'Weather and what to wear',
      fields: [
        { type: 'text', id: 'weather.title', label: 'Heading', help: EMPHASIS, default: 'The moor does *what it likes.*', maxLength: 50, required: true },
        {
          type: 'list',
          id: 'weather.items',
          label: 'Weather',
          itemLabel: 'Weather',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'when', label: 'If there is', default: '', maxLength: 14, required: true },
            { type: 'text', id: 'then', label: 'Then', default: '', maxLength: 36, required: true },
          ],
          default: [
            { when: 'Fog', then: 'we ride.' },
            { when: 'Rain', then: 'we ride, wetter.' },
            { when: 'Wind', then: 'we stay in the arena.' },
            { when: 'Ice', then: 'we ring you.' },
          ],
        },
        { type: 'text', id: 'wear.coat', label: 'Over the coat', default: 'A coat you don’t love', maxLength: 40 },
        { type: 'text', id: 'wear.hat', label: 'Over the hats', default: 'The hat is ours. We fit it here', maxLength: 40 },
        { type: 'text', id: 'wear.gloves', label: 'Over the gloves', default: 'Thin gloves, if you have them', maxLength: 40 },
        { type: 'text', id: 'wear.feet', label: 'Boots and trousers', default: 'Boots with a small heel, and trousers you can bend in.', maxLength: 90 },
        { type: 'image', id: 'weather.photo', label: 'Photograph', help: 'Wide picture of the hooks. The words stand on the plain wall above them.', default: { src: '/photos/pegs-1700.webp', alt: 'A green boarded wall with a row of iron hooks: a wool rug, a wet waxed coat, two riding helmets, leather gloves and a coiled lead rope', width: 1700, height: 961 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'What people ask *on the phone*', maxLength: 50, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions and answers',
          itemLabel: 'Question',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 260, required: true },
          ],
          default: [
            { q: 'I rode as a child. Does that count?', a: 'Your balance remembers more than you do. Book a First Lesson anyway, and we’ll both know by the second lap.' },
            { q: 'Will I fall off?', a: 'Not usually at a walk with somebody holding the horse. But people who ride do come off sooner or later, and we won’t tell you otherwise.' },
            { q: 'Am I too tall, too heavy, too old?', a: 'Every horse has a limit and it isn’t the same for all three. Ring and ask us. It’s an ordinary question here.' },
            { q: 'How young is too young?', a: 'It depends on the child more than the birthday. Ring first, and one adult stays at the rail.' },
            { q: 'Can somebody come and watch?', a: 'Yes. There’s a bench by the arena and a kettle in the tack room. Dogs stay at home, please.' },
            { q: 'What if I need another day?', a: 'Ring or email. The website can’t move a lesson, but we can.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Book',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Come for *a lesson.*', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Pick a day. We read your request, think about which horse, and write back to say yes.', maxLength: 180 },
        { type: 'image', id: 'book.photo', label: 'Photograph', help: 'Wide picture with plain sky in the upper half.', default: { src: '/photos/ears-1600.webp', alt: 'The view from the saddle: a grey horse’s neck and two pricked ears, a grass track between stone walls, and the fog lifting off the moor', width: 1600, height: 900 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Up the lane, *through the white gate.*', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'The lane is one car wide and steeper than it looks. The geese have right of way.', maxLength: 200 },
        {
          type: 'list',
          id: 'visit.way',
          label: 'The way here',
          itemLabel: 'Landmark',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'place', label: 'Landmark', default: '', maxLength: 28, required: true },
            { type: 'text', id: 'note', label: 'What to do there', default: '', maxLength: 48 },
          ],
          default: [
            { place: 'Reeth green', note: 'Leave by the top corner.' },
            { place: 'The chapel', note: 'Turn uphill.' },
            { place: 'The cattle grid', note: 'Slowly. It rattles.' },
            { place: 'The white gate', note: 'Leave it as you found it.' },
            { place: 'The yard', note: 'Park left of the barn.' },
          ],
        },
        { type: 'image', id: 'visit.photo', label: 'Photograph', help: 'Wide picture.', default: { src: '/photos/lane-1300.webp', alt: 'A narrow wet lane crosses a cattle grid beside an open white gate and climbs between stone walls to a farmhouse in the fog. Three geese stand on the verge', width: 1300, height: 867 }, aspectRatio: 1.5 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { type: 'text', id: 'footer.tagline', label: 'Line', default: 'The horses have Mondays off.', maxLength: 60 },
        { type: 'image', id: 'footer.photo', label: 'Photograph', help: 'Very wide picture with a level horizon and plain sky.', default: { src: '/photos/loose-1700.webp', alt: 'One grey horse grazing alone on a level horizon in the fog', width: 1700, height: 729 }, aspectRatio: 2.33 },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Hollin Moor Riding · Private Riding Lessons near Reeth', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'Private horse riding lessons near Reeth, North Yorkshire, for first-timers and people coming back to it. See how a lesson goes, what it costs, and book a day.', maxLength: 170, required: true },
      ],
    },
  ],
});
