const projects = [
	{
		id: 'box-golf',
		title: 'Cardboard mini golf',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '25 min',
		age: 'Ages 7+',
		icon: '⛳',
		stepIcons: ['📦', '📏', '🛤️', '🌀', '🏓'],
		tone: 'mint',
		summary: 'Build a tabletop putting course with cardboard walls, a paper ramp, and a finish hole. Then use a paper club to putt a ball through your handmade obstacles.',
		finish: 'A shallow cardboard course with raised edges, colorful ramps and tunnels, a paper windmill, and a finish hole to aim for.',
		finishImage: 'assets/cardboard-mini-golf.png',
		finishImageAlt: 'A handmade cardboard mini-golf course with raised walls, a blue ramp, paper obstacles, a yellow windmill, and a finish hole.',
		needs: { cardboardSquares: 3, scrapPaperSheets: 3, tapeMeters: 0.5, pingPongBalls: 1 },
		materials: ['3 sturdy cardboard pieces (or a shallow box)', 'At least 3 sheets of scrap paper', 'Tape', '1 ping-pong ball'],
		steps: [
			'Ask an adult to cut a sturdy cardboard base and a small finish hole near one corner. A shallow box can be the base too.',
			'Fold cardboard strips into low side walls and tape them around the base so the ball stays on the course.',
			'Fold scrap paper into a ramp and tunnel. Tape them down, leaving a clear route to the finish hole.',
			'Make a windmill like the picture: cross two paper strips, tape their centers, and attach them to a small cardboard stand. It can stay still or spin.',
			'Roll scrap paper tightly into a short club. Gently tap the ping-pong ball from the start and try to putt it into the hole.'
		]
	},
	{
		id: 'bottle-bowling',
		title: 'Bottle-cap bowling',
		category: 'containers',
		material: 'Bottles & tubs',
		time: '15 min',
		age: 'Ages 5+',
		icon: '🎳',
		stepIcons: ['🧼', '🎨', '📍', '⚽'],
		tone: 'peach',
		summary: 'Turn clean bottles into a colorful bowling set for the hallway or backyard.',
		finish: 'Six bright bottle pins lined up for a soft-ball bowling game.',
		finishImage: 'assets/bottle-cap-bowling.png',
		finishImageAlt: 'Colorful decorated plastic bottles set up as bowling pins with a ball on a wooden floor.',
		needs: { plasticBottles: 6, scrapPaperSheets: 1, tapeMeters: 0.3, softBalls: 1 },
		materials: ['6 clean, empty plastic bottles', 'Scrap paper', 'Tape', 'A soft ball'],
		steps: [
			'Rinse the bottles and let them dry. Make sure each lid is firmly attached.',
			'Decorate the bottles with paper stripes or drawings and line them up like pins.',
			'Mark a throwing line a few steps away using a strip of paper.',
			'Roll a soft ball toward the pins. Keep score and change the pin pattern each round.'
		]
	},
	{
		id: 'sock-puppet',
		title: 'Sock puppet pal',
		category: 'fabric',
		material: 'Fabric & bits',
		time: '20 min',
		age: 'Ages 6+',
		icon: '🧦',
		stepIcons: ['🧦', '👀', '🧶', '🎭'],
		tone: 'blue',
		summary: 'Give a lonely sock a new job as the star of your very own puppet show.',
		finish: 'A friendly sock character with a paper face and yarn hair, ready for a puppet show.',
		finishImage: 'assets/sock-puppet-pal.png',
		finishImageAlt: 'A colorful striped sock puppet with large eyes, yarn hair, and a paper sign.',
		needs: { oldSocks: 1, fabricSquares: 1, scrapPaperSheets: 1, stringMeters: 0.2 },
		materials: ['Clean old sock', 'Paper scraps', 'Yarn or fabric scraps', 'Glue', 'Markers'],
		steps: [
			'Slide your hand into the sock and pinch a fold for the puppet’s mouth.',
			'Draw eyes and a nose on paper scraps. Ask an adult to help cut them out.',
			'Glue on the face pieces, yarn hair, and any fabric decorations.',
			'Let the glue dry, then give your puppet a name and make up a short story.'
		]
	},
	{
		id: 'carton-bug',
		title: 'Egg-carton bug band',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '25 min',
		age: 'Ages 6+',
		icon: '🐛',
		stepIcons: ['✂️', '🎨', '🪽', '🐛'],
		tone: 'yellow',
		summary: 'Make a wiggly creature from a carton cup and scraps, then build it a whole band.',
		finish: 'A colorful carton-cup bug with paper wings, spots, and a whole bug-band to join.',
		finishImage: 'assets/egg-carton-bug-band.png',
		finishImageAlt: 'A row of colorful egg-carton bugs decorated with wings, antennae, and playful faces.',
		needs: { eggCartons: 1, scrapPaperSheets: 1, stringMeters: 0.3 },
		materials: ['Clean egg carton', 'Paper scraps', 'Markers', 'Glue', 'String'],
		steps: [
			'Ask an adult to cut one or more cups from the carton.',
			'Color the carton cup and add paper wings, spots, or a silly face.',
			'Draw and cut paper legs or antennae with adult help, then glue them on.',
			'Make more bugs and line them up for a tiny parade or puppet show.'
		]
	},
	{
		id: 'tube-telescope',
		title: 'Backyard explorer scope',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '10 min',
		age: 'Ages 5+',
		icon: '🔭',
		stepIcons: ['🧻', '📄', '✏️', '🌳'],
		tone: 'lilac',
		summary: 'Turn a paper tube into an explorer’s pretend telescope for spotting nature nearby.',
		finish: 'A decorated explorer scope made from a paper tube, ready for pretend nature spotting.',
		finishImage: 'assets/backyard-explorer-scope.png',
		finishImageAlt: 'A decorated cardboard tube explorer scope resting on a picnic table outdoors.',
		needs: { paperTubes: 1, scrapPaperSheets: 1, tapeMeters: 0.2 },
		materials: ['Paper towel tube', 'Scrap paper', 'Tape', 'Markers'],
		steps: [
			'Check that the tube is clean and dry. Flatten any rough edges.',
			'Wrap the tube with scrap paper and tape the paper in place.',
			'Draw a pretend focus dial, stars, or explorer badges on the paper.',
			'Take it outside and look for leaves, clouds, and birds. Never point it at the sun.'
		]
	},
	{
		id: 'carton-planter',
		title: 'Window-sill seed starter',
		category: 'containers',
		material: 'Bottles & tubs',
		time: '15 min',
		age: 'Ages 7+',
		icon: '🌱',
		stepIcons: ['🪴', '🪨', '🌱', '☀️'],
		tone: 'mint',
		summary: 'Give a clean food tub a second life as a little home for herbs or flower seeds.',
		finish: 'A small tub planter on a tray, with soil and seeds growing in a sunny spot.',
		finishImage: 'assets/window-sill-seed-starter.png',
		finishImageAlt: 'A decorated seed starter tub with seedlings growing on a sunny windowsill.',
		needs: { foodTubs: 1 },
		materials: ['Clean yogurt tub', 'Potting soil', 'Seeds', 'Spoon', 'Tray'],
		steps: [
			'Ask an adult to check the tub is clean and make a few drainage holes in its base.',
			'Set the tub on a tray and fill it most of the way with potting soil.',
			'Plant seeds following the packet directions, then cover them gently with soil.',
			'Add a little water and place the tub somewhere bright. Check it each day.'
		]
	},
	{
		id: 'desk-caddy',
		title: 'Cereal-box desk caddy',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '25 min',
		age: 'Ages 8+',
		icon: '✏️',
		stepIcons: ['📦', '📄', '🧴', '✏️'],
		tone: 'pink',
		summary: 'Rescue a cereal box and cardboard tubes from the recycling for a tidy desk.',
		finish: 'A colorful upright desk caddy with separate cardboard-tube holders for pencils and pens.',
		finishImage: 'assets/cereal-box-desk-caddy.png',
		finishImageAlt: 'A decorated cardboard desk caddy with cardboard-tube holders full of pencils, markers, and scissors.',
		needs: { cardboardBoxes: 1, paperTubes: 3, scrapPaperSheets: 2, tapeMeters: 0.5 },
		materials: ['Cereal box', 'Clean cardboard tubes', 'Scrap paper', 'Tape', 'Glue'],
		steps: [
			'Ask an adult to trim the cereal box to the height you want for your caddy.',
			'Cover the outside with colorful scrap paper and secure it with tape or glue.',
			'Arrange cardboard tubes inside the box to make sections for pencils and markers.',
			'Glue the tubes in place, let everything dry, then fill your organizer.'
		]
	},
	{
		id: 'tin-drum',
		title: 'Rubber-band rhythm drum',
		category: 'containers',
		material: 'Bottles & tubs',
		time: '10 min',
		age: 'Ages 6+',
		icon: '🥁',
		stepIcons: ['🫙', '〰️', '🎨', '🥁'],
		tone: 'peach',
		summary: 'Stretch wide rubber bands over a clean tub and tap out a beat with your fingers.',
		finish: 'A decorated tub drum with rubber-band strings stretched across its top.',
		finishImage: 'assets/rubber-band-rhythm-drum.png',
		finishImageAlt: 'A colorful decorated tub drum with rubber bands stretched across the top.',
		needs: { foodTubs: 1, rubberBands: 5, scrapPaperSheets: 1 },
		materials: ['Clean, empty food tub', 'Wide rubber bands', 'Paper', 'Markers'],
		steps: [
			'Choose a clean tub with a smooth, unbroken rim.',
			'Stretch rubber bands around the tub so they cross over the open top.',
			'Decorate the outside with paper and drawings, keeping the bands clear.',
			'Tap each band gently with your fingers and invent a rhythm with a friend.'
		]
	},
	{
		id: 'fork-octopus',
		title: 'Plastic-fork octopus puppet',
		category: 'fabric',
		material: 'Fabric & bits',
		time: '20 min',
		age: 'Ages 6+',
		icon: '🐙',
		stepIcons: ['🍴', '🖍️', '🧶', '🐙'],
		tone: 'lilac',
		summary: 'Turn a clean plastic fork into a silly sea-creature puppet with paper and yarn.',
		finish: 'A smiling octopus face above a fork handle, with yarn tentacles ready to wiggle.',
		finishImage: 'assets/plastic-fork-octopus.png',
		finishImageAlt: 'A smiling paper octopus puppet mounted on a plastic fork with colorful yarn tentacles.',
		needs: { plasticForks: 1, scrapPaperSheets: 1, stringMeters: 0.3, tapeMeters: 0.2 },
		materials: ['1 clean plastic fork', 'Scrap paper', 'Yarn or string', 'Tape', 'Markers'],
		steps: [
			'Choose a clean plastic fork with no cracks. The handle will be your puppet stick.',
			'Draw a big octopus face on scrap paper and ask an adult to help cut it out.',
			'Tape the face near the top of the fork handle. Tie short yarn pieces around the fork prongs for wiggly tentacles.',
			'Draw a name tag, then gently wiggle your octopus puppet through an underwater story.'
		]
	},
	{
		id: 'bottle-cap-spinner',
		title: 'Bottle-cap spinning tops',
		category: 'containers',
		material: 'Bottles & tubs',
		time: '15 min',
		age: 'Ages 7+',
		icon: '🌀',
		stepIcons: ['🧢', '🎨', '🪵', '🌀'],
		tone: 'blue',
		summary: 'Make bright tabletop spinners from clean bottle caps and blunt craft sticks.',
		finish: 'Two colorful bottle-cap tops with blunt stick handles, ready to spin on a tabletop.',
		finishImage: 'assets/bottle-cap-spinning-tops.png',
		finishImageAlt: 'Two colorful bottle-cap spinning tops decorated with bright patterns and blunt craft-stick handles.',
		needs: { bottleCaps: 2, craftSticks: 2, scrapPaperSheets: 1 },
		materials: ['2 clean, large bottle caps', '2 blunt craft sticks', 'Scrap paper', 'Tape or glue'],
		steps: [
			'Wash and dry two large bottle caps. Pick caps with smooth, unbroken edges.',
			'Decorate the flat sides with paper shapes or colorful marker patterns.',
			'Ask an adult to help attach a blunt craft stick firmly to the center of each cap.',
			'Let the glue dry completely, then spin the tops on a clear table and see which pattern blurs fastest.'
		]
	},
	{
		id: 'cardboard-creature',
		title: 'Cardboard-box creature',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '25 min',
		age: 'Ages 6+',
		icon: '🤖',
		stepIcons: ['📦', '👀', '🎨', '🤖'],
		tone: 'yellow',
		summary: 'Give a small box a face, personality, and a new life as a friendly toy.',
		finish: 'A friendly little box creature with paper ears, a bright face, and bottle-cap feet.',
		finishImage: 'assets/cardboard-box-creature.png',
		finishImageAlt: 'A smiling cardboard-box creature with large eyes, a paper control panel, colorful buttons, antennae, and white feet.',
		needs: { cardboardBoxes: 1, scrapPaperSheets: 2, tapeMeters: 0.3 },
		materials: ['Small clean cardboard box', 'Scrap paper', 'Tape or glue', 'Markers', 'Clean bottle caps (optional)'],
		steps: [
			'Choose a small, clean box and close its flaps with tape.',
			'Draw a face on scrap paper and add paper shapes for ears, spots, or a silly hat.',
			'Ask an adult to help attach the decorations. Add clean bottle caps as feet or buttons if you like.',
			'Name your new creature and invent a home and a pretend adventure for it.'
		]
	},
	{
		id: 'shoebox-maze',
		title: 'Shoebox marble maze',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '30 min',
		age: 'Ages 8+',
		icon: '🧩',
		stepIcons: ['👟', '📏', '🛤️', '🎯'],
		tone: 'mint',
		summary: 'Build a twisty tabletop maze inside a shallow box and guide a marble through it.',
		finish: 'A shallow maze with taped cardboard tracks, a few turns, and a marked finish goal.',
		finishImage: 'assets/shoebox-marble-maze.png',
		finishImageAlt: 'A cardboard shoebox maze with twisting walls, a start area, a finish area, and a small marble.',
		needs: { cardboardBoxes: 1, cardboardSquares: 4, tapeMeters: 0.7, pingPongBalls: 1 },
		materials: ['Clean shallow box', '4 cardboard strips', 'Tape', '1 small ball or marble', 'Pencil'],
		steps: [
			'Choose a shallow box for the base and check that it has no sharp edges.',
			'Sketch a maze route on a piece of scrap paper before transferring it to the box.',
			'Fold or place cardboard strips as walls. Tape every wall firmly to the base.',
			'Leave a clear start and finish area. Tilt the box gently and roll the ball through the course.'
		]
	},
	{
		id: 'newspaper-woven-basket',
		title: 'Woven paper basket',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '35 min',
		age: 'Ages 7+',
		icon: '🧺',
		finishImage: 'assets/woven-paper-basket.png',
		finishImageAlt: 'A handmade woven paper basket made from folded cardboard and colorful woven paper strips.',
		summary: 'Weave narrow paper strips around a box frame to make a colorful desk basket.',
		finish: 'A sturdy woven-paper basket with a flat base and bright crisscross sides.',
		stepIcons: ['📰', '✂️', '🧶', '🧺'],
		tone: 'yellow',
		needs: { cardboardSquares: 2, scrapPaperSheets: 6, tapeMeters: 0.5, stringMeters: 0.3 },
		materials: ['2 sturdy cardboard pieces', '6 sheets of scrap paper', 'Tape', 'String', 'Markers'],
		steps: [
			'Ask an adult to cut two matching cardboard rectangles and one base section.',
			'Roll or fold the scrap paper into long strips. Tape the ends when needed.',
			'Tape the strips upright around the base, then weave new strips over and under them.',
			'Secure the top and bottom with tape or string. Decorate the basket and let it hold light desk items.'
		]
	},
	{
		id: 'yarn-cloud-mobile',
		title: 'Yarn-cloud mobile',
		category: 'fabric',
		material: 'Fabric & bits',
		time: '25 min',
		age: 'Ages 6+',
		icon: '☁️',
		finishImage: 'assets/yarn-cloud-mobile.png',
		finishImageAlt: 'A hanging mobile with colorful paper clouds, rainbow shapes, string, and raindrops suspended from a cardboard tube frame.',
		stepIcons: ['🧵', '📄', '✂️', '🌤️'],
		tone: 'blue',
		summary: 'Make fluffy paper and yarn clouds, then hang them from a recycled paper tube.',
		finish: 'A cheerful mobile of white clouds and colorful rain drops beneath a paper-tube frame.',
		needs: { paperTubes: 1, scrapPaperSheets: 3, stringMeters: 1, tapeMeters: 0.2 },
		materials: ['Clean paper tube', 'Scrap paper', 'Yarn or string', 'Tape', 'Markers'],
		steps: [
			'Cut the paper tube into two short sticks with adult help.',
			'Tie or tape the sticks together to make a hanging cross.',
			'Cut and decorate cloud shapes from scrap paper. Add yarn rain drops and strings of different lengths.',
			'Tape the strings to the frame, adjust the balance, and hang the mobile in a safe, open spot.'
		]
	},
	{
		id: 'fabric-patch-bookmark',
		title: 'Patchwork bookmark',
		category: 'fabric',
		material: 'Fabric & bits',
		time: '15 min',
		age: 'Ages 6+',
		icon: '🔖',
		finishImage: 'assets/patchwork-bookmark.png',
		finishImageAlt: 'A handmade cardboard bookmark decorated with fabric patches and a colorful yarn tassel.',
		stepIcons: ['🧶', '📄', '✂️', '📚'],
		tone: 'pink',
		summary: 'Glue colorful fabric and paper pieces onto a cardboard strip for a reusable bookmark.',
		finish: 'A strong, colorful bookmark covered with fabric patches and a yarn tassel.',
		needs: { cardboardSquares: 1, fabricSquares: 3, scrapPaperSheets: 1, stringMeters: 0.2, tapeMeters: 0.1 },
		materials: ['1 cardboard strip', '3 fabric scraps', 'Scrap paper', 'Glue', 'Yarn', 'Markers'],
		steps: [
			'Ask an adult to cut a long, sturdy strip from cardboard.',
			'Cut or tear fabric scraps into small shapes and arrange them on the strip.',
			'Glue the patches in place and cover the front with a thin scrap-paper shape if you like.',
			'Let everything dry, then tie a short yarn tassel through a hole in the end.'
		]
	},
	{
		id: 'egg-carton-memory',
		title: 'Egg-carton memory game',
		category: 'containers',
		material: 'Bottles & tubs',
		time: '20 min',
		age: 'Ages 5+',
		icon: '🎴',
		finishImage: 'assets/egg-carton-memory-game.png',
		finishImageAlt: 'Egg-carton cups arranged on a wooden table, with matching symbol cards hidden inside two open cups.',
		stepIcons: ['🥚', '🎨', '🎲', '🧠'],
		tone: 'lilac',
		summary: 'Make a matching memory game by drawing pairs of symbols on clean egg-carton cups.',
		finish: 'A row of upside-down decorated carton cups hiding matching symbol pairs underneath.',
		needs: { eggCartons: 1, scrapPaperSheets: 2, tapeMeters: 0.2 },
		materials: ['Clean egg carton', '2 sheets of scrap paper', 'Markers', 'Tape'],
		steps: [
			'Ask an adult to cut a flat row of six to twelve cups from a clean egg carton.',
			'Draw matching pairs of symbols on small scrap-paper squares.',
			'Tape one symbol to the inside of each cup and mix up their positions.',
			'Take turns lifting two cups. Put down the ones that match, and keep unmatched cups closed.'
		]
	},
	{
		id: 'bottle-cap-balance',
		title: 'Bottle-cap balancing challenge',
		category: 'containers',
		material: 'Bottles & tubs',
		time: '15 min',
		age: 'Ages 6+',
		icon: '⚖️',
		finishImage: 'assets/bottle-cap-balancing.png',
		finishImageAlt: 'Numbered colorful bottle caps balanced on a marked cardboard beam resting on a triangular cardboard stand.',
		stepIcons: ['🧢', '📄', '🪵', '⚖️'],
		tone: 'peach',
		summary: 'Create a tabletop balancing game with decorated bottle caps and a cardboard beam.',
		finish: 'A cardboard balancing beam with numbered bottle-cap pieces arranged on both sides.',
		needs: { bottleCaps: 8, cardboardSquares: 1, craftSticks: 2, scrapPaperSheets: 1 },
		materials: ['8 clean bottle caps', '1 cardboard piece', '2 craft sticks', 'Scrap paper', 'Markers'],
		steps: [
			'Ask an adult to cut a narrow cardboard beam and a wide low base.',
			'Mark the beam with equally spaced positions from left to right.',
			'Decorate each bottle cap with dots or numbers using paper and markers.',
			'Place caps on the beam and shift them until both sides balance. Add a new challenge each round.'
		]
	},
	{
		id: 'cardboard-tube-marble-run',
		title: 'Cardboard-tube marble run',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '30 min',
		age: 'Ages 8+',
		icon: '🎢',
		finishImage: 'assets/cardboard-tube-marble-run.png',
		finishImageAlt: 'A cardboard marble run made from taped cardboard tubes on a large panel, with a bright ball and a catch box at the bottom.',
		stepIcons: ['🧻', '📐', '🛤️', '⚽'],
		tone: 'mint',
		summary: 'Make a rolling, twisting track from paper tubes and a sturdy cardboard backing.',
		finish: 'A wall-supported run of tube ramps that sends a small ball into a catch box.',
		needs: { paperTubes: 3, cardboardBoxes: 1, tapeMeters: 1, pingPongBalls: 1 },
		materials: ['3 clean paper tubes', '1 sturdy cardboard box panel', 'Tape', '1 ping-pong ball'],
		steps: [
			'Flatten three clean paper tubes and ask an adult to cut them lengthwise into open channels.',
			'Arrange the channels on a cardboard panel. Make each one slope down toward the next.',
			'Tape the channels in place, leaving a small gap between each ramp. Put a box at the bottom to catch the ball.',
			'Lean the panel securely against a wall and test the run with a ping-pong ball. Adjust the ramp angles if it gets stuck.'
		]
	},
	{
		id: 'recycled-bottle-watering-can',
		title: 'Recycled-bottle watering can',
		category: 'containers',
		material: 'Bottles & tubs',
		time: '15 min',
		age: 'Ages 6+',
		icon: '🚿',
		finishImage: 'assets/recycled-bottle-watering-can.png',
		finishImageAlt: 'A clear recycled bottle decorated with a colorful garden-themed label, surrounded by potted plants and flowers.',
		stepIcons: ['🧴', '🎨', '💧', '🌱'],
		tone: 'blue',
		summary: 'Reuse a clean bottle to gently water a garden or a windowsill plant.',
		finish: 'A decorated bottle with a sprinkling top for watering plants outdoors or over a sink.',
		needs: { plasticBottles: 1, scrapPaperSheets: 1, tapeMeters: 0.2 },
		materials: ['1 clean plastic bottle with its cap', 'Scrap paper', 'Tape', 'Markers'],
		steps: [
			'Rinse a clean plastic bottle and let it dry. Keep the cap nearby.',
			'Decorate the bottle with a paper label and markers. Keep the neck and cap clear.',
			'Ask an adult to make a few tiny holes in the cap. Do not use a sharp tool yourself.',
			'Fill the bottle with water, screw on the cap, and gently squeeze over plants outside or above a sink.'
		]
	},
	{
		id: 'cardboard-loom-weaving',
		title: 'Cardboard-loom weaving',
		category: 'fabric',
		material: 'Fabric & bits',
		time: '35 min',
		age: 'Ages 8+',
		icon: '🧶',
		finishImage: 'assets/cardboard-loom-weaving.png',
		finishImageAlt: 'A colorful woven fabric piece on a cardboard loom, with fabric strips and scissors nearby.',
		stepIcons: ['📦', '〰️', '🧵', '🖼️'],
		tone: 'pink',
		summary: 'Turn a scrap of cardboard into a tiny loom for weaving yarn and fabric strips.',
		finish: 'A small woven wall hanging made from colorful yarn and fabric scraps.',
		needs: { cardboardSquares: 1, fabricSquares: 2, stringMeters: 2 },
		materials: ['1 sturdy cardboard rectangle', 'Yarn or string', 'Fabric scraps', 'Tape'],
		steps: [
			'Ask an adult to cut a sturdy rectangle from cardboard and make small notches across its two short ends.',
			'Wrap yarn back and forth between the notches to make parallel loom threads. Tape the ends on the back.',
			'Weave a fabric strip over and under the threads. On the next row, switch which thread goes over first.',
			'Repeat with different colors, then tie the loose ends and carefully lift the weaving off the loom.'
		]
	},
	{
		id: 'scrap-paper-mosaic',
		title: 'Scrap-paper mosaic art',
		category: 'cardboard',
		material: 'Paper & boxes',
		time: '25 min',
		age: 'Ages 5+',
		icon: '🎨',
		finishImage: 'assets/scrap-paper-mosaic.png',
		finishImageAlt: 'A colorful sunburst mosaic made from small paper pieces on a cardboard backing, with scraps and glue nearby.',
		stepIcons: ['📦', '🟨', '🧩', '🖼️'],
		tone: 'yellow',
		summary: 'Make a bright picture by arranging tiny paper pieces on a reused cardboard backing.',
		finish: 'A colorful mosaic picture mounted on a sturdy piece of recycled cardboard.',
		needs: { cardboardSquares: 1, scrapPaperSheets: 4, tapeMeters: 0.2 },
		materials: ['1 piece of clean cardboard', 'Scrap paper in several colors', 'Glue', 'Pencil'],
		steps: [
			'Choose a clean cardboard piece for the picture backing and sketch a simple shape or pattern.',
			'Tear or cut scrap paper into small pieces. Group the colors you want to use.',
			'Arrange the pieces inside the sketch with small gaps between them, then glue them down one at a time.',
			'Let the picture dry flat. Add a paper border or a title on the back when it is ready to display.'
		]
	},
	{
		id: 'bottle-cap-target-toss',
		title: 'Bottle-cap target toss',
		category: 'containers',
		material: 'Bottles & tubs',
		time: '20 min',
		age: 'Ages 6+',
		icon: '🎯',
		finishImage: 'assets/bottle-cap-target-toss.png',
		finishImageAlt: 'A cardboard target box divided into scoring zones, with colorful numbered bottle caps ready to toss.',
		stepIcons: ['📦', '⭕', '🎨', '🥇'],
		tone: 'peach',
		summary: 'Build a simple tabletop target game and toss large, clean caps toward the score zones.',
		finish: 'A decorated cardboard target with numbered zones and a handful of large bottle-cap counters.',
		needs: { cardboardBoxes: 1, cardboardSquares: 1, bottleCaps: 5, scrapPaperSheets: 1 },
		materials: ['1 shallow clean box', '1 cardboard divider', '5 large clean bottle caps', 'Scrap paper', 'Markers'],
		steps: [
			'Choose a shallow box with no sharp edges and place it flat on a table.',
			'Fold a cardboard strip into a low divider and set it across the box to make two scoring zones.',
			'Write a different score in each zone. Decorate five large, clean bottle caps so they are easy to see.',
			'From a short distance, gently slide the caps into the box. Add the points from the zone where each cap lands.'
		]
	}
];

