'use strict';

// ===== TEAM DATA =====
const TEAMS = {
  bananas: {
    id: 'bananas', name: 'Savannah Bananas', short: 'Bananas', abbr: 'SB',
    logo: 'images/logo-bananas.png',
    primary: '#F5C518', secondary: '#006D3B', textColor: '#002868', labelColor: '#F5C518',
    announcer: 'Biko Skalla',
    commentary: {
      single:    ['{nick} threads it through the left side!', '{last} with a clean single up the middle!', '{nick} lasers one into right field!'],
      double:    ['{nick} sends it to the gap — two bases!', '{last} absolutely crushes one down the line!', '{nick} scorches a shot to left-center!'],
      triple:    ['{last} is flying — going for three!', '{nick} with pure speed, rounding second!'],
      hr:        ['GONE! WAY GONE! {nick} goes bar none!', '{last} launches one into the Banana Republic!'],
      strikeout: ["Caught lookin'! {last} watches strike three!", '{last} swings through that one — strike three!'],
      trick:     ["Here comes the Bananas' brand of baseball!", "You won't see this in the big leagues!"],
      steal:     ['{last} is going! {first} is FAST!', "They're not even throwing — {last} is safe!"]
    },
    roster: [
      { num:  1, name: 'Bill LeRoy',        nick: null,       pos: 'C',  bats: null, throws: null, twitter: null },
      { num:  2, name: 'Reese Alexiades',   nick: 'Superman', pos: 'RF', bats: null, throws: null, twitter: null },
      { num:  4, name: 'KJ Jackson',        nick: 'KJ',       pos: 'UT', bats: null, throws: null, twitter: null },
      { num:  5, name: 'DR Meadows',        nick: null,       pos: 'CF', bats: null, throws: null, twitter: null },
      { num:  6, name: 'Ryan Cox',          nick: null,       pos: 'SS', bats: null, throws: null, twitter: null },
      { num:  7, name: 'Ty Jackson',        nick: null,       pos: 'LF', bats: null, throws: null, twitter: null },
      { num:  8, name: 'Jackson Olson',     nick: null,       pos: '2B', bats: null, throws: null, twitter: null },
      { num:  9, name: 'Max Jung-Goldberg', nick: null,       pos: 'UT', bats: null, throws: null, twitter: null },
      { num: 10, name: 'Alex Ziegler',      nick: 'Ziggy',    pos: '1B', bats: null, throws: null, twitter: null }
    ],
    pitchers: [
      { num: 11, name: 'Austin Drury',     nick: null,     pos: 'LHP', role: 'SP',  throws: 'L' },
      { num: 12, name: 'Kyle Luigs',       nick: null,     pos: 'RHP', role: 'SP',  throws: 'R' },
      { num: 13, name: 'Bryce Stober',     nick: null,     pos: 'RHP', role: 'MRP', throws: 'R' },
      { num: 14, name: 'Dakota Albritton', nick: 'Stilts', pos: 'RHP', role: 'CL',  throws: 'R' }
    ]
  },
  animals: {
    id: 'animals', name: 'Party Animals', short: 'Party Animals', abbr: 'PA',
    logo: 'images/logo-party-animals.png',
    primary: '#E91E8C', secondary: '#111111', textColor: '#ffffff', labelColor: '#E91E8C',
    announcer: 'Drake Toll',
    commentary: {
      single:    ['{nick} sneaks one through the right side!', '{last} with a line shot up the middle!'],
      double:    ['{nick} with a shot to the gap — two bases!', '{last} absolutely rips one down the line!'],
      triple:    ['{nick} is digging — going for THREE!', '{last} rounds second, heading for third!'],
      hr:        ['LONG GONE! {nick} — Animals party tonight!', '{last} launches one deep into the night!'],
      strikeout: ["Sat {last} down! Party's over for that at-bat!", '{last} whiffs it — strike three!'],
      trick:     ['The Animals love to put on a show!', 'They made that look easy!'],
      steal:     ['{nick} swipes first base!', "{last} going — and {first}'s IN!"]
    },
    roster: [
      { num: 1, name: 'Tanner Thomas', nick: null, pos: 'C',  bats: null, throws: null, twitter: null },
      { num: 2, name: 'Jason Swan',    nick: null, pos: 'RF', bats: null, throws: null, twitter: null },
      { num: 3, name: 'Andy Cosgrove', nick: null, pos: '1B', bats: null, throws: null, twitter: null },
      { num: 4, name: 'Chase Achuff',  nick: null, pos: '2B', bats: null, throws: null, twitter: null },
      { num: 5, name: 'Noah Fisher',   nick: null, pos: 'CF', bats: null, throws: null, twitter: null },
      { num: 6, name: 'Bret Helton',   nick: null, pos: 'SS', bats: null, throws: null, twitter: null },
      { num: 7, name: 'Brady Kais',    nick: null, pos: 'LF', bats: null, throws: null, twitter: null },
      { num: 8, name: 'Jake Lialios',  nick: null, pos: '3B', bats: null, throws: null, twitter: null },
      { num: 9, name: 'T.J. Reeves',   nick: null, pos: 'DH', bats: null, throws: null, twitter: null }
    ],
    pitchers: [
      { num: 10, name: 'Marcus Webb',  nick: null, pos: 'RHP', role: 'SP',  throws: 'R' },
      { num: 11, name: 'Derek Payne',  nick: null, pos: 'LHP', role: 'SP',  throws: 'L' },
      { num: 12, name: 'Chris Flores', nick: null, pos: 'RHP', role: 'MRP', throws: 'R' },
      { num: 13, name: 'Jordan Hart',  nick: null, pos: 'RHP', role: 'CL',  throws: 'R' }
    ]
  },
  firefighters: {
    id: 'firefighters', name: 'Firefighters', short: 'Firefighters', abbr: 'FF',
    logo: 'images/logo-firefighters.png',
    primary: '#C41230', secondary: '#2D2D2D', textColor: '#ffffff', labelColor: '#C41230',
    announcer: 'Zach Staton',
    commentary: {
      single:    ['{nick} ignites it up the middle!', '{last} with a clutch single into right!'],
      double:    ['{nick} sends it to the gap!', '{last} scorches one down the line — two bases!'],
      triple:    ['{last} is gone — all the way to third!', '{nick} motoring around second, heading for three!'],
      hr:        ['FIRE IN THE STANDS! {nick} goes deep!', '{last} obliterates that pitch — GONE!'],
      strikeout: ['Hosed {last}! Strike three!', '{last} gets burned — swing and a miss!'],
      trick:     ['The Firefighters put out that rally!', 'Spectacular play — just spectacular!'],
      steal:     ['{nick} steals first!', '{last} going — safe at first!']
    },
    roster: [
      { num: 1, name: 'Lamar Sparks',   nick: null, pos: 'CF', bats: null, throws: null, twitter: null },
      { num: 2, name: 'Caden Green',    nick: null, pos: 'RF', bats: null, throws: null, twitter: null },
      { num: 3, name: 'Eric Jones Jr.', nick: 'EJ', pos: 'SS', bats: null, throws: null, twitter: null },
      { num: 4, name: 'Liam Spence',    nick: null, pos: '2B', bats: null, throws: null, twitter: null },
      { num: 5, name: 'Austin Temple',  nick: null, pos: '1B', bats: null, throws: null, twitter: null },
      { num: 6, name: 'Zack Phillips',  nick: null, pos: 'LF', bats: null, throws: null, twitter: null },
      { num: 7, name: "Ga'von Wray",    nick: null, pos: '3B', bats: null, throws: null, twitter: null },
      { num: 8, name: 'Blake Morgan',   nick: null, pos: 'C',  bats: null, throws: null, twitter: null },
      { num: 9, name: 'Mason Maxwell',  nick: null, pos: 'DH', bats: null, throws: null, twitter: null }
    ],
    pitchers: [
      { num: 10, name: 'Tyler Holt',   nick: null, pos: 'RHP', role: 'SP',  throws: 'R' },
      { num: 11, name: 'Devon Marsh',  nick: null, pos: 'LHP', role: 'SP',  throws: 'L' },
      { num: 12, name: 'Aaron Willis', nick: null, pos: 'RHP', role: 'MRP', throws: 'R' },
      { num: 13, name: 'Cole Barnett', nick: null, pos: 'RHP', role: 'CL',  throws: 'R' }
    ]
  },
  tailgaters: {
    id: 'tailgaters', name: 'Texas Tailgaters', short: 'Tailgaters', abbr: 'TT',
    logo: 'images/logo-texas-tailgaters.png',
    primary: '#111f4a', secondary: '#c10625', textColor: '#e8c422', labelColor: '#e8c422',
    announcer: 'Brett Loftis',
    commentary: {
      single:    ['{nick} with a slap hit to left!', '{last} sneaks one through the right side!'],
      double:    ['{nick} hammers one into the gap!', '{last} with a rocket down the line — two bases!'],
      triple:    ['{nick} is charging — going for THREE!', '{last} is flying around the bases!'],
      hr:        ['DEEP IN THE HEART OF TEXAS! {nick} gone!', '{last} parks it in the lone star night!'],
      strikeout: ["Tail's on that one — {last} goes down swinging!", '{last} sat right down — strike three!', 'Thank you! Thank you! Thank you! Goodbye!'],
      trick:     ['Texas-sized trick play!', 'Only in the BBCL, folks!'],
      steal:     ['{nick} steals first!', '{last} sneaks down — safe at first!']
    },
    roster: [
      { num: 1, name: 'Mac Danford',       nick: null,      pos: 'C',  bats: null, throws: null, twitter: null },
      { num: 2, name: 'Christian Davis',   nick: null,      pos: 'RF', bats: null, throws: null, twitter: null },
      { num: 3, name: 'Kyle Martin',       nick: 'K-Mart',  pos: '1B', bats: null, throws: null, twitter: null },
      { num: 4, name: 'Jose Gonzalez Jr.', nick: 'JG',      pos: '2B', bats: null, throws: null, twitter: null },
      { num: 5, name: 'Jorden Hussein',    nick: 'Captain', pos: 'CF', bats: null, throws: null, twitter: null },
      { num: 6, name: 'Jonathan Hughes',   nick: null,      pos: 'SS', bats: null, throws: null, twitter: null },
      { num: 7, name: 'Tyler Rigot',       nick: null,      pos: 'LF', bats: null, throws: null, twitter: null },
      { num: 8, name: 'Taj Porter',        nick: null,      pos: '3B', bats: null, throws: null, twitter: null },
      { num: 9, name: 'Zach Watson',       nick: 'Wats',    pos: 'DH', bats: null, throws: null, twitter: null }
    ],
    pitchers: [
      { num: 17, name: 'Brett Sanchez', nick: null, pos: 'RHP', role: 'SP',  throws: 'R' },
      { num: 11, name: 'Kevin Moss',    nick: null, pos: 'LHP', role: 'SP',  throws: 'L' },
      { num: 12, name: 'Luke Ferris',   nick: null, pos: 'RHP', role: 'MRP', throws: 'R' },
      { num: 13, name: 'Cody Nash',     nick: null, pos: 'RHP', role: 'CL',  throws: 'R' }
    ]
  },
  coconuts: {
    id: 'coconuts', name: 'Loco Beach Coconuts', short: 'Coconuts', abbr: 'LBC',
    logo: 'images/logo-loco-beach-coconuts.png',
    primary: '#00BCD4', secondary: '#FF7A00', textColor: '#ffffff', labelColor: '#00BCD4',
    announcer: 'Sam Reyes',
    commentary: {
      single:    ['{nick} with a sharp single!', '{last} lines one through the right side!'],
      double:    ['{nick} goes to the gap — two bases!', '{last} with a rope down the line!'],
      triple:    ['{last} is going to third — safe!', '{nick} flying around the bases!'],
      hr:        ['LOCO! LOCO! {nick} is GONE!', '{last} absolutely crushes one — see ya!'],
      strikeout: ['Coconuts shut {last} down!', '{last} goes down looking — strike three!'],
      trick:     ['Coconuts are absolutely loco with this one!', 'Beach vibes, big play!'],
      steal:     ['{nick} sneaks to first!', '{last} steals it — safe!']
    },
    roster: [
      { num: 1, name: 'Peyton Chatagnier', nick: null, pos: '2B', bats: null, throws: null, twitter: null },
      { num: 2, name: 'Brett Carson',      nick: null, pos: 'RF', bats: null, throws: null, twitter: null },
      { num: 3, name: 'Jordan Brewer',     nick: null, pos: 'CF', bats: null, throws: null, twitter: null },
      { num: 4, name: 'Tanner Allen',      nick: null, pos: '1B', bats: null, throws: null, twitter: null },
      { num: 5, name: 'Erik Ostberg',      nick: null, pos: 'C',  bats: null, throws: null, twitter: null },
      { num: 6, name: 'Will Ethridge',     nick: null, pos: 'SS', bats: null, throws: null, twitter: null },
      { num: 7, name: 'Zach Smith',        nick: null, pos: 'LF', bats: null, throws: null, twitter: null },
      { num: 8, name: 'Gideon Antle',      nick: null, pos: '3B', bats: null, throws: null, twitter: null },
      { num: 9, name: 'Keegan James',      nick: null, pos: 'DH', bats: null, throws: null, twitter: null }
    ],
    pitchers: [
      { num: 10, name: 'Marco Vega',  nick: null, pos: 'RHP', role: 'SP',  throws: 'R' },
      { num: 11, name: 'Nate Olsen',  nick: null, pos: 'LHP', role: 'SP',  throws: 'L' },
      { num: 12, name: 'Josh Decker', nick: null, pos: 'RHP', role: 'MRP', throws: 'R' },
      { num: 13, name: 'Remy Stone',  nick: null, pos: 'RHP', role: 'CL',  throws: 'R' }
    ]
  },
  clowns: {
    id: 'clowns', name: 'Indianapolis Clowns', short: 'Clowns', abbr: 'IC',
    logo: 'images/logo-indianapolis-clowns.png',
    primary: '#4A0082', secondary: '#FFB81C', textColor: '#ffffff', labelColor: '#FFB81C',
    announcer: 'Tommy Vee',
    commentary: {
      single:    ['{nick} with a clean single!', '{last} sneaks one through the infield!'],
      double:    ['{nick} absolutely scorches one to the gap!', '{last} drives it down the line — two bases!'],
      triple:    ['{nick} is going — THREE BASES!', '{last} rounds second — going for three!'],
      hr:        ['THE CLOWNS ARE COMING TO TOWN! {nick} GONE!', '{last} launches one to the moon!'],
      strikeout: ['Clowns clown on {last} — strike three!', "{last} whiffs — show's over!"],
      trick:     ['The Clowns make the impossible look routine!', 'Absolute circus play — and it works!'],
      steal:     ['{nick} steals first!', '{last} going — safe at first!']
    },
    roster: [
      { num: 1, name: 'Jackie Bradley Jr.', nick: 'JBJ', pos: 'CF', bats: null, throws: null, twitter: null },
      { num: 2, name: 'Joe Gray Jr.',        nick: null,  pos: 'RF', bats: null, throws: null, twitter: null },
      { num: 3, name: 'Chris Burgess',       nick: null,  pos: '1B', bats: null, throws: null, twitter: null },
      { num: 4, name: 'Niko Hulsizer',       nick: null,  pos: 'LF', bats: null, throws: null, twitter: null },
      { num: 5, name: 'Correlle Prime',      nick: null,  pos: 'SS', bats: null, throws: null, twitter: null },
      { num: 6, name: 'Gage Voorhees',       nick: null,  pos: '2B', bats: null, throws: null, twitter: null },
      { num: 7, name: 'Vinny Santarsiero',   nick: null,  pos: '3B', bats: null, throws: null, twitter: null },
      { num: 8, name: 'Clark Gilmore',       nick: null,  pos: 'C',  bats: null, throws: null, twitter: null },
      { num: 9, name: 'Kirkland Banks',      nick: null,  pos: 'DH', bats: null, throws: null, twitter: null }
    ],
    pitchers: [
      { num: 10, name: 'Dario Cruz',  nick: null, pos: 'RHP', role: 'SP',  throws: 'R' },
      { num: 11, name: 'Sam Wills',   nick: null, pos: 'LHP', role: 'SP',  throws: 'L' },
      { num: 12, name: 'Pete Dawson', nick: null, pos: 'RHP', role: 'MRP', throws: 'R' },
      { num: 13, name: 'Vic Lane',    nick: null, pos: 'RHP', role: 'CL',  throws: 'R' }
    ]
  }
};


