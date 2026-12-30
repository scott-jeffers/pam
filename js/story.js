// The words of the book. Change any line here; nothing else needs to change.
// DOG is the name of Pam's best friend. Rename them in this one place.
const DOG = 'Figo';

// scene: which picture to paint (see scenes.js)   table: the color around the book
// say: what a screen reader says about the picture
const STORY = [
  { scene: 'cover', table: '#1f6675', title: 'Pam Makes Room', text: ['The story of a curious heart, a very good dog, and rather a lot of things.'], say: `Pam and ${DOG} stand on a hill in front of a big yellow sun.` },
  { scene: 'hello', table: '#1f6675', text: ['This is Pam.', `And this is ${DOG}, the best friend Pam ever had, with a heart pure and gold.`], say: `Pam waves. ${DOG}, a curly black dog with a white chest, sits close by.` },
  { scene: 'curious', table: '#4c7a43', text: ['Pam was curious about everything.', 'What was under this? What was over that?', 'And what, oh what, was next?'], say: 'Pam looks at a snail through a magnifying glass.' },
  { scene: 'boat', table: '#1c2a55', text: ['Next was Pam’s favorite word.', 'Next was a river. Next was a mountain. Next was a moon that nobody had waved to yet.', 'So Pam waved.'], say: `Pam and ${DOG} float in a yellow boat and wave at the moon.` },
  { scene: 'flower', table: '#7b6a63', text: ['Pam noticed the ones that others missed. The shy ones. The crooked ones. The one small flower in the crack that everybody stepped over.', '“Oh,” said Pam. “Look at you.”', 'And Pam meant it.'], say: 'People hurry past. Pam sits down beside one small orange flower in the pavement.' },
  { scene: 'keep', table: '#a8432f', text: ['So Pam kept things.', 'A feather, because it was lovely. A rope, because you never know. One boot, because the other one might come back.'], say: 'Pam carries a wobbly armful of things with a feather on top.' },
  { scene: 'dreams', table: '#8a5a2c', text: ['Every single thing was for a dream.', 'The boat was for the river dream. The wheel was for the flying dream. The box of boxes was for all the dreams still to come.'], say: 'Pam looks proudly at a growing collection with a boat hanging above it.' },
  { scene: 'grew', table: '#4b3329', text: ['And the things grew.', 'They grew up the walls. They grew over the window. They grew until ' + DOG + ' had to go to bed backward.'], say: `The page is packed with things. Pam peeks out of the top and ${DOG}’s tail sticks out of the middle.` },
  { scene: 'hop', table: '#5d4a3b', text: ['“Isn’t it a bit much?” said the neighbors.', '“It works,” said Pam.', 'And it did, if you hopped twice, ducked once, and never, ever sneezed.'], say: 'Pam balances on one foot between two leaning towers while the neighbors look in.' },
  { scene: 'night', table: '#141b36', text: ['But at night, when Pam lay down to dream, the dreams kept bumping into the boxes.', 'And Pam, who noticed everything, had not noticed how heavy it all was.'], say: 'Pam lies awake in bed in the dark with the tall pile leaning close.' },
  { scene: 'rain', table: '#4a5c6b', text: ['Some troubles are as big as the weather.', 'You cannot pick up the rain. You cannot fold the wind and put it away.'], say: `Pam and ${DOG} share a red umbrella in the rain.` },
  { scene: 'this', table: '#8d7a5b', text: ['Pam looked at the pile.', '“But this,” said Pam, “I can pick up.”'], say: 'Pam holds one box. Behind Pam is the edge of the pile, and in front is empty white page.' },
  { scene: 'hands', table: '#3f7d78', text: ['Pam told their busy, busy brain, “Hush now. Hands only.”', 'And the hands began. One box. One boot. One box of boxes.', 'Thank you. Goodbye. Thank you. Goodbye.'], say: `Pam carries a box to a loaded wagon. ${DOG} helps with a rope.` },
  { scene: 'hard', table: '#6f6a80', text: ['It was hard. Some things were heavy to lift. Some were only heavy to let go.', `Whenever Pam got lost in the middle, ${DOG} put a wet nose in Pam’s hand, and they began again.`], say: `Pam sits on the floor holding one boot. ${DOG} leans in, nose to hand.` },
  { scene: 'floor', table: '#d09a35', text: ['And then there was a floor.', `(${DOG} had always suspected.)`], say: `The room is empty. ${DOG} sleeps in a patch of sun while Pam holds a broom.` },
  { scene: 'quiet', table: '#a9c4c4', text: ['Pam sat down in the middle of all that nothing.', 'It was quiet in the room.', 'And a little while later, it was quiet in Pam.'], say: `Pam and ${DOG} sit side by side, small, on a nearly empty page.` },
  { scene: 'bloom', table: '#b8486b', text: ['Then, into the quiet, came a dream.', 'It had room to stretch. It had room to turn around.', 'It had room to bloom.'], say: 'An enormous tree of flowers opens above Pam in every color.' },
  { scene: 'give', table: '#4c7a43', text: ['And all the love that Pam had always seen, in the shy ones and the crooked ones, was easier to see now.', 'And Pam had two free hands to carry it.'], say: 'Pam gives an orange flower to a neighbor.' },
  { scene: 'maybe', table: '#a8432f', text: ['Or maybe not.', 'Maybe by Tuesday there was a feather. And a rope. And one very good wheel.', 'Maybe Pam hopped twice and ducked once and was happy that way.'], say: 'Pam hops along happily beside a small new pile.' },
  { scene: 'path', table: '#5c8a8a', text: ['It is hard to say how this story goes.', 'It belongs to Pam, and Pam is still in the middle of it.'], say: `Pam and ${DOG} walk along a path that winds over the hills.` },
  { scene: 'love', table: '#1c2a55', text: ['But we love Pam.', 'We love Pam in the muddle and we love Pam in the clear.', `And whichever way Pam goes, ${DOG} is going too. And so are we.`], say: `Pam hugs ${DOG} on a hill under a sky full of stars.` },
  { scene: 'end', table: '#1f6675', title: 'The End', text: ['“What’s next?” said Pam.'], say: `${DOG}’s tail disappears off the edge of the page. One feather is left behind.` }
];
