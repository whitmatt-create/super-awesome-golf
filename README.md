# Super Awesome Golf

An arcade golf game for phones, computers and TVs, in the same style as Super Awesome Cricket. It is one HTML page with no build step or game library.

- **Aim:** drag left or right.
- **Hit:** pull down to start the backswing, then flick up as soon as the club gets to the top. How far you pull sets the power. Flick early and you only get the power the club had reached. Wait at the top and the power drains fast. The flag on the power bar marks the power needed on flat ground with no wind.
- **Shot Tuning:** before you swing, choose a full shot, a punch, which stays low to get out of trees, or a flop, which goes very high to get out of bunkers or over a rise, and drag the marker on the ball. Left is a draw, right is a fade, top is topspin and bottom is backspin, and it can mix two of them.
- **Curve:** swipe left or right while the ball is in the air.
- **On Fire:** three perfect shots in a row make the next one go 10% further.
- **Putting:** no timing. Pull down for power and flick up. Dots on the green run downhill, and red ones are steep. Within 4 feet (`TAP`) a button knocks the ball in for one shot.

## Computers, TVs and controllers

On a window wider than it is tall, and at least 480 pixels high, the game fills the whole window (`WIDE`) and the header is one line. The camera shows the same height as on a phone and more to each side. `UI` makes the panels, words and small things like a distant ball bigger on tall windows. It is `--ui` in the style sheet, and `panelled` draws with it on the canvas. Phones and upright tablets keep the original layout. The same rule is in the style sheet and in `wideQ`, so change both together. `PIX` limits how many pixels are drawn, so 4K screens stay smooth.

A controller such as a DualShock works through the browser's Gamepad API (`padTick`), and the numbers are in `PAD`:

- **Left stick** aims, and the **d-pad** left and right makes small changes.
- **Right stick** swings: pull down, then push up when the club gets to the top. Letting go cancels. The stick is short, so a pull within `PAD.near` of the flag on the power bar counts as on it. On a putt the power builds up while the stick is pulled, faster the further it goes, and holds still when the stick is eased back inside `PAD.hold`.
- **Cross** held and let go also swings, like the space bar. It taps in when that is on offer, and skips waits.
- **Either stick** left or right bends the ball in the air.
- **L1 and R1**, or the d-pad down and up, change club. **Square** is Shot Tuning, **Triangle** the map, **Circle** goes back and **Options** opens the menu.

In menus the left stick or d-pad moves, Cross presses, Circle goes back and the right stick scrolls. The menu code comes from Super Awesome Cricket. If a controller shows up twice, as it can with Steam running, only one copy is used (`pads`). Unplugging it pauses the game. Names and codes still need a keyboard. Browsers only show a controller to the page after one of its buttons is pressed, and only allow full screen and sound after a click, tap or key press. A browser that doesn't recognise the controller (`mapping` isn't `standard`) only gets the left stick, and its buttons may be in the wrong places. Chrome and Edge know the DualShock.

On a keyboard, left and right aim, up and down change club, and space is held and let go to hit.

## Smooth movement

The ball is worked out in steps of 1/120 s, and `ball0` draws it in between steps so that it moves evenly at any frame rate. Draw or film the ball from `ball0`, never from `ball`. The camera follows on a spring (`moveCam`), and `cut` jumps it somewhere without a glide.

## Courses

The three 18-hole courses are in `COURSES`, one line per hole. The comment above it explains the format: par, length, bends, climb and hazards. `THEMES` holds the colours, trees, hills and wind for each setting. Its `wood` number sets how thickly trees grow. `bake` plants them along both sides of the hole and never on the line of play. `buildHole` puts large bunkers on the fairway edges where drives finish (`DRIVE`), and adds small ones round the greens. `BEND`, `SWAY` and `CLIMB` stretch the bends and climbs in every description, so change those to make all the courses straighter or flatter.

`randomCourse` makes a course from a six-character code. It writes the same kind of hole descriptions, so everything after that is shared. **The same code must always make the same course**, so changing the order of the random calls in `randomCourse`, `buildHole` or `bake` changes every course people have already shared.

`buildHole` turns a description into ground, and `bake` works it out on a grid that both the ball and the picture use.

## Ball and clubs

Distances are in `CLUBS`, bounce and roll in `SURF` and `FIRM` (soft, medium and hard ground, picked before each round), and how much power each lie costs in `LIE`, and how far a shot from it can stray in `STRAY`. `plan` picks the club and target. `spun` turns the marker on the ball into spin, height and sideways push, and `SHAPE` is the strongest push. `PUNCH` is how low and soft a punch is, and `FLOP` how high a flop goes. `FRINGE` and `LIGHT` are how wide the fringe and the light rough are. The fringe rolls about half as far as the green, and `puttLen` allows for that when it suggests a putt. `slopeAt` reads the slope under the ball: `LEAN` is how much of it goes into the height of the shot, and `BEND1` how much a ball above or below the feet curves. `drawLie` shows both on a radar, and `paintRing` on a ring round the Shot Tuning ball. `atCup` decides if the ball drops, runs round the back of the hole or gets across, from its speed and how far off centre it is, and `rimStep` rolls it round. `HOLE` is the size of the hole. `hitTree` handles trunks and branches, `TREE` holds the odds of hitting a branch and the speed kept, and `CROWN` is the shape of each kind of tree.

