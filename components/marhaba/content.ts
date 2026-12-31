/**
 * Marhaba Thailand, in facts we can point at.
 *
 * Nothing in here is our own estimate. The visitor count is the Ambassador's,
 * from the letter below. The prize entries are the Embassy's, from its own
 * post. The letter's wording is copied from the letter, not paraphrased.
 */

export const LETTER = {
  image: '/marhaba/letter.webp',
  width: 1440,
  height: 1478,
  /** where the sheet is folded: close to the thirds, in the gaps between lines of text */
  folds: [0.3417, 0.6908],
  /** when each spot of the signature is written, from black to white; not the signature itself */
  signing: '/marhaba/signing.webp',
  emblem: '/embassy/royal-thai-embassy.png',
  date: '22 September 2026',
  name: 'H.E. Bolbongse Vangphaen',
  title: 'Ambassador of the Kingdom of Thailand to the United Arab Emirates',
  greeting: 'Dear WeThink,',
  body: [
    'On behalf of the Royal Thai Embassy in Abu Dhabi, I wish to express our sincerest appreciation for your generous support of “Marhaba Thailand: Creating Your Own Thai Experience,” held on 11–12 September 2026, at Reem Mall, Abu Dhabi.',
    'Over the two days, the event welcomed more than 10,000 visitors, offering all a vibrant glimpse into Thailand’s culture, traditions and hospitality. Your kind support helped make this memorable experience possible, bringing people closer to Thailand while celebrating the enduring friendship between Thailand and the United Arab Emirates. We hope it will inspire many to discover Thailand first-hand and experience its rich heritage and warm hospitality.',
    'Please accept my warmest thanks for being part of this memorable occasion. Your partnership has helped us share the spirit of Thailand with the people of the UAE, and I very much look forward to our continued cooperation in the future.',
  ],
  signOff: 'Sincerely,',
  signature: ['(Bolbongse Vangphaen)', 'Ambassador'],
}

/** One sentence for Home and a different one for Work, both word for word.
    (The \\u00A0 only keeps the country's name on one line.) */
export const QUOTES = {
  home: 'Your partnership has helped us share the spirit of Thailand with the people of the UAE, and I very much look forward to our continued cooperation in the future.',
  work: 'Your kind support helped make this memorable experience possible, bringing people closer to Thailand while celebrating the enduring friendship between Thailand and the United\u00A0Arab\u00A0Emirates.',
}

export const POSTS = {
  /** the Embassy's own film, so it plays in Instagram's player under their name */
  film: 'https://www.instagram.com/reel/DdKP0Rvx_p6/',
  winners: 'https://www.instagram.com/p/DdcO5u9EQ50/',
  aiEverything: 'https://www.instagram.com/reel/DeKg101twWO/',
  womensDay: 'https://www.instagram.com/reel/DckyoHhtBR0/',
}

export const PRESS = {
  outlet: 'Gulf Today',
  date: '30 August 2026',
  headline: 'Thai silk industry featured in Marhaba Thailand',
  url: 'https://www.gulftoday.ae/news/2026/08/30/thai-silk-industry-featured-in-marhaba-thailand',
}
