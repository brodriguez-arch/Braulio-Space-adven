const storyNodes = {
  start: {
    title: "Command Deck",
    location: "Starship Orion",
    text: "Your ship drifts near an uncharted sector. Three signals appear on the console: a distress beacon, a dangerous asteroid field, and a glowing abandoned station.",
    choices: [
      { text: "Investigate the distress beacon", next: "distressBeacon" },
      { text: "Fly into the asteroid field", next: "asteroidField" },
      { text: "Dock at the station", next: "spaceStation" },
    ],
  },

  distressBeacon: {
    title: "Distress Beacon",
    location: "Outer Sector",
    text: "You find a damaged escape pod spinning slowly through space. A supply box is attached to its side.",
    choices: [
      {
        text: "Open the supply box",
        next: "supplyBox",
      },
      { 
        text: "Return to the ship",
        next: "start",
      },
    ],
  },

  supplyBox: {
    title: "Emergency Supplies",
    location: "Escape Pod",
    text: "Inside the box, you find a Plasma Key and a damaged med kit. You cut your glove on broken metal while grabbing them.",
    choices: [
      {
        text: "Take the Plasma Key",
        next: "start",
        item: "Plasma Key",
        health: -1,
        message: "You found the Plasma Key, but lost 1 hull integrity during the salvage.",
        messageType: "danger",
      },
      {
        text: "Leave the box and return",
        next: "start",
        message: "You decide the damaged supplies are not worth the risk.",
        messageType: "success",
      },
    ],
  },

  asteroidField: {
    title: "Asteroid Field",
    location: "Rock Belt",
    text: "Massive rocks crash past your ship. Your console warns of hull stress. A strange glow appears between two large asteroids.",
    choices: [
      {
        text: "Push through the field",
        next: "deepField",
        health: -1,
        message: "Asteroids slam the ship. Lose 1 hull.",
        messageType: "danger",
      },
      {
        text: "Investigate the strange glow",
        next: "hiddenCave",
      },
      {
        text: "Retreat to open space",
        next: "start",
      },
    ],
  },

  deepField: {
    title: "Deep Field",
    location: "Asteroid Core",
    text: "You make it deeper into the field and detect a repair drone floating powerless nearby.",
    choices: [
      {
        text: "Recover the repair drone",
        next: "repairDrone",
      },
      {
        text: "Return to the ship route",
        next: "start",
      },
    ],
  },

  repairDrone: {
    title: "Repair Drone",
    location: "Asteroid Core",
    text: "The repair drone still has enough power to patch your ship.",
    choices: [
      {
        text: "Use the drone",
        next: "start",
        heal: 1,
        message: "The repair drone restores 1 hull.",
        messageType: "success",
      },
    ],
  },

  hiddenCave: {
    title: "Crystal Cavern",
    location: "Inside an Asteroid",
    text: "A hollow asteroid contains a hidden cavern filled with glowing crystals. One of them pulses with energy.",
    choices: [
      {
        text: "Take the crystal core",
        next: "start",
        item: "Crystal Core",
        message: "You obtained the Crystal Core from the hidden cavern.",
        messageType: "success",
      },
      {
        text: "Leave quietly",
        next: "start",
      },
    ],
  },

  spaceStation: {
    title: "Abandoned Station",
    location: "Station Dock",
    text: "You dock at the silent station. Emergency lights flicker in the hallway. A sealed control room sits ahead, and a dark vent hangs open nearby.",
    choices: [
      {
        text: "Try the sealed control room",
        next: "controlRoomCheck",
      },
      {
        text: "Crawl through the vent",
        next: "ventTunnel",
      },
      {
        text: "Undock and leave",
        next: "start",
      },
    ],
  },

  ventTunnel: {
    title: "Vent Tunnel",
    location: "Maintenance Shaft",
    text: "The shaft is cramped and hot. Suddenly, a security bot activates and fires a warning shot.",
    choices: [
      {
        text: "Rush past the security bot",
        next: "engineRoom",
        health: -1,
        message: "The bot hits your suit. Lose 1 hull.",
        messageType: "danger",
      },
      {
        text: "Back out of the shaft",
        next: "spaceStation",
        message: "You escape before taking damage.",
        messageType: "success",
      },
    ],
  },

  engineRoom: {
    title: "Engine Room",
    location: "Station Core",
    text: "You reach the station core. A terminal requests a power source. Nearby, a locked command chamber waits for authorization.",
    choices: [
      {
        text: "Insert the Crystal Core",
        next: "powerRestore",
      },
      {
        text: "Try the locked chamber",
        next: "controlRoomCheck",
      },
      {
        text: "Return to the dock",
        next: "spaceStation",
      },
    ],
  },

  powerRestore: {
    title: "Power Restored",
    location: "Station Core",
    text: "The Crystal Core powers up the station. Systems hum back to life, and the command chamber begins to unlock.",
    choices: [
      {
        text: "Enter the command chamber",
        next: "controlRoomCheck",
      },
    ],
  },

  controlRoomCheck: {
    title: "Command Chamber",
    location: "Control Room Door",
    text: "A scanner checks for command authorization. The chamber contains the navigation data you were sent to recover.",
    choices: [
      {
        text: "Use the Plasma Key",
        next: "winEnding",
      },
      {
        text: "Step away from the chamber",
        next: "spaceStation",
      },
    ],
  },

  winEnding: {
    title: "Mission Complete",
    location: "Command Chamber",
    text: "The Plasma Key unlocks the chamber. Inside, you recover the lost star maps and transmit them back to base. Your mission is a success.",
    choices: [],
    ending: true,
  },

  loseEnding: {
    title: "Mission Failed",
    location: "Deep Space",
    text: "Your ship can no longer hold together. Systems shut down one by one as the stars fade outside your window.",
    choices: [],
    ending: true,
  },
};

