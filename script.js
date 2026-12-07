
// Interaction 1: I added 128 names across eight different styles.
// Interaction 2: I organized them so the names fit their categories.
const names = {
  cute: [
    "Mochi", "Mimi", "Bubbles", "Peaches",
    "Daisy", "Poppy", "Tilly", "Pip",
    "Suki", "Teddy", "Pudding", "Snuggles",
    "Button", "Sprinkles", "Fluffy", "Toffee"
  ],

  funny: [
    "Sir Fluffington", "Chicken Nugget",
    "Meowzilla", "Pickles", "Waffles",
    "Potato", "Captain Quack", "Sir Oinks-a-Lot",
    "Count Cluckula", "Moo-dini",
    "Biscuit Bandit", "Professor Paws",
    "Goose Almighty", "Tiny Tornado",
    "Bark Twain", "Eggbert"
  ],

  fancy: [
    "Princess Cherry", "Duchess Pearl",
    "Lord Theodore", "Lady Venus",
    "Sir Valentino", "Countess Ruby",
    "Prince Oliver", "Madame Rose",
    "Lady Magnolia", "Duke Winston",
    "Baroness Violet", "Marquis Jasper",
    "Lady Celeste", "Queen Arabella",
    "Lady Seraphina", "Earl Montgomery"
  ],

  // I kept Spanish and Hispanic names in their own category.
  hispanic: [
    "Canela", "Panchito", "Lupita",
    "Frijolito", "Chispa", "Pepito",
    "Paloma", "Cielito", "Güero",
    "Chiquita", "Solcito", "Benito",
    "Pepita", "Bombón", "Nachito",
    "Florcita"
  ],

  food: [
    "Cinnamon Roll", "Marshmallow",
    "Dumpling", "Cupcake", "Noodle",
    "Brownie", "Jellybean", "Pancake",
    "Truffle", "Mango", "Cookie",
    "Sesame", "Peanut", "Pretzel",
    "Muffin", "Biscotti"
  ],

  nature: [
    "Willow", "Clover", "Maple", "Pebble",
    "River", "Fern", "Acorn", "Sunny",
    "Blossom", "Aspen", "Stormy", "Ivy",
    "Coral", "Sage", "Meadow", "Breeze"
  ],

  // I replaced names that didn't feel vintage enough to me.
  vintage: [
    "Mabel", "Ethel", "Beatrice", "Matilda",
    "Clementine", "Pearl", "Opal",
    "Florence", "Nellie", "Gertrude",
    "Agnes", "Edith", "Harriet",
    "Winifred", "Mildred", "Dorothy"
  ],

  magical: [
    "Stardust", "Moonbeam", "Pixie",
    "Comet", "Nova", "Twinkle", "Merlin",
    "Mystic", "Aurora", "Glimmer",
    "Cosmo", "Eclipse", "Fable",
    "Ember", "Rune", "Zephyr"
  ]
};

// Interaction 3: I added an emoji and label for every animal.
const animals = {
  cat: { emoji: "🐱", label: "CAT" },
  dog: { emoji: "🐶", label: "DOG" },
  rabbit: { emoji: "🐰", label: "RABBIT" },
  duck: { emoji: "🦆", label: "DUCK" },
  chicken: { emoji: "🐔", label: "CHICKEN" },
  goat: { emoji: "🐐", label: "GOAT" },
  cow: { emoji: "🐮", label: "COW" },
  sheep: { emoji: "🐑", label: "SHEEP" },
  pig: { emoji: "🐷", label: "PIG" },
  horse: { emoji: "🐴", label: "HORSE" },
  bird: { emoji: "🐦", label: "BIRD" },
  "guinea pig": { emoji: "🐹", label: "GUINEA PIG" },
  "other pet": { emoji: "🐾", label: "PET" }
};

// I connected the buttons and dropdowns to my HTML.
const animalSelect = document.getElementById("animal");
const styleSelect = document.getElementById("style");

const generateButton = document.getElementById("generate-btn");
const surpriseButton = document.getElementById("surprise-btn");
const retryButton = document.getElementById("retry-btn");
const copyButton = document.getElementById("copy-btn");

