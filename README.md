# Shiter Pitha (শীতের পিঠা)

Shiter Pitha is a family party game of detection and deduction, played in Bengali. Each player secretly receives a role: Grandma (the judge), Police (the investigator), an optional Quack Doctor, and then either a real grandchild or a kidnapper disguised as one. Over several rounds, Grandma decides who receives pitha (safe) and who receives poison, the Police gather clues, and the game keeps score automatically.

The game runs in the browser. It needs no installation and no account, and it works without an internet connection. Links in the About popup and the shared scoreboard image require a connection.

Version: 1.0

## Features

- 4 or more players, with names entered on the device
- Role selection inside the app (the secret draw is done on paper before the game)
- Optional Quack Doctor who can treat one poisoned player per round
- Automatic scoring with a per-round breakdown for every player
- Players can join or leave the game between rounds
- Running total scoreboard across rounds, with a downloadable scoreboard image that includes a QR code
- Save and resume: up to 30 named save slots, plus automatic saving of the current game
- Game history of up to 50 finished games
- Transfer a game to another phone by scanning a QR code
- Narrated rules in Bengali
- Adjustable investigation timer
- Optional ferriwalas (street sellers), 0 or more, each with its own item, price and account. Buyers can buy one item from each ferriwala on a sales screen, shown after the police investigation
- Optional Pitha Chor (পিঠাচোর), a hidden thief role. It needs at least 5 players. The setup sets how many people the Pitha Chor must pick. By default this is 2 of every 5 grandchildren (5 grandchildren gives 2 picks, 10 gives 4), and it updates automatically until changed by hand (from 1 up to one less than the number of grandchildren)
- Responsive layout for phones (portrait) and desktop screens
- Keyboard support: arrow keys and Enter on the main menu, Escape to close popups

## How to Play

### Setup

1. Before opening the app, write the role names on paper slips, fold them and let each player draw one in secret.
2. Open the game and choose New Game.
3. Set the number of players. The minimum is 4.
4. Review the number of kidnappers. By default about 3 of every 10 non-fixed players are kidnappers (for example, 3 kidnappers with 7 grandchildren). The number changes automatically as you add players, until you set it by hand. Grandma and Police are always one player each. The Quack Doctor is optional and requires at least 5 players in total. The number of grandchildren is calculated automatically as: total players minus Grandma, Police, the Doctor (if present), and the kidnappers.
5. Enter player names. Empty names are replaced with "Player 1", "Player 2" and so on.
6. Choose Setup Ready, then Start Round 1.

### Each round

1. **Role selection.** Choose the players who hold the Grandma, Police and Doctor roles. Players already chosen are removed from the list for the next selection.
2. **Remaining roles.** Assign every other player as either a real grandchild or a kidnapper. The counts must match the setup.
3. **Grandma's choice.** For each player, Grandma selects pitha or poison, without revealing the choice to the others. The number of pitha equals the number of grandchildren, and the number of poison equals the number of kidnappers.
4. **Doctor treatment.** If the Doctor is in the game, the Doctor may give medicine to one poisoned player, or to no one.
5. **Character reveal.** The true roles are shown to the group.
6. **Results.** The game calculates points and shows the breakdown for each player. Choose Next Round to continue. Names and totals carry over. Roles, pitha and poison are reset.

During a round, the Police can use two tools: an investigation timer, and a police ledger for recording card checks, bribes and handovers.

### Pitha Chor (optional)

Turn on Pitha Chor in the setup. The Pitha Chor is not chosen at the start of the round. It stays hidden.

1. Grandma gives a pitha to every grandchild, and poison to every kidnapper plus one more. The extra poison is for the Pitha Chor.
2. After the distribution, the group picks one of the remaining players as the Pitha Chor. On the same screen, if the Pitha Chor got a pitha, the group then picks the number of suspected real grandchildren set in the setup.
3. If the Pitha Chor got poison, she is caught and loses 100 points. The Doctor cannot treat her.
4. If she got a pitha, she picks the number of people set in the setup, from those who got a pitha. If every pick is a real grandchild, she can take the pitha of one of them. That grandchild loses its points and the points move to the Pitha Chor. A wrong pick means no theft.
5. If she got a pitha and was not caught, she gets +200 points. If she also steals, she gets +200 more.

The Pitha Chor can also pay a bribe to the Police. The bribe is entered in the police ledger, in the same way as a kidnapper's bribe.

### Changing players during a game

