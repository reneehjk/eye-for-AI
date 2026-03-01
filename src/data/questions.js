export const questions = [
  {
    id: 1,
    text: 'Which image is AI-generated?',
    type: 'image-choice',
    aspect: 'portrait',
    options: [
      { id: 'a', label: 'Option A', src: 'brooke-balentine-unsplash.jpg' },
      { id: 'b', label: 'Option B', src: 'fake_brooke.png' },
    ],
    correctAnswer: 'b',
    sourceUrl: 'https://unsplash.com/photos/young-man-with-short-blond-hair-and-glasses-outdoors-7LuPlRljfmM',
    explanation:
      "AI-generated faces tend to share a few telltale traits: near-perfect facial symmetry, flawless skin texture, and unnaturally uniform lighting. Real photographs carry natural imperfections like asymmetry, skin variation, and light that interacts authentically with the surroundings. A good habit is to reverse image search any face that feels too polished. If it returns no matches, it was likely never a real person.",
  },
  {
    id: 2,
    text: 'Which tofu cutting video is AI-generated?',
    type: 'video-choice',
    aspect: 'landscape',
    options: [
      { id: 'a', label: 'Option A', src: 'fake_tofu.mp4' },
      { id: 'b', label: 'Option B', src: 'real_tofu.mp4' },
    ],
    correctAnswer: 'a',
    explanation:
    "A key giveaway in AI-generated food videos is physical impossibility. In this clip, a block of tofu splits cleanly in half on its own even though the knife was simply pushing it to the side. AI video models generate motion frame by frame and often struggle to maintain physical consistency across a full sequence. When watching food content, pay close attention to moments of cutting or breaking. If the food behaves in a way that resets or contradicts what just happened, the video is likely synthetic."
  },
  {
    id: 3,
    text: 'Which biking video is AI-generated?',
    type: 'video-choice',
    aspect: 'landscape',
    options: [
      { id: 'a', label: 'Option A', src: 'fakebike.mp4' },
      { id: 'b', label: 'Option B', src: 'bike.mp4' },
    ],
    correctAnswer: 'a',
    explanation:
      "The AI-generated cycling footage is subtly but meaningfully different from the real thing. The camera moves with an unusual smoothness, with almost no vibration or road feedback, and the lighting lacks the natural glare and shifting shadows you would expect outdoors. Real action footage feels rawer, with a camera that responds to every bump and light that shifts organically. Motion smoothness and lighting authenticity are two of the sharpest tools for spotting AI-generated video.",
  },
  {
    id: 4,
    text: 'Which mukbang video is AI-generated?',
    type: 'video-choice',
    aspect: 'landscape',
    options: [
      { id: 'a', label: 'Option A', src: 'real_muk.mp4' },
      { id: 'b', label: 'Option B', src: 'AI_Mukbang.mp4' },
    ],
    correctAnswer: 'b',
    explanation:
      "AI-generated mukbang content often has an over-rendered quality. Food surfaces appear unnaturally glossy and skin takes on a smooth, shiny texture that does not behave the way real skin does under light. Real footage retains natural variation in tone and texture. The food itself is also a useful signal, as AI tends to render it idealized and plastic-looking with a sheen that gives it away. When in doubt, look at the hands and food simultaneously, since both are areas where AI models frequently struggle.",
  },
  {
    id: 5,
    text: 'Which video of this woman is AI-generated?',
    type: 'video-choice',
    aspect: 'landscape',
    options: [
      { id: 'a', label: 'Option A', src: 'woman.mp4' },
      { id: 'b', label: 'Option B', src: 'fakewoman.mp4' },
    ],
    correctAnswer: 'b',
    explanation:
      "This one is tough, and it is okay if it tripped you up. Detecting AI-generated faces takes practice, especially as the technology improves rapidly. Look for the usual suspects: skin that appears too smooth, lighting that feels too even, and facial features that are almost perfectly symmetrical. With videos of women specifically, hair is a great thing to focus on. AI-generated hair often moves in ways that feel slightly off, falling or swaying without the natural weight and randomness of real strands. That said, AI is getting noticeably better at rendering hair, so this tell is becoming less reliable over time. When hair looks convincing, shift your attention back to skin texture, blinking patterns, and the edges of the face where AI models tend to struggle most.",
  },
];
