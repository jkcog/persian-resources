# persian-resources

The front door to a set of free tools for learning Persian. **[Open it](https://jkcog.github.io/persian-resources/)**.

<p>
  <img src="screenshots/home.png" width="32%" alt="The front page: the sentence I want to speak Persian in large coloured letters">
  <img src="screenshots/sounds.png" width="32%" alt="The sounds page, with a word to hear for each letter">
  <img src="screenshots/numbers.png" width="32%" alt="Today's date in Iran, and counting to a hundred">
</p>

## The idea
Learn to say something first, then read it, write it, and hear it from real people. The front page takes one sentence through all four.

| Step | Tool | |
| --- | --- | --- |
| 1. Say it | [Harf Bezan](https://github.com/jkcog/harf-bezan) | Spoken Persian, built up piece by piece |
| 2. Read it | [Noghteh](https://github.com/jkcog/noghteh) | The alphabet, through its dots |
| 3. Write it | [Benevis](https://github.com/jkcog/benevis) | By hand, then on a keyboard |
| 4. Hear it from real people | [Finglish Subs](https://github.com/jkcog/finglish-subs) | Persian YouTube with subtitles you can read |
| To look things up | [Dastur](https://github.com/jkcog/dastur) and the pages here | Written Persian, words, sounds, numbers and dates |

They all take their words and spelling from [persian-core](https://github.com/jkcog/persian-core).

## Pages
- `index.html`: the four steps, and one button that picks up where the learner left off.
- `words.html`: search every word in persian-core by meaning, by Persian, or by how it sounds. "khooneh", "khuneh" and "khune" all find khūneh.
- `sounds.html`: how to read the Latin letters.
- `calendar.html`: counting, days, telling the time, and the Iranian calendar.
- `about.html`: spoken and written Persian.

## Progress from the other tools
Every tool is served from `jkcog.github.io`, so they share one browser storage and `src/progress.js` can read it:

| Tool | Key | Counted as |
| --- | --- | --- |
| Harf Bezan | `hb_done` | lessons finished, out of 12 |
| Noghteh | `noghteh_mastery` | words solved with no hint or mistake |
| Benevis | `benevis_progress` | letters and words mastered |
| Dastur | `dastur_progress` | topics mastered |

Missing or damaged data counts as not started. If Harf Bezan gains a lesson, change `LESSONS` in `src/progress.js`.

## Sound
`public/audio/` has a recording of every word in persian-core, named after how it sounds (`src/say.js`). Benevis plays them from here too. To make missing ones:

    node scripts/clip-list.mjs > clips.json
    python ../persian-core/voice/speak.py --list clips.json public/audio/

## Run it
    npm install
    npm run dev
    npm run test:ci && npm run lint && npm run build

`src/look.css` is the look shared by all the tools. Keep it the same in each repo.