const projectGrid = document.getElementById('project-grid');
const searchInput = document.getElementById('search-input');
const resultCount = document.getElementById('result-count');
const emptyState = document.getElementById('empty-state');
const projectDialog = document.getElementById('project-dialog');
const inventoryList = document.getElementById('inventory-list');
const recommendationList = document.getElementById('recommendation-list');
const recommendationTitle = document.getElementById('recommendation-title');
let activeFilter = 'all';
let activeProject = null;
let activeStepIndex = 0;
const inventoryMaterials = [
	{ id: 'cardboardBoxes', label: 'Small boxes', icon: '📦', unit: 'boxes', step: '1', singular: 'small cardboard box', plural: 'small cardboard boxes' },
	{ id: 'cardboardSquares', label: 'Cardboard', icon: '🟫', unit: 'pieces', step: '1', singular: 'cardboard square', plural: 'cardboard squares' },
	{ id: 'plasticBottles', label: 'Plastic bottles', icon: '🧴', unit: 'bottles', step: '1', singular: 'plastic bottle', plural: 'plastic bottles' },
	{ id: 'paperTubes', label: 'Paper tubes', icon: '🧻', unit: 'tubes', step: '1', singular: 'paper tube', plural: 'paper tubes' },
	{ id: 'eggCartons', label: 'Egg cartons', icon: '🥚', unit: 'cartons', step: '1', singular: 'egg carton', plural: 'egg cartons' },
	{ id: 'foodTubs', label: 'Clean food tubs', icon: '🥣', unit: 'tubs', step: '1', singular: 'clean food tub', plural: 'clean food tubs' },
	{ id: 'oldSocks', label: 'Clean old socks', icon: '🧦', unit: 'socks', step: '1', singular: 'clean old sock', plural: 'clean old socks' },
	{ id: 'fabricSquares', label: 'Fabric scraps', icon: '🧶', unit: 'pieces', step: '1', singular: 'fabric square', plural: 'fabric squares' },
	{ id: 'scrapPaperSheets', label: 'Scrap paper', icon: '🗒️', unit: 'sheets', step: '1', singular: 'sheet of scrap paper', plural: 'sheets of scrap paper' },
	{ id: 'stringMeters', label: 'String or yarn', icon: '🧵', unit: 'metres', step: '0.1', singular: 'm of string or yarn', plural: 'm of string or yarn' },
	{ id: 'tapeMeters', label: 'Tape', icon: '🩹', unit: 'metres', step: '0.1', singular: 'm of tape', plural: 'm of tape' },
	{ id: 'pingPongBalls', label: 'Ping-pong balls', icon: '🏓', unit: 'balls', step: '1', singular: 'ping-pong ball', plural: 'ping-pong balls' },
	{ id: 'softBalls', label: 'Soft balls', icon: '⚽', unit: 'balls', step: '1', singular: 'soft ball', plural: 'soft balls' },
	{ id: 'rubberBands', label: 'Rubber bands', icon: '➰', unit: 'bands', step: '1', singular: 'rubber band', plural: 'rubber bands' },
	{ id: 'plasticForks', label: 'Plastic forks', icon: '🍴', unit: 'forks', step: '1', singular: 'plastic fork', plural: 'plastic forks' },
	{ id: 'bottleCaps', label: 'Bottle caps', icon: '🧢', unit: 'caps', step: '1', singular: 'bottle cap', plural: 'bottle caps' },
	{ id: 'craftSticks', label: 'Craft sticks', icon: '🪵', unit: 'sticks', step: '1', singular: 'craft stick', plural: 'craft sticks' }
];

