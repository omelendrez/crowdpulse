export type CharacterKind = 'team' | 'player';

export function getCharacterKind(imageUrl: string): CharacterKind {
  return imageUrl.includes('/images/teams/') ? 'team' : 'player';
}

// slug → country flag emoji
export const TEAM_FLAGS: Record<string, string> = {
  // CONMEBOL
  argentina: '🇦🇷',
  brazil: '🇧🇷',
  colombia: '🇨🇴',
  uruguay: '🇺🇾',
  ecuador: '🇪🇨',
  venezuela: '🇻🇪',
  chile: '🇨🇱',
  // UEFA
  france: '🇫🇷',
  england: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  spain: '🇪🇸',
  germany: '🇩🇪',
  portugal: '🇵🇹',
  netherlands: '🇳🇱',
  italy: '🇮🇹',
  croatia: '🇭🇷',
  belgium: '🇧🇪',
  switzerland: '🇨🇭',
  denmark: '🇩🇰',
  austria: '🇦🇹',
  turkey: '🇹🇷',
  serbia: '🇷🇸',
  poland: '🇵🇱',
  'czech-republic': '🇨🇿',
  // CONCACAF
  usa: '🇺🇸',
  canada: '🇨🇦',
  mexico: '🇲🇽',
  'costa-rica': '🇨🇷',
  panama: '🇵🇦',
  honduras: '🇭🇳',
  // CAF
  morocco: '🇲🇦',
  senegal: '🇸🇳',
  nigeria: '🇳🇬',
  cameroon: '🇨🇲',
  egypt: '🇪🇬',
  algeria: '🇩🇿',
  tunisia: '🇹🇳',
  'ivory-coast': '🇨🇮',
  'south-africa': '🇿🇦',
  // AFC
  japan: '🇯🇵',
  'south-korea': '🇰🇷',
  'saudi-arabia': '🇸🇦',
  australia: '🇦🇺',
  iran: '🇮🇷',
  qatar: '🇶🇦',
  jordan: '🇯🇴',
  uzbekistan: '🇺🇿',
  // OFC
  'new-zealand': '🇳🇿',
  // Interconfederal
  indonesia: '🇮🇩',
};

// player slug → country flag
export const PLAYER_FLAGS: Record<string, string> = {
  // Argentina
  messi: '🇦🇷',
  'julian-alvarez': '🇦🇷',
  'enzo-fernandez': '🇦🇷',
  garnacho: '🇦🇷',
  // Brazil
  'vinicius-jr': '🇧🇷',
  endrick: '🇧🇷',
  raphinha: '🇧🇷',
  neymar: '🇧🇷',
  // France
  mbappe: '🇫🇷',
  thuram: '🇫🇷',
  griezmann: '🇫🇷',
  // England
  bellingham: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  foden: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  saka: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  // Spain
  'lamine-yamal': '🇪🇸',
  pedri: '🇪🇸',
  rodri: '🇪🇸',
  // Germany
  wirtz: '🇩🇪',
  musiala: '🇩🇪',
  // Portugal
  'cristiano-ronaldo': '🇵🇹',
  'bruno-fernandes': '🇵🇹',
  'joao-felix': '🇵🇹',
  // Netherlands
  'van-dijk': '🇳🇱',
  gakpo: '🇳🇱',
  // Uruguay
  'darwin-nunez': '🇺🇾',
  valverde: '🇺🇾',
  // Africa
  osimhen: '🇳🇬',
  hakimi: '🇲🇦',
  // Asia
  son: '🇰🇷',
  kubo: '🇯🇵',
};

export function getCharacterEmoji(slug: string, imageUrl: string): string {
  const kind = getCharacterKind(imageUrl);
  if (kind === 'team') return TEAM_FLAGS[slug] ?? '🏳️';
  return PLAYER_FLAGS[slug] ?? '⚽';
}

export function getCountryFlag(slug: string): string | null {
  return PLAYER_FLAGS[slug] ?? null;
}
