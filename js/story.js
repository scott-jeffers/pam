// The words of the book. Change any line here; nothing else needs to change.
// DOG is the name of Pam's best friend. Rename them in this one place.
const DOG = 'Figo';

// scene: which picture to paint (see scenes.js)   table: the color around the book
// paper, ink: page and text colors, used where the story goes dark
// _words between underscores_ are a thing's voice, shown in handwriting
// say: what a screen reader says about the picture
const STORY = [
  { scene: 'cover', table: '#1f6675', title: 'Clean\u00a0Up, Pam', text: [], say: `Pam and ${DOG} stand on a hill in front of a big yellow sun.` },
  { scene: 'hello', table: '#1f6675', text: ['This is Pam.', `This is ${DOG}.`, `${DOG} has a heart pure and gold.`], say: `Pam waves. ${DOG}, a curly black dog with a white chest, sits close by.` },
  { scene: 'flower', table: '#7b6a63', text: ['Pam noticed the little things that everyone else walked past.', '“Oh, look,” said Pam.'], say: 'People hurry past. Pam sits down beside one small orange flower.' },
  { scene: 'river', table: '#a8432f', text: ['_“Remember the bird,”_ said a feather.', '_“You might need me,”_ said a rope.', '_“The river misses you,”_ said a little kayak.', 'So Pam kept them all.'], say: `Pam and ${DOG} paddle a little red kayak through white water between canyon walls. A rope is tied on the back. A great blue heron with gold in its wings flies over them, and one feather floats down.` },
  { scene: 'voices', table: '#4b3329', text: ['More things came, and every one had a voice.', '_Remember me. Fix me. Finish me._', '_Don’t forget. Don’t forget. Don’t forget._'], say: `The page is packed with things, and handwritten words cover all of them. Pam peeks out of the top.` },
  { scene: 'draw', table: '#8a5a2c', text: ['Pam sat down to draw the bird.', '_“Fix me,”_ said the lamp. So Pam got up to fix the lamp.', '_“Finish me,”_ said the book. So Pam put down the lamp.', '_“The river misses you,”_ said the little kayak.', 'It was a busy day. It was even a good day.', 'But the bird had only one wing.'], say: 'Pam sits on the floor and looks away from her drawing, toward a crooked lamp. Her drawing of the great blue heron has one splendid wing, and no other.' },
  { scene: 'loud', table: '#2c2b36', paper: '#d3d0cd', text: ['Pam could not quiet all the voices.'], say: 'Tall piles covered in words stand on both sides. Pam holds her ears and looks at one rope on the floor.' },
  { scene: 'rope', table: '#8d7a5b', text: ['Maybe Pam picked up the rope.', '_“You might need me,”_ said the rope.', '“I know,” said Pam. And she threw it away.', 'The rope was quiet.'], say: `On a bright page, Pam drops the rope into a bin. ${DOG} watches.` },
  { scene: 'only', table: '#8f8a86', text: ['“Goodbye, lamp.” The lamp was quiet.', '“Goodbye, book.” The book was quiet.', 'Sometimes the voices got loud again.', `${DOG} never asked for anything except love.`], say: `Everything Pam kept has gone grey and faint. In the middle, in full color, Pam hugs ${DOG} inside a big golden heart.` },
  { scene: 'room', table: '#d09a35', text: ['And then… there was room.', 'The light came in.', 'It was quiet in the room.', 'It was quiet in Pam.', 'And Pam drew the other wing.'], say: `A bright, nearly empty room. Light pours through an open door. Pam’s drawing of the bird has two wings, ${DOG} sleeps in the sun, and the little kayak waits by the door.` },
  { scene: 'wind', table: '#5c8a8a', text: ['Pam picked up the feather.', '_“Remember the bird,”_ it said.', '“I do,” said Pam. “Birds come. And birds go.”', 'And she gave it to the wind.'], say: 'Outside, Pam lets the feather go on the wind. The great blue heron lands on the bow of the little kayak, wings wide.' },
  { scene: 'wait', table: '#1a1b26', paper: '#8f8e99', text: ['Or maybe Pam left the rope for another day.', 'Then another day came. And another.', 'She never said yes. She never said no.', 'The pile grew, and the voices grew,', 'And the bird still had only one wing.'], say: 'A dim room. The piles are higher and covered in words. Pam sits looking away. The rope and the one-winged drawing lie on the floor.' },
  { scene: 'alone', table: '#07080f', paper: '#0b0c16', ink: '#b9bacb', text: [], say: `A dark room with whispers all over the walls. Pam sits crying, very small. ${DOG} is pressed close against her. The one-winged drawing lies on the floor.` },
  { scene: 'love', table: '#1c2a55', text: ['We can’t quiet the voices for Pam.', 'We love Pam when it is quiet.', 'We love Pam when it is loud.'], say: `Pam hugs ${DOG} on a hill under a big moon and a sky full of stars.` },
  { scene: 'luck', table: '#1f6675', text: ['“Good luck, Pam.”'], say: 'Pam’s two open hands reach toward the rope. Her one-winged drawing lies beside it. Outside the window, the heron looks in.' }
];