const savedInventory = JSON.parse(localStorage.getItem('loopLabInventory') || '{}');

function makeElement(tag, className, text) {
	const element = document.createElement(tag);
	if (className) element.className = className;
	if (text) element.textContent = text;
	return element;
}

function renderInventory() {
	inventoryList.replaceChildren(...inventoryMaterials.map(material => {
		const field = makeElement('div', 'inventory-item');
		const label = makeElement('label', 'inventory-label');
		label.htmlFor = `inventory-${material.id}`;
		label.append(
			createMaterialIcon(material.label, 'material-sticker'),
			makeElement('span', 'material-name', material.label),
			makeElement('span', 'material-unit', material.unit)
		);

		const input = document.createElement('input');
		input.id = `inventory-${material.id}`;
		input.type = 'number';
		input.min = '0';
		input.step = material.step;
		input.value = String(Math.max(0, Number(savedInventory[material.id]) || 0));
		input.setAttribute('aria-label', `${material.label}, ${material.unit} available`);
		const controls = makeElement('div', 'quantity-control');
		const minus = makeElement('button', 'quantity-button', '−');
		minus.type = 'button';
		const changeAmount = Number(material.step) === 1
			? `one ${material.singular}`
			: `${material.step} ${material.unit} of ${material.label.toLowerCase()}`;
		minus.setAttribute('aria-label', `Remove ${changeAmount}`);
		const plus = makeElement('button', 'quantity-button', '+');
		plus.type = 'button';
		plus.setAttribute('aria-label', `Add ${changeAmount}`);

		function saveQuantity() {
			savedInventory[material.id] = Math.max(0, Number(input.value) || 0);
			localStorage.setItem('loopLabInventory', JSON.stringify(savedInventory));
			field.classList.toggle('has-material', savedInventory[material.id] > 0);
			renderRecommendations();
		}
		input.addEventListener('input', saveQuantity);
		minus.addEventListener('click', () => {
			input.value = String(Math.max(0, Number(input.value) - Number(material.step)).toFixed(material.step === '1' ? 0 : 1));
			saveQuantity();
		});
		plus.addEventListener('click', () => {
			input.value = String((Number(input.value) + Number(material.step)).toFixed(material.step === '1' ? 0 : 1));
			saveQuantity();
		});

		field.classList.toggle('has-material', Number(input.value) > 0);
		controls.append(minus, input, plus);
		field.append(label, controls);
		return field;
	}));
}

