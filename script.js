const topics = [
  {
    id: "soil-health",
    title: "Soil health",
    category: "Foundation",
    summary: "Healthy soil gives roots space, water, and nutrients.",
    points: [
      "Organic matter improves texture and moisture retention.",
      "Air gaps in soil support oxygen movement to the roots.",
      "Balanced pH helps nutrients become available.",
    ],
    why: "Good soil structure helps vegetables grow steadily and recover from stress.",
  },
  {
    id: "seed-germination",
    title: "Seed germination",
    category: "Growth",
    summary: "Seeds need the right temperature, moisture, and oxygen to wake up.",
    points: [
      "Moisture activates enzymes inside the seed.",
      "Warmth speeds up the metabolic process.",
      "Deep planting can slow emergence and weaken seedlings.",
    ],
    why: "Understanding germination helps gardeners establish strong, uniform crops.",
  },
  {
    id: "crop-rotation",
    title: "Crop rotation",
    category: "Planning",
    summary: "Changing crops between seasons reduces nutrient depletion and disease pressure.",
    points: [
      "Leafy crops and fruiting crops use nutrients differently.",
      "Rotation breaks pest and disease cycles.",
      "Legumes can add nitrogen to the soil.",
    ],
    why: "Rotation makes production more resilient over time.",
  },
  {
    id: "pest-control",
    title: "Integrated pest management",
    category: "Protection",
    summary: "Smart pest control combines prevention, observation, and careful intervention.",
    points: [
      "Inspect plants often to catch problems early.",
      "Encourage beneficial insects whenever possible.",
      "Use targeted treatments instead of broad spraying.",
    ],
    why: "This approach protects crops while limiting harm to beneficial life.",
  },
  {
    id: "nutrition",
    title: "Nutrient balance",
    category: "Feeding",
    summary: "Plants need nitrogen, phosphorus, potassium, and micronutrients in balance.",
    points: [
      "Nitrogen supports leafy growth.",
      "Phosphorus helps roots and flowering.",
      "Potassium strengthens disease resistance and fruit quality.",
    ],
    why: "Balanced nutrition leads to strong development and better yields.",
  },
  {
    id: "harvest-storage",
    title: "Harvesting and storage",
    category: "Post-harvest",
    summary: "Harvesting at the right maturity and storing cool keeps produce fresh longer.",
    points: [
      "Maturity affects flavor, texture, and storage life.",
      "Cool conditions slow respiration and decay.",
      "Good airflow prevents moisture buildup and rot.",
    ],
    why: "Care after harvest reduces waste and preserves quality.",
  },
];

const questions = [
  {
    question: "Which factor most strongly helps a seed germinate successfully?",
    options: [
      "Heavy compaction and deep planting",
      "Warmth, moisture, and oxygen",
      "Complete darkness for several weeks",
    ],
    answer: "Warmth, moisture, and oxygen",
    feedback: "Seeds wake up when they receive the right conditions to activate growth.",
  },
  {
    question: "Why is crop rotation useful in vegetable production?",
    options: [
      "It prevents nutrient depletion and breaks pest cycles",
      "It guarantees higher rainfall",
      "It removes the need for soil testing",
    ],
    answer: "It prevents nutrient depletion and breaks pest cycles",
    feedback: "Rotation helps maintain soil balance and lowers disease pressure.",
  },
  {
    question: "What is the main purpose of organic matter in soil?",
    options: [
      "To make soil completely waterproof",
      "To improve structure, moisture retention, and microbial life",
      "To replace all fertilizer needs",
    ],
    answer: "To improve structure, moisture retention, and microbial life",
    feedback: "Organic matter supports a healthier soil environment for roots.",
  },
];

let selectedTopicId = topics[0].id;
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

const topicList = document.getElementById("topic-list");
const topicSearch = document.getElementById("topic-search");
const conceptTitle = document.getElementById("concept-title");
const conceptBadge = document.getElementById("concept-badge");
const conceptDescription = document.getElementById("concept-description");
const conceptPoints = document.getElementById("concept-points");
const conceptWhy = document.getElementById("concept-why");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizScore = document.getElementById("quiz-score");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuestionButton = document.getElementById("next-question");

function renderTopics() {
  const query = topicSearch.value.trim().toLowerCase();
  const filteredTopics = topics.filter((topic) =>
    topic.title.toLowerCase().includes(query) || topic.summary.toLowerCase().includes(query)
  );

  topicList.innerHTML = "";

  filteredTopics.forEach((topic) => {
    const card = document.createElement("button");
    card.className = `topic-card ${selectedTopicId === topic.id ? "active" : ""}`;
    card.innerHTML = `
      <h4>${topic.title}</h4>
      <p>${topic.summary}</p>
    `;
    card.addEventListener("click", () => {
      selectedTopicId = topic.id;
      renderTopics();
      renderTopicDetail();
    });
    topicList.appendChild(card);
  });
}

function renderTopicDetail() {
  const topic = topics.find((item) => item.id === selectedTopicId) || topics[0];
  conceptTitle.textContent = topic.title;
  conceptBadge.textContent = topic.category;
  conceptDescription.textContent = topic.summary;
  conceptPoints.innerHTML = "";
  topic.points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    conceptPoints.appendChild(li);
  });
  conceptWhy.textContent = topic.why;
}

function renderQuiz() {
  const currentQuestion = questions[currentQuestionIndex];
  quizQuestion.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";
  nextQuestionButton.classList.add("hidden");
  answered = false;
  quizScore.textContent = `Score ${score}/${questions.length}`;

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = option;
    button.addEventListener("click", () => handleAnswer(option));
    quizOptions.appendChild(button);
  });
}

function handleAnswer(selectedOption) {
  if (answered) return;
  answered = true;
  const currentQuestion = questions[currentQuestionIndex];
  const optionButtons = quizOptions.querySelectorAll(".quiz-option");

  optionButtons.forEach((button) => {
    const isCorrect = button.textContent === currentQuestion.answer;
    if (button.textContent === selectedOption && selectedOption === currentQuestion.answer) {
      score += 1;
      button.classList.add("correct");
    } else if (button.textContent === selectedOption) {
      button.classList.add("incorrect");
    } else if (isCorrect) {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  quizScore.textContent = `Score ${score}/${questions.length}`;
  quizFeedback.textContent = currentQuestion.feedback;
  nextQuestionButton.classList.remove("hidden");
}

nextQuestionButton.addEventListener("click", () => {
  currentQuestionIndex += 1;
  if (currentQuestionIndex >= questions.length) {
    currentQuestionIndex = 0;
    score = 0;
    quizFeedback.textContent = "You finished the quiz. Start again to sharpen your skills.";
    quizScore.textContent = `Score 0/${questions.length}`;
    nextQuestionButton.classList.add("hidden");
    renderQuiz();
    return;
  }
  renderQuiz();
});

topicSearch.addEventListener("input", renderTopics);

renderTopics();
renderTopicDetail();
renderQuiz();