// ===== TRICK PLAYS CATALOG =====
const TRICK_PLAYS = [
  { id: 'backflip',      name: 'Backflip Catch',        emoji: '🤸', desc: 'Full backflip into the catch',          diff: 3, minRoll: 4 },
  { id: 'cartwheel',     name: 'Cartwheel Catch',        emoji: '🤸', desc: 'Cartwheel then snag the ball',          diff: 3, minRoll: 4 },
  { id: 'barehand',      name: 'Barehand Grab',          emoji: '✋', desc: 'No glove, pure hands',                  diff: 3, minRoll: 4 },
  { id: 'tornado',       name: 'Tornado Catch',          emoji: '🌀', desc: '360° spin into the catch',              diff: 3, minRoll: 4 },
  { id: 'underleg_c',    name: 'Under-the-Leg Catch',   emoji: '🦵', desc: 'Reaches between own legs',              diff: 3, minRoll: 4 },
  { id: 'underleg_t',    name: 'Under-the-Leg Throw',   emoji: '🦵', desc: 'Rifled it between the legs',            diff: 2, minRoll: 3 },
  { id: 'behind_back',   name: 'Behind-the-Back Catch', emoji: '🫲', desc: 'Blind grab behind the back',            diff: 2, minRoll: 3 },
  { id: 'tip_drill',     name: 'Tip Drill',              emoji: '👆', desc: 'Tips to a teammate for the out',        diff: 2, minRoll: 3 },
  { id: 'bounce_throw',  name: 'Bounce Throw',           emoji: '⚡', desc: 'One-hop rocket to first',              diff: 2, minRoll: 3 },
  { id: 'pirouette',     name: 'Pirouette Throw',        emoji: '💫', desc: 'Spins gracefully then fires',           diff: 2, minRoll: 3 },
  { id: 'double_team',   name: 'Double-Team Catch',      emoji: '🤝', desc: 'Two fielders coordinate the snag',      diff: 2, minRoll: 3 },
  { id: 'wall_bounce',   name: 'Wall-Bounce Catch',      emoji: '🏟️', desc: 'Caroms off the wall into the glove',   diff: 3, minRoll: 4 },
  { id: 'hat_catch',     name: 'Hat Catch',              emoji: '🎩', desc: 'Snatches it in his own hat',            diff: 3, minRoll: 4 },
  { id: 'jersey_catch',  name: 'Jersey Catch',           emoji: '👕', desc: 'Ball disappears into the jersey pouch', diff: 4, minRoll: 5 },
  { id: 'bat_flip',      name: 'Bat Flip Relay',         emoji: '🏏', desc: 'Flips the bat, relays to first',        diff: 4, minRoll: 5 },
  { id: 'fan_handoff',   name: 'Fan Hand-Off',           emoji: '🙌', desc: 'Tags a fan\'s hand and comes back',    diff: 1, minRoll: 2 },
  { id: 'sit_down',      name: 'Sit-Down Catch',         emoji: '🪑', desc: 'Grabs a chair mid-play',               diff: 3, minRoll: 4 },
];


// ===== PITCH ZONES =====
const STRIKE_ZONES = ['HI','HM','HO','MI','MM','MO','LI','LM','LO'];
const BALL_ZONES   = ['BI','BO'];
const ALL_ZONES    = [...STRIKE_ZONES, ...BALL_ZONES];

const ZONE_ADJACENT = {
  HI:['HM','MI','BI'], HM:['HI','HO','MM'], HO:['HM','MO','BO'],
  MI:['HI','LI','MM','BI'], MM:['HM','MI','MO','LM'], MO:['HO','MM','LO','BO'],
  LI:['MI','LM','BI'], LM:['LI','LO','MM'], LO:['LM','MO','BO'],
  BI:['HI','MI','LI'], BO:['HO','MO','LO'],
};

function zoneDistance(z1, z2) {
  if (z1 === z2) return 0;
  if (ZONE_ADJACENT[z1] && ZONE_ADJACENT[z1].includes(z2)) return 1;
  return 2;
}

function randomAdjacentZone(zone) {
  const adj = ZONE_ADJACENT[zone] || STRIKE_ZONES;
  return adj[Math.floor(Math.random() * adj.length)];
}

function randomStrikeZone() { return STRIKE_ZONES[Math.floor(Math.random() * 9)]; }

// Zone height prefix: H=high, M=mid, L=low
function zoneHeight(z) { return z[0]; } // 'H','M','L','B'

// ===== BASE COORDINATES =====
const BASES = {
  home:   { x: 160, y: 260 },
  first:  { x: 249, y: 171 },
  second: { x: 160, y: 82  },
  third:  { x: 71,  y: 171 }
};

// ===== STATE =====
let S = null;
let _phase = 'idle';

