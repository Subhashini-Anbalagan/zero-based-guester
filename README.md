<div align="center">

<img src="readme-banner.svg" alt="HANDZY — Pow! Your hand is the controller" width="100%"/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=24&duration=2600&pause=900&color=DC2626&center=true&vCenter=true&width=760&lines=Rock.+Paper.+Scissors.+No+touch+needed!;Your+hand+is+the+controller;MediaPipe+reads+your+gesture+live;Beat+the+AI+%E2%80%94+zero-touch+style" alt="Typing banner"/>

<br/>

<img src="https://img.shields.io/badge/MediaPipe-Hand%20Tracking-EF4444?style=for-the-badge&logo=google&logoColor=white" alt="MediaPipe"/>
<img src="https://img.shields.io/badge/Node.js-Backend-111827?style=for-the-badge&logo=node.js&logoColor=5FA04E" alt="Node.js"/>
<img src="https://img.shields.io/badge/JavaScript-ES6-FACC15?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
<img src="https://img.shields.io/badge/Status-Completed-16A34A?style=for-the-badge" alt="Completed"/>

<br/><br/>

<a href="#-the-big-idea"><img src="https://img.shields.io/badge/%F0%9F%92%A5%20The%20Big%20Idea-111827?style=flat-square" alt="The Big Idea"/></a>
<a href="#-superpowers"><img src="https://img.shields.io/badge/%E2%9C%8B%20Superpowers-EF4444?style=flat-square" alt="Superpowers"/></a>
<a href="#-how-a-round-works"><img src="https://img.shields.io/badge/%F0%9F%8E%AE%20How%20It%20Works-2563EB?style=flat-square" alt="How It Works"/></a>
<a href="#-tech-stack"><img src="https://img.shields.io/badge/%F0%9F%9B%A0%EF%B8%8F%20Tech%20Stack-111827?style=flat-square" alt="Tech Stack"/></a>
<a href="#-play-it-yourself"><img src="https://img.shields.io/badge/%F0%9F%9A%80%20Play%20It-F59E0B?style=flat-square" alt="Play It"/></a>

</div>

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=2,5,20&height=4" width="100%"/>

## 💥 The Big Idea

> [!TIP]
> **No keyboard. No mouse. No touch.** Show your hand to the webcam — HANDZY reads your gesture and plays the round for you.

**HANDZY** is a real-time **Rock • Paper • Scissors** game powered by **MediaPipe Hand Gesture Recognition**. You play against an AI opponent using only webcam-detected hand gestures, with live score tracking, a leaderboard, and sound effects for every win, loss, and draw.

<div align="center">

| ✊ **ROCK** | ✋ **PAPER** | ✌️ **SCISSORS** |
|:---:|:---:|:---:|
| Crushes scissors | Covers rock | Cuts paper |
| ![Rock](https://img.shields.io/badge/Gesture-Fist-EF4444?style=flat-square) | ![Paper](https://img.shields.io/badge/Gesture-Open%20Hand-F59E0B?style=flat-square) | ![Scissors](https://img.shields.io/badge/Gesture-Two%20Fingers-16A34A?style=flat-square) |

</div>

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=20,5,2&height=4" width="100%"/>

## ✋ Superpowers

| | Superpower | What it does |
|:---:|---|---|
| ✋ | **Real-Time Gesture Recognition** | MediaPipe tracks your hand live through the webcam and detects rock, paper, or scissors. |
| 🤖 | **AI Opponent** | The computer picks its move and faces your gesture every round. |
| 🎥 | **Webcam-Controlled Gameplay** | Your hand is the controller — zero keyboard, zero mouse, zero touch. |
| 🏆 | **Score & Leaderboard** | Scores are tracked across rounds so every win counts. |
| 🔊 | **Sound Effects** | Interactive audio feedback makes each round feel alive. |
| 📱 | **Responsive UI** | A clean interface that adapts to different screen sizes. |

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=2,20,5&height=4" width="100%"/>

## 🎮 How a Round Works

```mermaid
flowchart LR
    A["🎥 Webcam ON"] --> B["✋ Show Your Hand"]
    B --> C["🧠 MediaPipe Detects Gesture"]
    C --> D{"✊ Rock · ✋ Paper · ✌️ Scissors"}
    D --> E["🤖 AI Picks Its Move"]
    E --> F["🏆 Winner + Score Update"]
    F --> B
```

| Step | Moment | What happens |
|:---:|---|---|
| 1 | 🎥 **Camera** | The webcam starts and watches for your hand. |
| 2 | ✋ **Gesture** | You show rock, paper, or scissors. |
| 3 | 🧠 **Detection** | MediaPipe recognises the hand gesture in real time. |
| 4 | 🤖 **AI move** | The opponent reveals its choice. |
| 5 | 🏆 **Result** | Winner is decided, score and leaderboard update, sounds play. |

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=5,2,20&height=4" width="100%"/>

## 🛠️ Tech Stack

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-FF6F00?style=for-the-badge&logo=google&logoColor=white)

</div>

| Layer | Technology | Role |
|---|---|---|
| 🎨 **Frontend** | HTML5 · CSS3 · JavaScript (ES6) | Game screen, webcam view, gestures, sounds |
| 🧠 **Gesture AI** | MediaPipe Hand Tracking | Real-time hand landmark and gesture detection |
| ⚙️ **Backend** | Node.js · Express.js | Server and score handling |

## 📁 Project Structure

```text
zero-based-guester/
├── frontend/          # Game interface and webcam gesture play
├── backend/           # Node.js + Express server
├── scores.json        # Score data
├── package.json
└── README.md
```

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=20,2,5&height=4" width="100%"/>

## 🚀 Play It Yourself

```bash
# 1. Clone the repository
git clone https://github.com/Subhashini-Anbalagan/zero-based-guester.git
cd zero-based-guester

# 2. Install dependencies
npm install

# 3. Start the game
npm start
```

Then allow **webcam access** in your browser, show your hand, and play — rock, paper, scissors, zero touch! ✋

> [!NOTE]
> A webcam and good lighting help MediaPipe read your gesture clearly.

## 👩‍💻 Developer

<div align="center">

**A. Subhashini**

🎓 M.Sc. Information Technology · 💻 Java Full Stack Developer | AI & ML Enthusiast

<a href="https://github.com/Subhashini-Anbalagan"><img src="https://img.shields.io/badge/GitHub-Subhashini--Anbalagan-111827?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/></a>

<br/><br/>

⭐ If HANDZY made you smile, consider giving it a **Star** on GitHub!

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=2,5,20&height=110&section=footer&text=POW!%20Your%20hand%20is%20the%20controller&fontSize=22&fontColor=ffffff&fontAlignY=65" width="100%"/>
