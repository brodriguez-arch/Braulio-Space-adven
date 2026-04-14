# Braulio Artemis 2 Space Adventure

A text-based interactive space adventure game where you pilot your ship through deep space, make critical decisions, collect tools, and navigate toward a winning ending.

## Game Overview

In **Braulio Artemis 2 Space Adventure**, you take command of the Starship Orion and must navigate through unexplored sectors of space. Your decisions determine your fate as you encounter distress beacons, dangerous asteroid fields, abandoned stations, and mysterious locations. Manage your ship's hull integrity, collect vital items, and choose wisely to survive your mission.

## How to Play

- **Read each scene** carefully to understand your situation and available options
- **Choose your path** by selecting one of three available actions at each scene
- **Manage your hull** (ship health) - it can increase or decrease based on your choices
- **Collect items** important tools unlock better outcomes and alternate story paths
- **Reach a winning ending** before your hull reaches zero

## Game Features

- **Dynamic Story System**: Multiple interconnected scenes with branching paths
- **Hull Management**: Track your ship's integrity as a resource
- **Inventory System**: Collect important items that affect gameplay outcomes
- **Location Tracking**: Know where you are in the galaxy at all times
- **Message Feedback**: Get real-time feedback on your actions (success, danger, warnings)
- **Multiple Endings**: Different story outcomes based on your choices and inventory

## File Structure

```
Braulio Space Game/
├── index.html      # Game UI and HTML structure
├── script.js       # Game logic, story nodes, and mechanics
├── styles.css      # Visual styling and layout
└── README.md       # This file
```

## File Descriptions

### `index.html`
Contains the main game interface including:
- Title and mission briefing
- HUD (Heads-Up Display) showing hull, location, and inventory
- Story card displaying scenes and choices
- Game controls and restart button

### `script.js`
Game engine containing:
- **Story nodes**: Complete narrative map with all scenes
- **Game state**: Tracks player health, inventory, and current location
- **Event handlers**: Manages player choices and story progression
- **Item system**: Handles item collection and inventory management
- **Win/lose conditions**: Determines game ending based on story progression

### `styles.css`
Provides the visual experience with:
- Space theme with dark background and glowing accents
- Responsive grid layout
- Color scheme for different message types (danger, success, etc.)
- Smooth animations and styled buttons

## Quick Start

1. **Open the game**: Simply open `index.html` in any modern web browser
2. **Start playing**: Choose your first action from the three available options
3. **Progress through the story**: Make choices that advance the narrative
4. **Manage resources**: Keep an eye on your hull and collect items strategically
5. **Reach the end**: Play until you complete the mission or your hull integrity reaches zero

## Game Mechanics

**Hull (Health)**
- Starts at 3
- Certain choices can decrease hull integrity
- Repairs and item bonuses can restore hull
- Game ends if hull reaches 0

**Inventory**
- Start with a Scanner
- Collect items through exploration and choices
- Items unlock special story paths and better outcomes
- Notable items: Plasma Key, Repair Drone, and others

**Locations**
- Command Deck (Starship Orion)
- Outer Sector
- Escape Pods
- Rock Belt
- Asteroid Core
- Space Stations
- And more to discover

## Technology Stack

- **HTML5**: Semantic markup and game structure
- **Vanilla JavaScript**: Pure JS game logic with no dependencies
- **CSS3**: Modern styling with CSS variables and grid layout

## Browser Compatibility

Works in all modern browsers that support:
- HTML5
- ES6 JavaScript
- CSS Grid and CSS Variables

## Tips for Success

- **Explore thoroughly**: Different choices lead to different encounters
- **Manage hull carefully**: Not every encounter is worth the hull damage
- **Collect items**: Items grant access to better story outcomes
- **Save important tools**: Some items are crucial for success
- **Think strategically**: Your choices have consequences

## Credits

Created by Braulio Rodriguez

Enjoy your mission! 🚀
