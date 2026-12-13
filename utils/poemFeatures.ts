import nlp from "compromise";

export type ColorName =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "purple"
  | "pink";

// What a single word contributes. Add fields here (e.g. mood) as parameters grow.
type WordFeatures = { color?: ColorName };

export type PoemFeatures = {
  colors: ColorName[]; // unique, in order of first appearance
};

const COLOR_WORDS: Record<ColorName, string[]> = {
  red: ["red", "redden", "crimson", "scarlet", "ruby", "blood", "bloody", "cherry", "wine", "cardinal"],
  orange: ["orange", "amber", "rust", "flame", "fire", "ember", "copper", "tangerine", "sunset"],
  yellow: ["yellow", "gold", "golden", "lemon", "sun", "sunlight", "honey", "butter", "canary"],
  green: ["green", "emerald", "moss", "leaf", "grass", "forest", "jade", "olive", "lime", "fern"],
  blue: ["blue", "azure", "cobalt", "navy", "sapphire", "sky", "sea", "ocean", "cerulean"],
  purple: ["purple", "violet", "lavender", "lilac", "plum", "indigo", "amethyst", "mauve"],
  pink: ["pink", "blush", "rose", "magenta", "fuchsia", "salmon", "coral"],
};

// Lookup keyed by base word form.
const LEXICON: Record<string, WordFeatures> = {};
for (const [color, words] of Object.entries(COLOR_WORDS)) {
  for (const w of words) LEXICON[w] = { color: color as ColorName };
}

export function extractFeatures(html: string): PoemFeatures {
  // Space before each tag so "<p>red</p><p>It" doesn't become "redIt".
  const text =
    new DOMParser().parseFromString(html.replaceAll("<", " <"), "text/html").body
      .textContent ?? "";
  const doc = nlp(text);
  doc.compute("root"); // reds -> red, darkening -> darken, skies -> sky

  const colors = new Set<ColorName>();
  for (const sentence of doc.json()) {
    for (const term of sentence.terms) {
      const hit = LEXICON[term.root] ?? LEXICON[term.normal];
      if (hit?.color) colors.add(hit.color);
    }
  }
  return { colors: [...colors] };
}
