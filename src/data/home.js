// The three indexes on Home. All numbers are sample data.
export const INDEXES = ['General', 'Leak', 'Defacement'];

export const HOME = {
  General: {
    total: '4,218,604', day: '+0.1%', week: '+0.7%',
    top: [['Languages', '94%'], ['Countries', '57%'], ['Organizations', '35%']],
    tagged: [
      { name: 'Languages tagged', share: '94%', docs: '3,966,488', change: '+0.1% day, +0.7% week', icon: 'languages' },
      { name: 'Countries tagged', share: '57%', docs: '2,404,604', change: '+0.1% day, +0.7% week', icon: 'flag' },
      { name: 'Organizations tagged', share: '35%', docs: '1,476,511', change: '+0.1% day, +0.6% week', icon: 'building' },
    ],
    counts: [
      { name: 'Indexed URLs', value: '6,802,337', change: '+0.1% day, +0.9% week', icon: 'link' },
      { name: 'Known domains', value: '91,480', change: '+0.1% day, +0.6% week', icon: 'globe' },
      { name: 'Updated 5 days ago', value: '18,206', change: '+5.4% day, −5.8% week', icon: 'calendar' },
      { name: 'Updated 9 days ago', value: '31,775', change: '−0.6% day, +9.1% week', icon: 'calendar' },
    ],
    facts: [['Most recent', '24 Dec 2026'], ['Oldest update', '2 Mar 2023'], ['Common type', 'Forums'], ['Average score', '0.62']],
  },
  Leak: {
    total: '286,917', day: '+0.1%', week: '+0.6%',
    top: [['Countries', '84%']],
    tagged: [{ name: 'Countries tagged', share: '84%', docs: '241,010', change: '+0.1% day, +0.6% week', icon: 'flag' }],
    counts: [
      { name: 'Victim records', value: '274,338', change: '+0.1% day, +0.6% week', icon: 'file' },
      { name: 'Actor coverage', value: '412', change: '0% day, +0.7% week', icon: 'users' },
      { name: 'Updated 5 days ago', value: '1,048', change: '+6.7% day, −6.3% week', icon: 'calendar' },
      { name: 'Updated 9 days ago', value: '1,913', change: '−0.6% day, +8.4% week', icon: 'calendar' },
    ],
    facts: [['Most recent', '24 Dec 2026'], ['Oldest update', '19 Aug 2022']],
  },
  Defacement: {
    total: '1,093,275', day: '+0.1%', week: '+0.9%',
    top: [['Top team', 'NightDock'], ['Top actor', 'v0ltq']],
    tagged: [],
    counts: [{ name: 'Updated 5 days ago', value: '7,402', change: '+4.4% day, −2.7% week', icon: 'calendar' }],
    facts: [],
  },
};

// The Home designs the client can choose from. `bar` colours the phone's status bar.
export const DEFAULT_HOME = 'P';
export const VARIANTS = [
  { id: 'I', name: 'Map cards you swipe', note: 'One card for each index. Swipe sideways to change.', bar: '#FFFFFF' },
  { id: 'J', name: 'Stacked cards', note: 'Three cards in a pile. Tap one to bring it forward.', bar: '#FFFFFF' },
  { id: 'K', name: 'Map behind, list in front', note: 'A big light map, and the list slides over it.', bar: '#E7EEF8' },
  { id: 'P', name: 'Dark ocean', note: 'Same as K, with a dark ocean and light land.', bar: '#0E1A2E' },
  { id: 'N', name: 'Night map', note: 'Dark map on top, search bar on its edge.', bar: '#0E1A2E' },
  { id: 'O', name: 'A hand of cards', note: 'Cards fanned out. Tap one to bring it forward.', bar: '#FFFFFF' },
  { id: 'Mix', name: 'Map and stacked cards', note: 'The map from K with the cards from J.', bar: '#E7EEF8' },
];

// The card designs for the modules, IOC and search results.
export const DEFAULT_CARDS = '2';
export const CARD_DESIGNS = [
  { id: '1', name: 'Plain list', note: 'Date on the left, thin lines between records.' },
  { id: '2', name: 'White boxes', note: 'Each record is its own box on a grey page.' },
  { id: '3', name: 'Short rows', note: 'Two lines each, so many more fit on the screen.' },
  { id: '4', name: 'Solid colour', note: 'Like the cards on Home. The colour shows status or risk.' },
];