From the results screen, a player can leave or a new player can join. A player who leaves keeps their score and is shown in the scoreboard. The game requires at least 4 players to remain.

### Menu options during a round

The menu at the top right of each round screen offers:

- **Transfer to phone:** send the current game to another phone by QR code.
- **Exit:** save the game under a name, or leave without saving.

### Changing the setup between rounds

On the round results screen, the **Setup change** button sits next to the join and leave buttons. It opens the same role cards as the setup step: the investigation timer, the decision timer for Grandma, the number of kidnappers, and the optional roles (Doctor, Pitha Chor and ferriwalas). The total number of players stays the same, so adding a kidnapper removes a grandchild and the reverse. Each group keeps at least one player. Press Save and confirm. The new setup is used from the next round.

## Scoring

| Event | Points |
|---|---|
| Real grandchild receives pitha | +200 |
| Kidnapper receives pitha and escapes | +300 |
| Kidnapper receives poison and is caught | -100 |
| Real grandchild receives poison | 0 |
| Pitha Chor is poisoned and caught | -100 |
| Pitha Chor gets a pitha and is not caught | Pitha Chor +200 |
| Pitha Chor steals a pitha (every pick is a real grandchild who got a pitha, and one of them is chosen as the victim) | Pitha Chor +400 in total (+200 for getting a pitha and not being caught, +200 for the theft), victim -200 (the victim's pitha points move to the Pitha Chor) |
| Grandma correctly poisons a kidnapper or the Pitha Chor (per person) | +100 |
| Grandma poisons a real grandchild (per mistake) | -50 |
| Role base points per round: Grandma / Police / Doctor | +400 / +200 / +100 |
| Doctor treats a real grandchild | Doctor +100, Grandchild +100 |
| Doctor treats a kidnapper | Kidnapper +100, Doctor -50 |
| Police check a grandchild's card | Grandchild +50, Police -50 |
| Grandma, a kidnapper or the Pitha Chor pays a bribe to the Police | Payer loses the amount, Police gains it |
| Police hands over a kidnapper or the Pitha Chor to Grandma (per person) | Police +50 |
| Grandma hands over no kidnapper (when kidnappers exist) | Police -50 |
| Ferriwala sells items | Ferriwala +(selling price x items sold) |
| Buyer buys an item from a ferriwala | Buyer +(real price - price paid), so a loss when the price paid is higher |

Points are calculated for each round and added to the running total.

## Scoreboard and History

- At the end of a game, the scoreboard shows every player's total score, including players who left.
- The scoreboard can be downloaded as an image. The image includes a QR code that links to the game.
- Finished games are stored in the history, which is available from the saved games screen.

## Saved Games

- **Save and resume:** choose Exit, then save with a name. Up to 30 saves are kept. Open a save from the saved games screen.
- **Automatic save:** the current game is saved automatically and appears as an unfinished game.
- **Import from another phone:** on the other phone, open the transfer screen and display its QR code. On this phone, open the import tab and scan it.
- **Reset:** the reset button on the saved games screen deletes all saves, the running game and the history. This cannot be undone.

## Running the Game

No build step is required.

- Desktop: open `index.html` in a modern browser (Chrome, Edge, Firefox or Safari).
- Phone: open the hosted version at https://shiter-pitha.vercel.app/, or open `index.html` from the extracted folder.

## Project Structure

```
shiter-pitha/
  index.html        Entry point. Loads all scripts and styles.
  style.css         All styles and animations.
  script.js         Game logic, screens, scoring, saving and transfer.
  scene3d.js        Animated 3D village background (Three.js).
  vendor/           Bundled libraries: Three.js and a QR code generator.
  fonts/            Baloo Da 2 font files (Bengali and Latin subsets).
  media/            Icons, logo and narrated rules audio.
  README.md         This file.
  DEVELOPER.md      Developer guide (Bengali).
```

## Browser and Device Support

- Modern Chrome, Edge, Firefox and Safari on desktop and mobile
- The 3D background uses WebGL. On devices with limited memory or processing power, a lighter rendering mode is used automatically.

## Credits

Developed by Alfat Rihan.

- Website: https://shiter-pitha.vercel.app/
- GitHub: https://github.com/alfatrihan
- Facebook: https://www.facebook.com/thealfatrihan
- Instagram: https://www.instagram.com/alfatrihan

Fonts: Baloo Da 2 (SIL Open Font License). Three.js (MIT License).