const animalEmoji = document.getElementById("animal-emoji");
const petLabel = document.getElementById("pet-label");
const nameDisplay = document.getElementById("pet-name");
const messageDisplay = document.getElementById("result-message");
const copyMessage = document.getElementById("copy-message");
const nameCounter = document.getElementById("name-counter");

// Interaction 2: I made sure names don't repeat until each list is used.
const remainingNames = {};
const lastNames = {};

let currentName = "";

// I used a shuffle function to mix up the names.
function shuffleNames(nameList) {
  const shuffled = [...nameList];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] =
      [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled;
}

// I update the animal display when someone makes a selection.
function updateAnimal() {
  const selectedAnimal = animals[animalSelect.value];

  animalEmoji.textContent = selectedAnimal.emoji;
  petLabel.textContent =
    `YOUR ${selectedAnimal.label} IS READY!`;
}

// I added a counter so visitors can see how many names are left.
function updateCounter() {
  const style = styleSelect.value;

  const remaining = remainingNames[style]
    ? remainingNames[style].length
    : names[style].length;

  if (remaining === 0) {
    nameCounter.textContent =
      "All names in this style used! The next click starts a new round.";
  } else {
    nameCounter.textContent =
      `${remaining} names left in this style before a new round`;
  }
}

// I generate a name from only the selected style.
function generateName() {
  const animal = animalSelect.value;
  const style = styleSelect.value;
  const availableNames = names[style];

  // I create a new shuffled list when all names have been used.
  if (
    !remainingNames[style] ||
    remainingNames[style].length === 0
  ) {
    remainingNames[style] = shuffleNames(availableNames);

    // I prevent a name from repeating across two rounds.
    if (
      remainingNames[style].length > 1 &&
      remainingNames[style][0] === lastNames[style]
    ) {
      [remainingNames[style][0], remainingNames[style][1]] =
        [remainingNames[style][1], remainingNames[style][0]];
    }
  }

  const selectedName = remainingNames[style].shift();

  lastNames[style] = selectedName;
  currentName = selectedName;

  // I show the name without refreshing the website.
  nameDisplay.textContent = selectedName;
  messageDisplay.textContent =
    `A perfect name for your ${animal}!`;

  updateAnimal();
  updateCounter();

  copyButton.disabled = false;
  copyMessage.textContent = "";
}

// Interaction 3: I made Surprise Me choose different options.
function pickDifferentOption(selectElement) {
  const currentValue = selectElement.value;

  const options = Array.from(selectElement.options)
    .map(option => option.value)
    .filter(value => value !== currentValue);

  const randomIndex = Math.floor(
    Math.random() * options.length
  );

  return options[randomIndex];
}

// I made one button change the animal, style, and name.
function surpriseMe() {
  animalSelect.value = pickDifferentOption(animalSelect);
  styleSelect.value = pickDifferentOption(styleSelect);

  generateName();
}

// Interaction 3: I added a way to copy a name I like.
async function copyName() {
  if (!currentName) {
    return;
  }

  try {
    await navigator.clipboard.writeText(currentName);

    copyMessage.textContent =
      `"${currentName}" copied! ♡`;
  } catch (error) {
    copyMessage.textContent =
      "Copy didn't work. You can select the name and copy it manually.";
  }
}

// I clear the old name when someone changes their selections.
function resetResult() {
  currentName = "";

  nameDisplay.textContent = "???";
  messageDisplay.textContent =
    "Click Generate Name to reveal a new name!";

  copyButton.disabled = true;
  copyMessage.textContent = "";

  updateAnimal();
  updateCounter();
}

// Interaction 2: I made Try Another a working button.
// Interaction 3: I connected the Surprise and Copy buttons.
generateButton.addEventListener("click", generateName);
retryButton.addEventListener("click", generateName);
surpriseButton.addEventListener("click", surpriseMe);
copyButton.addEventListener("click", copyName);

animalSelect.addEventListener("change", resetResult);
styleSelect.addEventListener("change", resetResult);

// I show the correct animal when my website first opens.
resetResult();