function newState(awayId, homeId, mode, pitchMode) {
  return {
    awayId, homeId, mode,
    pitchMode: pitchMode || 'quick', // 'quick' | 'pro'
    inning: 1,
    half: 'top',
    outs: 0,
    runners: [false, false, false],
    runsThisHalf: { away: 0, home: 0 },
    innings: [],
    points: { away: 0, home: 0 },
    trickTokens: { away: 0, home: 0 },
    goldenUsed: { away: false, home: false },
    fielderUsed: { away: false, home: false },
    fielderActive: { away: false, home: false },
    batterIdx: { away: 0, home: 0 },
    pitcherIdx: { away: 0, home: 0 },  // index into team.pitchers
    stealAvail: false,
    count: { balls: 0, strikes: 0 }, // pro mode at-bat count
    pitchNum: 0, // pitch number in current at-bat
    showdownRounds: [],
    winner: null
  };
}

function saveState() { localStorage.setItem('bball_state', JSON.stringify(S)); }
function loadState() { const r = localStorage.getItem('bball_state'); return r ? JSON.parse(r) : null; }
function clearState() { localStorage.removeItem('bball_state'); }

// ===== HELPERS =====
function d6() { return Math.floor(Math.random() * 6) + 1; }
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function outcomeLabel(dist, roll, isBallZone) {
  if (isBallZone) return roll <= 4 ? 'STRIKEOUT!' : 'FOUL BALL!';
  if (dist === 0) {
    if (roll === 1) return 'FOUL BALL!';
    if (roll <= 3) return 'SINGLE!';
    if (roll === 4) return 'DOUBLE!';
    if (roll === 5) return 'TRIPLE!';
    return '🍌 BANANA BALL!';
  }
  if (dist === 1) {
    if (roll <= 2) return 'STRIKEOUT!';
    if (roll === 3) return '🎩 TRICK PLAY!';
    if (roll === 4) return 'FOUL BALL!';
    if (roll === 5) return 'SINGLE!';
    return 'DOUBLE!';
  }
  if (roll <= 2) return 'STRIKEOUT!';
  if (roll <= 4) return '🎩 TRICK PLAY!';
  if (roll === 5) return 'FOUL BALL!';
  return 'SINGLE!';
}
function battingTeam()  { return S.half === 'top' ? 'away' : 'home'; }
function fieldingTeam() { return S.half === 'top' ? 'home' : 'away'; }
function teamOf(side)   { return TEAMS[side === 'away' ? S.awayId : S.homeId]; }

function currentBatter() {
  const side = battingTeam();
  const team = teamOf(side);
  return team.roster[S.batterIdx[side] % team.roster.length];
}
function currentPitcher(side) {
  const t = teamOf(side);
  return t.pitchers[S.pitcherIdx[side] % t.pitchers.length];
}
function advanceBatterIdx() {
  const side = battingTeam();
  S.batterIdx[side] = (S.batterIdx[side] + 1) % 9;
  S.pitchNum = 0; // reset per-at-bat pitch counter for new batter
}

function isPlayerBatting() {
  if (S.mode === '2p') return true;
  return battingTeam() === 'away';
}
function isPlayerFielding() {
  if (S.mode === '2p') return true;
  return fieldingTeam() === 'away';
}
function isPlayerPitching() {
  if (S.mode === '2p') return true;
  return fieldingTeam() === 'away';
}

function commentary(side, type, player) {
  const team = teamOf(side);
  const c = team && team.commentary;
  if (!c || !c[type]) return '';
  const lines = c[type];
  const raw = lines[Math.floor(Math.random() * lines.length)];
  if (!player) return raw;
  const parts = player.name.trim().split(/\s+/);
  const first = parts[0];
  const last  = parts[parts.length - 1];
  const nick  = player.nick || last;
  return raw
    .replace(/\{nick\}/g, nick)
    .replace(/\{first\}/g, first)
    .replace(/\{last\}/g, last)
    .replace(/\{name\}/g, player.name);
}

// ===== RUNNER MANAGEMENT =====
function advanceRunners(bases, isBatter = true) {
  let runs = 0;
  const r = [...S.runners];
  const scored = [];
  let new1b = false, new2b = false, new3b = false;

  if (bases === 1) {
    if (r[2]) { runs++; scored.push('3b'); }
    new3b = r[1];
    new2b = r[0];
  } else if (bases === 2) {
    if (r[2]) { runs++; scored.push('3b'); }
    if (r[1]) { runs++; scored.push('2b'); }
    new3b = r[0];
  } else {
    if (r[2]) { runs++; scored.push('3b'); }
    if (r[1]) { runs++; scored.push('2b'); }
    if (r[0]) { runs++; scored.push('1b'); }
  }

  S.runners = [new1b, new2b, new3b];

  if (isBatter) {
    if (bases >= 4)     { runs++; scored.push('batter'); }
    else if (bases === 3) S.runners[2] = true;
    else if (bases === 2) S.runners[1] = true;
    else                  S.runners[0] = true;
  }

  const side = battingTeam();
  S.runsThisHalf[side] += runs;
  return { runs, scored };
}

function placeOnFirst() { S.runners[0] = true; }

// ===== TEAM COLORING =====
function setBattingTeamColor() {
  const side = battingTeam();
  const team = teamOf(side);
  if (!team) return;
  document.documentElement.style.setProperty('--tc-batting', team.primary);
  document.documentElement.style.setProperty('--tc-batting-text',
    team.textColor === '#ffffff' ? '#ffffff' : '#000000');
}

// ===== RENDERING =====
function renderAll() {
  renderHeader();
  renderScoreboard();
  renderRunners();
  renderMatchupBar();
  renderTeamLogos();
  setBattingTeamColor();
}

function renderHeader() {
  const caret = S.half === 'top' ? '▲' : '▼';
  document.getElementById('inning-display').textContent = `${caret} ${S.inning}`;
  for (let i = 0; i < 3; i++) {
    document.getElementById(`out-dot-${i}`).classList.toggle('active', i < S.outs);
  }
  // Pro mode count display
  const countEl = document.getElementById('count-display');
  if (countEl) {
    if (S.pitchMode === 'pro') {
      countEl.textContent = `${S.count.balls}-${S.count.strikes}`;
      countEl.classList.remove('hidden');
    } else {
      countEl.classList.add('hidden');
    }
  }
}

function renderScoreboard() {
  const sb = document.getElementById('scoreboard');

  const header = `<div class="sb-row">
    <div class="sb-header-cell sb-team-cell"></div>
    ${Array.from({length:9},(_,i)=>`<div class="sb-header-cell sb-cell${i+1===S.inning?' sb-inning-active':''}">${i+1}</div>`).join('')}
    <div class="sb-header-cell sb-cell">PTS</div>
    <div class="sb-header-cell sb-cell">TP</div>
  </div>`;

  function teamRow(side) {
    const team = teamOf(side);
    const prevRuns = S.innings.reduce((a,b) => a + (b[side+'Runs'] || 0), 0);
    const currentInningRuns = S.runsThisHalf[side] - prevRuns;
    const cells = Array.from({length:9},(_,i) => {
      const inn = i + 1;
      const inningData = S.innings[i];
      let val = '-', cls = 'sb-inning-cell';
      if (inningData) {
        const pts = inningData[side+'Pts'];
        val = pts;
        if (pts > 0) cls += ' won';
      } else if (inn === S.inning) {
        const isBatting = (S.half==='top' && side==='away') || (S.half==='bottom' && side==='home');
        val = isBatting ? currentInningRuns : '-';
        cls += ' sb-inning-active';
      }
      return `<div class="${cls} sb-cell">${val}</div>`;
    }).join('');

    const caret = (S.half==='top' && side==='away')||(S.half==='bottom' && side==='home') ? `<span class="sb-bat-caret">${S.half==='top'?'▲':'▼'}</span>` : '';
    return `<div class="sb-row">
      <div class="sb-team-cell">
        <img class="sb-team-logo" src="${team.logo}" alt="${team.abbr}">
        <span class="sb-team-name">${team.abbr}</span>${caret}
      </div>
      ${cells}
      <div class="sb-pts-cell sb-cell">${S.points[side]}</div>
      <div class="sb-tp-cell sb-cell">🎩${S.trickTokens[side]}</div>
    </div>`;
  }

  sb.innerHTML = header + teamRow('away') + teamRow('home');
}

function renderRunners() {
  const pos = ['1b','2b','3b'], bases = ['first','second','third'];
  S.runners.forEach((occ, i) => {
    const el = document.getElementById(`runner-${pos[i]}`);
    if (occ) {
      el.style.display = 'block';
      el.setAttribute('cx', BASES[bases[i]].x);
      el.setAttribute('cy', BASES[bases[i]].y);
    } else {
      el.style.display = 'none';
    }
  });
}

function renderMatchupBar() {
  const side = battingTeam();
  const fside = fieldingTeam();
  const batter = currentBatter();
  const pitcher = currentPitcher(fside);
  const battingData = teamOf(side);
  const fieldingData = teamOf(fside);
  const isPlayerBat = isPlayerBatting();
  const isPlayerPitch = isPlayerFielding();
  const isBatPhase = _phase === 'roll';

  // Fielding row
  const fieldingRow = document.getElementById('fielding-row');
  fieldingRow.style.setProperty('--row-accent', fieldingData.labelColor || fieldingData.primary);
  document.getElementById('matchup-fielding-logo').src = fieldingData.logo;
  document.getElementById('matchup-pitcher-name').textContent = pitcher ? pitcher.name : '—';
  document.getElementById('matchup-pitcher-sub').textContent = pitcher
    ? `#${pitcher.num} · ${pitcher.pos} · ${pitcher.role} · ${fieldingData.abbr}` : fieldingData.abbr;
  const fieldLabel = S.mode === '1p' && isPlayerPitch
    ? `⚾ ${fieldingData.abbr} — YOU`
    : `⚾ ${fieldingData.abbr}`;
  document.getElementById('matchup-fielding-label').textContent = fieldLabel;
  fieldingRow.classList.toggle('matchup-active', S.mode === '2p' || isPlayerPitch);

  // Batting row
  const battingRow = document.getElementById('batting-row');
  battingRow.style.setProperty('--row-accent', battingData.labelColor || battingData.primary);
  document.getElementById('matchup-batting-logo').src = battingData.logo;
  document.getElementById('matchup-batter-name').textContent = batter
    ? (batter.nick ? `${batter.name} "${batter.nick}"` : batter.name) : '—';
  document.getElementById('matchup-batter-sub').textContent = batter
    ? `#${batter.num} · ${batter.pos} · ${battingData.abbr}` : battingData.abbr;
  const batLabel = S.mode === '1p' && isPlayerBat
    ? `🏏 ${battingData.abbr} — YOU`
    : `🏏 ${battingData.abbr}`;
  document.getElementById('matchup-batting-label').textContent = batLabel;
  battingRow.classList.toggle('matchup-active', S.mode === '2p' || isPlayerBat);

  // Controls
  const pitchBtn = document.getElementById('btn-pitch');
  const rollBtn = document.getElementById('btn-roll');
  const stealBtn = document.getElementById('btn-steal');
  const goldenBtn = document.getElementById('btn-golden');
  const fielderBtn = document.getElementById('btn-fielder');

  pitchBtn.disabled = !isBatPhase || !isPlayerPitch;
  rollBtn.disabled = !isBatPhase || !isPlayerBat;
  rollBtn.querySelector('.roll-label').textContent = 'SWING';

  stealBtn.classList.toggle('hidden', !S.stealAvail || !isBatPhase || !isPlayerBat);
  goldenBtn.disabled = S.goldenUsed[side] || !isBatPhase || !isPlayerBat;
  fielderBtn.disabled = S.fielderUsed[fside] || !isBatPhase || !isPlayerPitch;
}

