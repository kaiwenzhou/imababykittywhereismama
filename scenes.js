// Game scenes data structure
export const scenes = {
  // Scene 1: Start
  start: {
    id: 'start',
    emoji: '😿',
    text: 'you are a baby kitty. you wake up from your nap. mama is gone. the apartment is quiet.',
    choices: [
      { text: 'meow loudly', next: 'meow-loudly' },
      { text: 'look around', next: 'look-around' },
      { text: 'go back to sleep', next: 'go-back-to-sleep' }
    ]
  },

  // Scene 2: Meow loudly
  'meow-loudly': {
    id: 'meow-loudly',
    emoji: '😿📢',
    text: 'MEEEEEEOW!!! MAAAAAMAAAAAAA!!! your voice echoes through the empty apartment. you hear footsteps from upstairs.',
    choices: [
      { text: 'meow louder', next: 'meow-louder' },
      { text: 'hide under couch', next: 'hide-under-couch' },
      { text: 'wait by the door', next: 'wait-by-door' }
    ]
  },

  // Scene 3: Look around
  'look-around': {
    id: 'look-around',
    emoji: '🔍😺',
    text: 'you waddle around on your tiny legs. you see: your food bowl (empty), a toy mouse, and the big door to outside.',
    choices: [
      { text: 'investigate toy mouse', next: 'toy-mouse' },
      { text: 'try to open the door', next: 'try-door' },
      { text: 'knock over the food bowl', next: 'knock-bowl' }
    ]
  },

  // Scene 4: Go back to sleep (ENDING 1)
  'go-back-to-sleep': {
    id: 'go-back-to-sleep',
    emoji: '😴',
    text: 'you curl up in your blanket. when you wake up 3 hours later, mama is home and giving you treats. she never left, she was just in the bathroom.',
    ending: 'THE END - boring ending but you got treats',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Scene 5: Meow louder
  'meow-louder': {
    id: 'meow-louder',
    emoji: '😿📢📢📢',
    text: 'MAAAAAAAAMAAAAAAAAAAA!!! the neighbor knocks on the door. "little kitty are you okay in there???"',
    choices: [
      { text: 'meow at the door', next: 'meow-at-door' },
      { text: 'keep screaming', next: 'keep-screaming' }
    ]
  },

  // Scene 6: Hide under couch
  'hide-under-couch': {
    id: 'hide-under-couch',
    emoji: '🛋️😿',
    text: 'you squeeze your tiny body under the couch. it\'s dark and dusty. you find: 3 lost toy balls, a hair tie, and... is that mama\'s missing sock?',
    choices: [
      { text: 'play with the hair tie', next: 'hair-tie' },
      { text: 'bring sock to mama\'s room', next: 'sock-mission' },
      { text: 'take a dust nap', next: 'dust-nap' }
    ]
  },

  // Scene 7: Wait by the door
  'wait-by-door': {
    id: 'wait-by-door',
    emoji: '🚪😺',
    text: 'you sit patiently by the door, tail wrapped around your tiny paws. you are a very good kitty. you wait. and wait. and wait.',
    choices: [
      { text: 'keep waiting patiently', next: 'patient-ending' },
      { text: 'scratch at the door', next: 'scratch-door' },
      { text: 'give up and find snacks', next: 'find-snacks' }
    ]
  },

  // Scene 8: Investigate toy mouse
  'toy-mouse': {
    id: 'toy-mouse',
    emoji: '🐭😸',
    text: 'you pounce on the toy mouse! you are a fierce hunter! you wrestle it to the ground! you... hear a key in the door. mama is home!',
    ending: 'THE END - mama found you being a fierce hunter. she is very proud.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Scene 9: Try to open the door
  'try-door': {
    id: 'try-door',
    emoji: '🚪😾',
    text: 'you jump at the door handle. you are too tiny. you try again. still too tiny. you try 17 more times. extremely too tiny.',
    choices: [
      { text: 'meow for help', next: 'meow-for-help' },
      { text: 'accept defeat', next: 'accept-defeat' },
      { text: 'try one more time', next: 'door-success' }
    ]
  },

  // Scene 10: Knock over the food bowl
  'knock-bowl': {
    id: 'knock-bowl',
    emoji: '🥣😼',
    text: 'you push the bowl with your paw. it tips. it falls. CRASH! the sound echoes through the apartment. you are chaos incarnate.',
    choices: [
      { text: 'knock over more things', next: 'chaos-path' },
      { text: 'hide from the evidence', next: 'hide-evidence' },
      { text: 'meow innocently', next: 'innocent-meow' }
    ]
  },

  // Scene 11: Meow at the door
  'meow-at-door': {
    id: 'meow-at-door',
    emoji: '😿🚪👤',
    text: 'you meow as loudly as your tiny lungs allow. the neighbor calls your mama. she rushes home. "oh baby kitty i was just getting your favorite treats!"',
    ending: 'THE END - you got rescued by the neighbor AND got treats. perfect ending.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Scene 12: Keep screaming (ENDING 3)
  'keep-screaming': {
    id: 'keep-screaming',
    emoji: '😿📢📢📢📢',
    text: 'you scream so loud the windows vibrate. the neighbor calls animal control. mama arrives just in time. she is very embarrassed but gives you treats anyway.',
    ending: 'THE END - you caused a scene but got treats. worth it?',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Additional scenes for branching paths

  // Hair tie path
  'hair-tie': {
    id: 'hair-tie',
    emoji: '😸💫',
    text: 'you bat the hair tie across the floor. best. toy. ever. you zoom after it. you slide. you crash into mama\'s legs. wait. MAMA IS HOME!',
    ending: 'THE END - mama found you playing. she laughs and gives you chin scratches.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Sock mission
  'sock-mission': {
    id: 'sock-mission',
    emoji: '🧦😺',
    text: 'you drag the sock (almost as big as you) allllll the way to mama\'s room. you are very strong. you are very tired. you nap on the sock. mama finds you there later.',
    ending: 'THE END - mama finds you sleeping on her lost sock. "you are the best detective kitty!" she says.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Dust nap (ENDING 4)
  'dust-nap': {
    id: 'dust-nap',
    emoji: '😴💨',
    text: 'you fall asleep under the couch. mama comes home and can\'t find you. she panics. you wake up to her calling your name and crawl out covered in dust bunnies.',
    ending: 'THE END - you scared mama but she is so happy you are okay (and dusty).',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Patient ending (ENDING 5)
  'patient-ending': {
    id: 'patient-ending',
    emoji: '🚪😺✨',
    text: 'you wait for exactly 43 minutes. the door opens. it\'s mama! "oh my goodness you waited for me like a little angel!" she scoops you up and you purr so loud.',
    ending: 'THE END - patience is a virtue. you are a very good kitty. (best ending)',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Scratch door
  'scratch-door': {
    id: 'scratch-door',
    emoji: '🚪😾',
    text: 'scratch scratch scratch. you make tiny marks on the door. mama will not be happy about this. but maybe she will come home faster?',
    choices: [
      { text: 'scratch more aggressively', next: 'aggressive-scratch' },
      { text: 'stop and feel guilty', next: 'guilty-stop' }
    ]
  },

  // Find snacks
  'find-snacks': {
    id: 'find-snacks',
    emoji: '😺🍪',
    text: 'you waddle to the kitchen. you can\'t reach the counters. you investigate the floor. you find: one (1) piece of kibble. you eat it. it\'s a little dusty but you don\'t care.',
    ending: 'THE END - you fed yourself. you are very independent. mama is proud when she comes home.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Meow for help
  'meow-for-help': {
    id: 'meow-for-help',
    emoji: '😿❓',
    text: 'you meow sadly at the door. no response. you meow again. nothing. you do a tiny, pathetic meow. suddenly, a meow back! another cat outside!',
    choices: [
      { text: 'meow at the cat friend', next: 'cat-friend' },
      { text: 'get scared and hide', next: 'scared-hide' }
    ]
  },

  // Accept defeat
  'accept-defeat': {
    id: 'accept-defeat',
    emoji: '😿💔',
    text: 'you accept that you are too tiny for this world. you lie down dramatically by the door. mama comes home 5 minutes later and thinks you are the cutest thing ever.',
    ending: 'THE END - being dramatic worked. mama gives you extra treats.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Door success! (ENDING 6)
  'door-success': {
    id: 'door-success',
    emoji: '🚪😸✨',
    text: 'you jump with all your might and... THE DOOR OPENS! wait this is scary. the hallway is big. you immediately meow. neighbor finds you and calls mama. adventure complete!',
    ending: 'THE END - you opened the door! you are very strong! (but also you got scared immediately)',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Chaos path (ENDING 7)
  'chaos-path': {
    id: 'chaos-path',
    emoji: '😼💥',
    text: 'you knock over the plant. the magazines. the remote. you are unstoppable. mama comes home to chaos. "what happened here?!" you meow innocently.',
    ending: 'THE END - you destroyed the living room but mama can\'t stay mad at your cute face.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Hide evidence
  'hide-evidence': {
    id: 'hide-evidence',
    emoji: '🛋️😰',
    text: 'you run under the couch. you hear mama come home. "why is the bowl broken?" you stay very still. she finds you. "did you do this?" you meow. she sighs and pets you.',
    ending: 'THE END - the evidence was clear but you are too cute for consequences.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Innocent meow
  'innocent-meow': {
    id: 'innocent-meow',
    emoji: '😇',
    text: 'you sit next to the broken bowl and meow sweetly. "mew?" you say. mama comes home. you look at her with big eyes. she melts. "okay you didn\'t mean to."',
    ending: 'THE END - your innocent act worked perfectly. treats acquired.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // More endings

  // Aggressive scratch (ENDING 8)
  'aggressive-scratch': {
    id: 'aggressive-scratch',
    emoji: '😾💢',
    text: 'you go feral. scratch scratch SCRATCH. your tiny claws make quite a mark. mama comes home. "MY DOOR!" but then she sees your worried face. "...i love you anyway."',
    ending: 'THE END - you damaged property but love conquers all.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Guilty stop
  'guilty-stop': {
    id: 'guilty-stop',
    emoji: '😿💭',
    text: 'you feel bad about the scratches. you sit down and think about what you\'ve done. mama comes home, sees the tiny marks and your guilty face. "it\'s okay baby, i forgive you."',
    ending: 'THE END - you learned about consequences and forgiveness. character growth!',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Cat friend (ENDING 9)
  'cat-friend': {
    id: 'cat-friend',
    emoji: '😺😺',
    text: 'you meow back and forth with the outside cat. you become door friends. mama comes home to find you chirping at the door. "making friends?" you meow yes.',
    ending: 'THE END - you made a friend! mama is proud of your social skills.',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  },

  // Scared hide (ENDING 10)
  'scared-hide': {
    id: 'scared-hide',
    emoji: '😿🫣',
    text: 'stranger danger! you zoom away and hide behind the couch. the other cat leaves. you feel silly. mama comes home and you pretend nothing happened.',
    ending: 'THE END - you were brave in your own way. safety first!',
    choices: [
      { text: 'play again', next: 'start' }
    ]
  }
};

// Start scene ID
export const START_SCENE = 'start';
