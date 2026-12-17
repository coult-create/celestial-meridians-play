/* The Meridian Directory, in-game edition (round 16.5). Built by tools/build_codex.py from the Meridian Directory artifact
   (slug 95e6bb87-9c0c-487c-b70a-1520e6d1fedc): same look, layout and text. Loaded the first time the Codex opens.
   In the game: your standing with each company the game tracks; sealed files hidden unless the test bench shows them;
   no "Idea" notes; the game's logos and patches replace the placeholder crests where they exist. */
(function(){var B=window.CXB||(window.CXB={});
var CSS=":host{color-scheme:dark;--bg:#0b1a30;--leaf:#10233f;--leaf2:#142a4a;--ink:#e9e4d6;--dim:#a9b3c2;--dim2:#7d8798;--gold:#c9a45c;--gold2:#e3c47e;--line:#2a4166;--fam:#c9a45c}\n*{box-sizing:border-box;min-width:0}\n:host{display:block;height:100%;background:var(--bg);color:var(--ink);font:16px/1.5 \"Source Sans 3\",system-ui,sans-serif;overflow:hidden}\n.app{display:grid;grid-template-columns:minmax(0,1fr) 30px;grid-template-rows:minmax(0,1fr) auto;height:100%;max-width:560px;margin:0 auto;border-inline:1px solid var(--line)}\n.deck{grid-column:1;grid-row:1;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;background:var(--leaf)}\n.deck::-webkit-scrollbar{display:none}\n.leaf{flex:0 0 100%;scroll-snap-align:start;overflow-y:auto;overscroll-behavior:contain;padding:0 0 28px;background:linear-gradient(var(--leaf),var(--leaf2))}\n.tabs{grid-column:2;grid-row:1/3;display:flex;flex-direction:column;background:#081426;border-left:1px solid var(--line)}\n.tab{flex:1;border:0;border-bottom:1px solid #081426;color:#0b1a30;font:600 13px \"Source Sans 3\",sans-serif;writing-mode:vertical-rl;padding:6px 0;cursor:pointer;opacity:.45;white-space:nowrap;overflow:hidden}\n.tab.on{opacity:1;box-shadow:inset 3px 0 0 var(--gold2)}\n.tab:focus-visible,.nav button:focus-visible,.toc button:focus-visible,.rv:focus-visible,summary:focus-visible,#q:focus-visible{outline:2px solid var(--gold2);outline-offset:-2px}\n.nav{grid-column:1;grid-row:2;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:#081426;border-top:1px solid var(--gold)}\n.nav button{min-height:44px;min-width:88px;background:transparent;color:var(--gold2);border:1px solid var(--gold);border-radius:22px;font:600 15px \"Source Sans 3\",sans-serif;cursor:pointer}\n.nav button:disabled{opacity:.3}\n.nav span{color:var(--dim);font-size:14px;white-space:nowrap}\n.band{position:relative;aspect-ratio:5/2;background:#050b16;border-bottom:1px solid var(--gold)}\n.band svg{position:absolute;inset:0;width:100%;height:100%}\n.plate{position:absolute;left:10px;bottom:8px;font-size:13px;color:#d9d2bf;background:rgba(5,11,22,.72);padding:2px 8px;border:1px solid rgba(201,164,92,.5);border-radius:3px}\n.head{display:flex;gap:14px;align-items:center;padding:16px 18px 6px}\n.head svg{flex:none;width:72px;height:72px;filter:drop-shadow(0 3px 6px rgba(0,0,0,.5))}\nh1,h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;line-height:1.05;margin:0;text-wrap:balance}\nh1{font-size:32px;color:#f3eddc}\n.meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;font-size:13px;color:var(--dim)}\n.chip{border:1px solid var(--line);border-radius:3px;padding:1px 7px}\n.chip.nw{border-color:var(--gold);color:var(--gold2)}\n.tag{margin:4px 18px 0;color:var(--dim);font-style:italic}\n.sec{margin:18px 18px 0;padding-top:10px;border-top:2px solid var(--fam)}\n.sec.game{border-top-color:var(--gold)}\nh2{font-size:24px;color:var(--gold2);margin-bottom:8px}\n.sec>p{margin:0 0 8px}\n.row{display:grid;grid-template-columns:6.6em minmax(0,1fr);gap:10px;padding:7px 0;border-bottom:1px solid rgba(42,65,102,.6)}\n.row b{font-weight:600;color:var(--dim);font-size:14px}\n.row p{margin:0}\nul.ppl{margin:0;padding:0;list-style:none}\nul.ppl li{padding:5px 0;border-bottom:1px solid rgba(42,65,102,.6)}\n.rv{font:15px \"Source Sans 3\",sans-serif;color:var(--ink);background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:14px;padding:3px 10px;cursor:pointer;min-height:32px}\n.myth{margin:12px 0 0;padding:10px 12px;background:rgba(201,164,92,.08);border-left:3px solid var(--gold);border-radius:0 4px 4px 0}\n.myth b{color:var(--gold2)}\ndetails.seal{margin:14px 0 0;border:1px solid #6b2a26;border-radius:4px;background:rgba(107,42,38,.14)}\ndetails.seal summary{min-height:44px;display:flex;align-items:center;gap:10px;padding:6px 12px;cursor:pointer;color:#e6a59b;font-weight:600;list-style:none}\ndetails.seal summary::-webkit-details-marker{display:none}\ndetails.seal summary::before{content:\"\";width:16px;height:16px;border-radius:50%;background:#8f2f28;box-shadow:inset 0 0 0 3px #b8483f;flex:none}\ndetails.seal p{margin:0;padding:0 12px 12px}\n.note{font-size:13px;color:var(--dim2);margin-top:12px}\n.cover{padding:26px 20px}\n.cover h1{font-size:42px}\n.lede{color:var(--dim);margin:10px 0 14px;max-width:60ch}\n.crest{display:block;margin:0 auto 14px;width:120px;height:120px}\n#q{width:100%;min-height:44px;font:16px \"Source Sans 3\",sans-serif;color:var(--ink);background:#081426;border:1px solid var(--gold);border-radius:22px;padding:8px 16px}\n#q::placeholder{color:var(--dim2)}\n.key{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--dim);margin:10px 0 0}\n.toc{display:grid;gap:6px;margin-top:10px}\n.toc button{display:flex;gap:12px;align-items:center;min-height:52px;width:100%;text-align:left;background:rgba(255,255,255,.02);border:1px solid var(--line);border-radius:6px;color:var(--ink);font:16px \"Source Sans 3\",sans-serif;padding:6px 10px;cursor:pointer}\n.toc button svg{width:40px;height:40px;flex:none}\n.toc small{display:block;color:var(--dim);font-size:13px}\n.toc .nwd{color:var(--gold2)}\n.fam{display:flex;align-items:center;gap:10px;margin:18px 0 4px;font-family:\"Cormorant Garamond\",serif;font-size:22px;font-weight:700}\n.sw{width:14px;height:14px;border-radius:2px;flex:none}\n.famname{font-size:13px;color:var(--fam);margin-bottom:2px}\n.empty{color:var(--dim);margin-top:16px}\n.tl{list-style:none;margin:0;padding:0}\n.tl li{display:grid;grid-template-columns:4.6em minmax(0,1fr);gap:10px;padding:8px 0;border-bottom:1px solid rgba(42,65,102,.6)}\n.tl .y{font-family:\"Cormorant Garamond\",serif;font-size:21px;font-weight:700;color:var(--gold2);line-height:1.1;white-space:nowrap}\n.tl .k{display:inline-block;font-size:12px;border:1px solid var(--line);border-radius:3px;padding:0 6px;margin-left:6px;color:var(--dim);white-space:nowrap}\n.tl .k.real{border-color:#4fa3a0;color:#8fd1cd}\n@media (prefers-reduced-motion:no-preference){.deck{scroll-behavior:smooth}}\n.pimg{flex:none;width:72px;height:72px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #c9a45c,0 3px 8px rgba(0,0,0,.55);background:#0b1a30}\n.toc .pimg{width:40px;height:40px;box-shadow:0 0 0 2px #c9a45c}\n.bimg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}\n.bimg img{max-width:100%;max-height:100%;object-fit:contain;display:block}\n.stand{margin:2px 0 6px;padding:8px 0 10px;border-bottom:1px solid rgba(42,65,102,.6)}\n.stand .sl{display:flex;justify-content:space-between;gap:10px;align-items:baseline}\n.stand b{font-weight:600;color:var(--dim);font-size:14px}.stand span{color:var(--gold2);font-weight:600}\n.stand .bar{height:6px;border-radius:3px;background:#081426;border:1px solid var(--line);margin-top:6px;overflow:hidden}\n.stand .bar u{display:block;height:100%;background:linear-gradient(90deg,#8a6a31,#e3c47e)}\n.stand .sp{margin:6px 0 0;font-size:13px;color:var(--gold2)}\n[hidden]{display:none!important}";
B.directory={title:'The Meridian Directory',short:'Meridian Directory',sub:'Who’s who in the solar system, 2100, and where you stand with each.',
mount:function(root,api,startId){
root.innerHTML='<style>'+CSS+'</style><div class="app"><main class="deck" id="deck" aria-label="Organization directory"></main><nav class="tabs" id="tabs" aria-label="Sections"></nav><div class="nav"><button id="prev" type="button">Previous</button><span id="pg">Contents</span><button id="next" type="button">Next</button></div></div>';
const FAMS=[
 {k:'hist',n:'A short history',t:'History',c:'#e9e4d6'},
 {k:'soc',n:'The Society and services',t:'Society',c:'#c9a45c'},
 {k:'gov',n:'Governments and treaty bodies',t:'Govts',c:'#d07a6e'},
 {k:'fin',n:'Investors and finance',t:'Money',c:'#7fbf9a'},
 {k:'gear',n:'Outfitters',t:'Gear',c:'#7fa8c9'},
 {k:'min',n:'Mining and resources',t:'Mining',c:'#b48a5c'},
 {k:'sci',n:'Science, climate and heritage',t:'Science',c:'#4fa3a0'},
 {k:'trav',n:'News, media and travel',t:'Travel',c:'#d38fb0'},
 {k:'faith',n:'Faith',t:'Faith',c:'#a98bd0'}];
const O=[
/* ---------------- SOCIETY AND SERVICES ---------------- */
{k:'mer',fam:'soc',n:'The Meridian Society',tag:'The exploration society you work for',est:'1904',base:'Meridian Hall, Earth–Moon L1',
 lore:'Founded in 1904, in the heroic age of polar exploration, by surveyors and expedition veterans who held that a map is a promise kept to whoever comes next. Its traditions are still Edwardian: letterheads, wax seals, engraved medals, and a currency, the Mark, named after the brass benchmark disks surveyors set into rock. In 2100 it charters field explorers like you, publishes what they find, and gives the honours that make careers. Motto: “Explore. Understand. Endure.”',
 want:'Findings published, not sold or sealed. Firsts, names, samples and honest data.',
 trade:'Society-grade gear (the extreme ratings, from the quartermaster only), charters, awards and prize money.',
 edge:'Standing with the Society can’t be bought, only earned. It unlocks Society gear and, with landings on all seven feature worlds, the Lifetime Fellowship.',
 rivt:'None openly. Its quarrel is with anyone who hides data.',
 at:'Chapter houses at every hub; runs Arrokoth Light, the farthest staffed post.',
 ppl:['Secretary Adaeze Okafor, keeper of the 1904 founding charter, who writes the formal letters','President Augustin Delacroix-Hale, elderly and ceremonial, who presents the Fellowship','Quartermaster Hollis Grange, who knows every piece of gear ever issued','Fellows’ Room steward Albert Nkemelu, who hears every rumour first','Keeper Evander Thale, alone at Arrokoth Light'],
 sealed:'The Society isn’t spotless. The Verona Priory library holds an old Society survey that contradicts the official maps. A Society expedition vanished on Titan in the 2060s and its beacon is still out there. And the last entries in the Arrokoth Light logbook were written by an explorer who never came back.'},
{k:'omni',fam:'soc',n:'Omniprovision Co.',tag:'The supply giant that runs most stations',est:'2041',base:'Tharsis Gate, Mars',
 lore:'Started in 2041 as a startup hauling supplies between asteroid mines, Omniprovision grew into the company that runs most stations, builds most capsules and makes every drop delivery. Its house brand, Omni, is in every upgrade tree: the cheapest, the heaviest, the plainest, and stocked everywhere. Explorers grumble about it the way sailors grumble about ship’s rations, and rely on it just as much.',
 want:'Basic surveys and steady customers.',trade:'Omni gear in every tree, consumables, capsules, drop delivery.',
 edge:'Sponsorship gives free drop deliveries.',rivt:'Every specialist brand, mildly.',
 at:'Runs or co-runs Tharsis Gate, Valhalla, Messina, Occator, Kraken, Ishtar and many outposts.',
 ppl:['Quartermaster Dev Malhotra (Tharsis Gate), who sends your first contracts','Station master Gloria Esteban (Tharsis Gate)','Station master Elif Kaya (Messina Station), who posts the shortage list','Station master Kwame Asante (Valhalla Station)']},
{k:'grd',fam:'soc',n:'Deep Space Guardians',tag:'“Someone always comes.”',est:'2060s',base:'Rhea Guardians Station, Saturn',
 lore:'Descended from the orbital lifeguard crews of the 2060s, who pulled workers off failing tethers and drifting cargo. When a suit meter runs out, a Guardians craft arrives, clamps onto your life-support pack and reels you in, and you wake in the med bay with a bill. In slang they’re the D-Space Guardians. They post the Most Guardians pickups board at every station themselves.',
 want:'Explorers who come home, and hazard reports from the field.',trade:'Rescue plans, Guardians-surplus field kits, capsule upgrades at the Rhea dry dock.',
 edge:'Rescue-plan discounts; lower rescue fees in a system with a Guardians base.',rivt:'None.',
 at:'A post at every outpost; command and dry dock at Rhea.',
 ppl:['Commander Ayo Bankole, Saturn command, who writes the hazard bulletins and has a pet theory about a ring around Rhea','Rescue pilot Lt. Keanu Akana','Flight surgeon Dr. Elena Rusu','Dry-dock chief Marisol Vega'],
 sealed:'The Rhea rescue logs have gaps. Some pickups were never recorded, or were recorded somewhere else.',
 idea:'Search-and-rescue contracts: the Guardians hire you to find an explorer or crew that has gone silent, using beacon pings and the relay network.'},
{k:'idn',fam:'soc',n:'Interplanetary Data Network',tag:'The relay network and the mail',base:'Relay offices everywhere',
 lore:'The IDN carries every transmission between the worlds. Half public utility and half monopoly, it owns the relay nodes at every beacon, sets each system’s pass windows and takes a fee from every upload. Data moves at the speed of light and not a moment faster, and the IDN prints the light delay on every message.',
 want:'Relay jobs: carry another team’s data during your pass window.',trade:'Relay time, mail, priority upload passes.',
 edge:'Priority passes jump the queue.',rival:'hz',at:'Relay office at every station; relay nodes at every beacon.',
 idea:'Every byte an explorer sends crosses IDN nodes. Anyone who wanted to watch what explorers transmit would start here.'},
{k:'reg',fam:'soc',n:'Interplanetary Claims Registry',tag:'Where every mining claim is recorded',base:'Claims registries at the hubs',
 lore:'A treaty body that records every mining claim, so that a claim staked on Titan is honoured by a bank on Ceres. Its clerks sit in the claims office at every mining station. Heritage sites, Society reserves, government-certified sites and the Enceladus contamination zone can’t be claimed.',
 want:'Properly staked cells: four corner stakes and 80% mapped.',trade:'Claim registration (150 Mk plus 40 Mk a cell).',
 rivt:'None.',at:'Claims offices at hubs and mining outposts.',
 ppl:['Claims registrar Saoirse Byrne (Tharsis Gate)','Claims clerk Tomás Reyes (Occator Exchange)']},
{k:'irt',fam:'soc',n:'Interplanetary Records Trust',tag:'The archive at the edge of the cold',base:'Wunda Archive, Umbriel',
 lore:'Keeps the solar system’s long-term records on Umbriel, a cold, dark, quiet moon where nothing degrades: deeds, charters, original surveys, seed and gene records. Archivists here think in centuries.',
 want:'Anything rare enough to archive.',trade:'Pays a premium for rare data and samples.',rivt:'None.',at:'Wunda Archive.',
 ppl:['Archivist Nadia Petrova','Deputy archivist Silas Wren','Records Trust warden Gerrit de Vries'],
 sealed:'Some archived records have been altered. Petrova can prove it if you bring her the right data.'},

/* ---------------- GOVERNMENTS ---------------- */
{k:'cpt',fam:'gov',n:'The Atlantic Compact',tag:'“The Compact.” The big western bloc',base:'Liaison offices at the hubs',
 lore:'Old institutions, deep pockets, slow paperwork and strict secrecy. The Outer Space Treaty still holds on paper, so no one can claim territory. Instead the Compact races to certify sites (base locations, relay points, depots), because a certified site gives first use under the treaty.',
 want:'Certified sites (forward bases, solar farms, landing pads, relay masts, remote depots), strategic-materials surveys, recoveries, and findings sealed on request.',
 trade:'The best-paying contracts and the most classified work.',edge:'At the Cleared tier, entry to its restricted zones.',rival:'ccd',
 at:'Government liaison offices at the larger hubs; notice boards at outposts.',
 sealed:'Publicly the Compact and the Concord are bitter rivals. Privately they run one joint program to bury the evidence of alien life. Clues: odd sealed requests, the same request from both blocs days apart, restricted zones that fence the same ground, a rival penalty that vanishes for sealed work, probe parts marked by both blocs’ labs, and finally one liaison office signing for both.'},
{k:'ccd',fam:'gov',n:'The Pacific Concord',tag:'“The Concord.” The big eastern bloc',base:'Liaison offices at the hubs',
 lore:'Moves fast, builds aggressively and races for sites. Where the Compact pays more, the Concord posts more: short deadlines and a bonus for beating the Compact to a site. High standing with one bloc makes the other offer you 10–15% less.',
 want:'Site races won, many contracts done quickly, strategic surveys.',trade:'Many contracts, short deadlines, bonuses.',edge:'Certifying a site first in a race pays a bonus and dents the Compact.',rival:'cpt',
 at:'Government liaison offices at the larger hubs.',
 sealed:'The Concord is the Compact’s partner in the cover-up. Leaking one bloc’s secret no longer helps the other: both turn on you together and both networks of restricted zones close.'},
{k:'lea',fam:'gov',n:'The Equatorial League',tag:'“The League.” Launch states near the equator',base:'Launch sites on Earth’s equator',
 lore:'A coalition of states near the equator, where Earth’s spin gives every launch a real head start (about 465 m/s at the equator). It stays out of the bloc race and sells launches to both.',
 want:'Field tests of its labs’ prototype suit parts and tools; site contracts at lower pay.',trade:'Cheaper launches and cargo landers.',
 edge:'A League contract or launch cuts the delta-v cost of a trip; you keep field-test gear that survives.',rivt:'None; it sells to everyone.',
 note:'Outside the bloc secret.'},
{k:'can',fam:'gov',n:'The Lagrange Cantons',tag:'“The Cantons.” Small, neutral, Swiss-like',base:'Treaty offices at Meridian Hall',
 lore:'The Cantons run the banks, host the treaty offices and mediate disputes between the blocs. They have no army and want none; their power is that everyone needs a neutral party.',
 want:'Treaty work: inspect reserves and certified sites and confirm they match what was filed. Sometimes they don’t.',trade:'Inspection and certification contracts.',
 edge:'No rival penalty for working with them.',rivt:'None.',
 sealed:'The Cantons are outside the secret, which makes them the natural ally for an explorer who decides to expose it. One of their inspections finds a site filed by both blocs under different names.'},
{k:'opa',fam:'gov',n:'Office of Planetary Affairs',tag:'Permits, customs and restricted zones',base:'Deimos Customs House; Conamara Station, Europa',
 lore:'The treaty office that issues landing permits, certifies samples bound for Earth and decides who may go where on Europa. Polite, procedural and very hard to argue with. Its certification matters: certified samples sell for a bonus at Meridian Hall.',
 want:'Compliance.',trade:'Permits and sample certification.',edge:'Controls access to restricted ground.',rivt:'None.',
 at:'Deimos Customs House and Conamara Station.',
 ppl:['Inspector Mariam Haddad (Deimos), strict, and starting to notice things','Liaison Dr. Hal Whitcombe (Conamara), polite and evasive','Agent Dana Briggs, security at Conamara'],
 sealed:'The Office answers to both blocs. It is the joint treaty office of the Compact and the Concord, and the public face of their shared secret. That is why samples are seized and rerouted at Deimos (Haddad has seen it in the logs), and why some zones on Europa are denied for reasons that don’t hold up.'},
{k:'neo',fam:'gov',n:'Near-Earth Watch',nw:1,tag:'Planetary defense',base:'Didymos Defense Station',
 lore:'The service that tracks asteroids that could one day hit Earth. Its two staffed posts sit on Bennu, which has a small chance of hitting Earth in the 2180s, and on Didymos, where NASA’s DART spacecraft crashed into the moonlet Dimorphos in 2022 and changed its orbit, the first test of deflecting an asteroid. A memorial plaque for DART hangs in the station.',
 want:'Orbit-tracking data, impact-crater surveys, and transponders placed on asteroids.',trade:'Tracking and characterization contracts.',rivt:'None.',
 at:'Bennu Watch and Didymos Defense Station (both staffed beacons).',
 ppl:['Director Dr. Hélène Arnaud (Didymos)','Deflection engineer Jae-won Choi','Watch officer Dr. Tamsin Ellery (Bennu)','Tracker Yusuf Arslan'],
 note:'The stations were already in the design; the name of the service is new.'},

/* ---------------- INVESTORS AND FINANCE ---------------- */
{k:'ash',fam:'fin',n:'Ashgrove Ventures',nw:1,tag:'Your lead backer',base:'Meridian Hall, investors’ floor',
 lore:'The venture firm that put up the money for your expedition. Its terms are goal-based: hit a milestone and the next tranche arrives; miss one and the partners start asking pointed questions by email. Ashgrove doesn’t care about medals. It cares about maps that turn into claims, and claims that turn into money.',
 want:'Milestones with dates: map a share of a world, reach a new system, register claims, land a headline find.',
 trade:'Funding tranches and bonuses for beating a goal.',edge:'Its goals give the main progression a spine.',rival:'kit',
 ppl:['Managing partner Selene Marchetti, sharp, patient and never surprised'],
 idea:'Ashgrove’s own backers aren’t listed anywhere. The story could ask who is really paying for you.'},
{k:'kit',fam:'fin',n:'The Kittredge Family Office',nw:1,tag:'Old money that pays for glory',base:'Meridian Hall',
 lore:'A family fortune that has backed explorers for generations, for the prestige rather than the returns. The Kittredges want their name on the Society’s honour boards, a portrait in the Fellows’ Room, and if possible a formation named after one of them.',
 want:'Awards, summits, records and named formations.',trade:'Bonuses for each medal; a large bonus for the Lifetime Fellowship.',
 edge:'The one backer who pays for honours instead of claims.',rival:'ash',
 ppl:['Honora Kittredge, fourth-generation head of the family']},
{k:'cef',fam:'fin',n:'Commonwealth Explorers Fund',nw:1,tag:'Crowdfunded by ordinary people on Earth',base:'Earth',
 lore:'Hundreds of thousands of small backers on Earth, each chipping in a little to follow a real explorer. They pay small but steady, they read every dispatch, and they are very loud when they’re pleased.',
 want:'Regular dispatches and photos. Each month backers vote on one goal (“stand on Olympus Mons”, “see an eclipse from Io”).',
 trade:'A small monthly stipend; a bonus when the vote’s goal is met.',edge:'Raises your public profile, which helps with sponsors and media.',rivt:'None.',
 ppl:['Fund steward Tobias Achebe-Lund']},
{k:'lst',fam:'fin',n:'Lagrange Savings & Trust',tag:'The bank at every hub',base:'Meridian Hall',
 lore:'Discreet, old-fashioned, with offshore branches nobody asks about. It holds investor accounts with goal-based terms, makes loans and keeps debts. It is chartered in the Lagrange Cantons, which is why nobody ever audits it.',
 want:'Good credit.',trade:'Investor accounts, loans.',edge:'Better loan terms at higher Society Standing.',rivt:'None.',
 at:'A branch at every hub.',
 ppl:['Bank manager Cornelius Wynn (Meridian Hall)','Inês Carvalho (Ishtar Aerostat)','Oskar Lund (Occator Exchange)'],
 note:'The link to the Cantons is new.'},
{k:'lru',fam:'fin',n:'Long Reach Underwriters',tag:'Insurers of explorers',base:'Meridian Hall',
 lore:'Has insured explorers since the first crewed Mars landings. A per-trip policy means your cargo and unsent data survive a Guardians rescue instead of being lost.',
 want:'A clean rescue record.',trade:'Trip policies.',edge:'Cheaper premiums the fewer times you’re rescued.',rivt:'None.',
 at:'An agent at every hub.',ppl:['Insurance agent Beatriz Salgado (Meridian Hall)']},

/* ---------------- OUTFITTERS ---------------- */
{k:'hal',fam:'gear',n:'Halvorsen & Daughters',tag:'Polar outfitters since 1891',est:'1891',base:'Tromsø, Norway',
 lore:'A family-run polar outfitter that supplied Arctic expeditions long before anyone left Earth, and still signs its shops in carved-wood lettering. Its gear works a few degrees colder than the label says, and its repairers can fix anything.',
 want:'Polar and cold-trap surveys.',trade:'Cold suits, thermal-cycling joints, boots, grapples.',
 edge:'Extra margin past the stated cold rating; best repairs. Sponsorship: field repairs anywhere.',rival:'kes',
 at:'Strongest in the outer system; the specialty at Messina Station.'},
{k:'kes',fam:'gear',n:'Kestrel Dynamics',tag:'Light, fast, aerospace',base:'Mars',
 lore:'A sleek mobility firm born in the Mars boom. Everything it makes is the lightest of its kind, and it makes every jetpack in the game. Halvorsen’s people think Kestrel gear is fragile; Kestrel’s people think Halvorsen’s is furniture.',
 want:'Low-gravity test flights.',trade:'Mobility gear, all propulsion packs, tethers.',
 edge:'Lightest gear; faster refills. Sponsorship: free propellant.',rival:'hal',at:'Strongest in the inner system and at Titan.'},
{k:'kep',fam:'gear',n:'Kepler Shielding',tag:'Radiation protection',base:'Valhalla Station, Callisto',
 lore:'A radiation-shielding specialist born in the stations around Jupiter’s moons, where the radiation belts are the deadliest in the solar system. Serious, industrial, and proud of it.',
 want:'Radiation maps.',trade:'Polyethylene layers, water jackets, dosimeters, radiation monitors.',
 edge:'Lighter shielding and a precise dose forecast on the HUD. Sponsorship: free dose drugs.',rival:'jpa',at:'Showroom at Valhalla Station.'},
{k:'ost',fam:'gear',n:'Ostrander Survey Instruments',tag:'A cartographer’s brand since 1887',est:'1887',base:'Earth',
 lore:'Survey instrument makers since 1887, from brass theodolites to orbital spectrometers. Explorers who care about maps carry Ostrander.',
 want:'Formation maps and naming data.',trade:'Scanners, spectrometers, ground-penetrating radar, mapping tools, survey beacons, telescopes.',
 edge:'Wider survey footprint; higher claim value. Sponsorship: an even wider footprint.',rival:'bb'},
{k:'bri',fam:'gear',n:'Brightline Optical',tag:'Visors and cameras',base:'Earth',
 lore:'An optics and imaging house whose cameras have photographed every world. It sells the gear for Photo mode and buys the best pictures back.',
 want:'Sky and event photos, comet images.',trade:'Helmets, visors, cameras, telescopes.',
 edge:'Wider zoom, better infrared, sharper photos. Sponsorship: photo payouts +25%.',rival:'hm',at:'The specialty at Cassini Regio Overlook.'},
{k:'hz',fam:'gear',n:'Hertzfeld Radio Co.',tag:'Radio makers since 1912',est:'1912',base:'Earth',
 lore:'A radio maker since 1912 that built receivers for the first interplanetary relays, and still badges its sets in chrome and red. It would like very much to break the IDN’s grip.',
 want:'Relay jobs.',trade:'Comms gear, antennas, interference filters.',
 edge:'Faster uploads and fewer corrupted chunks. Sponsorship: no network fee.',rival:'idn'},
{k:'amw',fam:'gear',n:'Abyssal Marine Works',tag:'From the deep sea to Venus',base:'Earth',
 lore:'A deep-sea diving outfitter that moved into high-pressure suits. Its engineers have spent a century keeping people alive under crushing pressure, which is exactly what Venus’s surface and Europa’s ocean require.',
 want:'Field data from high-pressure places.',trade:'Pressure suits, hardened joints.',edge:'Longer life at high pressure.',rivt:'None.'},
{k:'hsf',fam:'gear',n:'Halley Spaceframe Co.',tag:'Capsule builders',base:'Earth',
 lore:'A capsule builder competing head-on with Omniprovision’s own capsules. Smaller, better made, more expensive.',
 want:'Landing data.',trade:'Cargo grids, precision landing, short-hop thrusters.',edge:'More cargo cells per upgrade.',rival:'omni'},
{k:'tre',fam:'gear',n:'Tremor & Sons Instruments',tag:'Seismometers',base:'Earth',
 lore:'Once a boutique vendor, now the name in seismometers and instrument networks. Three of its seismometers on one moon can locate a quake, and the new fracture becomes a formation worth finding.',
 want:'Quake records; rockfall locations after events.',trade:'Seismometers and instrument networks.',
 edge:'Sponsorship: free instrument servicing.',rival:'ost'},
{k:'aur',fam:'gear',n:'Aurora Atmospherics',tag:'Weather and plume instruments',base:'Kraken Exchange, Titan',
 lore:'Makes the instruments that measure air that isn’t Earth’s: Titan’s methane weather and the plumes of Enceladus and Triton.',
 want:'Titan weather data; plume chemistry during peaks.',trade:'Weather stations, plume samplers, dust counters.',
 edge:'Sponsorship: free plume-sampler cartridges.',rival:'shc'},
{k:'aeg',fam:'gear',n:'Aegis Medical',tag:'Medicine for the field',base:'Meridian Hall',
 lore:'Makes radiation drugs and injury kits, and runs medical trials among explorers, which pay well and ask you to take notes on yourself.',
 want:'Medical trial contracts.',trade:'Radiation drugs, injury kits.',edge:'Sponsorship: free medical care after rescues.',rivt:'None.'},

/* ---------------- MINING AND RESOURCES ---------------- */
{k:'ares',fam:'min',n:'Ares Mineral Combine',tag:'The largest miner on Mars and Phobos',base:'Tharsis Gate, Mars',
 lore:'Tough, practical, unglamorous. Ares ships ore down Mars’s gravity well from Stickney Depot on Phobos, and its drills last longer than anyone’s. When Ares workers strike, dust-seal prices rise across the inner system.',
 want:'Claims on rocky worlds; Mars ore surveys.',trade:'Drills, dust seals; buys rocky-world claims.',
 edge:'Sponsorship: higher claim offers.',rival:'bb',at:'Headquarters at Tharsis Gate; runs Stickney Depot.',
 ppl:['Ares rep Viktor Lindahl (Tharsis Gate)','Foreman Bo Lindqvist (Stickney Depot)']},
{k:'bb',fam:'min',n:'Belt & Basin Mining',tag:'A cooperative that became a corporation',base:'Occator Exchange, Ceres',
 lore:'Began as a cooperative of asteroid-belt prospectors and grew into a corporation that still calls its shareholders members. It mines asteroids and icy worlds and runs the best assay labs in the belt.',
 want:'Asteroid and icy-world claims; assays.',trade:'Metal-cutting tools, sample canisters, core drills.',
 edge:'Highest assay payouts. Sponsorship: free assays and no claim fees.',rival:'ares',at:'Co-runs Occator Exchange; runs Rheasilvia Camp on Vesta.'},
{k:'shc',fam:'min',n:'Saturn Hydrocarbon Co.',tag:'Titan’s refiner; methane is its oil',base:'Kraken Exchange, Titan',
 lore:'Pumps Titan’s methane seas with floating cryogenic rigs and refines them into rocket fuel. A Titan storm halts its refining, and methalox prices rise across the outer system.',
 want:'Hydrocarbon maps; storm-damage surveys.',trade:'Methalox refills, cold-rated seals.',edge:'Cheapest methalox in the game.',rival:'aur',
 at:'Runs Kraken Exchange, the Saturn hub.',ppl:['Refinery manager Joaquín Ferreira','Station master Yara Khoury','Refinery safety officer Lucía Paredes']},
{k:'nnc',fam:'min',n:'Neptune Nitrogen Co.',tag:'Very rich, very far away',base:'Triton Nitrogen Exchange',
 lore:'Every habitat needs nitrogen for its air, and Triton is covered in it. That makes Neptune Nitrogen the wealthiest company this far from the Sun, and its hub the most polished station in the outer system.',
 want:'Nitrogen-deposit surveys; geyser data.',trade:'Nitrogen for cold-gas packs and suit air; premium cold insulation.',
 edge:'Cheap nitrogen. Sponsorship: free nitrogen.',rival:'ucc',at:'Runs Triton Nitrogen Exchange.',ppl:['Company director Ingrid Solberg','Long-haul dispatcher Imogen Hart, who books runs to Pluto and Arrokoth']},
{k:'ucc',fam:'min',n:'Uranian Carbon Co.',tag:'Carbon ices into fuel',base:'Ariel Carbon Works',
 lore:'Turns the carbon dioxide and carbon monoxide ices of Uranus’s moons into fuel feedstock. A small company that dreams of being Neptune Nitrogen.',
 want:'CO₂ and CO ice samples; carbon claims.',trade:'Buys carbon ices, graphite and kerogen.',rival:'nnc',at:'Ariel Carbon Works.',ppl:['Works manager Dagny Ødegaard']},
{k:'ven',fam:'min',n:'Venera Chemical',tag:'Venus’s chemical conglomerate',base:'Ishtar Aerostat, Venus',
 lore:'Harvests chemicals from Venus’s sulfuric-acid clouds and owns much of Ishtar Aerostat, a floating city about 50 km up, where the pressure and temperature are close to Earth’s. Its coatings keep seals alive in the most corrosive places in the solar system.',
 want:'Sulfur, salt and perchlorate; Venus vent data.',trade:'Acid-proof coatings, sealed layers, seal kits.',edge:'Seals last longer in corrosive places.',rivt:'None.',
 at:'Co-runs Ishtar Aerostat.',ppl:['City administrator Lena Sokolova','Chief envelope engineer Ravi Chaudhry','Altitude officer Petra Novak']},
{k:'hes',fam:'min',n:'Hesperus Holdings',tag:'A conglomerate that always bids',base:'Meridian Hall',
 lore:'Owns a slice of everything from water depots to fusion fuel. It makes an offer on every claim, and the offer is always a little low (about 0.85 of value).',
 want:'Anything: water, gases, metals, isotopes, regolith.',trade:'Buys claims of every kind.',edge:'Always there when no one else is.',rivt:'Every mining company, quietly.'},
{k:'pc',fam:'min',n:'Prospect & Cole',tag:'A family of speculators',base:'Occator Exchange',
 lore:'A family firm that bets on what claims might be. It likes options and joint ventures, and it’s the only buyer that pays full value for a claim nobody has assayed yet.',
 want:'Unassayed claims.',trade:'Options, joint ventures.',edge:'No discount for unassayed claims.',rivt:'None.'},
{k:'hlc',fam:'min',n:'Halcyon Metals',tag:'Metals and rare elements',base:'Psyche',
 lore:'A specialist in metals and rare elements: platinum, palladium, rhodium, uranium and xenon. Every shipment of platinum it sends to Earth pushes the price down, so it pays most for the first.',
 want:'Metal and rare-element claims.',trade:'Buys platinum-group metals, uranium, xenon.',rivt:'None.'},
{k:'rle',fam:'min',n:'Red Line Extraction',tag:'Aggressive, fast and Martian',base:'Mars',
 lore:'A hard-driving Mars outfit that buys claims fast (at about 1.08 of value), leases short and doesn’t much care who it annoys. Every other mining company counts it as a rival.',
 want:'Claims it can work quickly.',trade:'Fast buyouts, short leases.',edge:'Sponsorship: a second push-back a week on offers.',rivt:'Every mining company.'},
{k:'tpw',fam:'min',n:'Tethys Pure Water Co.',tag:'The cleanest water in the system',base:'Ithaca Waterworks, Tethys',
 lore:'Bottles the Saturn system’s purest water at one of Tethys’s Lagrange points and advertises it across the solar system as a luxury brand.',
 want:'Ice-purity surveys.',trade:'Water, air canisters.',edge:'Cheapest air in the outer system.',rivt:'None.',ppl:['Plant manager Hannelore Weiss']},
{k:'jpa',fam:'min',n:'Jovian Power Authority',tag:'Electricity from Io',base:'Loki Watch, Io',
 lore:'Taps the electric current that flows between Io and Jupiter along the magnetic field (the Io flux tube, a real circuit carrying millions of amperes). Its Io crew rotates fast because of the radiation, so you rarely meet the same person twice.',
 want:'Eruption and lava data.',trade:'Suit batteries, radiation-hardened electronics.',edge:'Bigger batteries for heaters and cooling.',rival:'kep',
 at:'Runs Loki Watch; co-runs Valhalla Station.',ppl:['Liaison Oluwaseun Adeyemi (Valhalla)','Radiation safety officer Dr. Sun-hee Lim, the only face at Loki Watch twice']},
{k:'hpa',fam:'min',n:'Caloris Power Authority',tag:'Solar power behind a sunshade',base:'Sunshade Station, Mercury',
 lore:'Harvests solar power at Mercury from behind a giant sunshade, the only station where the window shows the Sun as a threat.',
 want:'Polar ice surveys; samples from Mercury’s hollows.',trade:'Nearly free shield-cell recharges; later, power beaming to the surface.',rivt:'None.',
 ppl:['Shift chief Rafael Duarte'],note:'Renamed from Helios Power Authority to avoid a clash with Helios Media. Named after Caloris Planitia, Mercury’s largest impact basin.'},
{k:'kgc',fam:'min',n:'Kuiper Gateway Co.',tag:'The last real port before the dark',base:'Sputnik Station, Pluto',
 lore:'Runs the station above Pluto, the jumping-off point for the Kuiper Belt, supplied by long-haul runs from Triton.',
 want:'Glacier-flow data; methane-snow samples.',trade:'Supplies at outer-system prices.',rivt:'None.',ppl:['Station manager Hamid Rostami']},
{k:'psy',fam:'min',n:'The Psyche Strike prospectors',tag:'A metal-rush boom town',base:'Psyche',
 lore:'Independent prospectors living on a metal asteroid, under hand-painted signs, with prices and royalties that swing with every metal-market rumour. There’s talk of claim-jumping.',
 want:'Metal assays.',trade:'Metal-cutting tools.',rivt:'Each other.',ppl:['“Mayor” Cash Delaney','Assayer Esperanza Villa','Enforcer Grady Mulvaney']},

/* ---------------- SCIENCE, CLIMATE AND HERITAGE ---------------- */
{k:'eli',fam:'sci',n:'Enceladus Life Institute',tag:'The search for life',base:'Baghdad Sulcus Lab, Enceladus',
 lore:'An astrobiology institute funded by universities and a few churches, studying the water plumes from Enceladus’s tiger stripes, where Cassini found salt, organic molecules and dissolved phosphate from a buried ocean. Every visitor pays a decontamination fee, and the ground south of 55°S can’t be claimed.',
 want:'Biosamples, collected sterile.',trade:'Sterile sample canisters.',edge:'The highest sample prices in the game.',rivt:'None.',
 ppl:['Dr. Sofía Navarro','Decontamination officer Henrik Strand'],
 idea:'If the cover-up is about alien life, the Institute is closest to finding it, and has the most to lose if it’s told to stay quiet.'},
{k:'hrs',fam:'sci',n:'The Herschel consortia',tag:'Two rival teams and one young ocean',base:'Herschel Station, Mimas',
 lore:'Two research consortia racing to study the hidden ocean inside Mimas. In 2024 scientists reported a wobble in Mimas’s orbit that points to an ocean only about 5–15 million years old. The two leads send competing contracts, and helping one annoys the other. Their engineer works for both and sleeps very little.',
 want:'Ice-depth and ocean data.',trade:'Competing research contracts.',rivt:'Each other.',
 ppl:['Dr. Anika Rao, lead of the Clearwater Ice Consortium','Dr. Felix Moreau, lead of the Deepwell Ocean Group','Engineer Gabriel Costa, shared and exhausted'],
 sealed:'One of the consortia is funded through a shell company.'},
{k:'owb',fam:'sci',n:'Oberon Weather Bureau',tag:'Forecasting the solar wind',base:'Oberon',
 lore:'A space-weather observatory. Oberon, Uranus’s outermost large moon, spends part of each orbit outside the planet’s magnetic field, out in the raw solar wind, which makes it a natural weather station.',
 want:'Magnetic-field data.',trade:'Solar-storm forecasts that help plan transmissions.',rivt:'None.',ppl:['Chief forecaster Dr. Ulla Bergström']},
{k:'cht',fam:'sci',n:'Cassini Heritage Trust',tag:'Recovering the history of exploration',base:'Kraken Exchange, Titan',
 lore:'Keeps heritage records and recovers lost artifacts of exploration, and fights mining companies over every heritage zone. It runs the Huygens heritage tours on Titan.',
 want:'Heritage records; recovered artifacts.',trade:'Access to restricted heritage zones.',rivt:'Mining companies.',
 ppl:['Huygens heritage guide Élodie Marchand'],
 idea:'Lost-hardware hunts. NASA’s Mars Polar Lander and its two Deep Space 2 probes went silent in 1999 and have never been found. Britain’s Beagle 2 was only spotted in orbital pictures in 2015, eleven years after it vanished. Invented losses from 2030–2090 can fill the gap to 2100.'},
{k:'lht',fam:'sci',n:'Lunar Heritage Trust',tag:'Guardians of the landing sites',base:'Tranquility Wayhouse, Moon',
 lore:'Protects the historic landing sites on the Moon, with a protected zone around every one and an Apollo museum with souvenir prices.',
 want:'Heritage photos from outside the protected zones.',trade:'Heritage tours.',rivt:'None.',
 ppl:['Curator Ilse Brandt','Heritage warden Colm Doyle']},
{k:'had',fam:'sci',n:'The Hadean Institute',nw:1,tag:'Earth’s oldest rocks, found on the Moon',base:'Tranquility Wayhouse, Moon',
 lore:'Earth’s earliest crust has been almost entirely recycled, but impacts billions of years ago threw pieces of it to the Moon, where nothing wears them away. In 2019 researchers reported that a fragment in an Apollo 14 sample nicknamed Big Bertha probably formed on Earth about 4 billion years ago. The Institute pays explorers to find more.',
 want:'Meteorite hunts in lunar soil; suspected Earth-rock fragments.',trade:'Large payouts for confirmed finds.',rivt:'None.',
 ppl:['Director Dr. Rafaela Okonkwo'],idea:'Counts toward the Meteorite Hunter medal.'},
{k:'stc',fam:'sci',n:'Stratum Climate Institute',nw:1,tag:'Reading climate history in the ice',base:'Tharsis Gate, Mars',
 lore:'Studies how planets’ climates change by reading records laid down over millions of years. Mars’s polar caps are stacked in layers, each one a record of a different climate as Mars’s tilt slowly rocked. Old lakebeds such as Jezero hold even older records.',
 want:'Ice cores, photos of layered cliffs, and lakebed samples.',trade:'Core-sample contracts.',rivt:'None.',
 ppl:['Lead scientist Dr. Linnea Holmqvist']},
{k:'hth',fam:'sci',n:'The Hearth Foundation',nw:1,tag:'A climate charity that studies other worlds',base:'Earth',
 lore:'An Earth climate charity that treats two planets as warnings: Venus, where a runaway greenhouse made the surface hot enough to melt lead, and Mars, which has lost most of its air to space. It funds research on both so Earth never follows either.',
 want:'Venus atmosphere and surface chemistry; Mars air-loss data.',trade:'Pays more when the data is published openly.',rivt:'None.',
 ppl:['Director Amaka Rosenthal']},
{k:'cpn',fam:'sci',n:'Commission on Planetary Names',nw:1,tag:'Who gets to name what',base:'Meridian Hall',
 lore:'Approves the names explorers give to formations, the way the International Astronomical Union does today. It also checks the maps: when an explorer finds that the official map is wrong, the Commission wants to know.',
 want:'Ground-truthing: places where orbital maps disagree with the ground.',trade:'Naming rights; correction bounties.',rivt:'None.',
 ppl:['Commissioner Inés Vallejo'],idea:'Ties straight into the altered records at Wunda Archive and the contradicting survey at Verona Priory.'},

/* ---------------- NEWS, MEDIA AND TRAVEL ---------------- */
{k:'her',fam:'trav',n:'The Interplanetary Herald',tag:'Newspaper of record',base:'News bureaus at every hub',
 lore:'The solar system’s newspaper of record. News reaches each station at the speed of light, so the Herald at Triton is always hours behind the Herald at Mars. The story of the cover-up develops in its pages.',
 want:'Stories.',trade:'News.',rivt:'None.',
 ppl:['Bureau chief Jun-seo Park (Meridian Hall)','Kofi Owusu (Ishtar Aerostat)','Chidi Eze (Tharsis Gate)']},
{k:'hm',fam:'trav',n:'Helios Media',tag:'Pictures and footage',base:'Meridian Hall',
 lore:'Sells pictures of the solar system to Earth, and pays well for exclusives: a fresh eruption, a comet, a storm front on Titan. It bids against Brightline for the same photos.',
 want:'Event footage and photos, first.',trade:'Buys photos and footage.',edge:'Sponsorship: a bonus for exclusives.',rival:'bri',
 sealed:'Leaking a sealed finding to Helios Media pays big, but ruins your standing with the government that sealed it.'},
{k:'gol',fam:'trav',n:'Grand Orrery Lines',nw:1,tag:'Luxury tours of the planets',base:'Cassini Regio Overlook, Iapetus',
 lore:'The tour operator that runs the lodge on Iapetus, the only big moon where Saturn’s rings appear open, for wealthy tourists and painters. It’s always looking for the next great view.',
 want:'View sites certified to a spec (“Saturn over 10° above the horizon, a sheer drop in front”), eclipse trips, ring photographs.',trade:'View-site contracts.',edge:'Brightline cameras and Photo mode upgrades in the lodge shop.',rival:'pfg',
 ppl:['Lodge manager Philippa Hartley','Resident painter Théo Fournier'],
 sealed:'The lodge has a “weather station” with a docking ring nobody is allowed to enter.',
 note:'The lodge was already in the design as a tourism outpost; the operator’s name is new.'},
{k:'pfg',fam:'trav',n:'Pathfinder Guides',nw:1,tag:'Adventure guiding for amateurs',base:'Rheasilvia Camp, Vesta',
 lore:'Takes well-off amateurs up the Seven Summits of the solar system and into caves and canyons, on routes someone else scouted first. That someone is you.',
 want:'Route scouting and fixed anchors on peaks; cave surveys.',trade:'Route contracts; guide fees.',rival:'gol',
 ppl:['Camp boss Pemba Dorje','Guide Astrid Kjær']},
{k:'umb',fam:'trav',n:'The Umbraphile Circle',nw:1,tag:'Eclipse chasers',base:'Meridian Hall',
 lore:'An “umbraphile” is someone who loves eclipses. This club charters trips to stand in shadows on other worlds: Jupiter swallowing the Sun from Io, Phobos crossing the Sun over Mars. Members pay for confirmed forecasts and the exact spot to stand.',
 want:'Eclipse vantage data and confirmed forecasts.',trade:'Small fees and a lot of prestige.',rivt:'None.',
 ppl:['Club president Ottavio Brandauer'],idea:'Counts toward the Skywatcher medal; uses the planned eclipse events.'},
{k:'bar',fam:'trav',n:'Barycenter Station',tag:'“End of the line.”',base:'Between Pluto and Charon',
 lore:'An independent station at the point Pluto and Charon both orbit, in open space between them. Pilgrims and record-chasers come here to sign the wall.',
 want:'Visitors.',trade:'Lodging, a signature on the wall.',rivt:'None.',ppl:['Proprietor “Old Jack” Penrose','Engineer Wren Penrose, his daughter']},

/* ---------------- FAITH ---------------- */
{k:'oql',fam:'faith',n:'The Order of the Quiet Light',tag:'A contemplative order on Miranda',base:'Verona Priory, Miranda',
 lore:'A contemplative order living at a priory above Verona Rupes, one of the tallest cliffs in the solar system. It keeps silence hours, opens its library to visitors and asked that its station have no leaderboards. Explorers who observe the silence earn the Quiet Hours award.',
 want:'Respect for the silence.',trade:'Lodging; grapple line (the shop is barely stocked otherwise).',rivt:'None.',
 ppl:['Brother Tomasz','Prior Mother Agathe','Librarian Brother Ignatius','Infirmarian Sister Ngozi','Lay engineer Walt Haverford'],
 sealed:'The library holds an old Society survey that contradicts the official maps.',
 idea:'Contracts to find places of perfect darkness or silence, or to witness first light over a ridge.'},
{k:'sgf',fam:'faith',n:'Fellowship of the Second Genesis',nw:1,tag:'Life elsewhere would be holy',base:'Pilgrims’ house at Baghdad Sulcus Lab',
 lore:'A faith that holds that life found beyond Earth would be a second creation, something sacred rather than threatening. It is one of the churches that help fund the Enceladus Life Institute, and it sends pilgrims to watch the plumes.',
 want:'Life-search data, published openly.',trade:'Donations to the search for life.',rival:'c1w',
 ppl:['Elder Miriam Okwuosa'],idea:'A natural ally against the cover-up, since it wants the evidence seen.'},
{k:'c1w',fam:'faith',n:'Covenant of the One World',nw:1,tag:'Earth’s life is unique',base:'Earth',
 lore:'A faith that holds Earth’s life is unique. It doesn’t deny the data; it demands proof, and pays for independent checks of every claim of life elsewhere.',
 want:'Independent replication of every life claim.',trade:'Pays for careful second samples.',rival:'sgf',
 ppl:['Speaker Jonas Ferreira-Hale'],
 idea:'Both faiths want the evidence checked in the open, for opposite reasons, which puts both of them in the cover-up’s way.'}
];
const HIST=[
 ['1887','Ostrander Survey Instruments is founded.','g'],
 ['1891','Halvorsen & Daughters opens in Tromsø.','g'],
 ['1904','The Meridian Society is founded.','g'],
 ['1912','Hertzfeld Radio Co. is founded.','g'],
 ['1969','Apollo 11 lands at Tranquility Base.','r'],
 ['1976','Viking 1 lands on Mars.','r'],
 ['1982','Venera 13 lands on Venus and survives about two hours.','r'],
 ['1999','Mars Polar Lander and the Deep Space 2 probes go silent. They are never found.','r'],
 ['2005','Huygens lands on Titan.','r'],
 ['2021','Perseverance lands in Jezero crater.','r'],
 ['2022','DART crashes into Dimorphos and changes its orbit.','r'],
 ['2041','Omniprovision starts as an asteroid-logistics company.','g'],
 ['2060s','Orbital lifeguard crews form what becomes the Deep Space Guardians. A Society expedition vanishes on Titan.','g'],
 ['2084','Earth crosses the face of the Sun as seen from Mars (predicted; to be confirmed).','r'],
 ['≈2091','Uranus passes equinox. The northern halves of its moons, never seen by Voyager 2, come into sunlight.','g'],
 ['≈2097','Saturn’s equinox and ring-plane crossing begin Titan’s storm season.','g'],
 ['2098','Janus and Epimetheus swap orbits.','g'],
 ['2100','15 March. The game begins.','g']];
/* directory key -> game company key (CO), for standing and the company's patch */
const COK={omni:'omni',idn:'idn',hal:'halv',kes:'kest',kep:'kepler',ost:'ostr',bri:'bright',hz:'hertz',tre:'tremor',aur:'aurora',aeg:'aegis',
 ares:'ares',bb:'belt',shc:'shc',nnc:'nnc',ucc:'ucc',ven:'venera',hes:'hes',pc:'cole',hlc:'halc',rle:'redl',jpa:'jpa',cht:'cassini',hm:'helios'};
/* art already in the game: brand logos for the letterhead band, round patches for the crest */
const BRAND={omni:'omniprovision',hal:'halvorsen-daughters',kes:'kestrel-dynamics',kep:'kepler-shielding',ost:'ostrander-survey',bri:'brightline-optical',
 hz:'hertzfeld-radio',tre:'tremor-sons',aur:'aurora',aeg:'aegis-medical',cht:'cassini-heritage',hm:'helios-media',idn:'idn',grd:'deep-space-guardians'};
const SEAL=api.sealed();
const SKIPNOTE=/Helios Power Authority/;
const FAMC=Object.fromEntries(FAMS.map(f=>[f.k,f.c]));
const BYK=Object.fromEntries(O.map(o=>[o.k,o]));
const SKIP=new Set(['the','of','and','&','co.','co','inc.','for']);
function ini(n){const w=n.replace(/[“”]/g,'').split(/\s+/).filter(x=>!SKIP.has(x.toLowerCase()));return (w[0]?.[0]||'')+(w[1]?.[0]||'')}
function crest(o,big){const c=FAMC[o.fam],i=ini(o.n);return `<svg viewBox="0 0 100 100" role="img" aria-label="${o.n} crest"><defs><radialGradient id="g${o.k}${big?'b':''}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#1b3a63"/><stop offset="1" stop-color="#0b1a30"/></radialGradient><linearGradient id="r${o.k}${big?'b':''}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d699"/><stop offset=".5" stop-color="#c9a45c"/><stop offset="1" stop-color="#8a6a31"/></linearGradient></defs><circle cx="50" cy="50" r="47" fill="url(#g${o.k}${big?'b':''})" stroke="url(#r${o.k}${big?'b':''})" stroke-width="5"/><circle cx="50" cy="50" r="40.5" fill="none" stroke="${c}" stroke-width="2.2"/><path d="M50 15 L52 21 L58 23 L52 25 L50 31 L48 25 L42 23 L48 21Z" fill="${c}"/><text x="50" y="68" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="700" font-size="${i.length>1?32:38}" fill="${c}">${i}</text></svg>`}
function band(o){const c=FAMC[o.fam];return `<svg viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="h${o.k}" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="${c}" stop-opacity=".28"/><stop offset=".6" stop-color="#0b1626"/><stop offset="1" stop-color="#03070e"/></radialGradient></defs><rect width="600" height="240" fill="url(#h${o.k})"/><g fill="none" stroke="${c}" stroke-opacity=".22"><ellipse cx="300" cy="120" rx="260" ry="70" transform="rotate(-12 300 120)"/><ellipse cx="300" cy="120" rx="190" ry="48" transform="rotate(-12 300 120)"/><line x1="300" y1="0" x2="300" y2="240" stroke-dasharray="2 6"/></g><g stroke="#c9a45c" stroke-opacity=".5"><line x1="40" y1="36" x2="230" y2="36"/><line x1="370" y1="36" x2="560" y2="36"/><line x1="40" y1="204" x2="230" y2="204"/><line x1="370" y1="204" x2="560" y2="204"/></g><g transform="translate(230 50) scale(1.4)">${crest(o,1).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g></svg>`}
const row=(l,v)=>v?`<div class="row"><b>${l}</b><p>${v}</p></div>`:'';

const crestSvg=crest;
function crestArt(o){const c=COK[o.k],p=c&&api.patch(c);if(p)return `<img class="pimg" src="${p}" alt="${o.n} patch">`;
 if(o.k==='mer')return `<img class="pimg" src="${api.asset('crests/crest_meridian.jpg')}" alt="Meridian crest">`;return crestSvg(o)}
function bandArt(o){const b=BRAND[o.k];if(!b)return band(o)+'<span class="plate">Crest · placeholder art</span>';
 const c=COK[o.k];return `<div class="bimg" style="background:${(c&&api.bg(c))||'#050b16'}"><img src="${api.asset('brands/brand_'+b+'.jpg')}" alt="${o.n} logo"></div>`}
function standing(o){const c=COK[o.k],s=c&&api.standing(c);if(!s)return '';
 return `<div class="stand"><div class="sl"><b>Your standing</b><span>${s.tier} · ${s.s} of 100</span></div><div class="bar"><u style="width:${Math.max(2,s.s)}%"></u></div>${s.spon?'<p class="sp">They sponsor you.</p>':''}</div>`}
function leaf(o){
 const fam=FAMS.find(f=>f.k===o.fam);
 const rv=o.rival&&BYK[o.rival]?`<button class="rv" type="button" data-go="p-${o.rival}">${BYK[o.rival].n} →</button>`:(o.rivt||'');
 return `<section class="leaf" id="p-${o.k}" data-f="${o.fam}" style="--fam:${fam.c}" aria-label="${o.n}">
 ${BRAND[o.k]?`<div class="band">${bandArt(o)}</div>`:''}
 <div class="head">${BRAND[o.k]?'':crestArt(o)}<div><div class="famname">${fam.n}</div><h1>${o.n}</h1><div class="meta">${o.est?`<span class="chip">Founded ${o.est}</span>`:''}${o.base?`<span class="chip">${o.base}</span>`:''}${o.nw?'<span class="chip nw">New · proposed</span>':''}</div></div></div>
 <p class="tag">${o.tag}</p>
 <div class="sec"><h2>Who they are</h2><p>${o.lore}</p></div>
 <div class="sec game"><h2>Dealing with them</h2>
  ${standing(o)}
  ${row('What they want',o.want)}${row('Trade',o.trade)}${row('Their edge',o.edge)}${row('Rival',rv)}${row('Where',o.at)}
  ${o.ppl?`<h2 style="font-size:19px;margin-top:14px">People</h2><ul class="ppl">${o.ppl.map(p=>`<li>${p}</li>`).join('')}</ul>`:''}
  ${SEAL&&o.sealed?`<details class="seal"><summary>Sealed file · story spoiler</summary><p>${o.sealed}</p></details>`:''}
  ${o.note&&!SKIPNOTE.test(o.note)?`<p class="note">${o.note}</p>`:''}
 </div></section>`}

function history(){return `<section class="leaf cover" id="p-history" data-f="hist" style="--fam:#e9e4d6" aria-label="A short history">
 <h1>A short history</h1><p class="lede">The real missions the game is built on, and the invented history between now and 2100.</p>
 <ul class="tl">${HIST.map(h=>`<li><span class="y">${h[0]}</span><span>${h[1]}<span class="k ${h[2]==='r'?'real':''}">${h[2]==='r'?'Real':'Game'}</span></span></li>`).join('')}</ul>
 <p class="note">Game dates are placeholders. Real dates are standard mission history, except 2084, which still needs checking against the eclipse data.</p></section>`}

function cover(){
 const n=O.length,nn=O.filter(o=>o.nw).length;
 return `<section class="leaf cover" id="p-contents" data-f="" aria-label="Contents">
 <svg class="crest" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#0b1a30" stroke="#c9a45c" stroke-width="3"/><ellipse cx="60" cy="60" rx="46" ry="18" fill="none" stroke="#c9a45c" stroke-width="1.5" transform="rotate(-20 60 60)"/><path d="M60 18 L66 54 L102 60 L66 66 L60 102 L54 66 L18 60 L54 54Z" fill="#c9a45c"/><circle cx="60" cy="60" r="5" fill="#0b1a30"/></svg>
 <h1>The Meridian Directory</h1>
 <p class="lede">Who’s who in the solar system, 2100: the ${n} organizations an explorer deals with, what each wants, and who they quarrel with.</p>
 <input id="q" type="search" placeholder="Search names, people, places" aria-label="Search the directory" autocomplete="off">
 <div class="key"><span><span class="nwd">●</span> New · proposed (${nn})</span>${SEAL?'<span><span style="color:#e6a59b">●</span> Sealed files hold story spoilers (shown by the test bench)</span>':''}</div>
 <div class="toc"><button type="button" data-go="p-history" data-s="history timeline"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="#c9a45c" stroke-width="2"/><path d="M20 10v10l7 5" stroke="#e3c47e" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg><span>A short history<small>1887 to 2100, real and invented</small></span></button></div>
 ${FAMS.filter(f=>f.k!=='hist').map(f=>`<div class="grp"><div class="fam"><span class="sw" style="background:${f.c}"></span>${f.n}</div><div class="toc">${O.filter(o=>o.fam===f.k).map(o=>`<button type="button" data-go="p-${o.k}" data-s="${(o.n+' '+o.tag+' '+(o.base||'')+' '+(o.ppl||[]).join(' ')+' '+(o.at||'')).toLowerCase().replace(/"/g,'')}">${crestArt(o)}<span>${o.n}${o.nw?' <span class="nwd">●</span>':''}<small>${o.tag}</small></span></button>`).join('')}</div></div>`).join('')}
 <p class="empty" id="none" hidden>No organization matches that search.</p>
 <p class="note">Names are placeholders until the storyline is settled.${SEAL?' Sealed files are story secrets already in the design docs.':''}</p>
 </section>`}

const deck=root.getElementById('deck');
const HTML=[cover(),history()].concat(O.map(leaf));
deck.innerHTML=HTML.map((h,i)=>i===0?h:h.slice(0,h.indexOf('>')+1)+'</section>').join('');
const leaves=[...deck.querySelectorAll('.leaf')];
const filled=leaves.map((l,i)=>i===0);
function fill(c){for(let j=0;j<leaves.length;j++){if(j===0)continue;const near=Math.abs(j-c)<=1;if(near&&!filled[j]){const h=HTML[j];leaves[j].innerHTML=h.slice(h.indexOf('>')+1,h.lastIndexOf('</section>'));filled[j]=true;}else if(!near&&filled[j]&&Math.abs(j-c)>3){leaves[j].innerHTML='';filled[j]=false;}}}
const N=leaves.length;
const tabs=root.getElementById('tabs');
tabs.innerHTML=FAMS.map(f=>`<button class="tab" type="button" data-f="${f.k}" style="background:${f.c}" aria-label="${f.n}">${f.t}</button>`).join('');
const pg=root.getElementById('pg'),prev=root.getElementById('prev'),next=root.getElementById('next');
let cur=Math.max(0,leaves.findIndex(l=>l.id===startId)),ready=false;
const go=(i,now)=>{i=Math.max(0,Math.min(N-1,i));fill(i);if(now)deck.scrollTo({left:i*deck.clientWidth,behavior:'instant'});else deck.scrollTo({left:i*deck.clientWidth});};
function sync(){if(!deck.clientWidth)return;cur=Math.round(deck.scrollLeft/Math.max(1,deck.clientWidth));fill(cur);const f=leaves[cur]?.dataset.f||'';pg.textContent=cur===0?`Contents · ${N-1} leaves`:`${cur} / ${N-1}`;prev.disabled=cur===0;next.disabled=cur===N-1;for(const t of tabs.children)t.classList.toggle('on',t.dataset.f===f);if(ready&&leaves[cur])api.page(leaves[cur].id,leaves[cur].getAttribute('aria-label'))}
deck.addEventListener('scroll',()=>requestAnimationFrame(sync),{passive:true});
prev.addEventListener('click',()=>go(cur-1));
next.addEventListener('click',()=>go(cur+1));
deck.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(leaves.findIndex(l=>l.id===b.dataset.go))});
tabs.addEventListener('click',e=>{const t=e.target.closest('.tab');if(!t)return;go(leaves.findIndex(l=>l.dataset.f===t.dataset.f))});
const q=root.getElementById('q'),none=root.getElementById('none');
if(q)q.addEventListener('input',()=>{const s=q.value.trim().toLowerCase();let any=0;for(const g of deck.querySelectorAll('.grp')){let vis=0;for(const b of g.querySelectorAll('button')){const ok=!s||b.dataset.s.includes(s);b.hidden=!ok;if(ok)vis++}g.hidden=!vis;any+=vis}none.hidden=!!any||!s});
const ro=new ResizeObserver(()=>{if(deck.clientWidth)go(cur,true)});ro.observe(deck);
requestAnimationFrame(()=>{go(cur,true);requestAnimationFrame(()=>{sync();ready=true;})});
return {key:e=>{if(q&&root.activeElement===q)return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)},
  page:()=>leaves[cur]&&leaves[cur].id,destroy:()=>ro.disconnect()};

}};})();