function renderTeamLogos() {
  const batting = teamOf(battingTeam());
  const fielding = teamOf(fieldingTeam());
  if (!batting || !fielding) return;
  const hpImg = document.getElementById('logo-batting-hp');
  if (hpImg) hpImg.setAttribute('href', batting.logo);
  const moundImg = document.getElementById('logo-pitcher-mound');
  if (moundImg) moundImg.setAttribute('href', fielding.logo);
}

// ===== DICE / TOAST / OVERLAYS =====
async function showDice(roll, label) {
  const ov = document.getElementById('dice-overlay');
  document.getElementById('dice-face').textContent = roll;
  document.getElementById('dice-label').textContent = label || '';
  ov.classList.remove('hidden');
  await sleep(900);
  ov.classList.add('hidden');
  await sleep(150);
}

function showToast(msg, color) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.background = color || '';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

async function animateRunnersAdvance(beforeRunners, bases, scoredList) {
  if (scoredList && scoredList.length > 0) {
    const flash = document.getElementById('score-flash');
    flash.style.display = 'block';
    flash.classList.add('active');
    await sleep(600);
    flash.classList.remove('active');
    flash.style.display = 'none';
  }
  renderRunners();
  await sleep(450);
}

async function showEvent(emoji, title, sub, autoClose, teamSide) {
  return new Promise(resolve => {
    const ov = document.getElementById('event-overlay');
    const content = document.getElementById('event-content');
    document.getElementById('event-emoji').textContent = emoji;
    document.getElementById('event-title').textContent = title;
    document.getElementById('event-sub').textContent = sub || '';

    // Team color accent
    const side = teamSide || battingTeam();
    const team = teamOf(side);
    content.style.borderColor = team.primary;
    document.getElementById('event-title').style.color = team.primary;

    ov.classList.remove('hidden');
    if (autoClose) {
      setTimeout(() => { ov.classList.add('hidden'); resolve(); }, autoClose);
    } else {
      const btn = document.getElementById('btn-event-ok');
      btn.style.background = team.primary;
      btn.style.color = team.textColor;
      btn.onclick = () => { ov.classList.add('hidden'); resolve(); };
    }
  });
}

function spawnFireworks() {
  const wrap = document.querySelector('.field-wrap');
  const colors = ['#F5C518','#ff4d4d','#4dff77','#4d9fff','#ff4dff'];
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('div');
    dot.className = 'firework-dot';
    dot.style.cssText = `left:${20+Math.random()*60}%;top:${10+Math.random()*60}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-delay:${Math.random()*0.4}s;`;
    wrap.appendChild(dot);
    setTimeout(() => dot.remove(), 1200);
  }
}

// ===== PITCHER SELECTION SCREEN =====
async function showPitcherSelection() {
  return new Promise(resolve => {
    go('screen-pitcher-select');
    renderPitcherSelectScreen(resolve);
  });
}

function renderPitcherSelectScreen(resolve) {
  const away = teamOf('away'), home = teamOf('home');
  let awayPIdx = S.pitcherIdx.away, homePIdx = S.pitcherIdx.home;

  function renderSide(side, team, pIdx) {
    const gridId = `pitcher-grid-${side}`;
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = team.pitchers.map((p, i) => `
      <div class="pitcher-card${i===pIdx?' selected':''}" data-idx="${i}">
        <div class="pitcher-num">#${p.num}</div>
        <div class="pitcher-info">
          <div class="pitcher-name">${p.name}${p.nick ? ` "${p.nick}"` : ''}</div>
          <div class="pitcher-role">${p.role} · ${p.pos}</div>
        </div>
      </div>`).join('');

    grid.querySelectorAll('.pitcher-card').forEach(card => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.dataset.idx);
        if (side === 'away') awayPIdx = idx;
        else homePIdx = idx;
        renderSide(side, team, idx);
      });
    });
  }

  // In 1P mode, AI picks home pitcher randomly; player picks away
  const isAIHome = (S.mode === '1p');
  if (isAIHome) homePIdx = Math.floor(Math.random() * home.pitchers.length);

  document.getElementById('ps-away-name').textContent = away.name;
  document.getElementById('ps-home-name').textContent = home.name;
  document.getElementById('ps-away-logo').src = away.logo;
  document.getElementById('ps-home-logo').src = home.logo;
  document.getElementById('ps-home-section').style.opacity = isAIHome ? '0.5' : '1';
  const aiLabel = document.getElementById('ps-home-ai-label');
  if (isAIHome) aiLabel.classList.remove('hidden');
  else aiLabel.classList.add('hidden');

  renderSide('away', away, awayPIdx);
  renderSide('home', home, homePIdx);

  document.getElementById('btn-ps-start').onclick = () => {
    S.pitcherIdx.away = awayPIdx;
    S.pitcherIdx.home = homePIdx;
    saveState();
    resolve();
  };
}

// ===== PITCH ZONE PICKER =====
async function showZonePicker(role, teamSide) {
  // role: 'pitcher' | 'batter'
  // Returns the chosen zone string
  return new Promise(resolve => {
    const ov = document.getElementById('zone-overlay');
    const header = document.getElementById('zone-header');
    const team = teamOf(teamSide);
    const pitcher = currentPitcher(fieldingTeam());
    const batter = currentBatter();

    document.getElementById('zone-team-logo').src = team.logo;
    document.getElementById('zone-team-name').textContent = team.short || team.name;

    if (role === 'pitcher') {
      header.textContent = `⚾ ${pitcher.name} — Choose Your Zone`;
      document.getElementById('btn-zone-take').classList.add('hidden');
      document.getElementById('zone-batter-hint').classList.add('hidden');
    } else {
      header.textContent = `🏏 ${batter.name} — Choose Swing Zone`;
      document.getElementById('btn-zone-take').classList.remove('hidden');
      document.getElementById('zone-batter-hint').classList.remove('hidden');
    }

    // Apply team color accent (labelColor ensures legibility on dark background)
    ov.style.setProperty('--zone-accent', team.labelColor || team.primary);
    document.getElementById('zone-ok-btn').style.background = team.primary;
    document.getElementById('zone-ok-btn').style.color = team.textColor;

    // Clear selection
    ov.querySelectorAll('.zone-cell, .zone-ball-cell').forEach(c => c.classList.remove('selected'));
    document.getElementById('zone-ok-btn').disabled = true;
    let chosen = null;

    ov.querySelectorAll('[data-zone]').forEach(cell => {
      cell.onclick = () => {
        ov.querySelectorAll('[data-zone]').forEach(c => c.classList.remove('selected'));
        cell.classList.add('selected');
        chosen = cell.dataset.zone;
        document.getElementById('zone-ok-btn').disabled = false;
      };
    });

    document.getElementById('btn-zone-take').onclick = () => {
      ov.classList.add('hidden');
      resolve('TAKE');
    };

    document.getElementById('zone-ok-btn').onclick = () => {
      if (!chosen) return;
      ov.classList.add('hidden');
      resolve(chosen);
    };

    ov.classList.remove('hidden');
  });
}

async function showZoneReveal(pitchZone, swingZone, accuracy, roll, label) {
  const ov    = document.getElementById('zone-reveal-overlay');
  const grid  = document.getElementById('reveal-grid');
  const accEl = document.getElementById('reveal-accuracy');
  const biCell = document.getElementById('reveal-BI');
  const boCell = document.getElementById('reveal-BO');

  // Build 3×3 strike grid
  grid.innerHTML = '';
  const ROWS = [['HI','HM','HO'], ['MI','MM','MO'], ['LI','LM','LO']];
  for (const row of ROWS) {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'reveal-row';
    for (const zone of row) {
      const cell = document.createElement('div');
      cell.className = 'reveal-cell';
      const isPitch = zone === pitchZone;
      const isSwing = swingZone !== 'TAKE' && zone === swingZone;
      let icon = '';
      if (isPitch && isSwing) { cell.classList.add('hit');   icon = '💥'; }
      else if (isPitch)        { cell.classList.add('pitch'); icon = '⚾'; }
      else if (isSwing)        { cell.classList.add('swing'); icon = '🏏'; }
      cell.innerHTML = `${icon ? `<span class="reveal-icon">${icon}</span>` : ''}<span class="reveal-zone-id">${zone}</span>`;
      rowDiv.appendChild(cell);
    }
    grid.appendChild(rowDiv);
  }

  // Ball zone cells
  const setBallCell = (el, zone) => {
    el.className = 'reveal-ball-cell';
    const isPitch = zone === pitchZone;
    const isSwing = swingZone !== 'TAKE' && zone === swingZone;
    let icon = '', cls = '';
    if (isPitch && isSwing) { cls = 'hit';   icon = '💥'; }
    else if (isPitch)        { cls = 'pitch'; icon = '⚾'; }
    else if (isSwing)        { cls = 'swing'; icon = '🏏'; }
    if (cls) el.classList.add(cls);
    el.innerHTML = `${icon ? `<span class="reveal-icon">${icon}</span>` : ''}<span class="reveal-ball-label">${zone}</span>`;
  };
  setBallCell(biCell, 'BI');
  setBallCell(boCell, 'BO');

  // Accuracy label
  if (swingZone === 'TAKE') {
    accEl.textContent = 'TAKE — no swing';
  } else {
    accEl.textContent = accuracy === 0 ? '💥 EXACT ZONE!' : accuracy === 1 ? '🎯 1 ZONE AWAY' : '❌ 2+ ZONES AWAY';
  }

  const resultEl = document.getElementById('reveal-result');
  if (roll !== undefined) {
    resultEl.textContent = `🎲 ${roll}  →  ${label}`;
    resultEl.classList.remove('hidden');
  } else {
    resultEl.classList.add('hidden');
  }

  ov.classList.remove('hidden');
  await new Promise(resolve => {
    document.getElementById('btn-reveal-continue').onclick = () => {
      ov.classList.add('hidden');
      resolve();
    };
  });
}

