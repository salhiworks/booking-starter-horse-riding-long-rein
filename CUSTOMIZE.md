# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this horse riding lessons website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. Europe/London>
Spelling and currency: <e.g. en-GB, GBP>
What a first lesson is like, in your own order: <e.g. meet the horse, brush, tack up, walk, trot, untack>
Three of your horses, with height in hands and one honest line each: <e.g. Bramble, 13.2, steady and always hungry>
What riders should wear, and what you lend them: <e.g. boots with a heel, hats are ours>
What you do in fog, rain, wind and ice: <e.g. ice: we ring you>
The way to your yard in four or five landmarks: <e.g. the church, the ford, the second gate>
Who may not ride with you, and how you want to be asked: <e.g. ring us about height and weight>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, lesson the button books
   - The lesson: heading, text, 1 · name, 1 · text, 2 · name, 2 · text, 3 · name, 3 · text, 4 · name, 4 · text, 5 · name, 5 · text, 6 · name, 6 · text
   - On the ground: heading, text, if that is enough, lesson the link books
   - The horses: heading, text, who chooses, left · name, left · hands, left · one line, middle · name, middle · hands, middle · one line, right · name, right · hands, right · one line
   - Lessons & prices: heading, text
   - Weather and what to wear: heading, weather, over the coat, over the hats, over the gloves, boots and trousers
   - Questions: heading, questions and answers
   - Book: heading, text
   - Visit: heading, finding us, the way here
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims no qualifications, approvals, insurance, awards, years of experience or number of riders. If your country asks for a licence to hire out horses and you hold one, say so in your own words.
- No promise that riding is safe or good for anybody’s health. The page says plainly that people who ride come off sooner or later.
- Limits for height, weight and age are said as “ring and ask us”. The website cannot check them, so it gives no numbers.
- The yard chooses the horse. The page never offers a choice of horse or instructor, because the booking window cannot take one.
- The horses and people in the sample photographs are invented. Replace them with your own, and show riders only with their permission.
- The measuring stick compares heights with ordinary body proportions. It is a picture to help people imagine a horse, and says nothing about which horse suits a rider.
- Sample facts to check: the hat included in the price, an adult at the rail, no dogs, the bench and the kettle, Mondays closed, paying at the yard, and every landmark on the way.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Lessons are listed in two groups by their name: names with first, ground, start, begin or taster stand under “To start”, all others under “To carry on” (`GROUPS` in `src/content/words.ts`). A line starting with “Good for:” in the description is set in italic at the end. The first screen and the ground section look for a lesson by the name written in the Website tab.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Words between *asterisks* are set in italic. The first screen is all italic and leaves the asterisks out.
- The headline looks best with three or four short words. A longer one is set smaller, beside the horse.
- A business name of more than 14 letters moves the header to the top of the first screen, so that it never runs into the picture.
- The hero and ground buttons book a lesson by its name. When you rename a lesson, write the new name in the Website tab too (First screen, On the ground).
- The three horses stand on one level line, side on, in one very wide photograph. With your own picture the stick lies under it and the line across the horses is left out, because that line is measured on the sample picture.
- Have your limits for height, weight and age ready for the phone. The page sends people there.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.
