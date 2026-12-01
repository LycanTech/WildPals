export type Animal = {
  id: string;
  name: string;
  emoji: string;
  sound: string;
  fact: string;
  habitat: string;
};

export const ANIMALS: Animal[] = [
  { id: "lion", name: "Lion", emoji: "🦁", sound: "Roar!", fact: "A lion's roar can be heard from 5 miles away.", habitat: "Savanna" },
  { id: "elephant", name: "Elephant", emoji: "🐘", sound: "Trumpet!", fact: "Elephants are the largest land animals on Earth.", habitat: "Savanna & Forest" },
  { id: "penguin", name: "Penguin", emoji: "🐧", sound: "Honk!", fact: "Penguins can't fly, but they swim like torpedoes.", habitat: "Antarctica" },
  { id: "panda", name: "Panda", emoji: "🐼", sound: "Bleat!", fact: "Giant pandas spend 10 to 16 hours a day eating bamboo.", habitat: "China's mountain forests" },
  { id: "fox", name: "Fox", emoji: "🦊", sound: "Yip!", fact: "Foxes use the Earth's magnetic field to hunt.", habitat: "Forests & fields" },
  { id: "dolphin", name: "Dolphin", emoji: "🐬", sound: "Click!", fact: "Dolphins call each other by name with signature whistles.", habitat: "Ocean" },
];
