# Poem → Hydra: next steps

Current state: poem text is parsed for color words (`utils/poemFeatures.ts`), mapped to tints (`utils/hydraParams.ts`), and applied in `components/HydraCanvas.vue` (0.3s fade, cycles every 4s when multiple colors, grayscale when none).

1. **Look at it in the browser and tune.** Adjust `TINTS` in `utils/hydraParams.ts`. Pure-color multipliers on a grayscale image can look heavy.
2. **Decide the full set of parameters.** Mood (dark/grim vs joyful), maybe intensity, speed and how chaotic it is. For each, decide what the poem gives us (a score, a category, a count) and what it does on screen.
3. **Mood words.** Add a `mood` field to each word's entry in the word list (`WordFeatures` in `utils/poemFeatures.ts`). Either write it by hand or start from AFINN-165 (MIT licence), with your own entries taking priority. The NRC lexicons fit "nightmarish" better but are only free for research or non-commercial use. Then map mood in `toHydraParams`, e.g. to brightness, contrast or how much feedback the sketch has.
4. **Bigger changes for strong moods.** If "nightmarish" should change the shape of the visuals and not just shift values, the sketch needs either several sketches it switches between or parameters that blend between looks. Settle that once the parameters are decided.
5. **Later.**
   - Negation ("not red").
   - Weighting words by how often they appear.
   - Running the analysis once when a poem is saved instead of on every page load.

## Known issues
- Words like "sun", "sea", "fire" and "rose" can tint wrongly when they aren't about color.
- A word split by formatting partway through (`<em>re</em>d`) is read as two words.
