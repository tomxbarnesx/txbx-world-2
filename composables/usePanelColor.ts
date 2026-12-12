const PANEL_COLORS = [
  "#fff",
  "#efb9b9",
  "#ff9f02",
  "#a5cf74",
  "#b7b7b7",
  "#17466b",
];

const pick = (exclude?: string) => {
  const options = PANEL_COLORS.filter((c) => c !== exclude);
  return options[Math.floor(Math.random() * options.length)];
};

export const usePanelColor = () => {
  const panelColor = useState("panelColor", () => PANEL_COLORS[0]);
  const reroll = () => {
    panelColor.value = pick(panelColor.value);
  };
  return { panelColor, reroll };
};