function getInventoryCounts() {
	return Object.fromEntries(inventoryMaterials.map(material => [
		material.id,
		Math.max(0, Number(document.getElementById(`inventory-${material.id}`).value) || 0)
	]));
}

function formatMissing(missing) {
	return missing.map(item => {
		const quantity = Number(item.amount.toFixed(1));
		const label = quantity === 1 ? item.material.singular : item.material.plural;
		return `${quantity} ${label}`;
	}).join(', ');
}

function renderRecommendations() {
	const counts = getInventoryCounts();
	const hasInventory = Object.values(counts).some(count => count > 0);
	if (!hasInventory) {
		recommendationTitle.textContent = 'Start with your materials';
		recommendationList.replaceChildren(makeElement('p', 'recommendation-empty', 'Add a quantity to see what you can make.'));
		return;
	}

	const scoredProjects = projects.map(project => {
		const missing = Object.entries(project.needs).flatMap(([id, amount]) => {
			const gap = Math.max(0, amount - counts[id]);
			if (gap === 0) return [];
			return [{ material: inventoryMaterials.find(item => item.id === id), amount: gap }];
		});
		const matchedMaterials = Object.keys(project.needs).filter(id => counts[id] > 0).length;
		return { project, missing, matchedMaterials };
	}).filter(result => result.matchedMaterials > 0);

	const ready = scoredProjects.filter(result => result.missing.length === 0);
	const matches = ready.length ? ready : scoredProjects
		.sort((first, second) => first.missing.length - second.missing.length || second.matchedMaterials - first.matchedMaterials)
		.slice(0, 4);

	if (ready.length) {
		recommendationTitle.textContent = `${ready.length} project${ready.length === 1 ? '' : 's'} ready to make`;
	} else if (matches.length) {
		recommendationTitle.textContent = 'Almost ready — see what is missing';
	} else {
		recommendationTitle.textContent = 'No project matches yet';
		recommendationList.replaceChildren(makeElement('p', 'recommendation-empty', 'Try adding cardboard, paper, bottles, fabric, or string.'));
		return;
	}

	recommendationList.replaceChildren(...matches.map(({ project, missing }) => {
		const card = makeElement('article', `recommendation-card${missing.length ? ' almost' : ''}`);
		let preview;
		if (!missing.length && project.finishImage) {
			preview = makeElement('img', 'recommendation-image');
			preview.src = project.finishImage;
			preview.alt = project.finishImageAlt;
		} else {
			preview = makeElement('span', 'recommendation-icon', project.icon);
			preview.setAttribute('aria-hidden', 'true');
		}
		const title = makeElement('h4', '', project.title);
		const status = makeElement('span', 'recommendation-status', missing.length ? 'Almost there' : 'Ready to make');
		const openButton = makeElement('button', 'recommendation-open', 'See steps ↗');
		openButton.type = 'button';
		openButton.setAttribute('aria-label', `Open instructions for ${project.title}`);
		openButton.addEventListener('click', () => openProject(project));
		card.append(preview, title, status, openButton);
		if (missing.length) card.append(makeElement('p', 'recommendation-missing', `Still need: ${formatMissing(missing)}`));
		return card;
	}));
}