// ===== TRICK PLAY SELECTION OVERLAY =====
async function showTrickPlaySelection(type, fside) {
  // type: 'groundout' | 'flyout'
  return new Promise(resolve => {
    const ov = document.getElementById('trick-select-overlay');
    const list = document.getElementById('trick-play-list');
    const team = teamOf(fside);

    document.getElementById('trick-select-title').textContent = `🎩 ${type === 'flyout' ? 'Flyout' : 'Groundout'} — Pick a Trick!`;
    document.getElementById('trick-select-sub').textContent = 'Select your trick play, then roll to confirm.';
    ov.style.setProperty('--zone-accent', team.labelColor || team.primary);

    const diffLabels = {1:'🟢 Easy',2:'🟡 Medium',3:'🔴 Hard',4:'🟣 Very Hard'};
    list.innerHTML = TRICK_PLAYS.map(tp => `
      <div class="trick-play-item" data-id="${tp.id}" data-min="${tp.minRoll}">
        <span class="tp-emoji">${tp.emoji}</span>
        <div class="tp-info">
          <div class="tp-name">${tp.name}</div>
          <div class="tp-desc">${tp.desc}</div>
        </div>
        <div class="tp-diff">
          <div>${diffLabels[tp.diff]}</div>
          <div class="tp-roll">Roll ${tp.minRoll}–6</div>
        </div>
      </div>`).join('');

    let chosen = null;
    list.querySelectorAll('.trick-play-item').forEach(item => {
      item.onclick = () => {
        list.querySelectorAll('.trick-play-item').forEach(i => i.classList.remove('selected'));
        item.classList.add('selected');
        chosen = { id: item.dataset.id, minRoll: parseInt(item.dataset.min) };
        document.getElementById('btn-trick-select-roll').disabled = false;
      };
    });

    document.getElementById('btn-trick-select-roll').disabled = true;
    document.getElementById('btn-trick-select-roll').onclick = async () => {
      if (!chosen) return;
      ov.classList.add('hidden');
      resolve(chosen);
    };

    // Also keep the "Use Designated Fielder" button
    const fielderBtn = document.getElementById('btn-trick-select-fielder');
    if (!S.fielderUsed[fside]) {
      fielderBtn.style.display = 'block';
      fielderBtn.onclick = () => {
        ov.classList.add('hidden');
        resolve({ id: 'auto', minRoll: 0, autoConfirm: true });
      };
    } else {
      fielderBtn.style.display = 'none';
    }

    ov.classList.remove('hidden');
  });
}

// ===== TRICK PLAY FLOW =====
async function trickPlayFlow(type) {
  const fside = fieldingTeam();
  const bside = battingTeam();
  const isPlayerDefending = isPlayerFielding();
  const typeLabel = type === 'groundout' ? 'Groundout' : 'Flyout';
  const commentLine = commentary(fside, 'trick');

  if (!isPlayerDefending) {
    // AI defending: pick a random trick play, auto-success rate is 60%
    const trickPick = TRICK_PLAYS[Math.floor(Math.random() * TRICK_PLAYS.length)];
    const roll = d6();
    const confirmed = roll >= trickPick.minRoll;
    await showEvent('🎩', `AI: ${trickPick.name}!`,
      `${commentLine} — Rolled ${roll}`, null, fside);
    await resolveTrickPlayResult(confirmed, fside, bside, type, trickPick);
    return;
  }

  // Player defending: show trick play selection
  const chosen = await showTrickPlaySelection(type, fside);

  if (chosen.autoConfirm) {
    S.fielderUsed[fside] = true;
    saveState();
    showToast('🎩 Designated Fielder! Auto-confirmed!', '#a78bfa');
    await sleep(400);
    await resolveTrickPlayResult(true, fside, bside, type, { name: 'Designated Fielder', emoji: '🎩' });
    return;
  }

  const trickPlay = TRICK_PLAYS.find(t => t.id === chosen.id) || TRICK_PLAYS[0];
  const roll = d6();
  await showDice(roll, roll >= chosen.minRoll ? `${trickPlay.emoji} CONFIRMED!` : '❌ ERROR!');
  const confirmed = roll >= chosen.minRoll;
  await resolveTrickPlayResult(confirmed, fside, bside, type, trickPlay);
}

async function resolveTrickPlayResult(confirmed, fside, bside, type, trickPlay) {
  const tp = trickPlay || { name: 'Trick Play', emoji: '🎩' };
  if (confirmed) {
    S.trickTokens[fside]++;
    S.lastChallengeResult = { confirmed, fside, bside, type, trickPlay: tp };
    if (type === 'flyout' && S.runners[2] && S.outs < 2) {
      const before = [...S.runners];
      S.runners[2] = false;
      S.runsThisHalf[bside]++;
      await animateRunnersAdvance(before, 1, ['3b']);
      showToast(`${tp.emoji} ${tp.name}! Sac fly — run scores!`, '#fbbf24');
    } else {
      showToast(`${tp.emoji} ${tp.name}! Spectacular out!`, '#fbbf24');
    }
    if (type === 'groundout' && S.runners[0] && S.outs < 1) {
      await recordOut();
      showToast(`${tp.emoji} DOUBLE PLAY!`, '#fbbf24');
    }
    await recordOut();
  } else {
    S.lastChallengeResult = { confirmed, fside, bside, type, trickPlay: tp };
    showToast(`❌ ${tp.name} failed! Batter safe at first!`, '#f87171');
    placeOnFirst();
    renderRunners();
  }
  renderAll();
  saveState();
  await sleep(300);
  await checkInningEnd();
}

// ===== STEAL FIRST =====
async function stealFirstFlow() {
  _phase = 'animating';
  renderMatchupBar();
  S.stealAvail = false;
  const roll = d6();
  await showDice(roll, roll >= 4 ? 'SAFE!' : 'CAUGHT STEALING!');
  if (roll >= 4) {
    showToast('🏃 STOLEN! Safe at first!', '#4ade80');
    placeOnFirst();
    renderRunners();
    advanceBatterIdx();
  } else {
    showToast('🏃 CAUGHT STEALING!', '#f87171');
    await recordOut();
  }
  saveState();
  _phase = 'roll';
  if (S.outs < 3) { renderAll(); }
  else { await checkInningEnd(); }
}

// ===== GOLDEN BATTER =====
async function goldenBatterFlow() {
  const side = battingTeam();
  S.goldenUsed[side] = true;
  await showEvent('⭐', 'GOLDEN BATTER!', 'Roll twice — keep the better result!', null, side);
  const r1 = d6(), r2 = d6();
  const best = Math.max(r1, r2);
  showToast(`⭐ Rolled ${r1} & ${r2} — taking the ${best}!`, '#fbbf24');
  await sleep(600);
  await runAtBatInternal(best, true);
}

// ===== PITCH ZONE AT-BAT MECHANIC =====
// Called after a non-terminal pitch (foul, ball, non-3rd strike).
// Always returns control to the play screen — player must press PITCH or SWING to continue.
function nextPitch() {
  _phase = 'roll';
  renderAll();
}

async function runAtBat() {
  // Main entry point for pitch-based at-bat
  _phase = 'animating';
  S.count = { balls: 0, strikes: 0 };
  S.pitchNum = 0;
  renderHeader(); // show 0-0 count in pro mode
  await runPitch();
}

async function runPitch() {
  S.pitchNum++;
  const side = battingTeam();
  const fside = fieldingTeam();
  const pitcherTeam = teamOf(fside);
  const pitcher = currentPitcher(fside);
  const batter = currentBatter();

  // --- PITCHER PICKS ZONE ---
  let targetZone;
  if (isPlayerPitching()) {
    targetZone = await showZonePicker('pitcher', fside);
  } else {
    // AI pitcher: weighted toward middle zones under pressure
    targetZone = aiPickPitchZone(fside);
  }

  // --- DELIVERY ACCURACY ROLL ---
  const deliveryRoll = d6();
  let actualZone;
  if (deliveryRoll <= 4) {
    actualZone = targetZone; // on target
  } else if (deliveryRoll === 5) {
    actualZone = randomAdjacentZone(targetZone); // one off
    showToast('⚾ Pitch drifted…', '#888');
  } else {
    // Wild pitch (6)
    actualZone = BALL_ZONES[Math.floor(Math.random() * 2)];
    // Wild pitch triggers Steal First opportunity
    if (!S.runners[0] || S.runners[1] || S.runners[2]) { // some steal opportunity
      S.stealAvail = true;
    }
    showToast('🌀 Wild pitch!', '#f87171');
  }

  // --- 2P BLIND HANDOFF (pitcher has chosen; batter hasn't seen it) ---
  if (S.mode === '2p') await showPassDevice(side);

  // --- BATTER PICKS SWING ZONE ---
  let swingZone;
  if (isPlayerBatting()) {
    swingZone = await showZonePicker('batter', side);
  } else {
    swingZone = aiPickSwingZone(actualZone, side);
    await sleep(300);
  }

  // --- RESOLVE PITCH ---
  const isBallZone = BALL_ZONES.includes(actualZone);
  const swingTake  = swingZone === 'TAKE';

  if (swingTake) {
    // Batter takes
    if (isBallZone) {
      await handleBall(actualZone, deliveryRoll);
    } else {
      await handleStrike('looking', true);
    }
  } else {
    // Batter swings
    if (isBallZone) {
      // Swing at a ball
      const roll = d6();
      await showZoneReveal(actualZone, swingZone, 2, roll, outcomeLabel(0, roll, true));
      if (roll <= 4) {
        await handleStrike('swinging at ball', true);
      } else {
        await handleFoul(true);
      }
    } else {
      // Swing at a strike zone
      const dist = zoneDistance(actualZone, swingZone);
      const roll = d6();
      await showZoneReveal(actualZone, swingZone, dist, roll, outcomeLabel(dist, roll, false));
      await resolveContact(dist, roll, actualZone, swingZone);
    }
  }
}

async function handleBall(actualZone, deliveryRoll) {
  if (S.pitchMode === 'quick') {
    // In quick mode, a taken ball = Ball-Four Sprint (one pitch)
    await showDice('B', 'BALL!');
    await sleep(300);
    await ballFourSprint();
    return;
  }
  // Pro mode: add ball to count
  S.count.balls++;
  renderHeader();
  if (S.count.balls >= 4) {
    await showDice('BB', 'BALL FOUR!');
    await sleep(300);
    await ballFourSprint();
  } else {
    showToast(`Ball ${S.count.balls}`, '#4ade80');
    await sleep(500);
    nextPitch();
  }
}

