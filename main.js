import './style.css'
import { scenes, START_SCENE } from './scenes.js'

// Game state
let currentSceneId = START_SCENE

// DOM elements
const emojiEl = document.getElementById('emoji')
const textEl = document.getElementById('text')
const choicesEl = document.getElementById('choices')
const endingEl = document.getElementById('ending')
const restartBtn = document.getElementById('restart-btn')
const sceneEl = document.getElementById('scene')

// Initialize game
function init() {
  loadScene(START_SCENE)
  restartBtn.addEventListener('click', () => {
    loadScene(START_SCENE)
  })
}

// Load a scene by ID
function loadScene(sceneId) {
  const scene = scenes[sceneId]

  if (!scene) {
    console.error(`Scene not found: ${sceneId}`)
    return
  }

  currentSceneId = sceneId

  // Fade out
  sceneEl.classList.add('fade-out')

  setTimeout(() => {
    // Update content
    emojiEl.textContent = scene.emoji
    textEl.textContent = scene.text

    // Clear previous choices
    choicesEl.innerHTML = ''

    // Show/hide ending
    if (scene.ending) {
      endingEl.textContent = scene.ending
      endingEl.style.display = 'block'
    } else {
      endingEl.style.display = 'none'
    }

    // Add choice buttons
    scene.choices.forEach((choice) => {
      const button = document.createElement('button')
      button.textContent = choice.text
      button.classList.add('choice-btn')
      button.addEventListener('click', () => {
        loadScene(choice.next)
      })
      choicesEl.appendChild(button)
    })

    // Fade in
    sceneEl.classList.remove('fade-out')
  }, 300)
}

// Start the game
init()