function renderProjects() {
	const query = searchInput.value.trim().toLowerCase();
	const visibleProjects = projects.filter(project => {
		const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
		const searchableText = [project.title, project.summary, project.material, ...project.materials].join(' ').toLowerCase();
		return matchesFilter && searchableText.includes(query);
	});

	projectGrid.replaceChildren();
	visibleProjects.forEach((project, index) => {
		const card = makeElement('article', 'project-card');
		card.style.animationDelay = `${Math.min(index, 5) * 45}ms`;

		const visual = makeElement('button', `project-visual tone-${project.tone}`);
		visual.type = 'button';
		visual.setAttribute('aria-label', `Open ${project.title} project guide`);
		visual.addEventListener('click', () => openProject(project));
		if (project.finishImage) {
			const cardImage = makeElement('img', 'project-card-image');
			cardImage.src = project.finishImage;
			cardImage.alt = project.finishImageAlt;
			visual.append(cardImage);
		} else {
			visual.append(makeElement('span', 'project-emoji', project.icon));
		}
		visual.append(makeElement('span', 'visual-number', `NO. ${String(index + 1).padStart(2, '0')}`));

		const content = makeElement('div', 'card-content');
		const meta = makeElement('div', 'card-meta');
		meta.append(makeElement('span', 'tag', project.material));
		meta.append(makeElement('span', 'duration', project.time));
		content.append(meta, makeElement('h3', '', project.title), makeElement('p', '', project.summary));

		const bottom = makeElement('div', 'card-bottom');
		bottom.append(makeElement('span', 'age-label', project.age));
		const openButton = makeElement('button', 'open-project', 'Make this ↗');
		openButton.type = 'button';
		openButton.setAttribute('aria-label', `Open instructions for ${project.title}`);
		openButton.addEventListener('click', () => openProject(project));
		bottom.append(openButton);
		content.append(bottom);
		card.append(visual, content);
		projectGrid.append(card);
	});

	resultCount.textContent = String(visibleProjects.length);
	emptyState.hidden = visibleProjects.length !== 0;
}

