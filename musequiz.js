  showQuestion();  
let questionWrapper = document.getElementById("question");
let answerWrapper = document.getElementById("answers");
const baseMuses = ['marty', 'atlas', 'corian', 'tianying', 'zkina', 'ascension', 'worldeater', 'hana', 'pea', 'roshan', 'jeff', 'joni', 'lazuli', 'emily', 'kailey', 'killian', 'elisabeth', 'siegfried', 
    'kavinsky', 'quentin', 'xielian', 'windmaster', 'jackie', 'shauna', 'moriarty', 'obiwan', 
    'diego', 'kirara', 'yuji', 'shoko',
    'leona', 'diana', 'seraphine', 'jayce', 'jinx', 'luxc', 'iso', 'sova', 'killjoy', 'phoenix', 'kayo',
    'hera', 'peitho', 'eos', 'charon'];
let allMuses = [...baseMuses];
let marty = {
  id: 'marty',
  name: 'marty graves',
  status: 'oc',
  description: 'artemis graves, ever-brokenhearted, is technically immortal, but he dies anyway (he cannot help himself), just to be reborn and repeat his stupid mistakes. everything in life he does for poetry and beauty, and love, above all, love.',
  link: 'https://prophetin.carrd.co/#artemis',
  plots: 'unrequited love, mansion in the woods, boarding school au, what we did in the 80s',
  img: ''
}
let atlas = {
  id: 'atlas',
  name: 'atlas arrashan',
  status: 'oc',
  description: 'people call atlas <i>the spellfumbler</i>, thanks to his ability to turn even the easiest magic trick into a full-blown catastrophe. bad luck seems to follow him like a curse, and so it’s not before long that he finds himself all alone.',
  link: 'https://prophetin.carrd.co/#atlas',
  plots: 'partners in the magic school project, d&d au, you need something REALLY specific from this sorcerer and he COULD give it to you except he is dumb',
  img: ''
}
let corian = {
  id: 'corian',
  name: 'corian wayfinder',
  status: 'oc',
  description: 'corian is from a hunting-based society, raised in a poor village and self-sufficient from a young age. when a curse makes it impossible for her to return home, she spends her time traveling and offering her tracking skills for hire.',
  link: 'https://prophetin.carrd.co/#corian',
  plots: 'navigator for hire, hunter for hire, mercenary for hire',
  img: ''
}
let tianying = {
  id: 'tianying',
  name: 'tianying',
  status: 'oc',
  description: 'a prophecy foretells tianying’s ascent to godhood and to the rank of jade emperor, which the current emperor must prevent at all costs. he sends him on wild goosechases and gives him sisyphean tasks to solve, just to keep him out of heaven.',
  link: 'https://prophetin.carrd.co/#tianying',
  plots: 'needing a heavenly helping hand, travelling together (ancient times), travelling together (modern times)',
  img: ''
}
let zkina = {
  id: 'zkina',
  name: 'zkina jervel',
  status: 'oc',
  description: 'zkina lives a quiet life on a calm moon in the central galaxy, when a wormhole on the intergalactic highway accidentally spits her out in our solar system and she has to emergency land on earth, where she has to make due with our underdeveloped tech.',
  link: 'https://prophetin.carrd.co/#zkina',
  plots: 'understanding human culture 101, taken by the fbi, convincing the papers that aliens are real, star wars au',
  img: ''
}
let ascension = {
  id: 'ascension',
  name: 'ascension',
  status: 'oc',
  description: 'ascension is a lonely survivor of a zombie apocalypse, doomed to run from the guilt of their past towards nowhere they belong to. though surviving has made them harsh and mistrusting, they cannot forsake the softness at their core.',
  link: 'https://prophetin.carrd.co/#ascension',
  plots: 'any zombie or post apocalypse universe, video store clerk au, hunger games au',
  img: ''
}
let worldeater = {
  id: 'worldeater',
  name: 'the world eater',
  status: 'oc',
  description: 'the world eater is a being made of hunger. it can only eat, and turn into what it has eaten, to grow bigger and eat the next bigger thing, until one day it is able to eat worlds. as of now, it likes human forms, specifically pretty women.',
  link: 'https://prophetin.carrd.co/#worldeater',
  plots: 'blind date, partners in crime, dinner on me, decadence and shimmer',
  img: ''
}
let pea = {
  id: 'pea',
  name: 'pea qiliari',
  status: 'oc',
  description: 'pea qiliari (<i>star wars/andor</i> based) is well versed in secrets. as a silent worker in hosting and hospitality, many quiet details cross her, which she and her sister feed to the rebellion. as long as the two are together, they are safe.',
  link: 'https://prophetin.carrd.co/#pea',
  plots: 'rebels in hiding, daily life in the rebellion, action threads!',
  img: ''
}
let hana = {
  id: 'hana',
  name: 'hana hyeon',
  status: 'oc',
  description: 'hana doesn’t remember when evil spirits and things started reaching out to her, through her, into her... they just always kind of did. she’s managed to still remain somewhat of a person throughout it, with her own interests and hobbies and all.',
  link: 'https://prophetin.carrd.co/#hana',
  plots: 'cursing someone, helping to lift the curse, live translator for human-demon affairs',
  img: ''
}

