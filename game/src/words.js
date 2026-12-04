// ECHO word lists: five categories, about fifty common words each.
// Every word is lowercase, 3-8 letters, and belongs to its category.
// The chain rule only ever asks "starts with these two letters", so the
// lists are dense in shared bigrams (er, on, an, in, ar, al, en, or, el).

export const CATEGORIES = ['Animals', 'Food', 'Places', 'Objects', 'Actions'];

export const WORDS = {
  Animals: [
    'alpaca', 'badger', 'bear', 'beaver', 'bison', 'camel', 'cobra', 'cougar',
    'coyote', 'dingo', 'dolphin', 'donkey', 'eagle', 'elephant', 'ermine',
    'falcon', 'ferret', 'flamingo', 'fox', 'gecko', 'giraffe', 'gorilla',
    'hamster', 'heron', 'hyena', 'jaguar', 'kangaroo', 'koala', 'lemur',
    'leopard', 'lion', 'llama', 'lizard', 'magpie', 'monkey', 'moose',
    'mouse', 'newt', 'octopus', 'ostrich', 'otter', 'owl', 'panda', 'parrot',
    'penguin', 'puma', 'python', 'quail', 'rabbit', 'raccoon', 'raven',
    'salmon', 'shark', 'sheep', 'snake', 'sparrow', 'spider', 'squirrel',
    'tiger', 'turtle', 'viper', 'walrus', 'zebra',
  ],
  Food: [
    'apple', 'apricot', 'avocado', 'bacon', 'bagel', 'banana', 'basil',
    'beans', 'beef', 'biscuit', 'bread', 'broccoli', 'butter', 'cabbage',
    'cake', 'candy', 'carrot', 'cheese', 'cherry', 'chicken', 'chilli',
    'chocolate', 'cinnamon', 'coconut', 'coffee', 'cookie', 'corn', 'cream',
    'cucumber', 'curry', 'donut', 'egg', 'fig', 'garlic', 'ginger', 'grapes',
    'honey', 'jam', 'kiwi', 'lemon', 'lentil', 'lettuce', 'lime', 'mango',
    'melon', 'milk', 'mint', 'muffin', 'mushroom', 'noodles', 'nuts',
    'olive', 'onion', 'orange', 'pasta', 'peach', 'pear', 'peas', 'pepper',
    'pickle', 'pie', 'pizza', 'plum', 'popcorn', 'potato', 'pumpkin',
    'rice', 'salad', 'salmon', 'salsa', 'salt', 'sandwich', 'sauce',
    'sausage', 'soup', 'spinach', 'steak', 'sugar', 'taco', 'tea', 'toast',
    'tomato', 'tuna', 'turkey', 'vanilla', 'waffle', 'walnut', 'wheat',
    'yogurt', 'zucchini',
  ],
  Places: [
    'airport', 'alley', 'annex', 'attic', 'bakery', 'bank', 'beach', 'bridge',
    'cafe', 'castle', 'cave', 'chapel', 'church', 'cinema', 'city', 'cliff',
    'clinic', 'desert', 'elevator', 'enclave', 'farm', 'forest', 'garden',
    'harbor', 'hill', 'hospital', 'hotel', 'inn', 'island', 'jungle', 'lake',
    'levee', 'library', 'mall', 'market', 'meadow', 'mountain', 'museum',
    'ocean', 'office', 'onsen', 'opera', 'orchard', 'palace', 'park', 'plaza',
    'port', 'prairie', 'prison', 'ranch', 'resort', 'retreat', 'river', 'road',
    'school', 'shore', 'square', 'stadium', 'station', 'store', 'street',
    'studio', 'temple', 'theater', 'tower', 'town', 'trail', 'tunnel',
    'valley', 'venue', 'village', 'volcano', 'waterfall', 'zoo',
  ],
  Objects: [
    'anchor', 'armchair', 'balloon', 'basket', 'blanket', 'book', 'bottle',
    'bowl', 'box', 'camera', 'candle', 'chair', 'clock', 'compass',
    'computer', 'cup', 'curtain', 'desk', 'door', 'drum', 'earring',
    'envelope', 'eraser', 'fan', 'flag', 'guitar', 'hammer', 'hat',
    'helmet', 'ink', 'jacket', 'key', 'kite', 'knife', 'lamp', 'laptop',
    'letter', 'magnet', 'mirror', 'needle', 'notebook', 'organ', 'pen',
    'pencil', 'phone', 'piano', 'pillow', 'plate', 'radio', 'rope', 'rug',
    'scissors', 'shirt', 'shoes', 'sofa', 'spoon', 'table', 'telescope',
    'tent', 'towel', 'toy', 'trumpet', 'umbrella', 'vase', 'wallet', 'watch',
    'window',
  ],
  Actions: [
    'answer', 'ask', 'bake', 'balance', 'bounce', 'build', 'call', 'carry',
    'catch', 'chase', 'climb', 'close', 'cook', 'count', 'crawl', 'dance',
    'dig', 'dive', 'draw', 'dream', 'drink', 'drive', 'eat', 'enjoy',
    'explore', 'fall', 'farm', 'fetch', 'fight', 'find', 'fish', 'fix',
    'fly', 'follow', 'gather', 'give', 'glow', 'grab', 'grow', 'guess',
    'guide', 'help', 'hide', 'hike', 'hold', 'hop', 'hunt', 'hurry',
    'invent', 'jog', 'jump', 'kick', 'kiss', 'laugh', 'learn', 'leap',
    'lift', 'listen', 'live', 'look', 'love', 'make', 'meet', 'move',
    'open', 'paint', 'play', 'push', 'read', 'ride', 'run', 'sail',
    'search', 'sell', 'send', 'sing', 'sit', 'skate', 'sleep', 'slide',
    'smile', 'speak', 'stand', 'swim', 'swing', 'take', 'talk', 'teach',
    'think', 'throw', 'travel', 'try', 'turn', 'walk', 'watch', 'win',
    'work', 'write', 'yell', 'zoom',
  ],
};

/** All words, lowercased, with their category attached. */
export const ALL_WORDS = CATEGORIES.flatMap((cat) =>
  WORDS[cat].map((word) => ({ word, category: cat })),
);

/** Words of one category that start with `bigram` and are not in `used`. */
export function candidates(category, bigram, used) {
  return WORDS[category].filter(
    (w) => w.startsWith(bigram) && !used.has(w),
  );
}