function getMaterialIcon(material) {
	const name = material.toLowerCase();
	if (name.includes('fork')) return '🍴';
	if (name.includes('ping-pong')) return '🏓';
	if (name.includes('bottle cap')) return 'bottle-cap';
	if (name.includes('bottle')) return '🧴';
	if (name.includes('tube')) return '🧻';
	if (name.includes('box') || name.includes('cardboard')) return '📦';
	if (name.includes('egg carton') || name.includes('egg')) return '🥚';
	if (name.includes('tub')) return '🥣';
	if (name.includes('sock')) return '🧦';
	if (name.includes('yarn') || name.includes('string')) return '🧵';
	if (name.includes('fabric')) return '🧶';
	if (name.includes('paper')) return '🗒️';
	if (name.includes('seed') || name.includes('plant')) return '🌱';
	if (name.includes('soil')) return '🪴';
	if (name.includes('tray')) return '🧺';
	if (name.includes('spoon')) return '🥄';
	if (name.includes('marker')) return '🖍️';
	if (name.includes('glue')) return '🧴';
	if (name.includes('tape')) return 'tape';
	if (name.includes('rubber band')) return '➰';
	if (name.includes('ball')) return '⚽';
	if (name.includes('craft stick')) return '🪵';
	if (name.includes('ruler')) return '📏';
	return '✨';
}

function createMaterialIcon(material, className) {
	const icon = getMaterialIcon(material);
	const isDrawnIcon = icon === 'tape' || icon === 'bottle-cap';
	const element = makeElement(
		'span',
		`${className}${isDrawnIcon ? ` ${icon}-icon` : ''}`,
		isDrawnIcon ? '' : icon
	);
	element.setAttribute('aria-hidden', 'true');
	return element;
}

function addSvgElement(parent, name, attributes, text) {
	const element = document.createElementNS('http://www.w3.org/2000/svg', name);
	Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
	if (text) element.textContent = text;
	parent.append(element);
	return element;
}

function drawPaperPiece(parent, x, y, width, height, color, rotation) {
	const piece = addSvgElement(parent, 'g', { transform: `rotate(${rotation} ${x + width / 2} ${y + height / 2})` });
	addSvgElement(piece, 'rect', { x, y, width, height, rx: 4, fill: color, stroke: '#765f3e', 'stroke-width': 2 });
	addSvgElement(piece, 'path', { d: `M ${x + 8} ${y + 10} h ${Math.max(8, width - 16)}`, stroke: '#fffef9', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .8 });
}

function drawStepSupplies(parent, category) {
	if (category === 'containers') {
		addSvgElement(parent, 'path', { d: 'M 300 107 h 34 v 12 l 8 9 v 47 q 0 12 -12 12 h -26 q -12 0 -12 -12 v -47 l 8 -9 z', fill: '#8ec8d4', stroke: '#315b63', 'stroke-width': 3 });
		addSvgElement(parent, 'rect', { x: 305, y: 96, width: 24, height: 13, rx: 3, fill: '#f2c65d', stroke: '#765f3e', 'stroke-width': 2 });
		addSvgElement(parent, 'path', { d: 'M 294 151 q 18 9 44 0', fill: 'none', stroke: '#fffef9', 'stroke-width': 4, opacity: .85 });
		addSvgElement(parent, 'circle', { cx: 381, cy: 157, r: 19, fill: '#f2c65d', stroke: '#765f3e', 'stroke-width': 3 });
		addSvgElement(parent, 'circle', { cx: 381, cy: 157, r: 8, fill: '#fffef9', stroke: '#765f3e', 'stroke-width': 2 });
	} else if (category === 'fabric') {
		drawPaperPiece(parent, 287, 115, 58, 52, '#e99a83', -7);
		drawPaperPiece(parent, 338, 132, 58, 48, '#829fc8', 8);
		addSvgElement(parent, 'path', { d: 'M 401 143 c 0 -18 27 -18 27 0 c 0 11 -14 10 -14 20 c 0 10 18 10 18 -1', fill: 'none', stroke: '#c76e68', 'stroke-width': 7, 'stroke-linecap': 'round' });
		addSvgElement(parent, 'circle', { cx: 414, cy: 143, r: 5, fill: '#fffef9' });
	} else {
		drawPaperPiece(parent, 290, 119, 68, 51, '#d7b97e', -5);
		drawPaperPiece(parent, 351, 137, 65, 36, '#f2c65d', 8);
		addSvgElement(parent, 'path', { d: 'M 308 180 h 102', stroke: '#9b7a4c', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '7 7' });
	}
}