async function handleStrike(reason, skipDice = false) {
  if (S.pitchMode === 'quick') {
    if (!skipDice) await showDice('K', 'STRIKEOUT!');
    const cLine = commentary(battingTeam(), 'strikeout', currentBatter());
    showToast(`Strike three! ${cLine}`, '#f87171');
    advanceBatterIdx();
    await recordOut();
    await checkInningEnd();
    return;
  }
  S.count.strikes++;
  renderHeader();
  if (S.count.strikes >= 3) {
    if (!skipDice) await showDice('K', 'STRIKEOUT!');
    const cLine = commentary(battingTeam(), 'strikeout', currentBatter());
    showToast(`Strike three! ${cLine}`, '#f87171');
    advanceBatterIdx();
    await recordOut();
    await checkInningEnd();
  } else {
    showToast(`Strike ${S.count.strikes}`, '#f87171');
    await sleep(500);
    nextPitch();
  }
}

async function handleFoul(skipDice = false) {
  if (S.count.strikes < 2) S.count.strikes++;
  if (S.pitchMode !== 'quick') renderHeader();

  if (!skipDice) {
    await showDice('F', 'FOUL!');
    showToast('Foul ball!', '#888');
    await sleep(600);
  }

  if (S.pitchNum >= 7) {
    await handleStrike('max pitches', skipDice);
    return;
  }
  nextPitch();
}

async function resolveContact(dist, roll, actualZone, swingZone) {
  // dist: 0=exact, 1=1-away, 2+=miss
  const side = battingTeam();
  const batter = currentBatter();
  const h = zoneHeight(actualZone); // 'H','M','L'
  const trickType = (h === 'L') ? 'groundout' : (h === 'H') ? 'flyout' : (d6() <= 3 ? 'groundout' : 'flyout');

  if (dist === 0) {
    // Exact match — best contact
    if (roll === 1) {
      await handleFoul(true);
    } else if (roll <= 3) {
      const before = [...S.runners];
      const { runs, scored } = advanceRunners(1);
      await animateRunnersAdvance(before, 1, scored);
      showToast(`🎯 SINGLE! ${runs>0?runs+' scored!':''}`, '#4ade80');
      advanceBatterIdx(); renderAll(); saveState();
      await sleep(200); await checkInningEnd();
    } else if (roll === 4) {
      const before = [...S.runners];
      const { runs, scored } = advanceRunners(2);
      await animateRunnersAdvance(before, 2, scored);
      showToast(`💥 DOUBLE! ${runs>0?runs+' scored!':''}`, '#fbbf24');
      advanceBatterIdx(); renderAll(); saveState();
      await sleep(200); await checkInningEnd();
    } else if (roll === 5) {
      const before = [...S.runners];
      const { runs, scored } = advanceRunners(3);
      await animateRunnersAdvance(before, 3, scored);
      showToast(`💥 TRIPLE! ${runs>0?runs+' scored!':''}`, '#fbbf24');
      advanceBatterIdx(); renderAll(); saveState();
      await sleep(200); await checkInningEnd();
    } else {
      // roll === 6: Banana Ball event sub-table
      await showDice(roll, '🍌 BANANA BALL!');
      await sleep(200);
      await bananaballFlow();
    }
  } else if (dist === 1) {
    // One zone away — decent contact
    if (roll <= 2) {
      showToast(`Strike three! ${commentary(side, 'strikeout', batter)}`, '#f87171');
      advanceBatterIdx(); await recordOut(); await checkInningEnd();
    } else if (roll === 3) {
      // Trick play opportunity
      await showDice(roll, `🎩 TRICK PLAY! ${trickType === 'groundout' ? 'Groundout' : 'Flyout'}`);
      advanceBatterIdx();
      await trickPlayFlow(trickType);
    } else if (roll === 4) {
      await handleFoul(true);
    } else if (roll <= 6) {
      const bases = roll === 5 ? 1 : 2;
      const label = bases === 1 ? 'SINGLE' : 'DOUBLE';
      const before = [...S.runners];
      const { runs, scored } = advanceRunners(bases);
      await animateRunnersAdvance(before, bases, scored);
      showToast(`🎯 ${label}! ${runs>0?runs+' scored!':''}`, '#4ade80');
      advanceBatterIdx(); renderAll(); saveState();
      await sleep(200); await checkInningEnd();
    }
  } else {
    // 2+ zones away — weak contact or miss
    if (roll <= 2) {
      showToast(`Strike three! ${commentary(side, 'strikeout', batter)}`, '#f87171');
      advanceBatterIdx(); await recordOut(); await checkInningEnd();
    } else if (roll <= 4) {
      // Trick play opportunity on weak contact
      await showDice(roll, `🎩 TRICK PLAY! ${trickType === 'groundout' ? 'Groundout' : 'Flyout'}`);
      advanceBatterIdx();
      await trickPlayFlow(trickType);
    } else if (roll === 5) {
      await handleFoul(true);
    } else {
      // Single on lucky weak contact
      const before = [...S.runners];
      const { runs, scored } = advanceRunners(1);
      await animateRunnersAdvance(before, 1, scored);
      showToast(`🎯 SINGLE! Blooper drop! ${runs>0?runs+' scored!':''}`, '#4ade80');
      advanceBatterIdx(); renderAll(); saveState();
      await sleep(200); await checkInningEnd();
    }
  }
}

// ===== BANANA BALL EVENT SUB-TABLE =====
async function bananaballFlow() {
  const bbRoll = d6();
  const side = battingTeam();

  if (bbRoll <= 2) {
    // Showboat
    await showDice(bbRoll, '🎭 SHOWBOAT!');
    await showboatFlow();
  } else if (bbRoll === 3) {
    // Golden Batter (BB trigger)
    await showDice(bbRoll, '⭐ GOLDEN BATTER!');
    if (!S.goldenUsed[side]) {
      S.goldenUsed[side] = true;
      await showEvent('⭐', 'GOLDEN BATTER!', 'Roll twice, keep the better result!', null, side);
      const r1 = d6(), r2 = d6();
      const best = Math.max(r1, r2);
      showToast(`⭐ Rolled ${r1} & ${r2} — taking the ${best}!`, '#fbbf24');
      await sleep(500);
      await runAtBatInternal(best, true);
    } else {
      showToast('⭐ Golden Batter used — SHOWBOAT instead!', '#fbbf24');
      await showboatFlow();
    }
  } else if (bbRoll === 4) {
    // Fan Caught Foul
    await showDice(bbRoll, '🙌 FAN CAUGHT FOUL!');
    const r2 = d6();
    if (r2 <= 3) {
      await showEvent('🙌', 'FAN CATCH!', `Fan reaches in! Rolled ${r2} — BATTER OUT!`, null, side);
      showToast('🙌 FAN CATCH! Batter out!', '#fbbf24');
      advanceBatterIdx(); await recordOut(); await checkInningEnd();
    } else {
      await showEvent('🙌', 'FAN DROPPED IT!', `Fumbled! Rolled ${r2} — fresh at-bat!`, null, side);
      showToast('🙌 Dropped! Fresh at-bat!', '#4ad080');
      _phase = 'roll'; renderAll(); saveState();
      await sleep(300);
      await runAtBat();
    }
  } else if (bbRoll === 5) {
    // Ball-Four Sprint bonus from Banana Ball
    await showDice(bbRoll, '🏃 BALL-FOUR SPRINT!');
    await ballFourSprint();
  } else {
    // Home Run
    await showDice(bbRoll, '💥 HOME RUN!!!');
    spawnFireworks();
    const cLine = commentary(side, 'hr', currentBatter());
    await showEvent('💥', 'HOME RUN!!!', cLine, null, side);
    const before = [...S.runners];
    const { runs, scored } = advanceRunners(4);
    await animateRunnersAdvance(before, 4, scored);
    showToast(`💥 HOME RUN! ${runs} run${runs>1?'s':''} scored!`, '#F5C518');
    advanceBatterIdx(); renderAll(); saveState(); await checkInningEnd();
  }
}

async function showboatFlow() {
  const r = d6();
  const bases = r <= 4 ? 2 : r === 5 ? 3 : 4;
  const label = bases === 2 ? 'DOUBLE' : bases === 3 ? 'TRIPLE' : 'HOME RUN';
  await showEvent('🎭', `SHOWBOAT ${label}!`, `Rolled ${r} — result upgraded!`, null, battingTeam());
  if (bases === 4) spawnFireworks();
  const before = [...S.runners];
  const { runs, scored } = advanceRunners(bases);
  await animateRunnersAdvance(before, bases, scored);
  showToast(`🎭 SHOWBOAT ${label}! ${runs>0?runs+' scored!':''}`, '#a78bfa');
  advanceBatterIdx(); renderAll(); saveState(); await checkInningEnd();
}

async function ballFourSprint() {
  const side = battingTeam();
  const r2 = d6();
  const bases = r2 <= 4 ? 2 : 3;
  await showEvent('🏃', 'BALL-FOUR SPRINT!',
    `Fielders can't get there in time! Batter advances ${bases} bases!`, null, side);
  const before = [...S.runners];
  const { runs, scored } = advanceRunners(bases);
  await animateRunnersAdvance(before, bases, scored);
  showToast(`🏃 +${bases} BASES! ${runs>0?runs+' run'+(runs>1?'s':'')+' scored!':''}`, '#4ad080');
  advanceBatterIdx(); renderAll(); saveState(); await checkInningEnd();
}

// Legacy internal roll handler (used by Golden Batter fallback)
async function runAtBatInternal(forceRoll, isBonusRoll) {
  // Simple d6 table for Golden Batter bonus roll — maps to simple outcomes
  const r = forceRoll;
  if (r === 1) {
    await showDice(r, 'STRIKEOUT!');
    showToast(`Strike three!`, '#f87171');
    advanceBatterIdx(); await recordOut(); await checkInningEnd();
  } else if (r === 2) {
    await showDice(r, '🎩 TRICK PLAY! Groundout');
    advanceBatterIdx(); await trickPlayFlow('groundout');
  } else if (r === 3) {
    await showDice(r, '🎩 TRICK PLAY! Flyout');
    advanceBatterIdx(); await trickPlayFlow('flyout');
  } else if (r === 4) {
    await showDice(r, 'SINGLE!');
    const before = [...S.runners];
    const { runs, scored } = advanceRunners(1);
    await animateRunnersAdvance(before, 1, scored);
    showToast(`🎯 SINGLE!`, '#4ade80');
    advanceBatterIdx(); renderAll(); saveState(); await checkInningEnd();
  } else if (r === 5) {
    const r2 = d6();
    const bases = r2 <= 4 ? 2 : 3;
    await showDice(r2, bases === 2 ? 'DOUBLE!' : 'TRIPLE!');
    const before = [...S.runners];
    const { runs, scored } = advanceRunners(bases);
    await animateRunnersAdvance(before, bases, scored);
    showToast(`💥 ${bases===2?'DOUBLE':'TRIPLE'}!`, '#fbbf24');
    advanceBatterIdx(); renderAll(); saveState(); await checkInningEnd();
  } else {
    await showDice(r, '🍌 BANANA BALL!');
    await sleep(200);
    await bananaballFlow();
  }
}

