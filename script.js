const startScreen = document.getElementById("start-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const GameScreen = document.getElementById("gameplay-screen");
const ending = document.getElementById("ending");
const finalScoreSpan = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const satifaction = document.getElementById("satifaction");
const answersContainer = document.getElementById("answers-container");
const question = document.getElementById("question");
const body=document.body

const quizQuestions = [
  {
    question: "你走进教室，看到她一个人坐在窗边。阳光照在她的头发上，你决定——",
    answers: [
      { text: "假装路过，其实紧张得要死。", correct: false },
      { text: "鼓起勇气，直接走过去聊天。", correct: true },
      { text: "先发个表情包试探一下气氛。", correct: false },
      { text: "默默坐在后排观察十分钟。", correct: false },
    ],
  },
  {
    question: "她抬头看了你一眼，笑着说：“哟，你也来这么早啊？”你要怎么回答？",
    answers: [
      { text: "“哈哈，对啊对啊，我每天都这么早！”（其实你刚迟到）", correct: false },
      { text: "“因为我想见你。”（直球）", correct: true },
      { text: "“宿舍没水了。”（真实但糟糕）", correct: false },
      { text: "“早上空气好嘛～”", correct: false },
    ],
  },
  {
    question: "她轻轻笑了笑，然后问：“那你昨晚在干嘛？”你：",
    answers: [
      { text: "“在想你。”（稳准狠）", correct: true },
      { text: "“在打游戏。”（诚实，但你死了。）", correct: false },
      { text: "“在背微积分。”（她沉默了。）", correct: false },
      { text: "“不记得了，可能在梦里见你？”", correct: false },
    ],
  },
  {
    question: "她突然说：“其实我早就知道你喜欢我了。”你慌了，决定——",
    answers: [
      { text: "“啊？你……你怎么知道的？”", correct: false },
      { text: "“那你……要不要试着喜欢我一下？”", correct: true },
      { text: "“没……没有吧哈哈。”（装傻失败）", correct: false },
      { text: "“完了我社死了。”", correct: false },
    ],
  },
  {
    question: "她低下头，红着脸小声说：“那你请我喝奶茶吧。”你要怎么回应？",
    answers: [
      { text: "“好啊，我的女朋友想喝什么口味？” ❤️", correct: true },
      { text: "“我钱包没带……”（你完蛋了。）", correct: false },
      { text: "“我请你喝白开水！”（被当场拉黑。）", correct: false },
      { text: "“我不喝奶茶，但我喝你的眼神。”（？？？）", correct: false },
    ],
  },
  {
    question: "你们走在回宿舍的路上，她突然伸手轻轻碰到你的手。你会——",
    answers: [
      { text: "假装没感觉，但心跳 180。", correct: false },
      { text: "轻轻握住她的手。", correct: true },
      { text: "用力一抓：“别跑！”（她吓一跳）", correct: false },
      { text: "拿出纸巾：“你手上有灰。”（啊这）", correct: false },
    ],
  },
  {
    question: "她看着你笑：“你总是说些奇怪的话。”你要怎么回？",
    answers: [
      { text: "“奇怪吗？那你喜欢奇怪的人吗？”", correct: true },
      { text: "“我不是奇怪，我是特别。”", correct: false },
      { text: "“你才奇怪。”（别乱回）", correct: false },
      { text: "“哦，那我闭嘴。”（气氛结束）", correct: false },
    ],
  },
  {
    question: "她突然低声问：“如果我喜欢上别人呢？”你愣住了，回答——",
    answers: [
      { text: "“那我就祝你幸福吧。”（绅士退场）", correct: false },
      { text: "“那我就每天重新追你一次。”（帅）", correct: true },
      { text: "“别人？谁？我认识吗？”", correct: false },
      { text: "“没事，我还有游戏。”", correct: false },
    ],
  },
  {
    question: "第二天她发信息说：“今天要不要一起去图书馆？”你：",
    answers: [
      { text: "“当然要！我顺便带奶茶！”", correct: true },
      { text: "“我在睡觉。”（没救了）", correct: false },
      { text: "“你在暗示我吗？”（别太自信）", correct: false },
      { text: "“图书馆？WiFi好吗？”", correct: false },
    ],
  },
  {
    question: "傍晚你送她回宿舍，她突然停下脚步，说：“其实……我也喜欢你。”你要——",
    answers: [
      { text: "“那我可以牵你手吗？”", correct: true },
      { text: "“真的假的？录音我回去听。”", correct: false },
      { text: "“冷静，我们还年轻。”", correct: false },
      { text: "“我也喜欢我自己。”", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
let maxScoreSpan = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  satifaction.textContent = 0;

  startScreen.classList.remove("active");
  GameScreen.classList.add("active");

  showQuestion();
}

function showQuestion(){
    answersDisabled=false;
      if(currentQuestionIndex >= 5 && currentQuestionIndex < 8){
              body.style.backgroundImage = 'url("back.jpeg")';
               body.style.backgroundSize = "cover";
              body.style.backgroundPosition = "center";
      }
      else if(currentQuestionIndex===8){
              body.style.backgroundImage ='url("room.jpeg")';
              body.style.backgroundSize = "cover";
              body.style.backgroundPosition = "center";
      }
      else if(currentQuestionIndex===9){
             body.style.backgroundImage = 'url("night.jpeg")';
             body.style.backgroundSize = "cover";
             body.style.backgroundPosition = "center";
      }
      else{
           body.style.backgroundImage = `url('classroom.jpeg')`;
           body.style.backgroundSize = "cover";
           body.style.backgroundPosition = "center";
      }

      const currentQuestion=quizQuestions[currentQuestionIndex];

     question.textContent=currentQuestion.question;

    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    satifaction.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  GameScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

if (percentage === 100) {
  ending.textContent="完美告白结局"
  resultMessage.textContent = "💖 她红着脸说：“那...要不要在一起？”（恋爱达成！）";
} else if (percentage >= 80) {
    ending.textContent="高好感度结局"
  resultMessage.textContent = "😊 她对你微微一笑：“其实我也挺喜欢你的...”（暧昧升温）";
} else if (percentage >= 60) {
      ending.textContent="普通结局"
  resultMessage.textContent = "😅 她笑了笑：“你人挺有趣的。”（普通结局·朋友以上，恋人未满）";
} else if (percentage >= 40) {
      ending.textContent="友谊结局"
  resultMessage.textContent = "😬 她说：“你很可爱啦...但我们还是朋友吧。”（友谊结局·差一点就成功！）";
} else {
      ending.textContent="失败结局"
  resultMessage.textContent = "💔 她礼貌地笑了笑：“下次表白，记得先练胆量哦～” （失败结局·再接再厉）";
}
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}