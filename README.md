# Tajweed Practice

Interactive website to learn and practice the rules of Tajweed.

Pick a word and the letter that comes after it — the site tells you which rule applies, how to pronounce it step by step, and plays the recorded sound with tajweed.

## Features

- Practice labs: Noon Sakinah & Tanween, Meem Sakinah, Madd, Qalqalah, Laam Shamsi/Qamari, Raa heavy/light
- Recorded pronunciation for every combination, with repeat and record-and-compare
- Ghunnah / Madd count trainer
- 10-question quiz with score and streak
- Searchable rules library (25+ rules) in plain English
- 28-letter explorer and 17 makharij explorer
- Surah Practice: Al-Fatihah, Al-Baqarah (all 286 ayahs, 10 per page with jump-to-ayah), Al-Ikhlas and Al-Falaq, with highlighted tajweed rules, transliteration and English meaning. Al-Baqarah loads once from AlQuran Cloud (Uthmani Arabic, English Transliteration, Saheeh International) and is then cached on the device for offline reading
- Learning path

## Run

```bash
npm start
```

Then open `http://localhost:3000`. No dependencies — plain Node.js static server (`server.js`), ready for Wispbyte or any Node host. Port comes from the `PORT` environment variable.

Audio note: pronunciation clips are packed as base64 text bundles in `assets/audio/` and decoded in the browser, so the whole site is plain text files.
