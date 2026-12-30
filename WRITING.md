# Writing guide

How pages on this site should sound. Follow it for every new page and edit.

## Voice

- Write as Skyler, in first person. Plain and professional: a senior engineer
  explaining the work to someone smart in another field.
- Not lax. No jokes or slang on work, education or license pages. Personal
  projects can be a little lighter.
- Use everyday words when they are just as accurate. Keep the real technical
  term when it is the right one, and explain it if a reader may not know it.
- Short sentences and short paragraphs. Vary them.

## Capitals

- Titles and headings: capitalize every main word ("High Explosives Class",
  "What I Did"). Keep short words like "a", "of", "and" and "to" lowercase
  unless they come first or last.
- Project names in a list: use the name from the project's page ("Drift Test
  Station"). In a sentence, a plain description like "the gyro balancer" stays
  lowercase.
- Full sentences used as large text, such as the home page opener, are
  capitalized like any other sentence.

## Credit

- Lead with what was designed, led, solved or proven, then the result.
- At Boeing, the title is "Systems Engineer". Skyler was officially the
  lead engineer only on the Impedance Test Station. He led the gyro balancer
  and drift station projects temporarily, so say "for a time" if it comes up.
  He was "a primary presenter" at reviews, not "the".
- Say "designed", "led", "wrote" or "verified" when that is what happened. Do
  not reduce a new design to "rebuilt an old station" or "replaced parts".
- Name the hard part, so a reader can see why the work was difficult.
- Say "we" for team work and name people who should be credited, with their
  permission.
- Never claim more than the facts support. If a number, role or result is not
  known, leave it out or ask.

## Photos

End every caption with a period, including the photo credit.

A caption should say what the picture has to do with the page. When it is a
stand-in, say so plainly ("This one isn't from our lab"). Use `photo_caption` or
`image_caption` in the page's front matter.

Set `photo` in a page's front matter to a name from `src/_data/photos.js`.
The robot photos (`robot-*.jpg`) are Skyler's own, from the Zane State lab in
December 2018. They show the robot the lab had before the overhaul, not
equipment he chose. The two RT ToolBox screenshots (`robot-simulation.png`,
`robot-program.png`) are from the student guide he wrote that month.

## Avoid

- Filler such as "various", "robust", "leveraged", "multidisciplinary
  approach", and closing paragraphs about what a project "demonstrated".
- Lists of responsibilities that repeat the page.
- "Not just X, but Y", and groups of three used for rhythm.
- Company logos or branding in photos. Crop them out and credit the source.

## Shape of a project page

1. `brief` in the front matter: three short items, usually the challenge, what
   I did, and the result or the hard part.
2. An opening of one to three sentences. It also appears in lists and on the
   CV, so it has to make sense alone and state the main accomplishment.
3. Sections with plain headings: background (the product and what was tested or
   built, described without part numbers for defense work), the challenge, the design, integration and
   verification, my role.
4. About 200 to 350 words. A photo or drawing when there is one.

Good examples: `gyro-balancer-test-station` for work,
`lightweight-fpv-drone` for a personal project.
