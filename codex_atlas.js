/* Atlas facts: real-world reference data for every body on the solar-system map (round 17).
   Values are rounded published figures (NASA/JPL fact sheets and mission pages) and were written from memory, Nov 2026:
   check any number before it is used for gameplay. Fields: t type, p parent, r mean radius (km), g surface gravity (m/s²),
   o orbit, d day, T temperature, dc discovery, v visits, x overview. */
var AF={
sun:{t:'Star',r:'696,000',g:'274',o:'About 26,000 light-years from the center of the Milky Way; one lap takes about 230 million years',d:'About 25 days at the equator, 35 near the poles',T:'About 5,500 °C at the visible surface; the corona is over 1 million °C',dc:'—',v:'Parker Solar Probe (closest pass, 6.1 million km), SOHO, Solar Orbiter',
 x:'A middle-aged yellow dwarf holding 99.86% of the solar system’s mass. Its light takes 8 minutes 20 seconds to reach Earth and about 80 minutes to reach Saturn. Every surface temperature, day length and solar-panel figure in the game starts here.'},
mercury:{t:'Planet',r:'2,440',g:'3.70',o:'0.39 AU from the Sun; a year of 88 days',d:'Spins once in 58.6 days; sunrise to sunrise takes 176 days',T:'−180 °C at night to 430 °C at noon',dc:'Known since antiquity',v:'Mariner 10, MESSENGER, BepiColombo (arriving 2026)',
 x:'The smallest planet and the closest to the Sun. Its huge iron core makes it the second densest planet. Ice survives in craters at the poles that never see sunlight, a few kilometers from ground that could melt lead.'},
venus:{t:'Planet',r:'6,052',g:'8.87',o:'0.72 AU from the Sun; a year of 225 days',d:'Spins backward once in 243 days; sunrise to sunrise takes 117 days',T:'About 465 °C everywhere, day and night',dc:'Known since antiquity',v:'Venera landers, Pioneer Venus, Magellan, Venus Express, Akatsuki',
 x:'Nearly Earth’s twin in size, buried under an atmosphere 92 times as dense as ours, mostly carbon dioxide, with clouds of sulfuric acid. The Soviet Venera landers lasted up to two hours on the surface. About 50 km up, pressure and temperature are close to Earth’s: the game’s Ishtar Aerostat floats there.'},
earth:{t:'Planet',r:'6,371',g:'9.81',o:'1 AU from the Sun (150 million km); a year of 365.25 days',d:'24 hours',T:'About 15 °C on average',dc:'—',v:'—',
 x:'Home, and the only world known to hold life. In the game Earth is where the money, the news and the governments are; no claims can be staked on it.'},
moon:{t:'Moon',p:'Earth',r:'1,737',g:'1.62',o:'384,400 km from Earth; one lap in 27.3 days',d:'29.5 days from sunrise to sunrise (it keeps one face to Earth)',T:'−173 °C at night to 127 °C at noon; polar craters below −240 °C',dc:'—',v:'Luna, Apollo (12 people walked here, 1969–72), Chang’e, LRO, Chandrayaan, Artemis',
 x:'Probably formed from debris when a Mars-sized body hit the young Earth. Its dust is sharp and clinging, the worst in the game for seals and fabric. Meridian Hall, the Society’s headquarters station, orbits the Earth–Moon system.'},
mars:{t:'Planet',r:'3,390',g:'3.71',o:'1.52 AU from the Sun; a year of 687 days',d:'24 hours 37 minutes',T:'About −63 °C on average; −140 °C to 20 °C',dc:'Known since antiquity',v:'Viking, Pathfinder, Spirit, Opportunity, Curiosity, Perseverance, Zhurong, many orbiters',
 x:'A cold desert with a thin carbon-dioxide air (under 1% of Earth’s pressure), the tallest volcano known (Olympus Mons, about 22 km), and a canyon system as long as the United States (Valles Marineris). The design starts the player here, under Tharsis Gate station.'},
phobos:{t:'Moon',p:'Mars',r:'11.1 (27 × 22 × 18 km)',g:'0.0057',o:'9,376 km from Mars’s center; one lap in 7 hours 39 minutes, faster than Mars turns',d:'Same as its orbit: it keeps one face to Mars',T:'About −40 °C by day, −110 °C by night',dc:'Asaph Hall, 1877',v:'Imaged by Mariner 9, Viking, Mars Express and others; Japan’s MMX sample mission is planned',
 x:'A dark, lumpy moon scored by long grooves and dominated by Stickney, a crater 9 km wide. It is spiraling inward and will break up or crash into Mars in roughly 50 million years. From its surface Mars would fill a quarter of the sky.'},
deimos:{t:'Moon',p:'Mars',r:'6.2 (15 × 12 × 11 km)',g:'0.003',o:'23,460 km from Mars’s center; one lap in 30.3 hours',d:'Same as its orbit',T:'About −40 °C by day',dc:'Asaph Hall, 1877',v:'Imaged by Viking and Mars Reconnaissance Orbiter',
 x:'The smaller and smoother of Mars’s moons: a thick blanket of dust fills most of its craters. Escape speed is about 5.6 m/s, so a hard jump leaves it for good.'},
belt:{t:'Region',r:'—',g:'—',o:'Mostly 2.1 to 3.3 AU from the Sun, between Mars and Jupiter',d:'—',T:'About −100 °C',dc:'Ceres, the first, in 1801',v:'Dawn, NEAR Shoemaker, Hayabusa 1 and 2, OSIRIS-REx, Lucy, Psyche',
 x:'Millions of rocky and metallic bodies, all together less than 5% of the Moon’s mass. They are far apart: spacecraft cross the belt without having to dodge anything. Near-Earth asteroids such as Bennu and Eros left the belt long ago.'},
ceres:{t:'Dwarf planet',p:'Asteroid belt',r:'470',g:'0.28',o:'2.77 AU from the Sun; a year of 4.6 Earth years',d:'9 hours 4 minutes',T:'About −105 °C',dc:'Giuseppe Piazzi, 1801',v:'Dawn (2015–18)',
 x:'The largest object in the asteroid belt, a quarter of its total mass. Dawn found bright salt deposits in Occator crater, left by briny water from below, and a lone mountain, Ahuna Mons. Occator Exchange is the game’s station here.'},
vesta:{t:'Asteroid',p:'Asteroid belt',r:'263',g:'0.25',o:'2.36 AU from the Sun; a year of 3.6 Earth years',d:'5 hours 20 minutes',T:'About −60 °C to −170 °C',dc:'Heinrich Olbers, 1807',v:'Dawn (2011–12)',
 x:'A layered protoplanet with a metal core. An impact carved Rheasilvia, a basin 500 km wide whose central peak rises about 20 km, among the tallest mountains in the solar system. Some meteorites found on Earth came from that blast.'},
pallas:{t:'Asteroid',p:'Asteroid belt',r:'256',g:'0.21',o:'2.77 AU from the Sun on an orbit tilted 35°',d:'7 hours 49 minutes',T:'About −110 °C',dc:'Heinrich Olbers, 1802',v:'None yet',
 x:'The third-largest body in the belt. Its steep orbit makes it one of the hardest large asteroids to reach, which is why no spacecraft has visited.'},
hygiea:{t:'Asteroid',p:'Asteroid belt',r:'217',g:'0.12',o:'3.14 AU from the Sun',d:'13 hours 50 minutes',T:'About −110 °C',dc:'Annibale de Gasparis, 1849',v:'None yet',
 x:'Nearly round in telescope images, so it may qualify as a dwarf planet. Dark, carbon-rich and primitive.'},
psyche:{t:'Asteroid',p:'Asteroid belt',r:'111',g:'0.13',o:'2.9 AU from the Sun',d:'4 hours 12 minutes',T:'About −110 °C',dc:'Annibale de Gasparis, 1852',v:'NASA’s Psyche spacecraft, arriving 2029',
 x:'Radar and light curves suggest a body rich in metal, possibly part of the core of a shattered protoplanet. Headlines value its iron and nickel in quintillions of dollars, which says more about headlines than markets.'},
eros:{t:'Near-Earth asteroid',p:'Inner solar system',r:'8.4 (34 × 11 × 11 km)',g:'0.006',o:'1.46 AU from the Sun on average; crosses Mars’s orbit',d:'5 hours 16 minutes',T:'About −150 °C to 100 °C',dc:'Gustav Witt, 1898',v:'NEAR Shoemaker orbited it and landed in 2001',
 x:'A peanut-shaped stony asteroid. NEAR Shoemaker was never designed to land, yet it touched down at walking pace and kept transmitting from the surface for two weeks.'},
bennu:{t:'Near-Earth asteroid',p:'Inner solar system',r:'0.245',g:'about 0.00006',o:'1.13 AU from the Sun on average',d:'4 hours 18 minutes',T:'About −20 °C to 120 °C',dc:'LINEAR survey, 1999',v:'OSIRIS-REx collected 121 g and returned it to Earth in 2023',
 x:'A rubble pile so loose that the sampling head sank in as if into a ball pit. The returned grains hold water-bearing clays and amino acids. It has about a 1-in-2,700 chance of hitting Earth in 2182.'},
jupiter:{t:'Planet',r:'69,911',g:'24.8 at the cloud tops',o:'5.2 AU from the Sun; a year of 11.9 Earth years',d:'9 hours 56 minutes',T:'About −110 °C at the cloud tops',dc:'Known since antiquity',v:'Pioneer 10 and 11, Voyager 1 and 2, Galileo, Cassini, New Horizons, Juno, JUICE and Europa Clipper (en route)',
 x:'Twice as massive as all the other planets together, with no surface to stand on. Its magnetic field traps radiation that would kill an unshielded person on Io in minutes; that radiation is why Jupiter’s inner moons need the heaviest suits in the game.'},
io:{t:'Moon',p:'Jupiter',r:'1,822',g:'1.80',o:'421,700 km from Jupiter; one lap in 1.77 days',d:'Same as its orbit',T:'About −130 °C; lava up to 1,600 °C',dc:'Galileo Galilei, 1610',v:'Voyager, Galileo, Juno (close passes 2023–24)',
 x:'The most volcanic body known, heated by tides from Jupiter. Over 400 active volcanoes, lava lakes such as Loki Patera, and plumes up to 400 km high. Its sulfur colors dust its neighbor Amalthea red.'},
europa:{t:'Moon',p:'Jupiter',r:'1,561',g:'1.31',o:'671,000 km from Jupiter; one lap in 3.55 days',d:'Same as its orbit',T:'About −160 °C at the equator',dc:'Galileo Galilei, 1610',v:'Voyager, Galileo; Europa Clipper arrives 2030',
 x:'A shell of ice over a salty ocean holding about twice the water of Earth’s oceans. Its surface is young and cracked into ridges and chaos terrain. One of the best places to look for life beyond Earth.'},
ganymede:{t:'Moon',p:'Jupiter',r:'2,634',g:'1.43',o:'1,070,400 km from Jupiter; one lap in 7.15 days',d:'Same as its orbit',T:'About −160 °C',dc:'Galileo Galilei, 1610',v:'Voyager, Galileo, Juno; ESA’s JUICE arrives 2031',
 x:'The largest moon in the solar system, bigger than Mercury, and the only moon with its own magnetic field, which lights auroras over its poles. Bright grooved terrain cuts across older dark ground.'},
callisto:{t:'Moon',p:'Jupiter',r:'2,410',g:'1.24',o:'1,882,700 km from Jupiter; one lap in 16.7 days',d:'Same as its orbit',T:'About −140 °C',dc:'Galileo Galilei, 1610',v:'Voyager, Galileo',
 x:'The most heavily cratered surface known, almost unchanged for four billion years. Valhalla, a ring basin 3,800 km wide, is named for the station above it. Far outside Jupiter’s worst radiation, it is the system’s safe harbor.'},
amalthea:{t:'Moon',p:'Jupiter',r:'83.5 (250 × 146 × 128 km)',g:'about 0.02',o:'181,400 km from Jupiter; one lap in 12 hours',d:'Same as its orbit',T:'About −160 °C to −110 °C',dc:'E. E. Barnard, 1892',v:'Voyager, Galileo (flew past in 2002)',
 x:'The reddest object in the solar system and so porous it may be a loose pile of ice and rock. Jupiter fills a large part of its sky, and its radiation is brutal.'},
thebe:{t:'Moon',p:'Jupiter',r:'49 (116 × 98 × 84 km)',g:'about 0.02',o:'221,900 km from Jupiter; one lap in 16 hours',d:'Same as its orbit',T:'About −150 °C',dc:'Stephen Synnott, from Voyager 1 images, 1979',v:'Voyager, Galileo',
 x:'Dust knocked off Thebe feeds the faint outer gossamer ring. A crater nearly half its size, Zethus, scars one end.'},
metis:{t:'Moon',p:'Jupiter',r:'21.5',g:'about 0.005',o:'128,000 km from Jupiter; one lap in 7 hours',d:'Same as its orbit',T:'About −150 °C',dc:'Stephen Synnott, from Voyager 1 images, 1979',v:'Voyager, Galileo',
 x:'Orbits inside Jupiter’s main ring and faster than Jupiter turns, so tides are slowly dragging it inward.'},
adrastea:{t:'Moon',p:'Jupiter',r:'8.2',g:'about 0.002',o:'129,000 km from Jupiter; one lap in 7 hours',d:'Same as its orbit',T:'About −150 °C',dc:'David Jewitt and Edward Danielson, from Voyager 2 images, 1979',v:'Voyager, Galileo',
 x:'The smallest of Jupiter’s inner moons, sitting at the outer edge of the main ring and feeding it with dust.'},
himalia:{t:'Moon',p:'Jupiter',r:'70',g:'about 0.06',o:'11.4 million km from Jupiter; one lap in 250 days',d:'7 hours 47 minutes',T:'About −150 °C',dc:'Charles Perrine, 1904',v:'Seen at a distance by Cassini and New Horizons',
 x:'The largest of Jupiter’s irregular moons, probably a captured asteroid. Elara and its other neighbors may be pieces of the same body.'},
elara:{t:'Moon',p:'Jupiter',r:'40',g:'about 0.03',o:'11.7 million km from Jupiter; one lap in 260 days',d:'About 9.6 hours',T:'About −160 °C to −110 °C',dc:'Charles Perrine, 1905',v:'None up close',
 x:'A dark captured asteroid on a long, tilted orbit. No spacecraft has resolved its shape.'},
saturn:{t:'Planet',r:'58,232',g:'10.4 at the cloud tops',o:'9.5 AU from the Sun; a year of 29.5 Earth years',d:'10 hours 33 minutes',T:'About −140 °C at the cloud tops',dc:'Known since antiquity',v:'Pioneer 11, Voyager 1 and 2, Cassini–Huygens (2004–17)',
 x:'Light enough to float in a big enough bathtub. Its rings are 280,000 km across but mostly only about 10 to 100 m thick, made of water-ice pieces from dust to house size. Kraken Exchange above Titan is the system’s port.'},
mimas:{t:'Moon',p:'Saturn',r:'198',g:'0.064',o:'185,500 km from Saturn; one lap in 22.6 hours',d:'Same as its orbit',T:'About −200 °C to −180 °C',dc:'William Herschel, 1789',v:'Voyager, Cassini',
 x:'Herschel crater, 139 km wide, is a third of the moon’s width. Cassini’s measurements of its wobble suggest a young ocean may lie beneath the ice.'},
enceladus:{t:'Moon',p:'Saturn',r:'252',g:'0.113',o:'238,000 km from Saturn; one lap in 1.37 days',d:'Same as its orbit',T:'About −200 °C; warmer along the tiger stripes',dc:'William Herschel, 1789',v:'Voyager, Cassini (flew through the plumes)',
 x:'The brightest object in the solar system. Jets from four south-polar fractures spray ocean water into space; Cassini tasted salts, silica and organic molecules in them, signs of hydrothermal vents below.'},
tethys:{t:'Moon',p:'Saturn',r:'531',g:'0.146',o:'294,600 km from Saturn; one lap in 1.89 days',d:'Same as its orbit',T:'About −187 °C',dc:'Giovanni Cassini, 1684',v:'Voyager, Cassini',
 x:'Almost pure water ice. Odysseus crater is 445 km wide, and the canyon Ithaca Chasma runs three-quarters of the way around the moon. Telesto and Calypso share its orbit.'},
dione:{t:'Moon',p:'Saturn',r:'561',g:'0.232',o:'377,400 km from Saturn; one lap in 2.74 days',d:'Same as its orbit',T:'About −186 °C',dc:'Giovanni Cassini, 1684',v:'Voyager, Cassini',
 x:'Its “wispy terrain” turned out to be bright ice cliffs hundreds of meters high. Cassini found a trace of oxygen around it. Helene and Polydeuces share its orbit.'},
rhea:{t:'Moon',p:'Saturn',r:'764',g:'0.264',o:'527,000 km from Saturn; one lap in 4.52 days',d:'Same as its orbit',T:'About −174 °C to −220 °C',dc:'Giovanni Cassini, 1672',v:'Voyager, Cassini',
 x:'Saturn’s second-largest moon, an old cratered ball of ice. Inktomi is a young crater with bright rays splashed across the surface.'},
titan:{t:'Moon',p:'Saturn',r:'2,575',g:'1.35',o:'1,221,900 km from Saturn; one lap in 15.9 days',d:'Same as its orbit',T:'About −179 °C',dc:'Christiaan Huygens, 1655',v:'Voyager 1, Cassini, Huygens probe (landed 2005); Dragonfly arrives 2034',
 x:'Bigger than Mercury, with a nitrogen atmosphere 1.5 times Earth’s pressure. Methane plays water’s role: it rains, fills rivers, and pools in seas such as Ligeia Mare. In its low gravity and thick air a person could fly with strapped-on wings.'},
hyperion:{t:'Moon',p:'Saturn',r:'135 (360 × 266 × 205 km)',g:'about 0.02',o:'1,481,000 km from Saturn; one lap in 21.3 days',d:'No steady day: it tumbles chaotically',T:'About −180 °C',dc:'William Bond and William Lassell, 1848',v:'Voyager 2, Cassini',
 x:'A porous sponge of ice, about 40% empty space, covered in deep pits with dark floors.'},
iapetus:{t:'Moon',p:'Saturn',r:'735',g:'0.22',o:'3,561,000 km from Saturn; one lap in 79 days',d:'Same as its orbit',T:'About −143 °C (dark side) to −173 °C (bright side)',dc:'Giovanni Cassini, 1671',v:'Voyager, Cassini',
 x:'One hemisphere is as dark as coal, the other as bright as snow. A ridge up to 20 km high runs along its equator like a walnut seam. Its tilted orbit gives the best view of Saturn’s rings in the system.'},
phoebe:{t:'Moon',p:'Saturn',r:'107',g:'0.05',o:'12.9 million km from Saturn, backward; one lap in 550 days',d:'9 hours 16 minutes',T:'About −200 °C',dc:'William Pickering, 1899 (the first moon found on photographs)',v:'Voyager 2, Cassini',
 x:'A captured body from the outer solar system. Dust from Phoebe spreads into an enormous faint ring, and some of it darkens Iapetus’s leading side.'},
pan:{t:'Moon',p:'Saturn',r:'14 (35 × 34 × 21 km)',g:'about 0.002',o:'133,600 km from Saturn, in the Encke Gap; one lap in 13.8 hours',d:'Same as its orbit',T:'About −190 °C',dc:'Mark Showalter, from Voyager 2 images, 1990',v:'Cassini',
 x:'Keeps the Encke Gap clear. Ring dust piled on its equator gives it its ravioli shape.'},
daphnis:{t:'Moon',p:'Saturn',r:'3.8',g:'about 0.0005',o:'136,500 km from Saturn, in the Keeler Gap',d:'Same as its orbit',T:'About −190 °C',dc:'Cassini imaging team, 2005',v:'Cassini',
 x:'About 8 km across. Its gravity raises waves up to 1.5 km tall in the edges of the gap it orbits in.'},
atlas:{t:'Moon',p:'Saturn',r:'15 (41 × 35 × 19 km)',g:'about 0.002',o:'137,700 km from Saturn, just outside the A ring',d:'Same as its orbit',T:'About −190 °C',dc:'Richard Terrile, from Voyager images, 1980',v:'Cassini',
 x:'A flying saucer of ring dust around a smaller core.'},
prometheus:{t:'Moon',p:'Saturn',r:'43 (136 × 79 × 59 km)',g:'about 0.005',o:'139,400 km from Saturn; one lap in 14.7 hours',d:'Same as its orbit',T:'About −190 °C',dc:'Stewart Collins and others, from Voyager images, 1980',v:'Cassini',
 x:'Shepherds the inner edge of the F ring, tugging out streamers and channels on every orbit.'},
pandora:{t:'Moon',p:'Saturn',r:'40 (104 × 81 × 64 km)',g:'about 0.005',o:'141,700 km from Saturn; one lap in 15.1 hours',d:'Same as its orbit',T:'About −190 °C',dc:'Stewart Collins and others, from Voyager images, 1980',v:'Cassini',
 x:'The F ring’s outer shepherd. Fine debris softens its craters.'},
epimetheus:{t:'Moon',p:'Saturn',r:'58',g:'about 0.01',o:'151,400 km from Saturn; one lap in 16.7 hours',d:'Same as its orbit',T:'About −190 °C',dc:'Richard Walker, 1966 (confirmed in 1978)',v:'Voyager, Cassini',
 x:'Swaps orbits with Janus every four years; the two never come closer than about 10,000 km.'},
janus:{t:'Moon',p:'Saturn',r:'89',g:'about 0.016',o:'151,500 km from Saturn; one lap in 16.7 hours',d:'Same as its orbit',T:'About −190 °C',dc:'Audouin Dollfus, 1966',v:'Voyager, Cassini',
 x:'The bigger of the orbit-swapping pair. Old craters cover it end to end.'},
telesto:{t:'Moon',p:'Saturn',r:'12',g:'about 0.002',o:'Leads Tethys by 60° in the same orbit',d:'Same as its orbit',T:'About −190 °C',dc:'Bradford Smith and others, 1980',v:'Cassini',
 x:'A Trojan moon riding a balance point of Tethys’s orbit. Strangely smooth, as if blanketed by fine ice.'},
calypso:{t:'Moon',p:'Saturn',r:'10.7',g:'about 0.002',o:'Trails Tethys by 60° in the same orbit',d:'Same as its orbit',T:'About −190 °C',dc:'Dan Pascu and others, 1980',v:'Cassini',
 x:'Tethys’s trailing Trojan, among the most reflective objects in the solar system.'},
helene:{t:'Moon',p:'Saturn',r:'18',g:'about 0.003',o:'Leads Dione by 60° in the same orbit',d:'Same as its orbit',T:'About −190 °C',dc:'Pierre Laques and Jean Lecacheux, 1980',v:'Cassini',
 x:'Dione’s leading Trojan. Cassini saw gullies where fine material has slid downhill.'},
uranus:{t:'Planet',r:'25,362',g:'8.87 at the cloud tops',o:'19.2 AU from the Sun; a year of 84 Earth years',d:'17 hours 14 minutes, backward',T:'About −195 °C at the cloud tops',dc:'William Herschel, 1781',v:'Voyager 2 (1986)',
 x:'An ice giant tipped on its side, 98°, so each pole gets 42 years of sun then 42 of night. Its moons orbit around the tilted equator, which is why the sun sits so low on Miranda.'},
miranda:{t:'Moon',p:'Uranus',r:'236',g:'0.079',o:'129,900 km from Uranus; one lap in 1.41 days',d:'Same as its orbit',T:'About −187 °C',dc:'Gerard Kuiper, 1948',v:'Voyager 2',
 x:'A patchwork of old cratered ground and three huge coronae. Verona Rupes is one of the tallest cliffs known.'},
ariel:{t:'Moon',p:'Uranus',r:'579',g:'0.27',o:'190,900 km from Uranus; one lap in 2.52 days',d:'Same as its orbit',T:'About −213 °C',dc:'William Lassell, 1851',v:'Voyager 2',
 x:'The brightest and youngest-looking of Uranus’s big moons, split by long fault canyons with smooth floors.'},
umbriel:{t:'Moon',p:'Uranus',r:'585',g:'0.23',o:'266,000 km from Uranus; one lap in 4.14 days',d:'Same as its orbit',T:'About −198 °C',dc:'William Lassell, 1851',v:'Voyager 2',
 x:'The darkest of the five, with one bright ring, Wunda, on a crater floor near its equator.'},
titania:{t:'Moon',p:'Uranus',r:'788',g:'0.38',o:'436,300 km from Uranus; one lap in 8.71 days',d:'Same as its orbit',T:'About −203 °C',dc:'William Herschel, 1787',v:'Voyager 2',
 x:'Uranus’s largest moon. Messina Chasmata, a canyon system about 1,500 km long, splits its surface.'},
oberon:{t:'Moon',p:'Uranus',r:'761',g:'0.35',o:'583,500 km from Uranus; one lap in 13.5 days',d:'Same as its orbit',T:'About −198 °C',dc:'William Herschel, 1787',v:'Voyager 2',
 x:'Old and heavily cratered, with dark material on many crater floors and one mountain about 11 km high seen on the limb.'},
puck:{t:'Moon',p:'Uranus',r:'81',g:'about 0.03',o:'86,000 km from Uranus; one lap in 18 hours',d:'Same as its orbit',T:'About −210 °C',dc:'Stephen Synnott, from Voyager 2 images, 1985',v:'Voyager 2',
 x:'The largest of Uranus’s small inner moons, dark and roughly round.'},
neptune:{t:'Planet',r:'24,622',g:'11.2 at the cloud tops',o:'30.1 AU from the Sun; a year of 165 Earth years',d:'16 hours 7 minutes',T:'About −200 °C at the cloud tops',dc:'Johann Galle, from Urbain Le Verrier’s prediction, 1846',v:'Voyager 2 (1989)',
 x:'The first planet found by mathematics. Its winds are the fastest measured in the solar system, over 2,000 km/h. Sunlight here is 900 times weaker than on Earth.'},
triton:{t:'Moon',p:'Neptune',r:'1,353',g:'0.78',o:'354,800 km from Neptune, backward; one lap in 5.88 days',d:'Same as its orbit',T:'About −235 °C',dc:'William Lassell, 1846',v:'Voyager 2',
 x:'A captured dwarf planet orbiting backward. Nitrogen geysers rise 8 km, and its cantaloupe terrain is unlike anything else known.'},
proteus:{t:'Moon',p:'Neptune',r:'210',g:'about 0.07',o:'117,600 km from Neptune; one lap in 27 hours',d:'Same as its orbit',T:'About −222 °C',dc:'Stephen Synnott, from Voyager 2 images, 1989',v:'Voyager 2',
 x:'About as large as a body can be without gravity pulling it round. Pharos crater spans more than half its width.'},
nereid:{t:'Moon',p:'Neptune',r:'170',g:'about 0.07',o:'Between 1.4 and 9.7 million km from Neptune; one lap in 360 days',d:'About 11.5 hours',T:'About −220 °C',dc:'Gerard Kuiper, 1949',v:'Voyager 2 (distant)',
 x:'Has one of the most stretched orbits of any moon, swinging seven times farther out at its far point than at its near one.'},
larissa:{t:'Moon',p:'Neptune',r:'97',g:'about 0.03',o:'73,500 km from Neptune; one lap in 13 hours',d:'Same as its orbit',T:'About −220 °C',dc:'Harold Reitsema and others, 1981; confirmed by Voyager 2 in 1989',v:'Voyager 2',
 x:'A dark, irregular inner moon slowly spiraling toward Neptune.'},
pluto:{t:'Dwarf planet',r:'1,188',g:'0.62',o:'39.5 AU from the Sun on average; a year of 248 Earth years',d:'6.39 days, backward',T:'About −230 °C',dc:'Clyde Tombaugh, 1930',v:'New Horizons (flew past in 2015)',
 x:'A heart-shaped glacier of nitrogen ice, Sputnik Planitia, slowly churns in cells kilometers wide. Mountains of water ice rise 3 to 4 km, and blue layered haze hangs in its thin air.'},
charon:{t:'Moon',p:'Pluto',r:'606',g:'0.29',o:'19,600 km from Pluto; one lap in 6.39 days',d:'Same as its orbit; Pluto keeps one face to Charon too',T:'About −220 °C',dc:'James Christy, 1978',v:'New Horizons',
 x:'Half Pluto’s size, so large that the two orbit a point between them. A reddish polar cap, Mordor Macula, is stained by gas escaping from Pluto.'},
nix:{t:'Moon',p:'Pluto',r:'about 20 (50 × 35 × 33 km)',g:'tiny',o:'48,700 km from Pluto; one lap in 24.9 days',d:'Tumbles chaotically',T:'About −230 °C',dc:'Hubble Space Telescope team, 2005',v:'New Horizons',
 x:'A small icy moon that tumbles because it is pulled by both Pluto and Charon.'},
hydra:{t:'Moon',p:'Pluto',r:'about 19 (51 × 37 km)',g:'tiny',o:'64,700 km from Pluto; one lap in 38.2 days',d:'Spins in about 10 hours',T:'About −230 °C',dc:'Hubble Space Telescope team, 2005',v:'New Horizons',
 x:'Pluto’s outermost known moon, covered in clean, bright water ice.'},
kuiper:{t:'Region',r:'—',g:'—',o:'Mostly 30 to 50 AU from the Sun; scattered bodies reach hundreds of AU',d:'—',T:'Around −230 °C and colder',dc:'Its first member after Pluto, Albion, in 1992',v:'New Horizons',
 x:'A broad belt of icy bodies beyond Neptune, left over from the planets’ formation. Short-period comets come from here.'},
arrokoth:{t:'Kuiper belt object',p:'Kuiper belt',r:'36 km long',g:'about 0.001',o:'44.6 AU from the Sun; a year of 298 Earth years',d:'15.9 hours',T:'About −240 °C',dc:'New Horizons team using Hubble, 2014',v:'New Horizons (flew past on Jan 1, 2019)',
 x:'The most distant object a spacecraft has visited: two flattened lobes that touched gently and stuck. A nearly untouched sample of how planets began.'},
haumea:{t:'Dwarf planet',p:'Kuiper belt',r:'about 800 (2,100 × 1,700 × 1,100 km)',g:'about 0.4',o:'43 AU from the Sun; a year of 285 Earth years',d:'3 hours 55 minutes',T:'About −240 °C',dc:'Teams led by Mike Brown and by José Luis Ortiz, 2004–05',v:'None',
 x:'Spins so fast it is stretched into an egg shape. It has a ring and two moons.'},
makemake:{t:'Dwarf planet',p:'Kuiper belt',r:'about 715',g:'about 0.5',o:'45.8 AU from the Sun; a year of 306 Earth years',d:'22.8 hours',T:'About −240 °C',dc:'Mike Brown’s team, 2005',v:'None',
 x:'Bright and reddish, coated in frozen methane. A small dark moon was found in 2016.'},
eris:{t:'Dwarf planet',p:'Scattered disk',r:'1,163',g:'0.82',o:'38 to 98 AU from the Sun; a year of 559 Earth years',d:'About 15.8 days',T:'About −240 °C',dc:'Mike Brown’s team, 2005',v:'None',
 x:'Nearly Pluto’s size and more massive. Its discovery led astronomers to define “dwarf planet” in 2006.'},
sedna:{t:'Detached object',p:'Beyond the Kuiper belt',r:'about 500',g:'about 0.4',o:'76 AU from the Sun at its closest, over 900 AU at its farthest; a year of about 11,000 Earth years',d:'About 10 hours',T:'Below −240 °C',dc:'Mike Brown, Chad Trujillo and David Rabinowitz, 2003',v:'None',
 x:'One of the most distant known bodies, reddish and far outside Neptune’s pull. It next passes closest to the Sun in 2076, a rare chance to visit.'},
comets:{t:'Region',r:'—',g:'—',o:'Short-period comets from the Kuiper belt; long-period comets from the Oort cloud, out to about 100,000 AU',d:'—',T:'—',dc:'—',v:'Giotto, Deep Impact, Stardust, Rosetta and Philae, and others',
 x:'Dirty snowballs of ice and dust. Near the Sun their ice turns to gas and they grow comas and tails millions of kilometers long.'},
halley:{t:'Comet',p:'Comets',r:'About 5.5 (15 × 8 km nucleus)',g:'tiny',o:'0.6 to 35 AU from the Sun; returns every 75 to 76 years',d:'About 2 to 7 days, complex',T:'—',dc:'Known since ancient times; its return was predicted by Edmond Halley in 1705',v:'Giotto, Vega 1 and 2 (1986)',
 x:'The best-known comet. Its next return is in July 2061.'},
c67p:{t:'Comet',p:'Comets',r:'About 2 (4.1 × 3.3 km, large lobe)',g:'about 0.0002',o:'1.2 to 5.7 AU from the Sun; returns every 6.4 years',d:'12.4 hours',T:'About −70 °C near the Sun',dc:'Klim Churyumov and Svetlana Gerasimenko, 1969',v:'Rosetta orbited it in 2014–16; the Philae lander bounced and came to rest in a shadowed crack',
 x:'A two-lobed comet the size of a small town. Rosetta found glycine, an amino acid, in its gas.'},
tempel1:{t:'Comet',p:'Comets',r:'About 3 (7.6 × 4.9 km)',g:'tiny',o:'1.5 to 4.7 AU from the Sun; returns every 5.5 years',d:'About 41 hours',T:'—',dc:'Wilhelm Tempel, 1867',v:'Deep Impact fired a 370 kg impactor into it in 2005; Stardust-NExT revisited in 2011',
 x:'The first comet hit on purpose. The blast dug a crater about 150 m wide and threw out fine powdery dust.'},
wild2:{t:'Comet',p:'Comets',r:'About 2.7',g:'tiny',o:'1.6 to 5.3 AU from the Sun; returns every 6.4 years',d:'—',T:'—',dc:'Paul Wild, 1978',v:'Stardust caught its dust in aerogel (2004) and returned it to Earth in 2006',
 x:'Its dust holds minerals that formed at high temperatures near the young Sun, then traveled out to where comets form.'},
halebopp:{t:'Comet',p:'Comets',r:'About 30 (estimates range from 20 to 40)',g:'—',o:'Comes within 0.9 AU of the Sun; returns about every 2,400 years',d:'About 11 hours',T:'—',dc:'Alan Hale and Thomas Bopp, 1995',v:'None',
 x:'The Great Comet of 1997, visible to the naked eye for 18 months, longer than any other on record.'},
interstellar:{t:'Region',r:'—',g:'—',o:'Passing through on open paths, never to return',d:'—',T:'—',dc:'The first, ʻOumuamua, in 2017',v:'None',
 x:'Objects born around other stars that cross the solar system once. Three are known. Catching one would need a fast mission ready and waiting.'},
oumuamua:{t:'Interstellar object',p:'Interstellar visitors',r:'Roughly 100 to 400 m long, very elongated',g:'—',o:'Passed 0.26 AU from the Sun in 2017 and is leaving at about 26 km/s',d:'About 7.3 hours, tumbling',T:'—',dc:'Robert Weryk with the Pan-STARRS telescope, 2017',v:'None',
 x:'The first known visitor from another star. It sped up slightly as it left without a visible coma, a puzzle still argued over.'},
borisov:{t:'Interstellar comet',p:'Interstellar visitors',r:'Under 0.5 (nucleus)',g:'—',o:'Passed 2 AU from the Sun in December 2019',d:'—',T:'—',dc:'Gennady Borisov, an amateur astronomer, 2019',v:'None',
 x:'The first known interstellar comet, and unusually rich in carbon monoxide compared with comets born here.'},
atlas3i:{t:'Interstellar comet',p:'Interstellar visitors',r:'Uncertain; estimates up to a few kilometers',g:'—',o:'Passed about 1.4 AU from the Sun in October 2025',d:'—',T:'—',dc:'The ATLAS survey telescope in Chile, July 2025',v:'Imaged from Mars orbit and by several spacecraft in passing',
 x:'The third known interstellar object and the fastest, moving at about 58 km/s before it reached the Sun. Its path suggests it may be older than the solar system.'},
didymos:{t:'Near-Earth asteroid (binary primary)',p:'Inner solar system',r:'0.38 (about 850 × 850 × 620 m)',g:'about 0.0002, near zero at the equator',o:'1.64 AU from the Sun on average; comes within about 6 million km of Earth’s orbit',d:'2 hours 16 minutes',T:'About −80 °C to 60 °C',dc:'Spacewatch, 1996',v:'DART (2022, flew in to hit Dimorphos), LICIACube; ESA’s Hera arrives late 2026',
 x:'A stony asteroid shaped like a spinning top. It turns so fast that loose rock at the equator is barely held on, and it probably shed the material that became its moon Dimorphos.'},
dimorphos:{t:'Moon of Didymos',p:'Didymos',r:'0.075 (about 177 × 174 × 116 m before impact)',g:'about 0.00005',o:'1.15 km from Didymos’s center; one orbit in 11 h 23 min (11 h 55 min before DART)',d:'Same as its orbit: one face to Didymos',T:'About −80 °C to 60 °C',dc:'Light curves from Ondřejov and other observatories, 2003',v:'DART hit it on 26 Sept 2022; LICIACube watched; Hera arrives late 2026',
 x:'A loose pile of boulders the size of a stadium. NASA’s DART spacecraft struck it at 6.1 km/s and shortened its orbit by 32 minutes: the first time people moved a celestial body on purpose. The impact likely reshaped it and set it tumbling.'},
antiopea:{t:'Asteroid (double)',p:'Outer main belt (Themis family)',r:'about 44 (88 km wide)',g:'about 0.015',o:'3.16 AU from the Sun on average; the twins are 171 km apart and circle each other every 16.5 h',d:'16.5 hours, locked to the twin',T:'About −160 °C to −80 °C',dc:'Robert Luther, 1866; found to be double in 2000 (Keck adaptive optics)',v:'None',
 x:'A true double asteroid: two near-equal bodies, each always facing the other. Their density, about 1.25 g/cm³, means they are porous rubble. How such a pair formed is still debated.'},
antiopeb:{t:'Asteroid (double)',p:'Outer main belt (Themis family)',r:'about 42 (84 km wide)',g:'about 0.015',o:'Circles its twin every 16.5 h at 171 km',d:'16.5 hours, locked to the twin',T:'About −160 °C to −80 °C',dc:'Found in 2000 with Antiope A',v:'None',
 x:'The smaller twin of 90 Antiope, provisionally named S/2000 (90) 1, only about 2% less massive than its partner.'},
ce26:{t:'Near-Earth asteroid (binary primary)',p:'Inner solar system',r:'about 1.75 (3.5 km wide)',g:'about 0.0004, less than zero at the equator',o:'2.23 AU from the Sun on average; a steep 47° tilt',d:'3 hours 18 minutes',T:'About −120 °C to 60 °C',dc:'LINEAR survey, 2002',v:'None (Arecibo radar imaged it in 2004)',
 x:'A dark, very low-density asteroid, about 0.9 g/cm³, spinning near the limit where loose rubble would fly off. Radar found a moon about 300 m wide.'},
ce26b:{t:'Moon of 2002 CE26',p:'2002 CE26',r:'about 0.15',g:'about 0.00004',o:'4.7 km from 2002 CE26; one orbit in 15.6 h',d:'Same as its orbit',T:'About −120 °C to 60 °C',dc:'Arecibo radar, 2004',v:'None',
 x:'A small, unnamed moon, probably spun off the fast-turning primary. Ground here is a reconstruction: only radar echoes exist.'}
};