let roshan = {
  id: 'roshan',
  name: 'roshan kade',
  status: 'oc',
  description: 'roshan is a laid-back and charming young man who refuses to see <i>having a good time</i> as a failure. perhaps he is too unserious, because his nonchalant ways get him into trouble with the king of the underworld himself, an opponent you’d really rather not have.',
  link: 'https://prophetin.carrd.co/#roshan',
  plots: 'indie musicians, 2-year situationship, sneaking into the underworld, dream communication',
  img: ''
}

let jeff = {
  id: 'jeff',
  name: 'jeff seymour',
  status: 'oc',
  description: 'demi-god street-rat extraordinaire with the biggest mouth (it’s genetic). definitely could be less miserable if he knew how to shut up. the only authority he respects is dinner time. his biggest hobby is annoying people, his biggest problem is that monsters just can’t get enough of him and the gods hate him (that’s also genetic).',
  link: 'https://prophetin.carrd.co/#jeff',
  plots: 'showing up at your house unasked, staying over unasked, randomly giving you my opinion unasked, please can i stay over i’m in a sticky situation for real, percy jackson au',
  img: ''
}
let joni = {
  id: 'joni',
  name: 'joni liu',
  status: 'oc',
  description: 'joni was on the perfect track to be something, and then somebody threw a mentos into her bottle of coke life. with her old reality in shatters and on the run from the authorities, she is slowly piecing together the influences that brought her to this point. too bad she lost the lid for the bottle.',
  link: 'https://prophetin.carrd.co/#joni',
  plots: 'fugitive escape, university rivalry, percy jackson au, game of thrones au, political plots',
  img: ''
}