// ===== AI ZONE STRATEGIES =====
function aiPickPitchZone(fside) {
  // Bias toward middle zones; occasionally mix in corners
  const weights = {MM:3,HM:2,LM:2,MI:2,MO:2,HI:1,HO:1,LI:1,LO:1};
  let pool = [];
  Object.entries(weights).forEach(([z,w]) => { for(let i=0;i<w;i++) pool.push(z); });
  return pool[Math.floor(Math.random() * pool.length)];
}

function aiPickSwingZone(actualZone, side) {
  // AI batter: 60% chance picks exact zone, 30% picks adjacent, 10% takes
  const r = Math.random();
  if (r < 0.05) return 'TAKE';
  if (r < 0.55) return actualZone;
  const adj = ZONE_ADJACENT[actualZone];
  return adj ? adj[Math.floor(Math.random() * adj.length)] : actualZone;
}

// ===== OUT TRACKING =====
async function recordOut() {
  S.outs++;
  renderHeader();
}

// ===== INNING MANAGEMENT =====
async function checkInningEnd() {
  if (S.outs < 3) {
    _phase = 'roll';
    // Check steal chance based on wild pitch (already set in runPitch); also reset
    if (!S.stealAvail) S.stealAvail = false;
    if (S.mode === '1p' && !isPlayerBatting()) {
      await sleep(600);
      await aiTakeTurn();
    } else {
      renderAll();
    }
    return;
  }
  _phase = 'animating';
  await sleep(400);

  if (S.half === 'top') {
    S.half = 'bottom'; S.outs = 0; S.runners = [false,false,false]; S.stealAvail = false;
    S.count = { balls: 0, strikes: 0 };
    if (S.mode === '2p') await showHandoff('bottom');
    _phase = 'roll'; renderAll();
    if (S.mode === '1p' && !isPlayerBatting()) { await sleep(600); await aiTakeTurn(); }
  } else {
    await endFullInning();
  }
}

async function endFullInning() {
  const prevAway = S.innings.reduce((a,b) => a+(b.awayRuns||0), 0);
  const prevHome = S.innings.reduce((a,b) => a+(b.homeRuns||0), 0);
  const inningAway = S.runsThisHalf.away - prevAway;
  const inningHome = S.runsThisHalf.home - prevHome;

  let awayPts = 0, homePts = 0;
  if (S.inning < 9) {
    if (inningAway > inningHome) awayPts = 1;
    else if (inningHome > inningAway) homePts = 1;
  } else {
    awayPts = inningAway; homePts = inningHome;
  }

  S.innings.push({ awayRuns: inningAway, homeRuns: inningHome, awayPts, homePts });
  S.points.away += awayPts; S.points.home += homePts;

  let equalizerWinner = null;
  if (S.inning === 8) {
    if (S.trickTokens.away > S.trickTokens.home) { S.points.away++; equalizerWinner = 'away'; }
    else if (S.trickTokens.home > S.trickTokens.away) { S.points.home++; equalizerWinner = 'home'; }
  }
  saveState();
  await showInningResult(S.inning, inningAway, inningHome, awayPts, homePts, equalizerWinner);
}

function checkWinner() {
  if (S.points.away >= 5) return 'away';
  if (S.points.home >= 5) return 'home';
  if (S.inning >= 9) {
    if (S.points.away > S.points.home) return 'away';
    if (S.points.home > S.points.away) return 'home';
    return 'showdown';
  }
  return null;
}

// ===== AI TURN =====
async function aiTakeTurn() {
  if (_phase !== 'roll') return;
  const side = battingTeam();

  if (S.stealAvail) {
    if (Math.random() < 0.4) {
      showToast(`🤖 AI tries to steal first!`, '#888');
      await sleep(600);
      S.stealAvail = false;
      const roll = d6();
      await showDice(roll, roll >= 4 ? 'SAFE!' : 'CAUGHT!');
      if (roll >= 4) { showToast('🏃 AI safe!', '#4ad080'); placeOnFirst(); renderRunners(); advanceBatterIdx(); }
      else { showToast('🏃 AI caught!', '#f87171'); await recordOut(); if (S.outs >= 3) { await checkInningEnd(); return; } }
      renderAll(); saveState();
    }
    S.stealAvail = false;
  }

  const prevRuns = S.innings.reduce((a,b) => a+(b[side+'Runs']||0), 0);
  const oppSide = side === 'away' ? 'home' : 'away';
  const prevOpp = S.innings.reduce((a,b) => a+(b[oppSide+'Runs']||0), 0);
  const curRuns = S.runsThisHalf[side] - prevRuns;
  const curOpp  = S.runsThisHalf[oppSide] - prevOpp;

  const useGolden = !S.goldenUsed[side] && (curOpp - curRuns >= 2);

  if (useGolden) {
    // Golden Batter resolves without zone picking — fully auto
    S.goldenUsed[side] = true;
    const r1 = d6(), r2 = d6(), best = Math.max(r1, r2);
    showToast(`⭐ AI uses Golden Batter! (${r1},${r2}) → ${best}`, '#fbbf24');
    await sleep(400);
    await runAtBatInternal(best, true);
  } else {
    // Reset count for new at-bat, show play screen, wait for player to press PITCH
    S.count = { balls: 0, strikes: 0 };
    S.pitchNum = 0;
    _phase = 'roll';
    renderAll();
  }
}

// ===== SHOWDOWN TIEBREAKER =====
async function runShowdown() {
  go('screen-showdown');
  S.showdownRounds = [];
  await runShowdownRound();
}

async function runShowdownRound() {
  const round = S.showdownRounds.length + 1;
  document.getElementById('showdown-round').textContent = `Round ${round}`;
  document.getElementById('showdown-rolls').textContent = '';
  document.getElementById('showdown-result').textContent = '';

  // Set round description
  const roundDescs = {
    1: 'Full Defense — pitcher vs. full lineup',
    2: 'Battery Only — pitcher + catcher only',
    3: 'Bases Loaded — each run = 1 point',
  };
  document.getElementById('showdown-sub').textContent = roundDescs[Math.min(round, 3)] || 'Sudden death!';

  await new Promise(resolve => {
    document.getElementById('btn-showdown-roll').onclick = async () => {
      const away = teamOf('away'), home = teamOf('home');
      let awayRoll = d6(), homeRoll = d6();
      if (round === 2) { awayRoll = Math.max(d6(), d6()); } // battery bonus
      if (round === 3) { awayRoll = d6() + d6() + d6(); homeRoll = d6() + d6() + d6(); } // bases loaded

      document.getElementById('showdown-rolls').textContent = `${away.abbr}: ${awayRoll}  vs  ${home.abbr}: ${homeRoll}`;
      let result;
      if (awayRoll > homeRoll)  { result = `${away.short} wins Round ${round}!`; S.showdownRounds.push('away'); }
      else if (homeRoll > awayRoll) { result = `${home.short} wins Round ${round}!`; S.showdownRounds.push('home'); }
      else { result = 'Tie — replaying!'; document.getElementById('showdown-result').textContent = result; setTimeout(() => runShowdownRound().then(resolve), 1200); return; }
      document.getElementById('showdown-result').textContent = result;
      const awayW = S.showdownRounds.filter(r=>r==='away').length;
      const homeW = S.showdownRounds.filter(r=>r==='home').length;
      if (awayW >= 2 || homeW >= 2 || S.showdownRounds.length >= 3) {
        const winner = awayW >= 2 ? 'away' : (homeW >= 2 ? 'home' : (awayW > homeW ? 'away' : 'home'));
        S.winner = winner; saveState();
        setTimeout(() => { showFinal(); resolve(); }, 1500);
      } else {
        setTimeout(() => { runShowdownRound().then(resolve); }, 1500);
      }
    };
  });
}

// ===== INNING RESULT SCREEN =====
async function showInningResult(inning, awayR, homeR, awayPts, homePts, equalizerWinner) {
  return new Promise(resolve => {
    go('screen-inning-result');
    const away = teamOf('away'), home = teamOf('home');
    document.getElementById('result-eyebrow').textContent = `INNING ${inning} COMPLETE`;
    document.getElementById('result-away-logo').src = away.logo;
    document.getElementById('result-home-logo').src = home.logo;
    document.getElementById('result-away-name').textContent = away.short;
    document.getElementById('result-home-name').textContent = home.short;
    document.getElementById('result-away-runs').textContent = `${awayR} run${awayR!==1?'s':''}`;
    document.getElementById('result-home-runs').textContent = `${homeR} run${homeR!==1?'s':''}`;
    document.getElementById('result-pts-display').textContent = `${S.points.away} — ${S.points.home}`;

    const eqEl = document.getElementById('result-equalizer');
    if (equalizerWinner) { eqEl.textContent = `🎩 Equalizer! ${teamOf(equalizerWinner).short} had more Trick Plays!`; eqEl.classList.remove('hidden'); }
    else eqEl.classList.add('hidden');

    const winner = checkWinner();
    const winEl = document.getElementById('result-win-check');
    if (winner && winner !== 'showdown') { winEl.textContent = `🏆 ${teamOf(winner).short} reaches 5 points!`; winEl.classList.remove('hidden'); }
    else winEl.classList.add('hidden');

    // Between-inning pitcher change option
    const pitcherChangeEl = document.getElementById('result-pitcher-change');
    if (pitcherChangeEl) pitcherChangeEl.classList.remove('hidden');

    document.getElementById('btn-next-inning').onclick = () => {
      if (winner === 'showdown') { resolve(); runShowdown(); }
      else if (winner) { S.winner = winner; saveState(); savePastGame(); resolve(); showFinal(); }
      else {
        S.inning++; S.half = 'top'; S.outs = 0; S.runners = [false,false,false]; S.stealAvail = false;
        S.count = { balls: 0, strikes: 0 };
        saveState(); resolve(); go('screen-play');
        _phase = 'roll'; renderAll();
        if (S.mode === '2p') showHandoff('top').then(() => {});
        else if (!isPlayerBatting()) setTimeout(() => aiTakeTurn(), 700);
      }
    };
  });
}

async function showPassDevice(battingSide) {
  const team = teamOf(battingSide);
  const ov = document.getElementById('pass-device-overlay');
  ov.style.setProperty('--pass-accent', team.labelColor || team.primary);
  document.getElementById('pass-device-logo').src = team.logo;
  document.getElementById('pass-device-team').textContent = team.short || team.name;
  const btn = document.getElementById('btn-pass-device-ready');
  btn.style.background = team.primary;
  btn.style.color = team.textColor || '#fff';
  ov.classList.remove('hidden');
  await new Promise(resolve => {
    btn.onclick = () => { ov.classList.add('hidden'); resolve(); };
  });
}

