/* Daily Spark • original classroom prompts. Each grade band has its own bank. */
const BANK = { grammar:{}, timeline:{}, science:{} };
// Grammar: sentence with exactly one [target], correct replacement, distractors, explanation.
BANK.grammar['5-6'] = [
['The dogs [runs] across the yard.','run','running|has run','Plural subjects take the base verb in the simple present.'],
['Yesterday, we [walk] to the library.','walked','walks|walking','Yesterday signals past tense; walked is the simple past form.'],
['Maya packed [an] sandwich for lunch.','a','theirs|many','Use a before a consonant sound, such as sandwich.'],
['The puppy wagged [it’s] tail.','its','its’|it is','Its shows possession; it’s means it is or it has.'],
['Please put [you’re] backpack away.','your','you|yours','Your describes something belonging to you.'],
['My brother and I [was] ready.','were','is|be','Two people joined by and form a plural subject.'],
['We saw three [gooses] near the pond.','geese','goose|geeses','Geese is the irregular plural of goose.'],
['The class will read on [monday].','Monday','MONday|mONday','Capitalize the names of days of the week.'],
['She [don’t] like loud noises.','doesn’t','aren’t|do not','In standard written English, use doesn’t with she.'],
['The red kite flew [highly] above the trees.','high','height|higherly','High can describe physical height as an adverb; highly usually means to a great degree.'],
['[Him] and I finished the poster.','He','His|Himself','He is a subject pronoun; him is an object pronoun.'],
['The two [childs] shared the crayons.','children','child|childrens','Children is the irregular plural of child.']
];
BANK.grammar['7-8'] = [
['Neither of the answers [are] correct.','is','were|be','Neither is singular in this formal construction.'],
['The team practiced every day, [they] improved quickly.','and they','them|their','Two independent clauses need a suitable connector or separate punctuation.'],
['The students left [there] notebooks on the desk.','their','they’re|them','Their is a possessive adjective.'],
['The committee will [except] new applications tomorrow.','accept','expecting|accepts','Accept means to receive; except means to exclude.'],
['The novel was [more better] than I expected.','better','most better|gooder','Better already expresses comparison; do not add more.'],
['Each of the players [have] a uniform.','has','having|are having','Each is singular, even when followed by a plural noun.'],
['The movie was [to] long for the class period.','too','two|tow','Too means excessively in this sentence.'],
['The teacher asked Liam and [I] to help.','me','my|mine','Liam and me are the objects of asked.'],
['Our assignment requires reading, writing, and [to revise].','revising','revised|revise','Parallel lists use matching grammatical forms.'],
['The storm damaged the [houses roofs].','houses’ roofs','houses’s roofs|houses roof’s','For roofs belonging to multiple houses, put the apostrophe after the plural s.'],
['I have [went] to that museum twice.','gone','go|going','Use the past participle gone after have.'],
['The directions were clear; [however] we still checked them twice.','however,','however;|however:','A transitional however at the start of a clause is followed by a comma.']
];
BANK.grammar['9-12'] = [
['The results of the experiment [suggests] a different explanation.','suggest','suggesting|has suggested','Results is the plural subject, not experiment.'],
['The proposal aims to reduce waste, conserve energy, and [improving] efficiency.','improve','improved|improves','Parallel infinitive phrases share the base verb form.'],
['[Walking into the laboratory, the equipment] caught my attention.','As I walked into the laboratory, the equipment','While walking into the laboratory, the equipment|Entering the laboratory, the equipment','The introductory participial phrase must modify the person who is walking.'],
['The data are incomplete; [therefore] the conclusion remains tentative.','therefore,','therefore;|therefore:','A conjunctive adverb introducing the second clause takes a comma.'],
['The policy will [effect] how students submit assignments.','affect','effects|affects','Affect is the verb meaning to influence; effect usually means result as a noun.'],
['If I [was] in charge, I would revise the schedule.','were','am|will be','Use subjunctive were for this hypothetical situation in formal writing.'],
['The author cites three sources, [none of them supports] the central claim.','but none of them supports','none of them supporting it supports|none of their supports','A coordinating conjunction resolves the comma splice.'],
['The principal spoke to [whomever] was responsible for the display.','whoever','whom|whose','Whoever is the subject of was responsible within its own clause.'],
['By the time the bus arrived, we [waited] for an hour.','had been waiting','have been waiting|will be waiting','Past perfect progressive describes the ongoing action before another past event.'],
['The researcher explained [that the sample was small and the need for more data].','that the sample was small and that more data were needed','the sample was small and needing more data|that the sample was small and more data needing','Use parallel subordinate clauses to express both findings.'],
['The instructions were concise, accurate, and [they were easy to follow].','easy to follow','following easily|to easily follow them','Parallel adjective phrases describe the instructions.'],
['The book, along with its appendices, [contain] useful references.','contains','are containing|have contained','The singular subject book controls agreement; along with does not create a compound subject.']
];
// Timeline: prompt, chronologically ordered labels with year after ::, explanation.
BANK.timeline['5-6'] = [
['Early United States','Declaration of Independence::1776|U.S. Constitution signed::1787|First presidential inauguration::1789|Bill of Rights ratified::1791','The new nation declared independence, established its government, and added protections for individual rights.'],
['Exploration and transportation','Columbus reaches the Caribbean::1492|Lewis and Clark expedition begins::1804|First U.S. transcontinental railroad completed::1869|Wright brothers’ first powered flight::1903','Transportation and exploration changed dramatically over centuries.'],
['Washington State history','Lewis and Clark reach the Pacific::1805|Washington Territory established::1853|Washington becomes a state::1889|Seattle World’s Fair::1962','Washington became the 42nd state in 1889.'],
['Space exploration','Sputnik 1 launched::1957|First human in space::1961|First Moon landing with astronauts::1969|First Space Shuttle launch::1981','Space exploration progressed from satellites to human missions and reusable spacecraft.'],
['Communication technology','Morse telegraph message Washington–Baltimore::1844|Bell receives telephone patent::1876|First public demonstration of television by John Logie Baird::1926|First commercial handheld cellular phone introduced in the U.S.::1983','These milestones span nearly 140 years of invention.'],
['Ancient to modern','Great Pyramid of Giza built::c. 2600 BCE|Roman Empire begins::27 BCE|Magna Carta issued::1215|Declaration of Independence::1776','BCE years count down toward 1 BCE, then CE years increase.'],
['American landmarks','White House first occupied::1800|Statue of Liberty dedicated::1886|Golden Gate Bridge opens::1937|Space Needle opens for World’s Fair::1962','Landmarks reflect different periods in American history.'],
['Civil War and after','Civil War begins::1861|Emancipation Proclamation takes effect::1863|Civil War ends::1865|Fourteenth Amendment ratified::1868','The war and Reconstruction reshaped citizenship and legal rights.'],
['Books and technology','Gutenberg Bible printed::c. 1455|Morse telegraph message Washington–Baltimore::1844|First iPhone introduced::2007|First iPad introduced::2010','Ways of communicating and accessing information have changed over time.'],
['Pacific Northwest milestones','Oregon becomes a state::1859|Washington becomes a state::1889|Mount Rainier National Park established::1899|Mount St. Helens erupts::1980','Statehood, conservation and natural events are part of regional history.'],
['Early flight and space','Wright brothers’ powered flight::1903|Lindbergh’s solo nonstop Atlantic flight::1927|First human in space::1961|Apollo 11 Moon landing::1969','The milestones show changes in travel and exploration.'],
['U.S. voting rights','Fifteenth Amendment ratified::1870|Nineteenth Amendment ratified::1920|Voting Rights Act signed::1965|Twenty-sixth Amendment ratified::1971','These milestones expanded legal voting protections and eligibility, though barriers persisted.']
];
BANK.timeline['7-8'] = [
['American Revolution','Stamp Act::1765|Boston Tea Party::1773|Battles of Lexington and Concord::1775|Treaty of Paris ends Revolutionary War::1783','Colonial resistance led to war and internationally recognized U.S. independence.'],
['Constitutional development','Articles of Confederation ratified::1781|Constitutional Convention::1787|Bill of Rights ratified::1791|Marbury v. Madison::1803','These milestones shaped the structure and powers of U.S. government.'],
['Westward expansion','Louisiana Purchase::1803|Indian Removal Act::1830|Treaty of Guadalupe Hidalgo::1848|Transcontinental railroad completed::1869','Expansion involved territorial acquisition, forced Indigenous displacement, war and transportation.'],
['Civil War and Reconstruction','Kansas–Nebraska Act::1854|Civil War begins::1861|Thirteenth Amendment ratified::1865|Fourteenth Amendment ratified::1868','Sectional conflict and Reconstruction transformed the nation.'],
['European history','Magna Carta::1215|Fall of Constantinople::1453|Martin Luther’s Ninety-five Theses::1517|French Revolution begins::1789','These events mark major political and religious changes.'],
['Industrial America','Erie Canal opens::1825|Transcontinental railroad completed::1869|Telephone patent issued to Bell::1876|Ford moving assembly line introduced::1913','Infrastructure and industrial technologies changed production and travel.'],
['World War I era','World War I begins::1914|United States enters World War I::1917|Armistice::1918|Treaty of Versailles signed::1919','The armistice stopped major fighting before the peace treaty was signed.'],
['Civil rights milestones','Brown v. Board of Education::1954|Montgomery bus boycott begins::1955|Civil Rights Act::1964|Voting Rights Act::1965','Legal challenges, grassroots organizing and federal laws challenged segregation and discrimination.'],
['Washington and the Northwest','Oregon Treaty::1846|Washington Territory created::1853|Treaty of Yakima signed::1855|Washington statehood::1889','Treaties and territorial organization reshaped the region, including Indigenous lands and sovereignty.'],
['Twentieth century U.S.','Stock market crash::1929|Social Security Act::1935|U.S. enters World War II::1941|GI Bill signed::1944','Economic crisis and war prompted major government programs.'],
['Ancient Mediterranean','Traditional founding date of Rome::753 BCE|Roman Republic traditionally begins::509 BCE|Julius Caesar assassinated::44 BCE|Augustus becomes first Roman emperor::27 BCE','BCE dates run in descending numerical order.'],
['Global institutions','League of Nations begins operations::1920|United Nations founded::1945|Universal Declaration of Human Rights adopted::1948|European Economic Community established::1958','International organizations emerged in response to global conflict and cooperation.']
];
BANK.timeline['9-12'] = [
['Early modern political thought','English Bill of Rights::1689|Montesquieu publishes The Spirit of the Laws::1748|U.S. Declaration of Independence::1776|French Declaration of Rights of Man and Citizen::1789','Ideas about rights and divided power shaped political revolutions.'],
['Revolutionary Atlantic','U.S. Declaration of Independence::1776|French Revolution begins::1789|Haitian Revolution begins::1791|Haiti declares independence::1804','Revolutionary movements challenged colonial rule, slavery and existing political orders.'],
['Industrial and labor history','British Factory Act of 1833::1833|Communist Manifesto published::1848|Haymarket affair::1886|U.S. Fair Labor Standards Act::1938','Industrialization prompted debates, organizing and regulation of labor.'],
['Interwar period','Treaty of Versailles::1919|Stock market crash::1929|Hitler appointed German chancellor::1933|Germany invades Poland::1939','These events trace major political and economic developments preceding World War II.'],
['Cold War Europe','Berlin blockade begins::1948|NATO founded::1949|Warsaw Pact formed::1955|Berlin Wall opens::1989','Military alliances and the division of Berlin were central to Cold War Europe.'],
['Decolonization','India and Pakistan gain independence::1947|Bandung Conference::1955|Ghana gains independence::1957|Algeria gains independence::1962','These milestones reflect different paths toward independence and postcolonial cooperation.'],
['U.S. constitutional rights','Fourteenth Amendment ratified::1868|Plessy v. Ferguson::1896|Brown v. Board of Education::1954|Loving v. Virginia::1967','Constitutional interpretation changed over time in major civil rights decisions.'],
['Economic policy','Federal Reserve Act::1913|Smoot–Hawley Tariff Act::1930|Bretton Woods Conference::1944|World Trade Organization begins::1995','These events shaped domestic and international economic institutions.'],
['Scientific history','Copernicus publishes On the Revolutions::1543|Newton publishes Principia::1687|Darwin publishes On the Origin of Species::1859|Einstein publishes special relativity::1905','Major publications changed scientific explanations of nature.'],
['Environmental policy','Yellowstone National Park established::1872|Silent Spring published::1962|U.S. Environmental Protection Agency begins operations::1970|Paris Agreement adopted::2015','Conservation expanded into pollution regulation and international climate cooperation.'],
['East Asian modern history','Meiji Restoration::1868|Republic of China proclaimed::1912|People’s Republic of China proclaimed::1949|Korean War armistice::1953','Political changes and war reshaped East Asia in the modern period.'],
['Technology and computing','ENIAC publicly unveiled::1946|First working transistor demonstrated::1947|ARPANET first message::1969|World Wide Web made publicly available::1991','Electronic computing and networking enabled modern digital communication.']
];
// Science: prompt specifies a starting point or direction, ordered stages, explanation.
BANK.science['5-6'] = [
['Water cycle — start with liquid water warmed at Earth’s surface','Evaporation|Condensation into cloud droplets|Precipitation|Collection in bodies of water','Water changes state and moves through the environment. This is one possible path through the cycle.'],
['Butterfly life cycle — start with an egg','Egg|Caterpillar (larva)|Chrysalis (pupa)|Adult butterfly','Complete metamorphosis includes a larval and pupal stage.'],
['Frog development — start with a fertilized egg','Egg|Tadpole|Froglet with shrinking tail|Adult frog','Most frogs undergo aquatic larval development and metamorphosis.'],
['A flowering bean plant — start with a seed','Seed germinates|Seedling grows|Mature plant flowers|Fertilized flower develops a seed-bearing pod','Flowering plants reproduce by making seeds after successful fertilization.'],
['A simple food chain — follow the transfer of energy','Grass|Grasshopper|Frog|Hawk','Energy moves from producers to consumers as organisms eat other organisms. This is an example chain.'],
['Making sedimentary rock — start with exposed rock','Weathering breaks rock into particles|Erosion transports sediment|Sediment is deposited|Compaction and cementation form rock','Sediments can become sedimentary rock through lithification.'],
['Moon phases — start at new moon and follow one cycle','New moon|First quarter|Full moon|Third quarter','The illuminated portion visible from Earth changes as the Moon orbits Earth. Intermediate phases are omitted.'],
['Solar energy reaching a leaf — follow the path','Sun emits light|Light travels through space|Light reaches the leaf|Chlorophyll absorbs some light','Light energy absorbed by pigments helps power photosynthesis.'],
['Heating ice in a pot — follow increasing temperature at ordinary pressure','Solid ice warms|Ice melts|Liquid water warms|Water boils','At ordinary atmospheric pressure, melting occurs near 0°C and boiling near 100°C.'],
['A sound reaching your ear — start at the source','Object vibrates|Pressure waves travel through air|Waves reach the ear|Eardrum vibrates','Sound is a mechanical wave; it requires a medium.'],
['Growing levels of organization in an animal — smallest to largest','Cell|Tissue|Organ|Organ system','Cells form tissues; multiple tissues form organs, and organs work in systems.'],
['A flashlight with a working circuit — follow the energy pathway','Chemical energy stored in battery|Closed circuit allows current|Electrical energy transferred to light source|Light and thermal energy emitted','The battery supplies energy to a closed circuit, and the light source transforms energy.']
];
BANK.science['7-8'] = [
['Mitosis — from early chromosome condensation to new nuclei','Prophase|Metaphase|Anaphase|Telophase','Chromosomes condense, line up, separate, and are enclosed in new nuclei. Prometaphase is grouped with prophase here.'],
['Cell cycle — start in G1','G1: cell grows|S: DNA is copied|G2: preparation for division|M: mitosis and cytokinesis','DNA replication happens during S phase before chromosome separation.'],
['One path through the digestive tract — follow swallowed food','Mouth|Esophagus|Stomach|Small intestine','Food moves from mouth through esophagus into stomach and then small intestine. Other structures are omitted.'],
['Circulation — follow blood starting in the right ventricle','Right ventricle|Lungs|Left atrium|Left ventricle','Blood travels to the lungs for gas exchange and returns to the left side of the heart.'],
['A simple controlled experiment — after the question is chosen','Form a testable hypothesis|Plan the controlled procedure|Collect measurements|Analyze results','This is one useful experimental workflow; real scientific investigations may revisit steps.'],
['Rock cycle pathway — begin with molten rock that reaches the surface','Lava cools and solidifies|Igneous rock weathers into sediment|Sediment is deposited and lithified|Sedimentary rock undergoes metamorphism','One possible rock-cycle pathway transforms material through cooling, weathering, lithification and heat/pressure.'],
['Ecological organization — from one individual to broader groups','Organism|Population|Community|Ecosystem','A population is one species in an area; a community includes interacting populations; an ecosystem includes nonliving components.'],
['A simple reflex — follow the signal from a hot surface','Skin sensory receptor detects stimulus|Sensory neuron transmits signal|Spinal cord processes signal|Motor neuron activates muscle','A withdrawal reflex can be coordinated by the spinal cord before conscious awareness.'],
['Atmospheric layers — starting at Earth’s surface','Troposphere|Stratosphere|Mesosphere|Thermosphere','These are the first four major thermal layers from the surface upward.'],
['Primary ecological succession — start on newly exposed bare rock','Bare rock exposed|Pioneer organisms colonize|Soil accumulates|Larger plants become established','Primary succession starts where developed soil is absent; the exact species vary by environment.'],
['A star like the Sun — from formation to later life','Gas and dust cloud collapses|Protostar forms|Main-sequence star fuses hydrogen|Red giant develops','Sun-like stars spend most of their lifetime fusing hydrogen in their cores.'],
['Earthquake detection — from rupture to measurement','Fault slips|Seismic waves travel|Ground moves at a station|Seismometer records motion','Seismic instruments detect ground motion caused by traveling waves.']
];
BANK.science['9-12'] = [
['Gene expression in a eukaryotic cell — protein-coding nuclear gene','DNA is transcribed into pre-mRNA|Pre-mRNA is processed|Mature mRNA reaches cytoplasm|Ribosome translates mRNA','Transcription, RNA processing and translation connect DNA sequence to protein production. Some processing occurs during transcription.'],
['DNA replication at one fork — follow a newly made DNA fragment on the lagging strand','Helicase separates template strands|Primase makes an RNA primer|DNA polymerase extends the primer|DNA ligase seals the remaining nick after primer replacement','Lagging-strand DNA is synthesized in fragments; primer removal and replacement precede final ligation.'],
['Meiosis I — follow homologous chromosomes','Homologs pair during prophase I|Homolog pairs align at the metaphase plate|Homologous chromosomes separate|Two haploid nuclei form','Meiosis I separates homologous chromosomes, not sister chromatids.'],
['Aerobic cellular respiration — follow carbon from glucose toward CO₂','Glycolysis forms pyruvate|Pyruvate oxidation forms acetyl-CoA|Acetyl-CoA enters citric acid cycle|Carbon atoms are released as CO₂ during cycle reactions','These stages oxidize glucose-derived carbon. Some CO₂ is also released during pyruvate oxidation.'],
['A nerve impulse at a chemical synapse — from presynaptic arrival','Action potential reaches terminal|Voltage-gated calcium channels open|Vesicles release neurotransmitter|Neurotransmitter binds postsynaptic receptors','Calcium entry triggers vesicle fusion and transmitter release.'],
['PCR — one amplification cycle beginning with double-stranded DNA','Denaturation separates strands|Annealing binds primers|Extension synthesizes DNA|New double-stranded products are available','Temperature cycling enables selective DNA amplification.'],
['An idealized acid–base titration — start after the burette and analyte are prepared','Read initial burette volume|Add titrant while mixing|Detect endpoint and stop adding titrant|Read final burette volume','Titration estimates an unknown concentration from a known reagent and reaction stoichiometry.'],
['A positive-feedback clotting example — start with a damaged vessel','Vessel injury exposes underlying material|Platelets adhere and activate|Activated platelets recruit additional platelets|Platelet plug grows','Platelet recruitment amplifies the initial response; coagulation also stabilizes the clot.'],
['A basic stellar life cycle for a Sun-like star — after main sequence','Red giant|Outer layers expelled as planetary nebula|White dwarf remains|White dwarf gradually cools','A Sun-like star does not end as a core-collapse supernova.'],
['Light reactions of photosynthesis — follow electrons in linear flow','Photosystem II absorbs light and receives electrons from water|Electrons pass through intermediate transport carriers|Photosystem I re-energizes electrons|NADP+ is reduced to NADPH','Linear electron flow moves electrons from water to NADP+, while the proton gradient helps drive ATP production.'],
['A simplified gel electrophoresis workflow — begin with prepared samples','Load DNA into wells|Apply electric field|DNA fragments migrate through gel|Visualize separated bands','Negatively charged DNA migrates toward the positive electrode; shorter fragments generally travel farther under typical conditions.'],
['Natural selection over generations — start with heritable variation','Individuals differ in heritable traits|Environment favors some traits over others|Individuals differ in reproductive success|Trait frequencies shift across generations','Selection acts on variation through differences in reproductive success; populations evolve over generations.']
];