let lazuli = {
  id: 'lazuli',
  name: 'lazuli jupiter',
  status: 'oc',
  description: 'lazuli is quirky and weird and not like other girls, always has been. she’s the drummer of the fun fresh catchy girl band "the atomic chic" that became an overnight tiktok sensation but then slowly fell apart in the real world. it’s a W for commitment issues, and lazuli now has enough fame and money to be a dirty hollywood/nyc/vegas party brat.',
  link: 'https://prophetin.carrd.co/#lazuli',
  plots: 'concerts!, party fever, coffeeshop au ft. weirdo wannabe songwriter, school concerts, social media au',
  img: ''
}
let emily = {
  id: 'emily',
  name: 'emily kurosawa',
  status: 'oc',
  description: 'making friends as a weird loner goth is hard. but who needs friends when you have the dark art of necromancy? just summon some minions from the dead!. well, while emily is ambitious, she isn’t exactly thorough. eyeballing recipes, winging the pronunciation of spells, leaving out the safety measures she deems unnecessary. it’ll still work, surely.',
  link: 'https://prophetin.carrd.co/#emily',
  plots: 'high school weirdos find each other, let’s get hexin’, messing with the afterlife, legacies au, helloo i brought you back from the dead you have to do as i say',
  img: ''
}
let kailey = {
  id: 'kailey',
  name: 'kailey bose',
  status: 'oc',
  description: 'kailey bose lived at the peak of the pandemic chronically onlineism, and then died a tiktok e-girl with a love for eyeliner and minecraft song parodies. now she haunts the world through xbox messages and spotify playlists, because she can.',
  link: 'https://prophetin.carrd.co/#kailey',
  plots: 'begging the psychic medium to reconnect us, i am in your walls, i am in your phone, why am i not in your arms, ghost hunter au',
  img: ''
}
let killian = {
  id: 'killian',
  name: 'killian dupois',
  status: 'oc',
  description: 'killian is a wizard from a prestigious magic family. he takes their resources and talents with him and then leaves, to make his own name and mark on the world.',
  link: 'https://prophetin.carrd.co/#killian',
  plots: 'keeper of the afterlife, readjusting to society, young naive idealism, au where we are all happy and nothing is bad :)',
  img: ''
}
let elisabeth = {
  id: 'elisabeth',
  name: 'elisabeth báthory',
  status: 'oc',
  description: 'the bathory family has sway in the political sphere of humans and vampires, but even they cannot cover up the bloodshed of their fledgling daughter. nicknamed the blood countess, elisabeth has many centuries to cover up her messes.',
  link: 'https://bathorie.carrd.co/#d',
  plots: 'adopted by the vampire countess, blind date with a vampire, patroness of the arts, historical occultism',
  img: ''
}
let siegfried = {
  id: 'siegfried',
  name: 'prince siegfried',
  status: 'oc',
  description: 'prince siegfried is the platonic ideal of a fairy tale prince. he is noble and valiant, he is in search of love, and above all, he is there for a princess to claim as her prize.',
  link: 'https://prophetin.carrd.co/#siegfried',
  plots: 'barbie movies au, fairy tale au (shrek au), arranged marriage au, trying to fix the unfixable tortured author',
  img: ''
}
let kavinsky = {
  id: 'kavinsky',
  name: 'joseph kavinsky',
  status: 'canon (divergent)',
  description: 'kavinsky from <i>the raven cycle</i>',
  link: '',
  plots: '',
  img: ''
}
let quentin = {
  id: 'quentin',
  name: 'quentin coldwater',
  status: 'canon (divergent)',
  description: 'quentin coldwater from <i>the magicians</i>',
  link: 'https://prophetin.carrd.co/#quentin',
  plots: '',
  img: ''
}
let xielian = {
  id: 'xielian',
  name: 'xie lian',
  status: 'canon',
  description: 'xie lian from <i>heaven official’s blessing (tgcf)</i>',
  link: '',
  plots: '',
  img: ''
}
let windmaster = {
  id: 'windmaster',
  name: 'shi qingxuan',
  status: 'canon',
  description: 'the windmaster from <i>heaven official’s blessing (tgcf)</i>',
  link: '',
  plots: '',
  img: ''
}
let jackie = {
  id: 'jackie',
  name: 'jackie taylor',
  status: 'canon',
  description: 'jackie taylor from <i>yellowjackets</i>',
  link: 'https://prophetin.carrd.co/#yellowjackets',
  plots: '',
  img: ''
}
let shauna = {
  id: 'shauna',
  name: 'shauna shipman',
  status: 'canon',
  description: 'shauna shipman/sadecki from <i>yellowjackets</i>',
  link: 'https://prophetin.carrd.co/#yellowjackets',
  plots: '',
  img: ''
}
let moriarty = {
  id: 'moriarty',
  name: 'james moriarty',
  status: 'canon',
  description: 'james moriarty from <i>young sherlock (2026)</i>',
  link: '',
  plots: '',
  img: ''
}
let obiwan = {
  id: 'obiwan',
  name: 'obi-wan kenobi',
  status: 'canon',
  description: 'obi-wan kenobi from <i>star wars</i>',
  link: 'https://kenobic.carrd.co/#file',
  plots: '',
  img: ''
}
let leona = {
  id: 'leona',
  name: 'leona',
  status: 'canon',
  description: 'leona from <i>league of legends</i>',
  link: 'https://prophetin.carrd.co/#targon',
  plots: '',
  img: ''
}
let diana = {
  id: 'diana',
  name: 'diana',
  status: 'canon',
  description: 'diana from <i>league of legends</i>',
  link: 'https://prophetin.carrd.co/#targon',
  plots: '',
  img: ''
}
let seraphine = {
  id: 'seraphine',
  name: 'seraphine',
  status: 'canon',
  description: 'seraphine from <i>league of legends</i>',
  link: '',
  plots: '',
  img: ''
}
let jayce = {
  id: 'jayce',
  name: 'jayce talis',
  status: 'canon',
  description: 'jayce talis from <i>arcane (league of legends)</i>',
  link: '',
  plots: '',
  img: ''
}
let jinx = {
  id: 'jinx',
  name: 'star guardian jinx',
  status: 'canon',
  description: 'hi! im jinx',
  link: '',
  plots: '',
  img: ''
}
let luxc = {
  id: 'luxc',
  name: 'star guardian lux',
  status: 'canon',
  description: 'lux crownguard, based specifically in the universe of <i>star guardians (league of legends)</i>, was a normal high school girl when suddenly she was tasked with defending the universe from dark forces. with her radiant staff and her friends, she takes on the challenge (without letting her grades drop).',
  plots: 'magical girl shojo, high school dormitory sleepover secrets, saving the world with the power of friendship',
  img: ''
}
let diego = {
  id: 'diego',
  name: 'diego brando',
  status: 'canon',
  description: 'diego brando from <i>jjba: steel ball run</i> is late victorian britains best export in the realm of horseracing. the jockey is meticulous about the sport and has a great eye for the weaknesses of his opponents.',
  plots: 'the wild wild west, rival horse racers, rival anythings, toxic bridgerton au',
  img: ''
}
let kirara = {
  id: 'kirara',
  name: 'kirara hoshi',
  status: 'canon',
  description: 'kirara hoshi from <i>jujutsu kaisen</i> ',
  plots: '',
  img: ''
}
let yuji = {
  id: 'yuji',
  name: 'yuji itadori',
  status: 'canon',
  description: 'yuji itadori from <i>jujutsu kaisen</i> ',
  plots: '',
  img: ''
}
let shoko = {
  id: 'shoko',
  name: 'shoko ieiri',
  status: 'canon',
  description: 'shoko ieiri from <i>jujutsu kaisen</i> ',
  plots: '',
  img: ''
}
let iso = {
  id: 'iso',
  name: 'iso',
  status: 'canon',
  description: 'li zhaoyu aka <i>iso</i> (originally from <i>valorant</i> now inserted into <i>jujutsu kaisen</i>) is a chinese mercenary turned towards redemption. ever calm in his demeanor, he has decided to use his talents for aiding instead of destroying.',
  link: 'https://www.tumblr.com/prophetin/827484144102768640/li-zhaoyu-aka-iso-from-valorant-as?source=share',
  plots: 'mission gone wrong, the daily mundanity between missions, dj au, unconventional teacher gives you a gun',
  img: ''
}
let sova = {
  id: 'sova',
  name: 'sova',
  status: 'canon',
  description: 'sasha novikov aka <i>sova</i> from <i>valorant</i> is a stoic hunter and reconnaissance expert for the valorant protocol, a shadow organization that defends the earth from threats surrounding a superpowered resource called <i>radianite</i>.',
  link: 'https://protocol.carrd.co/#vp-6',
  plots: 'warming up to the assigned bodyguard, missions to alternate timelines, hunting something no longer human',
  img: ''
}
let killjoy = {
  id: 'killjoy',
  name: 'killjoy',
  status: 'canon',
  description: 'klara böhringer aka <i>killjoy</i> from <i>valorant</i> is a german genius inventor who at her young age has invented and used weapons of mass destruction. that will not stop her from being her chipper, positive self, though!',
  link: 'https://protocol.carrd.co/#vp-4',
  plots: 'young geniuses convention, let’s get transhumanist, league of legends duos, berlin rave 10am talks',
  img: ''
}
let phoenix = {
  id: 'phoenix',
  name: 'phoenix',
  status: 'canon',
  description: 'jamie adeyemi aka <i>phoenix</i> from <i>valorant</i> was just a normal british kid when the first light left him with fireblazing powers. ten years later he has them under control, and works for an agent at a shadow organization (the good guys, hopefully).',
  link: 'https://protocol.carrd.co/#vp-9',
  plots: 'friendly competition, intense competition, let’s explore the world, cool jock is secretly a theater kid',
  img: ''
}
let kayo = {
  id: 'kayo',
  name: 'kayo',
  status: 'canon',
  description: 'kay/o from <i>valorant</i> is a robot meant to destroy radiants. it came from earth from a different universe, a parallel timeline where war had been waging. hours of rewiring and reprogramming have made him docile, but only to those who fight by his side.',
  link: 'https://protocol.carrd.co/#vp-17',
  plots: 'helping you with anything you ever wanted a supercomputer for, star wars au, talking to the ai like it’s a therapist (he has feelings too)',
  img: ''
}
let hera = {
  id: 'hera',
  name: 'hera',
  status: 'interpretation',
  description: 'goddess of the skies forced to the sidelines by marriage, humiliated before gods and mortals alike by her husbands’ infidelity and other failings. she is not a villain, but she is proud, and strong enough on her own.',
  link: 'https://prophetin.carrd.co/#myth',
  plots: 'powerful patronage, veterinary au, wedding planner au, teacher au, demigod au, you just literally met a goddess',
  img: ''
}
let peitho = {
  id: 'peitho',
  name: 'peitho',
  status: 'interpretation',
  description: 'persuasion is a woman and she’s more than sexy lingerie and the urge to try a cigarette just once. peitho, inventor of seduction, cajolery and rhetoric, is a busy person. her schedule is filled with gods and mortals calling on her services, politicians needing their hand held and immortals trying to get their spouse into bed.',
  link: 'https://prophetin.carrd.co/#myth',
  plots: 'matchmaker au, you literally have no game it’s kinda entertaining, godly parent au except she’s more of a vodka aunt, business au, i love drama would love to cause it sometime',
  img: ''
}
let eos = {
  id: 'eos',
  name: 'eos',
  status: 'interpretation',
  description: 'every morning, dawn rises in the most beautiful colors the sky has to offer. she is less somber than the moon, more merciful than the sun, a carefree spirit and a warrior nonetheless. but above all she is beauty, extraordinary and breathtaking, so much so that aphrodite herself grows jealous. and what do slighted gods do? they curse you, of course.',
  link: 'https://prophetin.carrd.co/#myth',
  plots: 'what if we eloped rn tee hee <3, a meeting of party royalty, mythology au, stupid head over heels decisions, puppy love',
  img: ''
}
let charon = {
  id: 'charon',
  name: 'charon',
  status: 'interpretation',
  description: 'the afterlife is real and there is a waiting room. draw a number, take your seat, don’t make a scene. this is the only way to handle the influx of souls into the underworld nowadays. since the disoriented newlydead react best to something familiar, he skips the whole grim reaper spiel and goes for the appearance of a young bored underpaid receptionist.',
  link: 'https://prophetin.carrd.co/#myth',
  plots: 'breaking into hades, breaking out of hades, chauffeur au, customer service au, sims4 romance the grim reaper challenge irl, taking ur awkward friend to a bar',
  img: ''
}