const state = {
  currentNode: "start",
  health: 3,
  inventory: ["Scanner"],
  message: "",
  messageType: "",
};

const sceneTitle = document.getElementById("sceneTitle");
const storyText = document.getElementById("storyText");
const healthValue = document.getElementById("healthValue");
const locationValue = document.getElementById("locationValue");
const inventoryValue = document.getElementById("inventoryValue");
const messageBox = document.getElementById("messageBox");
const restartBtn = document.getElementById("restartBtn");
const choiceButtons = [
  document.getElementById("choice1"),
  document.getElementById("choice2"),
  document.getElementById("choice3"),
];

function addItem(item) {
  if (!state.inventory.includes(item)) {
    state.inventory.push(item);
  }
}

function hasItem(item) {
  return state.inventory.includes(item);
}

function showMessage(text, type = "") {
  state.message = text;
  state.messageType = type;
}

function applyChoiceEffects(choice) {
  if (choice.item) {
    addItem(choice.item);
  }

  if (choice.health) {
    state.health += choice.health;
  }

  if (choice.heal) {
    state.health += choice.heal;
  }

  if (state.health > 3) {
    state.health = 3;
  }

  if (choice.message) {
    showMessage(choice.message, choice.messageType || "");
  } else {
    showMessage("", "");
  }
}

function renderScene() {
  if (state.health <= 0) {
    state.currentNode = "loseEnding";
  }

  const currentScene = storyNodes[state.currentNode];

  sceneTitle.textContent = currentScene.title;
  storyText.textContent = currentScene.text;
  healthValue.textContent = state.health;
  locationValue.textContent = currentScene.location;
  inventoryValue.textContent =
    state.inventory.length > 0 ? state.inventory.join(", ") : "Empty";

  messageBox.textContent = state.message;
  messageBox.className = "message-box";

  if (state.messageType) {
    messageBox.classList.add(state.messageType);
  }

  if (currentScene.ending) {
    restartBtn.classList.remove("hidden");
  } else {
    restartBtn.classList.add("hidden");
  }

  const availableChoices = currentScene.choices;

  choiceButtons.forEach((button, index) => {
    const choice = availableChoices[index];

    if (!choice) {
      button.classList.add("hidden");
      button.disabled = true;
      button.textContent = "";
      button.onclick = null;
      return;
    }

    if (choice.next === "winEnding" && !hasItem("Plasma Key")) {
      button.textContent = "Use the Plasma Key (Need key)";
    } else if (choice.next === "powerRestore" && !hasItem("Crystal Core")) {
      button.textContent = "Insert the Crystal Core (Need core)";
    } else {
      button.textContent = choice.text;
    }

    button.classList.remove("hidden");
    button.disabled = false;
    button.onclick = () => selectChoice(choice);
  });
}

function selectChoice(choice) {
  if (choice.next === "winEnding" && !hasItem("Plasma Key")) {
    showMessage("Access denied. You need the Plasma Key.", "danger");
    renderScene();
    return;
  }

  if (choice.next === "powerRestore" && !hasItem("Crystal Core")) {
    showMessage("The terminal needs a Crystal Core.", "danger");
    renderScene();
    return;
  }

  applyChoiceEffects(choice);
  state.currentNode = choice.next;
  renderScene();
}

function restartGame() {
  state.currentNode = "start";
  state.health = 3;
  state.inventory = ["Scanner"];
  state.message = "Mission restarted.";
  state.messageType = "success";
  renderScene();
}

restartBtn.addEventListener("click", restartGame);
renderScene();