async function showHandoff(half) {
  return new Promise(resolve => {
    go('screen-handoff');
    const batting = half === 'top' ? teamOf('away') : teamOf('home');
    document.getElementById('handoff-eyebrow').textContent = 'HALF-INNING CHANGE';
    document.getElementById('handoff-inning').textContent = `${half==='top'?'▲':'▼'} ${S.inning}`;
    document.getElementById('handoff-score').textContent = `${S.points.away} — ${S.points.home}`;
    document.getElementById('handoff-pass').textContent = `Pass to ${batting.short}`;
    document.getElementById('btn-handoff-ready').onclick = () => { go('screen-play'); resolve(); };
  });
}

// ===== FINAL SCREEN =====
function showFinal() {
  go('screen-final');
  const winner = S.winner, wTeam = teamOf(winner);
  const away = teamOf('away'), home = teamOf('home');
  document.getElementById('final-winner-label').textContent = 'WINNER';
  document.getElementById('final-winner-logo').src = wTeam.logo;
  document.getElementById('final-winner-name').textContent = wTeam.name;
  document.getElementById('final-away-logo').src = away.logo;
  document.getElementById('final-home-logo').src = home.logo;
  document.getElementById('final-away-pts').textContent = S.points.away;
  document.getElementById('final-home-pts').textContent = S.points.home;
  document.getElementById('final-away-label').textContent = away.abbr + ' (Away)';
  document.getElementById('final-home-label').textContent = home.abbr + ' (Home)';
  const lines = S.innings.map((inn,i) =>
    `Inn ${i+1}: ${inn.awayRuns}R/${inn.homeRuns}R  →  ${inn.awayPts>0?away.abbr:(inn.homePts>0?home.abbr:'tie')} ${inn.awayPts||inn.homePts||'—'}pt`
  ).join('\n');
  document.getElementById('final-scoreline').textContent = lines;
  const modeLabel = S.mode === '2p' ? '2P' : '1P vs AI';
  const pitchLabel = S.pitchMode === 'pro' ? 'Pro' : 'Quick';
  document.getElementById('final-mode-label').textContent = `${modeLabel} · ${pitchLabel} Mode`;
  savePastGame(); clearState();
}

// ===== PAST SCORES =====
function savePastGame() {
  const games = JSON.parse(localStorage.getItem('bball_past') || '[]');
  games.unshift({
    date: new Date().toLocaleDateString(),
    away: S.awayId, home: S.homeId,
    awayPts: S.points.away, homePts: S.points.home,
    winner: S.winner, mode: S.mode, pitchMode: S.pitchMode,
    innings: S.innings.length
  });
  if (games.length > 20) games.pop();
  localStorage.setItem('bball_past', JSON.stringify(games));
}

function renderPastScores() {
  const body = document.getElementById('past-scores-body');
  const games = JSON.parse(localStorage.getItem('bball_past') || '[]');
  if (!games.length) { body.innerHTML = '<p class="empty-msg">No games played yet.</p>'; return; }
  body.innerHTML = games.map(g => {
    const away = TEAMS[g.away], home = TEAMS[g.home];
    const wAway = g.winner === 'away', wHome = g.winner === 'home';
    const modeStr = (g.mode === '2p' ? '2P' : 'vs AI') + (g.pitchMode ? ` · ${g.pitchMode}` : '');
    return `<div class="past-game-card">
      <div class="past-game-header">
        <span class="past-game-date">${g.date}</span>
        <span class="past-game-mode">${modeStr} · ${g.innings} inn</span>
      </div>
      <div class="past-game-teams">
        <div class="past-team${wAway?' winner':''}">
          <img class="past-team-logo" src="${away.logo}" alt="${away.abbr}">
          ${away.short}
        </div>
        <div class="past-score">${g.awayPts}—${g.homePts}</div>
        <div class="past-team${wHome?' winner':''}">
          <img class="past-team-logo" src="${home.logo}" alt="${home.abbr}">
          ${home.short}
        </div>
      </div>
    </div>`;
  }).join('');
}

// ===== SCREEN NAVIGATION =====
const SCREENS = ['screen-home','screen-setup','screen-howto','screen-play','screen-handoff',
  'screen-inning-result','screen-showdown','screen-final','screen-past-scores',
  'screen-pitcher-select'];

function go(targetId) {
  document.querySelectorAll('.screen').forEach(s => {
    if (s.id === targetId) { s.classList.remove('exit'); s.classList.add('active'); }
    else if (s.classList.contains('active')) { s.classList.remove('active'); s.classList.add('exit'); setTimeout(() => s.classList.remove('exit'), 300); }
  });
}

// ===== SETUP SCREEN =====
function renderTeamGrid(side) {
  const grid = document.getElementById(side + '-team-grid');
  const selectedId = grid.dataset.selected || (side === 'away' ? 'bananas' : 'animals');
  grid.innerHTML = Object.keys(TEAMS).map(id => {
    const t = TEAMS[id];
    return `<div class="team-card${id===selectedId?' selected':''}" data-team="${id}" data-side="${side}">
      <img class="team-card-logo" src="${t.logo}" alt="${t.abbr}">
      <div class="team-card-info">
        <div class="team-card-name">${t.short}</div>
        <div class="team-card-abbr">${t.abbr}</div>
      </div>
    </div>`;
  }).join('');
  grid.querySelectorAll('.team-card').forEach(card => {
    card.addEventListener('click', () => { grid.dataset.selected = card.dataset.team; renderTeamGrid(side); });
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {

  // Team grids
  const awayGrid = document.getElementById('away-team-grid');
  const homeGrid = document.getElementById('home-team-grid');
  awayGrid.dataset.selected = 'bananas';
  homeGrid.dataset.selected = 'animals';
  renderTeamGrid('away');
  renderTeamGrid('home');

  // Mode selectors (game mode + pitch mode)
  document.getElementById('mode-select').addEventListener('click', e => {
    const opt = e.target.closest('.radio-option');
    if (!opt) return;
    opt.closest('.radio-group').querySelectorAll('.radio-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
  });
  document.getElementById('pitch-mode-select').addEventListener('click', e => {
    const opt = e.target.closest('.radio-option');
    if (!opt) return;
    opt.closest('.radio-group').querySelectorAll('.radio-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
  });

  // Nav buttons
  document.getElementById('btn-play').addEventListener('click', () => go('screen-setup'));
  document.getElementById('btn-scores').addEventListener('click', () => { renderPastScores(); go('screen-past-scores'); });
  document.getElementById('btn-howto').addEventListener('click', () => go('screen-howto'));
  document.getElementById('btn-setup-back').addEventListener('click', () => go('screen-home'));
  document.getElementById('btn-howto-back').addEventListener('click', () => go('screen-home'));
  document.getElementById('btn-howto-play').addEventListener('click', () => go('screen-setup'));
  document.getElementById('btn-scores-back').addEventListener('click', () => go('screen-home'));
  document.getElementById('btn-home-final').addEventListener('click', () => { clearState(); go('screen-home'); });
  document.getElementById('btn-play-again').addEventListener('click', () => { clearState(); go('screen-setup'); });
  document.getElementById('btn-quit-play').addEventListener('click', () => {
    if (confirm('Quit this game?')) { clearState(); go('screen-home'); }
  });

  // Start game
  document.getElementById('btn-start').addEventListener('click', async () => {
    const awayId = document.getElementById('away-team-grid').dataset.selected || 'bananas';
    const homeId = document.getElementById('home-team-grid').dataset.selected || 'animals';
    if (awayId === homeId) { showToast('Choose different teams!', '#f87171'); return; }
    const mode = document.querySelector('#mode-select .radio-option.selected')?.dataset.value || '1p';
    const pitchMode = document.querySelector('#pitch-mode-select .radio-option.selected')?.dataset.value || 'quick';
    S = newState(awayId, homeId, mode, pitchMode);
    saveState();

    // Pitcher selection
    await showPitcherSelection();

    go('screen-play');
    _phase = 'roll';
    renderAll();
    if (mode === '2p') {
      await showHandoff('top');
    } else if (!isPlayerBatting()) {
      setTimeout(() => aiTakeTurn(), 700);
    }
  });

  // Play controls
  document.getElementById('btn-pitch').addEventListener('click', async () => {
    if (_phase !== 'roll' || !isPlayerFielding()) return;
    _phase = 'animating';
    renderMatchupBar();
    if (S.pitchNum > 0) {
      await runPitch(); // mid-at-bat continuation
    } else {
      await runAtBat(); // fresh at-bat
    }
  });

  document.getElementById('btn-roll').addEventListener('click', async () => {
    if (_phase !== 'roll' || !isPlayerBatting()) return;
    _phase = 'animating';
    S.stealAvail = false;
    renderMatchupBar();
    if (S.pitchNum > 0) {
      await runPitch(); // mid-at-bat continuation (after foul/ball/non-3rd-strike)
    } else {
      await runAtBat(); // fresh at-bat
    }
  });

  document.getElementById('btn-steal').addEventListener('click', async () => {
    if (_phase !== 'roll' || !S.stealAvail || !isPlayerBatting()) return;
    await stealFirstFlow();
  });

  document.getElementById('btn-golden').addEventListener('click', async () => {
    if (_phase !== 'roll' || !isPlayerBatting() || S.goldenUsed[battingTeam()]) return;
    _phase = 'animating';
    renderMatchupBar();
    await goldenBatterFlow();
  });

  document.getElementById('btn-fielder').addEventListener('click', () => {
    if (_phase !== 'roll' || S.fielderUsed[fieldingTeam()]) return;
    S.fielderActive[fieldingTeam()] = true;
    showToast('🎩 Designated Fielder ready! Will auto-confirm next Trick Play.', '#a78bfa');
    renderMatchupBar();
  });

  // Theme toggle (home screen)
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const btn = document.getElementById('btn-theme');
    if (btn) btn.textContent = t === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('bball_theme', t);
  }
  document.getElementById('btn-theme')?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });
  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

  // Resume saved game?
  const saved = loadState();
  if (saved && !saved.winner) {
    S = saved;
    if (confirm('Resume your last game?')) {
      go('screen-play'); _phase = 'roll';
      if (!S.count) S.count = { balls: 0, strikes: 0 };
      if (!S.pitchMode) S.pitchMode = 'quick';
      renderAll();
      if (S.mode === '1p' && !isPlayerBatting()) setTimeout(() => aiTakeTurn(), 700);
    } else { clearState(); }
  }

  // Service worker
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
});