Swing timing is `BACK` (seconds for a full backswing), `TOP` (how long you can wait at the top for free) and `kept` (how fast the power drains after that). `backswing` runs it each frame. `SMOOTH` is how far the club trails the finger, which evens out a finger that drags or sticks on the glass. Power that drained while the finger was stuck comes back when it moves on.

## Conditions

Each round has its own conditions, also plain data: `{ground, wind, seed}`. `FIRM` holds the kinds of ground and `WIND` the strengths of wind. The seed decides which way the wind blows on each hole, so the same course and conditions always play the same. `fixCond` makes any such data safe to use.

## Golfers

The twelve ready-made golfers and their strengths are in `WHO`: six women with the same six strengths as the first six. `fem` gives a golfer a woman's build and face, and `skirt` and `shorts` change what they wear. A golfer's place in `WHO` is saved and sent to friends, so only add to the end. Players can also create their own. A created golfer is plain data: a name, a number for each part of the look (`PARTS`) and 1 to 5 points for each skill (`SKILLS`, 15 points to spend, where 3 is average). `fixGolfer` makes any such data safe to use, `person` turns it into a golfer the game can play, and they are saved in `save.mine`. All golfers are drawn by `FIG`, which comes from Super Awesome Cricket with the bat swapped for clubs. The scenery is drawn by `LAND`. Both need WebGL2.

## Game modes

`GAMES` lists them: stroke play, Stableford, skins and tournaments of one or four rounds. The game being played is plain data, `{f, rounds, ai}`, and `fixGame` makes any such data safe to use. `everyone` gathers the players, `table` works out who is winning and `verdict` puts the result into words. They are the same alone and with friends.

The computer's golfers don't really play. `aiScore` gives each one a score for each hole from the game's seed, so friends' phones all agree without sending anything. `LEVEL` is how good they are on each setting. On your own, up to three of them have a ball on the hole (`planGhosts`), which takes as many shots as their score.

Tournaments have a field of 24 (`FIELD`), a leaderboard and a gallery. `gallery` plants the spectators, ropes and the leaderboard sign on a hole, with its own random numbers, so the course doesn't change. The spectators are pictures drawn by `FIG` (`cast`), and the graphics card picks which one to show, so a few hundred cost very little. `ROAR` is how they react, `makeWay` moves them out of a shot's way, and `hitFan` is what happens when a ball meets one.

## Playing with friends

Up to four people play, each on their own phone. One hosts and gets a four-character code, and the others join with it or with a link ending in `#join=CODE`. Everyone either plays the hole at the same time and sees the others' balls, or takes turns, furthest from the hole first, and watches each other's shots. The host picks the course and conditions and moves everyone to the next hole.

`MP` holds the game and `MP.room` is what everyone sees: the players, the course, the hole and the scores. The host's phone keeps the room and sends all of it to the others whenever it changes (`tell`). The others send their shots and scores back (`tellMine`), and `follow` brings each phone to where the room is. Anything that comes from another phone goes through `tidyRoom`, `fixGolfer` and `fixCond`. A phone that drops out keeps trying and picks up where it left off. If the host leaves for good, the game ends. If the game is open twice on one phone, the copy opened last takes over (`letGo`).

When taking turns, the host decides whose shot it is (`settle`). The player's phone sends what is happening about 20 times a second (`shoot`), and the others show it a moment later with the same drawing code (`watch`), so they see that player's golfer and view. `endTurn` reports where the ball finished.

The phones talk to each other directly over WebRTC (`line`). PeerJS's free public server introduces them (`broker`). There is no working relay: PeerJS has closed its free one, so two phones on networks that block direct connections, such as some mobile data, can't play together until a TURN server is added to `NET.ice`. The addresses are in `NET`. That service has no guarantee, so to use another PeerServer, change them there.

Two phones can only play together if `VER` matches. It changes by itself when anything that shapes a course changes. Raise its number when the messages change.

## Sound

Every sound is made in code, with no sound files. `NOISE` holds one for each event, including a different swing and strike for each kind of club. `ambient` plays the background: air and wind that follow the wind on the hole, and the birds, insects and waves listed in `AIR` for each setting. The crowd is only heard in tournaments: `applaud` builds clapping out of separate people, and `voices` makes the oohs.

## Saving

Everything is kept on the phone under `super-awesome-golf`: settings, best scores and the round in progress, which is saved after every shot.

## Offline

`sw.js` saves the game at the first visit. The newest page is always used when there is a connection. If an icon changes or a file is added, update `FILES` and raise the number in `NAME`.

## Files

- `index.html`: the whole game, with its fonts
- `manifest.webmanifest` and the icons: let the game open like an app from the home screen. `display` is `standalone` so that Android keeps its own buttons and swipes; `fullscreen` hides them
- `tools/make-icon.html`: the drawing the icons are made from