window.AF=AF;
/* Atlas of the Worlds, in-game edition (round 17). The third Codex book: the solar system as a vertical map, Sun at the top,
   and a reference page for every body, with the game's own data (station, landing sites, named features, environment)
   for the worlds you can walk on. Loaded the first time the Codex opens; draws into the Codex shadow root.
   Facts: AF (atlas_facts.js, prepended by the build). Structure and game data: api.solar(), api.world(k). Only one page is in the DOM at a time. */
(function(){var B=window.CXB||(window.CXB={});
var CSS=":host{color-scheme:dark;--bg:#0b1a30;--leaf:#10233f;--leaf2:#142a4a;--ink:#e9e4d6;--dim:#a9b3c2;--gold:#c9a45c;--gold2:#e3c47e;--line:#2a4166;--c:#c9a45c}\n"+
"*{box-sizing:border-box;min-width:0}:host{display:block;height:100%;background:var(--bg);color:var(--ink);font:16px/1.5 'Source Sans 3',system-ui,sans-serif;overflow:hidden}\n"+
".app{display:grid;grid-template-rows:minmax(0,1fr) auto;height:100%;max-width:560px;margin:0 auto;border-inline:1px solid var(--line)}\n"+
".pg{overflow-y:auto;overscroll-behavior:contain;padding:0 0 28px;background:linear-gradient(var(--leaf),var(--leaf2))}\n"+
".nav{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:#081426;border-top:1px solid var(--gold)}\n"+
".nav button{min-height:44px;min-width:80px;background:transparent;color:var(--gold2);border:1px solid var(--gold);border-radius:22px;font:600 15px 'Source Sans 3',sans-serif;cursor:pointer;padding:0 12px}\n"+
".nav button:disabled{opacity:.3}.nav span{color:var(--dim);font-size:13px;text-align:center;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n"+
"h1,h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;line-height:1.05;margin:0}h1{font-size:32px;color:#f3eddc}h2{font-size:23px;color:var(--gold2);margin-bottom:8px}\n"+
".cover{padding:18px 16px}.lede{color:var(--dim);margin:6px 0 12px}\n"+
"input[type=search]{width:100%;min-height:44px;margin:0 0 12px;padding:8px 12px;border-radius:6px;border:1px solid var(--line);background:#081426;color:var(--ink);font:16px 'Source Sans 3',sans-serif}\n"+
".hits{display:grid;gap:6px;margin:0 0 12px}.hits button{min-height:44px;text-align:left;padding:6px 12px;border-radius:6px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:var(--ink);font:15px 'Source Sans 3',sans-serif}\n"+
".hits small{color:var(--dim);margin-left:6px}\n"+
/* the vertical map */
".sol{position:relative;padding:6px 0 0}.solLine{list-style:none;margin:0;padding:0 0 0 0;position:relative}\n"+
".solLine::before{content:'';position:absolute;left:21px;top:22px;bottom:22px;width:2px;background:linear-gradient(#ffcf5a,#c9a45c 30%,#2a4166)}\n"+
".solG{position:relative;margin:0 0 4px}.solNode{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:6px 8px 6px 0;background:none;border:0;color:var(--ink);text-align:left;font:16px 'Source Sans 3',sans-serif;cursor:pointer}\n"+
".solNode .dot{flex:none;width:44px;display:flex;justify-content:center;position:relative}.solNode .dot::before{content:'';width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff8 0,var(--c) 45%,#0008 120%);box-shadow:0 0 0 3px var(--leaf)}\n"+
".solNode .dot.ring::after{content:'';position:absolute;left:50%;top:50%;width:calc(var(--s) * 1.9);height:calc(var(--s) * .55);border:2px solid #d9c08c;border-radius:50%;transform:translate(-50%,-50%) rotate(-18deg)}\n"+
".solNode .dot.belt::before{border-radius:2px;width:22px;height:8px;background:repeating-linear-gradient(90deg,var(--c) 0 3px,transparent 3px 6px)}\n"+
".solNode .dot.comet::before{width:9px;height:9px;box-shadow:0 0 0 3px var(--leaf),-8px -5px 10px 1px #bfe3ff66}\n"+
".solNode .t{flex:1}.solNode b{display:block;font-size:17px;font-weight:600}.solNode small{color:var(--dim);font-size:13px}.solNode .chev{color:var(--gold);font-size:22px;transition:transform .15s}\n"+
".solNode[aria-expanded=true] .chev{transform:rotate(90deg)}.solG.here .solNode b{color:var(--gold2)}\n"+
".solMoons{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:2px 4px 10px 48px}.solMoons[hidden]{display:none}\n"+
".solChip{min-height:48px;text-align:left;padding:6px 10px;border-radius:6px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:var(--ink);font:15px 'Source Sans 3',sans-serif;cursor:pointer}\n"+
".solChip b{display:block;font-weight:600;font-size:15px}.solChip small{display:block;color:var(--dim);font-size:12px;line-height:1.25}\n"+
".solChip.play{border-color:var(--gold)}.solChip.play small{color:var(--gold2)}.solChip.cur{background:rgba(201,164,92,.18)}.solChip.planet{grid-column:1/-1}\n"+
".solNote{grid-column:1/-1;margin:2px 0 0;color:var(--dim);font-size:13px}\n"+
/* a body page */
".hero{position:relative;height:150px;background:radial-gradient(ellipse at 70% 30%,#16305a,#050b16 70%);border-bottom:1px solid var(--gold);overflow:hidden}\n"+
".hero .orb{position:absolute;right:28px;top:22px;width:106px;height:106px;border-radius:50%;background:radial-gradient(circle at 32% 30%,#fff9 0,var(--c) 38%,#000 115%);box-shadow:0 0 40px -6px var(--c)}\n"+
".hero .orb.irr{border-radius:46% 54% 42% 58%/55% 45% 55% 45%;transform:rotate(-20deg)}.hero .orb.sun{box-shadow:0 0 70px 10px #ffcf5a88}\n"+
".hero .orb.ring::after{content:'';position:absolute;left:50%;top:50%;width:200px;height:54px;border:3px solid #d9c08caa;border-radius:50%;transform:translate(-50%,-50%) rotate(-16deg)}\n"+
".hero .plate{position:absolute;left:14px;bottom:10px;font-size:12px;color:#d9d2bf;background:rgba(5,11,22,.72);padding:2px 8px;border:1px solid rgba(201,164,92,.5);border-radius:3px}\n"+
".head{padding:14px 18px 4px}.meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;font-size:13px;color:var(--dim)}.chip{border:1px solid var(--line);border-radius:3px;padding:1px 7px}\n"+
".chip.play{border-color:var(--gold);color:var(--gold2)}\n"+
".sec{margin:16px 18px 0;padding-top:10px;border-top:2px solid var(--c)}.sec.game{border-top-color:var(--gold)}.sec>p{margin:0 0 8px}\n"+
".row{display:grid;grid-template-columns:7.4em minmax(0,1fr);gap:10px;padding:7px 0;border-bottom:1px solid rgba(42,65,102,.6)}.row b{font-weight:600;color:var(--dim);font-size:14px}.row p{margin:0}\n"+
".site{padding:8px 0;border-bottom:1px solid rgba(42,65,102,.6)}.site b{display:block;color:#f3eddc}.site span{color:var(--dim);font-size:14px}\n"+
".note{color:var(--dim);font-size:13px;margin:10px 0 0}.facts{margin:0;padding-left:18px}.facts li{margin:0 0 6px}\n"+
".go{margin:12px 0 0;min-height:44px;padding:0 16px;border-radius:22px;border:1px solid var(--gold);background:rgba(201,164,92,.12);color:var(--gold2);font:600 15px 'Source Sans 3',sans-serif;cursor:pointer}\n";
var AC={sun:'#ffcf5a',mercury:'#9c9389',venus:'#e8d3a2',earth:'#4f86c6',moon:'#a7a7a2',mars:'#c4623a',phobos:'#6e5f55',deimos:'#8a7a6c',ceres:'#7d7a76',vesta:'#a89f92',psyche:'#9aa0a6',bennu:'#55514d',eros:'#a08770',
 io:'#e6c84a',europa:'#d8c7a8',ganymede:'#9c8f80',callisto:'#6f655a',amalthea:'#b5533a',elara:'#5e5a55',himalia:'#6a645e',titan:'#d9a441',enceladus:'#eef4f8',mimas:'#c9c9c6',tethys:'#dcdcd8',dione:'#cfcfcb',rhea:'#bdbcb7',iapetus:'#8c7a62',hyperion:'#b5a58e',phoebe:'#4b4843',
 miranda:'#b9b9b6',ariel:'#c8c8c6',umbriel:'#6e6e6c',titania:'#a9a29a',oberon:'#9a8c82',triton:'#e5d3cb',proteus:'#6d6a66',pluto:'#cdb59a',charon:'#9b9590',eris:'#e6e6e6',makemake:'#c9886a',haumea:'#e6e6e6',sedna:'#b0553a',arrokoth:'#a5644a'};
var KINDN={star:'Star',planet:'Planet',giant:'Giant planet',dwarf:'Dwarf planet',moon:'Moon',small:'Small body',comet:'Comet',belt:'Region'};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
B.atlas={title:'Atlas of the Worlds',short:'Atlas',sub:'Every planet, moon and comet from the Sun outward, with what we know and where you can walk.',
mount:function(root,api,startId){
 var SOL=api.solar(),ORDER=[],INFO={};
 SOL.forEach(function(g){if(g.body||!g.list.length)ORDER.push(g.k);else ORDER.push(g.k);INFO[g.k]={n:g.n,kind:g.kind,c:AC[g.k]||g.c,ring:g.ring,grp:g};g.list.forEach(function(b){ORDER.push(b[0]);INFO[b[0]]={n:b[1],kind:b[2],c:AC[b[0]]||g.c,grp:g};});});
 root.innerHTML='<style>'+CSS+'</style><div class="app"><div class="pg" id="pg"></div><div class="nav"><button type="button" id="prev">‹ Prev</button><span id="where"></span><button type="button" id="next">Next ›</button></div></div>';
 var pg=root.getElementById('pg'),prev=root.getElementById('prev'),next=root.getElementById('next'),where=root.getElementById('where'),cur='p-contents',open={},q='';
 var hg=api.here&&api.here()?(function(){for(var i=0;i<SOL.length;i++){if(SOL[i].list.some(function(b){return b[0]===api.here();}))return SOL[i].k;}return null;})():null;if(hg)open[hg]=true;
 function row(k,v){return v&&v!=='—'?'<div class="row"><b>'+k+'</b><p>'+esc(v)+'</p></div>':'';}
 function contents(){pg.innerHTML='<div class="cover"><h1>Atlas of the Worlds</h1><p class="lede">The solar system from the Sun outward. Tap a planet or belt to open it, then any body for its page. Gold entries are charted: you can walk there now.</p>'+
   '<input type="search" id="q" placeholder="Find a world" aria-label="Find a world" autocomplete="off"><div class="hits" id="hits"></div><div id="map"></div></div>';
   api.solarInto(root.getElementById('map'),{mode:'atlas',here:api.here&&api.here(),open:open,pick:function(k){show('p-'+k);},toggled:function(k,on){open[k]=on;}});
   var qi=root.getElementById('q'),hits=root.getElementById('hits');qi.value=q;
   function find(){q=qi.value.trim().toLowerCase();hits.innerHTML='';if(!q)return;ORDER.filter(function(k){return INFO[k].n.toLowerCase().indexOf(q)>=0;}).slice(0,8).forEach(function(k){var b=document.createElement('button');b.type='button';
     b.innerHTML=esc(INFO[k].n)+'<small>'+esc(KINDN[INFO[k].kind]||'')+(INFO[k].grp.k!==k?' · '+esc(INFO[k].grp.n):'')+'</small>';b.addEventListener('click',function(){show('p-'+k);});hits.appendChild(b);});
     if(!hits.children.length)hits.innerHTML='<p class="note" style="margin:0">Nothing by that name in the Atlas.</p>';}
   qi.addEventListener('input',find);if(q)find();}
 function body(k){var I=INFO[k],F=(window.AF||{})[k]||{},W=api.world(k),irr=I.kind==='small'||I.kind==='comet';
   var h='<div class="hero" style="--c:'+I.c+'"><div class="orb'+(irr?' irr':'')+(k==='sun'?' sun':'')+(I.ring&&k===I.grp.k?' ring':'')+'"></div><span class="plate">'+(W?'Charted · walk here now':'Placeholder picture')+'</span></div>';
   h+='<div class="head"><h1>'+esc(I.n)+'</h1><div class="meta"><span class="chip">'+esc(F.t||KINDN[I.kind]||'')+'</span>'+(F.p?'<span class="chip">'+esc(F.p)+'</span>':(I.grp.k!==k?'<span class="chip">'+esc(I.grp.n)+'</span>':''))+(W?'<span class="chip play">Charted</span>':'<span class="chip">Not yet charted</span>')+'</div></div>';
   h+='<div class="sec" style="--c:'+I.c+'"><h2>In real life</h2><p>'+esc(F.x||'')+'</p>'+row('Mean radius',F.r&&F.r!=='—'?F.r+' km':'')+row('Surface gravity',F.g&&F.g!=='—'?F.g+(/m\/s/.test(F.g)?'':' m/s²'):'')+row('Orbit',F.o)+row('Day',F.d)+row('Temperature',F.T)+row('Discovered',F.dc)+row('Visited by',F.v)+'</div>';
   if(W){h+='<div class="sec game"><h2>In the game</h2>'+(W.known?'<p><i>'+esc(W.known)+'.</i></p>':'')+(W.desc?'<p>'+esc(W.desc)+'</p>':'')+
       row('Station',W.station.n+' · '+W.station.tier)+row('Run by',W.station.op)+row('Why it’s there',W.station.charter)+row('Quirk',W.station.quirk)+
       row('Ground',Math.round(W.tK[0])+'–'+Math.round(W.tK[1])+' K ('+Math.round(W.tK[0]-273.15)+' to '+Math.round(W.tK[1]-273.15)+' °C)')+row('Gravity',W.gTxt)+row('Air',W.press)+row('Radiation',(W.rad<0.1?W.rad.toFixed(3):Math.round(W.rad))+' mSv/h outside'+(W.rad>1?' · shielding needed':''))+
       (W.sites.length?'<h2 style="font-size:20px;margin-top:14px">Landing sites</h2>'+W.sites.map(function(s){return '<div class="site"><b>'+esc(s.n)+'</b><span>'+esc(s.b)+'</span></div>';}).join(''):'')+
       (W.feats.length?'<h2 style="font-size:20px;margin-top:14px">Named places</h2>'+W.feats.map(function(f){return '<div class="site"><b>'+esc(f.n)+'</b><span>'+esc(f.fact)+'</span></div>';}).join(''):'')+
       (W.facts.length?'<h2 style="font-size:20px;margin-top:14px">Worth knowing</h2><ul class="facts">'+W.facts.map(function(f){return '<li>'+esc(f)+'</li>';}).join('')+'</ul>':'')+
       (W.src?'<p class="note">Terrain data: '+esc(W.src)+'</p>':'')+'<button type="button" class="go" data-go="'+k+'">Open it on the world map</button></div>';}
   else{var st=I.grp.stn;h+='<div class="sec game"><h2>In the game</h2><p>Not charted yet: there is no ground to walk on in this version. '+(st&&(I.grp.k===k||I.grp.k==='belt')?'Planned station: '+esc(st)+'. ':'')+'It is on the World Roadmap and arrives in a later round.</p></div>';}
   pg.innerHTML=h;var g=pg.querySelector('.go');if(g)g.addEventListener('click',function(){api.goWorld(k);});}
 function show(id){cur=id;pg.scrollTop=0;var k=id.slice(2);if(id==='p-contents'||!INFO[k]){cur='p-contents';contents();}else body(k);
   var i=ORDER.indexOf(cur.slice(2));prev.disabled=cur==='p-contents';next.disabled=i>=ORDER.length-1;
   prev.textContent=cur==='p-contents'?'‹ Prev':(i<=0?'‹ Map':'‹ Prev');where.textContent=cur==='p-contents'?'Map · '+ORDER.length+' bodies':INFO[cur.slice(2)].n+' · '+(i+1)+' of '+ORDER.length;
   api.page(cur,cur==='p-contents'?'the map':INFO[cur.slice(2)].n);}
 prev.addEventListener('click',function(){var i=ORDER.indexOf(cur.slice(2));show(i<=0?'p-contents':'p-'+ORDER[i-1]);});
 next.addEventListener('click',function(){var i=cur==='p-contents'?-1:ORDER.indexOf(cur.slice(2));if(i<ORDER.length-1)show('p-'+ORDER[i+1]);});
 show(startId||'p-contents');
 return {key:function(e){var t=root.activeElement;if(t&&t.id==='q')return;if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click();},page:function(){return cur;},destroy:function(){}};
}};})();
