// The words of the book. Change any line here; nothing else needs to change.
// DOG is the name of Pam's best friend. Rename them in this one place.
const DOG = 'Figo';

// scene: which picture to paint (see scenes.js)   table: the color around the book
// paper, ink: page and text colors, used where the story goes dark
// say: what a screen reader says about the picture
const STORY = [
  { scene: 'cover', table: '#1f6675', title: 'Pam Makes Room', text: [], say: `Pam and ${DOG} stand on a hill in front of a big yellow sun.` },
  { scene: 'hello', table: '#1f6675', text: ['This is Pam.', `This is ${DOG}.`, `${DOG} has a heart pure and gold.`], say: `Pam waves. ${DOG}, a curly black dog with a white chest, sits close by.` },
  { scene: 'curious', table: '#4c7a43', text: ['Pam loved to look.', '“What is this? What is that?”'], say: 'Pam looks at a snail through a magnifying glass.' },
  { scene: 'boat', table: '#1c2a55', text: ['Pam loved to dream.', '“Hello, moon!”'], say: `Pam and ${DOG} float in a yellow boat and wave at the moon.` },
  { scene: 'flower', table: '#7b6a63', text: ['Pam saw the small things.', '“Hello, you.”'], say: 'People hurry past. Pam sits down beside one small orange flower.' },
  { scene: 'keep', table: '#a8432f', text: ['Pam kept a feather.', 'Pam kept a rope.', 'Pam kept one boot.'], say: 'Pam carries a box, with a feather on top. A rope is on the ground and a boot is in the dog’s mouth.' },
  { scene: 'dreams', table: '#8a5a2c', text: ['“Just in case,” said Pam.'], say: 'Pam looks proudly at a growing pile with a boat hanging above it.' },
  { scene: 'grew', table: '#4b3329', text: ['And more.', 'And more.', 'And more.'], say: `The page is packed with things. Pam peeks out of the top and ${DOG}’s tail sticks out of the middle.` },
  { scene: 'dim', table: '#23242e', paper: '#c9c6c4', text: ['It got dark inside.'], say: 'Tall piles cover the window. Pam stands small and still in the last thin strip of light.' },
  { scene: 'apart', table: '#1a1b26', paper: '#a3a2ab', text: ['There was no room to play.', `There was no room for ${DOG}.`], say: `A wall of things stands between Pam and ${DOG}. Each sits alone, looking down.` },
  { scene: 'night', table: '#10121f', paper: '#262941', ink: '#dcdbe6', text: ['There was no room to dream.'], say: 'Pam lies awake in the dark, alone, with the pile leaning over the bed.' },
  { scene: 'alone', table: '#07080f', paper: '#0b0c16', ink: '#b9bacb', text: ['Pam felt very small.', 'And very, very sad.'], say: 'Pam sits crying, tiny and alone, in the middle of a great darkness.' },
  { scene: 'rain', table: '#2f3a45', paper: '#465662', ink: '#eef2f4', text: ['Pam could not stop the rain.'], say: `Rain pours down. ${DOG} has come to sit beside Pam under the umbrella.` },
  { scene: 'this', table: '#8d7a5b', text: ['But Pam could pick up', 'one box.'], say: 'Pam holds one box on a clean, bright page.' },
  { scene: 'hands', table: '#3f7d78', text: ['Then one more.', '“Thank you. Goodbye.”'], say: `Pam carries a box to a loaded wagon. ${DOG} helps with a rope.` },
  { scene: 'hard', table: '#6f6a80', text: ['Some things were hard.', `${DOG} stayed close.`], say: `Pam sits on the floor holding one boot. ${DOG} leans in, nose to hand.` },
  { scene: 'floor', table: '#d09a35', text: ['And then…', 'a floor!'], say: `The room is empty. ${DOG} sleeps in a patch of sun while Pam holds a broom.` },
  { scene: 'quiet', table: '#a9c4c4', text: ['Pam took a big breath.', 'It was quiet.'], say: `Pam and ${DOG} sit side by side, small, on a nearly empty page.` },
  { scene: 'bloom', table: '#b8486b', text: ['And the dreams came back.'], say: 'An enormous tree of flowers opens above Pam in every color.' },
  { scene: 'give', table: '#4c7a43', text: ['Pam had room now.', 'Room to give love away.'], say: 'Pam gives an orange flower to a neighbor.' },
  { scene: 'maybe', table: '#a8432f', text: ['Will the pile come back?', 'Maybe. Maybe not.'], say: 'Pam hops along happily beside a small new pile.' },
  { scene: 'love', table: '#1c2a55', text: ['We love Pam.', 'We love Pam always.'], say: `Pam hugs ${DOG} on a hill under a sky full of stars.` },
  { scene: 'end', table: '#1f6675', title: 'The End', text: ['“What’s next?” said Pam.'], say: `${DOG}’s tail disappears off the edge of the page. One feather is left behind.` }
];