/* Batch 2: vocabulary matching; geography choices; simulated graph data. */
BANK.vocabulary = {
 "5-6": [
  [
   "Word relationships",
   [
    [
     "synonym",
     "word with a similar meaning"
    ],
    [
     "antonym",
     "word with an opposite meaning"
    ],
    [
     "homophone",
     "word that sounds like another word"
    ],
    [
     "prefix",
     "word part added at the beginning"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Reading vocabulary",
   [
    [
     "plot",
     "sequence of events in a story"
    ],
    [
     "setting",
     "time and place of a story"
    ],
    [
     "character",
     "person or being in a story"
    ],
    [
     "theme",
     "central message of a story"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Earth science",
   [
    [
     "erosion",
     "movement of weathered material"
    ],
    [
     "weathering",
     "breakdown of rock"
    ],
    [
     "deposition",
     "settling of transported material"
    ],
    [
     "sediment",
     "loose pieces of rock or soil"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Life science",
   [
    [
     "producer",
     "organism that makes its own food"
    ],
    [
     "consumer",
     "organism that obtains energy by eating other organisms"
    ],
    [
     "decomposer",
     "organism that breaks down dead material"
    ],
    [
     "habitat",
     "place where an organism lives"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Mathematics",
   [
    [
     "numerator",
     "top number of a fraction"
    ],
    [
     "denominator",
     "bottom number of a fraction"
    ],
    [
     "quotient",
     "result of division"
    ],
    [
     "product",
     "result of multiplication"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Geography",
   [
    [
     "equator",
     "imaginary line at zero degrees latitude"
    ],
    [
     "continent",
     "one of Earth’s major land divisions"
    ],
    [
     "island",
     "land surrounded by water"
    ],
    [
     "peninsula",
     "land almost surrounded by water"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Writing",
   [
    [
     "claim",
     "statement that can be supported"
    ],
    [
     "evidence",
     "information used to support a statement"
    ],
    [
     "transition",
     "word or phrase connecting ideas"
    ],
    [
     "conclusion",
     "ending that brings ideas together"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Weather",
   [
    [
     "precipitation",
     "water falling from clouds"
    ],
    [
     "humidity",
     "amount of water vapor in air"
    ],
    [
     "temperature",
     "measure of how hot or cold something is"
    ],
    [
     "wind",
     "movement of air"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Government",
   [
    [
     "law",
     "rule established by a government"
    ],
    [
     "citizen",
     "legal member of a country"
    ],
    [
     "election",
     "process of choosing officials by voting"
    ],
    [
     "constitution",
     "basic framework of a government"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Word parts",
   [
    [
     "re-",
     "again"
    ],
    [
     "pre-",
     "before"
    ],
    [
     "un-",
     "not"
    ],
    [
     "-less",
     "without"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Digital literacy",
   [
    [
     "browser",
     "program used to view websites"
    ],
    [
     "folder",
     "container for organizing files"
    ],
    [
     "password",
     "secret used to access an account"
    ],
    [
     "download",
     "transfer a file to your device"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Measurement",
   [
    [
     "mass",
     "amount of matter in an object"
    ],
    [
     "volume",
     "amount of space something occupies"
    ],
    [
     "length",
     "distance from one end to another"
    ],
    [
     "area",
     "measure of a two-dimensional surface"
    ]
   ],
   "Review the matched terms and definitions."
  ]
 ],
 "7-8": [
  [
   "Argument writing",
   [
    [
     "counterclaim",
     "opposing position"
    ],
    [
     "rebuttal",
     "response to an opposing argument"
    ],
    [
     "reasoning",
     "explanation connecting evidence to a claim"
    ],
    [
     "citation",
     "identification of an information source"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Figurative language",
   [
    [
     "simile",
     "comparison using like or as"
    ],
    [
     "metaphor",
     "direct nonliteral comparison"
    ],
    [
     "hyperbole",
     "deliberate exaggeration"
    ],
    [
     "personification",
     "human qualities given to nonhuman things"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Cell biology",
   [
    [
     "nucleus",
     "organelle containing most DNA in a eukaryotic cell"
    ],
    [
     "ribosome",
     "structure that builds proteins"
    ],
    [
     "mitochondrion",
     "organelle that produces much of a cell’s ATP"
    ],
    [
     "cell membrane",
     "selective boundary of a cell"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Chemistry",
   [
    [
     "element",
     "substance made of one kind of atom"
    ],
    [
     "compound",
     "substance with chemically bonded elements in fixed proportions"
    ],
    [
     "mixture",
     "physical combination of substances"
    ],
    [
     "atom",
     "smallest unit retaining an element’s chemical identity"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Algebra",
   [
    [
     "coefficient",
     "number multiplying a variable"
    ],
    [
     "constant",
     "fixed value"
    ],
    [
     "variable",
     "symbol representing a value"
    ],
    [
     "expression",
     "mathematical phrase without an equality requirement"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Historical sources",
   [
    [
     "primary source",
     "evidence from the period or event being studied"
    ],
    [
     "secondary source",
     "later interpretation of primary evidence"
    ],
    [
     "chronology",
     "arrangement by time"
    ],
    [
     "bias",
     "tendency favoring a particular viewpoint"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Economics",
   [
    [
     "scarcity",
     "limited resources relative to wants"
    ],
    [
     "opportunity cost",
     "value of the next-best alternative forgone"
    ],
    [
     "supply",
     "quantity sellers offer at given prices"
    ],
    [
     "demand",
     "quantity buyers are willing and able to buy at given prices"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Scientific investigation",
   [
    [
     "hypothesis",
     "testable proposed explanation"
    ],
    [
     "independent variable",
     "factor deliberately changed in an experiment"
    ],
    [
     "dependent variable",
     "measured response"
    ],
    [
     "controlled variable",
     "factor kept constant"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Word roots",
   [
    [
     "bio",
     "life"
    ],
    [
     "geo",
     "earth"
    ],
    [
     "therm",
     "heat"
    ],
    [
     "phon",
     "sound"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Civics",
   [
    [
     "legislative",
     "branch that makes laws"
    ],
    [
     "executive",
     "branch that carries out laws"
    ],
    [
     "judicial",
     "branch that interprets laws"
    ],
    [
     "federalism",
     "division of power between national and regional governments"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Geometry",
   [
    [
     "congruent",
     "same shape and size"
    ],
    [
     "similar",
     "same shape with proportional side lengths"
    ],
    [
     "parallel",
     "coplanar lines that never intersect"
    ],
    [
     "perpendicular",
     "lines intersecting at a right angle"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Media literacy",
   [
    [
     "verification",
     "checking accuracy against evidence"
    ],
    [
     "corroboration",
     "confirmation by additional evidence"
    ],
    [
     "misinformation",
     "false or inaccurate information regardless of intent"
    ],
    [
     "disinformation",
     "false information deliberately spread to deceive"
    ]
   ],
   "Review the matched terms and definitions."
  ]
 ],
 "9-12": [
  [
   "Rhetoric",
   [
    [
     "ethos",
     "appeal based on credibility"
    ],
    [
     "pathos",
     "appeal to emotion"
    ],
    [
     "logos",
     "appeal to reasoning"
    ],
    [
     "kairos",
     "appropriateness of timing and context"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Literary analysis",
   [
    [
     "motif",
     "recurring meaningful element"
    ],
    [
     "allusion",
     "indirect reference to another work or event"
    ],
    [
     "foreshadowing",
     "hint of a later event"
    ],
    [
     "dramatic irony",
     "audience knows something a character does not"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Genetics",
   [
    [
     "genotype",
     "genetic makeup at one or more loci"
    ],
    [
     "phenotype",
     "observable characteristics"
    ],
    [
     "allele",
     "variant of a gene"
    ],
    [
     "heterozygous",
     "having two different alleles at a locus"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Chemistry",
   [
    [
     "oxidation",
     "loss of electrons"
    ],
    [
     "reduction",
     "gain of electrons"
    ],
    [
     "catalyst",
     "substance that increases reaction rate without net consumption"
    ],
    [
     "equilibrium",
     "state with equal forward and reverse reaction rates"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Physics",
   [
    [
     "momentum",
     "mass multiplied by velocity"
    ],
    [
     "impulse",
     "change in momentum"
    ],
    [
     "power",
     "rate of energy transfer"
    ],
    [
     "acceleration",
     "rate of change of velocity"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Statistics",
   [
    [
     "median",
     "middle value in ordered data"
    ],
    [
     "mean",
     "arithmetic average"
    ],
    [
     "range",
     "difference between maximum and minimum"
    ],
    [
     "standard deviation",
     "measure of spread about the mean"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Economics",
   [
    [
     "inflation",
     "general increase in price level"
    ],
    [
     "recession",
     "broad decline in economic activity"
    ],
    [
     "monopoly",
     "market with a single seller"
    ],
    [
     "externality",
     "effect on a third party not reflected in a transaction price"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Government",
   [
    [
     "judicial review",
     "power to assess constitutionality"
    ],
    [
     "separation of powers",
     "allocation of governmental duties among branches"
    ],
    [
     "popular sovereignty",
     "principle that governmental authority comes from the people"
    ],
    [
     "due process",
     "required fair legal procedures and protections"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Research literacy",
   [
    [
     "replication",
     "repeating a study to test its findings"
    ],
    [
     "confounding variable",
     "factor associated with an explanatory variable and outcome that can distort inference"
    ],
    [
     "peer review",
     "evaluation by qualified researchers"
    ],
    [
     "correlation",
     "statistical association between variables"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Ecology",
   [
    [
     "carrying capacity",
     "population size an environment can sustain under given conditions"
    ],
    [
     "niche",
     "role and resource use of a species"
    ],
    [
     "succession",
     "change in community composition over time"
    ],
    [
     "biodiversity",
     "variety of life"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Academic vocabulary",
   [
    [
     "synthesize",
     "combine information into a coherent whole"
    ],
    [
     "evaluate",
     "judge using criteria"
    ],
    [
     "infer",
     "draw a conclusion from evidence"
    ],
    [
     "contrast",
     "identify differences"
    ]
   ],
   "Review the matched terms and definitions."
  ],
  [
   "Computer science",
   [
    [
     "algorithm",
     "finite procedure for solving a problem"
    ],
    [
     "iteration",
     "repetition of instructions"
    ],
    [
     "abstraction",
     "representation that hides unnecessary detail"
    ],
    [
     "Boolean",
     "value that is true or false"
    ]
   ],
   "Review the matched terms and definitions."
  ]
 ]
};
BANK.geography = {
 "5-6": [
  [
   "On which continent is most of Egypt located?",
   "Africa",
   [
    "Asia",
    "Europe",
    "South America"
   ],
   "Egypt is largely south of the Mediterranean Sea.",
   "Most of Egypt is in Africa; the Sinai Peninsula is in Asia."
  ],
  [
   "Which ocean lies between North America and Europe?",
   "Atlantic",
   [
    "Pacific",
    "Indian",
    "Arctic"
   ],
   "Think of the ocean east of the contiguous United States.",
   "The Atlantic separates eastern North America from Europe."
  ],
  [
   "Which state is directly south of Washington?",
   "Oregon",
   [
    "Idaho",
    "Montana",
    "California"
   ],
   "The Columbia River forms much of their boundary.",
   "Oregon borders Washington to the south."
  ],
  [
   "Which direction is opposite northeast?",
   "Southwest",
   [
    "Northwest",
    "Southeast",
    "North"
   ],
   "Reverse both north and east.",
   "Southwest is 180 degrees from northeast."
  ],
  [
   "Which line divides Earth into northern and southern hemispheres?",
   "Equator",
   [
    "Prime meridian",
    "International Date Line",
    "Arctic Circle"
   ],
   "It circles Earth halfway between the poles.",
   "The equator is 0° latitude."
  ],
  [
   "Which country borders the contiguous United States to the north?",
   "Canada",
   [
    "Mexico",
    "Brazil",
    "Japan"
   ],
   "It is also north of Washington State.",
   "Canada shares the northern land border."
  ],
  [
   "Which landform is surrounded by water on all sides?",
   "Island",
   [
    "Peninsula",
    "Plateau",
    "Valley"
   ],
   "Unlike a peninsula, it does not have a land connection.",
   "An island is surrounded by water."
  ],
  [
   "Which continent contains Brazil?",
   "South America",
   [
    "Africa",
    "North America",
    "Europe"
   ],
   "It lies east of Peru.",
   "Brazil occupies a large part of South America."
  ],
  [
   "Which ocean borders the west coast of Washington State?",
   "Pacific",
   [
    "Atlantic",
    "Indian",
    "Southern"
   ],
   "It is the ocean between North America and Asia.",
   "Washington’s outer coastline faces the Pacific."
  ],
  [
   "On a map, what explains the meaning of symbols?",
   "Legend",
   [
    "Scale",
    "Compass rose",
    "Latitude"
   ],
   "Look for a key.",
   "A legend or key defines map symbols."
  ],
  [
   "Which feature is a low area between hills or mountains?",
   "Valley",
   [
    "Plateau",
    "Island",
    "Peak"
   ],
   "The Yakima Valley is a regional example.",
   "A valley lies between higher landforms."
  ],
  [
   "Which continent contains the South Pole?",
   "Antarctica",
   [
    "Australia",
    "Asia",
    "Africa"
   ],
   "It is Earth’s southernmost continent.",
   "The geographic South Pole is in Antarctica."
  ]
 ],
 "7-8": [
  [
   "Which mountain range divides much of western and eastern Washington?",
   "Cascade Range",
   [
    "Appalachians",
    "Sierra Nevada",
    "Ozarks"
   ],
   "Mount Rainier is part of this range.",
   "The Cascade Range crosses Washington north to south."
  ],
  [
   "Which river forms much of the Washington–Oregon border?",
   "Columbia River",
   [
    "Mississippi River",
    "Colorado River",
    "Snake River"
   ],
   "It flows to the Pacific near Astoria.",
   "The Columbia follows much of the state boundary."
  ],
  [
   "What does latitude measure?",
   "Angular distance north or south of the equator",
   [
    "Distance east or west of Greenwich",
    "Elevation above sea level",
    "Distance along a road"
   ],
   "The equator is the reference line.",
   "Latitude is measured in degrees north or south."
  ],
  [
   "What does longitude measure?",
   "Angular distance east or west of the prime meridian",
   [
    "Distance north or south of the equator",
    "Height above sea level",
    "Distance from the nearest ocean"
   ],
   "The prime meridian is the reference.",
   "Longitude is measured east or west in degrees."
  ],
  [
   "Which waterway separates much of Spain from Morocco?",
   "Strait of Gibraltar",
   [
    "Bering Strait",
    "English Channel",
    "Panama Canal"
   ],
   "It is at the western entrance of the Mediterranean.",
   "The Strait of Gibraltar connects the Atlantic and Mediterranean."
  ],
  [
   "What is the capital of Washington State?",
   "Olympia",
   [
    "Seattle",
    "Spokane",
    "Yakima"
   ],
   "The capital is near the southern end of Puget Sound.",
   "Olympia is the state capital."
  ],
  [
   "Which continent contains the Andes Mountains?",
   "South America",
   [
    "Asia",
    "Europe",
    "Africa"
   ],
   "They extend through Peru and Chile.",
   "The Andes run along western South America."
  ],
  [
   "Which map type shows elevation with contour lines?",
   "Topographic map",
   [
    "Political map",
    "Population map",
    "Road atlas"
   ],
   "Closely spaced contours indicate steep slopes.",
   "Contours connect places of equal elevation."
  ],
  [
   "Which process often creates a rain shadow?",
   "Moist air rises over mountains and loses moisture",
   [
    "Ocean water freezes at the equator",
    "Rivers flow uphill",
    "Earth stops rotating"
   ],
   "Compare windward and leeward mountain slopes.",
   "Descending air on the leeward side is generally drier."
  ],
  [
   "Which country contains the cities of Tokyo and Kyoto?",
   "Japan",
   [
    "China",
    "South Korea",
    "Thailand"
   ],
   "It is an island country in East Asia.",
   "Both cities are in Japan."
  ],
  [
   "A map scale is 1 cm = 20 km. What does 3 cm represent?",
   "60 km",
   [
    "23 km",
    "6 km",
    "600 km"
   ],
   "Use the map distance times the scale.",
   "Multiply 3 by 20 to obtain 60 km."
  ],
  [
   "Which ocean is immediately north of much of Canada?",
   "Arctic",
   [
    "Indian",
    "Southern",
    "Atlantic"
   ],
   "Think of the ocean surrounding the North Pole.",
   "The Arctic Ocean lies north of the Canadian mainland and archipelago."
  ]
 ],
 "9-12": [
  [
   "Which passage connects the Mediterranean Sea and Red Sea?",
   "Suez Canal",
   [
    "Panama Canal",
    "Strait of Hormuz",
    "Bering Strait"
   ],
   "It is a human-built waterway in northeastern Egypt.",
   "The Suez Canal provides this connection through Egypt."
  ],
  [
   "Which canal connects the Atlantic and Pacific through Central America?",
   "Panama Canal",
   [
    "Suez Canal",
    "Kiel Canal",
    "Erie Canal"
   ],
   "The canal shares its name with the country.",
   "The Panama Canal crosses the Isthmus of Panama."
  ],
  [
   "What is a major limitation of the Mercator projection?",
   "Area distortion increases toward the poles",
   [
    "It cannot show longitude",
    "It removes the equator",
    "It always preserves true area"
   ],
   "Compare Greenland with Africa.",
   "Mercator preserves local angles but distorts area, especially at high latitudes."
  ],
  [
   "Which factor most directly explains the dry interior east of the Cascades?",
   "Orographic rain shadow",
   [
    "Polar night",
    "Tidal range",
    "Ocean salinity"
   ],
   "Consider prevailing winds and mountain barriers.",
   "Moist air loses precipitation as it rises over mountains; descending air is drier."
  ],
  [
   "What is population density?",
   "Population divided by land area",
   [
    "Land area divided by population",
    "Births minus deaths",
    "Total population growth"
   ],
   "People per square kilometer is a common unit.",
   "Density measures how many people occupy a unit of area."
  ],
  [
   "Which coordinate is farthest north?",
   "65° N, 20° E",
   [
    "25° N, 80° W",
    "10° S, 20° E",
    "45° N, 100° W"
   ],
   "Compare latitudes, not longitudes.",
   "65° N is the highest northern latitude listed."
  ],
  [
   "Which plate boundary is characteristic of the Cascadia subduction zone?",
   "Convergent",
   [
    "Divergent",
    "Transform",
    "No plate boundary"
   ],
   "One plate moves beneath another.",
   "The Juan de Fuca plate descends beneath North America."
  ],
  [
   "What do closely spaced contour lines indicate?",
   "Steeper slope",
   [
    "Lower latitude",
    "Flat terrain",
    "Higher population density"
   ],
   "Compare vertical change per horizontal distance.",
   "Elevation changes more rapidly over a short horizontal distance."
  ],
  [
   "Which geographic term describes movement from rural areas into cities?",
   "Rural-to-urban migration",
   [
    "Deforestation",
    "Suburbanization",
    "Desertification"
   ],
   "Focus on the direction of population movement.",
   "Rural-to-urban migration moves people from rural settlements to urban areas."
  ],
  [
   "Which term describes a city and surrounding communities linked by commuting and economic activity?",
   "Metropolitan area",
   [
    "Watershed",
    "Biome",
    "Tectonic plate"
   ],
   "Think beyond a city’s administrative boundary.",
   "Metropolitan areas include economically connected urban and surrounding communities."
  ],
  [
   "What is a watershed?",
   "Land area draining to a common outlet",
   [
    "Area with identical annual rainfall",
    "A line connecting equal temperatures",
    "A region without rivers"
   ],
   "Follow surface water downhill.",
   "Water in a watershed drains toward a common outlet."
  ],
  [
   "Which strait separates Alaska from eastern Russia?",
   "Bering Strait",
   [
    "Strait of Gibraltar",
    "Bosporus",
    "Strait of Malacca"
   ],
   "It connects the Pacific and Arctic regions.",
   "The Bering Strait lies between Alaska and Russia."
  ]
 ]
};
BANK.graph = {
 "5-6": [
  [
   "Which day has the most books read?",
   "Tue",
   [
    "Mon",
    "Wed",
    "Thu"
   ],
   "Find the tallest bar.",
   {
    "type": "bar",
    "title": "Books read",
    "labels": [
     "Mon",
     "Tue",
     "Wed",
     "Thu"
    ],
    "values": [
     2,
     5,
     3,
     4
    ],
    "unit": "Books"
   },
   "Tuesday has the tallest bar, at 5 books."
  ],
  [
   "How many more bean seedlings than lettuce seedlings?",
   "6",
   [
    "4",
    "8",
    "10"
   ],
   "Subtract the two bar heights.",
   {
    "type": "bar",
    "title": "Garden seedlings",
    "labels": [
     "Beans",
     "Peas",
     "Corn",
     "Lettuce"
    ],
    "values": [
     8,
     4,
     6,
     2
    ],
    "unit": "Seedlings"
   },
   "8 − 2 = 6."
  ],
  [
   "When was the temperature highest?",
   "3 pm",
   [
    "1 pm",
    "2 pm",
    "4 pm"
   ],
   "Find the highest point.",
   {
    "type": "line",
    "title": "Afternoon temperature",
    "labels": [
     "1 pm",
     "2 pm",
     "3 pm",
     "4 pm"
    ],
    "values": [
     18,
     20,
     23,
     21
    ],
    "unit": "°C"
   },
   "23°C at 3 pm is the highest point."
  ],
  [
   "How many votes were cast in total?",
   "25",
   [
    "21",
    "24",
    "26"
   ],
   "Add all four bars.",
   {
    "type": "bar",
    "title": "Class votes",
    "labels": [
     "Art",
     "Music",
     "PE",
     "Science"
    ],
    "values": [
     7,
     5,
     9,
     4
    ],
    "unit": "Votes"
   },
   "7 + 5 + 9 + 4 = 25."
  ],
  [
   "How much did the plant grow from week 1 to week 4?",
   "9 cm",
   [
    "12 cm",
    "8 cm",
    "15 cm"
   ],
   "Subtract the first height from the last.",
   {
    "type": "line",
    "title": "Plant height",
    "labels": [
     "Week 1",
     "Week 2",
     "Week 3",
     "Week 4"
    ],
    "values": [
     3,
     5,
     8,
     12
    ],
    "unit": "cm"
   },
   "12 − 3 = 9 cm."
  ],
  [
   "Which category has exactly twice as many items as glass?",
   "Cans",
   [
    "Paper",
    "Glass",
    "Plastic"
   ],
   "Double the glass value.",
   {
    "type": "bar",
    "title": "Recycling collection",
    "labels": [
     "Paper",
     "Cans",
     "Glass",
     "Plastic"
    ],
    "values": [
     12,
     8,
     4,
     10
    ],
    "unit": "Items"
   },
   "2 × 4 = 8."
  ],
  [
   "How far had the walker traveled at 10 minutes?",
   "600 m",
   [
    "300 m",
    "900 m",
    "100 m"
   ],
   "Read the point above 10 min.",
   {
    "type": "line",
    "title": "Walking distance",
    "labels": [
     "0 min",
     "5 min",
     "10 min",
     "15 min"
    ],
    "values": [
     0,
     300,
     600,
     900
    ],
    "unit": "m"
   },
   "The point at 10 minutes is 600 m."
  ],
  [
   "Which category has the fewest checkouts?",
   "History",
   [
    "Fiction",
    "Comics",
    "Science"
   ],
   "Find the shortest bar.",
   {
    "type": "bar",
    "title": "Library checkouts",
    "labels": [
     "Fiction",
     "Comics",
     "History",
     "Science"
    ],
    "values": [
     14,
     18,
     6,
     10
    ],
    "unit": "Books"
   },
   "History has the shortest bar, at 6."
  ],
  [
   "What is happening to the amount of water?",
   "It decreases steadily",
   [
    "It increases steadily",
    "It stays the same",
    "It increases then decreases"
   ],
   "Follow the line from left to right.",
   {
    "type": "line",
    "title": "Water in a tank",
    "labels": [
     "0 min",
     "1 min",
     "2 min",
     "3 min"
    ],
    "values": [
     20,
     16,
     12,
     8
    ],
    "unit": "L"
   },
   "The amount drops by 4 L each minute."
  ],
  [
   "How many minutes were practiced on Monday and Wednesday combined?",
   "25",
   [
    "20",
    "30",
    "35"
   ],
   "Add the Monday and Wednesday values.",
   {
    "type": "bar",
    "title": "Practice minutes",
    "labels": [
     "Mon",
     "Tue",
     "Wed",
     "Thu"
    ],
    "values": [
     15,
     20,
     10,
     25
    ],
    "unit": "Minutes"
   },
   "15 + 10 = 25."
  ],
  [
   "Which two categories have equal counts?",
   "Crow and Jay",
   [
    "Robin and Crow",
    "Robin and Sparrow",
    "Sparrow and Jay"
   ],
   "Find bars with equal heights.",
   {
    "type": "bar",
    "title": "Bird sightings",
    "labels": [
     "Robin",
     "Crow",
     "Sparrow",
     "Jay"
    ],
    "values": [
     6,
     3,
     9,
     3
    ],
    "unit": "Birds"
   },
   "Both Crow and Jay have 3 sightings."
  ],
  [
   "How many pages were added between day 2 and day 3?",
   "10",
   [
    "20",
    "30",
    "40"
   ],
   "Compare the two adjacent points.",
   {
    "type": "line",
    "title": "Pages finished",
    "labels": [
     "Day 1",
     "Day 2",
     "Day 3",
     "Day 4"
    ],
    "values": [
     10,
     20,
     30,
     40
    ],
    "unit": "Pages"
   },
   "30 − 20 = 10 pages."
  ]
 ],
 "7-8": [
  [
   "During which interval did temperature decrease the most?",
   "0–2 min",
   [
    "2–4 min",
    "4–6 min",
    "All equal"
   ],
   "Compare the difference between each pair of points.",
   {
    "type": "line",
    "title": "Cooling water",
    "labels": [
     "0 min",
     "2 min",
     "4 min",
     "6 min"
    ],
    "values": [
     80,
     62,
     50,
     42
    ],
    "unit": "°C"
   },
   "The drops are 18, 12 and 8°C."
  ],
  [
   "What percentage selected bike?",
   "10%",
   [
    "4%",
    "20%",
    "25%"
   ],
   "Divide bike responses by the total.",
   {
    "type": "bar",
    "title": "Survey responses",
    "labels": [
     "Bus",
     "Walk",
     "Car",
     "Bike"
    ],
    "values": [
     12,
     8,
     16,
     4
    ],
    "unit": "Students"
   },
   "4 out of 40 is 10%."
  ],
  [
   "What is the average speed?",
   "45 km/h",
   [
    "90 km/h",
    "135 km/h",
    "30 km/h"
   ],
   "Divide total distance by total time.",
   {
    "type": "line",
    "title": "Distance traveled",
    "labels": [
     "0 h",
     "1 h",
     "2 h",
     "3 h"
    ],
    "values": [
     0,
     45,
     90,
     135
    ],
    "unit": "km"
   },
   "135 km ÷ 3 h = 45 km/h."
  ],
  [
   "What is the mean of these four scores?",
   "85",
   [
    "84",
    "86",
    "88"
   ],
   "Add and divide by four.",
   {
    "type": "bar",
    "title": "Test scores",
    "labels": [
     "A",
     "B",
     "C",
     "D"
    ],
    "values": [
     72,
     84,
     96,
     88
    ],
    "unit": "Points"
   },
   "(72 + 84 + 96 + 88) ÷ 4 = 85."
  ],
  [
   "If the same rate continues, what is the charge at 4 h?",
   "20%",
   [
    "0%",
    "30%",
    "60%"
   ],
   "Extend the constant change by one hour.",
   {
    "type": "line",
    "title": "Battery charge",
    "labels": [
     "0 h",
     "1 h",
     "2 h",
     "3 h"
    ],
    "values": [
     100,
     80,
     60,
     40
    ],
    "unit": "%"
   },
   "The charge drops 20 percentage points per hour."
  ],
  [
   "What is the range?",
   "12 cm",
   [
    "9 cm",
    "15 cm",
    "30 cm"
   ],
   "Maximum minus minimum.",
   {
    "type": "bar",
    "title": "Plant heights",
    "labels": [
     "A",
     "B",
     "C",
     "D"
    ],
    "values": [
     12,
     18,
     9,
     21
    ],
    "unit": "cm"
   },
   "21 − 9 = 12 cm."
  ],
  [
   "Which statement describes the graph?",
   "Balance increases by $10 per week",
   [
    "Balance doubles every week",
    "Balance increases by $20 per week",
    "Balance is constant"
   ],
   "Compare consecutive values.",
   {
    "type": "line",
    "title": "Savings balance",
    "labels": [
     "Week 0",
     "Week 1",
     "Week 2",
     "Week 3"
    ],
    "values": [
     20,
     30,
     40,
     50
    ],
    "unit": "$"
   },
   "Each adjacent difference is $10."
  ],
  [
   "Which group has 40% of all germinated seeds?",
   "C",
   [
    "A",
    "B",
    "D"
   ],
   "Find 40% of the total 50.",
   {
    "type": "bar",
    "title": "Seed germination",
    "labels": [
     "A",
     "B",
     "C",
     "D"
    ],
    "values": [
     15,
     10,
     20,
     5
    ],
    "unit": "Seeds"
   },
   "20 out of 50 = 40%."
  ],
  [
   "During which hour did the most rain fall?",
   "1–2 h",
   [
    "0–1 h",
    "2–3 h",
    "All equal"
   ],
   "Subtract consecutive cumulative totals.",
   {
    "type": "line",
    "title": "Hourly rainfall total",
    "labels": [
     "0 h",
     "1 h",
     "2 h",
     "3 h"
    ],
    "values": [
     0,
     2,
     8,
     9
    ],
    "unit": "mm"
   },
   "Cumulative rainfall rose by 6 mm from hour 1 to 2."
  ],
  [
   "Which score is the mode?",
   "3",
   [
    "1",
    "2",
    "4"
   ],
   "Find the score with the greatest frequency.",
   {
    "type": "bar",
    "title": "Quiz frequencies",
    "labels": [
     "1",
     "2",
     "3",
     "4"
    ],
    "values": [
     2,
     6,
     9,
     3
    ],
    "unit": "Students"
   },
   "Score 3 occurs 9 times, more than any other."
  ],
  [
   "When did the water level stay constant?",
   "1–2 min",
   [
    "0–1 min",
    "2–3 min",
    "0–3 min"
   ],
   "Look for the horizontal segment.",
   {
    "type": "line",
    "title": "Water level",
    "labels": [
     "0 min",
     "1 min",
     "2 min",
     "3 min"
    ],
    "values": [
     5,
     10,
     10,
     15
    ],
    "unit": "cm"
   },
   "The two middle points are both 10 cm."
  ],
  [
   "How many percent greater is B than A?",
   "50%",
   [
    "15%",
    "33⅓%",
    "150%"
   ],
   "Divide the increase by the original value.",
   {
    "type": "bar",
    "title": "Experiment results",
    "labels": [
     "A",
     "B",
     "C",
     "D"
    ],
    "values": [
     30,
     45,
     60,
     75
    ],
    "unit": "g"
   },
   "(45 − 30) ÷ 30 = 0.5 = 50%."
  ]
 ],
 "9-12": [
  [
   "What is the slope?",
   "3 m/s",
   [
    "6 m/s",
    "4 m/s",
    "22 m/s"
   ],
   "Use change in position divided by change in time.",
   {
    "type": "line",
    "title": "Position vs. time",
    "labels": [
     "0 s",
     "2 s",
     "4 s",
     "6 s"
    ],
    "values": [
     4,
     10,
     16,
     22
    ],
    "unit": "m"
   },
   "(22 − 4) ÷ 6 = 3 m/s."
  ],
  [
   "What constant growth factor fits the plotted values?",
   "1.5",
   [
    "1.25",
    "2",
    "50"
   ],
   "Divide a value by the preceding value.",
   {
    "type": "line",
    "title": "Population model",
    "labels": [
     "0",
     "1",
     "2",
     "3"
    ],
    "values": [
     100,
     150,
     225,
     337.5
    ],
    "unit": "Individuals"
   },
   "Every successive value is 1.5 times the previous value."
  ],
  [
   "Which conclusion is justified by the displayed means alone?",
   "B has the highest observed mean",
   [
    "B is statistically significant",
    "B always works best",
    "Treatment caused every difference"
   ],
   "No sample sizes or uncertainty intervals are shown.",
   {
    "type": "bar",
    "title": "Treatment group means",
    "labels": [
     "Control",
     "A",
     "B",
     "C"
    ],
    "values": [
     50,
     55,
     70,
     65
    ],
    "unit": "Units"
   },
   "Means alone do not establish statistical significance or causality."
  ],
  [
   "What is the acceleration?",
   "3 m/s²",
   [
    "2 m/s²",
    "9 m/s²",
    "11 m/s²"
   ],
   "Slope of a velocity–time graph is acceleration.",
   {
    "type": "line",
    "title": "Velocity vs. time",
    "labels": [
     "0 s",
     "1 s",
     "2 s",
     "3 s"
    ],
    "values": [
     2,
     5,
     8,
     11
    ],
    "unit": "m/s"
   },
   "Velocity changes by 9 m/s in 3 s."
  ],
  [
   "What is the half-life?",
   "2 h",
   [
    "4 h",
    "6 h",
    "1 h"
   ],
   "Find the time for 80 to become 40.",
   {
    "type": "line",
    "title": "Radioactive decay model",
    "labels": [
     "0 h",
     "2 h",
     "4 h",
     "6 h"
    ],
    "values": [
     80,
     40,
     20,
     10
    ],
    "unit": "mg"
   },
   "The amount halves every two hours."
  ],
  [
   "What is the weighted mean of the ten observations?",
   "2.7",
   [
    "2.5",
    "3",
    "10"
   ],
   "Multiply each value by its frequency before averaging.",
   {
    "type": "bar",
    "title": "Frequency distribution",
    "labels": [
     "1",
     "2",
     "3",
     "4"
    ],
    "values": [
     1,
     3,
     4,
     2
    ],
    "unit": "Frequency"
   },
   "(1×1 + 2×3 + 3×4 + 4×2) ÷ 10 = 2.7."
  ],
  [
   "What is the average rate of change from 4 to 6 seconds?",
   "−3 m/s",
   [
    "3 m/s",
    "−6 m/s",
    "0 m/s"
   ],
   "Use signed change in distance from origin.",
   {
    "type": "line",
    "title": "Distance from origin",
    "labels": [
     "0 s",
     "2 s",
     "4 s",
     "6 s"
    ],
    "values": [
     0,
     8,
     8,
     2
    ],
    "unit": "m"
   },
   "(2 − 8) ÷ (6 − 4) = −3 m/s."
  ],
  [
   "A has 20 students and B has 30. Which has the higher participation rate?",
   "Class A",
   [
    "Class B",
    "Equal rates",
    "Cannot compute"
   ],
   "Normalize counts by class size.",
   {
    "type": "bar",
    "title": "Two classes: participation",
    "labels": [
     "Class A",
     "Class B"
    ],
    "values": [
     18,
     24
    ],
    "unit": "Students"
   },
   "A: 18/20 = 90%; B: 24/30 = 80%."
  ],
  [
   "Which function fits all plotted points?",
   "y = x²",
   [
    "y = 3x",
    "y = 2x + 1",
    "y = 2ˣ"
   ],
   "Check every point, not just the endpoints.",
   {
    "type": "line",
    "title": "Quadratic model",
    "labels": [
     "0",
     "1",
     "2",
     "3"
    ],
    "values": [
     0,
     1,
     4,
     9
    ],
    "unit": "y"
   },
   "The plotted y values are the squares of x."
  ],
  [
   "What is the median absolute percent error?",
   "5%",
   [
    "4%",
    "6%",
    "8%"
   ],
   "Sort the values first.",
   {
    "type": "bar",
    "title": "Experimental error magnitude",
    "labels": [
     "Trial 1",
     "Trial 2",
     "Trial 3",
     "Trial 4"
    ],
    "values": [
     2,
     6,
     4,
     8
    ],
    "unit": "%"
   },
   "Order 2, 4, 6, 8; average the middle two to get 5%."
  ],
  [
   "Which annual growth rate is represented?",
   "10%",
   [
    "11%",
    "33.1%",
    "1%"
   ],
   "Divide consecutive values and subtract 1.",
   {
    "type": "line",
    "title": "Savings growth model",
    "labels": [
     "Year 0",
     "Year 1",
     "Year 2",
     "Year 3"
    ],
    "values": [
     100,
     110,
     121,
     133.1
    ],
    "unit": "$"
   },
   "Each value is multiplied by 1.10."
  ],
  [
   "Which statement best fits the displayed data?",
   "Cooling slows over time",
   [
    "Cooling has constant slope",
    "Temperature rises over time",
    "Cooling stops after 5 min"
   ],
   "Compare successive changes over equal times.",
   {
    "type": "line",
    "title": "Temperature change",
    "labels": [
     "0 min",
     "5 min",
     "10 min",
     "15 min"
    ],
    "values": [
     90,
     65,
     50,
     40
    ],
    "unit": "°C"
   },
   "The decreases over equal intervals are 25, 15, and 10°C."
  ]
 ]
};

// Batch 3: paragraph
BANK.paragraph = {
  "5-6": [
    [
      "Build a coherent paragraph: Planting a seed",
      "First, fill a small pot with soil.|Next, make a shallow hole in the soil.|Then, place the seed in that hole and cover it.|Finally, water the newly planted seed.",
      "Sequence words and references to the hole establish the order."
    ],
    [
      "Build a coherent paragraph: A missing library book",
      "Mia noticed that her library book was missing.|She searched her backpack but did not find it.|Next, she checked the desk where she had read it.|There she found the book and returned it to the library.",
      "The search begins with a problem and ends with its solution."
    ],
    [
      "Build a coherent paragraph: Making a poster",
      "First, choose a topic for the poster.|Next, sketch a layout for that topic.|Then, add the title and illustrations to your layout.|Finally, check that the finished poster is readable.",
      "The layout depends on the topic, and the final check follows assembly."
    ],
    [
      "Build a coherent paragraph: A rainy recess",
      "Dark clouds gathered just before recess.|Soon, rain began falling on the playground.|Because of the rain, the class stayed inside.|Instead of playing outside, students played board games.",
      "The weather causes a change of plans."
    ],
    [
      "Build a coherent paragraph: A helpful school garden",
      "A school garden can support student learning.|For example, students can measure the plants as they grow.|Those measurements can become data for a math graph.|In this way, gardening connects science and mathematics.",
      "The example develops the topic and the conclusion connects it back."
    ],
    [
      "Build a coherent paragraph: Preparing a sandwich",
      "First, set two slices of bread on a plate.|Next, spread your chosen filling on one slice.|Then, place the other slice on top of the filling.|Finally, cut the assembled sandwich in half.",
      "Each instruction depends on the preceding one."
    ],
    [
      "Build a coherent paragraph: A class survey",
      "Our class wanted to learn which games students enjoy.|To find out, we created a short survey.|After collecting the responses, we counted each choice.|We used those totals to make a chart.",
      "The goal leads to data collection, counting, and display."
    ],
    [
      "Build a coherent paragraph: A broken pencil",
      "Leo broke his pencil during a quiz.|He looked in his pencil case for a spare.|Finding none there, he asked the teacher for one.|With the borrowed pencil, he finished the quiz.",
      "The sentences follow the problem, attempted solution, and outcome."
    ],
    [
      "Build a coherent paragraph: A new classroom pet",
      "Our class decided to observe a snail.|First, we prepared a suitable habitat for it.|After the habitat was ready, the teacher introduced the snail.|We then began recording its movements.",
      "The habitat is prepared before the animal arrives."
    ],
    [
      "Build a coherent paragraph: Why reading helps",
      "Daily reading can build vocabulary.|For instance, a reader may encounter an unfamiliar word.|The surrounding sentences can help the reader understand that word.|Over time, these encounters can expand the reader’s vocabulary.",
      "The example explains the opening claim, and the last sentence summarizes."
    ],
    [
      "Build a coherent paragraph: A paper airplane test",
      "First, fold two paper airplanes with different wing shapes.|Next, launch each airplane from the same line.|After each launch, measure the distance it traveled.|Finally, compare the recorded distances.",
      "The measurements come from the launches and support the comparison."
    ],
    [
      "Build a coherent paragraph: A classroom cleanup",
      "At the end of art class, scraps covered the tables.|First, students collected the scraps.|Once the tables were clear, they wiped the surfaces.|After the tables dried, the class was ready to leave.",
      "The time cues and references establish the sequence."
    ]
  ],
  "7-8": [
    [
      "Build a coherent paragraph: A claim about sleep",
      "A consistent sleep schedule can help students feel more alert.|For example, a regular bedtime may make it easier to get enough sleep.|With adequate sleep, students may find it easier to concentrate in class.|Therefore, planning a bedtime can support learning.",
      "Claim, example, explanation, and conclusion create a coherent paragraph."
    ],
    [
      "Build a coherent paragraph: Comparing two sources",
      "Two articles described the same school event differently.|To investigate the difference, Nora checked who wrote each article.|She then compared the evidence each author provided.|Based on that comparison, she identified which claims were better supported.",
      "The inquiry progresses from a discrepancy to an evidence-based judgment."
    ],
    [
      "Build a coherent paragraph: A community trail",
      "A neighborhood proposed a new walking trail.|Before choosing a route, volunteers surveyed residents.|The survey revealed concerns about crossing a busy road.|As a result, planners revised the route to avoid that crossing.",
      "Feedback leads to a concrete revision."
    ],
    [
      "Build a coherent paragraph: A literary inference",
      "The character’s actions suggest that he is nervous.|For example, he repeatedly checks the clock before his speech.|This repeated behavior suggests that he is anxious about the approaching event.|Thus, the author reveals his feelings without directly naming them.",
      "The evidence supports the inference and the conclusion names the technique."
    ],
    [
      "Build a coherent paragraph: Reducing cafeteria waste",
      "The school wanted to reduce food waste.|To establish a baseline, students measured discarded food for one week.|They used those measurements to choose a waste-reduction strategy.|After trying the strategy, they measured waste again to assess the change.",
      "A baseline precedes intervention and evaluation."
    ],
    [
      "Build a coherent paragraph: An unexpected result",
      "The experiment produced a result that contradicted the prediction.|To understand the result, the students reviewed their procedure.|During that review, they noticed that one measurement had been recorded incorrectly.|They corrected the record and recalculated their results.",
      "The investigation identifies the cause before correcting it."
    ],
    [
      "Build a coherent paragraph: An argument for revision",
      "Revision is more than correcting spelling.|For instance, a writer may discover that a paragraph lacks evidence.|Adding relevant evidence can make that paragraph more convincing.|This illustrates why revision can strengthen ideas as well as mechanics.",
      "The example explains the broader meaning of revision."
    ],
    [
      "Build a coherent paragraph: A historical account",
      "A diary described a flood from one resident’s perspective.|To broaden that perspective, researchers consulted a local newspaper.|The newspaper added information about damage in other neighborhoods.|Together, these sources provided a fuller account than the diary alone.",
      "The second source addresses the limitation of the first."
    ],
    [
      "Build a coherent paragraph: A design problem",
      "The first version of the flyer was difficult to read.|To diagnose the problem, the designer asked readers what they noticed first.|Their responses showed that the background competed with the title.|Using that feedback, the designer simplified the background.",
      "The feedback explains the redesign."
    ],
    [
      "Build a coherent paragraph: A graph interpretation",
      "The graph showed a steady rise in attendance during September.|However, attendance fell sharply during the first week of October.|To explain that decline, the researcher checked the school calendar.|The calendar revealed a closure during the week in question.",
      "The contrast introduces an observation, then evidence explains it."
    ],
    [
      "Build a coherent paragraph: A persuasive proposal",
      "The student council proposed more recycling bins.|To justify the proposal, members counted recyclable items found in trash cans.|Those counts revealed that many recyclable items were being discarded.|The council included the findings in its request for additional bins.",
      "The collected evidence supports the proposal."
    ],
    [
      "Build a coherent paragraph: Evaluating an online claim",
      "An online post claimed that a new rule had been adopted.|Before sharing it, Jaden searched for an official announcement.|The official document showed that the rule was still being considered.|Consequently, Jaden corrected the claim before discussing it.",
      "Verification precedes the correction."
    ]
  ],
  "9-12": [
    [
      "Build a coherent paragraph: A qualified argument",
      "Public transportation can reduce some commuters’ reliance on cars.|However, that benefit depends partly on whether routes serve their destinations.|For instance, commuters without a convenient connection may still need to drive.|Consequently, evaluations of transit programs should consider route coverage.",
      "The qualification narrows the claim, the example illustrates it, and the conclusion follows."
    ],
    [
      "Build a coherent paragraph: Interpreting correlation",
      "A survey found an association between study time and exam scores.|This association alone does not establish that study time caused the difference.|Other factors, such as prior knowledge, could contribute to both variables.|Therefore, a stronger causal conclusion would require additional evidence.",
      "Observation precedes limitation, alternative explanation, and conclusion."
    ],
    [
      "Build a coherent paragraph: A counterargument",
      "A school is considering a later start time to support student rest.|Critics of the proposal argue that it could complicate bus schedules.|That concern could be addressed by evaluating alternative transportation plans.|Thus, the scheduling objection warrants investigation rather than automatic rejection.",
      "The objection is introduced after the proposal and addressed before the conclusion."
    ],
    [
      "Build a coherent paragraph: Assessing a historical source",
      "A politician’s speech provides evidence of the position presented to the public.|Nevertheless, the speech may not reveal every private motive behind that position.|To explore those motives, a historian could compare the speech with private correspondence.|Such comparison helps distinguish public messaging from other possible intentions.",
      "The limitation motivates additional source analysis."
    ],
    [
      "Build a coherent paragraph: A research limitation",
      "A survey of one classroom can reveal the opinions of its participants.|Its small, local sample, however, may not represent the entire school.|A broader study could address that limitation by sampling students across grade levels.|Until such evidence is available, conclusions should remain limited to the surveyed group.",
      "Scope, limitation, remedy, and qualified conclusion form the argument."
    ],
    [
      "Build a coherent paragraph: An analytical paragraph",
      "The passage contrasts a crowded street with an empty room.|This contrast emphasizes the narrator’s sense of isolation.|In particular, the description of silence in the room makes the absence of company tangible.|The setting therefore reinforces the passage’s emotional theme.",
      "The observation leads to interpretation, textual detail, and synthesis."
    ],
    [
      "Build a coherent paragraph: A policy evaluation",
      "A city introduced a program to reduce household water use.|To assess its effect, analysts compared usage before and after implementation.|However, unusually wet weather during the second period may have reduced watering independently.|The analysts therefore treated the observed reduction as preliminary evidence.",
      "The confounding factor qualifies the initial comparison."
    ],
    [
      "Build a coherent paragraph: A synthesis of evidence",
      "One study reported improved recall after spaced practice.|A second study examined a different group and reported a similar pattern.|Although the studies differed in design, their findings converged on the same general observation.|Together, they provide stronger support for further investigation of spaced practice.",
      "The studies are introduced before their convergence is synthesized."
    ],
    [
      "Build a coherent paragraph: Revising a thesis",
      "The original thesis claimed that technology always improves communication.|Research revealed several cases in which technical barriers prevented access.|In response to that evidence, the writer narrowed the claim to specific conditions.|The revised thesis was more defensible because it acknowledged those limitations.",
      "Contradictory evidence motivates a narrower thesis."
    ],
    [
      "Build a coherent paragraph: An economic example",
      "An increase in demand can put upward pressure on price when supply is unchanged.|Consider a market in which concert tickets are available in fixed numbers.|If more buyers compete for those tickets at the existing price, a shortage can arise.|This example illustrates how increased demand can create pressure for a higher price.",
      "The hypothetical market illustrates the initial conditional claim."
    ],
    [
      "Build a coherent paragraph: A methodological improvement",
      "The first trial measured reaction time using different devices.|Because the devices could introduce different delays, the comparison was difficult to interpret.|To reduce that source of variation, researchers repeated the trial using identical devices.|The revised procedure made the measurements more comparable.",
      "The methodological limitation motivates the improvement."
    ],
    [
      "Build a coherent paragraph: A nuanced conclusion",
      "A new building design may reduce energy use through improved insulation.|Yet its overall environmental impact also depends on construction materials and energy sources.|A life-cycle assessment can compare these additional factors alongside operational energy.|Accordingly, energy savings alone should not determine the final environmental judgment.",
      "The additional considerations motivate a more complete evaluation."
    ]
  ]
};

// Batch 3: variable
BANK.variable = {
  "5-6": [
    [
      "Plants receive different amounts of water each day; students measure their height after two weeks. Each pot has the same soil. Which is the independent variable?",
      "Amount of water",
      [
        "Plant height after two weeks",
        "Type of soil",
        "Pot label"
      ],
      "Look for what the experimenter deliberately changes.",
      "Amount of water is deliberately changed, so it is the independent variable."
    ],
    [
      "Toy cars roll down ramps of different heights. Students measure travel distance on the same floor. Which is the dependent variable?",
      "Travel distance",
      [
        "Ramp height",
        "Floor surface",
        "Car color"
      ],
      "Look for the outcome being measured.",
      "Travel distance is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students dissolve sugar in water at different temperatures, recording time to dissolve. Each cup has the same amount of sugar. Which is the controlled variable explicitly stated?",
      "Amount of sugar",
      [
        "Water temperature",
        "Time to dissolve",
        "Cup label"
      ],
      "Look for a condition deliberately kept the same.",
      "Amount of sugar is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Paper towels of different brands absorb water. Students measure the amount absorbed using equal-sized sheets. Which is the independent variable?",
      "Paper towel brand",
      [
        "Amount of water absorbed",
        "Sheet size",
        "Table number"
      ],
      "Look for what the experimenter deliberately changes.",
      "Paper towel brand is deliberately changed, so it is the independent variable."
    ],
    [
      "Identical ice cubes sit in containers wrapped in different materials. Students measure melting time in the same room. Which is the dependent variable?",
      "Melting time",
      [
        "Wrapping material",
        "Room temperature",
        "Container label"
      ],
      "Look for the outcome being measured.",
      "Melting time is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students test different lengths of paper airplane wings. They measure flight distance using the same paper type. Which is the controlled variable explicitly stated?",
      "Paper type",
      [
        "Wing length",
        "Flight distance",
        "Student initials"
      ],
      "Look for a condition deliberately kept the same.",
      "Paper type is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Seeds receive different hours of light each day. Students count germinated seeds after a week, using the same seed type. Which is the independent variable?",
      "Hours of light",
      [
        "Number of germinated seeds",
        "Seed type",
        "Tray label"
      ],
      "Look for what the experimenter deliberately changes.",
      "Hours of light is deliberately changed, so it is the independent variable."
    ],
    [
      "Students drop balls from different heights and measure bounce height, using the same ball. Which is the dependent variable?",
      "Bounce height",
      [
        "Drop height",
        "Ball used",
        "Notebook color"
      ],
      "Look for the outcome being measured.",
      "Bounce height is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students compare how much sand different filters collect. Each filter receives the same volume of sandy water. Which is the controlled variable explicitly stated?",
      "Volume of sandy water",
      [
        "Filter type",
        "Amount of sand collected",
        "Filter label"
      ],
      "Look for a condition deliberately kept the same.",
      "Volume of sandy water is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Students test different amounts of soap in water and measure foam height, using the same cup size. Which is the independent variable?",
      "Amount of soap",
      [
        "Foam height",
        "Cup size",
        "Desk number"
      ],
      "Look for what the experimenter deliberately changes.",
      "Amount of soap is deliberately changed, so it is the independent variable."
    ],
    [
      "Students compare magnets of different types by counting paper clips picked up. All clips are the same size. Which is the dependent variable?",
      "Number of clips picked up",
      [
        "Magnet type",
        "Paper clip size",
        "Magnet label"
      ],
      "Look for the outcome being measured.",
      "Number of clips picked up is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students use different amounts of baking soda with equal volumes of vinegar and measure gas volume. Which is the controlled variable explicitly stated?",
      "Volume of vinegar",
      [
        "Amount of baking soda",
        "Gas volume",
        "Cup label"
      ],
      "Look for a condition deliberately kept the same.",
      "Volume of vinegar is kept the same across conditions, so it is a controlled variable."
    ]
  ],
  "7-8": [
    [
      "Students change salt concentration in water and measure freezing temperature. Each sample has the same volume. Which is the independent variable?",
      "Salt concentration",
      [
        "Freezing temperature",
        "Sample volume",
        "Sample ID"
      ],
      "Look for what the experimenter deliberately changes.",
      "Salt concentration is deliberately changed, so it is the independent variable."
    ],
    [
      "Students test different light intensities and count oxygen bubbles per minute from an aquatic plant. The plant species stays the same. Which is the dependent variable?",
      "Oxygen bubbles per minute",
      [
        "Light intensity",
        "Plant species",
        "Beaker number"
      ],
      "Look for the outcome being measured.",
      "Oxygen bubbles per minute is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students vary pendulum length and measure the period using the same bob mass. Which is the controlled variable explicitly stated?",
      "Bob mass",
      [
        "Pendulum length",
        "Period",
        "Timer label"
      ],
      "Look for a condition deliberately kept the same.",
      "Bob mass is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Students change the concentration of a reactant and measure reaction time. Temperature stays constant. Which is the independent variable?",
      "Reactant concentration",
      [
        "Reaction time",
        "Temperature",
        "Trial ID"
      ],
      "Look for what the experimenter deliberately changes.",
      "Reactant concentration is deliberately changed, so it is the independent variable."
    ],
    [
      "Students test different bridge designs, measuring maximum supported mass using the same construction material. Which is the dependent variable?",
      "Maximum supported mass",
      [
        "Bridge design",
        "Construction material",
        "Bridge name"
      ],
      "Look for the outcome being measured.",
      "Maximum supported mass is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students compare different shoe-sole materials by measuring friction force on the same surface. Which is the controlled variable explicitly stated?",
      "Surface",
      [
        "Sole material",
        "Friction force",
        "Shoe label"
      ],
      "Look for a condition deliberately kept the same.",
      "Surface is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Students vary the number of wire turns on an electromagnet and measure lifting force. Current is held constant. Which is the independent variable?",
      "Number of wire turns",
      [
        "Lifting force",
        "Electric current",
        "Coil label"
      ],
      "Look for what the experimenter deliberately changes.",
      "Number of wire turns is deliberately changed, so it is the independent variable."
    ],
    [
      "Students test how different soil pH values affect seedling height. Water amount is constant. Which is the dependent variable?",
      "Seedling height",
      [
        "Soil pH",
        "Water amount",
        "Pot number"
      ],
      "Look for the outcome being measured.",
      "Seedling height is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students change the distance from a lamp and measure light intensity with the same sensor. Which is the controlled variable explicitly stated?",
      "Sensor used",
      [
        "Distance from lamp",
        "Light intensity",
        "Trial label"
      ],
      "Look for a condition deliberately kept the same.",
      "Sensor used is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Students vary stirring speed and record the time for a solid to dissolve. Water temperature stays constant. Which is the independent variable?",
      "Stirring speed",
      [
        "Dissolving time",
        "Water temperature",
        "Cup number"
      ],
      "Look for what the experimenter deliberately changes.",
      "Stirring speed is deliberately changed, so it is the independent variable."
    ],
    [
      "Students compare insulation thicknesses and measure temperature drop over ten minutes. Initial water temperature is equal. Which is the dependent variable?",
      "Temperature drop",
      [
        "Insulation thickness",
        "Initial water temperature",
        "Container ID"
      ],
      "Look for the outcome being measured.",
      "Temperature drop is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students vary the amount of suspended mass and measure spring extension. They use the same spring. Which is the controlled variable explicitly stated?",
      "Spring used",
      [
        "Suspended mass",
        "Spring extension",
        "Record sheet color"
      ],
      "Look for a condition deliberately kept the same.",
      "Spring used is kept the same across conditions, so it is a controlled variable."
    ]
  ],
  "9-12": [
    [
      "Researchers vary substrate concentration and measure initial enzyme reaction rate while holding pH constant. Which is the independent variable?",
      "Substrate concentration",
      [
        "Initial reaction rate",
        "pH",
        "Tube ID"
      ],
      "Look for what the experimenter deliberately changes.",
      "Substrate concentration is deliberately changed, so it is the independent variable."
    ],
    [
      "Researchers vary wavelength of light and measure photosynthetic oxygen production while keeping photon flux constant. Which is the dependent variable?",
      "Oxygen production rate",
      [
        "Wavelength",
        "Photon flux",
        "Sample code"
      ],
      "Look for the outcome being measured.",
      "Oxygen production rate is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students vary voltage across a resistor and measure current while maintaining a constant resistor temperature. Which is the controlled variable explicitly stated?",
      "Resistor temperature",
      [
        "Voltage",
        "Current",
        "Trial ID"
      ],
      "Look for a condition deliberately kept the same.",
      "Resistor temperature is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Researchers vary antibiotic concentration in a supervised laboratory assay and record bacterial growth, holding incubation temperature constant. Which is the independent variable?",
      "Antibiotic concentration",
      [
        "Bacterial growth",
        "Incubation temperature",
        "Plate ID"
      ],
      "Look for what the experimenter deliberately changes.",
      "Antibiotic concentration is deliberately changed, so it is the independent variable."
    ],
    [
      "Students vary initial reactant concentration and measure initial reaction rate at the same temperature. Which is the dependent variable?",
      "Initial reaction rate",
      [
        "Initial reactant concentration",
        "Temperature",
        "Run number"
      ],
      "Look for the outcome being measured.",
      "Initial reaction rate is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Researchers compare fertilizer concentrations and measure plant dry biomass after a fixed growth period. Which is the controlled variable explicitly stated?",
      "Growth period",
      [
        "Fertilizer concentration",
        "Plant dry biomass",
        "Pot ID"
      ],
      "Look for a condition deliberately kept the same.",
      "Growth period is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Students vary gas pressure and measure gas volume at constant temperature and fixed amount of gas. Which is the independent variable?",
      "Gas pressure",
      [
        "Gas volume",
        "Temperature",
        "Trial number"
      ],
      "Look for what the experimenter deliberately changes.",
      "Gas pressure is deliberately changed, so it is the independent variable."
    ],
    [
      "Researchers vary exercise duration in an approved study and measure recovery heart rate at a fixed time after exercise. Which is the dependent variable?",
      "Recovery heart rate",
      [
        "Exercise duration",
        "Time of measurement after exercise",
        "Participant code"
      ],
      "Look for the outcome being measured.",
      "Recovery heart rate is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Students vary the thickness of a barrier and measure transmitted sound intensity using the same sound source. Which is the controlled variable explicitly stated?",
      "Sound source",
      [
        "Barrier thickness",
        "Transmitted sound intensity",
        "Barrier code"
      ],
      "Look for a condition deliberately kept the same.",
      "Sound source is kept the same across conditions, so it is a controlled variable."
    ],
    [
      "Researchers vary nutrient concentration in an algal culture and measure cell density after the same incubation time. Which is the independent variable?",
      "Nutrient concentration",
      [
        "Cell density",
        "Incubation time",
        "Culture ID"
      ],
      "Look for what the experimenter deliberately changes.",
      "Nutrient concentration is deliberately changed, so it is the independent variable."
    ],
    [
      "Students vary the angle of a solar panel and measure power output using a lamp with constant intensity. Which is the dependent variable?",
      "Power output",
      [
        "Panel angle",
        "Lamp intensity",
        "Panel ID"
      ],
      "Look for the outcome being measured.",
      "Power output is measured as the outcome, so it is the dependent variable."
    ],
    [
      "Researchers vary the temperature of a solution and measure its viscosity using the same liquid composition. Which is the controlled variable explicitly stated?",
      "Liquid composition",
      [
        "Solution temperature",
        "Viscosity",
        "Sample number"
      ],
      "Look for a condition deliberately kept the same.",
      "Liquid composition is kept the same across conditions, so it is a controlled variable."
    ]
  ]
};

// Batch 3: digital
BANK.digital = {
  "5-6": [
    [
      "A message says you won a game console and asks for your school password. What should you do?",
      "Do not share the password; report the message to a trusted adult.",
      [
        "Send the password to claim the prize.",
        "Ask a friend to send their password instead.",
        "Post the message and your password publicly."
      ],
      "Legitimate prizes do not require your school password.",
      "Unexpected prize messages can be phishing. Keep passwords private and report suspicious messages."
    ],
    [
      "You need to submit a picture with a transparent background. Which format supports transparency?",
      "PNG",
      [
        "JPEG",
        "TXT",
        "MP3"
      ],
      "Think of a common image format that supports transparent pixels.",
      "PNG supports transparency; ordinary JPEG does not."
    ],
    [
      "You accidentally erase a sentence while editing a document. Which common shortcut undoes the last change on a Chromebook?",
      "Ctrl+Z",
      [
        "Ctrl+P",
        "Ctrl+F",
        "Ctrl+A"
      ],
      "Undo is commonly paired with the letter Z.",
      "Ctrl+Z usually reverses the most recent editing action."
    ],
    [
      "Which information should you avoid sharing in a public game chat?",
      "Your home address",
      [
        "Your favorite game genre",
        "A fictional character name",
        "A general game strategy"
      ],
      "Think about information that can locate you.",
      "A home address is private identifying information."
    ],
    [
      "You want to find information about the water cycle for school. Which search is most focused?",
      "water cycle stages evaporation condensation precipitation",
      [
        "stuff",
        "water games",
        "everything about science"
      ],
      "Choose words that describe the exact topic.",
      "Specific topic words help narrow search results."
    ],
    [
      "A classmate sends an unkind message. What is a sensible response?",
      "Avoid escalating, save evidence if safe, and tell a trusted adult.",
      [
        "Send a more insulting reply.",
        "Share the classmate’s private information.",
        "Ask others to pile on."
      ],
      "Choose the option that reduces harm and gets support.",
      "Reporting and seeking support are safer than escalating harassment."
    ],
    [
      "Which filename is easiest for a teacher to identify?",
      "Garcia_WaterCycle_Draft1.png",
      [
        "image.png",
        "untitled-final-final.png",
        "asdf.png"
      ],
      "Include the assignment and a clear identifier.",
      "Descriptive filenames help people locate and distinguish work."
    ],
    [
      "A website asks you to install a browser extension to view your homework. You do not recognize the site. What should you do?",
      "Check with your teacher before installing anything.",
      [
        "Install it immediately.",
        "Give it every permission it requests.",
        "Disable school protections."
      ],
      "Unexpected downloads can have risks.",
      "Verify the source and follow school device rules before installing software."
    ],
    [
      "You find an illustration online for a school poster. What should you check before reusing it?",
      "Whether its license or permission allows your intended use",
      [
        "Whether its file name is short",
        "Whether it has many colors",
        "Whether it appears first in search"
      ],
      "Finding a picture is not the same as getting permission.",
      "Check the license and give attribution when required."
    ],
    [
      "Which application is most suitable for typing a multi-paragraph report?",
      "A word processor",
      [
        "A calculator",
        "An audio player",
        "A photo viewer"
      ],
      "Choose a tool made for editing text documents.",
      "Word processors support paragraphs, formatting and revision."
    ],
    [
      "You are on a shared school computer and finish checking your account. What should you do?",
      "Sign out of your account.",
      [
        "Leave it open for the next person.",
        "Save your password in a public note.",
        "Tell the next user your password."
      ],
      "Keep account access under your control.",
      "Signing out helps prevent unauthorized access on a shared device."
    ],
    [
      "You receive a surprising claim in a video. What is the best next step before repeating it?",
      "Check reliable independent sources.",
      [
        "Believe it because it has music.",
        "Believe it because it has many views.",
        "Share it immediately."
      ],
      "Popularity does not prove accuracy.",
      "Independent reliable evidence can help verify a claim."
    ]
  ],
  "7-8": [
    [
      "An email appears to come from your school and demands an immediate password reset using an unfamiliar link. What should you do?",
      "Open the known school portal separately or contact IT.",
      [
        "Click the link because the email sounds urgent.",
        "Reply with your current password.",
        "Forward the link to all classmates."
      ],
      "Verify through a channel you already trust.",
      "Urgent messages and unfamiliar login links are phishing warning signs."
    ],
    [
      "Which file format is best for an editable vector logo that must scale cleanly?",
      "SVG",
      [
        "JPEG",
        "MP3",
        "TXT"
      ],
      "Vector formats describe shapes rather than only pixels.",
      "SVG stores vector graphics that can scale without raster pixelation."
    ],
    [
      "In a spreadsheet, which formula adds the values in cells B2 through B6?",
      "=SUM(B2:B6)",
      [
        "=B2:B6",
        "=SUM(B2,B6)",
        "SUM(B2:B6)"
      ],
      "Use a function and a colon for a continuous range.",
      "SUM(B2:B6) includes each cell from B2 through B6."
    ],
    [
      "A classmate shares a document with editing access granted to anyone with the link. What change best limits unintended edits?",
      "Restrict access to intended collaborators and assign appropriate roles.",
      [
        "Post the link publicly.",
        "Make everyone an editor.",
        "Rename the document."
      ],
      "Think about who actually needs access.",
      "Restricting sharing and choosing viewer or editor roles limits unnecessary permissions."
    ],
    [
      "What is the safest way to use different passwords across many accounts?",
      "Use a trusted, school-approved password manager when permitted.",
      [
        "Reuse one short password everywhere.",
        "Write them in a public document.",
        "Use your name for every password."
      ],
      "A dedicated tool can help manage unique passwords.",
      "Unique passwords reduce the impact of one account being compromised."
    ],
    [
      "A website shows a graph but gives no source or date for its data. What should you do before citing it?",
      "Find the original data and check its date and method.",
      [
        "Assume the graph is accurate.",
        "Use it because it looks professional.",
        "Remove the axis labels."
      ],
      "Visual polish does not establish reliability.",
      "Verifying the original data and methodology improves source evaluation."
    ],
    [
      "Which action best protects the original photo while editing in Photoshop?",
      "Work with duplicate layers or non-destructive adjustments.",
      [
        "Erase the only original layer permanently.",
        "Flatten immediately before editing.",
        "Delete the original file."
      ],
      "Preserve the ability to revise or recover the original.",
      "Non-destructive editing preserves source information and allows revisions."
    ],
    [
      "An AI chatbot gives a quotation attributed to a historical figure. What should you do before using it in an essay?",
      "Verify the quotation against a reliable source.",
      [
        "Assume it is real because it sounds formal.",
        "Ask the chatbot to add quotation marks.",
        "Cite it as a primary source without checking."
      ],
      "AI can generate plausible but incorrect quotations.",
      "Check quoted wording and attribution using reliable sources."
    ],
    [
      "Which email subject line is most useful when requesting help from a teacher?",
      "Period 3 — Question about the graph assignment",
      [
        "hey",
        "URGENT!!!!!!",
        "no subject"
      ],
      "Identify the class and purpose.",
      "A specific subject helps the recipient understand and prioritize the message."
    ],
    [
      "You need a graphic with a photographic image and small file size; transparency is unnecessary. Which format is generally appropriate?",
      "JPEG",
      [
        "WAV",
        "TXT",
        "SVG for a full-resolution photo embedded unchanged"
      ],
      "Consider a common compressed photographic image format.",
      "JPEG is widely used for compressed photographs, though compression is lossy."
    ],
    [
      "What does multi-factor authentication add to an account?",
      "A second type of evidence that verifies identity",
      [
        "A public copy of the password",
        "A faster internet connection",
        "An automatic backup of every file"
      ],
      "Think beyond a password alone.",
      "MFA requires multiple distinct authentication factors, reducing reliance on the password alone."
    ],
    [
      "A website asks for permission to access your microphone for an article with no audio recording feature. What should you do?",
      "Decline unless you can verify a legitimate need.",
      [
        "Allow it automatically.",
        "Enable every other permission too.",
        "Share your login credentials."
      ],
      "Permissions should match the task.",
      "Limit access to the device features actually needed."
    ]
  ],
  "9-12": [
    [
      "A website uses HTTPS. What does that tell you about the site?",
      "The connection can be encrypted, but the site may still be deceptive.",
      [
        "Every claim on it is verified.",
        "It cannot host phishing pages.",
        "Its owner is automatically a government agency."
      ],
      "Transport security and trustworthiness are different.",
      "HTTPS protects the connection; it does not guarantee honest content or intent."
    ],
    [
      "A spreadsheet formula in B2 contains =$A$1*C2. When copied down to B3, what does it become?",
      "=$A$1*C3",
      [
        "=$A$2*C3",
        "=A2*C3",
        "=$A$1*C2"
      ],
      "Dollar signs fix the referenced row and column.",
      "The absolute reference $A$1 stays fixed, while C2 changes to C3."
    ],
    [
      "A survey collects student opinions. Which approach minimizes unnecessary personal data?",
      "Collect only information required for the stated purpose.",
      [
        "Collect home addresses just in case.",
        "Require unrelated account passwords.",
        "Publish all responses with names."
      ],
      "Think about purpose limitation.",
      "Data minimization reduces unnecessary collection and exposure of personal information."
    ],
    [
      "A project uses an image licensed CC BY 4.0. Which action is required when sharing the adapted image?",
      "Provide appropriate attribution, indicate changes, and link or refer to the license.",
      [
        "Claim sole authorship of the original.",
        "Remove all creator information.",
        "Assume the license forbids every adaptation."
      ],
      "The BY condition concerns credit.",
      "CC BY permits adaptations under its conditions, including appropriate credit and indicating changes."
    ],
    [
      "An online article quotes a study about learning outcomes. What is a strong verification step?",
      "Read the original study and evaluate its design and limitations.",
      [
        "Use the headline alone.",
        "Count the number of shares.",
        "Choose the most dramatic interpretation."
      ],
      "Trace the claim back to its evidence.",
      "The original research helps you assess what the findings actually support."
    ],
    [
      "A friend asks you to send an authentication code that just arrived on your phone. What should you do?",
      "Do not share the code; verify the situation through a trusted channel.",
      [
        "Send it because they asked.",
        "Post it in a group chat.",
        "Turn off authentication first."
      ],
      "Authentication codes can grant access to accounts.",
      "One-time codes are private; requests for them can be social engineering."
    ],
    [
      "Which backup approach provides better protection against accidental deletion or device failure?",
      "Keep independent backups and periodically test restoration.",
      [
        "Keep only one copy on the original device.",
        "Rename the original file twice.",
        "Assume syncing always preserves deleted files."
      ],
      "A backup must be recoverable when the original is unavailable.",
      "Independent backups and restore tests reduce the risk of permanent data loss."
    ],
    [
      "A generated image appears to show a real event. What is the responsible way to use it in a news-related school project?",
      "Label it as generated and do not present it as photographic evidence.",
      [
        "Remove all context and claim it is a real photo.",
        "Use it to prove the event occurred.",
        "Add a fake photographer credit."
      ],
      "Distinguish illustration from evidence.",
      "Generated imagery should not be misrepresented as documentation of a real event."
    ],
    [
      "Which is an example of least-privilege access?",
      "Give a reviewer comment access rather than edit access when commenting is all they need.",
      [
        "Give every user administrator access.",
        "Share an entire drive to review one file.",
        "Disable permissions for convenience."
      ],
      "Grant the minimum permissions needed.",
      "Least privilege reduces accidental changes and unnecessary access."
    ],
    [
      "A data visualization uses a truncated vertical axis for a bar chart. What should you check?",
      "Whether the axis exaggerates differences between values.",
      [
        "Whether the colors are fashionable.",
        "Whether the title is centered.",
        "Whether the file is named graph.png."
      ],
      "Bar lengths visually represent magnitude.",
      "A nonzero baseline can exaggerate relative differences in a bar chart."
    ],
    [
      "A program needs to store a password for verifying a login. Which general method is more appropriate than plaintext storage?",
      "A suitable salted password-hashing algorithm",
      [
        "A plain text file",
        "A public spreadsheet",
        "A reversible substitution of letters"
      ],
      "Password verification does not require storing the original password.",
      "Purpose-built salted password hashing helps protect stored credentials."
    ],
    [
      "A research assistant uses AI to summarize a document. Which practice is most responsible?",
      "Compare the summary with the original and follow applicable disclosure rules.",
      [
        "Assume every detail is correct.",
        "Cite nonexistent sources from the summary.",
        "Upload confidential material without permission."
      ],
      "AI output requires verification and appropriate data handling.",
      "Check fidelity to the source, protect sensitive material, and follow the assignment policy."
    ]
  ]
};

/* Batch 4 — rhythm, staff reading and music vocabulary */
BANK.rhythm = {
  "5-6": [
    [
      "Complete the 4/4 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 3.",
      {
        "meter": "4/4",
        "events": [
          "quarter note",
          "quarter note",
          "?",
          "quarter note"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing quarter note supplies 1 more."
    ],
    [
      "Complete the 4/4 measure with one rest.",
      "quarter rest",
      [
        "dotted eighth rest",
        "eighth rest",
        "dotted quarter rest"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 3.",
      {
        "meter": "4/4",
        "events": [
          "half note",
          "?",
          "quarter note"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing quarter rest supplies 1 more."
    ],
    [
      "Complete the 3/4 measure with one note.",
      "half note",
      [
        "dotted quarter note",
        "quarter note",
        "dotted half note"
      ],
      "Count in quarter-note units. The measure needs 3 total; the visible symbols add up to 1.",
      {
        "meter": "3/4",
        "events": [
          "?",
          "quarter note"
        ]
      },
      "3/4 requires 3 quarter-note units. The missing half note supplies 2 more."
    ],
    [
      "Complete the 4/4 measure with one rest.",
      "half rest",
      [
        "dotted quarter rest",
        "quarter rest",
        "dotted eighth rest"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 2.",
      {
        "meter": "4/4",
        "events": [
          "half note",
          "?"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing half rest supplies 2 more."
    ],
    [
      "Complete the 2/4 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 2 total; the visible symbols add up to 1.",
      {
        "meter": "2/4",
        "events": [
          "quarter note",
          "?"
        ]
      },
      "2/4 requires 2 quarter-note units. The missing quarter note supplies 1 more."
    ],
    [
      "Complete the 3/4 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 3 total; the visible symbols add up to 2.",
      {
        "meter": "3/4",
        "events": [
          "quarter note",
          "?",
          "quarter rest"
        ]
      },
      "3/4 requires 3 quarter-note units. The missing quarter note supplies 1 more."
    ],
    [
      "Complete the 4/4 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 3.",
      {
        "meter": "4/4",
        "events": [
          "eighth note",
          "eighth note",
          "?",
          "half note"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing quarter note supplies 1 more."
    ],
    [
      "Complete the 2/4 measure with one rest.",
      "eighth rest",
      [
        "sixteenth rest",
        "dotted eighth rest",
        "quarter rest"
      ],
      "Count in quarter-note units. The measure needs 2 total; the visible symbols add up to 3/2.",
      {
        "meter": "2/4",
        "events": [
          "quarter note",
          "?",
          "eighth note"
        ]
      },
      "2/4 requires 2 quarter-note units. The missing eighth rest supplies 1/2 more."
    ],
    [
      "Complete the 4/4 measure with one note.",
      "whole note",
      [
        "dotted half note",
        "half note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 0.",
      {
        "meter": "4/4",
        "events": [
          "?"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing whole note supplies 4 more."
    ],
    [
      "Complete the 3/4 measure with one note.",
      "dotted half note",
      [
        "whole note",
        "half note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 3 total; the visible symbols add up to 0.",
      {
        "meter": "3/4",
        "events": [
          "?"
        ]
      },
      "3/4 requires 3 quarter-note units. The missing dotted half note supplies 3 more."
    ],
    [
      "Complete the 4/4 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 3.",
      {
        "meter": "4/4",
        "events": [
          "half rest",
          "eighth note",
          "eighth note",
          "?"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing quarter note supplies 1 more."
    ],
    [
      "Complete the 2/4 measure with one note.",
      "eighth note",
      [
        "sixteenth note",
        "dotted eighth note",
        "quarter note"
      ],
      "Count in quarter-note units. The measure needs 2 total; the visible symbols add up to 3/2.",
      {
        "meter": "2/4",
        "events": [
          "eighth note",
          "eighth rest",
          "?",
          "eighth note"
        ]
      },
      "2/4 requires 2 quarter-note units. The missing eighth note supplies 1/2 more."
    ]
  ],
  "7-8": [
    [
      "Complete the 4/4 measure with one rest.",
      "quarter rest",
      [
        "dotted eighth rest",
        "eighth rest",
        "dotted quarter rest"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 3.",
      {
        "meter": "4/4",
        "events": [
          "dotted quarter note",
          "eighth note",
          "?",
          "quarter note"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing quarter rest supplies 1 more."
    ],
    [
      "Complete the 3/4 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 3 total; the visible symbols add up to 2.",
      {
        "meter": "3/4",
        "events": [
          "dotted quarter note",
          "?",
          "eighth note"
        ]
      },
      "3/4 requires 3 quarter-note units. The missing quarter note supplies 1 more."
    ],
    [
      "Complete the 4/4 measure with one note.",
      "eighth note",
      [
        "sixteenth note",
        "dotted eighth note",
        "quarter note"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 7/2.",
      {
        "meter": "4/4",
        "events": [
          "half note",
          "eighth rest",
          "?",
          "quarter note"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing eighth note supplies 1/2 more."
    ],
    [
      "Complete the 2/4 measure with one rest.",
      "sixteenth rest",
      [
        "eighth rest",
        "dotted eighth rest",
        "quarter rest"
      ],
      "Count in quarter-note units. The measure needs 2 total; the visible symbols add up to 7/4.",
      {
        "meter": "2/4",
        "events": [
          "eighth note",
          "sixteenth note",
          "?",
          "quarter note"
        ]
      },
      "2/4 requires 2 quarter-note units. The missing sixteenth rest supplies 1/4 more."
    ],
    [
      "Complete the 3/4 measure with one note.",
      "dotted quarter note",
      [
        "half note",
        "quarter note",
        "dotted eighth note"
      ],
      "Count in quarter-note units. The measure needs 3 total; the visible symbols add up to 3/2.",
      {
        "meter": "3/4",
        "events": [
          "quarter note",
          "eighth note",
          "?"
        ]
      },
      "3/4 requires 3 quarter-note units. The missing dotted quarter note supplies 3/2 more."
    ],
    [
      "Complete the 4/4 measure with one rest.",
      "eighth rest",
      [
        "sixteenth rest",
        "dotted eighth rest",
        "quarter rest"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 7/2.",
      {
        "meter": "4/4",
        "events": [
          "dotted half note",
          "?",
          "eighth note"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing eighth rest supplies 1/2 more."
    ],
    [
      "Complete the 6/8 measure with one note.",
      "dotted quarter note",
      [
        "half note",
        "quarter note",
        "dotted eighth note"
      ],
      "Count in eighth-note units. The measure needs 6 total; the visible symbols add up to 3.",
      {
        "meter": "6/8",
        "events": [
          "dotted quarter note",
          "?"
        ]
      },
      "6/8 requires 6 eighth-note units. The missing dotted quarter note supplies 3 more."
    ],
    [
      "Complete the 6/8 measure with one rest.",
      "quarter rest",
      [
        "dotted eighth rest",
        "eighth rest",
        "dotted quarter rest"
      ],
      "Count in eighth-note units. The measure needs 6 total; the visible symbols add up to 4.",
      {
        "meter": "6/8",
        "events": [
          "quarter note",
          "eighth note",
          "?",
          "eighth note"
        ]
      },
      "6/8 requires 6 eighth-note units. The missing quarter rest supplies 2 more."
    ],
    [
      "Complete the 3/4 measure with one note.",
      "eighth note",
      [
        "sixteenth note",
        "dotted eighth note",
        "quarter note"
      ],
      "Count in quarter-note units. The measure needs 3 total; the visible symbols add up to 5/2.",
      {
        "meter": "3/4",
        "events": [
          "half note",
          "?",
          "sixteenth note",
          "sixteenth note"
        ]
      },
      "3/4 requires 3 quarter-note units. The missing eighth note supplies 1/2 more."
    ],
    [
      "Complete the 4/4 measure with one note.",
      "dotted quarter note",
      [
        "half note",
        "quarter note",
        "dotted eighth note"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 5/2.",
      {
        "meter": "4/4",
        "events": [
          "quarter note",
          "quarter note",
          "?",
          "eighth note"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing dotted quarter note supplies 3/2 more."
    ],
    [
      "Complete the 2/4 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in quarter-note units. The measure needs 2 total; the visible symbols add up to 1.",
      {
        "meter": "2/4",
        "events": [
          "dotted eighth note",
          "sixteenth note",
          "?"
        ]
      },
      "2/4 requires 2 quarter-note units. The missing quarter note supplies 1 more."
    ],
    [
      "Complete the 6/8 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in eighth-note units. The measure needs 6 total; the visible symbols add up to 4.",
      {
        "meter": "6/8",
        "events": [
          "?",
          "eighth note",
          "eighth rest",
          "quarter note"
        ]
      },
      "6/8 requires 6 eighth-note units. The missing quarter note supplies 2 more."
    ]
  ],
  "9-12": [
    [
      "Complete the 6/8 measure with one rest.",
      "quarter rest",
      [
        "dotted eighth rest",
        "eighth rest",
        "dotted quarter rest"
      ],
      "Count in eighth-note units. The measure needs 6 total; the visible symbols add up to 4.",
      {
        "meter": "6/8",
        "events": [
          "dotted quarter note",
          "?",
          "eighth note"
        ]
      },
      "6/8 requires 6 eighth-note units. The missing quarter rest supplies 2 more."
    ],
    [
      "Complete the 9/8 measure with one note.",
      "dotted quarter note",
      [
        "half note",
        "quarter note",
        "dotted eighth note"
      ],
      "Count in eighth-note units. The measure needs 9 total; the visible symbols add up to 6.",
      {
        "meter": "9/8",
        "events": [
          "dotted quarter note",
          "quarter note",
          "eighth note",
          "?"
        ]
      },
      "9/8 requires 9 eighth-note units. The missing dotted quarter note supplies 3 more."
    ],
    [
      "Complete the 12/8 measure with one rest.",
      "dotted quarter rest",
      [
        "half rest",
        "quarter rest",
        "dotted eighth rest"
      ],
      "Count in eighth-note units. The measure needs 12 total; the visible symbols add up to 9.",
      {
        "meter": "12/8",
        "events": [
          "dotted quarter note",
          "dotted quarter note",
          "dotted quarter note",
          "?"
        ]
      },
      "12/8 requires 12 eighth-note units. The missing dotted quarter rest supplies 3 more."
    ],
    [
      "Complete the 5/4 measure with one note.",
      "eighth note",
      [
        "sixteenth note",
        "dotted eighth note",
        "quarter note"
      ],
      "Count in quarter-note units. The measure needs 5 total; the visible symbols add up to 9/2.",
      {
        "meter": "5/4",
        "events": [
          "half note",
          "dotted quarter note",
          "?",
          "quarter note"
        ]
      },
      "5/4 requires 5 quarter-note units. The missing eighth note supplies 1/2 more."
    ],
    [
      "Complete the 7/8 measure with one rest.",
      "eighth rest",
      [
        "sixteenth rest",
        "dotted eighth rest",
        "quarter rest"
      ],
      "Count in eighth-note units. The measure needs 7 total; the visible symbols add up to 6.",
      {
        "meter": "7/8",
        "events": [
          "quarter note",
          "?",
          "eighth note",
          "dotted quarter note"
        ]
      },
      "7/8 requires 7 eighth-note units. The missing eighth rest supplies 1 more."
    ],
    [
      "Complete the 3/8 measure with one note.",
      "eighth note",
      [
        "sixteenth note",
        "dotted eighth note",
        "quarter note"
      ],
      "Count in eighth-note units. The measure needs 3 total; the visible symbols add up to 2.",
      {
        "meter": "3/8",
        "events": [
          "dotted eighth note",
          "?",
          "sixteenth note"
        ]
      },
      "3/8 requires 3 eighth-note units. The missing eighth note supplies 1 more."
    ],
    [
      "Complete the 4/4 measure with one rest.",
      "quarter rest",
      [
        "dotted eighth rest",
        "eighth rest",
        "dotted quarter rest"
      ],
      "Count in quarter-note units. The measure needs 4 total; the visible symbols add up to 3.",
      {
        "meter": "4/4",
        "events": [
          "dotted eighth note",
          "sixteenth note",
          "?",
          "half note"
        ]
      },
      "4/4 requires 4 quarter-note units. The missing quarter rest supplies 1 more."
    ],
    [
      "Complete the 6/8 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in eighth-note units. The measure needs 6 total; the visible symbols add up to 4.",
      {
        "meter": "6/8",
        "events": [
          "dotted eighth note",
          "sixteenth note",
          "quarter note",
          "?"
        ]
      },
      "6/8 requires 6 eighth-note units. The missing quarter note supplies 2 more."
    ],
    [
      "Complete the 9/8 measure with one rest.",
      "eighth rest",
      [
        "sixteenth rest",
        "dotted eighth rest",
        "quarter rest"
      ],
      "Count in eighth-note units. The measure needs 9 total; the visible symbols add up to 8.",
      {
        "meter": "9/8",
        "events": [
          "dotted half note",
          "?",
          "eighth note",
          "eighth note"
        ]
      },
      "9/8 requires 9 eighth-note units. The missing eighth rest supplies 1 more."
    ],
    [
      "Complete the 5/8 measure with one rest.",
      "dotted eighth rest",
      [
        "quarter rest",
        "eighth rest",
        "sixteenth rest"
      ],
      "Count in eighth-note units. The measure needs 5 total; the visible symbols add up to 7/2.",
      {
        "meter": "5/8",
        "events": [
          "quarter note",
          "dotted eighth note",
          "?"
        ]
      },
      "5/8 requires 5 eighth-note units. The missing dotted eighth rest supplies 3/2 more."
    ],
    [
      "Complete the 7/8 measure with one note.",
      "dotted eighth note",
      [
        "quarter note",
        "eighth note",
        "sixteenth note"
      ],
      "Count in eighth-note units. The measure needs 7 total; the visible symbols add up to 11/2.",
      {
        "meter": "7/8",
        "events": [
          "dotted quarter note",
          "?",
          "quarter note",
          "sixteenth note"
        ]
      },
      "7/8 requires 7 eighth-note units. The missing dotted eighth note supplies 3/2 more."
    ],
    [
      "Complete the 3/2 measure with one note.",
      "quarter note",
      [
        "dotted eighth note",
        "eighth note",
        "dotted quarter note"
      ],
      "Count in half-note units. The measure needs 3 total; the visible symbols add up to 5/2.",
      {
        "meter": "3/2",
        "events": [
          "whole note",
          "quarter note",
          "?"
        ]
      },
      "3/2 requires 3 half-note units. The missing quarter note supplies 1/2 more."
    ]
  ]
};
BANK.notes = {
  "5-6": [
    [
      "Identify this natural note in treble clef.",
      "E",
      [
        "C",
        "D",
        "F"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 0
      },
      "This is E4 (E) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "F",
      [
        "D",
        "E",
        "G"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 1
      },
      "This is F4 (F) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "G",
      [
        "E",
        "F",
        "A"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 2
      },
      "This is G4 (G) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "A",
      [
        "F",
        "G",
        "B"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 3
      },
      "This is A4 (A) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "B",
      [
        "G",
        "A",
        "C"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 4
      },
      "This is B4 (B) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 5
      },
      "This is C5 (C) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "D",
      [
        "B",
        "C",
        "E"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 6
      },
      "This is D5 (D) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "E",
      [
        "C",
        "D",
        "F"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 7
      },
      "This is E5 (E) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "F",
      [
        "D",
        "E",
        "G"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 8
      },
      "This is F5 (F) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "G",
      [
        "E",
        "F",
        "A"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 0
      },
      "This is G2 (G) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "B",
      [
        "G",
        "A",
        "C"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 2
      },
      "This is B2 (B) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "D",
      [
        "B",
        "C",
        "E"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 4
      },
      "This is D3 (D) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ]
  ],
  "7-8": [
    [
      "Identify this natural note in treble clef.",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": -2
      },
      "This is C4 (C) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "D",
      [
        "B",
        "C",
        "E"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": -1
      },
      "This is D4 (D) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "G",
      [
        "E",
        "F",
        "A"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 9
      },
      "This is G5 (G) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "A",
      [
        "F",
        "G",
        "B"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 10
      },
      "This is A5 (A) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "B",
      [
        "G",
        "A",
        "C"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 4
      },
      "This is B4 (B) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "E",
      [
        "C",
        "D",
        "F"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 7
      },
      "This is E5 (E) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "G",
      [
        "E",
        "F",
        "A"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 0
      },
      "This is G2 (G) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "A",
      [
        "F",
        "G",
        "B"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 1
      },
      "This is A2 (A) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 3
      },
      "This is C3 (C) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "E",
      [
        "C",
        "D",
        "F"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 5
      },
      "This is E3 (E) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "G",
      [
        "E",
        "F",
        "A"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 7
      },
      "This is G3 (G) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 10
      },
      "This is C4 (C) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ]
  ],
  "9-12": [
    [
      "Identify this natural note in treble clef.",
      "A",
      [
        "F",
        "G",
        "B"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": -4
      },
      "This is A3 (A) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 12
      },
      "This is C6 (C) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in treble clef.",
      "B",
      [
        "G",
        "A",
        "C"
      ],
      "The treble staff’s bottom line is E. Count each line and space in alphabetical order.",
      {
        "clef": "treble",
        "position": 11
      },
      "This is B5 (B) in treble clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": -4
      },
      "This is C2 (C) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "E",
      [
        "C",
        "D",
        "F"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": -2
      },
      "This is E2 (E) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "E",
      [
        "C",
        "D",
        "F"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 12
      },
      "This is E4 (E) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in bass clef.",
      "B",
      [
        "G",
        "A",
        "C"
      ],
      "The bass staff’s bottom line is G. Count each line and space in alphabetical order.",
      {
        "clef": "bass",
        "position": 9
      },
      "This is B3 (B) in bass clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in alto clef.",
      "D",
      [
        "B",
        "C",
        "E"
      ],
      "The alto clef marks middle C on the middle line. Count each line and space from there.",
      {
        "clef": "alto",
        "position": -2
      },
      "This is D3 (D) in alto clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in alto clef.",
      "F",
      [
        "D",
        "E",
        "G"
      ],
      "The alto clef marks middle C on the middle line. Count each line and space from there.",
      {
        "clef": "alto",
        "position": 0
      },
      "This is F3 (F) in alto clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in alto clef.",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "The alto clef marks middle C on the middle line. Count each line and space from there.",
      {
        "clef": "alto",
        "position": 4
      },
      "This is C4 (C) in alto clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in alto clef.",
      "F",
      [
        "D",
        "E",
        "G"
      ],
      "The alto clef marks middle C on the middle line. Count each line and space from there.",
      {
        "clef": "alto",
        "position": 7
      },
      "This is F4 (F) in alto clef. Each staff step moves one letter in the repeating A–G sequence."
    ],
    [
      "Identify this natural note in alto clef.",
      "B",
      [
        "G",
        "A",
        "C"
      ],
      "The alto clef marks middle C on the middle line. Count each line and space from there.",
      {
        "clef": "alto",
        "position": 10
      },
      "This is B4 (B) in alto clef. Each staff step moves one letter in the repeating A–G sequence."
    ]
  ]
};
BANK.musicterms = {
  "5-6": [
    [
      "What does forte (f) mean in musical notation or performance?",
      "Play loudly",
      [
        "Play softly",
        "Play faster",
        "Play smoothly"
      ],
      "Think about the conventional meaning of this term in music.",
      "forte (f): Play loudly."
    ],
    [
      "What does piano (p) mean in musical notation or performance?",
      "Play softly",
      [
        "Play loudly",
        "Play shorter notes",
        "Play faster"
      ],
      "Think about the conventional meaning of this term in music.",
      "piano (p): Play softly."
    ],
    [
      "What does crescendo mean in musical notation or performance?",
      "Gradually get louder",
      [
        "Gradually get softer",
        "Stop abruptly",
        "Repeat the passage"
      ],
      "Think about the conventional meaning of this term in music.",
      "crescendo: Gradually get louder."
    ],
    [
      "What does decrescendo mean in musical notation or performance?",
      "Gradually get softer",
      [
        "Gradually get louder",
        "Speed up",
        "Play detached notes"
      ],
      "Think about the conventional meaning of this term in music.",
      "decrescendo: Gradually get softer."
    ],
    [
      "What does staccato mean in musical notation or performance?",
      "Play notes detached and short",
      [
        "Connect notes smoothly",
        "Play very loudly",
        "Hold every note indefinitely"
      ],
      "Think about the conventional meaning of this term in music.",
      "staccato: Play notes detached and short."
    ],
    [
      "What does legato mean in musical notation or performance?",
      "Connect notes smoothly",
      [
        "Play notes detached",
        "Get gradually louder",
        "Change the key"
      ],
      "Think about the conventional meaning of this term in music.",
      "legato: Connect notes smoothly."
    ],
    [
      "What does tempo mean in musical notation or performance?",
      "Speed of the music",
      [
        "Loudness of the music",
        "Number of instruments",
        "Pitch of one note"
      ],
      "Think about the conventional meaning of this term in music.",
      "tempo: Speed of the music."
    ],
    [
      "What does dynamics mean in musical notation or performance?",
      "Relative loudness and softness",
      [
        "Speed of the beat",
        "Names of the notes",
        "Number of measures"
      ],
      "Think about the conventional meaning of this term in music.",
      "dynamics: Relative loudness and softness."
    ],
    [
      "What does rest mean in musical notation or performance?",
      "A notated duration of silence",
      [
        "A louder note",
        "A repeat sign",
        "A change of clef"
      ],
      "Think about the conventional meaning of this term in music.",
      "rest: A notated duration of silence."
    ],
    [
      "What does measure mean in musical notation or performance?",
      "A segment between barlines",
      [
        "A type of instrument",
        "A single pitch",
        "A volume marking"
      ],
      "Think about the conventional meaning of this term in music.",
      "measure: A segment between barlines."
    ],
    [
      "What does duet mean in musical notation or performance?",
      "Music for two performers or parts",
      [
        "Music for three performers",
        "Music for a solo performer",
        "Music for four performers"
      ],
      "Think about the conventional meaning of this term in music.",
      "duet: Music for two performers or parts."
    ],
    [
      "What does repeat sign mean in musical notation or performance?",
      "Play the indicated section again",
      [
        "Stop at once",
        "Play an octave higher",
        "Slow the tempo"
      ],
      "Think about the conventional meaning of this term in music.",
      "repeat sign: Play the indicated section again."
    ]
  ],
  "7-8": [
    [
      "What does allegro mean in musical notation or performance?",
      "Fast and lively",
      [
        "Very slow",
        "Gradually softer",
        "Moderately loud"
      ],
      "Think about the conventional meaning of this term in music.",
      "allegro: Fast and lively."
    ],
    [
      "What does andante mean in musical notation or performance?",
      "At a walking pace",
      [
        "As fast as possible",
        "Very loud",
        "Gradually louder"
      ],
      "Think about the conventional meaning of this term in music.",
      "andante: At a walking pace."
    ],
    [
      "What does adagio mean in musical notation or performance?",
      "Slow",
      [
        "Very fast",
        "Detached",
        "Repeated"
      ],
      "Think about the conventional meaning of this term in music.",
      "adagio: Slow."
    ],
    [
      "What does ritardando (rit.) mean in musical notation or performance?",
      "Gradually slow down",
      [
        "Gradually speed up",
        "Get louder",
        "Get softer"
      ],
      "Think about the conventional meaning of this term in music.",
      "ritardando (rit.): Gradually slow down."
    ],
    [
      "What does accelerando (accel.) mean in musical notation or performance?",
      "Gradually speed up",
      [
        "Gradually slow down",
        "Get softer",
        "Play in unison"
      ],
      "Think about the conventional meaning of this term in music.",
      "accelerando (accel.): Gradually speed up."
    ],
    [
      "What does mezzo forte (mf) mean in musical notation or performance?",
      "Moderately loud",
      [
        "Very soft",
        "Moderately soft",
        "Very fast"
      ],
      "Think about the conventional meaning of this term in music.",
      "mezzo forte (mf): Moderately loud."
    ],
    [
      "What does mezzo piano (mp) mean in musical notation or performance?",
      "Moderately soft",
      [
        "Moderately loud",
        "Very loud",
        "Very slow"
      ],
      "Think about the conventional meaning of this term in music.",
      "mezzo piano (mp): Moderately soft."
    ],
    [
      "What does fermata mean in musical notation or performance?",
      "Hold a note or rest beyond its written value",
      [
        "Play a note as briefly as possible",
        "Repeat the entire piece",
        "Raise the pitch by a semitone"
      ],
      "Think about the conventional meaning of this term in music.",
      "fermata: Hold a note or rest beyond its written value."
    ],
    [
      "What does tie mean in musical notation or performance?",
      "Combine durations of adjacent notes of the same pitch",
      [
        "Connect different pitches into a phrase",
        "Lower the pitch",
        "Play with an accent"
      ],
      "Think about the conventional meaning of this term in music.",
      "tie: Combine durations of adjacent notes of the same pitch."
    ],
    [
      "What does slur mean in musical notation or performance?",
      "Connect a group of notes smoothly",
      [
        "Raise the pitch a semitone",
        "Add one beat of silence",
        "Repeat the measure"
      ],
      "Think about the conventional meaning of this term in music.",
      "slur: Connect a group of notes smoothly."
    ],
    [
      "What does accent mean in musical notation or performance?",
      "Give a note extra emphasis",
      [
        "Make every note equally soft",
        "Change the meter",
        "Play all notes slower"
      ],
      "Think about the conventional meaning of this term in music.",
      "accent: Give a note extra emphasis."
    ],
    [
      "What does unison mean in musical notation or performance?",
      "Two or more parts sound the same pitch",
      [
        "Parts sound a perfect fifth apart",
        "Each part plays a different rhythm",
        "Performers alternate measures"
      ],
      "Think about the conventional meaning of this term in music.",
      "unison: Two or more parts sound the same pitch."
    ]
  ],
  "9-12": [
    [
      "What does a tempo mean in musical notation or performance?",
      "Return to the previous tempo",
      [
        "Gradually accelerate",
        "Repeat from the beginning",
        "Play twice as slowly"
      ],
      "Think about the conventional meaning of this term in music.",
      "a tempo: Return to the previous tempo."
    ],
    [
      "What does rubato mean in musical notation or performance?",
      "Flexible expressive timing",
      [
        "Exactly constant tempo",
        "Sudden silence",
        "A written key change"
      ],
      "Think about the conventional meaning of this term in music.",
      "rubato: Flexible expressive timing."
    ],
    [
      "What does sforzando (sfz) mean in musical notation or performance?",
      "A sudden forceful accent",
      [
        "A gradual decrease in volume",
        "A slow tempo",
        "A soft sustained accompaniment"
      ],
      "Think about the conventional meaning of this term in music.",
      "sforzando (sfz): A sudden forceful accent."
    ],
    [
      "What does D.C. al Fine mean in musical notation or performance?",
      "Return to the beginning and play until Fine",
      [
        "Return to the sign and play until Coda",
        "Repeat only the last measure",
        "Jump directly to Fine"
      ],
      "Think about the conventional meaning of this term in music.",
      "D.C. al Fine: Return to the beginning and play until Fine."
    ],
    [
      "What does D.S. al Fine mean in musical notation or performance?",
      "Return to the segno and play until Fine",
      [
        "Return to the beginning and play until Fine",
        "Play the last measure twice",
        "Skip directly to the ending"
      ],
      "Think about the conventional meaning of this term in music.",
      "D.S. al Fine: Return to the segno and play until Fine."
    ],
    [
      "What does coda mean in musical notation or performance?",
      "A concluding section of music",
      [
        "An opening tempo marking",
        "A key signature",
        "A type of articulation"
      ],
      "Think about the conventional meaning of this term in music.",
      "coda: A concluding section of music."
    ],
    [
      "What does ostinato mean in musical notation or performance?",
      "A persistently repeated musical pattern",
      [
        "A single unaccompanied note",
        "A sudden tempo change",
        "An ending chord only"
      ],
      "Think about the conventional meaning of this term in music.",
      "ostinato: A persistently repeated musical pattern."
    ],
    [
      "What does syncopation mean in musical notation or performance?",
      "Emphasis on normally weak beats or offbeats",
      [
        "Emphasis only on the first beat of every measure",
        "A steady increase in tempo",
        "A scale with no accidentals"
      ],
      "Think about the conventional meaning of this term in music.",
      "syncopation: Emphasis on normally weak beats or offbeats."
    ],
    [
      "What does transposition mean in musical notation or performance?",
      "Move musical material to a different pitch level while preserving intervals",
      [
        "Reverse the order of all notes",
        "Play only the rhythm",
        "Remove all rests"
      ],
      "Think about the conventional meaning of this term in music.",
      "transposition: Move musical material to a different pitch level while preserving intervals."
    ],
    [
      "What does enharmonic equivalents mean in musical notation or performance?",
      "Differently spelled notes that sound the same in equal temperament",
      [
        "Notes an octave apart",
        "Notes with the same duration only",
        "Two unrelated rhythms"
      ],
      "Think about the conventional meaning of this term in music.",
      "enharmonic equivalents: Differently spelled notes that sound the same in equal temperament."
    ],
    [
      "What does pizzicato mean in musical notation or performance?",
      "Pluck the strings",
      [
        "Bow the strings normally",
        "Strike the strings with a drumstick",
        "Mute every string completely"
      ],
      "Think about the conventional meaning of this term in music.",
      "pizzicato: Pluck the strings."
    ],
    [
      "What does arco mean in musical notation or performance?",
      "Play a string instrument with the bow",
      [
        "Pluck the strings",
        "Play without sound",
        "Gradually increase the tempo"
      ],
      "Think about the conventional meaning of this term in music.",
      "arco: Play a string instrument with the bow."
    ]
  ]
};

// Batch 5: original visual design challenges.
BANK.color = {
  "5-6": [
    [
      "On a traditional RYB artist’s wheel, which color is complementary to red?",
      "Green",
      [
        "Orange",
        "Yellow",
        "Blue"
      ],
      "Complementary colors sit opposite each other on the wheel.",
      {
        "kind": "wheel",
        "focus": 0,
        "swatches": [
          [
            "Red",
            "#d83a40"
          ]
        ]
      },
      "Red and green are opposite on the traditional wheel."
    ],
    [
      "On a traditional RYB artist’s wheel, which color is complementary to orange?",
      "Blue",
      [
        "Yellow",
        "Green",
        "Violet"
      ],
      "Complementary colors sit opposite each other on the wheel.",
      {
        "kind": "wheel",
        "focus": 2,
        "swatches": [
          [
            "Orange",
            "#ed8b24"
          ]
        ]
      },
      "Orange and blue are opposite on the traditional wheel."
    ],
    [
      "On a traditional RYB artist’s wheel, which color is complementary to yellow?",
      "Violet",
      [
        "Green",
        "Blue",
        "Red"
      ],
      "Complementary colors sit opposite each other on the wheel.",
      {
        "kind": "wheel",
        "focus": 4,
        "swatches": [
          [
            "Yellow",
            "#efd84b"
          ]
        ]
      },
      "Yellow and violet are opposite on the traditional wheel."
    ],
    [
      "On a traditional RYB artist’s wheel, which color is complementary to green?",
      "Red",
      [
        "Blue",
        "Violet",
        "Orange"
      ],
      "Complementary colors sit opposite each other on the wheel.",
      {
        "kind": "wheel",
        "focus": 6,
        "swatches": [
          [
            "Green",
            "#36965a"
          ]
        ]
      },
      "Green and red are opposite on the traditional wheel."
    ],
    [
      "On a traditional RYB artist’s wheel, which color is complementary to blue?",
      "Orange",
      [
        "Violet",
        "Red",
        "Yellow"
      ],
      "Complementary colors sit opposite each other on the wheel.",
      {
        "kind": "wheel",
        "focus": 8,
        "swatches": [
          [
            "Blue",
            "#386ac2"
          ]
        ]
      },
      "Blue and orange are opposite on the traditional wheel."
    ],
    [
      "On a traditional RYB artist’s wheel, which color is complementary to violet?",
      "Yellow",
      [
        "Red",
        "Orange",
        "Green"
      ],
      "Complementary colors sit opposite each other on the wheel.",
      {
        "kind": "wheel",
        "focus": 10,
        "swatches": [
          [
            "Violet",
            "#8d4ba8"
          ]
        ]
      },
      "Violet and yellow are opposite on the traditional wheel."
    ],
    [
      "Which group is made of warm colors?",
      "Red, orange, yellow",
      [
        "Blue, green, violet",
        "Blue, white, black",
        "Green, blue, gray"
      ],
      "Think of fire and sunlight.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Red",
            "#d83a40"
          ],
          [
            "Orange",
            "#ed8b24"
          ],
          [
            "Yellow",
            "#efd84b"
          ],
          [
            "Green",
            "#36965a"
          ],
          [
            "Blue",
            "#386ac2"
          ],
          [
            "Violet",
            "#8d4ba8"
          ]
        ]
      },
      "Red, orange and yellow are conventionally warm."
    ],
    [
      "Which group is made of cool colors?",
      "Green, blue, violet",
      [
        "Red, orange, yellow",
        "Orange, red, pink",
        "Yellow, orange, brown"
      ],
      "Think of water and shade.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Green",
            "#36965a"
          ],
          [
            "Blue",
            "#386ac2"
          ],
          [
            "Violet",
            "#8d4ba8"
          ],
          [
            "Red",
            "#d83a40"
          ],
          [
            "Orange",
            "#ed8b24"
          ],
          [
            "Yellow",
            "#efd84b"
          ]
        ]
      },
      "Green, blue and violet are conventionally cool."
    ],
    [
      "Using swatch C as the original red, which swatch is its tint?",
      "B",
      [
        "A",
        "C",
        "D"
      ],
      "A tint is made by adding white.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#8c2028"
          ],
          [
            "B",
            "#f5a4a7"
          ],
          [
            "C",
            "#d83a40"
          ],
          [
            "D",
            "#737373"
          ]
        ]
      },
      "B is a lighter red; the other choices are not red tints."
    ],
    [
      "Using swatch B as the original blue, which swatch is its shade?",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "A shade is made by adding black.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#a8c9f4"
          ],
          [
            "B",
            "#386ac2"
          ],
          [
            "C",
            "#173568"
          ],
          [
            "D",
            "#eeeeee"
          ]
        ]
      },
      "C is darker than the original blue shown in B."
    ],
    [
      "Which pair has the strongest light–dark contrast?",
      "A and D",
      [
        "A and B",
        "B and C",
        "C and D"
      ],
      "Look for the greatest difference in lightness.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#151515"
          ],
          [
            "B",
            "#515151"
          ],
          [
            "C",
            "#aaaaaa"
          ],
          [
            "D",
            "#f6f6f6"
          ]
        ]
      },
      "Near-black and near-white give the greatest contrast."
    ],
    [
      "Which swatch is neutral gray?",
      "D",
      [
        "A",
        "B",
        "C"
      ],
      "A neutral gray has no obvious hue.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#ac544c"
          ],
          [
            "B",
            "#639e6c"
          ],
          [
            "C",
            "#5479ae"
          ],
          [
            "D",
            "#888888"
          ]
        ]
      },
      "D has equal red, green and blue channel values."
    ]
  ],
  "7-8": [
    [
      "What relationship is shown by these three adjacent hues on a traditional RYB wheel?",
      "Analogous",
      [
        "Complementary",
        "Triadic",
        "Monochromatic"
      ],
      "Look for neighboring hues.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Red-violet",
            "#b64786"
          ],
          [
            "Red",
            "#d83a40"
          ],
          [
            "Red-orange",
            "#ed6432"
          ]
        ]
      },
      "Analogous colors are next to one another."
    ],
    [
      "What relationship is shown by these three adjacent hues on a traditional RYB wheel?",
      "Analogous",
      [
        "Complementary",
        "Triadic",
        "Monochromatic"
      ],
      "Look for neighboring hues.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Red-orange",
            "#ed6432"
          ],
          [
            "Orange",
            "#ed8b24"
          ],
          [
            "Yellow-orange",
            "#f4b832"
          ]
        ]
      },
      "Analogous colors are next to one another."
    ],
    [
      "What relationship is shown by these three adjacent hues on a traditional RYB wheel?",
      "Analogous",
      [
        "Complementary",
        "Triadic",
        "Monochromatic"
      ],
      "Look for neighboring hues.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Yellow-orange",
            "#f4b832"
          ],
          [
            "Yellow",
            "#efd84b"
          ],
          [
            "Yellow-green",
            "#a4bf43"
          ]
        ]
      },
      "Analogous colors are next to one another."
    ],
    [
      "What relationship is shown by these three adjacent hues on a traditional RYB wheel?",
      "Analogous",
      [
        "Complementary",
        "Triadic",
        "Monochromatic"
      ],
      "Look for neighboring hues.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Yellow-green",
            "#a4bf43"
          ],
          [
            "Green",
            "#36965a"
          ],
          [
            "Blue-green",
            "#239b9e"
          ]
        ]
      },
      "Analogous colors are next to one another."
    ],
    [
      "Which color completes this traditional RYB triad?",
      "Blue",
      [
        "Orange",
        "Green",
        "Violet"
      ],
      "A triad uses three evenly spaced hues.",
      {
        "kind": "wheel",
        "focus": 0,
        "swatches": [
          [
            "Red",
            "#d83a40"
          ],
          [
            "Yellow",
            "#efd84b"
          ]
        ]
      },
      "The three hues are four steps apart on the 12-part wheel."
    ],
    [
      "Which color completes this traditional RYB triad?",
      "Violet",
      [
        "Yellow",
        "Blue",
        "Red"
      ],
      "A triad uses three evenly spaced hues.",
      {
        "kind": "wheel",
        "focus": 2,
        "swatches": [
          [
            "Orange",
            "#ed8b24"
          ],
          [
            "Green",
            "#36965a"
          ]
        ]
      },
      "The three hues are four steps apart on the 12-part wheel."
    ],
    [
      "Which color completes this traditional RYB triad?",
      "Red",
      [
        "Green",
        "Violet",
        "Orange"
      ],
      "A triad uses three evenly spaced hues.",
      {
        "kind": "wheel",
        "focus": 4,
        "swatches": [
          [
            "Yellow",
            "#efd84b"
          ],
          [
            "Blue",
            "#386ac2"
          ]
        ]
      },
      "The three hues are four steps apart on the 12-part wheel."
    ],
    [
      "Which term describes this palette of one hue at different lightness levels?",
      "Monochromatic",
      [
        "Analogous",
        "Complementary",
        "Triadic"
      ],
      "The hue stays the same.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Dark blue",
            "#173568"
          ],
          [
            "Blue",
            "#386ac2"
          ],
          [
            "Light blue",
            "#a8c9f4"
          ]
        ]
      },
      "A monochromatic palette uses variations of a single hue."
    ],
    [
      "Which red is least saturated?",
      "C",
      [
        "A",
        "B",
        "D"
      ],
      "Look for the grayest red.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#ed2029"
          ],
          [
            "B",
            "#cf4349"
          ],
          [
            "C",
            "#908080"
          ],
          [
            "D",
            "#b85459"
          ]
        ]
      },
      "C is closest to neutral gray."
    ],
    [
      "Which palette uses a complementary pair plus neutrals?",
      "A",
      [
        "B",
        "C",
        "D"
      ],
      "Find opposite RYB hues with black or gray.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#ed8b24",
            "#386ac2",
            "#888888"
          ],
          [
            "B",
            "#d83a40",
            "#ed8b24",
            "#efd84b"
          ],
          [
            "C",
            "#36965a",
            "#239b9e",
            "#386ac2"
          ],
          [
            "D",
            "#8d4ba8",
            "#b64786",
            "#d83a40"
          ]
        ]
      },
      "A contains orange and blue plus neutral gray."
    ],
    [
      "Which pair is most readable for small text?",
      "A",
      [
        "B",
        "C",
        "D"
      ],
      "Look for the greatest text/background lightness contrast.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#ffffff",
            "#151515"
          ],
          [
            "B",
            "#f6e879",
            "#f5eeb0"
          ],
          [
            "C",
            "#254a72",
            "#31547e"
          ],
          [
            "D",
            "#ffffff",
            "#bcbcbc"
          ]
        ]
      },
      "Black on white provides the strongest contrast of these options."
    ],
    [
      "Which palette illustrates a split-complementary scheme for blue on the RYB wheel?",
      "Blue, red-orange, yellow-orange",
      [
        "Blue, orange, red",
        "Blue, violet, green",
        "Blue, red, yellow"
      ],
      "Use the two neighbors of the opposite hue.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Blue",
            "#386ac2"
          ],
          [
            "Red-orange",
            "#ed6432"
          ],
          [
            "Yellow-orange",
            "#f4b832"
          ]
        ]
      },
      "Orange is opposite blue; red-orange and yellow-orange flank orange."
    ]
  ],
  "9-12": [
    [
      "In additive RGB light mixing, what does red plus green produce at full intensity?",
      "Yellow",
      [
        "Cyan",
        "Magenta",
        "Black"
      ],
      "Think about combining light, not paint.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Red",
            "#ff0000"
          ],
          [
            "Green",
            "#00ff00"
          ]
        ]
      },
      "Full red and green channels produce yellow."
    ],
    [
      "In additive RGB light mixing, what does green plus blue produce?",
      "Cyan",
      [
        "Yellow",
        "Magenta",
        "White"
      ],
      "Combine the two channels.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Green",
            "#00ff00"
          ],
          [
            "Blue",
            "#0000ff"
          ]
        ]
      },
      "Full green and blue produce cyan."
    ],
    [
      "In additive RGB light mixing, what does red plus blue produce?",
      "Magenta",
      [
        "Cyan",
        "Yellow",
        "Black"
      ],
      "Combine red and blue light.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Red",
            "#ff0000"
          ],
          [
            "Blue",
            "#0000ff"
          ]
        ]
      },
      "Full red and blue produce magenta."
    ],
    [
      "Which RGB swatch represents all three channels at maximum intensity?",
      "White",
      [
        "Black",
        "Cyan",
        "Red"
      ],
      "All three light channels add together.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Black",
            "#000000"
          ],
          [
            "White",
            "#ffffff"
          ],
          [
            "Cyan",
            "#00ffff"
          ],
          [
            "Red",
            "#ff0000"
          ]
        ]
      },
      "RGB (255, 255, 255) is white."
    ],
    [
      "Which CMY ink combination ideally absorbs red and green light, leaving blue?",
      "Cyan + magenta",
      [
        "Magenta + yellow",
        "Cyan + yellow",
        "Yellow only"
      ],
      "Cyan absorbs red; magenta absorbs green.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Cyan",
            "#00b8d4"
          ],
          [
            "Magenta",
            "#d00087"
          ],
          [
            "Yellow",
            "#f5dc00"
          ]
        ]
      },
      "Ideal cyan and magenta inks leave blue light reflected; real inks vary."
    ],
    [
      "Which CMY ink combination ideally leaves green light reflected?",
      "Cyan + yellow",
      [
        "Cyan + magenta",
        "Magenta + yellow",
        "Magenta only"
      ],
      "Cyan absorbs red; yellow absorbs blue.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Cyan",
            "#00b8d4"
          ],
          [
            "Magenta",
            "#d00087"
          ],
          [
            "Yellow",
            "#f5dc00"
          ]
        ]
      },
      "Ideal cyan and yellow leave green light reflected."
    ],
    [
      "Which version communicates a status without relying on color alone?",
      "Color plus text labels",
      [
        "Red and green only",
        "Two unlabeled shades of green",
        "A color gradient only"
      ],
      "Consider viewers who cannot distinguish the colors.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Pass",
            "#32965e"
          ],
          [
            "Needs revision",
            "#bc4749"
          ]
        ]
      },
      "Text labels provide redundant status information."
    ],
    [
      "Which color is the most saturated in this same-hue set?",
      "A",
      [
        "B",
        "C",
        "D"
      ],
      "Look for the most vivid color.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#0055ff"
          ],
          [
            "B",
            "#386ac2"
          ],
          [
            "C",
            "#637d9e"
          ],
          [
            "D",
            "#7f8791"
          ]
        ]
      },
      "A has the largest saturation; the other samples are progressively grayer."
    ],
    [
      "Which pair is a complementary pair in additive RGB rather than the RYB red–green pair?",
      "Red and cyan",
      [
        "Red and orange",
        "Red and yellow",
        "Red and violet"
      ],
      "The two colors combine to white light.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "Red",
            "#ff0000"
          ],
          [
            "Cyan",
            "#00ffff"
          ],
          [
            "Orange",
            "#ff8800"
          ],
          [
            "Yellow",
            "#ffff00"
          ]
        ]
      },
      "Red plus cyan adds all three RGB channels."
    ],
    [
      "Which palette creates emphasis by using one warm accent against mostly cool hues?",
      "A",
      [
        "B",
        "C",
        "D"
      ],
      "Find the palette with a single warm accent.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#386ac2",
            "#239b9e",
            "#173568",
            "#ed8b24"
          ],
          [
            "B",
            "#d83a40",
            "#ed8b24",
            "#efd84b",
            "#b64786"
          ],
          [
            "C",
            "#386ac2",
            "#5651ad",
            "#239b9e",
            "#36965a"
          ],
          [
            "D",
            "#888888",
            "#555555",
            "#aaaaaa",
            "#222222"
          ]
        ]
      },
      "A uses orange against three cool colors."
    ],
    [
      "Which pair has greater contrast for readable foreground text?",
      "B",
      [
        "A",
        "C",
        "D"
      ],
      "Lightness contrast matters more than hue difference.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#ff0000",
            "#00a000"
          ],
          [
            "B",
            "#ffffff",
            "#17243b"
          ],
          [
            "C",
            "#f1d37a",
            "#f4df9b"
          ],
          [
            "D",
            "#5e7496",
            "#415a82"
          ]
        ]
      },
      "B uses white and deep navy, the highest-contrast pair here."
    ],
    [
      "Why might the same gray seem lighter on one background than another?",
      "Simultaneous contrast",
      [
        "The gray RGB value automatically changes",
        "The screen adds pigment",
        "Gray has no visual relationship to its surroundings"
      ],
      "Compare the identical gray centers against their surrounds.",
      {
        "kind": "swatches",
        "swatches": [
          [
            "A",
            "#202020",
            "#888888"
          ],
          [
            "B",
            "#f0f0f0",
            "#888888"
          ]
        ]
      },
      "Perceived lightness depends on surrounding colors even when the gray values are identical."
    ]
  ]
};
BANK.typography = {
  "5-6": [
    [
      "Which sample uses a serif typeface?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Look for small finishing strokes.",
      {
        "kind": "type",
        "samples": [
          "serif",
          "sans"
        ]
      },
      "A uses Georgia, a serif face."
    ],
    [
      "Which sample uses a sans-serif typeface?",
      "B",
      [
        "A",
        "Both",
        "Neither"
      ],
      "Sans means without.",
      {
        "kind": "type",
        "samples": [
          "serif",
          "sans"
        ]
      },
      "B uses a sans-serif face."
    ],
    [
      "Which sample is set in bold?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Look at stroke thickness.",
      {
        "kind": "type",
        "samples": [
          "bold",
          "regular"
        ]
      },
      "A uses a heavier font weight."
    ],
    [
      "Which sample is italic?",
      "B",
      [
        "A",
        "Both",
        "Neither"
      ],
      "Look at slanted letterforms.",
      {
        "kind": "type",
        "samples": [
          "regular",
          "italic"
        ]
      },
      "B is italic."
    ],
    [
      "Which sample is easiest to read as a short paragraph?",
      "A",
      [
        "B",
        "Both are equally suited",
        "Neither contains text"
      ],
      "Look for comfortable spacing and normal capitalization.",
      {
        "kind": "type",
        "samples": [
          "body",
          "tightcaps"
        ]
      },
      "A uses sentence case and comfortable spacing."
    ],
    [
      "Which sample uses all capital letters?",
      "B",
      [
        "A",
        "Both",
        "Neither"
      ],
      "Look at the letter case.",
      {
        "kind": "type",
        "samples": [
          "regular",
          "caps"
        ]
      },
      "B is uppercase."
    ],
    [
      "Which sample shows more space between letters?",
      "A",
      [
        "B",
        "Both equal",
        "Neither"
      ],
      "Compare the spaces inside words.",
      {
        "kind": "type",
        "samples": [
          "wide",
          "regular"
        ]
      },
      "A uses wider tracking."
    ],
    [
      "Which sample is aligned to the center?",
      "B",
      [
        "A",
        "Both",
        "Neither"
      ],
      "Compare the left and right edges.",
      {
        "kind": "type",
        "samples": [
          "left",
          "center"
        ]
      },
      "B centers each line."
    ],
    [
      "Which sample shows underlining?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Look below the baseline.",
      {
        "kind": "type",
        "samples": [
          "underline",
          "regular"
        ]
      },
      "A has a line under the text."
    ],
    [
      "Which sample would be better for a clearly readable small caption?",
      "B",
      [
        "A",
        "Both are identical",
        "Neither contains letters"
      ],
      "Look for adequate foreground/background contrast.",
      {
        "kind": "type",
        "samples": [
          "faint",
          "regular"
        ]
      },
      "B uses dark text on a light background."
    ],
    [
      "Which sample is in a monospace typeface?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Each character occupies the same width.",
      {
        "kind": "type",
        "samples": [
          "mono",
          "sans"
        ]
      },
      "A uses a monospaced font."
    ],
    [
      "Which sample has the larger type size?",
      "B",
      [
        "A",
        "Both equal",
        "Neither"
      ],
      "Compare the overall letter height.",
      {
        "kind": "type",
        "samples": [
          "small",
          "large"
        ]
      },
      "B is set at a larger font size."
    ]
  ],
  "7-8": [
    [
      "Which sample has greater leading (line spacing)?",
      "B",
      [
        "A",
        "Both equal",
        "Neither"
      ],
      "Compare the vertical distance between lines.",
      {
        "kind": "type",
        "samples": [
          "tightlines",
          "body"
        ]
      },
      "B uses increased line height."
    ],
    [
      "Which sample has tighter tracking across the entire word?",
      "A",
      [
        "B",
        "Both equal",
        "Neither"
      ],
      "Look at the spacing of all characters.",
      {
        "kind": "type",
        "samples": [
          "tight",
          "wide"
        ]
      },
      "A uses reduced letter spacing."
    ],
    [
      "Which sample gives a title stronger emphasis through weight alone?",
      "B",
      [
        "A",
        "Both equal",
        "Neither"
      ],
      "The sizes are the same; compare weight.",
      {
        "kind": "type",
        "samples": [
          "regular",
          "bold"
        ]
      },
      "B has a heavier font weight."
    ],
    [
      "Which alignment gives all lines a shared left edge?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Look at where each line begins.",
      {
        "kind": "type",
        "samples": [
          "left",
          "center"
        ]
      },
      "A is left aligned."
    ],
    [
      "Which sample has better readability for extended text?",
      "B",
      [
        "A",
        "Both are identical",
        "Neither contains text"
      ],
      "Avoid overly dense lines and all caps for long reading.",
      {
        "kind": "type",
        "samples": [
          "tightcaps",
          "body"
        ]
      },
      "B has more comfortable line spacing and sentence case."
    ],
    [
      "Which sample makes a subheading distinct without changing the type family?",
      "A",
      [
        "B",
        "Both identical",
        "Neither"
      ],
      "Look for a weight change within the same family.",
      {
        "kind": "type",
        "samples": [
          "bold",
          "regular"
        ]
      },
      "A uses bold for emphasis within the same font family."
    ],
    [
      "Which typeface is most appropriate for displaying code with aligned characters?",
      "B",
      [
        "A",
        "Both are monospaced",
        "Neither"
      ],
      "Fixed character widths aid alignment.",
      {
        "kind": "type",
        "samples": [
          "serif",
          "mono"
        ]
      },
      "B is monospaced."
    ],
    [
      "Which sample uses right alignment?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Look at the right edge of each line.",
      {
        "kind": "type",
        "samples": [
          "right",
          "left"
        ]
      },
      "A aligns lines to the right."
    ],
    [
      "Which sample has less usable contrast for body text?",
      "B",
      [
        "A",
        "Both equal",
        "Neither"
      ],
      "Compare text and background lightness.",
      {
        "kind": "type",
        "samples": [
          "regular",
          "faint"
        ]
      },
      "B uses a faint foreground against white."
    ],
    [
      "Which sample uses a deliberate italic emphasis?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Look for slanted forms.",
      {
        "kind": "type",
        "samples": [
          "italic",
          "regular"
        ]
      },
      "A uses italic styling."
    ],
    [
      "Which sample avoids stretching letterforms?",
      "B",
      [
        "A",
        "Both",
        "Neither"
      ],
      "Compare natural letter proportions.",
      {
        "kind": "type",
        "samples": [
          "stretched",
          "regular"
        ]
      },
      "B keeps normal character proportions."
    ],
    [
      "Which sample uses uppercase only for a short heading, not the entire paragraph?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Compare capitalization of the body.",
      {
        "kind": "type",
        "samples": [
          "headingbody",
          "allcapsbody"
        ]
      },
      "A reserves uppercase for its heading."
    ]
  ],
  "9-12": [
    [
      "Which sample illustrates tracking rather than kerning of an individual pair?",
      "B",
      [
        "A",
        "Both are kerning only",
        "Neither"
      ],
      "Tracking changes spacing throughout a run of text.",
      {
        "kind": "type",
        "samples": [
          "regular",
          "wide"
        ]
      },
      "B applies wider letter spacing throughout the text."
    ],
    [
      "Which sample intentionally changes spacing only between A and V?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Kerning adjusts a particular pair.",
      {
        "kind": "type",
        "samples": [
          "kern",
          "unkern"
        ]
      },
      "A manually reduces the space between A and V; B has no pair adjustment."
    ],
    [
      "Which text treatment preserves a consistent left alignment for reading?",
      "B",
      [
        "A",
        "Both",
        "Neither"
      ],
      "Compare shared left edges.",
      {
        "kind": "type",
        "samples": [
          "center",
          "left"
        ]
      },
      "B uses left alignment rather than centered body text."
    ],
    [
      "Which sample uses a typographic scale to establish levels of information?",
      "A",
      [
        "B",
        "Both equal",
        "Neither"
      ],
      "Look for distinct heading and body sizes.",
      {
        "kind": "type",
        "samples": [
          "scaled",
          "flat"
        ]
      },
      "A makes the heading larger than the body."
    ],
    [
      "Which sample creates emphasis without changing font size or family?",
      "B",
      [
        "A",
        "Both equal",
        "Neither"
      ],
      "Compare font weight.",
      {
        "kind": "type",
        "samples": [
          "regular",
          "bold"
        ]
      },
      "B uses a heavier weight within the same family and size."
    ],
    [
      "Which sample uses more generous leading without changing the font size?",
      "A",
      [
        "B",
        "Both equal",
        "Neither"
      ],
      "Compare vertical spacing.",
      {
        "kind": "type",
        "samples": [
          "body",
          "tightlines"
        ]
      },
      "A increases the line height."
    ],
    [
      "Which sample uses stronger figure–ground contrast for small text?",
      "B",
      [
        "A",
        "Both equal",
        "Neither"
      ],
      "Look for dark text on a light background.",
      {
        "kind": "type",
        "samples": [
          "faint",
          "regular"
        ]
      },
      "B has higher contrast."
    ],
    [
      "Which sample best preserves the designer’s original letter proportions?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Look for artificial horizontal distortion.",
      {
        "kind": "type",
        "samples": [
          "regular",
          "stretched"
        ]
      },
      "A has no horizontal scaling."
    ],
    [
      "Which sample shows a serif heading paired with a sans-serif body?",
      "B",
      [
        "A",
        "Both",
        "Neither"
      ],
      "Look at the heading’s finishing strokes.",
      {
        "kind": "type",
        "samples": [
          "headingbody",
          "mixed"
        ]
      },
      "B pairs a serif heading with a sans-serif body."
    ],
    [
      "Which sample uses a monospaced face for data that needs fixed character widths?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Compare the widths of narrow and wide letters.",
      {
        "kind": "type",
        "samples": [
          "mono",
          "sans"
        ]
      },
      "A uses monospace."
    ],
    [
      "Which sample has an overly compressed paragraph line height?",
      "B",
      [
        "A",
        "Both equal",
        "Neither"
      ],
      "Look for crowded baselines.",
      {
        "kind": "type",
        "samples": [
          "body",
          "tightlines"
        ]
      },
      "B uses a tight line height, reducing reading comfort."
    ],
    [
      "Which sample has an intentional local emphasis without making the whole paragraph bold?",
      "A",
      [
        "B",
        "Both",
        "Neither"
      ],
      "Look for one emphasized phrase.",
      {
        "kind": "type",
        "samples": [
          "localbold",
          "allbold"
        ]
      },
      "A bolds a short phrase only, preserving surrounding contrast."
    ]
  ]
};
BANK.hierarchy = {
  "5-6": [
    [
      "Which poster makes the event name easiest to find?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "School play",
        "detail": "Friday • 6 PM",
        "extra": "Auditorium",
        "samples": [
          "scale",
          "flat"
        ]
      },
      "A makes the event name the largest text."
    ],
    [
      "Which poster groups related information with spacing?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Library hours",
        "detail": "Open until 4 PM",
        "extra": "Room 102",
        "samples": [
          "loose",
          "group"
        ]
      },
      "B keeps related details close and separates the heading."
    ],
    [
      "Which poster gives the title more emphasis through weight?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Book fair",
        "detail": "Bring your reading list",
        "extra": "Tuesday",
        "samples": [
          "weight",
          "flat"
        ]
      },
      "A uses a heavier title."
    ],
    [
      "Which layout has consistent left alignment?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Art club",
        "detail": "Sign up today",
        "extra": "Room 8",
        "samples": [
          "ragged",
          "aligned"
        ]
      },
      "B aligns text to a shared left edge."
    ],
    [
      "Which poster makes the date easier to locate with an accent?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Science night",
        "detail": "Thursday at 6 PM",
        "extra": "Gym",
        "samples": [
          "date",
          "flat"
        ]
      },
      "A highlights the date with a contrasting band."
    ],
    [
      "Which version uses more negative space around the content?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Lost & found",
        "detail": "Check the office",
        "extra": "Before Friday",
        "samples": [
          "dense",
          "space"
        ]
      },
      "B leaves empty space around the message."
    ],
    [
      "Which poster makes the event name largest?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Basketball tryouts",
        "detail": "Monday after school",
        "extra": "Gym",
        "samples": [
          "scale",
          "flat"
        ]
      },
      "A establishes title prominence through size."
    ],
    [
      "Which poster avoids unnecessary decorative distraction?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "School garden",
        "detail": "Watering schedule",
        "extra": "Ask your teacher",
        "samples": [
          "busy",
          "space"
        ]
      },
      "B leaves the message unobstructed."
    ],
    [
      "Which poster uses one shared left edge?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Music concert",
        "detail": "7 PM • Wednesday",
        "extra": "Auditorium",
        "samples": [
          "aligned",
          "ragged"
        ]
      },
      "A uses consistent alignment."
    ],
    [
      "Which poster groups related details?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Recycling drive",
        "detail": "Bring clean paper",
        "extra": "Friday",
        "samples": [
          "loose",
          "group"
        ]
      },
      "B groups the instruction and date."
    ],
    [
      "Which poster emphasizes the action with a colored band?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Spirit day",
        "detail": "Wear school colors",
        "extra": "Tomorrow",
        "samples": [
          "action",
          "flat"
        ]
      },
      "A highlights the requested action."
    ],
    [
      "Which version has the clearest title-to-detail size difference?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Chess club",
        "detail": "Tuesdays at lunch",
        "extra": "Library",
        "samples": [
          "flat",
          "scale"
        ]
      },
      "B makes the title larger than details."
    ]
  ],
  "7-8": [
    [
      "Which layout prioritizes the deadline using a contrasting band?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Yearbook orders",
        "detail": "Order by March 12",
        "extra": "See the office",
        "samples": [
          "date",
          "flat"
        ]
      },
      "A highlights the order deadline."
    ],
    [
      "Which layout reduces visual competition from decoration?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Robotics demo",
        "detail": "Build • test • share",
        "extra": "Lab 2",
        "samples": [
          "busy",
          "space"
        ]
      },
      "B avoids unrelated decoration."
    ],
    [
      "Which layout uses scale to establish a reading order?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Volunteer day",
        "detail": "Meet at 9 AM",
        "extra": "Community center",
        "samples": [
          "scale",
          "flat"
        ]
      },
      "A makes the title visually dominant."
    ],
    [
      "Which layout uses proximity to show related details?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Band rehearsal",
        "detail": "Bring your instrument",
        "extra": "Room 14",
        "samples": [
          "loose",
          "group"
        ]
      },
      "B places related details together."
    ],
    [
      "Which poster emphasizes the requested action?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "School newspaper",
        "detail": "Submit a story",
        "extra": "Deadline: Friday",
        "samples": [
          "action",
          "flat"
        ]
      },
      "A gives the call to action its own contrast."
    ],
    [
      "Which version creates consistent alignment?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Math tournament",
        "detail": "Teams of four",
        "extra": "Sign up in Room 9",
        "samples": [
          "ragged",
          "aligned"
        ]
      },
      "B shares one left edge."
    ],
    [
      "Which layout uses whitespace to separate the content from its boundary?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Museum trip",
        "detail": "Permission slips due",
        "extra": "See homeroom",
        "samples": [
          "space",
          "dense"
        ]
      },
      "A gives the content breathing room."
    ],
    [
      "Which layout gives the heading stronger weight?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Drama auditions",
        "detail": "Prepare one monologue",
        "extra": "Tuesday",
        "samples": [
          "flat",
          "weight"
        ]
      },
      "B bolds the title."
    ],
    [
      "Which layout makes the contribution instruction visually prominent?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Food drive",
        "detail": "Bring canned food",
        "extra": "Collection bin: lobby",
        "samples": [
          "action",
          "flat"
        ]
      },
      "A accents the action."
    ],
    [
      "Which layout uses a more consistent text grid?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Field day",
        "detail": "Events begin at 10 AM",
        "extra": "Track",
        "samples": [
          "ragged",
          "aligned"
        ]
      },
      "B places text on a common alignment grid."
    ],
    [
      "Which layout uses proximity and separation to distinguish the title from details?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "School podcast",
        "detail": "Record your interview",
        "extra": "Studio",
        "samples": [
          "group",
          "loose"
        ]
      },
      "A keeps details near each other."
    ],
    [
      "Which layout makes the time easier to scan using contrast?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Photography exhibit",
        "detail": "Opening at 5 PM",
        "extra": "Gallery",
        "samples": [
          "flat",
          "date"
        ]
      },
      "B highlights the time."
    ]
  ],
  "9-12": [
    [
      "Which layout emphasizes the requested action rather than decoration?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Emergency drill",
        "detail": "Follow staff instructions",
        "extra": "Practice scenario",
        "samples": [
          "action",
          "busy"
        ]
      },
      "A places a contrasting band around the action."
    ],
    [
      "Which layout uses a single accent to prioritize the deadline?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Portfolio review",
        "detail": "Upload by 4 PM",
        "extra": "Design lab",
        "samples": [
          "flat",
          "date"
        ]
      },
      "B highlights the deadline."
    ],
    [
      "Which design creates a clear dominant focal point through scale?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Film screening",
        "detail": "Doors at 6 PM",
        "extra": "Theater",
        "samples": [
          "scale",
          "flat"
        ]
      },
      "A uses a large title."
    ],
    [
      "Which version creates a clearer call-to-action hierarchy?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Community survey",
        "detail": "Complete the survey",
        "extra": "Closes Friday",
        "samples": [
          "flat",
          "action"
        ]
      },
      "B visually distinguishes the requested action."
    ],
    [
      "Which uses proximity to communicate that the details belong together?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Career panel",
        "detail": "Three guest speakers",
        "extra": "Main hall",
        "samples": [
          "group",
          "loose"
        ]
      },
      "A groups details separately from the heading."
    ],
    [
      "Which layout uses negative space to reduce competition?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Design showcase",
        "detail": "Student work on display",
        "extra": "Gallery 3",
        "samples": [
          "dense",
          "space"
        ]
      },
      "B increases outer space."
    ],
    [
      "Which layout uses a consistent alignment axis?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Research symposium",
        "detail": "Poster session at noon",
        "extra": "Science wing",
        "samples": [
          "aligned",
          "ragged"
        ]
      },
      "A aligns all three text blocks on one left axis."
    ],
    [
      "Which design emphasizes the title using weight rather than size?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Theater production",
        "detail": "Tickets at the door",
        "extra": "Saturday",
        "samples": [
          "flat",
          "weight"
        ]
      },
      "B uses bold title weight without enlarging it."
    ],
    [
      "Which version makes the key behavioral instruction easiest to scan?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Media literacy week",
        "detail": "Check sources before sharing",
        "extra": "Daily challenge",
        "samples": [
          "action",
          "flat"
        ]
      },
      "A accents the requested behavior."
    ],
    [
      "Which layout uses contrast to draw attention to the deadline?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Workshop registration",
        "detail": "Register by May 4",
        "extra": "Room 203",
        "samples": [
          "flat",
          "date"
        ]
      },
      "B isolates the deadline with a colored band."
    ],
    [
      "Which version reduces competing ornamentation?",
      "A",
      [
        "B",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Exhibition opening",
        "detail": "Meet the artists",
        "extra": "Friday • 5 PM",
        "samples": [
          "space",
          "busy"
        ]
      },
      "A removes decorative shapes competing for attention."
    ],
    [
      "Which version gives the title and supporting information distinct size levels?",
      "B",
      [
        "A",
        "Both use the same treatment",
        "Neither contains the information"
      ],
      "Compare only the visual principle named in the question.",
      {
        "kind": "layout",
        "title": "Student conference",
        "detail": "Present your findings",
        "extra": "Session 2",
        "samples": [
          "flat",
          "scale"
        ]
      },
      "B creates size-based hierarchy."
    ]
  ]
};