function renderStepArtwork(project, stepIndex) {
	const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	svg.setAttribute('class', 'step-artwork');
	svg.setAttribute('viewBox', '0 0 720 250');
	svg.setAttribute('role', 'img');
	svg.setAttribute('aria-label', `Illustration for step ${stepIndex + 1}: ${project.steps[stepIndex]}`);

	const colors = {
		mint: ['#e1edda', '#9edb77'],
		peach: ['#f7e3d8', '#e97455'],
		blue: ['#e0e9f4', '#7398c7'],
		yellow: ['#f5edcf', '#e7bf56'],
		lilac: ['#eee7f0', '#a28bb1'],
		pink: ['#f4e3e6', '#d98c9a']
	};
	const [background, accent] = colors[project.tone] || colors.mint;
	const finalStep = stepIndex === project.steps.length - 1;
	const scene = finalStep ? 'finish' : stepIndex === 0 ? 'gather' : stepIndex === 1 ? 'shape' : 'build';
	const stageLabels = {
		gather: 'GET YOUR MATERIALS READY',
		shape: 'PLAN, MEASURE & SHAPE',
		build: 'PUT THE PIECES TOGETHER',
		finish: 'YOUR PROJECT IS READY'
	};

	addSvgElement(svg, 'rect', { x: 0, y: 0, width: 720, height: 250, rx: 12, fill: background });
	addSvgElement(svg, 'circle', { cx: 620, cy: 47, r: 24, fill: '#f2c65d', opacity: .9 });
	addSvgElement(svg, 'path', { d: 'M 32 213 H 688', stroke: '#75917b', 'stroke-width': 3, 'stroke-linecap': 'round' });
	addSvgElement(svg, 'path', { d: 'M 38 224 H 682', stroke: '#75917b', 'stroke-width': 1, opacity: .5 });
	addSvgElement(svg, 'text', { x: 36, y: 43, fill: '#245c43', 'font-size': 14, 'font-family': 'Trebuchet MS, sans-serif', 'font-weight': 800, 'letter-spacing': 2 }, stageLabels[scene]);

	if (scene === 'gather') {
		drawStepSupplies(svg, project.category);
		addSvgElement(svg, 'path', { d: 'M 461 145 H 510', stroke: accent, 'stroke-width': 5, 'stroke-linecap': 'round' });
		addSvgElement(svg, 'path', { d: 'M 499 134 l 14 11 -14 11', fill: 'none', stroke: accent, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
	} else if (scene === 'shape') {
		addSvgElement(svg, 'rect', { x: 275, y: 87, width: 180, height: 109, rx: 7, fill: '#fffef9', stroke: '#6f7a68', 'stroke-width': 3 });
		addSvgElement(svg, 'path', { d: 'M 300 164 C 326 111 355 185 383 121 S 426 137 437 103', fill: 'none', stroke: accent, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '2 11' });
		addSvgElement(svg, 'path', { d: 'M 300 182 H 429', stroke: '#d8d0bc', 'stroke-width': 2 });
		addSvgElement(svg, 'path', { d: 'M 471 107 l 38 49 -11 8 -38 -49 z', fill: '#e8a65b', stroke: '#765f3e', 'stroke-width': 2 });
		addSvgElement(svg, 'path', { d: 'M 498 156 l 11 0 -6 15 z', fill: '#765f3e' });
		[0, 1, 2, 3, 4].forEach(index => addSvgElement(svg, 'path', { d: `M ${286 + index * 36} 78 v 8`, stroke: '#526852', 'stroke-width': 2 }));
	} else if (scene === 'build') {
		if (project.category === 'containers') {
			addSvgElement(svg, 'path', { d: 'M 326 101 h 54 v 14 l 12 10 v 67 q 0 11 -12 11 h -54 q -12 0 -12 -11 v -67 l 12 -10 z', fill: '#87bf9b', stroke: '#315b43', 'stroke-width': 4 });
			addSvgElement(svg, 'rect', { x: 337, y: 87, width: 31, height: 16, rx: 3, fill: accent, stroke: '#765f3e', 'stroke-width': 2 });
			addSvgElement(svg, 'path', { d: 'M 325 155 q 28 10 58 0', fill: 'none', stroke: '#fffef9', 'stroke-width': 5 });
			addSvgElement(svg, 'circle', { cx: 403, cy: 128, r: 8, fill: '#fffef9', stroke: '#315b43', 'stroke-width': 2 });
			addSvgElement(svg, 'circle', { cx: 416, cy: 157, r: 8, fill: '#fffef9', stroke: '#315b43', 'stroke-width': 2 });
		} else if (project.category === 'fabric') {
			addSvgElement(svg, 'rect', { x: 288, y: 105, width: 172, height: 91, rx: 5, fill: '#d7b97e', stroke: '#765f3e', 'stroke-width': 3 });
			for (let index = 0; index < 6; index += 1) {
				addSvgElement(svg, 'path', { d: `M ${307 + index * 25} 112 V 189`, stroke: index % 2 ? '#829fc8' : '#c76e68', 'stroke-width': 7, 'stroke-linecap': 'round' });
				addSvgElement(svg, 'path', { d: `M 299 ${121 + index * 13} H 449`, stroke: index % 2 ? '#e99a83' : '#f2c65d', 'stroke-width': 7, 'stroke-linecap': 'round' });
			}
		} else {
			addSvgElement(svg, 'path', { d: 'M 288 184 V 121 L 353 91 L 418 121 V 184 Z', fill: '#d7b97e', stroke: '#765f3e', 'stroke-width': 4, 'stroke-linejoin': 'round' });
			addSvgElement(svg, 'path', { d: 'M 353 91 V 184 M 288 121 L 353 151 L 418 121', fill: 'none', stroke: '#9b7a4c', 'stroke-width': 3 });
			addSvgElement(svg, 'path', { d: 'M 454 124 h 34 v 47 h -34 z', fill: accent, stroke: '#765f3e', 'stroke-width': 3 });
			addSvgElement(svg, 'path', { d: 'M 470 117 v 25', stroke: '#fffef9', 'stroke-width': 4, 'stroke-linecap': 'round' });
		}
		addSvgElement(svg, 'path', { d: 'M 268 146 H 244', stroke: accent, 'stroke-width': 4, 'stroke-linecap': 'round' });
		addSvgElement(svg, 'path', { d: 'M 251 137 l -12 9 12 9', fill: 'none', stroke: accent, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
	} else {
		addSvgElement(svg, 'circle', { cx: 365, cy: 141, r: 70, fill: '#fffef9', stroke: accent, 'stroke-width': 4 });
		addSvgElement(svg, 'circle', { cx: 365, cy: 141, r: 57, fill: background, stroke: '#fffef9', 'stroke-width': 3, 'stroke-dasharray': '4 7' });
		addSvgElement(svg, 'text', { x: 365, y: 163, 'text-anchor': 'middle', 'font-size': 57, 'font-family': '"Segoe UI Emoji", "Apple Color Emoji", sans-serif' }, project.icon);
		addSvgElement(svg, 'path', { d: 'M 267 117 l 6 13 14 2 -10 9 3 14 -13 -7 -12 7 3 -14 -10 -9 14 -2 z', fill: '#f2c65d', stroke: '#b18833', 'stroke-width': 1 });
		addSvgElement(svg, 'path', { d: 'M 462 160 l 5 10 11 2 -8 7 2 11 -10 -5 -10 5 2 -11 -8 -7 11 -2 z', fill: '#f2c65d', stroke: '#b18833', 'stroke-width': 1 });
		addSvgElement(svg, 'text', { x: 365, y: 231, 'text-anchor': 'middle', fill: '#245c43', 'font-size': 12, 'font-family': 'Trebuchet MS, sans-serif', 'font-weight': 800, 'letter-spacing': 1 }, 'MADE BY YOU');
	}

	addSvgElement(svg, 'rect', { x: 570, y: 170, width: 76, height: 42, rx: 12, fill: '#fffef9', stroke: '#d6dacd', 'stroke-width': 2 });
	addSvgElement(svg, 'text', { x: 608, y: 198, 'text-anchor': 'middle', 'font-size': 25, 'font-family': '"Segoe UI Emoji", "Apple Color Emoji", sans-serif' }, project.stepIcons[stepIndex] || project.icon);
	return svg;
}

function openProject(project) {
	activeProject = project;
	activeStepIndex = 0;
	document.getElementById('dialog-title').textContent = project.title;
	document.getElementById('dialog-summary').textContent = project.summary;
	document.getElementById('dialog-finish').textContent = project.finish;
	const finishImage = document.getElementById('dialog-finish-image');
	const finishedLook = finishImage.closest('.finished-look');
	if (project.finishImage) {
		finishImage.src = project.finishImage;
		finishImage.alt = project.finishImageAlt;
		finishImage.hidden = false;
		finishedLook.classList.add('has-image');
	} else {
		finishImage.hidden = true;
		finishImage.removeAttribute('src');
		finishImage.alt = '';
		finishedLook.classList.remove('has-image');
	}
	document.getElementById('dialog-material').textContent = project.material;
	document.getElementById('dialog-time').textContent = `${project.time} · ${project.age}`;

	const dialogArt = document.getElementById('dialog-art');
	dialogArt.className = `dialog-art tone-${project.tone}`;
	if (project.finishImage) {
		const artImage = makeElement('img', 'dialog-art-image');
		artImage.src = project.finishImage;
		artImage.alt = project.finishImageAlt;
		dialogArt.replaceChildren(artImage);
	} else {
		dialogArt.replaceChildren(
			makeElement('span', 'final-art-sticker sticker-one', project.stepIcons[0]),
			makeElement('span', 'final-art-sticker sticker-two', project.stepIcons[2]),
			makeElement('span', 'project-emoji', project.icon)
		);
	}

	const materialsList = document.getElementById('dialog-materials');
	materialsList.replaceChildren(...project.materials.map(material => {
		const sticker = makeElement('li', 'material-chip');
		const icon = createMaterialIcon(material, 'material-chip-icon');
		sticker.append(icon, makeElement('span', 'material-chip-label', material));
		return sticker;
	}));

	renderGuideStep();

	projectDialog.showModal();
}

function renderGuideStep() {
	if (!activeProject) return;

	const stepNumber = activeStepIndex + 1;
	const lastStep = activeStepIndex === activeProject.steps.length - 1;
	document.getElementById('step-progress').textContent = `STEP ${stepNumber} OF ${activeProject.steps.length}`;
	document.getElementById('step-instruction').textContent = activeProject.steps[activeStepIndex];

	const picture = document.getElementById('step-picture');
	picture.replaceChildren(renderStepArtwork(activeProject, activeStepIndex));

	const previousButton = document.getElementById('step-previous');
	previousButton.disabled = activeStepIndex === 0;
	const nextButton = document.getElementById('step-next');
	nextButton.textContent = lastStep ? 'Done ✓' : 'Next step →';
	nextButton.setAttribute('aria-label', lastStep ? 'Finish project guide' : 'Go to next step');

	const dots = document.getElementById('step-dots');
	dots.replaceChildren(...activeProject.steps.map((step, index) => {
		const dot = makeElement('button', 'step-dot');
		dot.type = 'button';
		dot.setAttribute('aria-label', `Go to step ${index + 1}`);
		if (index === activeStepIndex) dot.setAttribute('aria-current', 'step');
		dot.addEventListener('click', () => {
			goToGuideStep(index);
		});
		return dot;
	}));
}

function goToGuideStep(index) {
	if (!activeProject) return;
	activeStepIndex = Math.max(0, Math.min(index, activeProject.steps.length - 1));
	renderGuideStep();
}

document.getElementById('step-previous').addEventListener('click', () => {
	if (activeProject && activeStepIndex > 0) {
		goToGuideStep(activeStepIndex - 1);
	}
});
document.getElementById('step-next').addEventListener('click', () => {
	if (!activeProject) return;
	if (activeStepIndex === activeProject.steps.length - 1) {
		projectDialog.close();
		return;
	}
	goToGuideStep(activeStepIndex + 1);
});

document.querySelectorAll('.filter-btn').forEach(button => {
	button.addEventListener('click', () => {
		activeFilter = button.dataset.filter;
		document.querySelectorAll('.filter-btn').forEach(filterButton => {
			const isActive = filterButton === button;
			filterButton.classList.toggle('active', isActive);
			filterButton.setAttribute('aria-pressed', String(isActive));
		});
		renderProjects();
	});
});

document.getElementById('clear-inventory').addEventListener('click', () => {
	inventoryMaterials.forEach(material => {
		savedInventory[material.id] = 0;
		const input = document.getElementById(`inventory-${material.id}`);
		input.value = '0';
		input.closest('.inventory-item').classList.remove('has-material');
	});
	localStorage.setItem('loopLabInventory', JSON.stringify(savedInventory));
	renderRecommendations();
});

const materialsToggle = document.getElementById('toggle-materials');
const materialsSection = document.getElementById('materials-finder');
materialsToggle.addEventListener('click', () => {
	const isOpening = materialsSection.hidden;
	materialsSection.hidden = !isOpening;
	materialsToggle.setAttribute('aria-expanded', String(isOpening));
	materialsToggle.querySelector('span').textContent = isOpening ? '−' : '＋';
	if (isOpening) materialsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

searchInput.addEventListener('input', renderProjects);
document.getElementById('dialog-close').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', event => {
	if (event.target === projectDialog) projectDialog.close();
});
document.addEventListener('keydown', event => {
	if (event.key === '/' && !projectDialog.open && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
		event.preventDefault();
		searchInput.focus();
	}
});

renderInventory();
renderRecommendations();
renderProjects();
