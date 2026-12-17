/* Commodity Codex, in-game edition (round 16.5). Built by tools/build_codex.py from the Commodity Codex artifact
   (slug 9a1dae15-757f-421c-945e-caf5f35ebfa7): same look, layout and text. Loaded the first time the Codex opens.
   Live parts come from the game through api: price snapshots taken on docking, buyers (COLIKE) and your claims. */
(function(){var B=window.CXB||(window.CXB={});
var CSS=":host{color-scheme:dark;--bg:#0b1a30;--leaf:#10233f;--leaf2:#142a4a;--ink:#e9e4d6;--dim:#a9b3c2;--dim2:#7d8798;--gold:#c9a45c;--gold2:#e3c47e;--line:#2a4166;--fam:#7fa8c9}\n*{box-sizing:border-box;min-width:0}\n:host{display:block;height:100%;background:var(--bg);color:var(--ink);font:16px/1.5 \"Source Sans 3\",system-ui,sans-serif;overflow:hidden}\n.app{display:grid;grid-template-columns:minmax(0,1fr) 30px;grid-template-rows:minmax(0,1fr) auto;height:100%;max-width:560px;margin:0 auto;border-inline:1px solid var(--line)}\n.deck{grid-column:1;grid-row:1;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;background:var(--leaf)}\n.deck::-webkit-scrollbar{display:none}\n.leaf{flex:0 0 100%;scroll-snap-align:start;overflow-y:auto;overscroll-behavior:contain;padding:0 0 28px;background:linear-gradient(var(--leaf),var(--leaf2))}\n.tabs{grid-column:2;grid-row:1/3;display:flex;flex-direction:column;background:#081426;border-left:1px solid var(--line)}\n.tab{flex:1;border:0;border-bottom:1px solid #081426;color:#0b1a30;font:600 13px \"Source Sans 3\",sans-serif;writing-mode:vertical-rl;padding:6px 0;cursor:pointer;opacity:.45;white-space:nowrap;overflow:hidden}\n.tab.on{opacity:1;box-shadow:inset 3px 0 0 var(--gold2)}\n.tab:focus-visible,.nav button:focus-visible,.toc button:focus-visible{outline:2px solid var(--gold2);outline-offset:-2px}\n.nav{grid-column:1;grid-row:2;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:#081426;border-top:1px solid var(--gold)}\n.nav button{min-height:44px;min-width:88px;background:transparent;color:var(--gold2);border:1px solid var(--gold);border-radius:22px;font:600 15px \"Source Sans 3\",sans-serif;cursor:pointer}\n.nav button:disabled{opacity:.3}\n.nav span{color:var(--dim);font-size:14px;white-space:nowrap}\n.spec{position:relative;aspect-ratio:3/2;background:#050b16;border-bottom:1px solid var(--gold)}\n.spec svg{position:absolute;inset:0;width:100%;height:100%}\n.plate{position:absolute;left:10px;bottom:8px;font-size:13px;color:#d9d2bf;background:rgba(5,11,22,.72);padding:2px 8px;border:1px solid rgba(201,164,92,.5);border-radius:3px}\n.head{display:flex;gap:14px;align-items:center;padding:16px 18px 6px}\n.head>svg{width:96px;height:96px}\n.head svg{flex:none;width:72px;height:72px;filter:drop-shadow(0 3px 6px rgba(0,0,0,.5))}\nh1,h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:700;line-height:1.05;margin:0;text-wrap:balance}\nh1{font-size:34px;color:#f3eddc}\n.meta{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;font-size:13px;color:var(--dim)}\n.chip{border:1px solid var(--line);border-radius:3px;padding:1px 7px}\n.chip.ev{border-color:var(--fam);color:var(--fam)}\n.sec{margin:18px 18px 0;padding-top:10px;border-top:2px solid var(--fam)}\n.sec.game{border-top-color:var(--gold)}\nh2{font-size:24px;color:var(--gold2);margin-bottom:8px}\n.row{display:grid;grid-template-columns:6.6em minmax(0,1fr);gap:10px;padding:7px 0;border-bottom:1px solid rgba(42,65,102,.6)}\n.row b{font-weight:600;color:var(--dim);font-size:14px}\n.row p{margin:0}\nul.where{margin:0;padding:0;list-style:none}\nul.where li{padding:3px 0}\n.ms{display:inline-block;font-size:13px;color:var(--gold2);border:1px solid rgba(201,164,92,.45);border-radius:10px;padding:0 7px;margin-left:4px;white-space:nowrap}\n.myth{margin:12px 0 0;padding:10px 12px;background:rgba(201,164,92,.08);border-left:3px solid var(--gold);border-radius:0 4px 4px 0}\n.myth b{color:var(--gold2)}\n.src{font-size:13px;color:var(--dim2);margin-top:10px}\n.now{font-size:15px;color:var(--dim);margin-bottom:8px}\n.now strong{font-size:30px;font-family:\"Cormorant Garamond\",serif;color:#f3eddc}\n.g1{color:#8f98a8}.g2{color:#626c7e}\ntable{width:100%;border-collapse:collapse;font-size:15px}\ntd{padding:6px 4px;border-bottom:1px solid rgba(42,65,102,.6);white-space:nowrap}\ntd.r{text-align:right;font-variant-numeric:tabular-nums}\ntr.here td{background:rgba(201,164,92,.12)}\ntr.here td:first-child{box-shadow:inset 3px 0 0 var(--gold)}\n.trend{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;margin:12px 0}\n.trend svg{width:100%;height:46px}\n.up{color:#8fd19e}.dn{color:#e69a8a}\n.chips{display:flex;flex-wrap:wrap;gap:6px}\n.co{font-size:14px;border:1px solid var(--line);border-radius:14px;padding:3px 10px;white-space:nowrap}\n.claim{margin-top:10px;padding:10px 12px;border:1px dashed var(--line);border-radius:4px;color:var(--dim)}\n.claim strong{color:var(--ink)}\n.note{font-size:13px;color:var(--dim2);margin-top:12px}\n.cover{padding:26px 20px}\n.cover h1{font-size:42px}\n.lede{color:var(--dim);margin:10px 0 18px;max-width:60ch}\n.crest{display:block;margin:0 auto 14px;width:120px;height:120px}\n.toc{display:grid;gap:6px;margin-top:10px}\n.toc button{display:flex;gap:12px;align-items:center;min-height:52px;width:100%;text-align:left;background:rgba(255,255,255,.02);border:1px solid var(--line);border-radius:6px;color:var(--ink);font:16px \"Source Sans 3\",sans-serif;padding:6px 10px;cursor:pointer}\n.toc button svg{width:40px;height:40px;flex:none}\n.toc small{display:block;color:var(--dim);font-size:13px}\n.fam{display:flex;align-items:center;gap:10px;margin:18px 0 4px;font-family:\"Cormorant Garamond\",serif;font-size:22px;font-weight:700}\n.sw{width:14px;height:14px;border-radius:2px;flex:none}\n.later{color:var(--dim2);font-size:14px;margin:0 0 0 24px}\n.famname{font-size:13px;color:var(--fam);margin-bottom:2px}\n.h3{font-size:19px;margin-top:14px}\n@media (prefers-reduced-motion:no-preference){.deck{scroll-behavior:smooth}}\n.asof{position:sticky;top:0;z-index:2;padding:6px 14px;font-size:13px;color:var(--gold2);background:rgba(8,20,38,.94);border-bottom:1px solid var(--gold);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.asof.none{color:var(--dim)}\n.grp{margin:0 0 8px;color:var(--dim)}.grp b{color:var(--ink);font-weight:600}\n.co{display:inline-flex;align-items:center;gap:6px}.co img,.co i{width:20px;height:20px;border-radius:50%;flex:none;display:block}\n.nob{margin:0}.claim .deal{color:var(--gold2)}.claim+.claim{margin-top:8px}\n#q{width:100%;min-height:44px;font:16px \"Source Sans 3\",sans-serif;color:var(--ink);background:#081426;border:1px solid var(--gold);border-radius:22px;padding:8px 16px;margin-top:4px}\n#q::placeholder{color:var(--dim2)}#q:focus-visible{outline:2px solid var(--gold2);outline-offset:-2px}\n.empty{color:var(--dim);margin-top:16px}\n[hidden]{display:none!important}";
B.commodities={title:'Commodity Codex',sub:'Every material worth staking, shipping or selling, with the market at your last docking.',
mount:function(root,api,startId){
root.innerHTML='<style>'+CSS+'</style><div class="app"><main class="deck" id="deck" aria-label="Commodity codex"></main><nav class="tabs" id="tabs" aria-label="Families"></nav><div class="nav"><button id="prev" type="button">Previous</button><span id="pg">Contents</span><button id="next" type="button">Next</button></div></div>';
const FAMS=[
 {k:'vol',n:'Volatiles',t:'Volatiles',c:'#7fa8c9'},
 {k:'sal',n:'Salts and minerals',t:'Salts',c:'#d8cba8'},
 {k:'met',n:'Metals',t:'Metals',c:'#8e9aa6'},
 {k:'rar',n:'Rare and strategic',t:'Rare',c:'#a77bbd'},
 {k:'con',n:'Construction',t:'Build',c:'#a7835c'},
 {k:'iso',n:'Fusion and isotopes',t:'Isotopes',c:'#4fa3a0'},
 {k:'org',n:'Organics',t:'Organics',c:'#8fa356'}];
const M={
 VOL:[6,2.5,1.2,.6,.4,.4,.4], VOL2:[2.2,2.2,2.2,1.2,1.2,.6,.5], N:[4,2.6,2.2,1.6,.8,.7,.4],
 FERT:[2.6,2.2,1.4,1.2,.6,.5,.5], MET:[1.2,1.2,.5,1.6,2.2,2.4,2.6], PREC:[1.6,1.2,.6,1,1.1,1.2,1.2],
 LUNAR:[.5,1.2,1.4,2.2,2.4,2.6,2.8], MARS:[1.4,.5,1.2,1.6,2,2.2,2.4], BULK:[.5,.5,.6,1.2,2.2,2.2,2.2],
 OUTORG:[2.2,1.6,1.2,1,.5,.7,.8], BELTSALT:[1.6,1.2,.5,1.2,1.2,1.6,1.8], ISO:[1.2,1.2,1.2,.7,.9,.8,.8]};
const C=[
/* ---------------- VOLATILES ---------------- */
{k:'ice',fam:'vol',n:'Water ice',f:'H₂O',tier:2,v:'L',ev:'C',ev2:'Confirmed',map:'#a9d8ff',g:['flake'],sp:['crystal','#cfeaff'],
 usd:'≈ free',usdn:'water costs almost nothing on Earth',m:M.VOL,
 what:'Frozen water. Out here it is the backbone resource: propellant, air, drinking water and radiation shielding.',
 where:[['Moon polar craters, ice exposed at the surface','Chandrayaan-1 M³, 2018'],['Moon, Cabeus crater, about 5.6 wt%','LCROSS, 2009'],['Mercury polar craters','Arecibo 1991; MESSENGER 2012'],['Ceres, every icy moon, comets','Dawn; Galileo; Cassini; Rosetta']],
 sure:'Confirmed.',abund:'Lunar ice shows at the surface in only about 3.5% of the shadowed area, mixed with dust. Icy moons are mostly water ice.',
 uses:'Propellant (split into hydrogen and oxygen), air, water, shielding.',ext:'Heat it in place under a tent and trap the vapour, or dig and melt. On icy moons, melt and filter.',
 fact:'Mercury, the planet closest to the Sun, keeps water ice in craters its sunlight never reaches.',
 src:'Li et al. 2018, PNAS · NASA/MESSENGER 2012 · Kornuta et al. 2019',buy:['Belt & Basin','Hesperus Holdings'],claim:['Enceladus, Baghdad Sulcus rim','2 cells · certified grade 0.82 · held, unsold']},
{k:'co2',fam:'vol',n:'CO₂ ice',f:'CO₂',tier:1,v:'L',ev:'C',ev2:'Confirmed',map:'#e8dfb0',g:['mol','C',['O','O'],180],sp:['dryice','#f4f6f8'],
 usd:'$148/t',usdn:'US liquid CO₂, Q1 2026',m:[2.2,.5,1.2,1.2,1.2,.5,.5],
 what:'Dry ice. A source of carbon and oxygen for methane fuel, plastics and greenhouses.',
 where:[['Mars, buried under the south polar cap, 9,500–12,500 km³','MRO SHARAD, 2011'],['Triton, about 10–20% of the surface','Voyager 2, 1989'],['Ariel, concentrated deposits on the trailing side','JWST, 2024'],['Callisto, the other Uranian moons','Galileo; telescopes']],
 sure:'Confirmed.',abund:'Mars’s buried deposit is about 18% larger than first mapped.',
 uses:'Methane synthesis with hydrogen, greenhouse air, plastics.',ext:'Scrape and sublime the ice. On Mars, compress it straight from the 95% CO₂ air.',
 fact:'If Mars’s buried dry ice all turned to gas, it would roughly double the pressure of the planet’s air.',
 src:'Phillips et al. 2011, Science · Bierson et al. 2016, GRL · Cartwright et al. 2024, ApJL',buy:['Uranian Carbon','Ares','Hesperus Holdings'],claim:null},
{k:'coi',fam:'vol',n:'CO ice',f:'CO',tier:2,v:'M',ev:'C',ev2:'Confirmed',map:'#d9c98f',g:['lin',['C','O'],3],sp:['frostco','#efe3b8'],
 usd:'no Earth market',usdn:'made on site as syngas, not traded',m:M.VOL2,
 what:'Frozen carbon monoxide, an ice that only survives very far from the Sun.',
 where:[['Pluto, Sputnik Planitia, mixed with nitrogen and methane','New Horizons, 2015'],['Triton, about 0.1% of the nitrogen ice','Telescopes, 1993 and 2010'],['Ariel, confirmed','JWST, 2024'],['Comets','Rosetta, 2014–16']],
 sure:'Confirmed.',abund:'A minor ice, usually tenths of a percent to a few percent of the volatile mix.',
 uses:'CO/O₂ propellant; feedstock for synthetic fuels.',ext:'Collected as a co-product of mining nitrogen ice, then separated by distillation.',
 fact:'Ariel’s CO ice shouldn’t survive at its temperature, so something, possibly the interior, keeps resupplying it.',
 src:'Cartwright et al. 2024, ApJL · Lellouch et al. 2010',buy:['Neptune Nitrogen','Uranian Carbon'],claim:null},
{k:'n2',fam:'vol',n:'Nitrogen ice',f:'N₂',tier:3,v:'M',ev:'C',ev2:'Confirmed',map:'#b9c9ff',g:['lin',['N','N'],3],sp:['cells','#dfe6ff'],
 usd:'$213/t',usdn:'US government bulk liquid nitrogen',m:M.N,
 what:'Frozen nitrogen: 78% of a breathable mix and the root of fertilizer, so it’s precious toward the Sun.',
 where:[['Pluto, Sputnik Planitia, a glacier about 1,000 km wide','New Horizons, 2015'],['Triton, about 55% of the surface','Voyager 2, 1989'],['Titan’s and Venus’s air','Huygens 2005; Venus probes']],
 sure:'Confirmed.',abund:'Sputnik covers about 870,000 km² and is 3–10 km deep, roughly half nitrogen.',
 uses:'Habitat air, fertilizer, pressurant, inert gas.',ext:'Quarry blocks and sublime them, or distill it from Titan’s air.',
 fact:'Pluto’s nitrogen glacier churns like a lava lamp in cells 16–48 km across, renewing its surface in under a million years.',
 src:'McKinnon et al. 2016, Nature · Nimmo et al. 2016 · DLA price lists',buy:['Neptune Nitrogen','Hesperus Holdings'],claim:null},
{k:'ch4',fam:'vol',n:'Methane',f:'CH₄',tier:2,v:'M',ev:'C',ev2:'Confirmed',map:'#f2c46d',g:['ch4'],sp:['liquid','#3d2c10','#f2c46d'],
 usd:'$170/t',usdn:'Henry Hub, $3.22 per million BTU, Nov 2026',m:[2.8,1.6,1.8,1.4,.4,.8,.6],
 what:'Natural gas. The fuel half of methalox rockets and the starting point for plastics.',
 where:[['Titan’s seas and lakes, about 70,000 km³ of liquid','Cassini radar, Hayes 2016'],['Kraken Mare, about 80% of it, methane-dominated','Cassini, Poggiali 2020'],['Pluto and Triton, as ice in nitrogen','New Horizons; Voyager 2']],
 sure:'Confirmed.',abund:'NASA puts Titan’s lakes at about 300 times Earth’s proven gas reserves.',
 uses:'Rocket fuel, plastics, power.',ext:'Pump it from the seas with floating cryogenic rigs.',
 fact:'Titan’s air holds about seven times more methane than all its lakes, but there’s no free oxygen there to burn any of it.',
 src:'Hayes 2016, AREPS · Poggiali et al. 2020, JGR · NASA Cassini 2017',buy:['Saturn Hydrocarbon','Neptune Nitrogen'],claim:['Titan, Moray Sinus shore','3 cells · certified grade 0.71 · leased to Saturn Hydrocarbon, 6% royalty']},
{k:'hc',fam:'vol',n:'Ethane',f:'C₂H₆',tier:2,v:'L',ev:'C',ev2:'Confirmed',map:'#e0a640',g:['chain'],sp:['liquid','#b8741f','#ffd38a'],
 usd:'$168/t',usdn:'Mont Belvieu, March 2026',m:[2.2,1.2,1.2,1.2,.5,1.2,1.2],
 what:'The second-simplest hydrocarbon, feedstock for polyethylene. Propane and heavier ones are only traces, so they come out as by-products when ethane is refined.',
 where:[['Titan’s seas and lakes, the second ingredient after methane','Cassini, 2008 on'],['Titan’s air, where sunlight makes it','Cassini; Huygens'],['Enceladus plume, a trace','Cassini INMS, 2023 analysis']],
 sure:'Confirmed.',abund:'A minor share in the big northern seas, more in some smaller lakes.',
 uses:'Plastics, lubricants, solvents.',ext:'A co-product of pumping methane, separated by distillation.',
 fact:'Ethane falls as rain on Titan after sunlight breaks up methane high in the air.',
 src:'NASA/JPL Cassini · Peter et al. 2024, Nat. Astron. · Argus Media 2026',buy:['Saturn Hydrocarbon'],claim:null},
{k:'nh3',fam:'vol',n:'Ammonia',f:'NH₃',tier:3,v:'M',ev:'C/I',ev2:'Confirmed; Ariel inferred',map:'#79d1c3',g:['mol','N',['H','H','H'],120,90],sp:['crust','#cfe9e2','#79d1c3'],
 usd:'$555/t',usdn:'Tampa ammonia, Sept 2026',m:[2.2,2.2,.5,1.2,.5,.5,.5],
 what:'Fertilizer, refrigerant, and an antifreeze whose presence hints at hidden oceans.',
 where:[['Charon, strongest at Organa crater','New Horizons LEISA, 2015'],['Ceres, ammonium in clays','Dawn VIR, 2015'],['Enceladus plume, under about 0.5%','Cassini INMS, 2005'],['Ariel, hints only','Telescopes']],
 sure:'Confirmed on Charon, Ceres and Enceladus; inferred on Ariel.',abund:'Almost always locked into hydrates or ammonium clays, rarely pure.',
 uses:'Fertilizer, refrigerant, nitrogen chemistry.',ext:'Heat the ice or clay to drive it off, then distill.',
 fact:'Ammonia is a natural antifreeze, so finding it is a clue that a buried ocean can stay liquid.',
 src:'Grundy et al. 2016, Science · De Sanctis et al. 2015, Nature · Waite et al. 2006, Science · USGS 2026',buy:['Neptune Nitrogen','Belt & Basin'],claim:null},
{k:'so2',fam:'vol',n:'SO₂ frost',f:'SO₂',tier:2,v:'M',ev:'C',ev2:'Confirmed',map:'#f3e27a',g:['mol','S',['O','O'],120,90],sp:['sulfur','#f2f0e6'],
 usd:'$146/t',usdn:'as sulfuric acid, US, Q1 2026 (spiked to $400 in May)',m:[1.2,1.2,1.2,.5,1.2,2.2,2.2],
 what:'Frozen sulfur dioxide, feedstock for sulfuric acid, industry’s most-made chemical.',
 where:[['Io, frost almost everywhere except hot spots','Galileo NIMS, 1996–97'],['Io, rings of frost around active plumes','Galileo NIMS, 1999'],['Venus, as sulfuric-acid clouds','Venus probes']],
 sure:'Confirmed.',abund:'Widespread on Io but patchy; fresh rings form around plumes like Prometheus.',
 uses:'Sulfuric acid, leaching metals from ore, batteries.',ext:'Scrape frost near active plumes, where it’s constantly replenished.',
 fact:'Io’s equatorial Colchis Regio has SO₂ snowfields with grains up to half a millimetre across.',
 src:'Carlson et al. 1997, GRL · NASA PIA00841 · S&P Global 2026',buy:['Venera Chemical'],claim:null},
{k:'o2r',fam:'vol',n:'Oxygen (from regolith)',f:'O₂',tier:2,v:'L',ev:'C',ev2:'Confirmed (process shown on simulants)',map:'#cfe3ee',g:['lin',['O','O'],2],sp:['lox'],
 usd:'$297/t',usdn:'US government propellant oxygen, Oct 2025',m:M.BULK,
 what:'Oxygen pulled out of rock. Lunar rock is about 45% oxygen by mass, all of it locked in minerals.',
 where:[['Every rocky body: Moon, Mars, Mercury, asteroids, Phobos','Apollo samples; orbital spectra'],['Molten regolith electrolysis ready for a ground demo','Blue Origin Blue Alchemist, 2025–26']],
 sure:'Composition confirmed. Extraction shown on simulants; not yet flown.',abund:'Unlimited in practice. The limit is power.',
 uses:'Oxidizer, breathing air, fuel cells.',ext:'Melt the soil and run a current through it, giving oxygen plus iron, silicon and aluminium. Or reduce ilmenite with hydrogen.',
 fact:'Moon rock is nearly half oxygen by weight; the hard part is the energy needed to set it free.',
 src:'Blue Origin 2025 · Aerospace America 2025 · DLA price lists 2025',buy:['Hesperus Holdings','Red Line Extraction'],claim:null},
/* ---------------- SALTS AND MINERALS ---------------- */
{k:'clay',fam:'sal',n:'Serpentine',f:'Mg₃Si₂O₅(OH)₄',tier:1,v:'L',ev:'C',ev2:'Confirmed (sample returned)',map:'#b39c7d',g:['sheet'],sp:['rock','#5f6b55','#2c3328'],
 usd:'no Earth market',usdn:'mined on Earth only as a decorative stone',m:M.BELTSALT,
 what:'A water-bearing clay mineral. Heat it and it gives up its water, so it’s the asteroid belt’s ice substitute.',
 where:[['Bennu, mostly serpentine and saponite clay','OSIRIS-REx sample, 2023'],['Ryugu, similar clays','Hayabusa2 sample, 2020'],['Ceres, magnesium serpentine across the surface','Dawn VIR, 2015–18']],
 sure:'Confirmed in returned samples.',abund:'The bulk of carbon-rich asteroids like Bennu and Ryugu.',
 uses:'Water when roasted; raw material for ceramics.',ext:'Crush and roast at a few hundred degrees, condensing the steam.',
 fact:'Bennu’s clays formed when water flowed through its parent body, making it a long-lost wet, salty world.',
 src:'McCoy et al. 2025, Nature · Nature Geoscience 2025 · McSween et al. 2018',buy:['Belt & Basin'],claim:null},
{k:'soda',fam:'sal',n:'Sodium carbonate',f:'Na₂CO₃',tier:3,v:'M',ev:'C',ev2:'Confirmed',map:'#f4f1e8',g:['mol','C',['O','O','O'],120,-90],sp:['cubes','#f7f4ea'],
 usd:'$150/t',usdn:'US natural soda ash, 2025 average',m:M.BELTSALT,
 what:'Soda ash, a salt left behind when salty water evaporates.',
 where:[['Ceres, Occator crater’s bright faculae','Dawn VIR, 2016'],['Bennu, salts in the returned sample','OSIRIS-REx, 2025'],['Enceladus, a “soda ocean”','Cassini dust analyzer']],
 sure:'Confirmed.',abund:'The main ingredient of Occator’s bright spots.',
 uses:'Glass, CO₂ scrubbers, detergents.',ext:'Scrape the salt crust and dissolve-recrystallize to purify.',
 fact:'Ceres’s brightest spots are salt crusts left by brine that rose from below and boiled off into space.',
 src:'De Sanctis et al. 2016, Nature · LPL/NASA 2025 · USGS 2026',buy:['Belt & Basin','Hesperus Holdings'],claim:null},
{k:'nh4cl',fam:'sal',n:'Ammonium chloride',f:'NH₄Cl',tier:3,v:'M',ev:'C',ev2:'Confirmed',map:'#c8e6a0',g:['mol','N',['H','H','H','H'],90,-45],sp:['cubes','#eef5e0'],
 usd:'not checked',usdn:'small industrial market; price not verified',m:M.FERT,
 what:'A salt carrying both nitrogen and chlorine. Ceres’s main fixed-nitrogen resource.',
 where:[['Ceres, Occator faculae','Dawn VIR, Raponi 2019'],['Ceres, Cerealia Facula salts that prove brine below','Dawn, 2020'],['Ceres, Dantu crater’s yellow ammonium-rich spots','Dawn VIR, 2024 analysis']],
 sure:'Confirmed.',abund:'A minor salt mixed with sodium carbonate in Ceres’s bright spots.',
 uses:'Fertilizer, metal fluxing, batteries.',ext:'Dissolve the salt crust and separate by recrystallization.',
 fact:'It’s the most practical nitrogen source between Mars and Jupiter.',
 src:'Raponi et al. 2019, Icarus · NASA Dawn 2020 · Comms. Earth Env. 2024',buy:['Neptune Nitrogen','Belt & Basin'],claim:null},
{k:'no3',fam:'sal',n:'Nitrate',f:'NO₃⁻',tier:3,v:'M',ev:'C',ev2:'Confirmed',map:'#a0d890',g:['mol','N',['O','O','O'],120,-90],sp:['powder','#e8eedb'],
 usd:'not checked',usdn:'price not verified',m:M.FERT,
 what:'Nitrogen bound to oxygen, the form plants can use directly.',
 where:[['Mars, Gale crater sand, 110–300 ppm','Curiosity SAM, 2015'],['Mars, Gale crater mudstone, up to about 1,100 ppm','Curiosity SAM, 2015']],
 sure:'Confirmed.',abund:'Hundreds of parts per million at best, so it’s a by-product, not a target.',
 uses:'Fertilizer for Mars greenhouses.',ext:'Wash it out of soil with water (it also strips the toxic perchlorate).',
 fact:'Mars’s nitrates are probably ancient, made by lightning and meteorite impacts rather than life.',
 src:'Stern et al. 2015, PNAS · NASA/JPL 2015',buy:['Ares','Red Line Extraction'],claim:null},
{k:'salt',fam:'sal',n:'Sodium chloride',f:'NaCl',tier:1,v:'L',ev:'C',ev2:'Confirmed',map:'#f2efe6',g:['cube'],sp:['cubes','#f1ecd9'],
 usd:'$260/t',usdn:'US refined salt, 2025',m:M.BELTSALT,
 what:'Table salt. The source of chlorine and sodium for industry.',
 where:[['Europa, Tara Regio, the yellow chaos terrain','Hubble, Trumbo 2019'],['Ceres, hydrated salt in Cerealia Facula','Dawn, 2020'],['Enceladus, salty ice grains in the plume','Cassini, Postberg 2009']],
 sure:'Confirmed.',abund:'Concentrated where ocean water has reached the surface.',
 uses:'Chlorine and sodium chemistry, water treatment.',ext:'Scrape, dissolve and recrystallize.',
 fact:'Europa’s yellow patches are table salt yellowed by Jupiter’s radiation.',
 src:'Trumbo et al. 2019, Sci. Adv. · Postberg et al. 2009, Nature · USGS 2026',buy:['Belt & Basin','Venera Chemical'],claim:null},
{k:'sulf',fam:'sal',n:'Gypsum',f:'CaSO₄·2H₂O',tier:1,v:'L',ev:'C',ev2:'Confirmed',map:'#e6dccb',g:['blade'],sp:['blades','#efe6d4'],
 usd:'$13/t',usdn:'US crude gypsum, 2025',m:M.MARS,
 what:'Calcium sulfate holding water in its crystals.',
 where:[['Mars, white calcium-sulfate veins across Gale crater','Curiosity, 2012 on'],['Mars, north polar dunes','Mars Express OMEGA']],
 sure:'Confirmed.',abund:'Veins and layers formed by old groundwater.',
 uses:'Plaster, cement, a water source when heated.',ext:'Quarry the veins; roast to make plaster and release water.',
 fact:'The veins Curiosity found are where boron on Mars was first detected.',
 src:'Gasda et al. 2017, GRL · USGS 2026',buy:['Ares','Red Line Extraction'],claim:null},
{k:'clo4',fam:'sal',n:'Perchlorate',f:'ClO₄⁻',tier:2,v:'M',ev:'C',ev2:'Confirmed',map:'#f0b9a8',g:['mol','Cl',['O','O','O','O'],90,-45],sp:['powder','#efd8cf'],
 usd:'not checked',usdn:'specialty chemical; price not verified',m:M.MARS,
 what:'A powerful oxidizing salt, toxic to people and plants, spread through Mars’s soil.',
 where:[['Mars northern plains, 0.4–0.6% of the soil','Phoenix lander, 2008'],['Mars, Gale crater soils','Curiosity, 2012 on']],
 sure:'Confirmed.',abund:'A few tenths of a percent, everywhere checked.',
 uses:'Rocket oxidizer, oxygen candles; must be removed before farming.',ext:'Wash soil with water and separate; some microbes can break it down.',
 fact:'Perchlorate brines can stay liquid down to about −70 °C, so it pulls water from Mars’s thin air.',
 src:'Hecht et al. 2009, Science · NASA/JPL Phoenix 2009',buy:['Venera Chemical','Ares'],claim:null},
{k:'pho',fam:'sal',n:'Phosphate',f:'PO₄³⁻',tier:4,v:'H',ev:'C',ev2:'Confirmed',map:'#7ee08a',g:['mol','P',['O','O','O','O'],90,-45],sp:['crystal','#bff3c6'],
 usd:'not checked',usdn:'phosphate rock; price not verified this round',m:M.FERT,
 what:'Phosphorus, the rarest element life needs, in a form plants can use.',
 where:[['Enceladus’s ocean, at least 100 times Earth seawater','Cassini dust analyzer, Postberg 2023'],['Bennu, magnesium-sodium phosphate grains','OSIRIS-REx, 2025'],['Moon, in KREEP rocks','Apollo samples']],
 sure:'Confirmed.',abund:'A few millimoles per litre in Enceladus’s ocean.',
 uses:'Fertilizer, food production; a premium export inward.',ext:'Filter it from plume ice or ocean brine; leach it from rock.',
 fact:'The phosphate in Enceladus’s ocean is dissolved, not locked in rock, which is the form life can use.',
 src:'Postberg et al. 2023, Nature · McCoy et al. 2025, Nature',buy:['Belt & Basin','Neptune Nitrogen','Ares'],claim:['Enceladus, Damascus Sulcus flank','1 cell · estimated grade 0.55 · option sold to Belt & Basin']},
{k:'s8',fam:'sal',n:'Sulfur',f:'S₈',tier:1,v:'L',ev:'C',ev2:'Confirmed',map:'#f6e05e',g:['ring'],sp:['crystal','#f6e05e'],
 usd:'$1,060/t',usdn:'US Gulf, May 2026 (record highs)',m:[1.2,1.2,1.2,.5,1.2,2.2,2.2],
 what:'The yellow element. Feedstock for sulfuric acid, sulfur concrete and batteries.',
 where:[['Io, sulfur compounds colour the surface','Voyager; Galileo'],['Mercury, more than 3 wt% of the surface','MESSENGER, 2011'],['Venus, sulfuric-acid clouds','Venus probes']],
 sure:'Confirmed.',abund:'Mercury’s surface is unusually rich in it for a planet so close to the Sun.',
 uses:'Sulfur concrete (no water needed), acid, batteries.',ext:'Melt it out of rock with heat, or condense it near Io’s vents.',
 fact:'Mercury holds lots of sulfur, a volatile element that should have been baked away so close to the Sun.',
 src:'Nittler et al. 2011 · Peplowski et al. 2011 · S&P Global 2026',buy:['Venera Chemical'],claim:null},
{k:'bor',fam:'sal',n:'Borate',f:'BO₃³⁻',tier:4,v:'H',ev:'C',ev2:'Confirmed',map:'#d6c7f0',g:['mol','B',['O','O','O'],120,-90],sp:['powder','#ece6f7'],
 usd:'not checked',usdn:'price not verified',m:M.MARS,
 what:'Boron salts, used for neutron shielding and heat-resistant glass.',
 where:[['Mars, Gale crater calcium-sulfate veins','Curiosity ChemCam, 2017'],['Mars, up to 300 ppm in upper lake layers','Curiosity, 2017']],
 sure:'Confirmed.',abund:'Under 0.05% even at best.',
 uses:'Neutron shielding for reactors, borosilicate glass.',ext:'Leach from vein material, then evaporate.',
 fact:'Borates help stabilize ribose, the sugar in RNA, so boron on Mars matters for the origin of life.',
 src:'Gasda et al. 2017, GRL',buy:['Halcyon Metals','Ares'],claim:null},
/* ---------------- METALS ---------------- */
{k:'feni',fam:'met',n:'Iron-nickel',f:'Fe-Ni',tier:2,v:'L',ev:'C/I',ev2:'Confirmed in meteorites; inferred in asteroids',map:'#9aa7b3',g:['widman'],sp:['nugget','#b8c0c8','#4d555e'],
 usd:'no Earth export',usdn:'too cheap on Earth to be worth shipping down',m:M.MET,
 what:'Natural steel. The bulk metal of metal-rich asteroids and iron meteorites.',
 where:[['Psyche, 30–60% metal by volume','Telescopes; Psyche arrives Aug 2029'],['Iron meteorites','Meteorite collections'],['Metal grains in lunar soil','Apollo samples']],
 sure:'Confirmed in meteorites; inferred for asteroids.',abund:'Fewer than 10% of main-belt asteroids are metal-rich; Psyche is the largest.',
 uses:'Structures, ships and tools built in space.',ext:'Magnetic separation of loose grains; cut or melt solid metal.',
 fact:'Psyche’s crater rims may have razor-sharp edges and spires, because metal behaves differently from rock when struck.',
 src:'NASA Psyche · Planetary Society 2023 · U. Arizona 2025',buy:['Halcyon Metals','Belt & Basin','Hesperus Holdings'],claim:null},
{k:'ni',fam:'met',n:'Nickel',f:'Ni',tier:3,v:'M',ev:'I',ev2:'Inferred',map:'#b6c2c9',g:['el','Ni',28],sp:['nugget','#c9d0d4','#5d666c'],
 usd:'$16,140/t',usdn:'LME three-month, Nov 2026',m:M.MET,
 what:'A tough metal for stainless steel and batteries. Refined out of iron-nickel.',
 where:[['Metal asteroids, about 4–12% of the metal','Iron meteorites'],['Bennu and Ryugu, in sulfide grains','Sample returns']],
 sure:'Inferred from meteorites.',abund:'Several percent of meteoritic metal.',
 uses:'Stainless steel, batteries, catalysts.',ext:'A refining output of iron-nickel (carbonyl process).',
 fact:'Nickel is one way to spot a real iron meteorite: Earth’s natural iron almost never carries that much.',
 src:'Cannon et al. 2023 · Argus Media 2026',buy:['Halcyon Metals'],claim:null},
{k:'cob',fam:'met',n:'Cobalt',f:'Co',tier:4,v:'H',ev:'I',ev2:'Inferred',map:'#5c7cd6',g:['el','Co',27],sp:['nugget','#aab4cc','#3b4458'],
 usd:'$57,000/t',usdn:'cobalt metal, May 2026',m:M.MET,
 what:'A battery and superalloy metal. Refined out of iron-nickel.',
 where:[['Metal asteroids, about 0.5% of the metal','Iron meteorites']],
 sure:'Inferred from meteorites.',abund:'About half a percent of meteoritic metal.',
 uses:'Batteries, magnets, jet-engine alloys.',ext:'A refining output of iron-nickel.',
 fact:'Earth’s supply is so concentrated in Congo that its 2026 export quota is about half of 2024’s shipments.',
 src:'Asian Metal 2026 · S&P Global 2025',buy:['Halcyon Metals'],claim:null},
{k:'ti',fam:'met',n:'Titanium (from ilmenite)',f:'FeTiO₃',tier:3,v:'L',ev:'C',ev2:'Confirmed',map:'#c3c9d4',g:['el','Ti',22],sp:['rock','#3b3d45','#15161a'],
 usd:'not checked',usdn:'price not verified',m:M.LUNAR,
 what:'Titanium comes from ilmenite, a black iron-titanium oxide common in lunar lava.',
 where:[['Mare Tranquillitatis, about 12.6 wt% TiO₂','LRO WAC, Sato 2017'],['Oceanus Procellarum, about 11.6 wt%','LRO WAC'],['Apollo 11 and 17 basalts','Apollo samples']],
 sure:'Confirmed.',abund:'Maria average about 3.9% TiO₂; the best patches exceed 10%.',
 uses:'Light, strong alloys; the processing also yields oxygen and iron.',ext:'Separate ilmenite magnetically, then reduce it with hydrogen.',
 fact:'Similar rocks on Earth carry about 1% titanium or less; some lunar basalts carry over ten times that.',
 src:'Sato et al. 2017, Icarus · LROC/ASU',buy:['Halcyon Metals','Hesperus Holdings'],claim:null},
{k:'al',fam:'met',n:'Aluminum',f:'Al',tier:3,v:'L',ev:'C',ev2:'Confirmed',map:'#dfe5ea',g:['el','Al',13],sp:['nugget','#e3e7ea','#7a8188'],
 usd:'$2,787/t',usdn:'LME cash, 25 Nov 2026',m:M.LUNAR,
 what:'Light structural metal, from the white feldspar rock of the lunar highlands.',
 where:[['Lunar highlands, anorthosite','Apollo 16; Lunar Prospector'],['Every rocky body, in feldspar','Orbital spectra']],
 sure:'Confirmed.',abund:'Highland soil is roughly a quarter alumina by weight.',
 uses:'Structures, wiring, propellant powder.',ext:'Molten regolith electrolysis, or acid leaching then electrolysis.',
 fact:'The Moon’s bright highlands are a crust of feldspar that floated to the top of an ancient magma ocean.',
 src:'Apollo sample science · LME via AlCircle 2026',buy:['Halcyon Metals','Hesperus Holdings'],claim:null},
{k:'mg',fam:'met',n:'Magnesium',f:'Mg',tier:2,v:'L',ev:'C',ev2:'Confirmed',map:'#e3e0d2',g:['el','Mg',12],sp:['nugget','#dcdcd4','#6c6c64'],
 usd:'not checked',usdn:'price not verified',m:M.MET,
 what:'The lightest structural metal, from green olivine and from clays.',
 where:[['Mercury, a high-magnesium region','MESSENGER, Nittler 2018'],['Olivine-rich asteroids and Mars','Telescopes; rovers'],['Ceres and Bennu, magnesium clays','Dawn; OSIRIS-REx']],
 sure:'Confirmed.',abund:'A major element of most rock.',
 uses:'Light alloys, flares, reducing agent for titanium.',ext:'Electrolysis of molten chloride or thermal reduction.',
 fact:'Magnesium burns so hot it’s used to produce titanium metal from its chloride.',
 src:'Nittler et al. 2018 · McSween et al. 2018',buy:['Halcyon Metals'],claim:null},
{k:'sil',fam:'met',n:'Silicon',f:'Si',tier:3,v:'M',ev:'C',ev2:'Confirmed',map:'#c9b8e8',g:['el','Si',14],sp:['nugget','#8e8aa0','#2f2d3a'],
 usd:'not checked',usdn:'silicon metal; price not verified',m:M.BULK,
 what:'The metal of solar cells and electronics, freed from ordinary rock.',
 where:[['Every rocky body, in silicates','Everywhere sampled'],['Enceladus, silica nanograins from hot springs','Cassini, Hsu 2015']],
 sure:'Confirmed.',abund:'About a fifth of lunar rock by weight.',
 uses:'Solar cells, electronics, glass.',ext:'Molten regolith electrolysis; Blue Origin makes solar cells this way from simulant.',
 fact:'Enceladus’s silica grains could only form in water at 90 °C or hotter, proof of hot springs on its seafloor.',
 src:'Hsu et al. 2015, Nature · Blue Origin 2025',buy:['Halcyon Metals','Hesperus Holdings'],claim:null},
{k:'hem',fam:'met',n:'Hematite',f:'Fe₂O₃',tier:1,v:'L',ev:'C',ev2:'Confirmed',map:'#a8463b',g:['berries'],sp:['berries','#5a2a24'],
 usd:'not checked',usdn:'iron ore; price not verified',m:M.MARS,
 what:'Iron oxide, the main iron ore on Earth, and the red in Mars’s dust.',
 where:[['Mars, Meridiani Planum “blueberries”','Opportunity, 2004'],['Moon, high latitudes','Chandrayaan-1 M³, Li 2020']],
 sure:'Confirmed.',abund:'Meridiani is littered with millimetre spheres of it.',
 uses:'Iron for steel; pigment.',ext:'Scoop the loose spheres; reduce with hydrogen or carbon.',
 fact:'The Moon is rusting, probably from oxygen blown over from Earth’s upper atmosphere.',
 src:'Li et al. 2020, Sci. Adv. · NASA Opportunity',buy:['Ares','Red Line Extraction'],claim:null},
/* ---------------- RARE AND STRATEGIC ---------------- */
{k:'pt',fam:'rar',n:'Platinum',f:'Pt',tier:6,v:'H',ev:'I',ev2:'Inferred',map:'#e8e8f0',g:['el','Pt',78],sp:['nugget','#eceef2','#8a8e98'],
 usd:'$1,519/oz',usdn:'spot, 12 Nov 2026',m:M.PREC,
 what:'A dense, unreactive precious metal. The one plausible Earth export from space.',
 where:[['Metal asteroids, platinum-group metals about 41 ppm','Iron meteorites, Cannon 2023']],
 sure:'Inferred from meteorites.',abund:'About ten times richer than typical Earth ores.',
 uses:'Catalysts, fuel cells, electronics.',ext:'A by-product of refining iron-nickel.',
 fact:'Every delivery to Earth pushes the price down, so the first shipments are worth the most.',
 src:'Cannon et al. 2023 · Reuters via Nation Thailand 2026',buy:['Halcyon Metals','Hesperus Holdings'],claim:null},
{k:'pd',fam:'rar',n:'Palladium',f:'Pd',tier:5,v:'H',ev:'I',ev2:'Inferred',map:'#d8dce6',g:['el','Pd',46],sp:['nugget','#dfe1e6','#7b7f88'],
 usd:'$1,011/oz',usdn:'spot, 13 Nov 2026',m:M.PREC,
 what:'Platinum’s lighter cousin, used in car exhaust catalysts.',
 where:[['Metal asteroids, with the other platinum-group metals','Iron meteorites']],
 sure:'Inferred from meteorites.',abund:'Parts per million in meteoritic metal.',
 uses:'Catalysts, electronics, hydrogen storage.',ext:'A by-product of refining iron-nickel.',
 fact:'Palladium soaks up hydrogen, hundreds of times its own volume.',
 src:'Bullion Trading 2026 · USGS 2026',buy:['Halcyon Metals'],claim:null},
{k:'rh',fam:'rar',n:'Rhodium',f:'Rh',tier:6,v:'H',ev:'I',ev2:'Inferred',map:'#f0d0dc',g:['el','Rh',45],sp:['nugget','#eee6ea','#8a7e84'],
 usd:'$8,550/oz',usdn:'bid, 19 Nov 2026',m:M.PREC,
 what:'One of the rarest and most expensive metals on Earth.',
 where:[['Metal asteroids, with the other platinum-group metals','Iron meteorites']],
 sure:'Inferred from meteorites.',abund:'Parts per million or less.',
 uses:'Catalysts, mirrors, high-temperature parts.',ext:'A by-product of refining iron-nickel.',
 fact:'Earth’s yearly rhodium supply fits in a single small room, so a few tonnes from space would crash the price.',
 src:'Kitco 2026 · Johnson Matthey 2026',buy:['Halcyon Metals','Hesperus Holdings'],claim:null},
{k:'ir',fam:'rar',n:'Iridium',f:'Ir',tier:6,v:'H',ev:'I',ev2:'Inferred',map:'#c0c8e8',g:['el','Ir',77],sp:['nugget','#d8dce8','#6e7486'],
 usd:'$4,576/oz',usdn:'US average, Dec 2025',m:M.PREC,
 what:'The most corrosion-resistant metal and one of the densest.',
 where:[['Metal asteroids, with the other platinum-group metals','Iron meteorites']],
 sure:'Inferred from meteorites.',abund:'Parts per million or less.',
 uses:'Spark plugs, crucibles, electrolyzers.',ext:'A by-product of refining iron-nickel.',
 fact:'A worldwide layer of iridium in 66-million-year-old rock is the signature of the asteroid that ended the dinosaurs.',
 src:'USGS Mineral Industry Surveys 2025 · Alvarez et al. 1980',buy:['Halcyon Metals'],claim:null},
{k:'au',fam:'rar',n:'Gold',f:'Au',tier:5,v:'H',ev:'I',ev2:'Inferred',map:'#ffd36b',g:['el','Au',79],sp:['nugget','#ffd36b','#8a6410'],
 usd:'$3,910/oz',usdn:'12 Nov 2026',m:M.PREC,
 what:'The precious metal. In space, a by-product of refining asteroid metal.',
 where:[['Metal asteroids, a trace in the metal','Iron meteorites']],
 sure:'Inferred from meteorites.',abund:'Around a part per million.',
 uses:'Electronics, radiation-reflecting coatings, money.',ext:'A by-product of refining iron-nickel.',
 fact:'Spacecraft wear thin gold films because gold reflects infrared heat so well.',
 src:'PriceGold 2026',buy:['Hesperus Holdings','Halcyon Metals'],claim:null},
{k:'re',fam:'rar',n:'Rhenium',f:'Re',tier:5,v:'H',ev:'I',ev2:'Inferred',map:'#a8b4c8',g:['el','Re',75],sp:['nugget','#c4cad4','#5a6070'],
 usd:'not checked',usdn:'price not verified',m:M.PREC,
 what:'A heat-proof metal for jet-engine and rocket-nozzle alloys.',
 where:[['Metal asteroids, a trace in the metal','Iron meteorites']],
 sure:'Inferred from meteorites.',abund:'Under a part per million.',
 uses:'Superalloys for turbine blades and rocket nozzles.',ext:'A by-product of refining iron-nickel.',
 fact:'Rhenium decays into osmium very slowly, which lets scientists date when iron meteorites formed.',
 src:'USGS 2026 critical-minerals list',buy:['Halcyon Metals'],claim:null},
{k:'ge',fam:'rar',n:'Germanium',f:'Ge',tier:5,v:'H',ev:'I',ev2:'Inferred',map:'#9fb8a8',g:['el','Ge',32],sp:['nugget','#a9b2ae','#3e4642'],
 usd:'$3,400/kg',usdn:'China, Sept 2026 (about $6,300 outside China)',m:M.PREC,
 what:'A semiconductor for infrared optics, fibre optics and solar cells.',
 where:[['Metal asteroids, tens of ppm in some iron meteorites','Iron meteorites']],
 sure:'Inferred from meteorites.',abund:'Tens of parts per million in some meteorite groups.',
 uses:'Infrared lenses, fibre optics, space solar cells.',ext:'A by-product of refining iron-nickel.',
 fact:'Scientists sort iron meteorites into groups by how much germanium and gallium they hold.',
 src:'USGS 2026 · Rare-Earth-Mining/SMM 2026 · Metal Tech News 2026',buy:['Halcyon Metals','Hesperus Holdings'],claim:null},
{k:'ree',fam:'rar',n:'Neodymium (and other rare earths)',f:'Nd',tier:4,v:'M',ev:'C',ev2:'Confirmed (low grade)',map:'#e07ab0',g:['el','Nd',60],sp:['rock','#4f4a52','#1c1a1e'],
 usd:'$105/kg',usdn:'NdPr oxide, China, Oct 2026 ($125–140 outside China)',m:M.LUNAR,
 what:'The metals for powerful magnets in motors and generators. On the Moon they come mixed together.',
 where:[['Moon, KREEP rocks around Oceanus Procellarum','Lunar Prospector; Apollo']],
 sure:'Confirmed, but low grade.',abund:'Hundreds of ppm, well below good Earth ores.',
 uses:'Magnets for motors, wind turbines, drives.',ext:'Separate KREEP-rich material, then a long chemical separation.',
 fact:'The Moon is not rich in rare earths; the grades are low, and the value is in having any at all in space.',
 src:'S&P Global 2026 · Rare Earth Exchanges 2026',buy:['Halcyon Metals'],claim:null},
{k:'th',fam:'rar',n:'Thorium',f:'Th',tier:4,v:'M',ev:'C',ev2:'Confirmed',map:'#9be36b',g:['el','Th',90],sp:['rock','#4a4f44','#1b1e18'],
 usd:'no real market',usdn:'too little demand to set a price',m:M.LUNAR,
 what:'A slightly radioactive metal and a possible reactor fuel.',
 where:[['Moon, Procellarum KREEP Terrane','Lunar Prospector, 1998'],['Moon, Compton–Belkovich hotspot, 14–26 ppm','Lunar Prospector reanalysis, 2015']],
 sure:'Confirmed.',abund:'Over 10 ppm in the hotspots.',
 uses:'Reactor fuel (thorium cycle), heat sources.',ext:'Concentrate KREEP minerals, then chemical separation.',
 fact:'The Compton–Belkovich hotspot is a rare lunar volcano that erupted thick, silica-rich lava like Earth’s granite.',
 src:'Wilson et al. 2015, JGR · Jolliff et al. 2011',buy:['Halcyon Metals'],claim:null},
{k:'u',fam:'rar',n:'Uranium',f:'U',tier:4,v:'M',ev:'C',ev2:'Confirmed',map:'#c7f06b',g:['el','U',92],sp:['rock','#4d5340','#1b1e16'],
 usd:'$91.50/lb',usdn:'U₃O₈ spot, 16 Nov 2026',m:M.LUNAR,
 what:'Reactor fuel, found alongside thorium in lunar KREEP rocks.',
 where:[['Moon, KREEP rocks with thorium','Apollo samples; Lunar Prospector']],
 sure:'Confirmed.',abund:'A few ppm, roughly a quarter of the thorium.',
 uses:'Reactor fuel for power far from the Sun.',ext:'Concentrate KREEP minerals, then chemical separation.',
 fact:'Out past Jupiter, sunlight is too weak for solar panels, so reactor fuel becomes one of the most valuable things to haul.',
 src:'MeltValue/UxC 2026',buy:['Halcyon Metals','Hesperus Holdings'],claim:null},
{k:'gra',fam:'rar',n:'Graphite',f:'C',tier:3,v:'M',ev:'I',ev2:'Inferred (debated)',map:'#5b6068',g:['hex'],sp:['rock','#2c2e33','#0c0d0f'],
 usd:'not checked',usdn:'price not verified',m:[.8,1.2,1.4,1.6,1.8,2,2],
 what:'Crystalline carbon. Battery anodes, lubricants, reactor parts.',
 where:[['Mercury, dark low-reflectance material','MESSENGER, Peplowski 2016']],
 sure:'Debated: one study finds 1–3 wt% more carbon in the dark material; a 2024 study puts surface graphite under 1%.',abund:'Low; probably under a few percent.',
 uses:'Battery anodes, crucibles, lubricant.',ext:'Separate by flotation after crushing.',
 fact:'Mercury may be dark because its oldest crust was graphite that floated on a magma ocean.',
 src:'Peplowski et al. 2016, Nat. Geosci. · Nature Astronomy 2024',buy:['Uranian Carbon'],claim:null},
/* ---------------- CONSTRUCTION ---------------- */
{k:'reg',fam:'con',n:'Regolith',f:'—',tier:1,v:'L',ev:'C',ev2:'Confirmed',map:'#8a8378',g:['pile'],sp:['powder','#8a8378'],
 usd:'no Earth market',usdn:'never shipped; used where it lies',m:M.BULK,
 what:'The loose dust and rubble covering every airless world.',
 where:[['Moon, Mars, Mercury, asteroids','Apollo; rovers; landers']],
 sure:'Confirmed.',abund:'Metres deep almost everywhere.',
 uses:'Radiation shielding, sintered bricks, landing pads, feed for oxygen.',ext:'Scoop it. Interlune’s prototype digger handles 100 t an hour.',
 fact:'Lunar regolith is sharp, glassy and clingy, because nothing has ever weathered its edges smooth.',
 src:'Interlune 2025 · Apollo sample science',buy:['Hesperus Holdings'],claim:null},
{k:'bas',fam:'con',n:'Basalt',f:'—',tier:1,v:'L',ev:'C',ev2:'Confirmed',map:'#6b6b72',g:['cols'],sp:['rock','#3c3c42','#141418'],
 usd:'no Earth market',usdn:'too cheap to ship',m:M.BULK,
 what:'Dark volcanic rock from ancient lava floods.',
 where:[['Moon, the dark maria','Apollo 11, 12, 15, 17'],['Mars and Vesta','Rovers; Dawn']],
 sure:'Confirmed.',abund:'The maria cover a large part of the Moon’s near side.',
 uses:'Cast basalt tiles, basalt fibre, aggregate.',ext:'Quarry, melt and cast or spin into fibre.',
 fact:'Some lunar basalts carry over ten times the titanium of similar rocks on Earth.',
 src:'LROC/ASU · Apollo sample science',buy:['Hesperus Holdings'],claim:null},
{k:'gls',fam:'con',n:'Volcanic glass',f:'—',tier:2,v:'L',ev:'C',ev2:'Confirmed',map:'#e58b3c',g:['beads'],sp:['beads','#e58b3c'],
 usd:'no Earth market',usdn:'a lunar specialty',m:M.LUNAR,
 what:'Tiny glass beads sprayed out by ancient lunar fire fountains.',
 where:[['Moon, Shorty crater orange soil, about 99% glass beads','Apollo 17, 1972'],['Moon, green glass','Apollo 15, 1971']],
 sure:'Confirmed.',abund:'Whole deposits of beads 10–300 µm across.',
 uses:'Ready-made feed for oxygen and metals; glass products.',ext:'Scoop and sieve; it needs no crushing.',
 fact:'Water trapped inside these beads showed in 2008 that the Moon’s interior is not bone dry.',
 src:'Roedder & Weiblen 1973 · Saal et al. 2008, Nature',buy:['Hesperus Holdings'],claim:null},
/* ---------------- FUSION AND ISOTOPES ---------------- */
{k:'he3',fam:'iso',n:'Helium-3',f:'³He',tier:6,v:'H',ev:'C/S',ev2:'Deposit confirmed; fusion market speculative',map:'#bfe9ff',g:['el','³He',2],sp:['vial','#bfe9ff'],
 usd:'$2,500/L',usdn:'gas; about $20 million per kg',m:[1.4,1.2,1.2,.6,.8,.6,.7],
 what:'A rare helium isotope. Real demand today is for ultra-cold refrigerators; fusion is unproven.',
 where:[['Moon, mature titanium-rich soil, a few parts per billion','Apollo samples'],['Giant planets’ air','Galileo probe, 1995']],
 sure:'Deposit confirmed; fusion use speculative.',abund:'About 4 ppb on average in lunar soil.',
 uses:'Dilution refrigerators for quantum computers, neutron detectors, fusion research.',ext:'Heat huge volumes of soil and capture the gas.',
 fact:'In 2025 the US Department of Energy agreed to buy 3 litres of lunar helium-3 by 2029, the first government purchase of a resource from space.',
 src:'Interlune 2025 · GeekWire 2025 · CIM Magazine 2025',buy:['Hesperus Holdings','Halcyon Metals'],claim:null},
{k:'d2',fam:'iso',n:'Deuterium',f:'²H',tier:4,v:'M',ev:'C',ev2:'Confirmed',map:'#8fd0ff',g:['el','²H',1],sp:['vial','#8fd0ff'],
 usd:'≈ $1,300–3,900/kg',usdn:'per kg of deuterium as heavy water; older figures',m:M.ISO,
 what:'Heavy hydrogen. Fusion fuel and reactor moderator, extracted from water.',
 where:[['Comet 67P, about 3 times Earth’s ratio','Rosetta ROSINA, 2014'],['Enceladus plume water','Cassini INMS'],['All water everywhere','—']],
 sure:'Confirmed.',abund:'About 1 in 6,400 hydrogen atoms on Earth; up to three times more in some comets.',
 uses:'Fusion fuel, heavy-water reactors, medical tracers.',ext:'Separate from water by distillation or electrolysis.',
 fact:'Comet 67P’s water is too rich in deuterium to be where Earth’s oceans came from.',
 src:'Altwegg et al. 2015, Science · Wikipedia element prices',buy:['Hesperus Holdings'],claim:null},
{k:'ar',fam:'iso',n:'Argon',f:'Ar',tier:2,v:'L',ev:'C',ev2:'Confirmed',map:'#d0d8ff',g:['el','Ar',18],sp:['vial','#c8b6ff'],
 usd:'not checked',usdn:'price not verified',m:M.MARS,
 what:'An inert gas for welding shields and as electric-thruster propellant.',
 where:[['Mars air, about 1.9%','Curiosity SAM, 2013'],['Lunar soil and exosphere, from solar wind and decay','Apollo; LADEE']],
 sure:'Confirmed.',abund:'Mars’s air is about 2% argon.',
 uses:'Welding, inert atmospheres, ion thruster propellant.',ext:'Separate from Mars air; bake out of lunar soil.',
 fact:'Argon isotopes show Mars has lost about two-thirds of its original air to space.',
 src:'Mahaffy et al. 2013, Science · MAVEN 2017',buy:['Ares','Hesperus Holdings'],claim:null},
{k:'xe',fam:'iso',n:'Xenon',f:'Xe',tier:5,v:'H',ev:'C',ev2:'Confirmed (trace)',map:'#b0a0ff',g:['el','Xe',54],sp:['vial','#9fd8ff'],
 usd:'$2,900/kg',usdn:'US, Q1 2026',m:[1.6,1.2,1.4,1.6,1.8,2,2.2],
 what:'A heavy noble gas and the standard fuel for ion thrusters.',
 where:[['Mars air, a trace','Curiosity SAM, 2015'],['Lunar soil, implanted by the solar wind','Apollo samples']],
 sure:'Confirmed, but only in traces.',abund:'Parts per billion.',
 uses:'Ion thruster propellant, lighting, anaesthesia.',ext:'Separate from huge volumes of gas or baked soil.',
 fact:'Xenon is so scarce in Earth’s air that it’s only recovered as a by-product of making liquid oxygen, so a fleet of ion ships would soon outrun Earth’s supply.',
 src:'NASA/JPL 2015 · Expert Market Research 2026',buy:['Hesperus Holdings','Halcyon Metals'],claim:null},
/* ---------------- ORGANICS ---------------- */
{k:'org',fam:'org',n:'Kerogen',f:'C, H, O, N',tier:2,v:'L',ev:'C',ev2:'Confirmed',map:'#a0663a',g:['tangle'],sp:['tar','#2a1a10','#a0663a'],
 usd:'no Earth market',usdn:'not traded as a commodity',m:M.OUTORG,
 what:'Tar-like carbon-rich organic matter, the stuff that makes carbon-rich asteroids dark.',
 where:[['Bennu, several percent carbon','OSIRIS-REx sample, 2023'],['Ceres, near Ernutet crater, about 1,000 km²','Dawn VIR, 2017'],['Callisto, Iapetus, comets','Galileo; Cassini; Rosetta']],
 sure:'Confirmed.',abund:'A few percent of carbon-rich asteroid rock.',
 uses:'Carbon for steel and plastics; soil-building for farms.',ext:'Heat to drive off volatiles, or dissolve and separate.',
 fact:'Ceres’s organics seem to have formed on Ceres itself, not delivered by a comet.',
 src:'De Sanctis et al. 2017, Science · McCoy et al. 2025',buy:['Uranian Carbon','Saturn Hydrocarbon'],claim:null},
{k:'tho',fam:'org',n:'Tholin',f:'—',tier:3,v:'H',ev:'C/H',ev2:'Material confirmed; market a hypothesis',map:'#b8743a',g:['haze'],sp:['tar','#5a2c14','#d07a40'],
 usd:'no Earth market',usdn:'only made in labs',m:M.OUTORG,
 what:'Reddish organic gunk made when sunlight and radiation hit methane and nitrogen.',
 where:[['Titan, haze and dark equatorial dunes','Cassini radar'],['Pluto, Cthulhu Macula’s red','New Horizons, 2015'],['Phoebe, comets','Cassini; Rosetta']],
 sure:'The material is confirmed; a market for it is a game assumption.',abund:'Titan’s dunes cover about 20% of the moon.',
 uses:'Feedstock for nitrogen-rich polymers; research.',ext:'Scoop dune sand; dissolve and separate.',
 fact:'Pluto’s red Cthulhu region is thought to be coated in tholins that settled out of its thin, hazy air, though lab versions don’t match its colour perfectly yet.',
 src:'Lorenz et al. 2008, GRL · Fayolle et al. 2021, Icarus',buy:['Saturn Hydrocarbon','Uranian Carbon'],claim:null},
{k:'hcn',fam:'org',n:'Hydrogen cyanide',f:'HCN',tier:3,v:'M',ev:'C',ev2:'Confirmed',map:'#8fd8e0',g:['hcn'],sp:['vial','#bfefff'],
 usd:'not checked',usdn:'made on site in industry, not sold in bulk',m:M.OUTORG,
 what:'A toxic gas that is also a key building block for amino acids and plastics.',
 where:[['Enceladus plume','Cassini INMS, Peter 2023'],['Titan’s upper air','Voyager 1; Cassini'],['Comets','Rosetta; telescopes']],
 sure:'Confirmed.',abund:'A trace gas, but steadily made on Titan.',
 uses:'Nylon and acrylic plastics, mining chemistry.',ext:'Condense from atmospheric gas; strictly sealed handling.',
 fact:'Hydrogen cyanide is the starting point for most theories of how life’s chemistry began.',
 src:'Peter et al. 2024, Nat. Astron. · NASA/JPL 2023',buy:['Saturn Hydrocarbon'],claim:null}
];
/* book key -> game market key (MKC). Leaves the market trades as one group share that group's price.
   null: not traded on the game market (the game's solar-wind gases name argon only). */
const MAP={nh4cl:'nfix',no3:'nfix',pt:'pgm',pd:'pgm',rh:'pgm',ir:'pgm',re:'au',ge:'au',u:'th',ar:'swg',xe:null,hcn:'tho'};
const mkKey=c=>c.k in MAP?MAP[c.k]:c.k;
const SN=api.snap(),HIST=api.hist(),HERE=SN?api.sysIdx(SN.s):-1;
const SYS=['Earth–Moon','Mars','Belt','Jupiter','Saturn','Uranus','Neptune'];
const TIER=[0,30,120,450,1800,15000,120000];
const VOLW={L:.025,M:.05,H:.09};
const FAMC=Object.fromEntries(FAMS.map(f=>[f.k,f.c]));
const fmt=n=>n>=100?Math.round(n).toLocaleString('en-US'):n>=10?n.toFixed(0):n.toFixed(1);
const hash=s=>{let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};
function series(c){let r=hash(c.k),x=1,out=[];const w=VOLW[c.v];for(let i=0;i<8;i++){r=Math.imul(r,1103515245)+12345>>>0;const u=(r/4294967296)-.5;x=x+(1-x)*.3+u*2*w;out.push(x)}return out}
function rnd(seed){let r=seed;return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}

/* ---------- icon glyphs ---------- */
function atom(x,y,l,r,col){return `<circle cx="${x}" cy="${y}" r="${r}" fill="#10233f" stroke="${col}" stroke-width="2.8"/>`+(l?`<text x="${x}" y="${(y+r*.42).toFixed(1)}" text-anchor="middle" font-family="Source Sans 3,sans-serif" font-weight="700" font-size="${l.length>1?r*.95:r*1.25}" fill="${col}">${l}</text>`:'')}
function bonds(x1,y1,x2,y2,n,col){let s='';const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;for(let i=0;i<n;i++){const o=(i-(n-1)/2)*4.6;s+=`<line x1="${(x1+nx*o).toFixed(1)}" y1="${(y1+ny*o).toFixed(1)}" x2="${(x2+nx*o).toFixed(1)}" y2="${(y2+ny*o).toFixed(1)}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`}return s}
function glyph(g,col){
 const t=g[0];
 if(t==='flake'){let s='';for(let a=0;a<180;a+=60)s+=`<g transform="rotate(${a} 50 50)"><line x1="50" y1="24" x2="50" y2="76"/><path d="M43 31l7 7 7-7M43 69l7-7 7 7"/></g>`;return `<g fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${s}</g>`}
 if(t==='mol'){const [,c,lig,spread,start]=g;const n=lig.length,a0=(start??-90),R=27;let b='',a='';
  lig.forEach((l,i)=>{const ang=(a0+(n===2&&spread===180?i*180:i*(n===2?spread:360/n)))*Math.PI/180;const x=50+Math.cos(ang)*R,y=50+Math.sin(ang)*R;b+=bonds(50,50,x,y,1,col);a+=atom(x,y,l,l.length>1?9:8,col)});
  return b+atom(50,50,c,c.length>1?12:11,col)+a}
 if(t==='lin'){const [,ls,nb]=g;return bonds(39,50,61,50,nb,col)+atom(32,50,ls[0],11,col)+atom(68,50,ls[1],11,col)}
 if(t==='hcn'){return bonds(30,50,44,50,1,col)+bonds(56,50,70,50,3,col)+atom(23,50,'H',8,col)+atom(50,50,'C',10,col)+atom(77,50,'N',10,col)}
 if(t==='ch4')return `<g stroke="${col}" stroke-width="2.6" stroke-linecap="round"><line x1="50" y1="50" x2="50" y2="26"/><line x1="50" y1="50" x2="29" y2="62"/><line x1="50" y1="50" x2="71" y2="62"/><line x1="50" y1="50" x2="58" y2="72" stroke-dasharray="3 3"/></g>`+atom(50,50,'C',10,col)+[[50,24],[27,64],[73,64]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${col}"/>`).join('')+`<circle cx="59" cy="75" r="4" fill="none" stroke="${col}" stroke-width="2"/>`;
 if(t==='chain')return `<polyline points="26,58 42,40 58,58 74,40" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`+[[26,58],[42,40],[58,58],[74,40]].map((p,i)=>i===1||i===2?atom(p[0],p[1],'C',9,col):`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${col}"/>`).join('');
 if(t==='el'){const [,sym,z]=g;return `<rect x="24" y="24" width="52" height="52" rx="6" fill="none" stroke="${col}" stroke-width="2.6"/><text x="30" y="37" font-family="Source Sans 3,sans-serif" font-size="10" font-weight="600" fill="${col}">${z}</text><text x="50" y="63" text-anchor="middle" font-family="Source Sans 3,sans-serif" font-weight="700" font-size="${sym.length>2?19:24}" fill="${col}">${sym}</text>`}
 if(t==='cube')return `<g fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"><path d="M50 24 L74 37 L74 63 L50 76 L26 63 L26 37 Z"/><path d="M26 37 L50 50 L74 37 M50 50 L50 76"/></g><path d="M50 24 L74 37 L50 50 L26 37Z" fill="${col}" opacity=".25"/>`;
 if(t==='blade')return `<g fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"><path d="M50 18 L60 30 L60 70 L50 82 L40 70 L40 30 Z"/><path d="M50 18 L50 82"/></g><path d="M50 18 L60 30 L60 70 L50 82Z" fill="${col}" opacity=".22"/>`;
 if(t==='ring'){let s='',p='';for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/8,x=50+Math.cos(a)*22,y=50+Math.sin(a)*14+(i%2?4:-4);p+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${col}"/>`}return `<path d="${p}Z" fill="none" stroke="${col}" stroke-width="2.4"/>`+s}
 if(t==='sheet'){let s='';for(let i=0;i<4;i++){const y=32+i*12;s+=`<path d="M22 ${y} q7 -7 14 0 t14 0 t14 0 t14 0" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>`}return s}
 if(t==='hex'){let s='';const H=(cx,cy,r)=>{let p='';for(let k=0;k<6;k++){const a=k*Math.PI/3;p+=(k?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)}return `<path d="${p}Z"/>`};const r=10,dx=r*1.5,dy=r*Math.sqrt(3);[[50,50],[50-dx,50-dy/2],[50+dx,50-dy/2],[50-dx,50+dy/2],[50+dx,50+dy/2],[50,50-dy],[50,50+dy]].forEach(p=>s+=H(p[0],p[1],r));return `<g fill="none" stroke="${col}" stroke-width="2.4">${s}</g>`}
 if(t==='widman'){let s='';for(const a of [0,60,120])for(let i=-3;i<=3;i++){s+=`<line x1="${50+i*7}" y1="18" x2="${50+i*7}" y2="82" transform="rotate(${a} 50 50)"/>`}return `<clipPath id="wc"><circle cx="50" cy="50" r="27"/></clipPath><circle cx="50" cy="50" r="27" fill="${col}" opacity=".15"/><g clip-path="url(#wc)" stroke="${col}" stroke-width="2" opacity=".9">${s}</g><circle cx="50" cy="50" r="27" fill="none" stroke="${col}" stroke-width="2.6"/>`}
 if(t==='berries')return [[40,44,10],[58,40,8],[60,58,11],[42,62,8],[52,50,6]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${col}" opacity=".85"/><circle cx="${p[0]-p[2]*.35}" cy="${p[1]-p[2]*.35}" r="${p[2]*.28}" fill="#fff" opacity=".35"/>`).join('');
 if(t==='pile'){const R=rnd(7);let s=`<path d="M20 70 Q50 30 80 70 Z" fill="${col}" opacity=".35" stroke="${col}" stroke-width="2.4"/>`;for(let i=0;i<22;i++)s+=`<circle cx="${(30+R()*40).toFixed(1)}" cy="${(52+R()*16).toFixed(1)}" r="${(1+R()*2).toFixed(1)}" fill="${col}"/>`;return s}
 if(t==='cols'){let s='';[[34,40],[50,34],[66,40]].forEach(p=>{const [x,y]=p;s+=`<path d="M${x-8} ${y} l4 -5 h8 l4 5 l-4 5 h-8z" fill="${col}" opacity=".5" stroke="${col}" stroke-width="2"/><path d="M${x-8} ${y} V${y+34} M${x+8} ${y} V${y+34} M${x} ${y+5} V${y+36}" stroke="${col}" stroke-width="2" fill="none"/>`});return s}
 if(t==='beads')return [[38,46,12],[60,40,9],[58,62,11],[40,66,7]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${col}" opacity=".75" stroke="${col}" stroke-width="1.5"/><circle cx="${p[0]-p[2]*.35}" cy="${p[1]-p[2]*.4}" r="${p[2]*.3}" fill="#fff" opacity=".6"/>`).join('');
 if(t==='tangle'){const R=rnd(11);let p='M30 50';for(let i=0;i<14;i++)p+=` Q${(25+R()*50).toFixed(0)} ${(25+R()*50).toFixed(0)} ${(28+R()*44).toFixed(0)} ${(28+R()*44).toFixed(0)}`;return `<path d="${p}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`}
 if(t==='haze'){const R=rnd(5);let s='';const pts=[[50,50]];for(let i=0;i<26;i++){const b=pts[Math.floor(R()*pts.length)],a=R()*6.28;const p=[b[0]+Math.cos(a)*7,b[1]+Math.sin(a)*7];if(Math.hypot(p[0]-50,p[1]-50)<28)pts.push(p)}pts.forEach(p=>s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${col}" opacity=".8"/>`);return s}
 return ''}
function badge(c){if(window.CXICON&&window.CXICON[c.k])return `<img src="${window.CXICON[c.k]}" alt="${c.n} icon" style="width:100%;height:100%;display:block;border-radius:50%">`;const fam=FAMC[c.fam];return `<svg viewBox="0 0 100 100" role="img" aria-label="${c.n} icon"><defs><radialGradient id="bg${c.k}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#1b3a63"/><stop offset="1" stop-color="#0b1a30"/></radialGradient><linearGradient id="rim${c.k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d699"/><stop offset=".5" stop-color="#c9a45c"/><stop offset="1" stop-color="#8a6a31"/></linearGradient></defs><circle cx="50" cy="50" r="47" fill="url(#bg${c.k})" stroke="url(#rim${c.k})" stroke-width="5"/><circle cx="50" cy="50" r="40.5" fill="none" stroke="${fam}" stroke-width="2.2"/>${glyph(c.g,c.map)}</svg>`}

/* ---------- specimen close-ups (placeholders for the ChatGPT photos) ---------- */
function lab(id,body,glow){return `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="l${id}" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${glow}" stop-opacity=".35"/><stop offset=".55" stop-color="#0b1626"/><stop offset="1" stop-color="#03070e"/></radialGradient><linearGradient id="t${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3340"/><stop offset="1" stop-color="#0d1118"/></linearGradient><filter id="b${id}"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="600" height="400" fill="url(#l${id})"/><path d="M0 300 Q300 270 600 300 V400 H0Z" fill="url(#t${id})"/><path d="M0 300 Q300 270 600 300" fill="none" stroke="#c9a45c" stroke-opacity=".35"/>${body}<g stroke="#c9a45c" stroke-opacity=".5" stroke-width="1"><path d="M470 360h100M470 356v8M570 356v8"/></g><text x="520" y="382" fill="#c9a45c" fill-opacity=".7" font-size="13" text-anchor="middle" font-family="Source Sans 3,sans-serif">10 mm</text></svg>`}
function blob(R,cx,cy,rx,ry,n=11){let p='';for(let i=0;i<n;i++){const a=i/n*6.283,f=.78+R()*.3;p+=(i?'L':'M')+(cx+Math.cos(a)*rx*f).toFixed(1)+' '+(cy+Math.sin(a)*ry*f).toFixed(1)}return p+'Z'}
function specimen(c){const R=rnd(hash(c.k));const id=c.k,[t,c1,c2]=c.sp;let b='';
 if(t==='crystal'){for(let i=0;i<9;i++){const x=200+R()*200,h=80+R()*140,w=26+R()*30,a=(R()-.5)*50;b+=`<g transform="rotate(${a.toFixed(1)} ${x.toFixed(1)} 300)"><path d="M${x-w/2} 300 L${x-w/2} ${300-h} L${x} ${300-h-w*.7} L${x+w/2} ${300-h} L${x+w/2} 300Z" fill="${c1}" fill-opacity=".6" stroke="#fff" stroke-opacity=".7"/><path d="M${x} ${300-h-w*.7} L${x} 300" stroke="#fff" stroke-opacity=".45"/></g>`}b+=`<ellipse cx="300" cy="305" rx="170" ry="16" fill="${c1}" opacity=".25" filter="url(#b${id})"/>`}
 else if(t==='dryice'||t==='frostco'){b+=`<path d="M150 300 L190 190 L420 175 L460 290 Z" fill="${c1}" fill-opacity=".9" stroke="#fff"/><path d="M190 190 L420 175 L440 230 L170 245Z" fill="#fff" opacity=".35"/>`;for(let i=0;i<40;i++)b+=`<circle cx="${(170+R()*280).toFixed(0)}" cy="${(190+R()*100).toFixed(0)}" r="${(1+R()*2.5).toFixed(1)}" fill="#c9d3dc" opacity=".7"/>`;for(let i=0;i<5;i++){const x=170+i*60;b+=`<path d="M${x} 180 q-20 -40 10 -70 q25 -30 -5 -70" fill="none" stroke="#fff" stroke-width="10" stroke-opacity=".08" filter="url(#b${id})"/>`}if(t==='frostco')for(let i=0;i<14;i++)b+=`<path d="M${(200+R()*200).toFixed(0)} ${(200+R()*80).toFixed(0)} l8 -10 l8 10 l-8 10z" fill="#e8cf86" opacity=".7"/>`}
 else if(t==='cells'){b+=`<clipPath id="c${id}"><path d="M120 300 L170 170 L440 160 L490 295Z"/></clipPath><path d="M120 300 L170 170 L440 160 L490 295Z" fill="${c1}"/><g clip-path="url(#c${id})" fill="none" stroke="#8f9fd8" stroke-width="3" stroke-opacity=".7">`;for(let i=0;i<14;i++){const x=130+R()*360,y=165+R()*130,r=28+R()*22;let p='';for(let k=0;k<6;k++){const a=k*Math.PI/3+R()*.3;p+=(k?'L':'M')+(x+Math.cos(a)*r).toFixed(1)+' '+(y+Math.sin(a)*r*.55).toFixed(1)}b+=`<path d="${p}Z"/>`}b+=`</g>`}
 else if(t==='liquid'){b+=`<ellipse cx="300" cy="275" rx="200" ry="52" fill="#1a2230" stroke="#9aa6b6" stroke-width="3"/><ellipse cx="300" cy="268" rx="182" ry="42" fill="${c1}"/>`;for(let i=1;i<5;i++)b+=`<ellipse cx="${270+i*6}" cy="266" rx="${i*36}" ry="${i*8}" fill="none" stroke="${c2}" stroke-opacity="${(.45-i*.08).toFixed(2)}"/>`;b+=`<ellipse cx="230" cy="256" rx="60" ry="8" fill="#fff" opacity=".18"/>`;for(let i=0;i<4;i++)b+=`<path d="M${200+i*60} 240 q-15 -40 8 -80 q20 -40 -4 -90" fill="none" stroke="#e6f0ff" stroke-width="14" stroke-opacity=".07" filter="url(#b${id})"/>`}
 else if(t==='crust'){b+=`<path d="M130 300 C150 220 230 200 300 205 C380 200 450 230 470 300Z" fill="${c1}"/>`;for(let i=0;i<220;i++)b+=`<circle cx="${(150+R()*300).toFixed(0)}" cy="${(215+R()*85).toFixed(0)}" r="${(1+R()*3).toFixed(1)}" fill="${R()<.5?c2:'#f3fbf8'}" opacity=".8"/>`}
 else if(t==='sulfur'){b+=`<path d="M120 300 C160 230 260 215 320 222 C400 220 470 250 490 300Z" fill="${c1}"/>`;for(let i=0;i<120;i++)b+=`<circle cx="${(150+R()*320).toFixed(0)}" cy="${(228+R()*70).toFixed(0)}" r="${(1+R()*4).toFixed(1)}" fill="${['#f3e27a','#e0a640','#c9542e','#fff6c2'][i%4]}" opacity=".85"/>`}
 else if(t==='lox'){b+=`<path d="M100 300 C130 250 200 240 250 250 C300 255 320 280 330 300Z" fill="#5f6066"/>`;for(let i=0;i<120;i++)b+=`<circle cx="${(120+R()*200).toFixed(0)}" cy="${(255+R()*45).toFixed(0)}" r="${(1+R()*2.5).toFixed(1)}" fill="${R()<.5?'#8a8378':'#3f4046'}"/>`;b+=`<rect x="380" y="110" width="90" height="190" rx="10" fill="#cfe3ee" fill-opacity=".12" stroke="#dfeaf2" stroke-width="3"/><rect x="384" y="190" width="82" height="106" rx="7" fill="#7fc1ff" fill-opacity=".75"/><rect x="392" y="196" width="10" height="92" rx="4" fill="#fff" opacity=".45"/>`}
 else if(t==='nugget'){b+=`<defs><linearGradient id="n${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c1}" stop-opacity=".7"/></linearGradient></defs><ellipse cx="300" cy="300" rx="150" ry="14" fill="#000" opacity=".45" filter="url(#b${id})"/><path d="${blob(R,300,230,140,75,13)}" fill="url(#n${id})" stroke="${c1}" stroke-opacity=".6"/><path d="${blob(R,262,200,60,18,9)}" fill="#fff" opacity=".28"/>`;for(let i=0;i<10;i++)b+=`<circle cx="${(200+R()*200).toFixed(0)}" cy="${(200+R()*60).toFixed(0)}" r="${(2+R()*5).toFixed(1)}" fill="#000" opacity=".18"/>`}
 else if(t==='rock'){b+=`<ellipse cx="300" cy="302" rx="160" ry="14" fill="#000" opacity=".45" filter="url(#b${id})"/><path d="${blob(R,300,228,150,80,9)}" fill="${c1}" stroke="#000" stroke-opacity=".4"/><path d="${blob(R,280,205,90,30,7)}" fill="#fff" opacity=".08"/>`;for(let i=0;i<90;i++)b+=`<circle cx="${(170+R()*260).toFixed(0)}" cy="${(170+R()*110).toFixed(0)}" r="${(1+R()*3.5).toFixed(1)}" fill="${R()<.5?c2:'#d8d2c4'}" opacity="${(.3+R()*.5).toFixed(2)}"/>`}
 else if(t==='powder'){b+=`<path d="M140 300 Q300 150 460 300Z" fill="${c1}"/><path d="M200 270 Q300 175 400 270" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="8"/>`;for(let i=0;i<160;i++)b+=`<circle cx="${(160+R()*280).toFixed(0)}" cy="${(220+R()*78).toFixed(0)}" r="${(1+R()*2).toFixed(1)}" fill="${R()<.5?'#fff':'#000'}" opacity=".18"/>`}
 else if(t==='cubes'){for(let i=0;i<14;i++){const x=180+R()*240,y=210+R()*80,s=18+R()*34;b+=`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(R()*40-20).toFixed(0)})"><path d="M0 0 l${s} ${-s*.5} l${s} ${s*.5} l${-s} ${s*.5}z" fill="#fff" opacity=".85"/><path d="M0 0 v${s} l${s} ${s*.5} v${-s}z" fill="${c1}"/><path d="M${s*2} 0 v${s} l${-s} ${s*.5} v${-s}z" fill="${c1}" opacity=".7"/></g>`}}
 else if(t==='blades'){for(let i=0;i<8;i++){const x=220+R()*160,h=120+R()*80,a=(R()-.5)*60;b+=`<g transform="rotate(${a.toFixed(0)} ${x.toFixed(0)} 300)"><path d="M${x-12} 300 L${x-12} ${300-h} L${x} ${300-h-20} L${x+12} ${300-h} L${x+12} 300Z" fill="${c1}" fill-opacity=".8" stroke="#fff" stroke-opacity=".7"/></g>`}}
 else if(t==='berries'){b+=`<path d="M120 300 C170 270 430 270 480 300Z" fill="#a0584a" opacity=".6"/>`;for(let i=0;i<26;i++){const x=150+R()*300,y=240+R()*55,r=8+R()*14;b+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${c1}"/><circle cx="${(x-r*.35).toFixed(0)}" cy="${(y-r*.4).toFixed(0)}" r="${(r*.3).toFixed(1)}" fill="#c9a0a0" opacity=".5"/>`}}
 else if(t==='beads'){for(let i=0;i<40;i++){const x=150+R()*300,y=215+R()*80,r=6+R()*16;b+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${c1}" opacity="${R()<.2?.35:.9}"/><circle cx="${(x-r*.35).toFixed(0)}" cy="${(y-r*.4).toFixed(0)}" r="${(r*.28).toFixed(1)}" fill="#fff" opacity=".65"/>`}}
 else if(t==='vial'){b+=`<rect x="250" y="100" width="100" height="200" rx="16" fill="${c1}" fill-opacity=".12" stroke="#dfeaf2" stroke-width="3"/><rect x="262" y="112" width="76" height="176" rx="10" fill="${c1}" fill-opacity=".35" filter="url(#b${id})"/><rect x="262" y="120" width="12" height="160" rx="5" fill="#fff" opacity=".35"/><rect x="276" y="80" width="48" height="24" rx="4" fill="#8a6a31" stroke="#c9a45c"/>`}
 else if(t==='tar'){b+=`<path d="${blob(R,300,262,170,40,13)}" fill="${c1}"/>`;for(let i=0;i<120;i++)b+=`<circle cx="${(150+R()*300).toFixed(0)}" cy="${(235+R()*55).toFixed(0)}" r="${(1+R()*4).toFixed(1)}" fill="${c2}" opacity="${(.25+R()*.5).toFixed(2)}"/>`}
 return lab(id,b,c.map)}

/* ---------- pages ---------- */
function asof(){return SN?`<div class="asof">Prices as of ${SN.n}, ${api.date(SN.d)}</div>`:`<div class="asof none">No prices yet · dock at a station to read the market</div>`}
function claimsHtml(k){const L=k?api.claims(k):[];
 return L.length?L.map(x=>`<div class="claim"><strong>${x.t}</strong><br>${x.line}<br><span class="deal">${x.deal}</span></div>`).join(''):'<div class="claim">No claims staked in this commodity yet.</div>'}
function gameSec(c){
 const k=mkKey(c),G=k?api.mk(k):null;
 if(!G)return `<div class="sec game"><h2>In the game</h2><p class="now">Not traded on the game market yet.</p><p class="note">Earth prices are real-world reference figures.</p></div>`;
 let price;
 if(!SN)price='<p class="now">No market reading yet. Dock at any station and the Codex records every system’s prices.</p>';
 else{const P=SN.p[k]||[];
  const rows=SYS.map((n,j)=>`<tr class="${j===HERE?'here':''}"><td>${n}${j===HERE?' <span class="g1">(you)</span>':''}</td><td class="r">${api.fmt(P[j])} Mk</td><td class="r g1">(×${api.loc(k,j)})</td></tr>`).join('');
  const H=HIST.map(h=>h.p[k]&&h.p[k][HERE]).filter(v=>v!=null);
  let tr;
  if(H.length<2)tr=`<div class="trend"><span class="g1">Not enough history yet.</span></div>`;
  else{const lo=Math.min(...H),hi=Math.max(...H),n=H.length-1,chg=(H[n]/H[n-1]-1)*100;
   const pts=H.map((v,i)=>`${(i*160/n).toFixed(1)},${(40-(v-lo)/((hi-lo)||1)*34-3).toFixed(1)}`).join(' ');
   tr=`<div class="trend"><svg viewBox="0 0 160 40" preserveAspectRatio="none" aria-label="Price at ${SYS[HERE]} over your last ${H.length} dockings"><polyline points="${pts}" fill="none" stroke="${c.map}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><span class="${chg>=0?'up':'dn'}">${chg>=0?'▲':'▼'} ${Math.abs(chg).toFixed(1)}% since the last docking</span></div>`}
  price=`<div class="now">Here at ${SYS[HERE]}: <strong>${api.fmt(P[HERE])} Mk</strong>/t <span class="g1">(×${api.loc(k,HERE)} local)</span> <span class="g2">(${c.usd} Earth)</span></div>
  <table aria-label="Price in each system"><tbody>${rows}</tbody></table>${tr}`}
 const by=api.buyers(k);
 return `<div class="sec game"><h2>In the game</h2>
  ${k!==c.k?`<p class="grp">Traded in the game as <b>${G.n}</b>.</p>`:''}
  ${price}
  <h2 class="h3">Buyers</h2>${by.length?`<div class="chips">${by.map(b=>`<span class="co">${b.img?`<img src="${b.img}" alt="">`:`<i style="background:${b.bg}"></i>`}${b.n}</span>`).join('')}</div>`:'<p class="g1 nob">No company specializes in it yet.</p>'}
  <p class="note">Hesperus Holdings bids on any claim, and Prospect & Cole often does too.</p>
  <h2 class="h3">Your claims</h2>
  ${claimsHtml(k)}
  <p class="note">Prices are the market at your last docking, in Marks per tonne. They update each time you dock or arrive at a station. Earth prices are real-world reference figures.</p>
 </div>`}
function gameTier(c){const G=mkKey(c)?api.mk(mkKey(c)):null;return G?[G.tier,['L','M','H'][G.vol]]:[c.tier,c.v]}
function leaf(c,i){
 const fam=FAMS.find(f=>f.k===c.fam),tv=gameTier(c);
 return `<section class="leaf" id="p-${c.k}" data-f="${c.fam}" style="--fam:${fam.c}" aria-label="${c.n}">
 ${asof()}
 <div class="head">${badge(c)}<div><div class="famname">${fam.n}</div><h1>${c.n}</h1><div class="meta"><span class="chip">${c.f}</span><span class="chip ev">${c.ev} · ${c.ev2}</span><span class="chip">Tier ${tv[0]} · volatility ${tv[1]}</span></div></div></div>
 <div class="sec"><h2>In real life</h2>
  <div class="row"><b>What it is</b><p>${c.what}</p></div>
  <div class="row"><b>Where found</b><ul class="where">${c.where.map(w=>`<li>${w[0]} <span class="ms">${w[1]}</span></li>`).join('')}</ul></div>
  <div class="row"><b>How sure</b><p>${c.sure}</p></div>
  <div class="row"><b>Abundance</b><p>${c.abund}</p></div>
  <div class="row"><b>Uses</b><p>${c.uses}</p></div>
  <div class="row"><b>Extraction</b><p>${c.ext}</p></div>
  <div class="row"><b>On Earth</b><p>${c.usd} <span class="g1">· ${c.usdn}</span></p></div>
  <p class="myth"><b>Interesting fact:</b> ${c.fact}</p>
  <p class="src">Sources: ${c.src}</p>
 </div>
 ${gameSec(c)}</section>`}

function cover(){
 const strip=s=>s.replace(/<[^>]+>/g,'').toLowerCase().replace(/"/g,'');
 return `<section class="leaf cover" id="p-contents" data-f="" aria-label="Contents">
 <svg class="crest" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#0b1a30" stroke="#c9a45c" stroke-width="3"/><ellipse cx="60" cy="60" rx="46" ry="18" fill="none" stroke="#c9a45c" stroke-width="1.5" transform="rotate(-20 60 60)"/><path d="M60 18 L66 54 L102 60 L66 66 L60 102 L54 66 L18 60 L54 54Z" fill="#c9a45c"/><circle cx="60" cy="60" r="5" fill="#0b1a30"/></svg>
 <h1>Commodity Codex</h1>
 <p class="lede">The Meridian Society’s reference to every material worth staking, shipping or selling. Each leaf gives the real science first, then today’s market.</p>
 <input id="q" type="search" placeholder="Search names, formulas, places" aria-label="Search the codex" autocomplete="off">
 ${FAMS.map(f=>`<div class="grp"><div class="fam"><span class="sw" style="background:${f.c}"></span>${f.n}</div><div class="toc">${C.filter(c=>c.fam===f.k).map(c=>`<button type="button" data-go="p-${c.k}" data-s="${strip(c.n+' '+c.f+' '+f.n+' '+c.where.map(w=>w[0]).join(' ')+' '+c.uses+' '+(mkKey(c)&&api.mk(mkKey(c))?api.mk(mkKey(c)).n:''))}">${badge(c)}<span>${c.n}<small>${c.f} · evidence ${c.ev} · tier ${gameTier(c)[0]}</small></span></button>`).join('')}</div></div>`).join('')}
 <p class="empty" id="none" hidden>No commodity matches that search.</p>
 <p class="note">Real-life text checked against sources, Nov 2026. “Not checked” marks an Earth price not yet verified. Specimen pictures are placeholders until the close-up art is made.</p>
 </section>`}

const deck=root.getElementById('deck');
const HTML=[cover()].concat(C.map((c,i)=>leaf(c,i+1)));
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