/* Batch 6: original health and life science rounds */
Object.assign(BANK,{
  "anatomy": {
    "5-6": [
      [
        "Which organ pumps blood around the body?",
        "Heart",
        [
          "Lungs",
          "Stomach",
          "Brain"
        ],
        "Think of the organ that beats.",
        {
          "kind": "anatomy",
          "region": "heart"
        },
        "The heart contracts to move blood through vessels."
      ],
      [
        "Which organs exchange oxygen and carbon dioxide with the air?",
        "Lungs",
        [
          "Kidneys",
          "Liver",
          "Stomach"
        ],
        "Think about breathing.",
        {
          "kind": "anatomy",
          "region": "lungs"
        },
        "The lungs contain tiny air sacs where gases are exchanged."
      ],
      [
        "Which organ controls many body activities and processes information?",
        "Brain",
        [
          "Heart",
          "Liver",
          "Bladder"
        ],
        "It is protected by the skull.",
        {
          "kind": "anatomy",
          "region": "brain"
        },
        "The brain processes information and coordinates many body functions."
      ],
      [
        "Where does most nutrient absorption occur?",
        "Small intestine",
        [
          "Esophagus",
          "Stomach",
          "Large intestine"
        ],
        "Think of the long coiled part of the digestive tract.",
        {
          "kind": "anatomy",
          "region": "small"
        },
        "The small intestine absorbs most nutrients from digested food."
      ],
      [
        "Which organs filter blood and form urine?",
        "Kidneys",
        [
          "Lungs",
          "Heart",
          "Pancreas"
        ],
        "These paired organs regulate water and waste.",
        {
          "kind": "anatomy",
          "region": "kidneys"
        },
        "The kidneys filter blood and adjust water and dissolved substances."
      ],
      [
        "Which organ stores urine before it leaves the body?",
        "Bladder",
        [
          "Stomach",
          "Liver",
          "Small intestine"
        ],
        "It receives urine from the kidneys.",
        {
          "kind": "anatomy",
          "region": "bladder"
        },
        "The urinary bladder stores urine."
      ],
      [
        "Which organ churns food and mixes it with acid?",
        "Stomach",
        [
          "Brain",
          "Bladder",
          "Lungs"
        ],
        "It is part of the digestive tract.",
        {
          "kind": "anatomy",
          "region": "stomach"
        },
        "The stomach mixes food with gastric juices."
      ],
      [
        "Which structure carries food from the mouth toward the stomach?",
        "Esophagus",
        [
          "Trachea",
          "Aorta",
          "Ureter"
        ],
        "It is a muscular food passage.",
        {
          "kind": "anatomy",
          "region": "esophagus"
        },
        "The esophagus moves swallowed food toward the stomach."
      ],
      [
        "Which organ produces bile?",
        "Liver",
        [
          "Gallbladder",
          "Heart",
          "Kidney"
        ],
        "It is a large organ in the upper abdomen.",
        {
          "kind": "anatomy",
          "region": "liver"
        },
        "The liver makes bile; the gallbladder stores and concentrates it."
      ],
      [
        "Which body system supports the body with bones?",
        "Skeletal system",
        [
          "Digestive system",
          "Respiratory system",
          "Endocrine system"
        ],
        "Think of the skeleton.",
        null,
        "Bones provide support, protection and attachment sites for muscles."
      ],
      [
        "Which tissue carries oxygen using hemoglobin?",
        "Blood",
        [
          "Cartilage",
          "Bone",
          "Tendon"
        ],
        "Red cells travel through vessels.",
        null,
        "Hemoglobin in red blood cells carries most oxygen in blood."
      ],
      [
        "Which organ is the body's outer protective covering?",
        "Skin",
        [
          "Liver",
          "Brain",
          "Heart"
        ],
        "It forms a barrier with the environment.",
        null,
        "Skin protects the body and helps regulate temperature."
      ]
    ],
    "7-8": [
      [
        "Which structure separates the chest and abdominal cavities and helps breathing?",
        "Diaphragm",
        [
          "Esophagus",
          "Femur",
          "Aorta"
        ],
        "It is a dome-shaped muscle beneath the lungs.",
        {
          "kind": "anatomy",
          "region": "diaphragm"
        },
        "The diaphragm contracts and flattens during inhalation."
      ],
      [
        "Which vessels generally carry blood away from the heart?",
        "Arteries",
        [
          "Veins",
          "Ureters",
          "Bronchi"
        ],
        "Direction relative to the heart matters.",
        null,
        "Arteries carry blood away from the heart, regardless of oxygen content."
      ],
      [
        "Which microscopic lung structures are the main sites of gas exchange?",
        "Alveoli",
        [
          "Bronchi",
          "Trachea",
          "Vocal folds"
        ],
        "Think of tiny air sacs.",
        null,
        "Alveoli have thin walls and nearby capillaries for gas exchange."
      ],
      [
        "Which organ produces insulin and digestive enzymes?",
        "Pancreas",
        [
          "Spleen",
          "Gallbladder",
          "Bladder"
        ],
        "It has endocrine and digestive functions.",
        {
          "kind": "anatomy",
          "region": "pancreas"
        },
        "The pancreas releases insulin into blood and digestive enzymes into the small intestine."
      ],
      [
        "Which part of the brain helps coordinate balance and movement?",
        "Cerebellum",
        [
          "Medulla",
          "Hypothalamus",
          "Cerebrum"
        ],
        "It lies toward the back and underside of the brain.",
        null,
        "The cerebellum helps coordinate movement and balance."
      ],
      [
        "Which structure connects a muscle to a bone?",
        "Tendon",
        [
          "Ligament",
          "Artery",
          "Neuron"
        ],
        "Think of how a muscle pulls the skeleton.",
        null,
        "A tendon transmits muscular force to bone."
      ],
      [
        "Which structure usually connects one bone to another at a joint?",
        "Ligament",
        [
          "Tendon",
          "Vein",
          "Alveolus"
        ],
        "It stabilizes joints.",
        null,
        "Ligaments connect bones and help stabilize joints."
      ],
      [
        "Which blood cells primarily help fight infection?",
        "White blood cells",
        [
          "Red blood cells",
          "Platelets",
          "Osteocytes"
        ],
        "They are part of immunity.",
        null,
        "White blood cells participate in immune defenses."
      ],
      [
        "Which structures increase the absorptive surface of the small intestine?",
        "Villi",
        [
          "Alveoli",
          "Nephrons",
          "Bronchi"
        ],
        "Think of small fingerlike projections.",
        null,
        "Villi and their microvilli increase absorptive surface area."
      ],
      [
        "Which digestive organ absorbs remaining water and forms stool?",
        "Large intestine",
        [
          "Esophagus",
          "Pancreas",
          "Gallbladder"
        ],
        "It surrounds much of the small intestine.",
        {
          "kind": "anatomy",
          "region": "large"
        },
        "The large intestine absorbs water and electrolytes and helps form stool."
      ],
      [
        "Which organ stores and concentrates bile?",
        "Gallbladder",
        [
          "Liver",
          "Pancreas",
          "Spleen"
        ],
        "It lies beneath the liver.",
        {
          "kind": "anatomy",
          "region": "gallbladder"
        },
        "The gallbladder stores bile made by the liver."
      ],
      [
        "Which structures carry urine from kidneys to the bladder?",
        "Ureters",
        [
          "Urethra",
          "Arteries",
          "Bronchi"
        ],
        "There is normally one from each kidney.",
        {
          "kind": "anatomy",
          "region": "ureters"
        },
        "Ureters propel urine toward the bladder."
      ]
    ],
    "9-12": [
      [
        "Which heart chamber pumps blood into the aorta?",
        "Left ventricle",
        [
          "Right ventricle",
          "Left atrium",
          "Right atrium"
        ],
        "It powers systemic circulation.",
        null,
        "The left ventricle pumps oxygenated blood into the aorta."
      ],
      [
        "Which nephron structure first filters fluid from blood into Bowman's capsule?",
        "Glomerulus",
        [
          "Collecting duct",
          "Loop of Henle",
          "Ureter"
        ],
        "It is a tuft of capillaries.",
        null,
        "Glomerular filtration moves water and small solutes into Bowman's capsule."
      ],
      [
        "Which vessel returns oxygenated blood from the lungs to the heart?",
        "Pulmonary vein",
        [
          "Pulmonary artery",
          "Vena cava",
          "Aorta"
        ],
        "Veins return blood to the heart.",
        null,
        "Pulmonary veins return oxygenated blood to the left atrium."
      ],
      [
        "Which part of the nervous system comprises the brain and spinal cord?",
        "Central nervous system",
        [
          "Peripheral nervous system",
          "Endocrine system",
          "Lymphatic system"
        ],
        "Think of the central processing structures.",
        null,
        "The brain and spinal cord form the central nervous system."
      ],
      [
        "Which tissue lines alveoli and permits rapid diffusion?",
        "Simple squamous epithelium",
        [
          "Stratified squamous epithelium",
          "Skeletal muscle",
          "Dense regular connective tissue"
        ],
        "A thin single layer minimizes diffusion distance.",
        null,
        "Thin simple squamous alveolar cells help gases cross efficiently."
      ],
      [
        "Which gland releases hormones that regulate metabolic rate?",
        "Thyroid",
        [
          "Thymus",
          "Salivary gland",
          "Lacrimal gland"
        ],
        "It lies in the front of the neck.",
        {
          "kind": "anatomy",
          "region": "thyroid"
        },
        "Thyroid hormones help regulate metabolism."
      ],
      [
        "Which pancreatic cells secrete insulin?",
        "Beta cells",
        [
          "Alpha cells",
          "Red blood cells",
          "Goblet cells"
        ],
        "Think of cells within pancreatic islets.",
        null,
        "Beta cells release insulin, which helps regulate blood glucose."
      ],
      [
        "Which bone is found in the upper arm?",
        "Humerus",
        [
          "Femur",
          "Tibia",
          "Radius"
        ],
        "It lies between shoulder and elbow.",
        null,
        "The humerus is the upper arm bone."
      ],
      [
        "Which organ contains the splenic red pulp that removes aging red blood cells?",
        "Spleen",
        [
          "Pancreas",
          "Gallbladder",
          "Thyroid"
        ],
        "It lies on the upper left side of the abdomen.",
        {
          "kind": "anatomy",
          "region": "spleen"
        },
        "The spleen filters blood and helps remove aging red cells."
      ],
      [
        "Which heart valve separates the left atrium from the left ventricle?",
        "Mitral valve",
        [
          "Tricuspid valve",
          "Pulmonary valve",
          "Aortic valve"
        ],
        "It is the left atrioventricular valve.",
        null,
        "The mitral valve allows flow from the left atrium into the left ventricle."
      ],
      [
        "Which structure carries signals across the gap between many neurons using chemical messengers?",
        "Chemical synapse",
        [
          "Tendon",
          "Glomerulus",
          "Alveolus"
        ],
        "Think of neurotransmitters.",
        null,
        "At chemical synapses, neurotransmitters cross a small gap and bind receptors."
      ],
      [
        "Which organ produces many plasma proteins including albumin?",
        "Liver",
        [
          "Lung",
          "Bladder",
          "Thyroid"
        ],
        "It has extensive metabolic functions.",
        {
          "kind": "anatomy",
          "region": "liver"
        },
        "The liver synthesizes albumin and many other circulating proteins."
      ]
    ]
  },
  "muscle": {
    "5-6": [
      [
        "Which muscle is highlighted at the front of the upper arm?",
        "Biceps brachii",
        [
          "Triceps brachii",
          "Quadriceps",
          "Gastrocnemius"
        ],
        "It helps bend the elbow.",
        {
          "kind": "muscle",
          "region": "biceps"
        },
        "The biceps brachii helps flex the elbow and rotate the forearm palm-up."
      ],
      [
        "Which muscle is highlighted at the back of the upper arm?",
        "Triceps brachii",
        [
          "Biceps brachii",
          "Deltoid",
          "Hamstrings"
        ],
        "It helps straighten the elbow.",
        {
          "kind": "muscle",
          "region": "triceps"
        },
        "The triceps brachii extends the elbow."
      ],
      [
        "Which muscle group is highlighted at the front of the thigh?",
        "Quadriceps",
        [
          "Hamstrings",
          "Calf muscles",
          "Abdominals"
        ],
        "It helps straighten the knee.",
        {
          "kind": "muscle",
          "region": "quads"
        },
        "The quadriceps group extends the knee."
      ],
      [
        "Which muscle group is highlighted at the back of the thigh?",
        "Hamstrings",
        [
          "Quadriceps",
          "Pectorals",
          "Biceps"
        ],
        "It helps bend the knee.",
        {
          "kind": "muscle",
          "region": "hamstrings"
        },
        "The hamstrings help flex the knee and most also extend the hip."
      ],
      [
        "Which muscle is highlighted at the shoulder?",
        "Deltoid",
        [
          "Triceps",
          "Rectus abdominis",
          "Gastrocnemius"
        ],
        "It forms the rounded shoulder region.",
        {
          "kind": "muscle",
          "region": "deltoid"
        },
        "The deltoid helps move the arm at the shoulder."
      ],
      [
        "Which muscle is highlighted across the front of the chest?",
        "Pectoralis major",
        [
          "Trapezius",
          "Latissimus dorsi",
          "Quadriceps"
        ],
        "It is a large chest muscle.",
        {
          "kind": "muscle",
          "region": "pecs"
        },
        "Pectoralis major helps bring the upper arm across the body."
      ],
      [
        "Which muscle is highlighted at the front of the abdomen?",
        "Rectus abdominis",
        [
          "Deltoid",
          "Biceps",
          "Trapezius"
        ],
        "It helps curl the trunk forward.",
        {
          "kind": "muscle",
          "region": "abs"
        },
        "Rectus abdominis flexes the trunk."
      ],
      [
        "Which muscle is highlighted in the upper back and neck region?",
        "Trapezius",
        [
          "Pectoralis major",
          "Biceps",
          "Quadriceps"
        ],
        "It helps move the shoulder blades.",
        {
          "kind": "muscle",
          "region": "traps"
        },
        "The trapezius helps position and move the scapulae."
      ],
      [
        "Which muscle is highlighted at the back of the hip?",
        "Gluteus maximus",
        [
          "Biceps",
          "Rectus abdominis",
          "Tibialis anterior"
        ],
        "It helps extend the hip.",
        {
          "kind": "muscle",
          "region": "glutes"
        },
        "Gluteus maximus helps extend the hip."
      ],
      [
        "Which superficial muscle is highlighted at the back of the calf?",
        "Gastrocnemius",
        [
          "Deltoid",
          "Biceps",
          "Rectus abdominis"
        ],
        "It helps point the foot downward.",
        {
          "kind": "muscle",
          "region": "calves"
        },
        "Gastrocnemius contributes to plantar flexion at the ankle."
      ],
      [
        "Which muscle type moves bones at many joints?",
        "Skeletal muscle",
        [
          "Cardiac muscle",
          "Smooth muscle",
          "Cartilage"
        ],
        "Think of muscles attached to the skeleton.",
        null,
        "Skeletal muscles generate movement by pulling on bones and other structures."
      ],
      [
        "Which muscle type forms the muscular wall of the heart?",
        "Cardiac muscle",
        [
          "Smooth muscle",
          "Skeletal muscle",
          "Tendon"
        ],
        "It is adapted to rhythmic contraction.",
        null,
        "Cardiac muscle contracts to pump blood."
      ]
    ],
    "7-8": [
      [
        "Which highlighted broad back muscle helps pull the upper arm toward the body?",
        "Latissimus dorsi",
        [
          "Pectoralis major",
          "Rectus abdominis",
          "Tibialis anterior"
        ],
        "It lies on either side of the lower and middle back.",
        {
          "kind": "muscle",
          "region": "lats"
        },
        "Latissimus dorsi contributes to shoulder adduction and extension."
      ],
      [
        "Which highlighted muscle helps lift the front of the foot toward the shin?",
        "Tibialis anterior",
        [
          "Gastrocnemius",
          "Triceps",
          "Gluteus maximus"
        ],
        "It lies along the front of the lower leg.",
        {
          "kind": "muscle",
          "region": "tibialis"
        },
        "Tibialis anterior dorsiflexes the ankle."
      ],
      [
        "Which highlighted muscles help rotate and side-bend the trunk?",
        "External obliques",
        [
          "Quadriceps",
          "Biceps",
          "Deltoids"
        ],
        "They lie on the sides of the abdomen.",
        {
          "kind": "muscle",
          "region": "obliques"
        },
        "External obliques contribute to trunk rotation and lateral flexion."
      ],
      [
        "Which highlighted muscle helps extend the hip when standing up?",
        "Gluteus maximus",
        [
          "Deltoid",
          "Biceps",
          "Pectoralis major"
        ],
        "Think of the posterior hip.",
        {
          "kind": "muscle",
          "region": "glutes"
        },
        "Gluteus maximus extends the hip."
      ],
      [
        "Which highlighted muscle group contracts to straighten the knee when rising from a chair?",
        "Quadriceps",
        [
          "Hamstrings",
          "Calves",
          "Trapezius"
        ],
        "Look at the anterior thigh.",
        {
          "kind": "muscle",
          "region": "quads"
        },
        "The quadriceps extend the knee."
      ],
      [
        "Which highlighted muscle helps move the arm away from the side of the body?",
        "Deltoid",
        [
          "Triceps",
          "Rectus abdominis",
          "Hamstrings"
        ],
        "Think of shoulder abduction.",
        {
          "kind": "muscle",
          "region": "deltoid"
        },
        "The middle deltoid contributes to shoulder abduction."
      ],
      [
        "Which highlighted muscle helps draw the shoulder blades together?",
        "Trapezius",
        [
          "Pectoralis major",
          "Tibialis anterior",
          "Biceps"
        ],
        "The middle fibers lie on the upper back.",
        {
          "kind": "muscle",
          "region": "traps"
        },
        "Middle trapezius fibers retract the scapulae."
      ],
      [
        "Which muscle type is found in the walls of many digestive organs?",
        "Smooth muscle",
        [
          "Skeletal muscle",
          "Cardiac muscle",
          "Bone"
        ],
        "It often contracts without conscious control.",
        null,
        "Smooth muscle helps move contents through the digestive tract."
      ],
      [
        "What happens to the biceps brachii during active elbow flexion against resistance?",
        "It generates tension",
        [
          "It becomes bone",
          "It stops all activity",
          "It changes into a ligament"
        ],
        "Muscles generate force through contraction.",
        null,
        "The biceps contributes force to elbow flexion; other muscles may assist."
      ],
      [
        "Which term describes bending a joint to decrease its angle?",
        "Flexion",
        [
          "Extension",
          "Abduction",
          "Rotation"
        ],
        "Bending an elbow is an example.",
        null,
        "Flexion generally decreases the angle between joint segments."
      ],
      [
        "Which term describes moving a limb away from the body's midline?",
        "Abduction",
        [
          "Adduction",
          "Flexion",
          "Pronation"
        ],
        "Think away from the middle.",
        null,
        "Abduction is movement away from the midline."
      ],
      [
        "Which structure transmits a skeletal muscle's force to bone?",
        "Tendon",
        [
          "Cartilage",
          "Nerve",
          "Capillary"
        ],
        "It is dense connective tissue.",
        null,
        "Tendons connect muscles to bones and transmit force."
      ]
    ],
    "9-12": [
      [
        "Which highlighted muscle group includes biceps femoris, semitendinosus and semimembranosus?",
        "Hamstrings",
        [
          "Quadriceps",
          "Rotator cuff",
          "Triceps surae"
        ],
        "They lie on the posterior thigh.",
        {
          "kind": "muscle",
          "region": "hamstrings"
        },
        "These are commonly grouped as the hamstrings."
      ],
      [
        "Which highlighted muscle group contains rectus femoris and the three vasti?",
        "Quadriceps",
        [
          "Hamstrings",
          "Rotator cuff",
          "Forearm flexors"
        ],
        "It occupies the anterior thigh.",
        {
          "kind": "muscle",
          "region": "quads"
        },
        "Quadriceps femoris consists of rectus femoris and vastus medialis, lateralis and intermedius."
      ],
      [
        "Which highlighted muscle crosses both the knee and ankle joints?",
        "Gastrocnemius",
        [
          "Soleus",
          "Tibialis anterior",
          "Gluteus maximus"
        ],
        "It originates above the knee.",
        {
          "kind": "muscle",
          "region": "calves"
        },
        "Gastrocnemius crosses both joints; soleus does not cross the knee."
      ],
      [
        "Which highlighted muscle contributes to humeral adduction and medial rotation?",
        "Latissimus dorsi",
        [
          "Tibialis anterior",
          "Rectus abdominis",
          "Gastrocnemius"
        ],
        "It is a broad posterior trunk muscle.",
        {
          "kind": "muscle",
          "region": "lats"
        },
        "Latissimus dorsi adducts, extends and medially rotates the humerus."
      ],
      [
        "Which highlighted muscle is a major elbow extensor?",
        "Triceps brachii",
        [
          "Brachialis",
          "Biceps brachii",
          "Brachioradialis"
        ],
        "Its tendons insert on the olecranon.",
        {
          "kind": "muscle",
          "region": "triceps"
        },
        "Triceps brachii extends the elbow."
      ],
      [
        "Which highlighted muscle can supinate the forearm, especially when the elbow is flexed?",
        "Biceps brachii",
        [
          "Triceps brachii",
          "Pectoralis major",
          "Deltoid"
        ],
        "It attaches to the radius.",
        {
          "kind": "muscle",
          "region": "biceps"
        },
        "Biceps brachii contributes to forearm supination and elbow flexion."
      ],
      [
        "Which muscle is part of the rotator cuff?",
        "Supraspinatus",
        [
          "Pectoralis major",
          "Triceps brachii",
          "Latissimus dorsi"
        ],
        "The cuff stabilizes the shoulder joint.",
        null,
        "Supraspinatus is one of four rotator cuff muscles."
      ],
      [
        "What type of contraction produces tension with no appreciable change in overall muscle length?",
        "Isometric",
        [
          "Concentric",
          "Eccentric",
          "Passive diffusion"
        ],
        "Think of holding a fixed position.",
        null,
        "Isometric contraction generates tension without appreciable change in muscle length."
      ],
      [
        "Which contractile unit lies between two Z discs in striated muscle?",
        "Sarcomere",
        [
          "Neuron",
          "Alveolus",
          "Nephron"
        ],
        "It contains organized actin and myosin filaments.",
        null,
        "The sarcomere is the repeating contractile unit of striated muscle."
      ],
      [
        "Which ion binds to troponin to help initiate skeletal muscle contraction?",
        "Calcium",
        [
          "Sodium",
          "Chloride",
          "Iodide"
        ],
        "It is released from the sarcoplasmic reticulum.",
        null,
        "Calcium binds troponin, allowing actin and myosin interaction."
      ],
      [
        "Which term means straightening a joint by increasing its angle?",
        "Extension",
        [
          "Flexion",
          "Adduction",
          "Supination"
        ],
        "Consider straightening the elbow.",
        null,
        "Extension typically increases the angle at a joint."
      ],
      [
        "Which molecule directly supplies energy for myosin cross-bridge cycling?",
        "ATP",
        [
          "DNA",
          "Hemoglobin",
          "Bile"
        ],
        "Think of the cell's immediate energy currency.",
        null,
        "ATP hydrolysis powers myosin cycling and ATP binding permits detachment."
      ]
    ]
  },
  "nutrition": {
    "5-6": [
      [
        "Major nutrients — match each term to its role or description.",
        [
          [
            "Carbohydrate",
            "Common source of glucose for energy"
          ],
          [
            "Protein",
            "Provides amino acids for building body proteins"
          ],
          [
            "Fat",
            "Provides fatty acids and helps absorb fat-soluble vitamins"
          ],
          [
            "Water",
            "Supports fluid balance and temperature regulation"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Food components — match each term to its role or description.",
        [
          [
            "Fiber",
            "Carbohydrate component that supports bowel function"
          ],
          [
            "Calcium",
            "Mineral important for bones and teeth"
          ],
          [
            "Iron",
            "Mineral needed for hemoglobin"
          ],
          [
            "Vitamin C",
            "Vitamin needed for normal collagen formation"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Vitamin basics — match each term to its role or description.",
        [
          [
            "Vitamin A",
            "Supports normal vision"
          ],
          [
            "Vitamin D",
            "Helps the body absorb calcium"
          ],
          [
            "Vitamin K",
            "Needed for normal blood clotting"
          ],
          [
            "Vitamin B12",
            "Supports normal nerve function and red cell formation"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Hydration and minerals — match each term to its role or description.",
        [
          [
            "Water",
            "Main fluid in the body"
          ],
          [
            "Sodium",
            "Electrolyte important in extracellular fluid balance"
          ],
          [
            "Potassium",
            "Major electrolyte inside cells"
          ],
          [
            "Iodine",
            "Needed to make thyroid hormones"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Nutrient examples — match each term to its role or description.",
        [
          [
            "Oats",
            "Example of a whole grain"
          ],
          [
            "Lentils",
            "Example of a legume"
          ],
          [
            "Orange",
            "Example of a citrus fruit"
          ],
          [
            "Broccoli",
            "Example of a cruciferous vegetable"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Digestion — match each term to its role or description.",
        [
          [
            "Stomach",
            "Mixes food with acid"
          ],
          [
            "Small intestine",
            "Absorbs most nutrients"
          ],
          [
            "Large intestine",
            "Absorbs remaining water and helps form stool"
          ],
          [
            "Salivary glands",
            "Release saliva into the mouth"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Food label vocabulary — match each term to its role or description.",
        [
          [
            "Serving size",
            "Reference amount for label values"
          ],
          [
            "Total carbohydrate",
            "Includes sugars starches and fiber"
          ],
          [
            "Ingredients list",
            "Lists ingredients in descending weight order in U.S. packaged foods"
          ],
          [
            "Allergen statement",
            "Identifies specified major food allergens when present under U.S. labeling rules"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Balanced meals — match each term to its role or description.",
        [
          [
            "Whole grains",
            "Food group including brown rice and oats"
          ],
          [
            "Vegetables",
            "Food group including carrots and spinach"
          ],
          [
            "Fruits",
            "Food group including apples and pears"
          ],
          [
            "Protein foods",
            "Food group including eggs and fish"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Food storage vocabulary — match each term to its role or description.",
        [
          [
            "Refrigeration",
            "Keeping perishable food cold"
          ],
          [
            "Freezing",
            "Storing food below its freezing point"
          ],
          [
            "Cross-contamination",
            "Transfer of harmful microbes between surfaces or foods"
          ],
          [
            "Handwashing",
            "Cleaning hands with soap and water"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Types of nutrients — match each term to its role or description.",
        [
          [
            "Macronutrient",
            "Nutrient needed in relatively large amounts"
          ],
          [
            "Micronutrient",
            "Vitamin or mineral needed in relatively small amounts"
          ],
          [
            "Mineral",
            "Inorganic nutrient such as calcium"
          ],
          [
            "Vitamin",
            "Organic nutrient such as vitamin C"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Body fuel — match each term to its role or description.",
        [
          [
            "Glucose",
            "Simple sugar used by cells for energy"
          ],
          [
            "Glycogen",
            "Stored carbohydrate in liver and muscle"
          ],
          [
            "Amino acid",
            "Building block of proteins"
          ],
          [
            "Fatty acid",
            "Building block of many lipids"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Food variety — match each term to its role or description.",
        [
          [
            "Beans",
            "Legume rich in protein and fiber"
          ],
          [
            "Milk",
            "Dairy food commonly providing calcium"
          ],
          [
            "Salmon",
            "Fish containing omega-3 fats"
          ],
          [
            "Sweet potato",
            "Vegetable often rich in beta-carotene"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ]
    ],
    "7-8": [
      [
        "Digestive enzymes — match each term to its role or description.",
        [
          [
            "Amylase",
            "Breaks down starch"
          ],
          [
            "Protease",
            "Breaks down proteins"
          ],
          [
            "Lipase",
            "Breaks down fats"
          ],
          [
            "Lactase",
            "Breaks down lactose"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Mineral functions — match each term to its role or description.",
        [
          [
            "Iron",
            "Component of hemoglobin"
          ],
          [
            "Calcium",
            "Major mineral in bone"
          ],
          [
            "Iodine",
            "Component of thyroid hormones"
          ],
          [
            "Zinc",
            "Supports many enzymes and normal immune function"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Vitamin functions — match each term to its role or description.",
        [
          [
            "Folate",
            "Supports DNA synthesis and cell division"
          ],
          [
            "Vitamin C",
            "Supports collagen formation and nonheme iron absorption"
          ],
          [
            "Vitamin D",
            "Supports calcium absorption"
          ],
          [
            "Vitamin K",
            "Supports activation of clotting proteins"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Macronutrient building blocks — match each term to its role or description.",
        [
          [
            "Monosaccharide",
            "Single sugar unit"
          ],
          [
            "Amino acid",
            "Building block of protein"
          ],
          [
            "Triglyceride",
            "Glycerol joined to three fatty acids"
          ],
          [
            "Starch",
            "Plant storage polysaccharide"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Fiber and digestion — match each term to its role or description.",
        [
          [
            "Soluble fiber",
            "Fiber that can dissolve or disperse in water"
          ],
          [
            "Insoluble fiber",
            "Fiber that does not dissolve in water"
          ],
          [
            "Peristalsis",
            "Wave-like contractions moving digestive contents"
          ],
          [
            "Microbiota",
            "Community of microorganisms in a habitat"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Food labels and safety — match each term to its role or description.",
        [
          [
            "Percent Daily Value",
            "Label value showing contribution to a reference daily amount"
          ],
          [
            "Added sugars",
            "Sugars added during processing or preparation"
          ],
          [
            "Ingredient list",
            "Names food ingredients by descending weight"
          ],
          [
            "Expiration labeling",
            "Date information whose meaning depends on the type of label"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Fat terminology — match each term to its role or description.",
        [
          [
            "Saturated fatty acid",
            "Has no carbon-carbon double bonds"
          ],
          [
            "Monounsaturated fatty acid",
            "Has one carbon-carbon double bond"
          ],
          [
            "Polyunsaturated fatty acid",
            "Has more than one carbon-carbon double bond"
          ],
          [
            "Essential fatty acid",
            "Fatty acid the body cannot synthesize in sufficient amounts"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Absorption — match each term to its role or description.",
        [
          [
            "Villi",
            "Intestinal projections increasing surface area"
          ],
          [
            "Bile",
            "Fluid that helps emulsify fat"
          ],
          [
            "Pancreatic enzymes",
            "Digestive catalysts secreted into the small intestine"
          ],
          [
            "Lymphatic lacteals",
            "Vessels absorbing many dietary lipid products"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Food science — match each term to its role or description.",
        [
          [
            "Pasteurization",
            "Controlled heat treatment reducing harmful microorganisms"
          ],
          [
            "Fermentation",
            "Microbial conversion of food components"
          ],
          [
            "Emulsification",
            "Dispersing droplets of one liquid in another"
          ],
          [
            "Fortification",
            "Adding nutrients to a food"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Carbohydrate types — match each term to its role or description.",
        [
          [
            "Glucose",
            "Single sugar"
          ],
          [
            "Sucrose",
            "Disaccharide of glucose and fructose"
          ],
          [
            "Lactose",
            "Disaccharide of glucose and galactose"
          ],
          [
            "Cellulose",
            "Structural plant polysaccharide"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Nutrition vocabulary — match each term to its role or description.",
        [
          [
            "Nutrient density",
            "Amount of beneficial nutrients relative to energy or food quantity"
          ],
          [
            "Dietary variety",
            "Eating different foods across time"
          ],
          [
            "Hydration",
            "Maintaining body fluid balance"
          ],
          [
            "Food allergy",
            "Immune reaction to a food component"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Electrolytes — match each term to its role or description.",
        [
          [
            "Sodium",
            "Principal extracellular positive ion"
          ],
          [
            "Potassium",
            "Principal intracellular positive ion"
          ],
          [
            "Chloride",
            "Major extracellular negative ion"
          ],
          [
            "Magnesium",
            "Mineral involved in many ATP-dependent enzymes"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ]
    ],
    "9-12": [
      [
        "Energy metabolism — match each term to its role or description.",
        [
          [
            "Glycolysis",
            "Pathway splitting glucose into pyruvate"
          ],
          [
            "Glycogenesis",
            "Formation of glycogen"
          ],
          [
            "Glycogenolysis",
            "Breakdown of glycogen"
          ],
          [
            "Gluconeogenesis",
            "Formation of glucose from noncarbohydrate precursors"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Micronutrient chemistry — match each term to its role or description.",
        [
          [
            "Retinol",
            "Form of vitamin A"
          ],
          [
            "Ascorbic acid",
            "Vitamin C"
          ],
          [
            "Cholecalciferol",
            "Vitamin D3"
          ],
          [
            "Cobalamin",
            "Vitamin B12 family"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Minerals and physiology — match each term to its role or description.",
        [
          [
            "Iron",
            "Metal in heme that binds oxygen in hemoglobin"
          ],
          [
            "Iodine",
            "Element incorporated into thyroid hormones"
          ],
          [
            "Phosphorus",
            "Component of phosphate groups in ATP"
          ],
          [
            "Calcium",
            "Ion involved in muscle contraction and bone structure"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Protein metabolism — match each term to its role or description.",
        [
          [
            "Essential amino acid",
            "Amino acid required from the diet"
          ],
          [
            "Peptide bond",
            "Covalent linkage between amino acids"
          ],
          [
            "Denaturation",
            "Loss of normal protein folding without necessarily breaking peptide bonds"
          ],
          [
            "Proteolysis",
            "Enzymatic cleavage of proteins"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Lipid physiology — match each term to its role or description.",
        [
          [
            "Chylomicron",
            "Lipoprotein transporting absorbed dietary lipids"
          ],
          [
            "Bile salts",
            "Amphipathic molecules assisting fat digestion and absorption"
          ],
          [
            "Micelle",
            "Aggregate that helps deliver lipid digestion products to intestinal cells"
          ],
          [
            "Phospholipid",
            "Major membrane lipid with a polar head and nonpolar tails"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Digestive regulation — match each term to its role or description.",
        [
          [
            "Gastrin",
            "Hormone stimulating gastric acid secretion"
          ],
          [
            "Secretin",
            "Hormone promoting pancreatic bicarbonate secretion"
          ],
          [
            "Cholecystokinin",
            "Hormone promoting gallbladder contraction and pancreatic enzyme secretion"
          ],
          [
            "Insulin",
            "Hormone promoting glucose uptake in responsive tissues"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Absorption pathways — match each term to its role or description.",
        [
          [
            "Portal vein",
            "Carries much absorbed water-soluble nutrient material toward the liver"
          ],
          [
            "Lacteal",
            "Lymphatic capillary absorbing many dietary lipid particles"
          ],
          [
            "Brush border",
            "Microvilli-bearing surface of intestinal absorptive cells"
          ],
          [
            "Enterocyte",
            "Absorptive epithelial cell of the intestine"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Vitamin solubility — match each term to its role or description.",
        [
          [
            "Vitamin E",
            "Fat-soluble antioxidant vitamin"
          ],
          [
            "Vitamin B1",
            "Water-soluble thiamin"
          ],
          [
            "Vitamin B2",
            "Water-soluble riboflavin"
          ],
          [
            "Vitamin K",
            "Fat-soluble vitamin involved in clotting"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Food science processes — match each term to its role or description.",
        [
          [
            "Maillard reaction",
            "Browning involving reducing sugars and amino groups"
          ],
          [
            "Gelatinization",
            "Swelling of starch granules during heating with water"
          ],
          [
            "Oxidation",
            "Electron loss that can contribute to fat rancidity"
          ],
          [
            "Hydrolysis",
            "Bond cleavage involving water"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Evaluating claims — match each term to its role or description.",
        [
          [
            "Correlation",
            "Statistical association without proving causation"
          ],
          [
            "Randomization",
            "Assignment by chance to reduce systematic group differences"
          ],
          [
            "Confounder",
            "Factor associated with both exposure and outcome that may distort an association"
          ],
          [
            "Sample size",
            "Number of observed units or participants"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Food access concepts — match each term to its role or description.",
        [
          [
            "Food security",
            "Reliable access to sufficient safe nutritious food"
          ],
          [
            "Food availability",
            "Presence of food in a community or supply system"
          ],
          [
            "Food affordability",
            "Ability to obtain food within financial resources"
          ],
          [
            "Food accessibility",
            "Ability to reach and obtain available food"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ],
      [
        "Cellular energy terms — match each term to its role or description.",
        [
          [
            "ATP",
            "Immediate energy currency of cells"
          ],
          [
            "Mitochondrion",
            "Organelle where most aerobic ATP production occurs"
          ],
          [
            "NADH",
            "Electron carrier used in energy metabolism"
          ],
          [
            "Oxygen",
            "Final electron acceptor in aerobic mitochondrial electron transport"
          ]
        ],
        "These matches describe specific concepts, not whether a food is good or bad. Many foods contain several nutrients."
      ]
    ]
  }
});

/* Batch 7: career and practical skills */
Object.assign(BANK,{
  "career": {
    "5-6": [
      [
        "A school needs new shelves built to a drawing. Who commonly builds and fits wood structures?",
        "Carpenter",
        [
          "Librarian",
          "Veterinarian",
          "Graphic designer"
        ],
        "Think about working with wood and measurements.",
        null,
        "Carpenters measure, cut and assemble wooden structures."
      ],
      [
        "Who helps people find books and reliable information in a library?",
        "Librarian",
        [
          "Electrician",
          "Welder",
          "Baker"
        ],
        "Think about organizing information.",
        null,
        "Librarians help people access and evaluate information."
      ],
      [
        "A pet needs a medical examination. Which professional is trained to diagnose and treat animal illnesses?",
        "Veterinarian",
        [
          "Architect",
          "Machinist",
          "Journalist"
        ],
        "Think of animal health.",
        null,
        "Veterinarians provide medical care for animals."
      ],
      [
        "Who plans the visual appearance of posters, logos and brochures?",
        "Graphic designer",
        [
          "Plumber",
          "Geologist",
          "Mechanic"
        ],
        "Think of typography, color and layout.",
        null,
        "Graphic designers communicate information visually."
      ],
      [
        "Who prepares and bakes bread in a commercial kitchen?",
        "Baker",
        [
          "Surveyor",
          "Accountant",
          "Electrician"
        ],
        "Think of dough and ovens.",
        null,
        "Bakers prepare baked goods using recipes and equipment."
      ],
      [
        "A building has leaking water pipes. Which trade commonly repairs them?",
        "Plumber",
        [
          "Photographer",
          "Editor",
          "Forester"
        ],
        "Think of water supply and drainage.",
        null,
        "Plumbers install and repair piping systems."
      ],
      [
        "Who studies rocks and Earth's materials?",
        "Geologist",
        [
          "Musician",
          "Dental hygienist",
          "Illustrator"
        ],
        "Think about Earth science.",
        null,
        "Geologists study Earth's materials and processes."
      ],
      [
        "Who creates instructions that computers can execute?",
        "Software developer",
        [
          "Florist",
          "Carpenter",
          "Paramedic"
        ],
        "Think of writing and testing code.",
        null,
        "Software developers create and maintain software."
      ],
      [
        "Who photographs an event for a school publication?",
        "Photographer",
        [
          "Machinist",
          "Electrician",
          "Dietitian"
        ],
        "Think of cameras and composition.",
        null,
        "Photographers capture and edit images."
      ],
      [
        "Who designs a building's layout and appearance while considering its use?",
        "Architect",
        [
          "Baker",
          "Librarian",
          "Automotive technician"
        ],
        "Think of building plans.",
        null,
        "Architects design buildings and coordinate with other specialists."
      ],
      [
        "Who maintains vehicle engines, brakes and other systems?",
        "Automotive technician",
        [
          "Archivist",
          "Interpreter",
          "Graphic designer"
        ],
        "Think of vehicle maintenance.",
        null,
        "Automotive technicians inspect and repair vehicle systems."
      ],
      [
        "Who teaches people to play instruments and read music in school?",
        "Music teacher",
        [
          "Meteorologist",
          "Accountant",
          "Plumber"
        ],
        "Think of musical instruction.",
        null,
        "Music teachers help learners develop musical knowledge and skills."
      ]
    ],
    "7-8": [
      [
        "A farm wants to monitor crop water needs and soil conditions. Which professional specializes in crop and soil management?",
        "Agronomist",
        [
          "Court reporter",
          "Animator",
          "Audio engineer"
        ],
        "Think of plant production and soils.",
        null,
        "Agronomists apply crop and soil science to agricultural decisions."
      ],
      [
        "Who uses instruments and observations to study weather and forecast atmospheric conditions?",
        "Meteorologist",
        [
          "Anthropologist",
          "Machinist",
          "Dental hygienist"
        ],
        "Think of atmospheric science.",
        null,
        "Meteorologists study the atmosphere and weather."
      ],
      [
        "A metal fabrication shop needs two steel pieces joined by a controlled fusion process. Which trade is most relevant?",
        "Welder",
        [
          "Bookkeeper",
          "Cartographer",
          "Translator"
        ],
        "Think of joining metal.",
        null,
        "Welders join materials using appropriate welding processes."
      ],
      [
        "Who creates maps and visualizes geographic data?",
        "Cartographer",
        [
          "Chef",
          "Pharmacist",
          "Sound technician"
        ],
        "Think of spatial information.",
        null,
        "Cartographers create and interpret maps."
      ],
      [
        "A company needs help recording transactions and checking financial records. Which role is most directly related?",
        "Accountant",
        [
          "Landscape designer",
          "Electrician",
          "Animator"
        ],
        "Think of financial records.",
        null,
        "Accountants prepare and analyze financial information."
      ],
      [
        "Who installs and services electrical wiring in buildings?",
        "Electrician",
        [
          "Journalist",
          "Veterinarian",
          "Survey researcher"
        ],
        "Think of circuits and building systems.",
        null,
        "Electricians work on electrical installation and maintenance."
      ],
      [
        "A museum must preserve old records and make them searchable. Who specializes in managing historical records?",
        "Archivist",
        [
          "Mason",
          "Optician",
          "Web animator"
        ],
        "Think about long-term records preservation.",
        null,
        "Archivists organize, preserve and provide access to records."
      ],
      [
        "Who creates moving images by arranging frames or computer-generated poses?",
        "Animator",
        [
          "Plumber",
          "Forester",
          "Bookkeeper"
        ],
        "Think about motion in visual storytelling.",
        null,
        "Animators create moving visual sequences."
      ],
      [
        "Who helps manage forest resources using knowledge of ecology and trees?",
        "Forester",
        [
          "Dental assistant",
          "Sound editor",
          "Bank teller"
        ],
        "Think about forest management.",
        null,
        "Foresters plan and manage forest resources."
      ],
      [
        "Who measures property boundaries and land positions using specialized instruments?",
        "Land surveyor",
        [
          "Pastry chef",
          "Copy editor",
          "Paramedic"
        ],
        "Think about precise land measurements.",
        null,
        "Land surveyors measure and document land boundaries and features."
      ],
      [
        "A concert has poor sound balance. Who commonly adjusts mixing levels and microphones?",
        "Audio technician",
        [
          "Geologist",
          "Accountant",
          "Mason"
        ],
        "Think of the mixing console.",
        null,
        "Audio technicians operate sound equipment."
      ],
      [
        "Which career focuses on translating spoken or signed communication between languages?",
        "Interpreter",
        [
          "Illustrator",
          "Machinist",
          "Chemist"
        ],
        "Think of live communication.",
        null,
        "Interpreters convey spoken or signed communication between languages."
      ]
    ],
    "9-12": [
      [
        "A factory wants to improve a production workflow and reduce wasted time while maintaining quality. Which engineering specialty is most directly relevant?",
        "Industrial engineer",
        [
          "Marine biologist",
          "Archivist",
          "Music teacher"
        ],
        "Think of optimizing systems and processes.",
        null,
        "Industrial engineers improve integrated production and service systems."
      ],
      [
        "A city needs a safe bridge design. Which engineering specialty focuses on load-bearing structures?",
        "Structural engineer",
        [
          "Software tester",
          "Food scientist",
          "Graphic designer"
        ],
        "Think of forces, loads and construction.",
        null,
        "Structural engineers analyze and design load-bearing structures."
      ],
      [
        "A hospital laboratory needs someone to analyze patient specimens for diagnostic information. Which role fits?",
        "Medical laboratory scientist",
        [
          "Cartographer",
          "Audio technician",
          "Financial analyst"
        ],
        "Think of laboratory diagnostic testing.",
        null,
        "Medical laboratory scientists perform and interpret laboratory tests within their professional scope."
      ],
      [
        "A team must assess whether a web interface works well for users. Which role commonly conducts usability research and designs interaction improvements?",
        "UX designer",
        [
          "Welder",
          "Forester",
          "Tax preparer"
        ],
        "Think of user experience.",
        null,
        "UX designers study user needs and design usable interactions."
      ],
      [
        "A company needs to investigate suspicious network activity and improve defenses. Which role is most relevant?",
        "Cybersecurity analyst",
        [
          "Baker",
          "Landscape architect",
          "Music composer"
        ],
        "Think of protecting digital systems.",
        null,
        "Cybersecurity analysts monitor and help protect information systems."
      ],
      [
        "A researcher analyzes survey data to quantify uncertainty and identify patterns. Which career specializes in statistical methods?",
        "Statistician",
        [
          "Electrician",
          "Photographer",
          "Plumber"
        ],
        "Think of inference and data analysis.",
        null,
        "Statisticians develop and apply methods for analyzing data and uncertainty."
      ],
      [
        "Which specialist develops and tests materials for properties such as strength, corrosion resistance and conductivity?",
        "Materials engineer",
        [
          "Interpreter",
          "Librarian",
          "Account clerk"
        ],
        "Think of the properties of materials.",
        null,
        "Materials engineers study and develop materials for specific uses."
      ],
      [
        "A food producer needs to evaluate product texture, shelf life and processing. Which career applies science to food production?",
        "Food scientist",
        [
          "Archivist",
          "Surveyor",
          "Civil drafter"
        ],
        "Think of chemistry and biology applied to foods.",
        null,
        "Food scientists study food properties, processing and safety."
      ],
      [
        "A watershed project needs to model streamflow and groundwater movement. Which scientist specializes in water movement and distribution?",
        "Hydrologist",
        [
          "Sound engineer",
          "Animator",
          "Accountant"
        ],
        "Think of water systems.",
        null,
        "Hydrologists study water distribution and movement."
      ],
      [
        "A business needs to plan how inventory moves from suppliers through warehouses to customers. Which role is most directly related?",
        "Logistics specialist",
        [
          "Veterinarian",
          "Illustrator",
          "Meteorologist"
        ],
        "Think about supply chains.",
        null,
        "Logistics specialists coordinate the movement and storage of goods."
      ],
      [
        "A manufacturer needs precise computer-controlled machining of metal components. Which role commonly sets up and operates CNC equipment?",
        "CNC machinist",
        [
          "School counselor",
          "Journalist",
          "Interpreter"
        ],
        "Think of computer-controlled cutting equipment.",
        null,
        "CNC machinists set up and operate computer numerical control machines."
      ],
      [
        "A project manager wants a shared document explaining who will do each task and when. Which skill is most useful across careers?",
        "Project planning",
        [
          "Typing speed",
          "File compression",
          "Color correction"
        ],
        "Think of responsibilities and milestones.",
        null,
        "Project planning clarifies scope, responsibilities and deadlines."
      ]
    ]
  },
  "budget": {
    "5-6": [
      [
        "An art club has $20.00 available. After paying all listed costs, how much remains?",
        "$9.25",
        [
          "$10.25",
          "$8.25",
          "$11.25"
        ],
        "Subtract the combined costs from the available money.",
        {
          "kind": "budget",
          "lines": [
            [
              "Available",
              "$20.00"
            ],
            [
              "Paper",
              "$6.50"
            ],
            [
              "Markers",
              "$4.25"
            ]
          ]
        },
        "$20.00 − $10.75 = $9.25."
      ],
      [
        "School store: What is the total cost? No tax or other fees apply.",
        "$7.50",
        [
          "$8.50",
          "$6.50",
          "$9.50"
        ],
        "Multiply each unit price by its quantity, then add.",
        {
          "kind": "budget",
          "lines": [
            [
              "4 × Pencil",
              "$0.75 each"
            ],
            [
              "2 × Notebook",
              "$2.25 each"
            ]
          ]
        },
        "$3.00 + $4.50 = $7.50."
      ],
      [
        "A board game fund has $35.00 available. After paying all listed costs, how much remains?",
        "$11.00",
        [
          "$12.00",
          "$10.00",
          "$13.00"
        ],
        "Subtract the combined costs from the available money.",
        {
          "kind": "budget",
          "lines": [
            [
              "Available",
              "$35.00"
            ],
            [
              "Game",
              "$24.00"
            ]
          ]
        },
        "$35.00 − $24.00 = $11.00."
      ],
      [
        "Garden supplies: What is the total cost? No tax or other fees apply.",
        "$8.50",
        [
          "$9.50",
          "$7.50",
          "$10.50"
        ],
        "Multiply each unit price by its quantity, then add.",
        {
          "kind": "budget",
          "lines": [
            [
              "3 × Seed packet",
              "$1.50 each"
            ],
            [
              "2 × Pot",
              "$2.00 each"
            ]
          ]
        },
        "$4.50 + $4.00 = $8.50."
      ],
      [
        "Book fund: How much must be set aside each week to meet the goal in exactly 4 weeks?",
        "$5.00",
        [
          "$6.00",
          "$4.00",
          "$7.00"
        ],
        "Subtract the amount already saved, then divide by the number of weeks.",
        {
          "kind": "budget",
          "lines": [
            [
              "Goal",
              "$30.00"
            ],
            [
              "Already saved",
              "$10.00"
            ],
            [
              "Weeks",
              "4"
            ]
          ]
        },
        "($30.00 − $10.00) ÷ 4 = $5.00."
      ],
      [
        "A pack of sketchbooks: What is the cost per item if the package cost is divided equally?",
        "$2.00",
        [
          "$2.50",
          "$1.50",
          "$3.00"
        ],
        "Divide the package price by the number of items.",
        {
          "kind": "budget",
          "lines": [
            [
              "Package cost",
              "$12.00"
            ],
            [
              "Items",
              "6"
            ]
          ]
        },
        "$12.00 ÷ 6 = $2.00."
      ],
      [
        "A class celebration has $50.00 available. After paying all listed costs, how much remains?",
        "$22.25",
        [
          "$23.25",
          "$21.25",
          "$24.25"
        ],
        "Subtract the combined costs from the available money.",
        {
          "kind": "budget",
          "lines": [
            [
              "Available",
              "$50.00"
            ],
            [
              "Decorations",
              "$15.00"
            ],
            [
              "Supplies",
              "$12.75"
            ]
          ]
        },
        "$50.00 − $27.75 = $22.25."
      ],
      [
        "Craft kit: What is the total cost? No tax or other fees apply.",
        "$8.75",
        [
          "$9.75",
          "$7.75",
          "$10.75"
        ],
        "Multiply each unit price by its quantity, then add.",
        {
          "kind": "budget",
          "lines": [
            [
              "2 × Bead pack",
              "$2.50 each"
            ],
            [
              "3 × Cord",
              "$1.25 each"
            ]
          ]
        },
        "$5.00 + $3.75 = $8.75."
      ],
      [
        "A $20 art kit originally costs $20.00. What is the price after the listed discount, before tax?",
        "$15.00",
        [
          "$16.00",
          "$14.00",
          "$17.00"
        ],
        "Calculate the discount amount and subtract it from the original price.",
        {
          "kind": "budget",
          "lines": [
            [
              "Original price",
              "$20.00"
            ],
            [
              "Discount",
              "25%"
            ]
          ]
        },
        "$20.00 × 75% = $15.00."
      ],
      [
        "A field trip activity fund has $60.00 available. After paying all listed costs, how much remains?",
        "$15.50",
        [
          "$16.50",
          "$14.50",
          "$17.50"
        ],
        "Subtract the combined costs from the available money.",
        {
          "kind": "budget",
          "lines": [
            [
              "Available",
              "$60.00"
            ],
            [
              "Tickets",
              "$36.00"
            ],
            [
              "Materials",
              "$8.50"
            ]
          ]
        },
        "$60.00 − $44.50 = $15.50."
      ],
      [
        "Classroom game fund: How much must be set aside each week to meet the goal in exactly 6 weeks?",
        "$6.00",
        [
          "$7.00",
          "$5.00",
          "$8.00"
        ],
        "Subtract the amount already saved, then divide by the number of weeks.",
        {
          "kind": "budget",
          "lines": [
            [
              "Goal",
              "$48.00"
            ],
            [
              "Already saved",
              "$12.00"
            ],
            [
              "Weeks",
              "6"
            ]
          ]
        },
        "($48.00 − $12.00) ÷ 6 = $6.00."
      ],
      [
        "A pack of glue sticks: What is the cost per item if the package cost is divided equally?",
        "$1.50",
        [
          "$2.00",
          "$1.00",
          "$2.50"
        ],
        "Divide the package price by the number of items.",
        {
          "kind": "budget",
          "lines": [
            [
              "Package cost",
              "$9.00"
            ],
            [
              "Items",
              "6"
            ]
          ]
        },
        "$9.00 ÷ 6 = $1.50."
      ]
    ],
    "7-8": [
      [
        "A student club has $120.00 available. After paying all listed costs, how much remains?",
        "$42.25",
        [
          "$43.25",
          "$41.25",
          "$44.25"
        ],
        "Subtract the combined costs from the available money.",
        {
          "kind": "budget",
          "lines": [
            [
              "Available",
              "$120.00"
            ],
            [
              "Materials",
              "$36.50"
            ],
            [
              "Printing",
              "$18.75"
            ],
            [
              "Room supplies",
              "$22.50"
            ]
          ]
        },
        "$120.00 − $77.75 = $42.25."
      ],
      [
        "A practice equipment bag originally costs $48.00. What is the price after the listed discount, before tax?",
        "$40.80",
        [
          "$41.80",
          "$39.80",
          "$42.80"
        ],
        "Calculate the discount amount and subtract it from the original price.",
        {
          "kind": "budget",
          "lines": [
            [
              "Original price",
              "$48.00"
            ],
            [
              "Discount",
              "15%"
            ]
          ]
        },
        "$48.00 × 85% = $40.80."
      ],
      [
        "A fictional supply purchase: What is the total including the stated hypothetical sales tax?",
        "$81.00",
        [
          "$82.00",
          "$80.00",
          "$83.00"
        ],
        "Multiply the subtotal by the tax rate, then add the tax.",
        {
          "kind": "budget",
          "lines": [
            [
              "Subtotal",
              "$75.00"
            ],
            [
              "Practice tax rate",
              "8%"
            ]
          ]
        },
        "$75.00 + $6.00 = $81.00."
      ],
      [
        "A box of folders: What is the cost per item if the package cost is divided equally?",
        "$1.25",
        [
          "$1.75",
          "$0.75",
          "$2.25"
        ],
        "Divide the package price by the number of items.",
        {
          "kind": "budget",
          "lines": [
            [
              "Package cost",
              "$18.75"
            ],
            [
              "Items",
              "15"
            ]
          ]
        },
        "$18.75 ÷ 15 = $1.25."
      ],
      [
        "A class project fund: How much must be set aside each week to meet the goal in exactly 8 weeks?",
        "$15.00",
        [
          "$16.00",
          "$14.00",
          "$17.00"
        ],
        "Subtract the amount already saved, then divide by the number of weeks.",
        {
          "kind": "budget",
          "lines": [
            [
              "Goal",
              "$150.00"
            ],
            [
              "Already saved",
              "$30.00"
            ],
            [
              "Weeks",
              "8"
            ]
          ]
        },
        "($150.00 − $30.00) ÷ 8 = $15.00."
      ],
      [
        "A fictional weekend job: What remains after the stated expense? Use gross earnings, with no taxes or other deductions in this example.",
        "$84.00",
        [
          "$89.00",
          "$79.00",
          "$94.00"
        ],
        "Multiply hours by rate, then subtract the expense.",
        {
          "kind": "budget",
          "lines": [
            [
              "Hours",
              "6"
            ],
            [
              "Hourly pay",
              "$16.00"
            ],
            [
              "Expense",
              "$12.00"
            ]
          ]
        },
        "6 × $16.00 − $12.00 = $84.00."
      ],
      [
        "Robotics materials: What is the total cost? No tax or other fees apply.",
        "$45.75",
        [
          "$46.75",
          "$44.75",
          "$47.75"
        ],
        "Multiply each unit price by its quantity, then add.",
        {
          "kind": "budget",
          "lines": [
            [
              "4 × Wheel",
              "$4.75 each"
            ],
            [
              "2 × Motor",
              "$8.50 each"
            ],
            [
              "3 × Wire pack",
              "$3.25 each"
            ]
          ]
        },
        "$19.00 + $17.00 + $9.75 = $45.75."
      ],
      [
        "A school event has $250.00 available. After paying all listed costs, how much remains?",
        "$69.00",
        [
          "$70.00",
          "$68.00",
          "$71.00"
        ],
        "Subtract the combined costs from the available money.",
        {
          "kind": "budget",
          "lines": [
            [
              "Available",
              "$250.00"
            ],
            [
              "Venue supplies",
              "$85.00"
            ],
            [
              "Printing",
              "$32.00"
            ],
            [
              "Equipment",
              "$64.00"
            ]
          ]
        },
        "$250.00 − $181.00 = $69.00."
      ],
      [
        "A tool kit originally costs $84.00. What is the price after the listed discount, before tax?",
        "$58.80",
        [
          "$59.80",
          "$57.80",
          "$60.80"
        ],
        "Calculate the discount amount and subtract it from the original price.",
        {
          "kind": "budget",
          "lines": [
            [
              "Original price",
              "$84.00"
            ],
            [
              "Discount",
              "30%"
            ]
          ]
        },
        "$84.00 × 70% = $58.80."
      ],
      [
        "A fictional game purchase: What is the total including the stated hypothetical sales tax?",
        "$67.50",
        [
          "$68.50",
          "$66.50",
          "$69.50"
        ],
        "Multiply the subtotal by the tax rate, then add the tax.",
        {
          "kind": "budget",
          "lines": [
            [
              "Subtotal",
              "$62.50"
            ],
            [
              "Practice tax rate",
              "8%"
            ]
          ]
        },
        "$62.50 + $5.00 = $67.50."
      ],
      [
        "A future equipment purchase: How much must be set aside each week to meet the goal in exactly 9 weeks?",
        "$8.00",
        [
          "$9.00",
          "$7.00",
          "$10.00"
        ],
        "Subtract the amount already saved, then divide by the number of weeks.",
        {
          "kind": "budget",
          "lines": [
            [
              "Goal",
              "$96.00"
            ],
            [
              "Already saved",
              "$24.00"
            ],
            [
              "Weeks",
              "9"
            ]
          ]
        },
        "($96.00 − $24.00) ÷ 9 = $8.00."
      ],
      [
        "A case of water bottles: What is the cost per item if the package cost is divided equally?",
        "$0.70",
        [
          "$1.20",
          "$0.20",
          "$1.70"
        ],
        "Divide the package price by the number of items.",
        {
          "kind": "budget",
          "lines": [
            [
              "Package cost",
              "$16.80"
            ],
            [
              "Items",
              "24"
            ]
          ]
        },
        "$16.80 ÷ 24 = $0.70."
      ]
    ],
    "9-12": [
      [
        "A fictional monthly budget has $1,850.00 available. After paying all listed costs, how much remains?",
        "$415.00",
        [
          "$416.00",
          "$414.00",
          "$417.00"
        ],
        "Subtract the combined costs from the available money.",
        {
          "kind": "budget",
          "lines": [
            [
              "Available",
              "$1,850.00"
            ],
            [
              "Housing",
              "$850.00"
            ],
            [
              "Transport",
              "$180.00"
            ],
            [
              "Food",
              "$280.00"
            ],
            [
              "Utilities",
              "$125.00"
            ]
          ]
        },
        "$1,850.00 − $1,435.00 = $415.00."
      ],
      [
        "A fictional part-time work week: What remains after the stated expense? Use gross earnings, with no taxes or other deductions in this example.",
        "$279.00",
        [
          "$284.00",
          "$274.00",
          "$289.00"
        ],
        "Multiply hours by rate, then subtract the expense.",
        {
          "kind": "budget",
          "lines": [
            [
              "Hours",
              "18"
            ],
            [
              "Hourly pay",
              "$17.50"
            ],
            [
              "Expense",
              "$36.00"
            ]
          ]
        },
        "18 × $17.50 − $36.00 = $279.00."
      ],
      [
        "A workshop supply order originally costs $235.00. What is the price after the listed discount, before tax?",
        "$206.80",
        [
          "$207.80",
          "$205.80",
          "$208.80"
        ],
        "Calculate the discount amount and subtract it from the original price.",
        {
          "kind": "budget",
          "lines": [
            [
              "Original price",
              "$235.00"
            ],
            [
              "Discount",
              "12%"
            ]
          ]
        },
        "$235.00 × 88% = $206.80."
      ],
      [
        "A fictional equipment purchase: What is the total including the stated hypothetical sales tax?",
        "$342.40",
        [
          "$343.40",
          "$341.40",
          "$344.40"
        ],
        "Multiply the subtotal by the tax rate, then add the tax.",
        {
          "kind": "budget",
          "lines": [
            [
              "Subtotal",
              "$320.00"
            ],
            [
              "Practice tax rate",
              "7%"
            ]
          ]
        },
        "$320.00 + $22.40 = $342.40."
      ],
      [
        "An emergency reserve example: How much must be set aside each week to meet the goal in exactly 12 weeks?",
        "$60.00",
        [
          "$61.00",
          "$59.00",
          "$62.00"
        ],
        "Subtract the amount already saved, then divide by the number of weeks.",
        {
          "kind": "budget",
          "lines": [
            [
              "Goal",
              "$900.00"
            ],
            [
              "Already saved",
              "$180.00"
            ],
            [
              "Weeks",
              "12"
            ]
          ]
        },
        "($900.00 − $180.00) ÷ 12 = $60.00."
      ],
      [
        "A production order: What is the total cost? No tax or other fees apply.",
        "$270.80",
        [
          "$271.80",
          "$269.80",
          "$272.80"
        ],
        "Multiply each unit price by its quantity, then add.",
        {
          "kind": "budget",
          "lines": [
            [
              "12 × Housing",
              "$12.50 each"
            ],
            [
              "60 × Fasteners",
              "$0.35 each"
            ],
            [
              "4 × Sensor",
              "$24.95 each"
            ]
          ]
        },
        "$150.00 + $21.00 + $99.80 = $270.80."
      ],
      [
        "A bulk pack of components: What is the cost per item if the package cost is divided equally?",
        "$3.85",
        [
          "$4.35",
          "$3.35",
          "$4.85"
        ],
        "Divide the package price by the number of items.",
        {
          "kind": "budget",
          "lines": [
            [
              "Package cost",
              "$462.00"
            ],
            [
              "Items",
              "120"
            ]
          ]
        },
        "$462.00 ÷ 120 = $3.85."
      ],
      [
        "A student enterprise has $450.00 available. After paying all listed costs, how much remains?",
        "$185.50",
        [
          "$186.50",
          "$184.50",
          "$187.50"
        ],
        "Subtract the combined costs from the available money.",
        {
          "kind": "budget",
          "lines": [
            [
              "Available",
              "$450.00"
            ],
            [
              "Materials",
              "$182.00"
            ],
            [
              "Booth fee",
              "$45.00"
            ],
            [
              "Packaging",
              "$37.50"
            ]
          ]
        },
        "$450.00 − $264.50 = $185.50."
      ],
      [
        "A fictional laptop accessory order originally costs $156.00. What is the price after the listed discount, before tax?",
        "$127.92",
        [
          "$128.92",
          "$126.92",
          "$129.92"
        ],
        "Calculate the discount amount and subtract it from the original price.",
        {
          "kind": "budget",
          "lines": [
            [
              "Original price",
              "$156.00"
            ],
            [
              "Discount",
              "18%"
            ]
          ]
        },
        "$156.00 × 82% = $127.92."
      ],
      [
        "A fictional furniture purchase: What is the total including the stated hypothetical sales tax?",
        "$927.50",
        [
          "$928.50",
          "$926.50",
          "$929.50"
        ],
        "Multiply the subtotal by the tax rate, then add the tax.",
        {
          "kind": "budget",
          "lines": [
            [
              "Subtotal",
              "$875.00"
            ],
            [
              "Practice tax rate",
              "6%"
            ]
          ]
        },
        "$875.00 + $52.50 = $927.50."
      ],
      [
        "A fictional seasonal job: What remains after the stated expense? Use gross earnings, with no taxes or other deductions in this example.",
        "$398.00",
        [
          "$403.00",
          "$393.00",
          "$408.00"
        ],
        "Multiply hours by rate, then subtract the expense.",
        {
          "kind": "budget",
          "lines": [
            [
              "Hours",
              "24"
            ],
            [
              "Hourly pay",
              "$19.00"
            ],
            [
              "Expense",
              "$58.00"
            ]
          ]
        },
        "24 × $19.00 − $58.00 = $398.00."
      ],
      [
        "A replacement-tool fund: How much must be set aside each week to meet the goal in exactly 16 weeks?",
        "$60.00",
        [
          "$61.00",
          "$59.00",
          "$62.00"
        ],
        "Subtract the amount already saved, then divide by the number of weeks.",
        {
          "kind": "budget",
          "lines": [
            [
              "Goal",
              "$1,260.00"
            ],
            [
              "Already saved",
              "$300.00"
            ],
            [
              "Weeks",
              "16"
            ]
          ]
        },
        "($1,260.00 − $300.00) ÷ 16 = $60.00."
      ]
    ]
  },
  "measurement": {
    "5-6": [
      [
        "What is the length of the blue segment between the two arrow markers?",
        "3.7 cm",
        [
          "3.8 cm",
          "3.6 cm",
          "3.9 cm"
        ],
        "Each smallest tick is 0.1 cm. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "cm",
          "div": 10,
          "start": 0,
          "end": 37,
          "length": 6
        },
        "Right reading 3.7 cm minus left reading 0 cm equals 3.7 cm."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "5.4 cm",
        [
          "5.5 cm",
          "5.3 cm",
          "5.6 cm"
        ],
        "Each smallest tick is 0.1 cm. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "cm",
          "div": 10,
          "start": 0,
          "end": 54,
          "length": 8
        },
        "Right reading 5.4 cm minus left reading 0 cm equals 5.4 cm."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "3.5 cm",
        [
          "3.6 cm",
          "3.4 cm",
          "3.7 cm"
        ],
        "Each smallest tick is 0.1 cm. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "cm",
          "div": 10,
          "start": 12,
          "end": 47,
          "length": 6
        },
        "Right reading 4.7 cm minus left reading 1.2 cm equals 3.5 cm."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "2 1/4 in",
        [
          "2 1/2 in",
          "2 in",
          "2 3/4 in"
        ],
        "Each smallest tick is 1/4 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 4,
          "start": 0,
          "end": 9,
          "length": 4
        },
        "Right reading 2 1/4 in minus left reading 0 in equals 2 1/4 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "3 1/4 in",
        [
          "3 1/2 in",
          "3 in",
          "3 3/4 in"
        ],
        "Each smallest tick is 1/4 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 4,
          "start": 0,
          "end": 13,
          "length": 4
        },
        "Right reading 3 1/4 in minus left reading 0 in equals 3 1/4 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "2 3/4 in",
        [
          "3 in",
          "2 1/2 in",
          "3 1/4 in"
        ],
        "Each smallest tick is 1/4 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 4,
          "start": 4,
          "end": 15,
          "length": 4
        },
        "Right reading 3 3/4 in minus left reading 1 in equals 2 3/4 in."
      ],
      [
        "Which tool is best for measuring the length of a classroom desk?",
        "Tape measure",
        [
          "Thermometer",
          "Stopwatch",
          "Graduated cylinder"
        ],
        "Think of a tool that measures distance.",
        null,
        "A tape measure measures length."
      ],
      [
        "How many millimeters are in 4 centimeters?",
        "40 mm",
        [
          "4 mm",
          "400 mm",
          "14 mm"
        ],
        "Each centimeter has 10 millimeters.",
        null,
        "4 × 10 = 40 mm."
      ],
      [
        "A rectangular sign is 8 cm wide and 5 cm tall. What is its area?",
        "40 cm²",
        [
          "26 cm²",
          "13 cm²",
          "80 cm²"
        ],
        "Multiply width by height.",
        null,
        "8 × 5 = 40 cm²."
      ],
      [
        "Which unit is most appropriate for the mass of an apple?",
        "Grams",
        [
          "Liters",
          "Minutes",
          "Meters"
        ],
        "Mass is measured in units such as grams.",
        null,
        "Grams are a practical unit for the mass of a small object."
      ],
      [
        "A bottle contains 750 mL. How much more fills it to 1 L?",
        "250 mL",
        [
          "25 mL",
          "750 mL",
          "1,750 mL"
        ],
        "One liter is 1,000 mL.",
        null,
        "1,000 − 750 = 250 mL."
      ],
      [
        "A picture frame is 12 cm long and 8 cm wide. What is its perimeter?",
        "40 cm",
        [
          "96 cm",
          "20 cm",
          "48 cm"
        ],
        "Add all four sides.",
        null,
        "2 × (12 + 8) = 40 cm."
      ]
    ],
    "7-8": [
      [
        "What is the length of the blue segment between the two arrow markers?",
        "2 3/8 in",
        [
          "2 1/2 in",
          "2 1/4 in",
          "2 5/8 in"
        ],
        "Each smallest tick is 1/8 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 8,
          "start": 0,
          "end": 19,
          "length": 4
        },
        "Right reading 2 3/8 in minus left reading 0 in equals 2 3/8 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "2 5/8 in",
        [
          "2 3/4 in",
          "2 1/2 in",
          "2 7/8 in"
        ],
        "Each smallest tick is 1/8 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 8,
          "start": 8,
          "end": 29,
          "length": 4
        },
        "Right reading 3 5/8 in minus left reading 1 in equals 2 5/8 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "3 5/8 in",
        [
          "3 3/4 in",
          "3 1/2 in",
          "3 7/8 in"
        ],
        "Each smallest tick is 1/8 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 8,
          "start": 5,
          "end": 34,
          "length": 5
        },
        "Right reading 4 1/4 in minus left reading 5/8 in equals 3 5/8 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "6.7 cm",
        [
          "6.8 cm",
          "6.6 cm",
          "6.9 cm"
        ],
        "Each smallest tick is 0.1 cm. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "cm",
          "div": 10,
          "start": 16,
          "end": 83,
          "length": 10
        },
        "Right reading 8.3 cm minus left reading 1.6 cm equals 6.7 cm."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "4.2 cm",
        [
          "4.3 cm",
          "4.1 cm",
          "4.4 cm"
        ],
        "Each smallest tick is 0.1 cm. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "cm",
          "div": 10,
          "start": 23,
          "end": 65,
          "length": 8
        },
        "Right reading 6.5 cm minus left reading 2.3 cm equals 4.2 cm."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "2 5/16 in",
        [
          "2 3/8 in",
          "2 1/4 in",
          "2 7/16 in"
        ],
        "Each smallest tick is 1/16 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 16,
          "start": 0,
          "end": 37,
          "length": 4
        },
        "Right reading 2 5/16 in minus left reading 0 in equals 2 5/16 in."
      ],
      [
        "A model uses a scale of 1 cm : 2 m. A wall is 7 cm on the model. How long is the real wall?",
        "14 m",
        [
          "3.5 m",
          "9 m",
          "140 m"
        ],
        "Multiply the model measurement by the scale factor.",
        null,
        "7 × 2 = 14 m."
      ],
      [
        "A box measures 12 cm × 5 cm × 4 cm. What is its volume?",
        "240 cm³",
        [
          "60 cm³",
          "21 cm³",
          "120 cm³"
        ],
        "Multiply all three dimensions.",
        null,
        "12 × 5 × 4 = 240 cm³."
      ],
      [
        "A board is 3 feet 8 inches long. How many inches is that?",
        "44 in",
        [
          "36 in",
          "38 in",
          "48 in"
        ],
        "There are 12 inches per foot.",
        null,
        "3 × 12 + 8 = 44 in."
      ],
      [
        "A ruler has marks every 1 mm. Which reading is closest to 2.36 cm when rounded to the nearest millimeter?",
        "2.4 cm",
        [
          "2.3 cm",
          "2.36 mm",
          "24 cm"
        ],
        "A millimeter is one tenth of a centimeter.",
        null,
        "2.36 cm rounds to 2.4 cm."
      ],
      [
        "A 2.5 m cable is cut into five equal sections with no cutting loss. How long is each section?",
        "50 cm",
        [
          "5 cm",
          "25 cm",
          "125 cm"
        ],
        "Convert meters to centimeters, then divide.",
        null,
        "250 cm ÷ 5 = 50 cm."
      ],
      [
        "A map uses 1 in : 5 mi. Two places are 3.5 in apart on the map. What is their distance?",
        "17.5 mi",
        [
          "8.5 mi",
          "15 mi",
          "1.75 mi"
        ],
        "Multiply 3.5 by 5.",
        null,
        "3.5 × 5 = 17.5 mi."
      ]
    ],
    "9-12": [
      [
        "What is the length of the blue segment between the two arrow markers?",
        "3 1/16 in",
        [
          "3 1/8 in",
          "3 in",
          "3 3/16 in"
        ],
        "Each smallest tick is 1/16 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 16,
          "start": 9,
          "end": 58,
          "length": 4
        },
        "Right reading 3 5/8 in minus left reading 9/16 in equals 3 1/16 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "3 3/8 in",
        [
          "3 7/16 in",
          "3 5/16 in",
          "3 1/2 in"
        ],
        "Each smallest tick is 1/16 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 16,
          "start": 21,
          "end": 75,
          "length": 5
        },
        "Right reading 4 11/16 in minus left reading 1 5/16 in equals 3 3/8 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "2 1/2 in",
        [
          "2 9/16 in",
          "2 7/16 in",
          "2 5/8 in"
        ],
        "Each smallest tick is 1/16 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 16,
          "start": 3,
          "end": 43,
          "length": 4
        },
        "Right reading 2 11/16 in minus left reading 3/16 in equals 2 1/2 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "5.5 cm",
        [
          "5.6 cm",
          "5.4 cm",
          "5.7 cm"
        ],
        "Each smallest tick is 0.1 cm. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "cm",
          "div": 10,
          "start": 37,
          "end": 92,
          "length": 10
        },
        "Right reading 9.2 cm minus left reading 3.7 cm equals 5.5 cm."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "2 1/16 in",
        [
          "2 1/8 in",
          "2 in",
          "2 3/16 in"
        ],
        "Each smallest tick is 1/16 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 16,
          "start": 14,
          "end": 47,
          "length": 4
        },
        "Right reading 2 15/16 in minus left reading 7/8 in equals 2 1/16 in."
      ],
      [
        "What is the length of the blue segment between the two arrow markers?",
        "2 3/4 in",
        [
          "2 13/16 in",
          "2 11/16 in",
          "2 7/8 in"
        ],
        "Each smallest tick is 1/16 inch. Subtract the left reading from the right.",
        {
          "kind": "ruler",
          "unit": "in",
          "div": 16,
          "start": 19,
          "end": 63,
          "length": 4
        },
        "Right reading 3 15/16 in minus left reading 1 3/16 in equals 2 3/4 in."
      ],
      [
        "A part specification is 25.00 mm ± 0.15 mm, inclusive. Which measured diameter is within tolerance?",
        "25.12 mm",
        [
          "25.16 mm",
          "24.82 mm",
          "25.25 mm"
        ],
        "Find the lower and upper allowed values.",
        null,
        "The acceptable interval is 24.85 to 25.15 mm inclusive."
      ],
      [
        "Convert 2.75 inches to millimeters using exactly 25.4 mm per inch.",
        "69.85 mm",
        [
          "6.985 mm",
          "68.75 mm",
          "70.25 mm"
        ],
        "Multiply 2.75 by 25.4.",
        null,
        "2.75 × 25.4 = 69.85 mm."
      ],
      [
        "A rectangular panel is 0.80 m by 0.45 m. What is its area in square centimeters?",
        "3,600 cm²",
        [
          "360 cm²",
          "36 cm²",
          "36,000 cm²"
        ],
        "Convert both side lengths to centimeters.",
        null,
        "80 cm × 45 cm = 3,600 cm²."
      ],
      [
        "A scale drawing is 1:50. A feature measures 32 mm on the drawing. What is its actual length?",
        "1.6 m",
        [
          "0.16 m",
          "16 m",
          "0.64 m"
        ],
        "Multiply by 50, then convert millimeters to meters.",
        null,
        "32 × 50 = 1,600 mm = 1.6 m."
      ],
      [
        "A digital caliper displays 12.34 mm. What is the display resolution if the last digit changes by one count?",
        "0.01 mm",
        [
          "0.1 mm",
          "1 mm",
          "0.001 mm"
        ],
        "Look at the place value of the final digit.",
        null,
        "The final digit represents hundredths of a millimeter; resolution does not guarantee accuracy."
      ],
      [
        "A 1.20 m board is cut into three 0.35 m pieces, with three cuts each removing 0.003 m. What length remains?",
        "0.141 m",
        [
          "0.150 m",
          "0.147 m",
          "0.159 m"
        ],
        "Subtract both piece lengths and all cutting losses.",
        null,
        "1.20 − 3 × 0.35 − 3 × 0.003 = 0.141 m."
      ]
    ]
  }
});

/* Batch 8: Spanish language */
Object.assign(BANK,{
  "spanishvocab": {
    "5-6": [
      [
        "Spanish vocabulary: School supplies. Match each Spanish term to its English meaning.",
        [
          [
            "el lápiz",
            "pencil"
          ],
          [
            "el cuaderno",
            "notebook"
          ],
          [
            "la regla",
            "ruler"
          ],
          [
            "la mochila",
            "backpack"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Colors. Match each Spanish term to its English meaning.",
        [
          [
            "rojo",
            "red"
          ],
          [
            "azul",
            "blue"
          ],
          [
            "verde",
            "green"
          ],
          [
            "amarillo",
            "yellow"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Family. Match each Spanish term to its English meaning.",
        [
          [
            "la madre",
            "mother"
          ],
          [
            "el padre",
            "father"
          ],
          [
            "la hermana",
            "sister"
          ],
          [
            "el hermano",
            "brother"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Animals. Match each Spanish term to its English meaning.",
        [
          [
            "el perro",
            "dog"
          ],
          [
            "el gato",
            "cat"
          ],
          [
            "el caballo",
            "horse"
          ],
          [
            "el conejo",
            "rabbit"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Fruit. Match each Spanish term to its English meaning.",
        [
          [
            "la manzana",
            "apple"
          ],
          [
            "la pera",
            "pear"
          ],
          [
            "la naranja",
            "orange (fruit)"
          ],
          [
            "la uva",
            "grape"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Days. Match each Spanish term to its English meaning.",
        [
          [
            "lunes",
            "Monday"
          ],
          [
            "martes",
            "Tuesday"
          ],
          [
            "miércoles",
            "Wednesday"
          ],
          [
            "jueves",
            "Thursday"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Numbers. Match each Spanish term to its English meaning.",
        [
          [
            "cinco",
            "five"
          ],
          [
            "ocho",
            "eight"
          ],
          [
            "diez",
            "ten"
          ],
          [
            "doce",
            "twelve"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Weather. Match each Spanish term to its English meaning.",
        [
          [
            "la lluvia",
            "rain"
          ],
          [
            "la nieve",
            "snow"
          ],
          [
            "el viento",
            "wind"
          ],
          [
            "el sol",
            "sun"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Places. Match each Spanish term to its English meaning.",
        [
          [
            "la escuela",
            "school"
          ],
          [
            "la biblioteca",
            "library"
          ],
          [
            "el parque",
            "park"
          ],
          [
            "el hospital",
            "hospital"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Actions. Match each Spanish term to its English meaning.",
        [
          [
            "leer",
            "to read"
          ],
          [
            "escribir",
            "to write"
          ],
          [
            "correr",
            "to run"
          ],
          [
            "dormir",
            "to sleep"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Clothes. Match each Spanish term to its English meaning.",
        [
          [
            "la camisa",
            "shirt"
          ],
          [
            "los zapatos",
            "shoes"
          ],
          [
            "el sombrero",
            "hat"
          ],
          [
            "los pantalones",
            "pants"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Home. Match each Spanish term to its English meaning.",
        [
          [
            "la puerta",
            "door"
          ],
          [
            "la ventana",
            "window"
          ],
          [
            "la mesa",
            "table"
          ],
          [
            "la silla",
            "chair"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ]
    ],
    "7-8": [
      [
        "Spanish vocabulary: Travel. Match each Spanish term to its English meaning.",
        [
          [
            "el billete",
            "ticket"
          ],
          [
            "la maleta",
            "suitcase"
          ],
          [
            "el aeropuerto",
            "airport"
          ],
          [
            "el tren",
            "train"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Directions. Match each Spanish term to its English meaning.",
        [
          [
            "a la derecha",
            "to the right"
          ],
          [
            "a la izquierda",
            "to the left"
          ],
          [
            "recto",
            "straight ahead"
          ],
          [
            "cerca",
            "nearby"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Kitchen. Match each Spanish term to its English meaning.",
        [
          [
            "el tenedor",
            "fork"
          ],
          [
            "la cuchara",
            "spoon"
          ],
          [
            "el cuchillo",
            "knife"
          ],
          [
            "el plato",
            "plate"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Time. Match each Spanish term to its English meaning.",
        [
          [
            "ayer",
            "yesterday"
          ],
          [
            "hoy",
            "today"
          ],
          [
            "mañana",
            "tomorrow"
          ],
          [
            "anoche",
            "last night"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Feelings. Match each Spanish term to its English meaning.",
        [
          [
            "cansado",
            "tired"
          ],
          [
            "nervioso",
            "nervous"
          ],
          [
            "tranquilo",
            "calm"
          ],
          [
            "sorprendido",
            "surprised"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Nature. Match each Spanish term to its English meaning.",
        [
          [
            "el bosque",
            "forest"
          ],
          [
            "el río",
            "river"
          ],
          [
            "la montaña",
            "mountain"
          ],
          [
            "la playa",
            "beach"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Technology. Match each Spanish term to its English meaning.",
        [
          [
            "la pantalla",
            "screen"
          ],
          [
            "el teclado",
            "keyboard"
          ],
          [
            "el archivo",
            "file"
          ],
          [
            "la contraseña",
            "password"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Community. Match each Spanish term to its English meaning.",
        [
          [
            "la farmacia",
            "pharmacy"
          ],
          [
            "la panadería",
            "bakery"
          ],
          [
            "el museo",
            "museum"
          ],
          [
            "la estación",
            "station"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Frequency. Match each Spanish term to its English meaning.",
        [
          [
            "siempre",
            "always"
          ],
          [
            "a menudo",
            "often"
          ],
          [
            "a veces",
            "sometimes"
          ],
          [
            "nunca",
            "never"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Hobbies. Match each Spanish term to its English meaning.",
        [
          [
            "dibujar",
            "to draw"
          ],
          [
            "nadar",
            "to swim"
          ],
          [
            "cantar",
            "to sing"
          ],
          [
            "bailar",
            "to dance"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Classroom actions. Match each Spanish term to its English meaning.",
        [
          [
            "preguntar",
            "to ask"
          ],
          [
            "responder",
            "to answer"
          ],
          [
            "escuchar",
            "to listen"
          ],
          [
            "explicar",
            "to explain"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Shopping. Match each Spanish term to its English meaning.",
        [
          [
            "el precio",
            "price"
          ],
          [
            "el recibo",
            "receipt"
          ],
          [
            "el descuento",
            "discount"
          ],
          [
            "la talla",
            "size (clothing)"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ]
    ],
    "9-12": [
      [
        "Spanish vocabulary: Connectors. Match each Spanish term to its English meaning.",
        [
          [
            "sin embargo",
            "however"
          ],
          [
            "por lo tanto",
            "therefore"
          ],
          [
            "además",
            "moreover"
          ],
          [
            "en cambio",
            "by contrast"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Academic language. Match each Spanish term to its English meaning.",
        [
          [
            "la evidencia",
            "evidence"
          ],
          [
            "la hipótesis",
            "hypothesis"
          ],
          [
            "el resultado",
            "result"
          ],
          [
            "la conclusión",
            "conclusion"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Environment. Match each Spanish term to its English meaning.",
        [
          [
            "la sequía",
            "drought"
          ],
          [
            "la inundación",
            "flood"
          ],
          [
            "el hábitat",
            "habitat"
          ],
          [
            "la contaminación",
            "pollution"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Workplace. Match each Spanish term to its English meaning.",
        [
          [
            "la solicitud",
            "application (request)"
          ],
          [
            "la entrevista",
            "interview"
          ],
          [
            "el horario",
            "schedule"
          ],
          [
            "el sueldo",
            "salary"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Communication. Match each Spanish term to its English meaning.",
        [
          [
            "aclarar",
            "to clarify"
          ],
          [
            "resumir",
            "to summarize"
          ],
          [
            "convencer",
            "to persuade"
          ],
          [
            "discrepar",
            "to disagree"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Planning. Match each Spanish term to its English meaning.",
        [
          [
            "el presupuesto",
            "budget"
          ],
          [
            "el plazo",
            "deadline or time limit"
          ],
          [
            "el objetivo",
            "goal"
          ],
          [
            "el recurso",
            "resource"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Civic life. Match each Spanish term to its English meaning.",
        [
          [
            "el voto",
            "vote"
          ],
          [
            "la ley",
            "law"
          ],
          [
            "el derecho",
            "right"
          ],
          [
            "la responsabilidad",
            "responsibility"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Research. Match each Spanish term to its English meaning.",
        [
          [
            "la fuente",
            "source"
          ],
          [
            "la encuesta",
            "survey"
          ],
          [
            "la muestra",
            "sample"
          ],
          [
            "el hallazgo",
            "finding"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Describing change. Match each Spanish term to its English meaning.",
        [
          [
            "aumentar",
            "to increase"
          ],
          [
            "disminuir",
            "to decrease"
          ],
          [
            "mantener",
            "to maintain"
          ],
          [
            "sustituir",
            "to replace"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Technology and media. Match each Spanish term to its English meaning.",
        [
          [
            "la privacidad",
            "privacy"
          ],
          [
            "la accesibilidad",
            "accessibility"
          ],
          [
            "el enlace",
            "link"
          ],
          [
            "la copia de seguridad",
            "backup copy"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Perspectives. Match each Spanish term to its English meaning.",
        [
          [
            "la ventaja",
            "advantage"
          ],
          [
            "la desventaja",
            "disadvantage"
          ],
          [
            "el desacuerdo",
            "disagreement"
          ],
          [
            "el acuerdo",
            "agreement"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ],
      [
        "Spanish vocabulary: Reasoning. Match each Spanish term to its English meaning.",
        [
          [
            "comparar",
            "to compare"
          ],
          [
            "justificar",
            "to justify"
          ],
          [
            "deducir",
            "to deduce"
          ],
          [
            "comprobar",
            "to verify"
          ]
        ],
        "Review the Spanish terms and their English meanings."
      ]
    ]
  },
  "translation": {
    "5-6": [
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I have a blue backpack.”",
        "Yo|tengo|una mochila|azul.",
        "Adjectives of color normally follow the noun."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “The cat sleeps in the house.”",
        "El gato|duerme|en|la casa.",
        "The verb duerme agrees with el gato."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “We read a book.”",
        "Nosotros|leemos|un|libro.",
        "Leemos is the nosotros form of leer."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “She is my sister.”",
        "Ella|es|mi|hermana.",
        "Use ser to identify a family relationship."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I need a pencil.”",
        "Yo|necesito|un|lápiz.",
        "Necesito means I need."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “The dog runs in the park.”",
        "El perro|corre|en|el parque.",
        "Corre is the third-person singular of correr."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “He eats an apple.”",
        "Él|come|una|manzana.",
        "Una agrees with the feminine noun manzana."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “My friend speaks Spanish.”",
        "Mi amigo|habla|español.",
        "Habla is the third-person singular of hablar."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “We live in a small house.”",
        "Nosotros|vivimos|en una casa|pequeña.",
        "Pequeña agrees with casa."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “They have two dogs.”",
        "Ellos|tienen|dos|perros.",
        "Tienen is the plural form of tener."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I like music.”",
        "A mí|me gusta|la|música.",
        "Gustar uses me gusta with a singular subject."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “The school is near the park.”",
        "La escuela|está|cerca del|parque.",
        "Estar describes location; de + el becomes del."
      ]
    ],
    "7-8": [
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I am going to study for the exam.”",
        "Yo|voy a|estudiar|para el examen.",
        "Ir a + infinitive expresses a future plan."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “We went to the library yesterday. (Begin with Ayer.)”",
        "Ayer|fuimos|a|la biblioteca.",
        "Fuimos is the preterite form of ir."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “She has to finish the project.”",
        "Ella|tiene que|terminar|el proyecto.",
        "Tener que + infinitive expresses obligation."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I can help you with the homework.”",
        "Yo|puedo ayudarte|con|la tarea.",
        "Puedo is followed by an infinitive."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “The museum is closed on Mondays.”",
        "El museo|está cerrado|los|lunes.",
        "Los lunes means on Mondays."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “We are learning to cook.”",
        "Nosotros|estamos|aprendiendo|a cocinar.",
        "Estar + gerund describes an ongoing action."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I bought a ticket for the train.”",
        "Yo|compré|un billete|para el tren.",
        "Compré is the first-person preterite of comprar."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “He does not want to leave.”",
        "Él|no quiere|irse.",
        "No comes before the conjugated verb."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “My cousins live far from the city.”",
        "Mis primos|viven|lejos de|la ciudad.",
        "Lejos de means far from."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “We need to find the station.”",
        "Nosotros|necesitamos|encontrar|la estación.",
        "Necesitar can be followed by an infinitive."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I get up at seven every day. (Begin with Cada día.)”",
        "Cada día|me levanto|a|las siete.",
        "Me levanto is reflexive; a las siete indicates time."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “She is waiting for the bus.”",
        "Ella|está|esperando|el autobús.",
        "Esperar el autobús does not require por."
      ]
    ],
    "9-12": [
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I hope that you can come.”",
        "Espero|que|puedas|venir.",
        "Espero que introduces the subjunctive puedas."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “If it rains, we will stay home.”",
        "Si llueve,|nos|quedaremos|en casa.",
        "A real future condition uses si + present, then future."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “It is important that we check the sources.”",
        "Es importante|que|verifiquemos|las fuentes.",
        "Verifiquemos is the present subjunctive of verificar."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “Although it was cold, we left home.”",
        "Aunque|hacía frío,|salimos|de casa.",
        "The imperfect describes background weather; salimos describes the event."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I would like to learn another language.”",
        "Me|gustaría|aprender|otro idioma.",
        "Gustaría is conditional and expresses a preference."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “We have already completed the report. (Use Ya first.)”",
        "Ya|hemos|terminado|el informe.",
        "Hemos terminado is the present perfect."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “I do not think that it is necessary.”",
        "No creo|que|sea|necesario.",
        "No creo que normally takes the subjunctive."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “The article was written by a student.”",
        "El artículo|fue|escrito|por un estudiante.",
        "Fue escrito is a passive construction with ser."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “Before leaving, close the door.”",
        "Antes de|salir,|cierra|la puerta.",
        "Antes de + infinitive; cierra is an informal affirmative command."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “If I had more time, I would read more.”",
        "Si tuviera|más tiempo,|leería|más.",
        "Imperfect subjunctive plus conditional expresses a hypothetical situation."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “They told us that the meeting was canceled.”",
        "Nos|dijeron|que|la reunión fue cancelada.",
        "Nos precedes the conjugated verb dijeron."
      ],
      [
        "Arrange all the tiles into the model Spanish sentence (use capitalization and punctuation as clues): “In order to improve, you must practice.”",
        "Para|mejorar,|debes|practicar.",
        "Para + infinitive expresses purpose."
      ]
    ]
  },
  "conversation": {
    "5-6": [
      [
        "Greeting a classmate — Choose the most appropriate Spanish reply: “¡Hola! ¿Cómo estás?”",
        "Muy bien, gracias.",
        [
          "Son las tres.",
          "Cuesta cinco dólares.",
          "Está en la mesa."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Muy bien, gracias means very well, thank you."
      ],
      [
        "Introducing yourself — Choose the most appropriate Spanish reply: “¿Cómo te llamas?”",
        "Me llamo Ana.",
        [
          "Tengo hambre.",
          "Es lunes.",
          "Está lloviendo."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Me llamo Ana means my name is Ana."
      ],
      [
        "Asking age — Choose the most appropriate Spanish reply: “¿Cuántos años tienes?”",
        "Tengo doce años.",
        [
          "Tengo dos libros.",
          "Soy de México.",
          "Me gusta leer."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Tengo doce años states age."
      ],
      [
        "At school — Choose the most appropriate Spanish reply: “¿Tienes un lápiz?”",
        "Sí, aquí tienes.",
        [
          "Hasta mañana.",
          "Es de color rojo.",
          "Son las nueve."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Aquí tienes means here you go."
      ],
      [
        "Saying goodbye — Choose the most appropriate Spanish reply: “¡Hasta mañana!”",
        "¡Hasta mañana!",
        [
          "Tengo un perro.",
          "Está cerca.",
          "Son las dos."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Hasta mañana means see you tomorrow."
      ],
      [
        "In a café — Choose the most appropriate Spanish reply: “¿Qué quieres beber?”",
        "Agua, por favor.",
        [
          "Me llamo Luis.",
          "Estoy en casa.",
          "Es martes."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Agua, por favor requests water."
      ],
      [
        "Asking the time — Choose the most appropriate Spanish reply: “¿Qué hora es?”",
        "Son las cuatro.",
        [
          "Tengo cuatro hermanos.",
          "Es azul.",
          "No tengo un lápiz."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Son las cuatro means it is four o'clock."
      ],
      [
        "Talking about pets — Choose the most appropriate Spanish reply: “¿Tienes mascotas?”",
        "Sí, tengo un gato.",
        [
          "Está en la escuela.",
          "Soy de Chile.",
          "Me duele la cabeza."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Tengo un gato answers the pet question."
      ],
      [
        "Talking about weather — Choose the most appropriate Spanish reply: “¿Qué tiempo hace?”",
        "Hace frío.",
        [
          "Tengo trece años.",
          "Son las cinco.",
          "Es mi hermano."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Hace frío means it is cold."
      ],
      [
        "Asking where something is — Choose the most appropriate Spanish reply: “¿Dónde está la biblioteca?”",
        "Está al lado de la escuela.",
        [
          "Es un libro.",
          "Tengo hambre.",
          "Mañana es jueves."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Al lado de means next to."
      ],
      [
        "Ordering food — Choose the most appropriate Spanish reply: “¿Qué quieres comer?”",
        "Una sopa, por favor.",
        [
          "Una silla, por favor.",
          "Son las seis.",
          "Me llamo Marta."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Una sopa, por favor requests soup."
      ],
      [
        "Thanking someone — Choose the most appropriate Spanish reply: “Muchas gracias.”",
        "De nada.",
        [
          "Tengo sueño.",
          "¿Qué hora es?",
          "Es verde."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "De nada means you're welcome."
      ]
    ],
    "7-8": [
      [
        "At a station — Choose the most appropriate Spanish reply: “¿Adónde viaja usted?”",
        "A Madrid.",
        [
          "A las ocho.",
          "Con mi hermano.",
          "En efectivo."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Adónde asks for the destination, not time or company."
      ],
      [
        "Buying a shirt — Choose the most appropriate Spanish reply: “¿Qué talla necesita?”",
        "La talla mediana.",
        [
          "El lunes.",
          "En tren.",
          "Dos kilómetros."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Talla mediana means medium size."
      ],
      [
        "Making plans — Choose the most appropriate Spanish reply: “¿Cuándo nos vemos?”",
        "El viernes por la tarde.",
        [
          "En la biblioteca.",
          "Con mis primos.",
          "En bicicleta."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Cuándo asks when, not where or how."
      ],
      [
        "Asking directions — Choose the most appropriate Spanish reply: “¿Cómo llego al museo?”",
        "Siga recto y gire a la derecha.",
        [
          "Cuesta diez euros.",
          "Abre a las nueve.",
          "Es muy antiguo."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "The response gives directions: go straight and turn right."
      ],
      [
        "At a shop — Choose the most appropriate Spanish reply: “¿Cuánto cuesta la mochila?”",
        "Veinte euros.",
        [
          "Es de tela.",
          "Está en oferta.",
          "Es grande."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Cuánto cuesta asks for a price."
      ],
      [
        "In class — Choose the most appropriate Spanish reply: “¿Puedes repetir la pregunta?”",
        "Claro, la repito.",
        [
          "Tengo un examen.",
          "Son las diez.",
          "Vivo cerca."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Claro, la repito agrees to repeat the question."
      ],
      [
        "Weekend activities — Choose the most appropriate Spanish reply: “¿Qué hiciste ayer?”",
        "Visité a mis abuelos.",
        [
          "Voy a estudiar mañana.",
          "Estoy leyendo ahora.",
          "Me gustaría viajar."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Visité is past tense, matching ayer."
      ],
      [
        "Future plans — Choose the most appropriate Spanish reply: “¿Qué vas a hacer mañana?”",
        "Voy a practicar la guitarra.",
        [
          "Ayer fui al parque.",
          "Ahora estoy comiendo.",
          "Tengo dos hermanas."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Voy a practicar expresses a future plan."
      ],
      [
        "Requesting help — Choose the most appropriate Spanish reply: “¿Necesitas ayuda con la tarea?”",
        "Sí, no entiendo esta pregunta.",
        [
          "El autobús sale a las ocho.",
          "La camisa es azul.",
          "Tengo un gato."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "The reply accepts help and explains the problem."
      ],
      [
        "At a restaurant — Choose the most appropriate Spanish reply: “¿Cómo va a pagar?”",
        "Con tarjeta, por favor.",
        [
          "Una ensalada.",
          "A las siete.",
          "En la terraza."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Con tarjeta specifies payment by card."
      ],
      [
        "Making a reservation — Choose the most appropriate Spanish reply: “¿Para cuántas personas?”",
        "Para cuatro personas.",
        [
          "A las seis.",
          "El sábado.",
          "Cerca de la ventana."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "The question asks the party size."
      ],
      [
        "Discussing preferences — Choose the most appropriate Spanish reply: “¿Prefieres viajar en tren o en autobús?”",
        "Prefiero viajar en tren.",
        [
          "Llegué a las ocho.",
          "Tengo una maleta.",
          "La estación está lejos."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Prefiero states a preference between the given options."
      ]
    ],
    "9-12": [
      [
        "Clarifying an instruction — Choose the most appropriate Spanish reply: “No entendí el último paso. ¿Podrías explicarlo de nuevo?”",
        "Por supuesto, vamos a repasarlo.",
        [
          "La reunión fue ayer.",
          "El precio incluye impuestos.",
          "No conozco esa ciudad."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Vamos a repasarlo offers to review it."
      ],
      [
        "Checking an argument — Choose the most appropriate Spanish reply: “¿Qué evidencia apoya tu conclusión?”",
        "Los datos de la encuesta muestran esa tendencia.",
        [
          "Me gustaría descansar.",
          "El tren sale pronto.",
          "La puerta está cerrada."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "The response identifies evidence rather than an unrelated fact."
      ],
      [
        "Making a polite suggestion — Choose the most appropriate Spanish reply: “El plazo es muy corto. ¿Qué propones?”",
        "Propongo que dividamos las tareas.",
        [
          "La camisa cuesta treinta euros.",
          "No recuerdo su nombre.",
          "Hace calor."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Propongo que introduces a suggestion using subjunctive dividamos."
      ],
      [
        "Expressing disagreement respectfully — Choose the most appropriate Spanish reply: “Creo que esta es la única solución.”",
        "Entiendo tu punto, pero hay otras opciones.",
        [
          "Son las dos de la tarde.",
          "El vuelo salió ayer.",
          "El museo está abierto."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "The response acknowledges the view and offers a different perspective."
      ],
      [
        "Planning a project — Choose the most appropriate Spanish reply: “¿Para cuándo debe estar listo el informe?”",
        "Para el próximo martes.",
        [
          "En formato PDF.",
          "Con tres gráficos.",
          "En la sala de reuniones."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Para cuándo asks for a deadline."
      ],
      [
        "Explaining a delay — Choose the most appropriate Spanish reply: “¿Por qué no llegaste a tiempo?”",
        "Porque perdí el autobús.",
        [
          "A las nueve.",
          "En la oficina.",
          "Con mi compañera."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Porque introduces the reason for the delay."
      ],
      [
        "Requesting confirmation — Choose the most appropriate Spanish reply: “¿Podría confirmar que recibió el archivo?”",
        "Sí, lo recibí esta mañana.",
        [
          "Me gustaría visitar Perú.",
          "La biblioteca cierra pronto.",
          "El clima es templado."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Lo recibí confirms receipt of the file."
      ],
      [
        "Discussing hypothetical plans — Choose the most appropriate Spanish reply: “¿Qué harías si tuvieras más tiempo?”",
        "Aprendería a tocar el piano.",
        [
          "Ayer toqué el piano.",
          "Estoy tocando el piano.",
          "El piano está afinado."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Aprendería uses the conditional for a hypothetical action."
      ],
      [
        "Asking for an example — Choose the most appropriate Spanish reply: “¿Podrías dar un ejemplo concreto?”",
        "Sí, considera este caso.",
        [
          "El documento es largo.",
          "Prefiero el café.",
          "Llegaremos mañana."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Considera este caso introduces a specific example."
      ],
      [
        "Comparing options — Choose the most appropriate Spanish reply: “¿Cuál es la ventaja de esta propuesta?”",
        "Reduce el tiempo de espera.",
        [
          "El informe tiene seis páginas.",
          "La reunión es el martes.",
          "El edificio es amarillo."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Reducing waiting time is an identified benefit."
      ],
      [
        "Resolving uncertainty — Choose the most appropriate Spanish reply: “No estoy seguro de que esta información sea correcta.”",
        "Podemos verificarla con una fuente fiable.",
        [
          "La camiseta es roja.",
          "Me duele el pie.",
          "El avión aterrizó."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Verificarla con una fuente fiable addresses uncertainty."
      ],
      [
        "Closing a formal email — Choose the most appropriate Spanish reply: “¿Cómo cerrarías un correo formal de manera cortés?”",
        "Atentamente.",
        [
          "¿Qué tal?",
          "¡Qué sorpresa!",
          "Hace viento."
        ],
        "Read the question carefully and match its purpose.",
        null,
        "Atentamente is a conventional formal sign-off."
      ]
    ]
  }
});
