type FactionInfo = { name: string; total: number };
type FactionData = Record<string, Record<string, FactionInfo>>;

// Data for each game version and its factions
const factionData: FactionData = {
  witcher: {
    neutral: { name: "Neutral", total: 26 },
    special: { name: "Special", total: 18 },
    faction1: { name: "Northern Realms", total: 123 },
    faction2: { name: "Nilfgaard", total: 85 },
    faction3: { name: "Scoia'tael", total: 82 },
    faction4: { name: "Monsters", total: 110 },
    faction5: { name: "Skellige", total: 85 },
  },
  got: {
    neutral: { name: "Neutral", total: 48 },
    special: { name: "Special", total: 18 },
    faction1: { name: "House Targaryen", total: 93 },
    faction2: { name: "Black Loyalists", total: 118 },
    faction3: { name: "Green Loyalists", total: 106 },
    faction4: { name: "Beyond the Wall", total: 81 },
    faction5: { name: "Sons of Essos", total: 82 },
  },
  lotr: {
    neutral: { name: "Neutral", total: 19 },
    special: { name: "Special", total: 16 },
    faction1: { name: "Kingdoms of Men", total: 104 },
    faction2: { name: "Dwarves & Elves", total: 100 },
    faction3: { name: "Servants of Evil", total: 103 },
    faction4: { name: "N/A", total: 0 },
    faction5: { name: "N/A", total: 0 },
  },
  e33: {
    neutral: { name: "Neutral", total: 141 },
    special: { name: "Special", total: 20 },
    faction1: { name: "N/A", total: 0 },
    faction2: { name: "N/A", total: 0 },
    faction3: { name: "N/A", total: 0 },
    faction4: { name: "N/A", total: 0 },
    faction5: { name: "N/A", total: 0 },
  },
  tes: {
    neutral: { name: "Neutral", total: 25 },
    special: { name: "Special", total: 18 },
    faction1: { name: "Empire of Cyrodiil", total: 99 },
    faction2: { name: "Guilds of Tamriel", total: 96 },
    faction3: { name: "Nations of Nirn", total: 113 },
    faction4: { name: "Realms of Oblivion", total: 101 },
    faction5: { name: "Houses of Morrowind", total: 107 },
  },
};

// Returns the faction name and total cards for a given game version and faction
export function getFactionHeader(gameVersion: string, factionKey: string): string {
  const gameFactions = factionData[gameVersion];
  const faction = gameFactions[factionKey];

  if (!gameFactions || !faction) return "N/A (0)";

  return `${faction.name} (${faction.total})`;
}

// Returns the total number of cards for a given game version
export function getTotalCards(gameVersion: string): number {
  const factions = factionData[gameVersion];
  return Object.values(factions).reduce((sum, f) => sum + f.total, 0);
}

// Returns the total number of challenges for a given game version
export function getTotalChallenges(gameVersion: string): number {
  switch (gameVersion) {
    case "witcher":
      return 80;
    case "got":
      return 60;
    case "lotr":
      return 62;
    case "e33":
      return 57;
    case "tes":
      return 57;
    default:
      return 0;
  }
}
// Returns a colour for each game version
export const theme: Record<string, string> = {
  witcher: "#f5c022",
  got: "#969696",
  lotr: "#ffb21a",
  e33: "#d4b993",
  tes: "#c88a60",
};