let questionNumber = 0;
const questions = [];
    questions.push({
         id: 0,
         qtext: 'Which muse shall I write with?',
         answers: 1,
         a1: 'Start Quiz',
         a1result: ''
      });
      questions.push({
         id: 1,
         qtext: 'Which route would you prefer to go?',
         answers: 2,
         a1: 'Methodical',
         a1result: '',
         a2: 'Soulread',
         a2result: ''
      });
     questions.push({
         id: 2,
         qtext: 'Choose a Season:',
         answers: 4,
         a1: 'Spring ( for hope )',
         a1result: ['ascension',  'jeff', 'emily', 'killian'],
         a2: 'Summer ( for heat )',
         a2result: ['diana', 'sova', 'charon', 'shoko', 'hana'],
         a3: 'Autumn ( for reminiscing ) ',
         a3result: ['jayce', 'shauna', 'jinx', 'hera'],
         a4: 'Winter ( for rest )',
         a4result: ['jackie', 'windmaster', 'phoenix', 'kayo']
      });
      questions.push({
         id: 3,
         qtext: 'CONFLICT!',
         answers: 2,
         a1: 'Avoid',
         a1result: ['corian', 'zkina', 'jeff', 'peitho', 'yuji', 'joni'],
         a2: 'Face',
         a2result: ['windmaster', 'eos', 'marty', 'pea', 'kailey', 'lazuli']
      });
      questions.push({
         id: 4,
         qtext: 'Choose a genre',
         answers: 4,
         a1: 'Gothic Sci-Fi (Tech Noir)',
         a1result: ['atlas', 'eos', 'xielian', 'jeff', 'seraphine', 'jinx', 'sova', 'jackie', 'shauna', 'leona', 'phoenix', 'siegfried'],
         a2: 'Mockumentary',
         a2result: ['marty', 'ascension', 'diana', 'tianying', 'quentin', 'windmaster', 'corian', 'elisabeth', 'peitho', 'kavinsky', 'shauna', 'iso'],
         a3: 'Gentleman Thief Mystery',
         a3result: ['worldeater', 'kailey', 'diana', 'luxc', 'hera', 'atlas', 'zkina', 'joni', 'emily', 'kayo', 'charon', 'jackie',  'hana', 'lazuli', 'roshan'],
         a4: 'Vampire Literature',
         a4result: ['pea', 'moriarty', 'jayce', 'zkina', 'jeff', 'quentin', 'killjoy', 'kirara', 'kayo', 'eos', 'killian', 'xielian', 'seraphine']
      });
      questions.push({
         id: 5,
         qtext: 'Never have I ever...',
         answers: 4,
         a1: '... loved for real',
         a1result: ['marty', 'kailey', 'peitho', 'eos'],
         a2: '... been on the losing end',
         a2result: ['jinx', 'ascension', 'kavinsky', 'obiwan'],
         a3: '... wanted anything with my whole soul',
         a3result: ['elisabeth', 'jackie', 'moriarty', 'hera', 'roshan'],
         a4: '... seen the stars!',
         a4result: ['tianying', 'worldeater', 'kirara', 'pea', 'diana']
      });
      questions.push({
         id: 6,
         qtext: 'The greater wisdom is',
         answers: 4,
         a1: 'Stability',
         a1result: ['emily', 'killian', 'elisabeth', 'moriarty', 'jayce', 'lazuli'],
         a2: 'Curiosity',
         a2result: ['joni', 'obiwan', 'leona', 'sova', 'charon'],
         a3: 'Strength',
         a3result: ['atlas', 'quentin', 'seraphine', 'shoko', 'killjoy', 'roshan'],
         a4: 'Lying',
         a4result: ['corian', 'xielian', 'yuji', 'luxc']
      });
      questions.push({
         id: 7,
         qtext: 'Where can you be found?',
         answers: 4,
         a1: 'In the wind and the water',
         a1result: ['tianying', 'kavinsky', 'charon'],
         a2: 'In the back of a memory',
         a2result: ['marty', 'worldeater', 'killjoy'],
         a3: 'In the highest windows',
         a3result: ['obiwan', 'leona', 'phoenix'],
         a4: 'In the worst places',
         a4result: ['joni', 'yuji', 'luxc']
      });
      questions.push({
         id: 8,
         qtext: 'What could your love fill?',
         answers: 4,
         a1: 'A tin can',
         a1result: ['pea', 'kailey', 'kirara', 'seraphine', 'eos', 'hana'],
         a2: 'A city',
         a2result: ['corian', 'zkina', 'emily', 'leona', 'luxc'],
         a3: 'A world',
         a3result: ['atlas', 'elisabeth', 'jinx', 'hera', 'peitho'],
         a4: 'A galaxy could not hold all my love',
         a4result: ['tianying', 'ascension', 'killian', 'sova', 'kayo']
      });
      
      questions.push({
         id: 9,
         qtext: 'Choose a dynamic:',
         answers: 4,
         a1: 'Two flowerpots on a windowsill',
         a1result: ['killian', 'ascension', 'emily', 'diana'],
         a2: 'Two infinite parallel lines',
         a2result: ['atlas', 'tianying', 'moriarty', 'xielian', 'lazuli'],
         a3: 'Two sides of the same coin',
         a3result: ['marty', 'jeff', 'windmaster', 'killjoy'],
         a4: 'Two balls in a ballpit (one is orange and one is green)',
         a4result: ['ascension', 'kavinsky', 'jackie', 'jayce', 'iso']
      });
      questions.push({
         id: 10,
         qtext: 'Emotion needs to be...',
         answers: 4,
         a1: '... secondary',
         a1result: ['jinx', 'siegfried', 'phoenix', 'windmaster'],
         a2: '... useful',
         a2result: ['quentin', 'shauna', 'tianying', 'xielian', 'lazuli'],
         a3: '... messy',
         a3result: ['zkina', 'joni', 'diego', 'iso'],
         a4: '... communicated',
         a4result: ['worldeater', 'moriarty', 'jackie', 'obiwan']
      });
      questions.push({
         id: 11,
         qtext: 'Do you believe in miracles?',
         answers: 3,
         a1: "Yes, because I've seen them",
         a1result: ['siegfried', 'iso', 'shoko', 'elisabeth'],
         a2: 'Yes, because I believe',
         a2result: ['corian', 'shauna', 'worldeater', 'obiwan', 'kavinsky'],
         a3: 'No',
         a3result: ['tianying', 'kailey', 'quentin', 'xielian'],
         a4: '',
         a4result: []
      });
      questions.push({
         id: 12,
         qtext: 'Do you care for beauty?',
         answers: 4,
         a1: 'Yes! Beauty is everywhere',
         a1result: ['jinx', 'zkina', 'worldeater', 'iso', 'kayo'],
         a2: 'Only as much as everyone does',
         a2result: ['marty', 'corian', 'ascension', 'hana', 'lazuli'],
         a3: 'There are more important things',
         a3result: ['worldeater', 'kailey', 'xielian', 'kirara', 'jackie'],
         a4: 'Cannot say I do',
         a4result: ['tianying', 'roshan', 'siegfried', 'quentin', 'seraphine']
      });
      questions.push({
         id: 13,
         qtext: 'Pick an archetype',
         answers: 4,
         a1: 'Degenerate gaming livestreamer',
         a1result: ['siegfried', 'luxc', 'diana', 'moriarty'],
         a2: 'Overly friendly bellhop',
         a2result: ['diego', 'kirara', 'seraphine', 'sova'],
         a3: 'Curator of a bone collection',
         a3result: ['roshan', 'windmaster', 'yuji', 'phoenix'],
         a4: 'Carefree windchime dancer',
         a4result: ['shoko', 'charon', 'obiwan', 'iso']
      });

      questions.push({
         id: 14,
         qtext: 'Left or Right?',
         answers: 2,
         a1: 'Left',
         a1result: ['roshan', 'shoko', 'diego', 'jayce', 'luxc', 'phoenix'],
         a2: 'Right',
         a2result: ['marty', 'yuji', 'kirara', 'charon', 'moriarty', ],
         a3: '',
         a3result: [],
         a4: '',
         a4result: []
      });

      questions.push({
         id: 15,
         qtext: 'Canon or Original?',
         answers: 2,
         a1: 'Canon',
         a1result: ['marty', 'atlas', 'corian', 'tianying', 'zkina', 'ascension', 'worldeater', 'pea', 'hana', 'jeff', 'joni', 'lazuli', 'emily', 'kailey', 'killian', 'elisabeth', 'roshan', 'siegfried'],
         a2: 'Original',
         a2result: ['kavinsky', 'quentin', 'xielian', 'windmaster', 'jackie', 'shauna', 'moriarty', 'obiwan', 
        'leona', 'diana', 'seraphine', 'jayce', 'jinx', 'luxc', 'iso', 'sova', 'killjoy', 'phoenix', 'kayo',
        'diego', 'kirara', 'yuji', 'shoko', 
        'hera', 'peitho', 'eos', 'charon']
      });
      questions.push({
         id: 16,
         qtext: 'Choose a genre (serious):',
         answers: 4,
         a1: 'Horror',
         a1result: ['atlas', 'corian', 'tianying', 'siegfried', 'xielian', 'windmaster', 'leona', 'diana', 'seraphine', 'jayce', 
        'pea', 'zkina', 'obiwan', 'sova', 'killjoy', 'phoenix', 'kayo', 'diego', 'kirara', 
        'marty', 'jeff', 'joni', 'killian', 'kavinsky', 'quentin', 'jinx', 'luxc', 'hera', 'peitho', 'eos', 'charon'],
         a2: 'High Fantasy',
         a2result: ['ascension', 'worldeater', 'kailey', 'elisabeth', 'jackie', 'shauna', 'moriarty', 'roshan', 'hana',
        'pea', 'zkina', 'obiwan', 'iso', 'sova', 'killjoy', 'phoenix', 'kayo', 'diego', 'kirara', 'yuji', 'shoko', 
        'marty', 'jeff', 'joni', 'emily', 'killian', 'kavinsky', 'quentin', 'jinx', 'luxc', 'hera', 'peitho', 'eos', 'charon'],
         a3: 'Sci-fi',
         a3result: ['ascension', 'worldeater', 'kailey', 'elisabeth', 'jackie', 'shauna', 'moriarty', 'roshan', 'hana',
        'atlas', 'corian', 'tianying','lazuli', 'xielian', 'windmaster', 'leona', 'diana',   'seraphine', 'jayce', 
        'marty', 'jeff', 'joni', 'emily', 'killian', 'kavinsky', 'quentin', 'jinx', 'luxc', 'hera', 'peitho', 'eos', 'charon'],
         a4: 'Magical Realism',
         a4result: ['ascension', 'worldeater', 'kailey', 'elisabeth', 'jackie', 'shauna', 'moriarty', 
        'atlas', 'corian', 'tianying', 'xielian', 'windmaster', 'leona', 'diana',   
        'pea', 'zkina', 'obiwan', 'sova', 'killjoy', 'phoenix', 'kayo']
      });
      questions.push({
         id: 17,
         qtext: 'Choose a tone:',
         answers: 4, 
         a1: 'Introspective',
         a1result: ['atlas', 'zkina', 'emily', 'killjoy',
        'corian', 'worldeater', 'joni', 'kailey', 'windmaster', 'jackie', 'kirara', 'yuji', 
        'leona', 'seraphine', 'jinx', 'iso', 'peitho', 'eos', 'charon', 'roshan', 'jeff', 'diego'],
         a2: 'Silly light-hearted',
         a2result: ['ascension', 'tianying', 'kavinsky', 'quentin', 'shoko', 'obiwan', 'diana', 'hera', 'corian', 'ascension', 
         'pea', 'elisabeth', 'siegfried', 'shauna',   'sova', 'kailey', 'killian', 'windmaster', 'jackie',  'hana',
         'moriarty', 'leona', 'peitho', 'eos'],
         a3: 'Dark',
         a3result: ['marty', 'tianying', 'lazuli', 'xielian', 'diana', 'jayce', 'hera', 
        'atlas', 'jeff', 'killjoy', 'phoenix', 'kayo', 'luxc', 'kirara', 'yuji', 
        'joni', 'kailey', 'leona', 'seraphine', 'peitho', 'eos', 'charon'],
         a4: 'A Healthy Mix',
         a4result: ['marty', 'tianying', 'kavinsky', 'quentin', 'xielian', 'obiwan', 'jayce', 
        'atlas', 'zkina', 'emily', 'phoenix', 'kayo', 'hana',
        'ascension', 'pea', 'elisabeth', 'luxc', 'shauna', 'diego', 'sova']
      });
      questions.push({
         id: 18,
         qtext: 'Choose an ideal dynamic',
         answers: 4,
         a1: 'Romantic',
         a1result: ['killian', 'obiwan', 'kayo', 'shoko', 'diego', 'yuji', 'hera'],
         a2: 'Friendly/Familial',
         a2result: ['jinx', 'corian', 'worldeater', 'hana', 'kavinsky'],
         a3: 'Rivaling',
         a3result: ['marty', 'atlas', 'xielian', 'killjoy', 'siegfried'],
         a4: 'Unlikely',
         a4result: ['jackie', 'leona', 'sova', 'pea', 'iso', 'lazuli']
      });
 
    questions.push({
         id: 19,
         qtext: 'How deep are you expecting the world building to go?',
         answers: 4,
         a1: 'Full immersion',
         a1result: ['marty', 'worldeater', 'hana', 'roshan', 'jeff', 'joni', 'killian', 'sova', 'killjoy', 'phoenix', 'diego', 'kirara', 'kayo'],
         a2: 'Effort to combine both of our worlds',
         a2result: ['ascension', 'emily', 'siegfried', 'quentin', 'jackie', 'shauna', 'seraphine', 'jinx', 'luxc', 'eos', 'lazuli'],
         a3: 'Enough common ground',
         a3result: ['tianying', 'zkina', 'kailey', 'moriarty', 'leona', 'diana', 'jayce', 'hera', 'shoko', 'peitho'],
         a4: 'Superficial or generic',
         a4result: ['atlas', 'corian', 'pea', 'elisabeth', 'kavinsky', 'xielian', 'windmaster', 'obiwan', 'iso', 'charon']
      });

      function showQuestion() {
        let currentQuestion = questions[questionNumber];
        questionWrapper.innerHTML = currentQuestion.qtext;

        for (let i = 0; i < currentQuestion.answers; i++) {
            let answerBtn = document.createElement("div");
            let replies = Object.values(currentQuestion);
            let actualReply;
            if (i == 0) {
              actualReply = 3;
            } else {
              actualReply = 3 + i * 2;
            }
            let actualResult;
            if (i == 0) {
              actualResult = 4;
            } else {
              actualResult = 4 + i * 2;
            }
            
            answerBtn.innerHTML = "<button onclick='nextQuestion(" + replies[actualResult] + ")'>" + replies[actualReply] + "</button>";
            
            console.log(replies[actualResult]);
            answerWrapper.appendChild(answerBtn);
        } 
        
        if (currentQuestion.id == '1') {
              answerWrapper.children[0].innerHTML = "<button onclick='goMethodical()'>Methodical</button>";
              answerWrapper.children[1].innerHTML = "<button onclick='nextQuestion()'>Soulread</button>";
        } 

        answerWrapper.style.marginTop = "-" + answerWrapper.offsetHeight + "px";

      }

