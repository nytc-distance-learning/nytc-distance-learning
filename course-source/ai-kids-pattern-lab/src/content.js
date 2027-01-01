export const chapters=[
  {
    "short": "Meet Pip",
    "tag": "MISSION BRIEF",
    "time": "5 minutes",
    "title": "A little robot.<br>A big learning mission.",
    "description": "Our classroom needs a shape sorter. Can we teach Pip to tell circles from triangles—even when the colors change?",
    "pip": "I am a pretend robot character. The small model behind me really learns from the examples you choose.",
    "classTitle": "Think. Pair. Predict.",
    "classPrompt": "With a partner, name something a computer can help sort. What examples would you give it? Choose a speaker and an example keeper.",
    "audio": "Hey, team. Meet Pip. Today, we're going to teach this little robot to sort shapes. Sounds easy, right? Here's the catch. Pip learns from the examples we choose, and it might notice the wrong pattern. Your job is to train it, test it, and help it improve. Grab a partner. What examples would you start with?"
  },
  {
    "short": "Give examples",
    "tag": "CHALLENGE 01 · TRAIN",
    "time": "10 minutes",
    "title": "Every example<br>teaches a pattern.",
    "description": "Tap all four labeled cards to give Pip its first training set. A label tells the model which group an example belongs to.",
    "pip": "These examples have both a color and a number of corners. Which clue will my model use?",
    "classTitle": "Be the training team.",
    "classPrompt": "Partner A points to a card. Partner B says its shape label. Swap roles after two cards. Before training, predict which clue Pip might use.",
    "audio": "Let's give Pip a few examples. Tap each card, and look at its label. Circle. Triangle. Now, take a closer look. Every circle is blue. Every triangle is orange. So, which clue might Pip use? The shape? Or the color? Make a prediction with your partner. Then, train Pip."
  },
  {
    "short": "Test guesses",
    "tag": "CHALLENGE 02 · TEST",
    "time": "7 minutes",
    "title": "New shapes.<br>A surprising guess.",
    "description": "These are fresh test cards, separate from training. First predict Pip’s guess for an orange circle. Then run all four tests.",
    "pip": "Good scientists test with examples the model has not trained on. A wrong guess gives us a clue!",
    "classTitle": "Make a human prediction.",
    "classPrompt": "Hold up one finger if Pip will guess “circle” for an orange circle, or two for “triangle.” Explain your reason before revealing the results.",
    "audio": "Time for a test. Here's an orange circle. We know it's a circle. But what will Pip guess? Think about those first examples. Make your choice before you reveal the results. Then, look at all four test cards. Which guesses matched? Which ones didn't? A mistake gives us something useful to investigate."
  },
  {
    "short": "Improve data",
    "tag": "CHALLENGE 03 · IMPROVE",
    "time": "10 minutes",
    "title": "Better examples.<br>Better questions.",
    "description": "Help Pip learn that color does not decide the shape. Add the missing combinations, retrain, and compare results on the same test set.",
    "pip": "More of the same is not always better. Try examples that challenge the pattern I learned.",
    "classTitle": "Build a better training set.",
    "classPrompt": "Draw an orange circle and a blue triangle. Explain how these examples challenge the first model. Add them to your team’s paper prototype.",
    "audio": "Okay, how can we help? Let's try some examples Pip hasn't seen in training. An orange circle. A blue triangle. Those challenge the color pattern. Add the cards, and train again. We'll use the same test, so we can make a fair comparison. Did the results improve? Good. Now, what else should we test before trusting our sorter?"
  },
  {
    "short": "Earn your badge",
    "tag": "MISSION DEBRIEF",
    "time": "8 minutes",
    "title": "You’re the human<br>in the learning loop.",
    "description": "Complete three quick challenges. Then explain one improvement using evidence, or discuss it aloud with your teacher.",
    "pip": "Our tiny model does not think or understand like a person. People must check its results and decide how to use them.",
    "classTitle": "Project page + exit ticket.",
    "classPrompt": "Sketch an AI helper for your class. Add two labeled examples, one fresh test, and a situation where a person should check its answer. Share one limitation.",
    "audio": "Look at what you did. You trained a model, found a mistake, and tried a better idea. Now, let's explain it. Answer the three questions. Then tell your partner what changed, and what evidence you noticed. You can write your explanation or share it with your teacher. Finally, sketch an AI helper for your classroom. What would it do? And when should a person check its answer?"
  }
];
export const quiz=[
  {
    "q": "Pip guessed “triangle” for an orange circle. What should we investigate first?",
    "choices": [
      "Whether the examples accidentally taught color",
      "Whether Pip was feeling tired",
      "Whether circles stopped being circles"
    ],
    "correct": 0,
    "why": "The first training set connected blue with circles and orange with triangles. The model learned that shortcut."
  },
  {
    "q": "Which addition best challenges the color shortcut?",
    "choices": [
      "Ten more blue circles",
      "Orange circles and blue triangles",
      "The same four examples again"
    ],
    "correct": 1,
    "why": "New color-and-shape combinations help separate the useful shape clue from the color shortcut."
  },
  {
    "q": "The improved model gets 4 out of 4. What can we conclude?",
    "choices": [
      "It will always be correct",
      "It understands all shapes like a human",
      "It worked on these four tests; we should test more"
    ],
    "correct": 2,
    "why": "Four successful tests are limited evidence. New shapes, colors, or different tasks may reveal other mistakes."
  }
];