function nextQuestion() {
    let charactersToRemove = [];
    for (let i = 0; i < arguments.length; i++) {
      charactersToRemove.push(arguments[i].id);
    }

    console.log(charactersToRemove);

    for (let i = 0; i < charactersToRemove.length; i++) {
      let index = allMuses.indexOf(charactersToRemove[i]);
      if (index !== -1) {
        allMuses.splice(index, 1);
      }
      if (checkEnd() == true) {
        return;
      }
    }

    console.log('muses left: ' + allMuses);

    answerWrapper.innerHTML = "";
    questionNumber++;
    if (questionNumber == 15 && allMuses.length != 1 || questionNumber == 20 && allMuses.length != 1) {
      pickRandomEnd();
      endQuiz();
      return;
    }
    showQuestion();

}

function goMethodical() {
    questionNumber = 15;
    answerWrapper.innerHTML = "";
    showQuestion();
}

function checkEnd() {
if (allMuses.length == 1) {
    pickRandomEnd(); 
    return true;
} else {
  return false;
}
}

function pickRandomEnd() {
  console.log(allMuses);
  let chosenMuse = Math.floor(Math.random() * allMuses.length);
  allMuses = allMuses[chosenMuse];
   console.log(allMuses);
   endQuiz(); 
}

function endQuiz() {
  let lastMuse = eval(allMuses);
  questionWrapper.innerHTML = '<div class="musecard"><a class="musename" href="' + lastMuse.link + '">' + lastMuse.name + '</a> <div class="musestatus">' 
    + lastMuse.status + '</div><div class="musedesc">' + lastMuse.description + '<br/><span>perfect plots: ' + lastMuse.plots + '</span></div></div>';
  answerWrapper.innerHTML = '<button onclick="restart()">Retake</button>';
  console.log("YOU GOT: " + allMuses);
}

function restart() {
  questionNumber = 0;
  allMuses = [...baseMuses];
  nextQuestion();
}
