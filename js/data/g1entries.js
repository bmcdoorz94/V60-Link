/* Study entries for the G1 task list (data/g1tasks.js), written area by area from fetched sources only.
   V60_G1_ENTRIES[taskId] = { body: [lines], car: "how it applies to the V60" | null, src: [[title, url], ...],
     qs: [{ q, o: [4 options], a: index, why, src: [title, url] }, ...] }
   A task with no entry yet shows "No sourced entry yet" in the app. Never write an entry from memory: fetch the source first.
   Merge researched entries with tools/gen/g1merge.py; it validates ids, sources and questions. */
window.V60_G1_ENTRIES = {
 "A1": {
  "body": [
   "The job starts by confirming the owner's complaint, reproducing it on a road test, and then checking the carmaker's service information and bulletins before choosing a repair.",
   "Carmakers must send NHTSA a copy of every notice or bulletin about a defect that goes to more than one dealer or owner in the US, safety-related or not, and Volvo's bulletins can be read on static.nhtsa.gov.",
   "A Volvo bulletin lists the customer symptom codes and trouble codes it applies to, the vehicle types, engine codes and production weeks it covers, and then the service action and part numbers.",
   "The OBD II system stores a fault when an emission-related part or system works outside its expected range, and it can light the Check Engine light; a fault may be permanent or temporary.",
   "After a repair that needed the battery disconnected, the OBD II monitors can show 'not ready'; Volvo says two half-hour trips of mixed stop-and-go and highway driving usually bring them back.",
   "Volvo's pre-trip checks double as a basic road-test routine: the engine should run smoothly, fuel use should be normal, and there should be no fuel, oil or fluid leaks."
  ],
  "car": "Volvo bulletins identify this car as vehicle type 155 with engine code 40 (B4204T11); TJ 36858, for example, lists type 155 with engine 40 for model years 2015 to 2018. Volvo's owner's manual says full technician service information is sold online at www.volvotechinfo.com.",
  "src": [
   [
    "49 CFR 579.5 Notices, bulletins, customer satisfaction campaigns, consumer advisories, and other communications",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-579/subpart-A/section-579.5"
   ],
   [
    "Volvo Technical Journal TJ 36858: High Temperature Message in DIM after Coolant Pump Replacement",
    "https://static.nhtsa.gov/odi/tsbs/2024/MC-11006558-0001.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A 2016 V60 shows a high engine temperature message soon after its coolant pump was replaced. ECM-U040100 and ECM-P021700 are stored. What is the technician's best next step?",
    "o": [
     "Replace the thermostat",
     "Check for a Volvo bulletin that matches these codes and this vehicle type",
     "Replace the expansion tank cap",
     "Flush and refill the cooling system"
    ],
    "a": 1,
    "why": "Volvo TJ 36858 covers exactly this symptom and these two codes on type 155 with engine 40, and calls for an updated pump with new internal programming, so the bulletin decides the repair.",
    "src": [
     "Volvo Technical Journal TJ 36858: High Temperature Message in DIM after Coolant Pump Replacement",
     "https://static.nhtsa.gov/odi/tsbs/2024/MC-11006558-0001.pdf"
    ]
   },
   {
    "q": "Technician A says carmakers must send NHTSA copies of bulletins they send to dealers about defects. Technician B says this applies only to defects that are safety-related. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "49 CFR 579.5(a) covers communications about any defect sent to more than one dealer or owner, whether or not the defect is safety-related.",
    "src": [
     "49 CFR 579.5 Notices, bulletins, customer satisfaction campaigns, consumer advisories, and other communications",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-579/subpart-A/section-579.5"
    ]
   }
  ]
 },
 "A2": {
  "body": [
   "Finding a leak means locating where fuel, oil, coolant or another fluid escapes, then deciding whether a hose, clamp, gasket, seal or the part itself needs repair.",
   "With fluorescent dye, the dye is added to the system and allowed to circulate with the fluid, then the area is inspected with a UV lamp, ideally in the dark; Spectroline puts the time at 5 to 45 minutes depending on system size.",
   "Coolant leaks are traced with dyes made for water-based fluids, and engine oil and fuel leaks with oil-based dyes; Tracer sells separate coolant dyes for factory-filled extended-life coolants.",
   "A cooling-system pressure test shows external leaks as visible seepage; a pressure drop with no visible leak can mean coolant is getting into a combustion chamber through a failed head gasket or cracked block, so the oil and transmission fluid are checked for coolant.",
   "Hose leaks usually show at clamps and connectors, caused by too little clamp torque or a worn hose or connector; adjustable clamps are retightened after a short run-in, or replaced with constant-tension clamps.",
   "After an oil change, the drain plug and filter are watched for leaks with the engine idling for 2 minutes, because drain plug threads and gaskets wear over time."
  ],
  "car": "Volvo's owner's manual lists a check for fuel, oil and fluid leakage before any long trip and warns against spilling oil onto hot exhaust parts. Its fuse list includes a fuel leakage detection circuit on 4-cylinder engines.",
  "src": [
   [
    "How Fluorescent Leak Detection Works - Spectroline.com",
    "https://spectroline.com/how-fluorescent-leak-detection-works/"
   ],
   [
    "Leak Detection Applications - Tracerproducts.com",
    "https://tracerproducts.com/leak-detection-applications/"
   ],
   [
    "Mityvac MV4534 Cooling System Pressure Tester: User and maintenance instructions",
    "https://www.matcotools.com/productassets/web-documents/MV4534_InstructionManual_01.pdf"
   ],
   [
    "Gates: Hose Failure Symptoms",
    "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/hose-failure-symptoms"
   ],
   [
    "How to change oil in a car - step by step | Mobil",
    "https://www.mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/how-to-change-oil-in-car"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A cooled engine's cooling system is pumped to its test pressure. The gauge slowly drops, but no coolant appears at any hose, the radiator or the pump. What is the most likely cause?",
    "o": [
     "A loose clamp on a heater hose",
     "Coolant entering a combustion chamber through a head gasket or a cracked block",
     "A radiator cap that holds too much pressure",
     "A slow drip from the water pump weep hole"
    ],
    "a": 1,
    "why": "Mityvac's instructions say a pressure drop with no visible seepage can point to a blown head gasket or cracked block letting coolant into the combustion chamber.",
    "src": [
     "Mityvac MV4534 Cooling System Pressure Tester: User and maintenance instructions",
     "https://www.matcotools.com/productassets/web-documents/MV4534_InstructionManual_01.pdf"
    ]
   },
   {
    "q": "Technician A says an oil-based fluorescent dye can be used to find a fuel leak. Technician B says coolant leaks are traced with dyes made for water-based fluids. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Tracer lists its oil-based All-In-One dye for fuel leaks and its water-based Dye-Lite dyes for coolant leaks.",
    "src": [
     "Leak Detection Applications - Tracerproducts.com",
     "https://tracerproducts.com/leak-detection-applications/"
    ]
   }
  ]
 },
 "A3": {
  "body": [
   "On the accessory belt drive, a chirp that rises in pitch with engine speed most often means misaligned pulleys, and a high-pitched squeal when pulling away usually means the belt is too loose.",
   "Gates has the drive loaded while listening: A/C and blower on full, lights and defroster on, and the steering turned three-quarters to one side.",
   "A squeaking or rattling tensioner has worn internal parts; a steady grinding that rises with rpm points to a pulley bearing, found by removing the belt and spinning each pulley by hand for roughness, stiffness or rattle.",
   "A worn water pump bearing makes a rumbling or screeching noise, and with the engine off its shaft should have no side-to-side play.",
   "Knocking is abnormal combustion with a very steep pressure rise that can crack piston ring lands; in a gasoline engine MAHLE lists wrong ignition timing, a lean mixture, low-octane fuel, hot intake air and too high compression as causes.",
   "MAHLE's advice for unusually loud running noises is to switch off the ignition and find the source before more damage is done."
  ],
  "car": "Volvo recommends premium fuel for best performance but says 87 octane or higher will not affect engine reliability, and suggests 91 or higher in hot weather, when towing, or at high altitude for long periods.",
  "src": [
   [
    "Gates: Diagnosing a noisy accessory belt drive",
    "https://gatestechzone.com/en/focus/diagnosing-a-noisy-accessory-belt-drive"
   ],
   [
    "Gates: Water Pump Failure Signs",
    "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/water-pump-failure-signs"
   ],
   [
    "MAHLE: Engine Components and Filters: Damage Profiles, Probable Causes and Prevention",
    "https://www.mahle-aftermarket.com/media/local-media-north-america/pdfs-&-thumbnails/mahle-engine-component-&-filters-failure-guide.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says a chirp that rises in pitch with engine speed usually points to pulley misalignment. Technician B says a high-pitched squeal when pulling away from a stop usually points to low belt tension. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Gates names misaligned pulleys as the leading cause of a chirp that rises with engine speed, and insufficient tension as the cause of a squeal when pulling away.",
    "src": [
     "Gates: Diagnosing a noisy accessory belt drive",
     "https://gatestechzone.com/en/focus/diagnosing-a-noisy-accessory-belt-drive"
    ]
   },
   {
    "q": "A gasoline engine knocks under load. Which of these is LEAST likely to be the cause?",
    "o": [
     "Incorrect ignition timing",
     "A lean air-fuel mixture",
     "Fuel with too low an octane rating",
     "An overly rich air-fuel mixture"
    ],
    "a": 3,
    "why": "MAHLE lists incorrect ignition timing, a lean mixture, inadequate octane, hot intake air and too high compression as causes of knocking; a rich mixture is not on the list.",
    "src": [
     "MAHLE: Engine Components and Filters: Damage Profiles, Probable Causes and Prevention",
     "https://www.mahle-aftermarket.com/media/local-media-north-america/pdfs-&-thumbnails/mahle-engine-component-&-filters-failure-guide.pdf"
    ]
   }
  ]
 },
 "A4": {
  "body": [
   "This task covers removing and refitting engine pans and covers, such as the oil pan and the valve cover, with new gaskets; Fel-Pro calls valve cover gaskets the most common leak repair part.",
   "Many current engines use a heavier cast oil pan that adds strength to the vehicle frame, and these pans need molded-rubber or rigid-carrier gaskets.",
   "Corners are a common leak path; one-piece gaskets with silicone rubber on a rigid carrier are designed to close them, and built-in torque limiters stop the gasket being over-compressed and the sealing surfaces deforming.",
   "A molded-rubber valve cover gasket often sits in a groove in the cover and is designed for an exact amount of squeeze; over-tightening can split a gasket.",
   "Reaching the pan can mean removing an underbody plate first, and the drain plug threads and plug gasket should be checked each time, since both wear."
  ],
  "car": null,
  "src": [
   [
    "One Piece Oil Pan Gaskets | Fel-Pro Gaskets",
    "https://www.felpro.com/parts/leak-repair/oil-pan-gasket-sets.html"
   ],
   [
    "Valve Cover Gaskets | Fel-Pro Gaskets",
    "https://www.felpro.com/parts/leak-repair/valve-cover-gasket-sets.html"
   ],
   [
    "How to change oil in a car - step by step | Mobil",
    "https://www.mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/how-to-change-oil-in-car"
   ]
  ],
  "qs": [
   {
    "q": "A replacement valve cover gasket has built-in torque limiters. What are they mainly for?",
    "o": [
     "Setting valve clearance",
     "Preventing over-tightening and splitting of the gasket",
     "Locating the cover on its dowels",
     "Venting crankcase pressure"
    ],
    "a": 1,
    "why": "Fel-Pro states the torque limiters prevent over-tightening and gasket splitting.",
    "src": [
     "Valve Cover Gaskets | Fel-Pro Gaskets",
     "https://www.felpro.com/parts/leak-repair/valve-cover-gasket-sets.html"
    ]
   },
   {
    "q": "Technician A says some current engines use a cast oil pan that adds strength to the vehicle frame. Technician B says the drain plug threads and gasket should be inspected whenever the oil is drained. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Fel-Pro describes cast oil pans that add strength to the frame, and Mobil says drain plug threads and gaskets wear and should be inspected at each oil change.",
    "src": [
     "One Piece Oil Pan Gaskets | Fel-Pro Gaskets",
     "https://www.felpro.com/parts/leak-repair/oil-pan-gasket-sets.html"
    ]
   }
  ]
 },
 "A5": {
  "body": [
   "With the car level and secured, the drain plug is removed to drain the oil, then refitted with its gasket where one is used and tightened to the maker's torque.",
   "The old filter is removed, checking that its O-ring came off with it; the new filter's O-ring gets a thin film of oil, a spin-on filter is tightened by hand, and a cartridge filter gets a new O-ring in its housing groove.",
   "The specified amount of oil goes in, the engine idles for 2 minutes while the drain plug and filter are checked for leaks, and the level is checked again after shutdown.",
   "The mileage and date are recorded and the next change is set from the maker's interval; Mobil does not recommend more than 5,000 miles between changes with conventional oil.",
   "Used oil and drained filters go to a collection point for recycling; the EPA says the used oil from one oil change can contaminate one million gallons of fresh water."
  ],
  "car": "Volvo requires full synthetic oil meeting ACEA A5/B5 with no additives, about 6.2 US qt (5.9 L) including the filter for the 4-cylinder, and reads its level electronically (no dipstick) after about 20 miles of driving or 5 minutes parked level with the engine off. The 'Time for regular maintenance' message is timed by miles, months since the last service and engine running time; the manual does not say how to reset it.",
  "src": [
   [
    "How to change oil in a car - step by step | Mobil",
    "https://www.mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/how-to-change-oil-in-car"
   ],
   [
    "Managing, Reusing, and Recycling Used Oil | US EPA",
    "https://www.epa.gov/hw/managing-reusing-and-recycling-used-oil"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Right after an oil change, a 2016 V60 with the 2.0 L four-cylinder is parked on a slope and the oil level display shows 'No values available'. What is the most likely reason?",
    "o": [
     "The oil level sensor has failed",
     "The oil is overfilled",
     "The conditions for an electronic reading have not been met",
     "The wrong viscosity oil was used"
    ],
    "a": 2,
    "why": "Volvo says the reading needs about 20 miles of driving or 5 minutes parked level with the engine off, and that 'No values available' in that case is not a sensor fault.",
    "src": [
     "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Technician A says a new spin-on filter's O-ring should get a thin film of oil and the filter should be tightened by hand. Technician B says the old filter's O-ring must be confirmed removed, because it can stick to the engine. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Mobil's procedure calls for oiling the new O-ring and hand-tightening the filter, and warns that the old O-ring can stay stuck to the engine.",
    "src": [
     "How to change oil in a car - step by step | Mobil",
     "https://www.mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/how-to-change-oil-in-car"
    ]
   }
  ]
 },
 "A6": {
  "body": [
   "With the system cool, the cap is removed, the coolant level and hoses are checked, and a tester adapter is fitted to the radiator filler neck or to a pressurized expansion tank.",
   "The pump is worked to the test range for the cap's rating, for example 14 to 18 psi for a 15 or 16 psi cap, or 12 to 16 psi for a 13 or 14 psi cap, and the gauge is watched for a drop.",
   "An overflow bottle with a snap-on or vented cap is not part of the sealed system, so testing through it only vents the pressure; plastic tanks can crack if the adapter plug is overtightened.",
   "While the system holds pressure, the whole system, including every hose and connection, is checked for seepage, and the pressure is released with the tester's relief valve before disconnecting.",
   "Coolant dye made for water-based fluids can be circulated and then traced with a UV lamp to find small or hidden leaks.",
   "Gates notes that a faulty pressure cap can let air into the system and speed up corrosion, so the cap is inspected and replaced if faulty."
  ],
  "car": "Volvo's manual says never to open the expansion tank cap with the engine warm and, if a warm top-up cannot be avoided, to unscrew it slowly so the overpressure escapes. The V60 has a radiator and a coolant expansion tank, and the manual does not give the cap's pressure rating.",
  "src": [
   [
    "Mityvac MV4534 Cooling System Pressure Tester: User and maintenance instructions",
    "https://www.matcotools.com/productassets/web-documents/MV4534_InstructionManual_01.pdf"
   ],
   [
    "Leak Detection Applications - Tracerproducts.com",
    "https://tracerproducts.com/leak-detection-applications/"
   ],
   [
    "How Fluorescent Leak Detection Works - Spectroline.com",
    "https://spectroline.com/how-fluorescent-leak-detection-works/"
   ],
   [
    "Gates: Water Pump Failure Signs",
    "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/water-pump-failure-signs"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A cooling system has a cap rated at 16 psi. According to Mityvac's test table, what range should the system be pumped to?",
    "o": [
     "9 to 11 psi",
     "12 to 16 psi",
     "14 to 18 psi",
     "18 to 22 psi"
    ],
    "a": 2,
    "why": "Mityvac's table gives a 14 to 18 psi test range for a 15 or 16 psi cap.",
    "src": [
     "Mityvac MV4534 Cooling System Pressure Tester: User and maintenance instructions",
     "https://www.matcotools.com/productassets/web-documents/MV4534_InstructionManual_01.pdf"
    ]
   },
   {
    "q": "A technician fits the pressure tester to a coolant overflow bottle that has a vented snap-on cap. What is the most likely result?",
    "o": [
     "An accurate test of the sealed system",
     "The test pressure vents to the atmosphere and the system is not tested",
     "The radiator cap is tested instead",
     "The heater core is isolated from the test"
    ],
    "a": 1,
    "why": "Mityvac explains that such bottles are not part of the sealed system, so the test pressure simply vents to the atmosphere.",
    "src": [
     "Mityvac MV4534 Cooling System Pressure Tester: User and maintenance instructions",
     "https://www.matcotools.com/productassets/web-documents/MV4534_InstructionManual_01.pdf"
    ]
   }
  ]
 },
 "A7": {
  "body": [
   "Gates recommends replacing accessory belts at least every 4 years or 62,000 miles (100,000 km) and inspecting them at every service, with the vehicle maker's procedure taking priority.",
   "Before removal the routing is recorded; the automatic tensioner is released and held, and the tensioner, idlers, torsional vibration damper and overrunning alternator pulley are checked for wear along with pulley alignment.",
   "The new belt must sit square in every pulley groove (feel behind any pulley that cannot be seen); the automatic tensioner is released slowly to set tension, and the engine is run a few minutes with no readjustment afterwards.",
   "Too much tension causes heat, cracking and broken cords; too little causes slipping, noise and shiny flanks on both sides of the ribs. For manually tensioned Micro-V drives Gates gives 100 N (10 kg) per rib for a new belt and 60 N (6 kg) per rib for a used one.",
   "Misalignment above 1 degree causes pilling, damaged outer ribs that can get into the timing belt drive, and shine on one side of the ribs; it must be corrected before a new belt goes on.",
   "Belt dressing, soap, silicone spray and similar products only hide noise and can permanently damage the belt."
  ],
  "car": "Volvo's owner's manual lists checking the condition of the drive belts among the checks before a long trip.",
  "src": [
   [
    "Gates: How to replace a Micro-V belt in 7 easy steps",
    "https://www.gatestechzone.com/en/installation/belts-and-kits/micro-v-belts"
   ],
   [
    "Gates Technical Bulletin 032: Automotive Replacement, V- and Micro-V belts",
    "https://www.gatestechzone.com/-/media/files/public-downloads/tech-tips/tb-product-specific/technicalbulletin032/gates_tb032_en.ashx"
   ],
   [
    "Gates: Identifying and Addressing Causes of Belt Noise",
    "https://gates.com/us/en/industries/automotive/vehicle-aftermarket/power-up/identifying-and-addressing-causes-of-belt-noise.html"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A Micro-V belt shows small rubber balls in its grooves and a shiny surface on one side of the ribs. What is the most likely cause?",
    "o": [
     "Too much belt tension",
     "Pulley misalignment",
     "Oil contamination",
     "A belt that is too long"
    ],
    "a": 1,
    "why": "Gates TB032 links pilling and one-sided shine on the ribs to misalignment above 1 degree.",
    "src": [
     "Gates Technical Bulletin 032: Automotive Replacement, V- and Micro-V belts",
     "https://www.gatestechzone.com/-/media/files/public-downloads/tech-tips/tb-product-specific/technicalbulletin032/gates_tb032_en.ashx"
    ]
   },
   {
    "q": "Technician A says belt dressing is an acceptable fix for a squealing belt. Technician B says a squeal at start-up usually points to too little tension. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Gates ties start-up squeal to insufficient tension and warns that belt dressing only masks the noise and can damage the belt.",
    "src": [
     "Gates: Identifying and Addressing Causes of Belt Noise",
     "https://gates.com/us/en/industries/automotive/vehicle-aftermarket/power-up/identifying-and-addressing-causes-of-belt-noise.html"
    ]
   }
  ]
 },
 "A8": {
  "body": [
   "A coolant hose has three layers: an inner tube, a reinforcement and an outer cover.",
   "Electrochemical degradation is the most common failure: dissimilar metals produce an electrical charge in the coolant that cracks the tube from inside. It is found by squeezing near the ends; soft, mushy spots within about 2 inches of the connectors or internal channels mean replacement with an ECD-resistant hose.",
   "Heat damage shows as slight swelling or a hard, glossy, cracked cover; ozone causes fine parallel cracks, usually at bends; oil contamination makes a hose soft, spongy and swollen.",
   "Hoses are checked for kinks and for contact with hot or moving parts and sharp edges; an abraded hose is replaced and rerouted or sleeved, but not with a slit piece of old hose.",
   "Leaks at clamps come from low clamp torque or worn parts; adjustable clamps are retightened after a short run-in, or constant-tension clamps are used."
  ],
  "car": null,
  "src": [
   [
    "Gates: Hose Failure Symptoms",
    "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/hose-failure-symptoms"
   ]
  ],
  "qs": [
   {
    "q": "A lower radiator hose feels firm in the middle but soft and mushy within about 2 inches of each end. What is the most likely cause?",
    "o": [
     "Ozone attack",
     "Electrochemical degradation",
     "Heat damage from the exhaust",
     "A loose clamp"
    ],
    "a": 1,
    "why": "Gates describes soft, mushy hose ends within about 2 inches of the connectors as the sign of electrochemical degradation.",
    "src": [
     "Gates: Hose Failure Symptoms",
     "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/hose-failure-symptoms"
    ]
   },
   {
    "q": "Technician A says fine parallel cracks at a hose bend are typical of ozone damage. Technician B says a slit piece of old hose makes a good protective sleeve against abrasion. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Gates attributes fine parallel cracks at bends to ozone and advises against using a slit piece of old hose as a sleeve.",
    "src": [
     "Gates: Hose Failure Symptoms",
     "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/hose-failure-symptoms"
    ]
   }
  ]
 },
 "A9": {
  "body": [
   "A thermostat's wax element changes volume with temperature: when the engine is cold, coolant bypasses the radiator through a smaller bypass loop, and at operating temperature the thermostat opens the path to the radiator.",
   "If the temperature climbs sharply, all the coolant goes through the radiator and the bypass closes; map-controlled thermostats add a heater controlled by the engine computer so they respond faster.",
   "MAHLE lists a jammed working piston, corrosion, a faulty housing or gasket, debris in the system and failed electric actuation as causes of thermostat faults, which can lead to overheating, poor cabin heat, higher fuel use and coolant loss.",
   "An infrared thermometer helps: an upper radiator hose that gets hot before warm-up is complete points to a thermostat stuck open, and one that stays cold points to a thermostat that does not open.",
   "A badly installed thermostat can leak at the mounting surface; torque specs are followed, seals and gaskets are checked for damage and seating, and sealant is used only where the maker calls for it."
  ],
  "car": "Volvo's fuse list for 4-cylinder engines puts the thermostat on a 10 A fuse with the mass air meter and EVAP valve, so this engine's thermostat has an electrical part. That fits MAHLE's description of a map-controlled thermostat, but no fetched Volvo document confirms the type.",
  "src": [
   [
    "MAHLE: Thermal management control units brochure 2024 (EN)",
    "https://mpulse.mahle.com/assets/Artikelbilder/Thermostate/EN_48_1803_Thermostat_Broschuere_EN_2024_WEB_Doppelseiten.pdf"
   ],
   [
    "Gates: Hose Failure Symptoms",
    "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/hose-failure-symptoms"
   ],
   [
    "Gates: Water Pump Failure Signs",
    "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/water-pump-failure-signs"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Ten minutes after a cold start, an infrared thermometer shows the upper radiator hose already as hot as the engine outlet. What is the most likely cause?",
    "o": [
     "A thermostat stuck open",
     "A thermostat stuck closed",
     "A collapsed lower hose",
     "A failed temperature sensor"
    ],
    "a": 0,
    "why": "Gates says an upper hose that is hot before warm-up suggests a thermostat stuck open or not closing properly.",
    "src": [
     "Gates: Hose Failure Symptoms",
     "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/hose-failure-symptoms"
    ]
   },
   {
    "q": "During warm-up with a conventional wax thermostat closed, where does most of the coolant flow?",
    "o": [
     "Through the radiator",
     "Through the bypass loop",
     "Only through the heater core",
     "It does not circulate"
    ],
    "a": 1,
    "why": "MAHLE explains that while the engine is cold, coolant flows through the smaller bypass loop instead of the radiator.",
    "src": [
     "MAHLE: Thermal management control units brochure 2024 (EN)",
     "https://mpulse.mahle.com/assets/Artikelbilder/Thermostate/EN_48_1803_Thermostat_Broschuere_EN_2024_WEB_Doppelseiten.pdf"
    ]
   }
  ]
 },
 "A10": {
  "body": [
   "A refractometer reads the coolant's freeze point: it is zeroed with distilled water, one or two drops of coolant go on the prism, and the reading is where the shadow line crosses the scale. The Robinair 75240 reads from -60 °F to 32 °F and is re-zeroed every 30 minutes.",
   "Draining starts only with a fully cool engine; the front is raised on stands, the undertray removed if needed, and the coolant drained from the radiator drain valve. Rust or debris in it calls for further inspection.",
   "For a flush, PEAK has the system filled with water, run for 10 to 15 minutes with the heater on high, and drained, repeated two or three times until the water runs clear.",
   "The system is refilled with correctly diluted coolant (most cars take 50/50, and concentrate should be mixed before pouring), then run 10 to 15 minutes with the heater on high to push out air pockets that could cause overheating.",
   "PEAK says tap water will do for flushing; Volvo says chlorinated tap water must not go into the cooling system, and for this car Volvo's rule wins. Used coolant goes to a service center or hazardous-waste site."
  ],
  "car": "Volvo specifies Volvo Genuine Coolant mixed 50/50 with water, 8.7 US qt (8.3 L) for the B4204T11, says coolant types must not be mixed and the system must not be topped up with water alone, and says a drained system should be flushed with clean water or premixed antifreeze before refilling. The manual adds that the coolant normally does not need changing.",
  "src": [
   [
    "Robinair 75240 Hand Refractometer Operating Instruction Sheet",
    "https://otctools.com/sites/default/files/75240.pdf"
   ],
   [
    "How to Fill Coolant - Flush and Fill Antifreeze or Coolant - Old World Industries (PEAK)",
    "https://owi.com/retail/brands/peak-auto/peak-news/how-to-coolant-flush-fill"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Before measuring coolant with a hand refractometer, what should the technician use to set the zero point?",
    "o": [
     "A drop of new 50/50 coolant",
     "A drop of pure distilled water",
     "A drop of battery electrolyte",
     "Nothing; it is factory-set"
    ],
    "a": 1,
    "why": "Robinair's instructions set the null point with one or two drops of pure distilled water on the prism.",
    "src": [
     "Robinair 75240 Hand Refractometer Operating Instruction Sheet",
     "https://otctools.com/sites/default/files/75240.pdf"
    ]
   },
   {
    "q": "A 2016 V60's coolant is slightly low. Technician A says topping up with plain water is acceptable. Technician B says a different type of coolant must not be mixed in. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Volvo's manual says not to top up with water alone and that different types of antifreeze/coolant must not be mixed.",
    "src": [
     "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "A11": {
  "body": [
   "The water pump circulates coolant, and a failing one can overheat the engine; Gates recommends replacing the pump together with the belt, tensioner and other drive parts, because each affects the others' life.",
   "With the engine off, the pump shaft should show no side-to-side play by hand; play or a rumbling or screeching noise means a worn bearing, caused by misalignment, an over-tensioned belt or coolant washing out lubricant through a failed seal.",
   "The weep hole sits between the pump's bearings and seals; a little seepage is normal for about 10 minutes on a new pump while the seal seats, but a continuing drip or a large stain means failure, and AISIN warns against sealing the weep hole with epoxy.",
   "Corroded impeller fins, sludge deposits and cavitation pitting come from contaminated, incompatible or mixed coolant; the fix is a new pump, a system flush and the correct coolant, plus a check of the pressure cap.",
   "A pump must never run dry, even briefly, because it destroys the mechanical seal; the system is flushed at replacement and belt tension and pulley alignment are checked."
  ],
  "car": "Volvo's fuse list shows a 50 A fuse for the coolant pump on 4-cylinder engines, and TJ 36858 (covering type 155 with engine 40) describes a replacement pump, PN 32441265, with modified internal programming; this points to an electrically driven pump rather than a belt-driven one, but that is not confirmed in a Volvo repair document fetched here.",
  "src": [
   [
    "Gates: Water Pump Failure Signs",
    "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/water-pump-failure-signs"
   ],
   [
    "AISIN University: Understanding Water Pump Weep Holes",
    "https://aisinaftermarket.com/video-details/315/4/9"
   ],
   [
    "Volvo Technical Journal TJ 36858: High Temperature Message in DIM after Coolant Pump Replacement",
    "https://static.nhtsa.gov/odi/tsbs/2024/MC-11006558-0001.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A newly installed water pump shows slight seepage at the weep hole during the first few minutes of running. What is the most likely explanation?",
    "o": [
     "The pump is defective and must be replaced",
     "The seal is seating during normal break-in",
     "The cooling system is overpressurized",
     "The wrong coolant was used"
    ],
    "a": 1,
    "why": "Gates says a little weep-hole seepage is normal for about ten minutes while a new pump's mechanical seal seats.",
    "src": [
     "Gates: Water Pump Failure Signs",
     "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/water-pump-failure-signs"
    ]
   },
   {
    "q": "Technician A says a small amount of side-to-side play in the water pump shaft is normal. Technician B says a rumbling noise from the pump points to a worn bearing. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Gates says there should be no shaft play under hand pressure, and that rumbling or screeching indicates a worn bearing.",
    "src": [
     "Gates: Water Pump Failure Signs",
     "https://www.gatestechzone.com/en/problem-diagnosis/cooling-system/water-pump-failure-signs"
    ]
   }
  ]
 },
 "A12": {
  "body": [
   "This task confirms that the radiator cooling fan runs when it should and that nothing blocks airflow through the radiator: the fan clutch on engine-driven fans, the fan shroud and the air dams.",
   "MAHLE's workshop guide says electric fans are switched by pressure or temperature switches or by a control unit, either in steps or continuously with pulse-width control, and are mounted on a shroud as close to the radiator as possible so air passes through the core with little loss.",
   "When an electric fan does not run, MAHLE lists checking the switch-on point, the fuse, the thermal switch and the fan control unit; a scan tool can read the fault memory, and an infrared thermometer can compare radiator inlet and outlet temperatures.",
   "Hayden's thermal fan clutch guide gives fan speed as about 10 to 20 percent of pulley speed when the clutch is disengaged and about 60 to 90 percent when engaged, and says the blade tip should rock forward and back no more than 1/4 inch.",
   "Hayden also lists blocked shrouds and air dams, debris on the radiator and condenser, and bent, cracked or chipped blades as airflow problems to rule out; a clutch that will not disengage causes excessive fan noise and, on some later vehicles, codes P2181 or P0128.",
   "MAHLE's engine-off hand test for a viscous clutch: the fan should turn easily when the engine is cold and with difficulty when it is warm."
  ],
  "car": "The V60's cooling fan sits at the front of the engine compartment behind the radiator, has its own 60 A fuse (4- and 5-cylinder engines), and can start or keep running for up to 6 minutes after the engine is switched off.",
  "src": [
   [
    "Vehicle cooling: A compact guide for the workshop (MAHLE)",
    "https://www.mahle-aftermarket.com/media/homepage/facelift/media-center/klima/mah-kompaktwissen-ec-fahrzeugkuehlung-en-screen.pdf"
   ],
   [
    "Thermal Fan Clutch Diagnosis",
    "https://www.haydenauto.com/en/marketing/thermal-fan-clutch-diagnosis"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A 2016 V60 owner says the radiator fan kept running for several minutes after the engine was switched off on a hot day. What is most likely?",
    "o": [
     "The fan relay is stuck and must be replaced",
     "This is normal: Volvo says the fan may run for up to 6 minutes after shutdown",
     "The coolant temperature sensor has failed",
     "The fan clutch is locked up"
    ],
    "a": 1,
    "why": "Volvo's owner's manual warns that the cooling fan may start or continue to run for up to 6 minutes after the engine is switched off.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "An electric cooling fan does not run and the engine runs hot at idle. Technician A says to check the fan fuse and the fan control unit. Technician B says a scan tool can read the fault memory for the fan circuit. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "MAHLE lists the switch-on point, fuse, thermal switch and fan control unit as electrical checks, and says a diagnostic tool can read the fault memory or check the control function.",
    "src": [
     "Vehicle cooling: A compact guide for the workshop (MAHLE)",
     "https://www.mahle-aftermarket.com/media/homepage/facelift/media-center/klima/mah-kompaktwissen-ec-fahrzeugkuehlung-en-screen.pdf"
    ]
   }
  ]
 },
 "A13": {
  "body": [
   "This task checks that the instrument panel warning lamps and indicators work, so a real fault is visible when it happens.",
   "EPA's OBD fact sheet says the check engine light should come on briefly when the ignition is switched on and stay off while driving unless a problem is detected; a steady light means a detected problem, and a flashing light means a severe one, such as a misfire that can damage the catalytic converter.",
   "Under 40 CFR 85.2222, an OBD emissions inspection fails a vehicle whose malfunction indicator does not light at all with the key on and engine off, even with no codes stored, and also fails one whose computer has commanded the lamp on while the lamp itself stays dark.",
   "Volvo's red warning symbols include low oil pressure, generator not charging, brake system fault and the SRS airbags. For low oil pressure Volvo says to stop, switch off the engine and check the oil level; if the level is normal and the light stays on after a restart, the car should be towed.",
   "Volvo signals overheating with text and a red warning triangle in the instrument display, ranging from High engine temp Reduce speed to High engine temp Stop engine, and says to let the engine cool before checking oil and coolant."
  ],
  "car": "On the 2016 V60 all indicator and warning symbols light in ignition mode II or at engine start; once the engine runs, all should go out except the parking brake symbol. If the check is done in mode II without starting, all go out after 5 seconds except the malfunction indicator and low oil pressure symbols.",
  "src": [
   [
    "Do You Drive a 1996 or Newer Car or Light Truck? (EPA420-F-02-016)",
    "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1002K2N.txt"
   ],
   [
    "§ 85.2222 Onboard diagnostic test procedures (40 CFR 85.2222)",
    "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-85/subpart-W/section-85.2222"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "During a key-on, engine-off check at an OBD emissions inspection, the malfunction indicator lamp does not light at all. No trouble codes are stored. Under 40 CFR 85.2222 the vehicle:",
    "o": [
     "Passes, because no codes are stored",
     "Fails the OBD inspection",
     "Passes if all readiness monitors are complete",
     "Is sent away to complete a drive cycle"
    ],
    "a": 1,
    "why": "The rule says a vehicle whose MIL does not illuminate at all in the key-on/engine-off condition fails, even if no DTCs are present and the MIL has not been commanded on.",
    "src": [
     "§ 85.2222 Onboard diagnostic test procedures (40 CFR 85.2222)",
     "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-85/subpart-W/section-85.2222"
    ]
   },
   {
    "q": "On a 2016 V60, the ignition is placed in mode II and the engine is not started. After 5 seconds, which symbols are still lit?",
    "o": [
     "The malfunction indicator and low oil pressure symbols",
     "Only the parking brake symbol",
     "Every indicator and warning symbol",
     "The seat belt reminder and SRS symbols"
    ],
    "a": 0,
    "why": "Volvo says that if the function check is done in ignition mode II, all symbols go out after 5 seconds except the malfunction indicator light and the low oil pressure symbol.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "A14": {
  "body": [
   "This task covers inspecting and cleaning the intake air path from the air filter to the throttle body, and relearning idle afterwards when the vehicle requires it.",
   "Standard Motor Products describes electronic throttle control: pedal position sensors send the driver's request to the PCM, a motor opens and closes the throttle blade, and several throttle position sensors report the blade's position back. The PCM, not the pedal, sets the actual opening.",
   "CRC's cleaning procedure starts with a cool engine, removes the intake duct from the throttle, and checks the blade edges, the seat line and the manifold side of the plate for deposits. It lists rough idle, hesitation, stalling and a check engine light as signs of a dirty throttle body.",
   "CRC warns not to force the blade of an electronic throttle open, which can damage the throttle motor, not to use carburetor or brake cleaner, and not to spray through the air filter or across the mass air flow sensor. With the throttle body still on the engine, the cleaner goes on a rag, not into the bore.",
   "After an electronic throttle part is replaced, Standard says to clear the PCM memory and relearn the throttle values to avoid idle problems; the procedure varies by vehicle, so service information decides it.",
   "Walker lists the intake boot joints between the mass air flow sensor and the intake manifold as a common place for small leaks, which can badly skew sensor readings."
  ],
  "car": "Volvo's fuse table for 4-cylinder engines lists the mass air meter on a 10 A fuse shared with the thermostat and EVAP valve. The manual warns that engine damage will occur if water is drawn into the air cleaner.",
  "src": [
   [
    "A Closer Look: Electronic Throttle Bodies",
    "https://www.standardbrand.com/training-insights/training/a-closer-look-electronic-throttle-bodies/"
   ],
   [
    "How to Clean a Throttle Body: Save Money & Boost Performance",
    "https://www.crcindustries.com/blog/how-to-clean-a-throttle-body/"
   ],
   [
    "How to Find an Exhaust System Leak",
    "https://www.walkerexhaust.com/support/tech-tips/finding-exhaust-system-leaks.html"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician cleans an electronic throttle body that is still installed on the engine. Which step is LEAST likely to be recommended?",
    "o": [
     "Spraying cleaner onto a rag and wiping the bore",
     "Prying the throttle blade open by hand to reach behind it",
     "Using a lint-free cloth with light pressure",
     "Keeping cleaner away from the mass air flow sensor"
    ],
    "a": 1,
    "why": "CRC says not to force the butterfly of a drive-by-wire throttle open because it can damage the electronic throttle control motor; with the unit on the engine, cleaner goes on a rag.",
    "src": [
     "How to Clean a Throttle Body: Save Money & Boost Performance",
     "https://www.crcindustries.com/blog/how-to-clean-a-throttle-body/"
    ]
   },
   {
    "q": "After an electronic throttle body is replaced, the engine idles erratically. Technician A says the PCM may need to relearn the throttle values. Technician B says the relearn procedure is the same on every vehicle. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Standard says the PCM memory should be cleared and throttle values relearned after replacing an ETC part, but the procedure ranges from a simple reflash to an extensive relearn and must come from the vehicle's service information.",
    "src": [
     "A Closer Look: Electronic Throttle Bodies",
     "https://www.standardbrand.com/training-insights/training/a-closer-look-electronic-throttle-bodies/"
    ]
   }
  ]
 },
 "A15": {
  "body": [
   "This task covers checking and replacing the engine air filter and inspecting its housing and intake ducts for dirt, damage and poor sealing.",
   "FRAM's procedure: let the engine cool, find the air filter housing (usually a black plastic box joined to a large intake hose), release its hooks or screws without forcing them, note how the old filter sits, and vacuum dirt out of the housing before fitting the new one.",
   "The new filter should sit snugly without being forced, with no edges bent or caught, and the cover must be fully secured. FRAM says a whistle or rattle after start-up can mean a poor seal.",
   "FRAM advises against reinstalling a used filter, even one removed only for inspection, because dirt from the outer side can reach the engine side. It lists lower fuel economy, sluggish acceleration and a check engine light as signs of a clogged filter.",
   "FRAM says manufacturers generally recommend changing standard filters every 12,000 to 15,000 miles, and more often in dusty conditions."
  ],
  "car": "The air cleaner is one of the main inspection points in Volvo's V60 engine compartment overview. Volvo lists a dirty air cleaner among the factors that lower fuel economy and warns that water drawn into the air cleaner will damage the engine. The air filter interval for this car is unconfirmed.",
  "src": [
   [
    "How to Change Your Car's Engine Air Filter | FRAM",
    "https://www.fram.com/vehicle-maintenance-center/post/how-to-change-engine-air-filter"
   ],
   [
    "Dirty Air Filter Symptoms: 3 Signs Your Engine's Air Filter is Clogged",
    "https://www.fram.com/vehicle-maintenance-center/post/dirty-air-filter-symptoms"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A customer asks for the engine air filter to be removed, looked at, and put back if it seems clean. According to FRAM, the best practice is to:",
    "o": [
     "Reinstall it if light shines through it",
     "Tap it clean and reinstall it",
     "Replace it once it has been removed",
     "Reinstall it facing the opposite way"
    ],
    "a": 2,
    "why": "FRAM says that if an air filter is removed, even for inspection, it should be replaced, because contaminants on the dirty side can be drawn into the engine.",
    "src": [
     "Dirty Air Filter Symptoms: 3 Signs Your Engine's Air Filter is Clogged",
     "https://www.fram.com/vehicle-maintenance-center/post/dirty-air-filter-symptoms"
    ]
   },
   {
    "q": "Right after a new engine air filter is installed, a whistling sound comes from the air box with the engine running. What is most likely?",
    "o": [
     "The filter or cover is not sealing properly",
     "The filter media is too fine",
     "The throttle body needs a relearn",
     "The mass air flow sensor has failed"
    ],
    "a": 0,
    "why": "FRAM says to start the engine after the change and listen; whistling or rattling may indicate a poor seal.",
    "src": [
     "How to Change Your Car's Engine Air Filter | FRAM",
     "https://www.fram.com/vehicle-maintenance-center/post/how-to-change-engine-air-filter"
    ]
   }
  ]
 },
 "A16": {
  "body": [
   "This task covers inspecting the positive crankcase ventilation (PCV) system, its valve, hoses and any oil separator, and replacing worn parts.",
   "EPA's 1977 PCV training manual explains that combustion gas leaking past the piston rings, called blowby, carries fuel vapor, acids and water vapor into the crankcase; the PCV system draws it into the intake to be burned and replaces it with fresh air. The valve's plunger, moved by manifold vacuum, limits flow at idle, allows the most flow at cruise and closes when the engine stops or backfires.",
   "The same manual's inspection: confirm all parts are present and unmodified, check hoses for cracks, deterioration and loose connections, check for large crankcase oil leaks, and look for oil in the air cleaner, which points to a blocked valve pushing blowby out through the fresh-air inlet.",
   "Two of its tests: at operating temperature, remove the valve and cover its end, and idle should drop 40 to 80 rpm (no drop suggests a blocked system); or hold thin paper over the oil filler opening at idle, and crankcase vacuum should pull it tight.",
   "Standard Motor Products notes that a faulty PCV system can leave the crankcase under excessive pressure and cause oil leaks, that some PCV valves have heaters to stop them freezing, and that oil separators keep oil from being drawn into the cylinders. EPA warns that the wrong replacement hose may collapse."
  ],
  "car": null,
  "src": [
   [
    "Motor Vehicle Emissions Control: Book One - Positive Crankcase Ventilation Systems (EPA-450/3-77-036)",
    "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=91010D2I.TXT"
   ],
   [
    "Emission Control Components: EVAP, EGR & Crankcase Ventilation Systems | Standard",
    "https://www.standardbrand.com/whats-in-your-box/emission-controls/?tab=evap-components&subtab=canister-purge-solenoids"
   ]
  ],
  "qs": [
   {
    "q": "With the engine at operating temperature, a technician removes the PCV valve and covers its open end. Idle speed does not change. What is most likely?",
    "o": [
     "The PCV system is working normally",
     "The PCV system is blocked",
     "The engine has excessive blowby",
     "The oil level is overfull"
    ],
    "a": 1,
    "why": "EPA's PCV manual says idle should drop 40 to 80 rpm when the valve is blocked off; no drop indicates a blocked PCV system.",
    "src": [
     "Motor Vehicle Emissions Control: Book One - Positive Crankcase Ventilation Systems (EPA-450/3-77-036)",
     "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=91010D2I.TXT"
    ]
   },
   {
    "q": "Oil is found in the air cleaner housing. Technician A says a blocked PCV valve can cause this. Technician B says cracked or loose PCV hoses can lean out the air-fuel mixture. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "EPA says a blocked PCV valve sends blowby out through the air inlet, leaving excess oil in the air cleaner, and that air leaks from cracked or loose hoses may lean out the air-fuel ratio.",
    "src": [
     "Motor Vehicle Emissions Control: Book One - Positive Crankcase Ventilation Systems (EPA-450/3-77-036)",
     "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=91010D2I.TXT"
    ]
   }
  ]
 },
 "A17": {
  "body": [
   "This task covers checking the exhaust system for leaks and for loose, broken or missing hangers, brackets and heat shields.",
   "Walker's inspection checks welds for breaks, cracks and corrosion, pipe joints for misalignment and burned gaskets, clamp joints, and the flex pipe, which it calls a common failure point; a road test listens for unusual exhaust sounds and checks for exhaust odor in the cabin.",
   "Walker says to look for leaks with the system cold and again at operating temperature, that a smoke machine is the usual way to find small leaks, and that pinholes in the welds around oxygen sensor ports and joints ahead of the converter or within 3 inches after it are typical leak points. Small leaks can badly skew oxygen sensor readings.",
   "Hangers and isolators are checked for wear and for loose, damaged or missing parts. On a lift, moving the system side to side and up and down (carefully, since it gets hot) shows whether it is hung securely or touching the underbody.",
   "Walker's installation guidance calls for 1/4 to 1/2 inch of clearance where metal parts could touch and 2 to 3 inches from parts not built for heat; cold isolators should be loaded evenly and angled slightly forward, and hang straight up and down at operating temperature.",
   "Leak symptoms Walker lists include a loud rumble on acceleration, popping or hissing, lost power and lower fuel economy; it warns that many exhaust gases have no odor."
  ],
  "car": "Volvo warns that carbon monoxide, which has no color or smell, is present in all exhaust gas, and that any exhaust smell inside the V60 calls for ventilating the cabin and having the car checked right away. Volvo also says not to park over grass or leaves, which the hot exhaust system can ignite.",
  "src": [
   [
    "How to Perform an Exhaust System Inspection",
    "https://www.walkerexhaust.com/support/tech-tips/how-to-perform-exhaust-system-inspection.html"
   ],
   [
    "How to Find an Exhaust System Leak",
    "https://www.walkerexhaust.com/support/tech-tips/finding-exhaust-system-leaks.html"
   ],
   [
    "Troubleshooting Excessive Exhaust System Noise Problems",
    "https://www.walkerexhaust.com/support/tech-tips/troubleshooting-excessive-exhaust-system-noise-problems.html"
   ],
   [
    "How to Install an Exhaust System Like a Pro",
    "https://www.walkerexhaust.com/support/tech-tips/how-to-install-an-exhaust-system-like-a-pro.html"
   ],
   [
    "Symptoms of an Exhaust Leak | Walker Exhaust Systems",
    "https://www.walkerexhaust.com/support/exhaust-101/signs-of-an-exhaust-leak.html"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A replacement exhaust pipe passes close to an underbody part that is not designed for heat. According to Walker, how much clearance should be allowed?",
    "o": [
     "1/8 inch",
     "1/4 to 1/2 inch",
     "2 to 3 inches",
     "At least 6 inches"
    ],
    "a": 2,
    "why": "Walker calls for 2 to 3 inches of clearance from components not designed for heat; 1/4 to 1/2 inch applies where metal parts could touch.",
    "src": [
     "How to Install an Exhaust System Like a Pro",
     "https://www.walkerexhaust.com/support/tech-tips/how-to-install-an-exhaust-system-like-a-pro.html"
    ]
   },
   {
    "q": "Technician A says an exhaust system should be checked for leaks cold and again at operating temperature. Technician B says that if no exhaust smell is noticed in the cabin, the exhaust has no leak. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Walker says to inspect cold and again after warm-up, and warns that many harmful exhaust gases are odorless, so the lack of a smell does not rule out a leak.",
    "src": [
     "How to Find an Exhaust System Leak",
     "https://www.walkerexhaust.com/support/tech-tips/finding-exhaust-system-leaks.html"
    ]
   }
  ]
 },
 "A18": {
  "body": [
   "This task covers connecting a scan tool to the OBD II connector, reading stored trouble codes and their supporting data, and writing them down before any repair or code clearing.",
   "Snap-on's scan tool manual describes the generic OBD II functions: Mode $03 shows stored emission-related codes, Mode $07 shows codes detected during the last drive cycle, Mode $0A shows permanent codes, and Mode $02 freeze frame gives a snapshot of key values at the moment a code set.",
   "Clearing codes (Mode $04) erases all emission-related diagnostic data in the selected module, including the codes, freeze frame data and test results. Permanent codes clear on their own only after the repair is made and the related monitor runs successfully.",
   "In an OBD inspection under 40 CFR 85.2222, the tester reads readiness and lamp status; if the lamp is commanded on, every code causing it is recorded and the vehicle fails. Stored codes with the lamp off do not fail it, and 2001 and newer vehicles may have one unset readiness monitor.",
   "EPA's OBD fact sheet says a technician reads the computer with a handheld scan tool plugged into a connector usually found under the dashboard."
  ],
  "car": "Volvo says the V60's OBD II system stores a message about any fault, and a fault stays recorded even if the check engine light goes out without service. After a check engine repair or a battery disconnection, Volvo says two half-hour trips of mixed stop-and-go and highway driving are typically needed for the system to show ready for inspection.",
  "src": [
   [
    "OBD_Diagnose (Snap-on diagnostics manual)",
    "https://snapon.com/diagnosticsmanuals/zeusplus%20na/content/zeus/OBD_Diagnose.htm"
   ],
   [
    "§ 85.2222 Onboard diagnostic test procedures (40 CFR 85.2222)",
    "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-85/subpart-W/section-85.2222"
   ],
   [
    "Do You Drive a 1996 or Newer Car or Light Truck? (EPA420-F-02-016)",
    "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1002K2N.txt"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "At an OBD emissions inspection, a 2016 car has its malfunction indicator off and commanded off, all monitors ready, and one stored code. Under 40 CFR 85.2222 the vehicle:",
    "o": [
     "Passes the OBD inspection",
     "Fails because a code is stored",
     "Fails until the code is cleared and a drive cycle is completed",
     "Is rejected and must return with the code repaired"
    ],
    "a": 0,
    "why": "The rule says that if the MIL is not commanded to be illuminated, the vehicle passes the OBD inspection even if DTCs are present.",
    "src": [
     "§ 85.2222 Onboard diagnostic test procedures (40 CFR 85.2222)",
     "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-85/subpart-W/section-85.2222"
    ]
   },
   {
    "q": "Why should a technician record the freeze frame data before clearing codes?",
    "o": [
     "Clearing codes erases the freeze frame data along with the codes",
     "Freeze frame data is needed to switch off the lamp",
     "Codes cannot be cleared until the freeze frame is saved",
     "Freeze frame data only appears after the codes are cleared"
    ],
    "a": 0,
    "why": "Snap-on says Clear Codes (Mode $04) clears all emission-related diagnostic data, including DTCs, freeze frame data and test results.",
    "src": [
     "OBD_Diagnose (Snap-on diagnostics manual)",
     "https://snapon.com/diagnosticsmanuals/zeusplus%20na/content/zeus/OBD_Diagnose.htm"
    ]
   }
  ]
 },
 "A19": {
  "body": [
   "This task covers removing and installing spark plugs and inspecting secondary ignition parts such as coils, boots and connectors.",
   "Champion says to work on a cold engine, blow dirt away from the plug wells with compressed air before removal, and pull on the boot or coil rather than the wire. An oily or white firing end can point to other engine problems.",
   "Before installation, check the gap against the vehicle maker's specification. NGK and Denso both say to adjust only by bending the ground electrode and never to press on a fine-wire center electrode or the insulator; Denso also warns against round gap tools.",
   "Start each plug by hand. For a 14 mm flat-seat plug in an aluminum head, NGK lists 18.0 to 21.6 lb-ft and Denso lists 15 to 22 lb-ft, with Denso reducing torque by about one third if the threads are lubricated. Overtightening can distort or break the shell; undertightening can let the plug overheat.",
   "Delphi's coil checks: cracks in the housing, broken anti-rotation tabs, damaged wiring and connectors, oil around the coil (often from a leaking valve cover gasket), moisture, vibration damage and overheating. Primary resistance is typically 0.4 to 2 ohms and secondary 5,000 to 20,000 ohms, with the maker's figures taking priority.",
   "Delphi notes that worn plugs with widened gaps force the coil to produce more voltage, which can overheat it, and recommends replacing all plugs when a coil is replaced and putting dielectric grease on the new coil's foot and connector socket."
  ],
  "car": "Volvo warns that the V60's ignition system operates at very high voltage: the ignition must be off when replacing plugs or coils, and no part of the ignition system should be touched with the engine running. The fuse table lists the 4-cylinder ignition coils on a 15 A fuse. The plug replacement interval for this car is unconfirmed.",
  "src": [
   [
    "Spark Plug: Installation & Removal Guide Car | Champion Parts",
    "https://www.championautoparts.com/en-eu/support/installation-guides/ignition/spark-plug-installation-and-removal.html"
   ],
   [
    "How do I install spark plugs correctly? - NGK Spark Plugs",
    "https://ngksparkplugs.com/en/resources/correctly-install-spark-plugs"
   ],
   [
    "Do I need to set the \"gap\" when installing a new set of plugs? - NGK Spark Plugs",
    "https://ngksparkplugs.com/en/resources/set-gap-when-installing-new-plugs"
   ],
   [
    "Spark Plug Installation | DENSO Auto Parts",
    "https://www.densoautoparts.com/spark-plug-installation/"
   ],
   [
    "How to service ignition coils (Delphi)",
    "https://www.delphiautoparts.com/resource-center/article/how-to-service-ignition-coils"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician needs to close the gap slightly on a new iridium spark plug. Which method is LEAST acceptable?",
    "o": [
     "Bending the ground electrode toward the center electrode",
     "Checking the gap with a calibrated gap tool",
     "Prying against the center electrode with a round wire gap tool",
     "Comparing the gap with the vehicle maker's specification"
    ],
    "a": 2,
    "why": "NGK and Denso say to move only the ground electrode and never apply force to the fine-wire center electrode or insulator; Denso says never to use a round gapping tool.",
    "src": [
     "Spark Plug Installation | DENSO Auto Parts",
     "https://www.densoautoparts.com/spark-plug-installation/"
    ]
   },
   {
    "q": "A coil-on-plug ignition coil has failed. Technician A says worn spark plugs with widened gaps can overload a coil. Technician B says the spark plugs should be replaced along with the coil. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Delphi says worn plugs widen the gap so the coil must produce more voltage, which can overload and overheat it, and recommends replacing all spark plugs when replacing the coil.",
    "src": [
     "How to service ignition coils (Delphi)",
     "https://www.delphiautoparts.com/resource-center/article/how-to-service-ignition-coils"
    ]
   }
  ]
 },
 "A20": {
  "body": [
   "This task covers inspecting the fuel tank, filler neck, cap, lines and hoses for leaks and damage, and replacing an external (in-line) fuel filter on vehicles that have one.",
   "EPA's OBD fact sheet names a loose or missing gas cap as a common cause of a lit check engine light; it also wastes fuel and adds to smog.",
   "MANN-FILTER says in-line fuel filters fit directly into the fuel line and are replaced as a whole unit, and lists failure to start, weak acceleration, sputtering or stalling at low speed and poorer fuel economy as signs of a clogged filter; the interval comes from the vehicle's manual.",
   "Delphi notes that replacing a fuel filter can spill fuel and recommends leaving the job to professionals.",
   "Gates' Barricade fuel injection hose, a replacement fuel line hose, meets SAE J30R14 T2 and is rated at 225 psi maximum working pressure."
  ],
  "car": "The V60's fuel filler door is on the right rear fender. Volvo says to open the cap slowly because vapor expands in hot weather, close it by turning clockwise until it clicks, and use only Volvo original or approved caps; a loose cap or refueling with the engine running can light the check engine light. Tank capacity is 17.8 US gallons (67.5 L). The owner's manual lists no fuel filter service, and whether the car has an external filter is unconfirmed.",
  "src": [
   [
    "Do You Drive a 1996 or Newer Car or Light Truck? (EPA420-F-02-016)",
    "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1002K2N.txt"
   ],
   [
    "Fuel filters for more engine power – MANN-FILTER",
    "https://www.mann-filter.com/en/parts/fuel-filter.html"
   ],
   [
    "How to replace your fuel filter (Delphi)",
    "https://www.delphiautoparts.com/en-gb/mom/how-to/article/how-to-replace-your-fuel-filter"
   ],
   [
    "Barricade™ Fuel Injection Hose | Gates Corporation",
    "https://www.gates.com/us/en/fluid-power/engine-hose/fuel-line-hose.p.4219-000000-000003.html"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A V60 owner refueled with the engine running and did not turn the fuel cap until it clicked. Shortly after, the check engine light came on. What is the most likely cause?",
    "o": [
     "A failed fuel pump",
     "The refueling and the loose cap",
     "A clogged fuel filter",
     "Low octane fuel"
    ],
    "a": 1,
    "why": "Volvo says the check engine light may come on if the fuel filler cap is not closed tightly or the engine was running during refueling, and that the cap is closed by turning it clockwise until it clicks.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Which is LEAST likely to be a symptom of a clogged fuel filter?",
    "o": [
     "The engine will not start",
     "Weak acceleration",
     "Sputtering or stalling at low speed",
     "Brake pedal pulsation"
    ],
    "a": 3,
    "why": "MANN-FILTER lists failure to start, poor acceleration, sputtering or stalling at low speeds and worse fuel efficiency as clogged-filter symptoms; brake pulsation is unrelated to fuel delivery.",
    "src": [
     "Fuel filters for more engine power – MANN-FILTER",
     "https://www.mann-filter.com/en/parts/fuel-filter.html"
    ]
   }
  ]
 },
 "A21": {
  "body": [
   "This task covers inspecting the evaporative emission (EVAP) system: the charcoal canister, vapor lines and hoses, the purge and vent valves, and any leak detection pump or module.",
   "Standard Motor Products explains the system: fuel vapor from the tank is stored in a charcoal canister, the vent valve lets fresh air in, and when conditions are right the engine computer opens the purge valve so the engine burns the vapor. The computer also checks the system for leaks and turns on the check engine light when it finds one.",
   "Common faults it lists are a loose or damaged gas cap, cracked hoses, a faulty purge or vent valve, a damaged canister and a leaking fuel tank. A failing canister can shed charcoal through the system, so a failed purge valve calls for checking the canister too.",
   "Diagnosis starts with a scan tool and a look at the cap, hoses and valves; Standard calls a smoke machine one of the most effective ways to find leaks. After a repair, an EVAP self-test should run without codes returning, though that is not always possible for small-leak codes.",
   "Some systems use a leak detection pump that pressurizes the EVAP system to find leaks."
  ],
  "car": "Volvo's fuse table for 4-cylinder engines lists an EVAP valve (10 A fuse shared with the mass air meter and thermostat) and fuel leakage detection (7.5 A fuse shared with an A/C solenoid). Volvo warns that overfilling the tank can damage the emission control systems and says not to click the nozzle handle more than one extra time.",
  "src": [
   [
    "What Is an EVAP System? How Evaporative Emission Systems Work, Common Problems & Diagnostics",
    "https://www.standardbrand.com/training-insights/training/what-is-an-evap-system-how-evaporative-emission-systems-work-common-problems-and-diagnostics"
   ],
   [
    "Emission Control Components: EVAP, EGR & Crankcase Ventilation Systems | Standard",
    "https://www.standardbrand.com/whats-in-your-box/emission-controls/?tab=evap-components&subtab=canister-purge-solenoids"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A vehicle has an EVAP leak code. The fuel cap, visible hoses and valves look fine. Which next step is most effective for finding the leak?",
    "o": [
     "Replace the charcoal canister",
     "Perform a smoke test of the EVAP system",
     "Clear the code and wait for it to return",
     "Replace the purge valve"
    ],
    "a": 1,
    "why": "Standard Motor Products says to check the basics first and calls a smoke machine one of the most effective ways to find EVAP leaks.",
    "src": [
     "What Is an EVAP System? How Evaporative Emission Systems Work, Common Problems & Diagnostics",
     "https://www.standardbrand.com/training-insights/training/what-is-an-evap-system-how-evaporative-emission-systems-work-common-problems-and-diagnostics"
    ]
   },
   {
    "q": "An EVAP purge valve has failed. Technician A says the canister should be inspected because a failing canister can send charcoal through the system. Technician B says the vent valve controls fresh air flowing in and out of the canister. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Standard says a failing canister can push charcoal downstream, so a failed purge valve may need the canister inspected, and that vent solenoids control the flow of outside air in and out of the canister.",
    "src": [
     "Emission Control Components: EVAP, EGR & Crankcase Ventilation Systems | Standard",
     "https://www.standardbrand.com/whats-in-your-box/emission-controls/?tab=evap-components&subtab=canister-purge-solenoids"
    ]
   }
  ]
 },
 "A22": {
  "body": [
   "This task applies to diesel vehicles with selective catalytic reduction (SCR): checking the diesel exhaust fluid (DEF) level and refilling it.",
   "API defines DEF as a 32.5 percent solution of high-purity urea in purified water, with purity set by ISO 22241. Injected into the hot exhaust ahead of a catalyst, it converts nitrogen oxides into nitrogen and water vapor.",
   "API runs a voluntary DEF certification program; certified products may carry the API Diesel Exhaust Fluid Certification Mark."
  ],
  "car": "This task does not apply to the 2016 V60 T5: Volvo's owner's manual says the car has a three-way catalytic converter and must use only unleaded gasoline, and the manual has no diesel or DEF section.",
  "src": [
   [
    "Diesel Exhaust Fluid (DEF) | American Petroleum Institute | API",
    "https://www.api.org/products-and-services/diesel-exhaust-fluid/"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Diesel exhaust fluid is:",
    "o": [
     "A 32.5 percent solution of urea in purified water",
     "A glycol-based coolant additive",
     "A fuel additive poured into the diesel tank",
     "A methanol-based injector cleaner"
    ],
    "a": 0,
    "why": "API defines DEF as a 32.5 percent solution of technically pure urea in purified water, meeting ISO 22241.",
    "src": [
     "Diesel Exhaust Fluid (DEF) | American Petroleum Institute | API",
     "https://www.api.org/products-and-services/diesel-exhaust-fluid/"
    ]
   },
   {
    "q": "A customer asks for DEF to be topped up on a 2016 Volvo V60 T5. What is the correct response?",
    "o": [
     "Add DEF to the fuel tank",
     "Add DEF to the coolant expansion tank",
     "The car is gasoline-fueled with a three-way catalytic converter and uses no DEF",
     "Add DEF to the windshield washer reservoir"
    ],
    "a": 2,
    "why": "Volvo's manual says the V60 has a three-way catalytic converter and must use unleaded gasoline only; API says DEF is used with diesel engines.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "B1": {
  "body": [
   "Volvo's owner's manual gives the normal behavior to compare against on a road test: from a cold start the transmission may upshift at slightly higher engine speed until the fluid warms up, and pressing the accelerator right after selecting a gear causes a harsh engagement and early wear.",
   "Engagement is judged with the engine idling: the selector is moved at idle and the driver waits to feel the gear take before accelerating.",
   "The same drive screens the axles: GKN links a knock while cornering to a worn CV joint, grinding to rotational play between joint and shaft, and a vibration that grows with speed to joint play or a bent shaft.",
   "OBD II watches the engine, transmission, electrical and emission systems and lights the malfunction indicator lamp when it finds a fault; a fault stays recorded even if the lamp later goes out on its own.",
   "SAE J2012 defines the standard trouble codes that OBD systems report and reserves code ranges for each vehicle maker's own use.",
   "Volvo's shift-quality bulletin TJ 32169 shows the order of work: read and record codes with VIDA (it lists TCM code P089500), then follow its fault tracing to a control-module software update, an adaptation that must log 20 good N-D shifts and 50 good 5-4 shifts, or removing the transmission for repair."
  ],
  "car": "The owner's manual says a warning symbol and text message appear if the transmission risks overheating. TJ 32169 states it is only for the 6-speed TF-80SC/SD, so it shows Volvo's method but is not a fix for this car's TG-81SC.",
  "src": [
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Workshop Tips (GKN Automotive, LÖBRO driveshafts)",
    "https://www.gknautomotive.com/media/4w3dhu1e/workshop_tips_loebro_cv_gb.pdf"
   ],
   [
    "J2012_202509: Diagnostic Trouble Code Definitions - Recommended Practice",
    "https://saemobilus.sae.org/standards/j2012_202509-diagnostic-trouble-code-definitions"
   ],
   [
    "Volvo Technical Journal TJ 32169.11.0: TF80/Rough shift N-D and/or 5-4",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10165235-9999.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A 2016 V60 owner reports a harsh clunk when pulling away immediately after moving the selector from P to D. No codes are stored. Which is the most likely cause?",
    "o": [
     "Accelerating before the gear has engaged",
     "A worn outer CV joint",
     "Low brake fluid",
     "A failed wheel bearing"
    ],
    "a": 0,
    "why": "Volvo's manual says the engine should be idling when the selector is moved and that accelerating right after selecting a gear causes harsh engagement and premature transmission wear.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Technician A says a fault stays recorded in OBD II even after the check engine light goes out by itself. Technician B says the V60's OBD II system monitors only the engine and emission systems, not the transmission. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Volvo's manual says OBD II monitors the engine, transmission, electrical and emission systems, and that a fault remains recorded if the light went out without any action.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "B2": {
  "body": [
   "The 2016 V60 owner's manual specifies AW1 transmission fluid for the TG-81SC, with a volume of 7 US qts (6.6 liters).",
   "Its pre-trip checklist says to have the transmission oil level checked; the manual describes a dipstick check only for engine oil.",
   "Some automatics have no transmission dipstick from the factory; febi's guide for the Mercedes 722.6 checks the level with the car level on its wheels and reads it against a temperature-based range on a service dipstick.",
   "Where a dipstick exists, Mobil's procedure reads the level with the fluid at operating temperature, the car on level ground, the selector moved through all gears and back to P, and the engine idling.",
   "For condition, AMSOIL puts a drop on a clean white rag: it should look red, while dark or burnt-smelling fluid means a change is due; Mobil also calls for a change when the dipstick shows dark or burnt-smelling fluid.",
   "Low fluid can cause noise, slipping, overheated clutch components, harsh or rough shifts and no drive engagement in forward or reverse."
  ],
  "car": "The manual lists AW1 and 7 US qts (6.6 liters) for the TG-81SC and gives no owner procedure for checking it; it says to have the level checked.",
  "src": [
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Tips for Checking the Oil Level in 5-Speed Automatic Transmissions (722.6) from Mercedes-Benz - febi Blog",
    "https://blog.febi.com/en/tips-for-checking-the-oil-level-in-5-speed-automatic-transmissions-722-6-from-mercedes-benz/"
   ],
   [
    "How to Change Transmission Fluid and Filter | Mobil™",
    "https://www.mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/how-to-change-transmission-fluid-and-filter"
   ],
   [
    "How to Check Your Car's Fluids: All Six, in 15 Minutes - AMSOIL Blog",
    "https://blog.amsoil.com/how-to-check-fluids-in-a-car/"
   ],
   [
    "Automatic vs Manual Transmission Fluid Types | Castrol® USA",
    "https://www.castrol.com/en_us/united-states/home/learn/car-maintenance/transmission-fluid-types.html"
   ]
  ],
  "qs": [
   {
    "q": "A technician wipes a drop of ATF on a white rag. It is dark brown and smells burnt. What does this most likely indicate?",
    "o": [
     "The fluid has degraded and a fluid change is due",
     "The fluid is new and has not circulated yet",
     "Engine coolant has mixed into the fluid",
     "The fluid is a CVT fluid, which is always brown"
    ],
    "a": 0,
    "why": "AMSOIL says healthy ATF on a white rag should be red, and dark or burnt-smelling fluid indicates it is time for a change.",
    "src": [
     "How to Check Your Car's Fluids: All Six, in 15 Minutes - AMSOIL Blog",
     "https://blog.amsoil.com/how-to-check-fluids-in-a-car/"
    ]
   },
   {
    "q": "Technician A says every automatic transmission has an owner dipstick. Technician B says an automatic transmission's fluid level reading depends on the fluid's temperature. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "febi describes an automatic with no dipstick supplied from the factory whose level is read against a temperature-based range, so A is wrong and B is right.",
    "src": [
     "Tips for Checking the Oil Level in 5-Speed Automatic Transmissions (722.6) from Mercedes-Benz - febi Blog",
     "https://blog.febi.com/en/tips-for-checking-the-oil-level-in-5-speed-automatic-transmissions-722-6-from-mercedes-benz/"
    ]
   }
  ]
 },
 "B3": {
  "body": [
   "Volvo's pre-trip checklist includes looking for fuel, oil and fluid leaks.",
   "A rotating shaft seal is never completely tight: Victor Reinz explains that a small, defined amount of oil passes under the lip to lubricate it, while the lip must still seal when the shaft stops.",
   "SKF names poor installation as the most common cause of early seal failure: a seal that got dirty, a lip not lubricated at start-up, or the wrong tool used to seat it; heat also shortens life, and a 15 °C rise can halve a nitrile seal's life.",
   "PTFE-lip seals are the exception: they go on dry over a dry shaft using the assembly sleeve, oil or grease on the lip makes them fail at once, and the new lip should not run in the old seal's track.",
   "For a pan gasket, Mobil's procedure cleans both sealing surfaces, holds the new gasket in place with oil-soluble grease instead of sealer or adhesive, and tightens the bolts to spec in a spiral from the center out.",
   "GKN warns that oil drains out when a front driveshaft is pulled from the gearbox housing."
  ],
  "car": "The owner's manual's long-trip list includes checking for fuel, oil and fluid leakage and having the transmission oil level checked.",
  "src": [
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "PTFE Oil Seals and Their Installation (Victor Reinz)",
    "https://victorreinz.com/functions/csdownload3.aspx?id=145&org=002&key=a32e8ddf2294b43b571a5a74ebe7443f55a7e3a00e1002a4a10797e0cc4d0099"
   ],
   [
    "Seal analysis pays - Evolution (SKF)",
    "https://evolution.skf.com/us/seal-analysis-pays/"
   ],
   [
    "How to Change Transmission Fluid and Filter | Mobil™",
    "https://www.mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/how-to-change-transmission-fluid-and-filter"
   ],
   [
    "Workshop Tips (GKN Automotive, LÖBRO driveshafts)",
    "https://www.gknautomotive.com/media/4w3dhu1e/workshop_tips_loebro_cv_gb.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says a conventional rubber-lip seal fails early if its lip is not lubricated at start-up. Technician B says a PTFE-lip seal should be oiled before it is installed. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Victor Reinz says oil or grease on the lip, as used with classical rubber-lip seals, makes a PTFE seal fail right after installation, so A is right and B is wrong.",
    "src": [
     "PTFE Oil Seals and Their Installation (Victor Reinz)",
     "https://victorreinz.com/functions/csdownload3.aspx?id=145&org=002&key=a32e8ddf2294b43b571a5a74ebe7443f55a7e3a00e1002a4a10797e0cc4d0099"
    ]
   },
   {
    "q": "A newly installed transmission shaft seal leaks within a week. Which is the most likely cause?",
    "o": [
     "An installation error, such as a dirty seal or the wrong installer tool",
     "The new fluid was too clean",
     "The shaft was turning too slowly",
     "The seal was too new to have worn in"
    ],
    "a": 0,
    "why": "SKF says improper installation is the most common reason for premature seal failure, including a dirty seal, an unlubricated lip and the wrong seating tool.",
    "src": [
     "Seal analysis pays - Evolution (SKF)",
     "https://evolution.skf.com/us/seal-analysis-pays/"
    ]
   }
  ]
 },
 "B4": {
  "body": [
   "Driveshafts carry torque from the differential to the wheels; GKN ranks age-related wear as the most common cause of joint damage, followed by failed boots, poor grease and mistakes during removal and installation.",
   "A routine check covers a tight fit, grease on the shaft, a bent or damaged shaft, the boots and clamps, radial play at the slip spline and joints, and the fixed joint through every steering angle; torn, slipped and porous boots are the most frequent cause of failure.",
   "To replace a wheel-side boot, GKN cuts off the clamps, removes and cleans the joint, fits the boot between the shaft ridges, packs half the supplied grease in the joint, drives the joint on until the circlip snaps in, adds the rest of the grease, lets the air out of the boot and clamps both ends.",
   "The new boot must be the same material as the original (rubber or TPE), and stainless clamps are tightened to 23–30 Nm unless the vehicle maker specifies otherwise.",
   "Axle nuts are always replaced with new ones and torqued to the vehicle maker's figure, and the shaft must not be left hanging from the gearbox, which overstretches the plunging joint.",
   "Cardone notes that pulling on an axle can slide the CV joint out of its housing, making an old axle look longer than its replacement; its shafts are measured fully compressed."
  ],
  "car": null,
  "src": [
   [
    "Workshop Tips (GKN Automotive, LÖBRO driveshafts)",
    "https://www.gknautomotive.com/media/4w3dhu1e/workshop_tips_loebro_cv_gb.pdf"
   ],
   [
    "Custom-fit boot kits for every vehicle (GKN Automotive)",
    "https://www.gknautomotive.com/media/aobox3nb/gkn-068-24-factsheet-manschetten-gb-251013-screen.pdf"
   ],
   [
    "PT60-0011 Why is the replacement axle a different length than the OE?",
    "https://www.cardone.com/content/Products/PT60-0011.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A front-wheel-drive car makes a rhythmic knocking noise only while turning. Which is the most likely cause?",
    "o": [
     "A worn CV joint",
     "A worn transmission mount",
     "Low automatic transmission fluid",
     "An out-of-balance tire"
    ],
    "a": 0,
    "why": "GKN's test-drive guide links knocking in corners to the balls riding over pits worn into the CV joint.",
    "src": [
     "Workshop Tips (GKN Automotive, LÖBRO driveshafts)",
     "https://www.gknautomotive.com/media/4w3dhu1e/workshop_tips_loebro_cv_gb.pdf"
    ]
   },
   {
    "q": "Technician A says torn or misaligned boots are the most common cause of CV joint failure. Technician B says stainless steel boot clamps only need to be hand tight. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "GKN says distorted, misaligned or leaking boots are the most common cause of joint failure and that stainless clamps are tightened to 23–30 Nm with a clamp tool unless the maker says otherwise.",
    "src": [
     "Custom-fit boot kits for every vehicle (GKN Automotive)",
     "https://www.gknautomotive.com/media/aobox3nb/gkn-068-24-factsheet-manschetten-gb-251013-screen.pdf"
    ]
   }
  ]
 },
 "B5": {
  "body": [
   "Volvo monitors transmission temperature; if overheating threatens, a warning symbol and text message appear, and selecting P or N during long idles at a standstill helps keep the fluid from overheating.",
   "Hayden explains that many original-equipment transmission coolers are a water-cooled oil cooler inside the radiator, so heavy loads and stop-and-go traffic heat the engine coolant too.",
   "The steel lines run from the transmission to the radiator tank; with the engine warm, the hotter line is the supply and the cooler one is the return.",
   "Derale's instructions keep hoses away from sharp edges, moving parts and hot engine parts, because a kinked hose restricts flow and can cause transmission failure; its minimum bend radius is 3 in for one kit and more than 5 in for another.",
   "Fittings are tightened with two wrenches, one holding the cooler port, so the core is not damaged.",
   "After any cooler or line work, the engine is run, the lines are checked for leaks, and the fluid level is checked and topped up."
  ],
  "car": "The owner's manual describes the overheating warning and says a message appears if the automatic transmission overheats while towing. Where this car's transmission cooler sits is unconfirmed.",
  "src": [
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Transmission Oil Cooler Kit Installation Procedure (Hayden, 8P103)",
    "https://www.haydenauto.com/media/10936/8p103_en_ada.pdf"
   ],
   [
    "Derale Installation Instructions: Automatic Transmission Filter Kit w/ Gauge, Part # 13091",
    "https://derale.com/images/stories/virtuemart/product/pdfs/13091.pdf"
   ],
   [
    "Derale 13602-13603 Fin and Plate Transmission Oil Cooler Installation Instructions",
    "https://derale.com/product-footer/product-instructions-footer?download=89%3A13602&start=80"
   ]
  ],
  "qs": [
   {
    "q": "With the engine warmed up, a technician feels the two transmission cooler lines at the radiator. Which line is the return to the transmission?",
    "o": [
     "The cooler of the two lines",
     "The hotter of the two lines",
     "Whichever line is on top",
     "Both lines carry fluid in both directions"
    ],
    "a": 0,
    "why": "Hayden's instructions identify the return line as the cooler of the two lines after running the engine.",
    "src": [
     "Transmission Oil Cooler Kit Installation Procedure (Hayden, 8P103)",
     "https://www.haydenauto.com/media/10936/8p103_en_ada.pdf"
    ]
   },
   {
    "q": "Technician A says a common original-equipment transmission cooler is a water-cooled oil cooler inside the radiator. Technician B says the fluid level should be checked and topped up after cooler work. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Hayden describes the stock cooler as a water-cooled oil cooler located in the radiator and ends both installation methods with a leak check and a fluid level check.",
    "src": [
     "Transmission Oil Cooler Kit Installation Procedure (Hayden, 8P103)",
     "https://www.haydenauto.com/media/10936/8p103_en_ada.pdf"
    ]
   }
  ]
 },
 "B6": {
  "body": [
   "Powertrain mounts isolate the engine's noise, vibration and harshness from the body; febi groups them as rubber, hydraulic and electronically controlled types.",
   "A rubber mount's stiffness comes from its elastomer, while a hydraulic mount has upper and lower fluid chambers joined by channels and a rubber valve that changes its damping under load.",
   "Vacuum-controlled and electronically switched mounts stay soft at idle and firm up at higher engine speeds or while driving.",
   "All mounts wear out over time, which shows as added vibration, noise and harshness; hydraulic mounts can also leak fluid.",
   "Vacuum-controlled mounts can leak air and affect engine management, and electronically controlled mounts can log fault codes in the control unit.",
   "Stop/start, cylinder deactivation and higher compression ratios all increase the vibration the mounts must absorb, and replacement follows the correct procedure for the vehicle."
  ],
  "car": "The V60 has engine start/stop (owner's manual, Start/Stop section), which febi lists as a feature that increases the vibration mounts must absorb. The type of mounts on this car is unconfirmed.",
  "src": [
   [
    "Bad Vibrations: A Closer Look at Engine Mounts - febi Blog",
    "https://blog.febi.com/en/bad-vibrations-a-closer-look-at-engine-mounts/"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A hydraulic engine mount has an oily, wet film on its body and the car vibrates more than before at idle. What is the most likely cause?",
    "o": [
     "The mount is leaking its damping fluid",
     "The mount is working normally",
     "The ATF level is too high",
     "The engine oil is the wrong grade"
    ],
    "a": 0,
    "why": "febi says hydraulic mounts can fail by leaking fluid, which reduces their damping and lets more vibration through.",
    "src": [
     "Bad Vibrations: A Closer Look at Engine Mounts - febi Blog",
     "https://blog.febi.com/en/bad-vibrations-a-closer-look-at-engine-mounts/"
    ]
   },
   {
    "q": "Technician A says an electronically controlled engine mount can set a fault code. Technician B says a leaking vacuum-controlled mount can cause engine management problems. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "febi notes that electrical faults in electronic mounts can be logged as fault codes and that vacuum-mount leaks can cause engine management problems.",
    "src": [
     "Bad Vibrations: A Closer Look at Engine Mounts - febi Blog",
     "https://blog.febi.com/en/bad-vibrations-a-closer-look-at-engine-mounts/"
    ]
   }
  ]
 },
 "B7": {
  "body": [
   "Volvo's manual says the transmission oil does not need changing for its service life under normal driving, though a change may be needed under adverse conditions; the TG-81SC takes 7 US qts (6.6 liters) of AW1.",
   "Generic schedules differ: Mobil suggests about every 30,000 miles or 30 months and Castrol 60,000 to 100,000 miles, but for this car Volvo's statement governs.",
   "A drain and fill replaces only about 40 to 60 percent of the fluid because the rest stays in the torque converter and cooler lines; a machine flush replaces up to 95 percent.",
   "Castrol advises a drain and fill rather than a flush on a high-mileage transmission that has never been serviced, since a flush can dislodge debris, and an inspection first if it is already slipping; metal pieces big enough to pick up mean the transmission needs inspection.",
   "Mobil's pan-and-filter service drains warm fluid, removes and inspects the pan for metal, fits a new filter, O-ring and gasket, torques the pan bolts, refills, then warms the car up and checks for leaks and level.",
   "Fluid is added in small amounts, because overfilling can cause foaming and erratic shifts."
  ],
  "car": "Volvo states the TG-81SC's fluid does not need changing under normal driving but may under adverse conditions. Unless your service log or the CARFAX history in Maintenance shows a fluid change, treat any past change as unknown.",
  "src": [
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "How to Change Transmission Fluid and Filter | Mobil™",
    "https://www.mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/how-to-change-transmission-fluid-and-filter"
   ],
   [
    "How to Change Transmission Fluid Yourself | Castrol® USA",
    "https://www.castrol.com/en_us/united-states/home/learn/car-maintenance/10-steps-to-change-transmission-fluid.html"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says a pan drain and refill replaces nearly all of the automatic transmission fluid. Technician B says part of the old fluid stays in the torque converter and cooler lines. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Castrol says a drain and fill replaces about 40 to 60 percent of the fluid because the rest stays in the torque converter and cooler lines.",
    "src": [
     "How to Change Transmission Fluid Yourself | Castrol® USA",
     "https://www.castrol.com/en_us/united-states/home/learn/car-maintenance/10-steps-to-change-transmission-fluid.html"
    ]
   },
   {
    "q": "According to Volvo's 2016 V60 owner's manual, when does the automatic transmission oil need changing?",
    "o": [
     "Every 30,000 miles",
     "Not under normal driving conditions, but possibly under adverse conditions",
     "At every engine oil change",
     "Every 60,000 miles"
    ],
    "a": 1,
    "why": "The manual's specification table footnote says the transmission oil does not need changing under normal driving but may need it under adverse conditions.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "C1": {
  "body": [
   "A hydraulic clutch works like hydraulic brakes: the pedal moves a master cylinder, a line carries the fluid, and a slave cylinder releases the clutch, either an external release cylinder or a concentric slave cylinder (CSC) inside the bell housing.",
   "The master cylinder's reservoir is either shared with the brakes or separate, and in almost all cases the clutch uses brake fluid; the owner's manual names the grade when the reservoir is separate.",
   "Air in the system makes the clutch hard to disengage, so ZF calls for bleeding to the vehicle maker's instructions after clutch work or replacing hydraulic parts.",
   "ZF's pressure method: connect the bleeder at the reservoir, apply no more than 2 bar, open the slave's bleed nipple into a clear tube until no bubbles appear, close it, set the level to MAX, then press the pedal several times and confirm it returns on its own; the pedal is not pressed during bleeding.",
   "Methods vary by car: a Bilstein tip for some Nissan and Renault CSCs bleeds by holding the pedal down and forbids pressure or vacuum bleeders, while a LuK tip for a CSC on Dacia, Nissan and Renault models uses a bleeding device, so the vehicle maker's method decides.",
   "Valeo's replacement signs are a pedal that sinks slowly or does not return and leaks at the master, a pushrod that does not return or leaks at the release cylinder, and noise or a pedal that stays down at the CSC; brake fluid absorbs moisture, and Brembo generally suggests replacing it every 2 to 3 years unless the maker says otherwise."
  ],
  "car": "Not on this car: the 2016 V60 US owner's manual lists only automatic transmissions (TF-80SC, TG-81SC, TF-71SC) in its transmission oil table, so there is no clutch hydraulic system to service. Its brakes use DOT 4, which the manual says must never be mixed with another fluid type.",
  "src": [
   [
    "Clutch Hydraulics | Valeo Service Asean",
    "https://th.valeoservice.com/en-th/passenger-car/transmission-systems/clutch-hydraulics"
   ],
   [
    "Bleeding the Hydraulic Clutch Actuation System - ZF Aftermarket",
    "https://aftermarket.zf.com/en/aftermarket-portal/for-workshops/useful-tips/clutches/bleeding-clutch-actuations/"
   ],
   [
    "INF12231 GB: Concentric Slave Cylinder Bleeding (Ferdinand Bilstein UK)",
    "https://cdn.partsfinder.bilsteingroup.com/pf-document/INF12231_GB.PDF"
   ],
   [
    "LuK Service Info: Bleeding process of CSC 510 0097 10 (Schaeffler, LuK 0081)",
    "https://www.techtips.ie/LuK/concentric-slave-cylinder-csc-bleeding-process.pdf"
   ],
   [
    "Replacing the Slave Cylinder - ZF Aftermarket",
    "https://aftermarket.zf.com/us/aftermarket-portal/for-workshops/useful-tips/clutches/replacing-the-slave-cylinder/"
   ],
   [
    "Brake fluid: when changing it saves the whole team - Brembo - Brembo Parts",
    "https://www.bremboparts.com/europe/en/news/brake-fluid-when-changing-it-saves-the-whole-team-90475"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "After a clutch slave cylinder is replaced, the clutch is hard to disengage. Which is the most likely cause?",
    "o": [
     "Air left in the hydraulic system",
     "Overfilled engine oil",
     "A worn CV boot",
     "Low transmission fluid in an automatic"
    ],
    "a": 0,
    "why": "ZF names difficulty disengaging the clutch as a symptom of air in the hydraulic release system and calls for bleeding after hydraulic parts are replaced.",
    "src": [
     "Bleeding the Hydraulic Clutch Actuation System - ZF Aftermarket",
     "https://aftermarket.zf.com/en/aftermarket-portal/for-workshops/useful-tips/clutches/bleeding-clutch-actuations/"
    ]
   },
   {
    "q": "Technician A says the clutch pedal should be pumped during pressure bleeding to push air out faster. Technician B says the bleeding pressure should be kept low because slow-moving fluid carries more air out. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "ZF says not to operate the pedal while pressure bleeding, since excess travel can make the cylinder leak, and to keep pressure as low as possible because slow flow removes more air.",
    "src": [
     "Bleeding the Hydraulic Clutch Actuation System - ZF Aftermarket",
     "https://aftermarket.zf.com/en/aftermarket-portal/for-workshops/useful-tips/clutches/bleeding-clutch-actuations/"
    ]
   }
  ]
 },
 "C2": {
  "body": [
   "Engine and transmission mounts hold the powertrain and keep its noise, vibration and harshness out of the body; the engine is the largest source of all three.",
   "Makers choose rubber, hydraulic or electronically controlled mounts depending on the engine's features, cost and the brand's quality target.",
   "Mounts deteriorate with age and stress; worn ones pass more vibration and noise, and hydraulic mounts can leak their fluid.",
   "Electronically controlled mounts can store fault codes, and leaking vacuum-controlled mounts can disturb engine management, so a scan belongs in the diagnosis."
  ],
  "car": "This car is an automatic (owner's manual transmission oil table), so its mounts are covered under task B6; there is no manual-drivetrain version of the job on the V60.",
  "src": [
   [
    "Bad Vibrations: A Closer Look at Engine Mounts - febi Blog",
    "https://blog.febi.com/en/bad-vibrations-a-closer-look-at-engine-mounts/"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Which type of powertrain mount changes its stiffness by moving fluid between two chambers through channels and a rubber valve?",
    "o": [
     "Hydraulic mount",
     "Solid rubber mount",
     "Polyurethane bushing",
     "Torque strut with a steel sleeve"
    ],
    "a": 0,
    "why": "febi describes the hydraulic mount as having upper and lower fluid chambers joined by channels and a rubber valve that alters its stiffness.",
    "src": [
     "Bad Vibrations: A Closer Look at Engine Mounts - febi Blog",
     "https://blog.febi.com/en/bad-vibrations-a-closer-look-at-engine-mounts/"
    ]
   },
   {
    "q": "febi lists all of these as features that increase the vibration a mount must absorb EXCEPT:",
    "o": [
     "Stop/start",
     "Cylinder deactivation",
     "Higher compression ratio",
     "Electric power steering"
    ],
    "a": 3,
    "why": "febi names stop/start, cylinder deactivation and increased compression ratios as magnifying engine vibration; power steering is not on its list.",
    "src": [
     "Bad Vibrations: A Closer Look at Engine Mounts - febi Blog",
     "https://blog.febi.com/en/bad-vibrations-a-closer-look-at-engine-mounts/"
    ]
   }
  ]
 },
 "C3": {
  "body": [
   "On a cable shifter, the cable runs from the shift lever to the transmission's control lever, clips into a bracket, and pivots on a bushing at the cable end; Ford's bulletin 21-2033 for its automatic transaxles shows these parts.",
   "A damaged or missing bushing lets the lever move without putting the transmission in the matching gear, and the cluster can show a different gear from the one selected.",
   "The repair presses the old bushing out, fits the new one by hand with no grease, and replaces the cable if its end is damaged.",
   "Adjustment puts the selector and the transmission lever in the same detent, then locks the cable adjuster.",
   "The check afterward is that the engine starts only in Park and Neutral and the reverse lamps light in Reverse."
  ],
  "car": "The V60 has no manual gearbox. Its gear selector is held in P until the brake pedal is pressed and the ignition is in at least mode II, and a shiftlock override under the mat behind the center console releases it with the key blade (owner's manual).",
  "src": [
   [
    "Ford TSB 21-2033: Shifter Not Moving The Transmission To The Proper Gear Position",
    "https://static.nhtsa.gov/odi/tsbs/2021/MC-10189767-0001.pdf"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "The instrument cluster shows D, but the transmission is not in Drive. Which is the most likely cause?",
    "o": [
     "A damaged or missing shift cable bushing",
     "A worn CV boot",
     "Low engine oil",
     "A failed engine mount"
    ],
    "a": 0,
    "why": "Ford's bulletin 21-2033 lists a damaged or missing shifter bushing as causing the transmission not to reach the selected position and a cluster/gear mismatch.",
    "src": [
     "Ford TSB 21-2033: Shifter Not Moving The Transmission To The Proper Gear Position",
     "https://static.nhtsa.gov/odi/tsbs/2021/MC-10189767-0001.pdf"
    ]
   },
   {
    "q": "Technician A says a new shift cable bushing should be greased before it is installed. Technician B says the repair is checked by confirming the engine starts only in Park and Neutral. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Ford's procedure installs the bushing dry with no grease and ends by verifying the engine starts only in Park and Neutral.",
    "src": [
     "Ford TSB 21-2033: Shifter Not Moving The Transmission To The Proper Gear Position",
     "https://static.nhtsa.gov/odi/tsbs/2021/MC-10189767-0001.pdf"
    ]
   }
  ]
 },
 "C4": {
  "body": [
   "A conventional oil seal is a metal case carrying a rubber lip that a spring presses onto the shaft; a small amount of oil passes the lip to lubricate it, and the lip must still seal when the shaft stops.",
   "SKF lists the installation basics: a burr-free shaft lead-in of about 15 degrees, a housing bore chamfer of 15 to 30 degrees, a clean seal, a lubricated lip at start-up, and the correct tool to seat it fully; a worn shaft can take a repair sleeve such as SKF's Speedi-Sleeve.",
   "PTFE-lip seals go on dry with their assembly sleeve, and Victor Reinz says to wait four hours before starting the engine so the new lip can conform to the shaft.",
   "GKN warns that oil drains when a driveshaft is pulled from the gearbox, and on reassembly a lock ring at the gearbox must engage.",
   "On a concentric slave cylinder, ZF warns that lubricants make the seals swell and that squeezing the piston by hand damages the seals."
  ],
  "car": "Not on this car: the US owner's manual lists only automatic transmissions. The same seal practice applies to its automatic transmission under task B3.",
  "src": [
   [
    "PTFE Oil Seals and Their Installation (Victor Reinz)",
    "https://victorreinz.com/functions/csdownload3.aspx?id=145&org=002&key=a32e8ddf2294b43b571a5a74ebe7443f55a7e3a00e1002a4a10797e0cc4d0099"
   ],
   [
    "Seal analysis pays - Evolution (SKF)",
    "https://evolution.skf.com/us/seal-analysis-pays/"
   ],
   [
    "Workshop Tips (GKN Automotive, LÖBRO driveshafts)",
    "https://www.gknautomotive.com/media/4w3dhu1e/workshop_tips_loebro_cv_gb.pdf"
   ],
   [
    "Replacing the Slave Cylinder - ZF Aftermarket",
    "https://aftermarket.zf.com/us/aftermarket-portal/for-workshops/useful-tips/clutches/replacing-the-slave-cylinder/"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "When installing a PTFE-lip shaft seal, which step is correct?",
    "o": [
     "Install it dry using the supplied assembly sleeve",
     "Coat the lip with grease first",
     "Start the engine right away to seat the lip",
     "Position the new lip in the old seal's wear track"
    ],
    "a": 0,
    "why": "Victor Reinz says PTFE lips and the shaft must be dry, the sleeve is used for assembly, and the new lip should not run where the old one did.",
    "src": [
     "PTFE Oil Seals and Their Installation (Victor Reinz)",
     "https://victorreinz.com/functions/csdownload3.aspx?id=145&org=002&key=a32e8ddf2294b43b571a5a74ebe7443f55a7e3a00e1002a4a10797e0cc4d0099"
    ]
   },
   {
    "q": "Technician A says the seal bore should have a burr-free chamfered lead-in. Technician B says heat has little effect on a nitrile seal's life. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "SKF recommends a 15 to 30 degree burr-free chamfer on the bore and says a 15 °C temperature rise can halve a nitrile seal's life.",
    "src": [
     "Seal analysis pays - Evolution (SKF)",
     "https://evolution.skf.com/us/seal-analysis-pays/"
    ]
   }
  ]
 },
 "C5": {
  "body": [
   "Manual transmission fluid must give smooth synchronizer engagement, durability and good shift quality; it is usually brown to amber.",
   "Common grades include SAE 80W, 75W-90, 80W-90 and SAE 90, but some makers call for engine oil or ATF, so the owner's manual decides.",
   "Castrol's generic guide suggests changing manual transmission fluid every 30,000 to 60,000 miles, with the owner's manual taking priority.",
   "Gear housings checked at a fill plug follow the method AMSOIL gives for differentials: clean around the plug, remove it, and the fluid should come up to the bottom of the fill port; add the specified lube until it does.",
   "Leaking or worn-out transmission fluid shows up as grinding or slipping gears."
  ],
  "car": "Not on this car: the US owner's manual lists only automatic transmissions. Volvo's 2016 V60 Cross Country support page for Malta lists an M66 manual gearbox taking about 1.45 litres of BOT 350M3, so Volvo built manual versions for other markets.",
  "src": [
   [
    "Automatic vs Manual Transmission Fluid Types | Castrol® USA",
    "https://www.castrol.com/en_us/united-states/home/learn/car-maintenance/transmission-fluid-types.html"
   ],
   [
    "How to Change Transmission Fluid Yourself | Castrol® USA",
    "https://www.castrol.com/en_us/united-states/home/learn/car-maintenance/10-steps-to-change-transmission-fluid.html"
   ],
   [
    "How to Check Your Car's Fluids: All Six, in 15 Minutes - AMSOIL Blog",
    "https://blog.amsoil.com/how-to-check-fluids-in-a-car/"
   ],
   [
    "V60 Cross Country Transmission fluid - grade and volume | Volvo Support MT",
    "https://www.volvocars.com/mt/support/car/v60-cross-country/2016/article/8dc58964f78de60cc0a801e8001b6214/"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "How to check transmission fluid | Castrol UK & Ireland",
    "https://www.castrol.com/en_gb/united-kingdom/home/learn/car-maintenance/how-to-check-transmission-fluid.html"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says manual transmission fluid must protect the synchronizers. Technician B says some manual transmissions specify ATF or engine oil instead of gear oil. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Castrol lists synchronizer compatibility as a key requirement of manual transmission fluid and notes that some makers recommend engine oil or ATF.",
    "src": [
     "Automatic vs Manual Transmission Fluid Types | Castrol® USA",
     "https://www.castrol.com/en_us/united-states/home/learn/car-maintenance/transmission-fluid-types.html"
    ]
   },
   {
    "q": "A technician removes the fill plug on a gear oil housing to check the level. Where should the fluid be?",
    "o": [
     "At the bottom of the fill port",
     "One inch below the fill port",
     "Halfway up the housing",
     "Overflowing from the fill port with the engine running"
    ],
    "a": 0,
    "why": "AMSOIL's fill-plug check says the lube should come up to the bottom of the fill port, and to add lube until it reaches that point.",
    "src": [
     "How to Check Your Car's Fluids: All Six, in 15 Minutes - AMSOIL Blog",
     "https://blog.amsoil.com/how-to-check-fluids-in-a-car/"
    ]
   }
  ]
 },
 "C6": {
  "body": [
   "A drivetrain road test recreates the complaint while noting road speed, engine rpm, gear, whether the car is pulling or coasting, and the load it carries (Spicer).",
   "Clicking or knocking while cornering points to a worn CV joint; vibration that grows with road speed can come from excess joint play or a bent shaft (GKN).",
   "A bearing hum or growl is present in a straight line and gets louder with a slight steering input; Timken notes the faulty bearing is typically on the side opposite the rumble.",
   "A clunk when changing direction or going from acceleration to coast suggests play in the CV or U-joints or excess differential backlash, not usually a bearing (Timken).",
   "To isolate a wheel-end cause, swap in a known-good wheel assembly (Spicer); to pin down a noisy bearing, SKF runs the wheels on a hoist at moderate speed and listens at each one with a stethoscope, staying clear of moving parts."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so the driven wheels are the fronts and there is no front-to-rear driveshaft or rear differential to check on the road test.",
  "src": [
   [
    "Spicer Vibration Diagnostics (Dana RRMT-0001)",
    "https://media.spicerparts.com/cfs/files/media/aqpsgAR84mMM4S8Tw/CVSP-J1140-Vibration"
   ],
   [
    "GKN Automotive Tech Tips: Driveshaft inspection (Autobiz Tech Tips, 2012)",
    "https://www.techtips.ie/GKN-Automotive/driveshaft-inspection.pdf"
   ],
   [
    "Timken Light Vehicle TechTips LV5: Symptoms of a Worn Wheel Hub Bearing",
    "https://www.timken.com/wp-content/uploads/2017/08/LV5-Symptoms-of-a-Worn-Wheel-Hub-Bearing.pdf"
   ],
   [
    "SKF Tech tip TT 08-011: Hub unit wheel bearing noise",
    "https://cdn.skfmediahub.skf.com/api/public/0901d1968019eb1e/pdf_preview_medium/0901d1968019eb1e_pdf_preview_medium.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A car makes a rhythmic clicking only while accelerating through tight turns. Which part is the most likely cause?",
    "o": [
     "Worn outer CV joint",
     "Worn rear wheel bearing",
     "Low differential fluid",
     "Out-of-balance tire"
    ],
    "a": 0,
    "why": "GKN traces clicking or knocking in corners to the balls of a CV joint moving over pits worn into the joint; Timken also links snapping or clicking in sharp turns to a worn outer CV joint.",
    "src": [
     "GKN Automotive Tech Tips: Driveshaft inspection (Autobiz Tech Tips, 2012)",
     "https://www.techtips.ie/GKN-Automotive/driveshaft-inspection.pdf"
    ]
   },
   {
    "q": "Technician A says a wheel-bearing hum usually gets louder when the steering wheel is turned slightly. Technician B says a clunk when switching from acceleration to coasting usually means a wheel bearing. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Timken describes bearing noise as present in a straight line and louder with slight steering, while a clunk on load reversal points to CV or U-joint play or differential backlash, not generally to bearings.",
    "src": [
     "Timken Light Vehicle TechTips LV5: Symptoms of a Worn Wheel Hub Bearing",
     "https://www.timken.com/wp-content/uploads/2017/08/LV5-Symptoms-of-a-Worn-Wheel-Hub-Bearing.pdf"
    ]
   }
  ]
 },
 "C7": {
  "body": [
   "Phasing is how the yokes at the two ends of a driveshaft line up: 'in phase' means the yoke ears are in line, while some shafts are built offset by a set angle to cancel torsional vibration (Spicer).",
   "Before removal, mark the bearing positions against the yokes and the two halves of the slip spline so the shaft goes back in its original position; Spicer warns against changing a shaft's phasing without the vehicle maker's approval.",
   "Reassembling a shaft out of phase can cause vibration and failure of driveline parts; Spicer's fix for re-indexing is to separate at the end yoke, turn it 180 degrees and reassemble.",
   "U-joint inspection looks for damaged or loose bearing straps and retainers, missing snap rings, loose flange bolts, turning bearing cups and missing grease fittings; Spicer's heavy-duty SPL guide replaces a joint with more than 0.006 in. of movement relative to the end yoke.",
   "Greasable joints are purged until fresh grease shows at all four bearing seals, and a joint that will not purge at every position is replaced (Spicer SPL).",
   "For CV joints, torn, slipped or porous boots are the most frequent cause of failure; grease outside the boot signals a problem, and joints are checked for radial play through all steering angles (GKN)."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so it has no front-to-rear driveshaft or U-joints to phase; the boot and joint checks are the part of this task that matter for its driven front wheels.",
  "src": [
   [
    "Spicer Driveline Phasing, service/technical letter JOI-TEC-082 (Dana, Sept 2017)",
    "https://static.nhtsa.gov/odi/tsbs/2017/MC-10119574-9999.pdf"
   ],
   [
    "Spicer Vibration Diagnostics (Dana RRMT-0001)",
    "https://media.spicerparts.com/cfs/files/media/aqpsgAR84mMM4S8Tw/CVSP-J1140-Vibration"
   ],
   [
    "Spicer Life Series (SPL) U-Joint Service - Quick Reference",
    "https://www.dana.com/globalassets/resource-library/commercial-vehicle/customer-support/spl-u-joint-service-guide.pdf"
   ],
   [
    "GKN Automotive Tech Tips: Driveshaft inspection (Autobiz Tech Tips, 2012)",
    "https://www.techtips.ie/GKN-Automotive/driveshaft-inspection.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A driveshaft was removed for a transmission repair, and the vehicle now vibrates. The technician did not mark the shaft before removal. What is the most likely cause?",
    "o": [
     "The shaft was reinstalled out of phase",
     "The U-joints were purged with fresh grease",
     "The flange bolts were tightened",
     "The slip spline was cleaned"
    ],
    "a": 0,
    "why": "Spicer has technicians mark yokes and slip-spline parts before removal because a shaft reassembled out of phase can cause vibration and driveline failure.",
    "src": [
     "Spicer Life Series (SPL) U-Joint Service - Quick Reference",
     "https://www.dana.com/globalassets/resource-library/commercial-vehicle/customer-support/spl-u-joint-service-guide.pdf"
    ]
   },
   {
    "q": "A CV joint has failed early. Which condition most likely started the damage?",
    "o": [
     "A torn or slipped boot",
     "An axle nut torqued to specification",
     "A dry, clean boot exterior",
     "Joints that turn smoothly without binding"
    ],
    "a": 0,
    "why": "GKN names torn, slipped and porous boots as the most frequent cause of CV joint failures.",
    "src": [
     "GKN Automotive Tech Tips: Driveshaft inspection (Autobiz Tech Tips, 2012)",
     "https://www.techtips.ie/GKN-Automotive/driveshaft-inspection.pdf"
    ]
   }
  ]
 },
 "C8": {
  "body": [
   "Multi-piece driveshafts are carried in the middle by a center support bearing held in a rubber isolator (Spicer).",
   "In a vibration check, Spicer inspects the center bearing, its fasteners and supports, and the slip spline for wear, bottoming or poor engagement.",
   "High torsional vibration from poor phasing loads the center bearing and can damage its rubber isolator; correct phasing of a multi-piece shaft reduces side load on the bearing."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so it has no driveshaft or center support bearing.",
  "src": [
   [
    "Spicer Vibration Diagnostics (Dana RRMT-0001)",
    "https://media.spicerparts.com/cfs/files/media/aqpsgAR84mMM4S8Tw/CVSP-J1140-Vibration"
   ],
   [
    "Spicer Driveline Phasing, service/technical letter JOI-TEC-082 (Dana, Sept 2017)",
    "https://static.nhtsa.gov/odi/tsbs/2017/MC-10119574-9999.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "The rubber isolator of a driveshaft center support bearing has failed early. Which is the most likely contributing cause?",
    "o": [
     "High torsional vibration from incorrect phasing",
     "Fresh grease in the U-joints",
     "New flange bolts",
     "Full slip-spline engagement"
    ],
    "a": 0,
    "why": "Spicer states that high torsional vibration levels raise center bearing loads, which can damage the rubber isolator and shorten its life.",
    "src": [
     "Spicer Driveline Phasing, service/technical letter JOI-TEC-082 (Dana, Sept 2017)",
     "https://static.nhtsa.gov/odi/tsbs/2017/MC-10119574-9999.pdf"
    ]
   }
  ]
 },
 "C9": {
  "body": [
   "Serviceable tapered wheel bearings are removed and cleaned, along with the hub and spindle, in kerosene or mineral spirits; the spindle is checked for wear and dressed of nicks and burrs (Timken).",
   "New cups are driven in with a cup driver or mild steel bar until they seat against the hub shoulders, never with a bearing cone; cones are packed with a mechanical grease packer, and the seal is replaced with its lips facing the way the vehicle maker specifies.",
   "Timken's adjustment: tighten the nut to 50 ft-lb while turning the rotor, back off one full turn, retighten to 10 ft-lb while turning, back off 1/4 turn and lock it with a new cotter pin.",
   "End play measured with a dial indicator should be 0.001 to 0.005 in.; a bearing is never spun with compressed air, because parts can fly out.",
   "Sealed hub units are not adjusted: SKF checks hub end play first and replaces the hub assembly if it is out of specification."
  ],
  "car": null,
  "src": [
   [
    "Timken TechTips MDV16: Wheel Bearing Replacement",
    "https://www.timken.com/wp-content/uploads/2017/08/MDV16-Wheel-Bearing-Replacement.pdf"
   ],
   [
    "SKF Tech tip TT 08-011: Hub unit wheel bearing noise",
    "https://cdn.skfmediahub.skf.com/api/public/0901d1968019eb1e/pdf_preview_medium/0901d1968019eb1e_pdf_preview_medium.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says a tapered wheel bearing's final end play should be 0.001 to 0.005 in. Technician B says a cleaned bearing can be dried by spinning it with compressed air. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Timken specifies 0.001 to 0.005 in. of end play and warns never to spin a bearing with compressed air because components can be thrown out.",
    "src": [
     "Timken TechTips MDV16: Wheel Bearing Replacement",
     "https://www.timken.com/wp-content/uploads/2017/08/MDV16-Wheel-Bearing-Replacement.pdf"
    ]
   },
   {
    "q": "When servicing tapered-roller wheel bearings, all of these are correct EXCEPT:",
    "o": [
     "Driving the new cup in with the bearing cone",
     "Packing the cone with a mechanical grease packer",
     "Installing a new grease seal",
     "Locking the adjusting nut with a new cotter pin"
    ],
    "a": 0,
    "why": "Timken says to use a cup driver or mild steel bar and never to drive a cup with a bearing cone.",
    "src": [
     "Timken TechTips MDV16: Wheel Bearing Replacement",
     "https://www.timken.com/wp-content/uploads/2017/08/MDV16-Wheel-Bearing-Replacement.pdf"
    ]
   }
  ]
 },
 "C10": {
  "body": [
   "Axle leak points include the pinion seal, axle tube seal, wheel bearing seal, cover gasket, drain plug, and even a cracked ABS sensor or its O-ring (Nissan).",
   "A leaking axle wheel bearing seal shows up behind the brake rotor at the outer face of the hub; the actual source is found and fixed before an axle assembly is condemned.",
   "An overfilled axle pushes fluid out of its vent, so the level is checked before a vent leak is chased (GM).",
   "Where the source is unclear, GM cleans the area with mineral spirits, dries it and makes short drives to bring the leak back."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so there is no rear axle housing or rear differential to leak.",
  "src": [
   [
    "Nissan NTB24-007: Diagnosing Rear Final Drive Assembly Leaks",
    "https://static.nhtsa.gov/odi/tsbs/2024/MC-10249928-0001.pdf"
   ],
   [
    "GM PIP5075A: Rear Axle Leak From The Vent",
    "https://static.nhtsa.gov/odi/tsbs/2013/SB-10063361-2273.pdf"
   ],
   [
    "GM 22-NA-225: Information on Red Fluid Leak from Center of Vehicle Located by the Rear of the Transmission or Transfer Case Area",
    "https://static.nhtsa.gov/odi/tsbs/2023/MC-10245200-0001.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Gear oil is found around a rear axle vent and on the rear bumper. What should be checked first?",
    "o": [
     "The axle fluid level for overfill",
     "Pinion bearing preload",
     "Wheel bearing end play",
     "Axle shaft runout"
    ],
    "a": 0,
    "why": "GM notes that an overfilled differential seeps fluid out of the vent and has the level verified before further diagnosis.",
    "src": [
     "GM PIP5075A: Rear Axle Leak From The Vent",
     "https://static.nhtsa.gov/odi/tsbs/2013/SB-10063361-2273.pdf"
    ]
   },
   {
    "q": "Gear oil is found on the outer face of a rear hub, behind the brake rotor. Which seal is most likely leaking?",
    "o": [
     "Axle wheel bearing seal",
     "Pinion seal",
     "Cover gasket",
     "Transmission output seal"
    ],
    "a": 0,
    "why": "Nissan shows a damaged rear axle wheel bearing seal leaking behind the brake rotor at the outer surface of the hub.",
    "src": [
     "Nissan NTB24-007: Diagnosing Rear Final Drive Assembly Leaks",
     "https://static.nhtsa.gov/odi/tsbs/2024/MC-10249928-0001.pdf"
    ]
   }
  ]
 },
 "C11": {
  "body": [
   "Gear oil is chosen by the viscosity and GL rating in the owner's or service manual, and a limited-slip differential needs oil with the friction modifier its design calls for; the wrong oil can make it malfunction or fail (Mobil).",
   "A basic change: support the car securely, remove the drain plug and let the oil drain fully, refit the drain plug, remove the fill plug and pump oil in slowly until it starts to run out of the fill hole (Mobil).",
   "Correct level is at the bottom of the fill hole; oil that can only be seen or touched is not enough (Sterling). GM counts anything from the opening down to 1/4 in. below it as full.",
   "GM lets the axle drain to level for 90 to 120 seconds before fitting the fill plug, because an overfilled axle seeps oil out of its vent."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so it has no rear axle to service. Volvo's manual warns that water deeper than about 10 in. (25 cm) can get into the differential and transmission and reduce the oil's ability to lubricate.",
  "src": [
   [
    "Six steps to changing rear differential fluid | Mobil",
    "https://mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/six-steps-to-changing-rear-differential-fuid"
   ],
   [
    "Sterling Service Bulletin 35-10: Lubricating the Wheel Bearings, Rear Drive Axles",
    "https://static.nhtsa.gov/odi/tsbs/2012/SB-10039615-8827.pdf"
   ],
   [
    "GM PIP5075A: Rear Axle Leak From The Vent",
    "https://static.nhtsa.gov/odi/tsbs/2013/SB-10063361-2273.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says axle oil level is correct if the oil can be touched with a finger through the fill hole. Technician B says an overfilled axle can leak from its vent. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Sterling's bulletin says oil that can be seen or touched is not sufficient and must be level with the bottom of the fill hole; GM notes overfill seeps out of the vent.",
    "src": [
     "Sterling Service Bulletin 35-10: Lubricating the Wheel Bearings, Rear Drive Axles",
     "https://static.nhtsa.gov/odi/tsbs/2012/SB-10039615-8827.pdf"
    ]
   },
   {
    "q": "A technician is refilling a limited-slip differential. Which matters most when choosing the oil?",
    "o": [
     "Oil with the friction modifier the differential requires",
     "Any gear oil of the right viscosity",
     "Engine oil of the same viscosity",
     "Whatever oil was drained, judged by color"
    ],
    "a": 0,
    "why": "Mobil states that limited-slip differentials need gear oil with the right friction modifiers for their design, and the wrong oil can cause malfunction or failure.",
    "src": [
     "Six steps to changing rear differential fluid | Mobil",
     "https://mobil.com/en/lubricants/for-personal-vehicles/auto-care/vehicle-maintenance/six-steps-to-changing-rear-differential-fuid"
    ]
   }
  ]
 },
 "C12": {
  "body": [
   "A broken or damaged stud no longer clamps the wheel, so the studs beside it carry extra load; Hendrickson, a heavy-duty wheel-end maker, replaces the damaged stud and the stud on each side of it.",
   "Old studs come out with a stud remover; hammering them out can damage the hub or the bearing raceway.",
   "The new stud goes in with its knurl lined up with the grooves left by the old one and is drawn in with a nut and hardened washers; that nut is discarded afterwards.",
   "Threads stay dry during this job, because lubricant changes friction and can lead to overtightening and unpredictable clamp load (Hendrickson)."
  ],
  "car": "Volvo's manual tightens the wheels crosswise to 103 lb-ft (140 Nm) and calls the fasteners both wheel nuts and bolts, so whether this car uses studs is unconfirmed. Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so it has no rear drive axle.",
  "src": [
   [
    "Hendrickson T82006: Recommended Stud Replacement Procedures",
    "https://static.nhtsa.gov/odi/tsbs/2017/MC-10120758-9999.pdf"
   ],
   [
    "Volvo V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "One wheel stud on a hub is found broken. Which repair does the wheel-end maker recommend?",
    "o": [
     "Replace the broken stud and the stud on each side of it",
     "Replace only the broken stud",
     "Run the wheel with one stud missing until the next service",
     "Hammer the broken stud out and reuse the nut"
    ],
    "a": 0,
    "why": "Hendrickson recommends replacing the damaged stud and each adjacent stud, because the neighbors take extra load and may lose clamping ability.",
    "src": [
     "Hendrickson T82006: Recommended Stud Replacement Procedures",
     "https://static.nhtsa.gov/odi/tsbs/2017/MC-10120758-9999.pdf"
    ]
   },
   {
    "q": "Technician A says new wheel studs should be oiled before being drawn into the hub. Technician B says hammering out old studs can damage the bearing raceway. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Hendrickson warns against lubricating the threads and against pounding studs out, which can cause impact damage to the bearing raceway.",
    "src": [
     "Hendrickson T82006: Recommended Stud Replacement Procedures",
     "https://static.nhtsa.gov/odi/tsbs/2017/MC-10120758-9999.pdf"
    ]
   }
  ]
 },
 "C13": {
  "body": [
   "The axle housing is checked for leaks at its seals, cover gasket and plugs (Nissan), and the vent on top of the housing is checked because an overfilled axle pushes oil out through it (GM).",
   "On one GM model, a vent leak was fixed by fitting a hose that raises the vent, tied to the crossmember so it cannot rattle against anything.",
   "When an axle is lowered for this work, its mounting fasteners are removed and refitted using the service information's procedure (GM)."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive with independent rear suspension, so there is no rear axle housing, vent or axle mounts to inspect.",
  "src": [
   [
    "Nissan NTB24-007: Diagnosing Rear Final Drive Assembly Leaks",
    "https://static.nhtsa.gov/odi/tsbs/2024/MC-10249928-0001.pdf"
   ],
   [
    "GM PIP5075A: Rear Axle Leak From The Vent",
    "https://static.nhtsa.gov/odi/tsbs/2013/SB-10063361-2273.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Oil is seeping from the vent on top of a rear axle. Technician A says to check whether the axle is overfilled. Technician B says vent seepage proves the pinion seal has failed. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "GM states that an overfilled differential will seep fluid out of the rear axle vent and has the level checked first; the vent is a separate leak point from the pinion seal.",
    "src": [
     "GM PIP5075A: Rear Axle Leak From The Vent",
     "https://static.nhtsa.gov/odi/tsbs/2013/SB-10063361-2273.pdf"
    ]
   }
  ]
 },
 "C14": {
  "body": [
   "This task covers a 4WD transfer case's shift parts (manual linkage and levers, or electric shift), its bushings, mounts and brackets.",
   "For an electric-shift case with an intermittent fault, GM's checks include a visual inspection around the case for damaged parts, cut wires and loose terminal tension at its connector.",
   "When FCA removed a transmission crossmember to reach transfer case bolts, the old mount-to-crossmember nuts and isolator bolts were replaced, not reused.",
   "No sourced procedure for linkage or lever adjustment found yet."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so it has no transfer case.",
  "src": [
   [
    "GM 23-NA-185: Information on Helping Reduce Customer Concern Not Duplicated (CCND) on Transfer Cases",
    "https://static.nhtsa.gov/odi/tsbs/2025/MC-11017255-0001.pdf"
   ],
   [
    "FCA 21-021-19 REV. A: Transfer Case Oil Leak",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10162558-9999.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "An electric-shift transfer case sets an intermittent Service 4WD message that cannot be duplicated, and no current codes are stored. After reviewing code history, what does GM list next?",
    "o": [
     "A visual inspection around the transfer case for damage, cut wires and connector terminal tension",
     "Replacing the transfer case",
     "Overfilling the transfer case",
     "Clearing codes and returning the vehicle"
    ],
    "a": 0,
    "why": "GM's flow chart moves from history codes to a thorough visual inspection, including damaged parts near the case, cut wires and terminal tension at its connector.",
    "src": [
     "GM 23-NA-185: Information on Helping Reduce Customer Concern Not Duplicated (CCND) on Transfer Cases",
     "https://static.nhtsa.gov/odi/tsbs/2025/MC-11017255-0001.pdf"
    ]
   }
  ]
 },
 "C15": {
  "body": [
   "This task checks transfer case fluid level and condition and drains and refills it with the specified fluid.",
   "On some GM AWD models, gear oil was pushed out of the transfer case (PTU) vent because the fluid's additives broke down, and the fix was new fluid; GM also notes some transfer case complaints, including noise, can be cured with a drain and fill.",
   "A red fluid leak near the back of the transmission or transfer case may come from the output seal or the driveshaft slip-yoke plug; GM cleans the area and inspects each spot to tell them apart.",
   "No sourced fill-level procedure found yet."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so it has no transfer case.",
  "src": [
   [
    "GM PI0312A: Fluid Leak from Transfer Case (PTU) Vent",
    "https://static.nhtsa.gov/odi/tsbs/2012/SB-10043933-1856.pdf"
   ],
   [
    "GM 23-NA-185: Information on Helping Reduce Customer Concern Not Duplicated (CCND) on Transfer Cases",
    "https://static.nhtsa.gov/odi/tsbs/2025/MC-11017255-0001.pdf"
   ],
   [
    "GM 22-NA-225: Information on Red Fluid Leak from Center of Vehicle Located by the Rear of the Transmission or Transfer Case Area",
    "https://static.nhtsa.gov/odi/tsbs/2023/MC-10245200-0001.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Gear oil is leaking from the transfer case (PTU) vent of an AWD vehicle. What repair did GM specify for this condition?",
    "o": [
     "Replace the transfer case fluid",
     "Replace the transfer case",
     "Plug the vent",
     "Replace the front axle actuator"
    ],
    "a": 0,
    "why": "GM traced the vent leak to breakdown of fluid additives and specified a transfer case fluid replacement.",
    "src": [
     "GM PI0312A: Fluid Leak from Transfer Case (PTU) Vent",
     "https://static.nhtsa.gov/odi/tsbs/2012/SB-10043933-1856.pdf"
    ]
   }
  ]
 },
 "C16": {
  "body": [
   "This task applies the driveshaft checks to the front driveshaft of a 4WD vehicle: joints, slip yoke, phasing and lubrication.",
   "Bearing positions are marked against the yokes, and the slip-spline halves against each other, before removal so the shaft goes back in phase (Spicer).",
   "Greasable joints are purged until fresh grease shows at all four seals; Spicer's heavy-duty guide replaces a joint with more than 0.006 in. of movement at the end yoke.",
   "On some GM trucks a convoluted boot protects the slip-yoke splines; a leaking plug in the slip yoke is fixed by replacing the slip yoke, while a leaking output seal is replaced on its own."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so it has no front driveshaft.",
  "src": [
   [
    "Spicer Life Series (SPL) U-Joint Service - Quick Reference",
    "https://www.dana.com/globalassets/resource-library/commercial-vehicle/customer-support/spl-u-joint-service-guide.pdf"
   ],
   [
    "Spicer Driveline Phasing, service/technical letter JOI-TEC-082 (Dana, Sept 2017)",
    "https://static.nhtsa.gov/odi/tsbs/2017/MC-10119574-9999.pdf"
   ],
   [
    "GM 22-NA-225: Information on Red Fluid Leak from Center of Vehicle Located by the Rear of the Transmission or Transfer Case Area",
    "https://static.nhtsa.gov/odi/tsbs/2023/MC-10245200-0001.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Red fluid is dripping near the rear of a truck's transfer case. The output seal and boot area are dry, but the slip-yoke plug area is wet. What repair does GM specify?",
    "o": [
     "Replace the propeller shaft front slip yoke",
     "Replace the output seal only",
     "Replace the transfer case",
     "Top off the fluid and recheck later"
    ],
    "a": 0,
    "why": "GM's bulletin says that if the welch plug is the leak source, the propeller shaft front slip yoke is replaced.",
    "src": [
     "GM 22-NA-225: Information on Red Fluid Leak from Center of Vehicle Located by the Rear of the Transmission or Transfer Case Area",
     "https://static.nhtsa.gov/odi/tsbs/2023/MC-10245200-0001.pdf"
    ]
   },
   {
    "q": "A driveshaft U-joint shows movement relative to its end yoke. In Spicer's heavy-duty SPL guide, above what amount is the joint replaced?",
    "o": [
     "0.006 in.",
     "0.060 in.",
     "0.0006 in.",
     "0.016 in."
    ],
    "a": 0,
    "why": "Spicer's SPL quick reference sets the limit at less than 0.006 in. of movement relative to the end yoke and replaces the joint beyond that.",
    "src": [
     "Spicer Life Series (SPL) U-Joint Service - Quick Reference",
     "https://www.dana.com/globalassets/resource-library/commercial-vehicle/customer-support/spl-u-joint-service-guide.pdf"
    ]
   }
  ]
 },
 "C17": {
  "body": [
   "With the shaft installed, GKN checks for a tight fit at each end, a bent or damaged shaft, boot and clamp condition, and radial play in the joints and slip spline, turning the steering through all angles.",
   "Grease outside the boot is a clear sign of trouble, and torn, slipped or porous boots are the leading cause of joint failure.",
   "For a full check the shaft is removed, cleaned and held in soft vise jaws: both joints should turn smoothly with no binding and no excess radial movement.",
   "On refitting, the inner plunging joint is never left hanging from the transmission, a new axle nut is torqued to the vehicle maker's figure, and the wheel carrier gets new bolts (GKN).",
   "On GM trucks with a front axle actuator, moisture corrosion at the actuator connector has stopped the front axle from engaging."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so the front wheels are its driven wheels and the half-shaft and CV-joint checks in this task apply to it.",
  "src": [
   [
    "GKN Automotive Tech Tips: Driveshaft inspection (Autobiz Tech Tips, 2012)",
    "https://www.techtips.ie/GKN-Automotive/driveshaft-inspection.pdf"
   ],
   [
    "GM PIP5087: Service 4 Wheel Drive Message Front Axle Will Not Engage When 4WD Is Selected",
    "https://static.nhtsa.gov/odi/tsbs/2013/MC-10112740-9999.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "While reinstalling a front half-shaft, which practice is correct?",
    "o": [
     "Use a new axle nut and torque it to the vehicle maker's figure",
     "Reuse the old axle nut if its threads look clean",
     "Let the shaft hang from the inner joint while working",
     "Clamp the shaft in steel vise jaws"
    ],
    "a": 0,
    "why": "GKN says to use only a new driveshaft nut torqued to the car maker's specification and never to reuse the old one.",
    "src": [
     "GKN Automotive Tech Tips: Driveshaft inspection (Autobiz Tech Tips, 2012)",
     "https://www.techtips.ie/GKN-Automotive/driveshaft-inspection.pdf"
    ]
   },
   {
    "q": "Technician A says grease on the outside of a CV boot is a sign of a problem. Technician B says CV joints should be checked through all steering angles. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "GKN's inspection list treats grease contamination as a clear sign of a problem and checks joints in all possible steering angles.",
    "src": [
     "GKN Automotive Tech Tips: Driveshaft inspection (Autobiz Tech Tips, 2012)",
     "https://www.techtips.ie/GKN-Automotive/driveshaft-inspection.pdf"
    ]
   }
  ]
 },
 "C18": {
  "body": [
   "Grinding when turning or when load shifts suggests roller or raceway damage; a hum that grows with a slight steering input points to a bearing (Timken).",
   "Snapping or clicking in sharp turns can mean excess bearing end play from poor clamping, or a worn outer CV joint.",
   "Severe bearing looseness can cause runout that makes the brakes pulsate or pull and wears pads and rotors unevenly, though Timken notes a caliper fault is the more common cause.",
   "SKF checks hub end play first and replaces an out-of-spec hub assembly; if the ABS light is on, the wheel speed sensor and its wiring are tested to the vehicle maker's procedure.",
   "The spindle, axle joints, wheel flange and frame are also checked for damage, and an alignment check can reveal a bent part (SKF)."
  ],
  "car": null,
  "src": [
   [
    "Timken Light Vehicle TechTips LV5: Symptoms of a Worn Wheel Hub Bearing",
    "https://www.timken.com/wp-content/uploads/2017/08/LV5-Symptoms-of-a-Worn-Wheel-Hub-Bearing.pdf"
   ],
   [
    "SKF Tech tip TT 08-011: Hub unit wheel bearing noise",
    "https://cdn.skfmediahub.skf.com/api/public/0901d1968019eb1e/pdf_preview_medium/0901d1968019eb1e_pdf_preview_medium.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A front hub unit bearing has end play beyond specification. What is the correct repair?",
    "o": [
     "Replace the hub assembly",
     "Tighten the hub nut to remove the play",
     "Repack the hub with grease",
     "Shim the hub flange"
    ],
    "a": 0,
    "why": "SKF's first step is to check end play and replace the hub assembly if it is out of specification.",
    "src": [
     "SKF Tech tip TT 08-011: Hub unit wheel bearing noise",
     "https://cdn.skfmediahub.skf.com/api/public/0901d1968019eb1e/pdf_preview_medium/0901d1968019eb1e_pdf_preview_medium.pdf"
    ]
   },
   {
    "q": "A noise is heard as a hum on a straight road and gets louder when the steering wheel is turned slightly. What is the most likely cause?",
    "o": [
     "A worn wheel bearing",
     "Excess differential backlash",
     "A worn brake pad",
     "A loose heat shield"
    ],
    "a": 0,
    "why": "Timken describes bearing-related hum or rumble as present in a straight line and intensifying with slight steering.",
    "src": [
     "Timken Light Vehicle TechTips LV5: Symptoms of a Worn Wheel Hub Bearing",
     "https://www.timken.com/wp-content/uploads/2017/08/LV5-Symptoms-of-a-Worn-Wheel-Hub-Bearing.pdf"
    ]
   }
  ]
 },
 "C19": {
  "body": [
   "This task is a leak and condition check of the transfer case, the front differential, and their seals and vents on 4WD and AWD vehicles.",
   "For a red fluid leak at the back of the transmission or transfer case, GM separates an output-seal leak from a slip-yoke plug leak, cleaning with mineral spirits and making short drives to bring the leak back.",
   "Vents can leak too: on some GM AWD models gear oil came out of the transfer case (PTU) vent because the fluid's additives broke down, and new fluid fixed it.",
   "An overfilled differential also pushes oil out of its vent, so the level is checked before the vent is blamed (GM)."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so it has no transfer case. Volvo's manual warns that wading deeper than about 10 in. (25 cm) can let water into the differential and transmission.",
  "src": [
   [
    "GM 22-NA-225: Information on Red Fluid Leak from Center of Vehicle Located by the Rear of the Transmission or Transfer Case Area",
    "https://static.nhtsa.gov/odi/tsbs/2023/MC-10245200-0001.pdf"
   ],
   [
    "GM PI0312A: Fluid Leak from Transfer Case (PTU) Vent",
    "https://static.nhtsa.gov/odi/tsbs/2012/SB-10043933-1856.pdf"
   ],
   [
    "GM PIP5075A: Rear Axle Leak From The Vent",
    "https://static.nhtsa.gov/odi/tsbs/2013/SB-10063361-2273.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Gear oil is found at an AWD vehicle's transfer case (PTU) vent. Technician A says breakdown of the fluid's additives can push fluid out of the vent. Technician B says GM's fix for this is a fluid replacement. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "GM attributes the vent leak to fluid additives breaking down and specifies transfer case fluid replacement.",
    "src": [
     "GM PI0312A: Fluid Leak from Transfer Case (PTU) Vent",
     "https://static.nhtsa.gov/odi/tsbs/2012/SB-10043933-1856.pdf"
    ]
   },
   {
    "q": "Both the output seal area and the slip-yoke plug area behind a transfer case are wet with fluid. What does GM do next?",
    "o": [
     "Dry the area, make short drives to bring the leak back, then reinspect",
     "Replace both parts",
     "Replace the transfer case",
     "Add a stop-leak additive"
    ],
    "a": 0,
    "why": "GM's procedure says that when both areas are wet the source is unclear, so the area is dried and short drives are made before inspecting again.",
    "src": [
     "GM 22-NA-225: Information on Red Fluid Leak from Center of Vehicle Located by the Rear of the Transmission or Transfer Case Area",
     "https://static.nhtsa.gov/odi/tsbs/2023/MC-10245200-0001.pdf"
    ]
   }
  ]
 },
 "C20": {
  "body": [
   "Correct tire size comes from the owner's manual or the Tire and Loading Information label on the driver's door edge or post, and replacements should match the original size (NHTSA).",
   "Tires are replaced at 2/32 in. of tread, when the tread is level with the wear bars; in the penny test, a fully visible Lincoln head means the tread is too low (NHTSA, USTMA).",
   "Irregular wear comes from under-inflation, misalignment (for example after a pothole) and skipped rotation; balance is checked along with alignment (USTMA).",
   "Volvo adds that under- or over-inflation causes uneven treadwear, and that all four tires should share the same size designation and radial type, ideally from the same maker.",
   "NHTSA's general rotation interval is 5,000 to 8,000 miles where the maker recommends rotation; some vehicles should not be rotated, so the owner's manual decides."
  ],
  "car": "Volvo's pressure table lists 215/50 R17 Extra Load at 38 psi (260 kPa) front and rear, with the placard on the B-pillar behind the driver's door. Volvo requires no rotation, but if done it is front to rear only, first at about 3,000 miles and then every 6,000, and only with fairly even wear and more than 1/16 in. (1.6 mm) of tread; Volvo's guidance governs this car over NHTSA's general interval.",
  "src": [
   [
    "Tire Safety Ratings and Awareness | TireWise | NHTSA",
    "https://www.nhtsa.gov/vehicle-safety/tires"
   ],
   [
    "Tire Care Essentials | USTMA",
    "https://www.ustires.org/tire-care-safety/tire-care-essentials"
   ],
   [
    "Volvo V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "All of the following can cause irregular tread wear EXCEPT:",
    "o": [
     "Under-inflation",
     "Misaligned wheels after a pothole",
     "Skipping the recommended rotation",
     "Inflating to the placard's cold pressure"
    ],
    "a": 3,
    "why": "USTMA links irregular wear to under-inflation, misalignment and missed rotation; Volvo recommends the placard's cold pressure for best wear.",
    "src": [
     "Tire Care Essentials | USTMA",
     "https://www.ustires.org/tire-care-safety/tire-care-essentials"
    ]
   },
   {
    "q": "A tire's tread is level with its wear bars. Technician A says the tire should be replaced. Technician B says it still has 4/32 in. of tread left. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "NHTSA says tires should be replaced at 2/32 in., which is when the tread is level with the wear indicator.",
    "src": [
     "Tire Safety Ratings and Awareness | TireWise | NHTSA",
     "https://www.nhtsa.gov/vehicle-safety/tires"
    ]
   }
  ]
 },
 "C21": {
  "body": [
   "OBD II stores a fault when an emission-related part or system works outside its expected range, and it can turn on the Check Engine light (MIL) (Volvo).",
   "A scan tool plugs into the vehicle's diagnostic connector; Mode $01 PID $01 reports MIL status and readiness monitors, and Mode $03 returns the stored codes (40 CFR 85.2222).",
   "Every code is recorded with the MIL status. In an inspection, a MIL commanded on with stored codes fails, a MIL that does not light at key on, engine off fails, and a 2001 or newer vehicle may have no more than one unset monitor.",
   "History codes and freeze-frame records are checked as well as current codes; GM notes such codes can clear after 40 ignition cycles, and 'C' (chassis) codes cause most Service 4WD warnings on its trucks."
  ],
  "car": "Volvo's manual says a fault stays recorded even after the Check Engine light goes out by itself, and the car may then pass or fail an OBD II emissions inspection depending on local practice.",
  "src": [
   [
    "Volvo V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "40 CFR 85.2222 Onboard diagnostic test procedures",
    "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-85/subpart-W/section-85.2222"
   ],
   [
    "GM 23-NA-185: Information on Helping Reduce Customer Concern Not Duplicated (CCND) on Transfer Cases",
    "https://static.nhtsa.gov/odi/tsbs/2025/MC-11017255-0001.pdf"
   ]
  ],
  "qs": [
   {
    "q": "During an OBD inspection, the MIL is commanded on and two DTCs are stored. What is the result?",
    "o": [
     "The vehicle fails, and the codes are recorded",
     "The vehicle passes if all monitors are ready",
     "The vehicle passes if the MIL bulb is burned out",
     "The vehicle passes after one more drive cycle"
    ],
    "a": 0,
    "why": "Under 40 CFR 85.2222(d)(1), when the MIL is commanded on, the stored codes that light it are recorded and the vehicle fails.",
    "src": [
     "40 CFR 85.2222 Onboard diagnostic test procedures",
     "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-85/subpart-W/section-85.2222"
    ]
   },
   {
    "q": "Technician A says that once the MIL goes out, no fault is stored. Technician B says history codes and freeze-frame records can show a fault that is no longer current. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "GM has technicians read DTC history and freeze-frame records for faults that are no longer current, and Volvo notes a fault stays recorded after the light goes out.",
    "src": [
     "GM 23-NA-185: Information on Helping Reduce Customer Concern Not Duplicated (CCND) on Transfer Cases",
     "https://static.nhtsa.gov/odi/tsbs/2025/MC-11017255-0001.pdf"
    ]
   }
  ]
 },
 "C22": {
  "body": [
   "Checking 4WD or AWD operation starts with duplicating the complaint, noting whether it happens only in one 4WD range, then reading current and history codes; some extra noise is normal with the front driveline engaged, so GM compares with a similar known-good vehicle.",
   "A Service 4WD message with the front axle not engaging has been traced on GM trucks to corroded front axle actuator terminals, with DTC C0379.",
   "Many AWD cars use an electronically controlled wet multi-plate coupling, run by its own control unit, that sends torque to the rear axle on demand (BorgWarner).",
   "Volvo's AWD models send most power to the front wheels in normal driving; an electrical fault brings up 'AWD disabled Service required' and a warning light."
  ],
  "car": "Volvo's spec sheet lists the T5 (B4204T11) as transverse, front-wheel drive, so this car has no AWD system; the AWD section of its manual covers AWD versions of the V60.",
  "src": [
   [
    "GM 23-NA-185: Information on Helping Reduce Customer Concern Not Duplicated (CCND) on Transfer Cases",
    "https://static.nhtsa.gov/odi/tsbs/2025/MC-11017255-0001.pdf"
   ],
   [
    "GM PIP5087: Service 4 Wheel Drive Message Front Axle Will Not Engage When 4WD Is Selected",
    "https://static.nhtsa.gov/odi/tsbs/2013/MC-10112740-9999.pdf"
   ],
   [
    "Gripping Performance – BorgWarner's AWD Coupling Offers Enhanced Traction for Volvo XC40",
    "https://www.borgwarner.com/newsroom/press-releases/2018/01/11/gripping-performance-borgwarner-s-awd-coupling-offers-enhanced-traction-for-volvo-xc40"
   ],
   [
    "Volvo V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press PDF, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A truck shows Service 4WD, the front axle will not engage, and DTC C0379 is stored. Published diagnostics have not found the cause. What should be inspected?",
    "o": [
     "The front axle actuator connector and terminals for moisture corrosion",
     "The rear axle vent",
     "Tire tread depth",
     "The engine air filter"
    ],
    "a": 0,
    "why": "GM's bulletin directs an inspection of the front axle actuator connector for moisture and corroded terminals, replacing the actuator and harness if found.",
    "src": [
     "GM PIP5087: Service 4 Wheel Drive Message Front Axle Will Not Engage When 4WD Is Selected",
     "https://static.nhtsa.gov/odi/tsbs/2013/MC-10112740-9999.pdf"
    ]
   },
   {
    "q": "A Volvo with AWD shows 'AWD disabled Service required' and a warning light. What is the most likely cause?",
    "o": [
     "An electrical fault in the AWD system",
     "Normal operation on dry pavement",
     "Low washer fluid",
     "Worn wiper blades"
    ],
    "a": 0,
    "why": "Volvo's manual says this message and warning light appear when an electrical fault occurs in the AWD system.",
    "src": [
     "Volvo V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D1": {
  "body": [
   "The supplemental restraint system (SRS) covers more than the airbags: Volvo lists seat belt pretensioners, front airbags, side impact (SIPS) airbags, inflatable curtains and the front passenger occupant weight sensor, all watched by the SRS control module.",
   "The front airbags are fired by gas generators that inflate them with nitrogen; a full deployment and deflation takes about one fifth of a second, so an accidental firing during repair work is a serious injury risk.",
   "Volvo's manual says never to repair any SRS part yourself, never to open the airbag cover on the steering wheel or the dash, and to leave all SRS work to a trained Volvo technician.",
   "Volvo's manual gives two power-down timings: before removing the battery, switch the ignition off, take out the remote key and wait at least 5 minutes; for a flood-damaged car, switch off for at least 10 minutes and disconnect the battery before anything else, because otherwise an airbag could deploy.",
   "After power is restored, the SRS warning light should come on with the ignition in mode I or II and go out after about 6 seconds; a light that stays on or comes on while driving means the system needs inspection."
  ],
  "car": "The V60's driver front airbag is in the steering wheel hub and the passenger airbag is behind the panel above the glove compartment, marked SRS AIRBAG; the manual gives no airbag-disabling procedure for owners and sends all SRS work to a Volvo technician.",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Supplemental Restraint System (SRS), Front airbags, Battery – changing",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A 2016 V60 has stood in floodwater and the carpets are soaked. Before the car is towed, what does Volvo's owner's manual say to do first?",
    "o": [
     "Start the engine to check whether the SRS light goes out",
     "Insert the remote key and cycle the ignition to mode II",
     "Switch the ignition off for at least 10 minutes and disconnect the battery",
     "Remove the steering wheel airbag cover to check for water"
    ],
    "a": 2,
    "why": "For a flood-damaged car, Volvo says not to start it or insert the key, but to switch off the ignition for at least 10 minutes and disconnect the battery, because an airbag could otherwise deploy.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Supplemental Restraint System (SRS)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "After reconnecting a V60's battery, the technician turns the ignition to mode II. Technician A says the SRS warning light should come on and go out after about 6 seconds if no fault is found. Technician B says an SRS light that stays on can be cleared by the owner opening the steering wheel airbag cover and checking the connector. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Volvo says the SRS light normally goes out after about 6 seconds, and also says never to open the airbag cover or repair SRS parts yourself; a light that stays on needs a trained Volvo technician.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Supplemental Restraint System (SRS), Front airbags",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D2": {
  "body": [
   "This task means finding out whether a car has hydraulic power steering, with a fluid reservoir and pump, or electric power steering, where an electric motor supports the steering rack.",
   "On a hydraulic system, the fluid level must sit between the MIN and MAX marks on the reservoir, and only the fluid the carmaker specifies is used; Volvo's manual gives the specification only as power steering fluid recommended by Volvo.",
   "Volvo's manual says to check the level without removing the cap, to keep the area around the reservoir clean while checking, and that the fluid does not normally need changing.",
   "A steering-pump remanufacturer warns that running a hydraulic system with too little or too much fluid can damage it.",
   "An electric system shows up in other ways: Volvo's 2016 V60 press material says the Drive-E engines use Electrical Power Assist Steering (EPAS), where an electric motor supports the steering rack, and the V60 fuse list includes a 100 A fuse for the power steering."
  ],
  "car": "Volvo's September 2016 V60 specification sheet lists 'Power Assisted Rack and Pinion Steering', a McPherson strut front suspension with coil springs, hydraulic shock absorbers and a stabilizer bar, and an independent rear suspension with coil springs, hydraulic shock absorbers and a stabilizer bar; Volvo's 2016 and 2015.5 V60 press texts say the T5 Drive-E has Electrical Power Assist Steering (EPAS). Volvo's documents conflict on fluid: the MY2016 owner's manual, written for all engines, still has a power steering fluid section and shows a reservoir in one engine-bay picture, but its 4-cylinder engine-bay picture shows no power steering reservoir, so on this electric-assist car there is no fluid to check (unconfirmed by a hands-on look).",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Engine compartment – overview, Engine compartment – power steering fluid, Power steering – specification, Fuses – engine compartment",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Volvo V60 - model year 2016",
    "https://www.media.volvocars.com/uk/en-gb/media/documenttext/244979"
   ],
   [
    "Model Overview: 2015.5 Volvo V60",
    "https://www.media.volvocars.com/us/en-us/media/documenttext/244969"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Troubleshooting guidelines: Steering Pumps",
    "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician opens the hood of a 2016 V60 T5 Drive-E and can find no power steering reservoir. Which is the most likely reason?",
    "o": [
     "The reservoir is under the battery tray",
     "The car uses Electrical Power Assist Steering, with an electric motor on the rack",
     "The pump is driven by the timing belt and shares the engine oil",
     "The fluid is checked through the brake fluid reservoir"
    ],
    "a": 1,
    "why": "Volvo's 2016 V60 press text says the Drive-E engines come with EPAS, which uses an electric motor to support the steering rack, so there is no hydraulic reservoir to find.",
    "src": [
     "Volvo V60 - model year 2016",
     "https://www.media.volvocars.com/uk/en-gb/media/documenttext/244979"
    ]
   },
   {
    "q": "On a car with hydraulic power steering, which statement about the fluid check is correct according to Volvo's V60 manual?",
    "o": [
     "The level must be between the MIN and MAX marks",
     "The cap must be removed to read the level",
     "The fluid must be changed at every oil change",
     "Any brake fluid may be used to top up"
    ],
    "a": 0,
    "why": "Volvo's manual says the power steering fluid level must be between MIN and MAX, that it is checked without removing the cap, and that it does not normally need changing.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Engine compartment – power steering fluid",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D3": {
  "body": [
   "On cars with an engine-driven hydraulic pump, the pump carries a pulley on the accessory belt drive, so this task covers that belt, its tensioner and the pulleys.",
   "Gates says low belt tension causes slipping, noise, heat, early belt wear and poor accessory output, while too much tension wears the belt and the driven parts.",
   "Gates lists tensioner failure signs: rust bleeding or cracks at the arm, base or bracket; a pulley bearing that is noisy, rough or stiff when turned by hand with the belt off; a worn, chipped or cracked pulley; abnormal belt tracking; squeaks or rattles; large or constant arm oscillation; binding arm movement; and an arm with no spring resistance through its full travel.",
   "Gates calls pulley misalignment the most common cause of early belt failure and advises replacing the tensioner whenever the multi-ribbed belt is replaced.",
   "When fitting a tensioner, Gates says to photograph or sketch the belt routing first, then tighten the mounting bolts in a star pattern to one third, then two thirds, then the full torque the carmaker specifies."
  ],
  "car": "Not applicable to this car's steering: Volvo's press texts say the T5 Drive-E uses Electrical Power Assist Steering, with an electric motor supporting the rack, so there is no steering pump and no belt or pulley for one. The engine's accessory belt still drives other parts, which no source here lists for this engine.",
  "src": [
   [
    "Replacing Tensioners",
    "https://www.gatestechzone.com/en/installation/metals/tensioners"
   ],
   [
    "Belt Tensioner Failure Signs",
    "https://www.gatestechzone.com/en/problem-diagnosis/accessory-drive-system/tensioner-failure-signs"
   ],
   [
    "Volvo V60 - model year 2016",
    "https://www.media.volvocars.com/uk/en-gb/media/documenttext/244979"
   ],
   [
    "Model Overview: 2015.5 Volvo V60",
    "https://www.media.volvocars.com/us/en-us/media/documenttext/244969"
   ]
  ],
  "qs": [
   {
    "q": "With the belt removed, a technician spins the tensioner pulley by hand and feels roughness. What does Gates recommend?",
    "o": [
     "Replace only the pulley bearing",
     "Replace the complete tensioner",
     "Add belt dressing and recheck",
     "Increase belt tension"
    ],
    "a": 1,
    "why": "Gates says noise, resistance or roughness when the pulley is turned by hand points to bearing wear and that the complete tensioner should be replaced, not just the pulley.",
    "src": [
     "Belt Tensioner Failure Signs",
     "https://www.gatestechzone.com/en/problem-diagnosis/accessory-drive-system/tensioner-failure-signs"
    ]
   },
   {
    "q": "All of these are tensioner failure signs listed by Gates EXCEPT:",
    "o": [
     "Shiny streaks or gouges on the arm or spring housing",
     "Continuous back-and-forth arm oscillation while running",
     "The arm moves smoothly and with resistance through its full range",
     "Rust bleeding from between the arm and base"
    ],
    "a": 2,
    "why": "Gates says the arm should move smoothly with resistance stop to stop; binding, loss of spring force, rust bleed, wear streaks and excessive oscillation are the failure signs.",
    "src": [
     "Belt Tensioner Failure Signs",
     "https://www.gatestechzone.com/en/problem-diagnosis/accessory-drive-system/tensioner-failure-signs"
    ]
   }
  ]
 },
 "D4": {
  "body": [
   "This task covers tracing noise, vibration and leaks on an engine-driven hydraulic power steering pump.",
   "A steering-pump remanufacturer lists air locked in the system as a cause of a distinct whirring from the pump with the engine running; the fix is to bleed the system, and some units need vacuum bleeding.",
   "Heavy steering with low or no pressure can come from debris in the system, collapsed hydraulic lines or trapped air; the same source says most lines last around 10 years and that debris in old fluid can point to failing lines.",
   "Fluid on the outside of the pump after spills have been cleaned up means a leak; at the line connections the usual causes are O-rings or gaskets not renewed, or a dirty or damaged mating surface or thread.",
   "Freightliner's rack inspection bulletin checks for rack leaks by wiping the rack clean, warming the fluid to at least 200 °F (93 °C), turning the wheels to the stops three times each way and then looking for fresh fluid under the boots."
  ],
  "car": "Not applicable: Volvo's press texts say the T5 Drive-E uses Electrical Power Assist Steering with an electric motor on the rack, so there is no hydraulic pump to diagnose. The V60 manual does say the electric assist can overheat, reduce assist slightly and show a message in the instrument panel.",
  "src": [
   [
    "Troubleshooting guidelines: Steering Pumps",
    "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
   ],
   [
    "Inspection Procedure for Rack and Pinion Steering Gear (Freightliner Service Bulletin 46-53, June 2012)",
    "https://static.nhtsa.gov/odi/tsbs/2012/SB-10044665-1931.pdf"
   ],
   [
    "Volvo V60 - model year 2016",
    "https://www.media.volvocars.com/uk/en-gb/media/documenttext/244979"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Adjustable steering force",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Right after a hydraulic power steering pump is replaced, it makes a distinct whirring with the engine running. What is the most likely cause?",
    "o": [
     "Air locked in the steering system",
     "Worn outer tie rod ends",
     "Over-tightened Oetiker boot clamps",
     "An oversized steering wheel"
    ],
    "a": 0,
    "why": "The pump remanufacturer lists an air lock as the cause of a distinct whirring from the unit and says to bleed the system, with vacuum bleeding on some units.",
    "src": [
     "Troubleshooting guidelines: Steering Pumps",
     "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
    ]
   },
   {
    "q": "A hydraulic power steering pump shows fluid at its line connection after the area was cleaned. Technician A says the O-rings may not have been renewed. Technician B says a dirty or damaged mating surface could cause it. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "The remanufacturer lists both O-rings or gaskets not replaced and an unclean or damaged mating surface or thread as causes of a leak at the hydraulic lines.",
    "src": [
     "Troubleshooting guidelines: Steering Pumps",
     "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
    ]
   }
  ]
 },
 "D5": {
  "body": [
   "This task is removing and fitting an engine-driven hydraulic power steering pump with its brackets and pulley.",
   "A steering-pump remanufacturer says to find out why the old pump failed before fitting a new one, because unrepaired faults elsewhere can damage the new pump.",
   "The replacement must match the old unit: same pulley size and offset, same mounting measurements and same connections.",
   "The same source recommends flushing the system when the pump is replaced, checking the hoses (and replacing all of them if any feel stiff, porous or hard), renewing the O-rings and gaskets on the lines, bleeding the system with fresh fluid of the carmaker's specification, and finishing with the level between MIN and MAX.",
   "Where the pump is belt-driven, Gates says a tensioner is tightened in a star pattern to one third, two thirds and then full manufacturer torque, and that the pulleys should be checked and a new belt fitted during a drive overhaul."
  ],
  "car": "Not applicable: Volvo's press texts say the T5 Drive-E uses Electrical Power Assist Steering with an electric motor supporting the rack, so the car has no power steering pump, bracket or pulley.",
  "src": [
   [
    "Troubleshooting guidelines: Steering Pumps",
    "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
   ],
   [
    "Replacing Tensioners",
    "https://www.gatestechzone.com/en/installation/metals/tensioners"
   ],
   [
    "Volvo V60 - model year 2016",
    "https://www.media.volvocars.com/uk/en-gb/media/documenttext/244979"
   ]
  ],
  "qs": [
   {
    "q": "Before installing a replacement hydraulic power steering pump, which step does the pump remanufacturer list first?",
    "o": [
     "Bleed the system with a vacuum pump",
     "Determine what caused the old pump to fail",
     "Overfill the reservoir above MAX",
     "Replace the tie rod ends"
    ],
    "a": 1,
    "why": "The installation steps begin with determining the cause of the old pump's breakdown, because a new pump will not fix the rest of the system and unrepaired faults may damage it.",
    "src": [
     "Troubleshooting guidelines: Steering Pumps",
     "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
    ]
   },
   {
    "q": "When comparing a new power steering pump with the old one, all of these must match EXCEPT:",
    "o": [
     "Pulley size",
     "Pulley offset",
     "Mounting (fixation) measurements",
     "The colour of the old fluid"
    ],
    "a": 3,
    "why": "The remanufacturer says to match pulley size, offset, fixation measurements and connections; old fluid is checked for debris, not matched.",
    "src": [
     "Troubleshooting guidelines: Steering Pumps",
     "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
    ]
   }
  ]
 },
 "D6": {
  "body": [
   "This task covers the high-pressure and return hoses, fittings, O-rings, coolers and filters of a hydraulic power steering system.",
   "A steering-pump remanufacturer notes that hoses wear from the inside out, so a visual check cannot judge them; if any hose feels stiff, porous or hard, all of them should be replaced because they have aged together.",
   "The same source says most lines last around 10 years, that collapsed lines can cause low pressure and heavy steering, and that debris in the old fluid can show the lines are breaking down.",
   "O-rings and gaskets on the hydraulic lines should always be renewed when a rack or pump is replaced; reusing them is a listed cause of leaks.",
   "No sourced procedure found yet for power steering coolers and filters."
  ],
  "car": "Not applicable: Volvo's press texts say the T5 Drive-E uses Electrical Power Assist Steering with an electric motor on the rack, so there are no power steering hoses, coolers or filters on this car.",
  "src": [
   [
    "Troubleshooting guidelines: Steering Pumps",
    "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
   ],
   [
    "Volvo V60 - model year 2016",
    "https://www.media.volvocars.com/uk/en-gb/media/documenttext/244979"
   ]
  ],
  "qs": [
   {
    "q": "A power steering hose looks fine on the outside but feels hard and stiff. What does the pump remanufacturer recommend?",
    "o": [
     "Keep it, since the outside shows no cracks",
     "Replace only that hose",
     "Replace all the power steering hoses",
     "Wrap it with tape"
    ],
    "a": 2,
    "why": "Hoses wear from the inside out, so their state cannot be judged by eye; if any feel stiff, porous or hard, all should be replaced because they have aged equally.",
    "src": [
     "Troubleshooting guidelines: Steering Pumps",
     "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
    ]
   },
   {
    "q": "A new steering rack is installed and the old line O-rings are reused. Which problem is most likely?",
    "o": [
     "A leak at the hydraulic line connections",
     "Rapid outer tie rod wear",
     "A pulled tensioner arm",
     "An SRS warning light"
    ],
    "a": 0,
    "why": "The remanufacturer lists O-rings or gaskets not replaced as a leak cause and says to always renew them when fitting a new rack or pump.",
    "src": [
     "Troubleshooting guidelines: Steering Pumps",
     "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
    ]
   }
  ]
 },
 "D7": {
  "body": [
   "Rack-and-pinion boots (bellows) seal the ends of the steering rack and the inner tie rod joints against water and dirt.",
   "Freightliner's rack inspection bulletin cleans the bellows, removes and discards the clamps, checks the inner tie rods for looseness, wipes the rack shafts clean and looks for power steering fluid under the bellows.",
   "Any tear or poor seal in a boot means it must be replaced; a parts-industry inspection guide also recommends a new boot whenever an inner tie rod is replaced, and squeezing the boot can help tell a worn inner joint from a loose rack.",
   "In that bulletin, new Oetiker clamps are crimped until the ear width is 0.08 to 0.16 in (2 to 4 mm), all three barbs must engage, and a stretched or over-tightened clamp is discarded, because a poor seal lets moisture in and causes corrosion.",
   "The bulletin's grease and sealant steps are specific to that truck's gear; the carmaker's own procedure applies to any other vehicle."
  ],
  "car": "Volvo's September 2016 V60 specification sheet lists power assisted rack-and-pinion steering, so the car has rack boots; no Volvo source fetched gives a boot replacement procedure for it.",
  "src": [
   [
    "Inspection Procedure for Rack and Pinion Steering Gear (Freightliner Service Bulletin 46-53, June 2012)",
    "https://static.nhtsa.gov/odi/tsbs/2012/SB-10044665-1931.pdf"
   ],
   [
    "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
    "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "After crimping a new Oetiker clamp on a rack boot, only two of its three barbs are engaged. What should be done?",
    "o": [
     "Leave it; two barbs are enough",
     "Crimp it further until the ear is flat",
     "Remove and discard it and fit a new clamp",
     "Add a zip tie beside it"
    ],
    "a": 2,
    "why": "The bulletin says all three barbs must be engaged, and if they are not after crimping the clamp is removed, discarded and replaced.",
    "src": [
     "Inspection Procedure for Rack and Pinion Steering Gear (Freightliner Service Bulletin 46-53, June 2012)",
     "https://static.nhtsa.gov/odi/tsbs/2012/SB-10044665-1931.pdf"
    ]
   },
   {
    "q": "Technician A says a rack boot should be replaced whenever the inner tie rod is replaced. Technician B says a torn boot can stay if the inner tie rod has no play. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "The parts-industry guide recommends a new boot with every inner tie rod, and the bulletin says any tear or improper seal requires replacement, since it lets moisture in.",
    "src": [
     "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
     "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
    ]
   }
  ]
 },
 "D8": {
  "body": [
   "This task is draining old fluid from a hydraulic power steering system, refilling it with the specified fluid and removing trapped air.",
   "A steering-pump remanufacturer recommends flushing the system when a pump is replaced, so that particles that may have caused the failure are removed.",
   "After the work, the system is filled with fresh power steering fluid of the carmaker's specification and bled; some systems need a vacuum pump to clear air locks, and an air lock shows up as a whirring pump or heavy steering.",
   "The finished level must be between the MIN and MAX marks, since too little or too much fluid can damage the system.",
   "No sourced step-by-step bleeding sequence found yet; the carmaker's procedure applies."
  ],
  "car": "Not applicable: Volvo's press texts say the T5 Drive-E uses Electrical Power Assist Steering with an electric motor supporting the rack, so there is no steering fluid to flush or bleed.",
  "src": [
   [
    "Troubleshooting guidelines: Steering Pumps",
    "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
   ],
   [
    "Volvo V60 - model year 2016",
    "https://www.media.volvocars.com/uk/en-gb/media/documenttext/244979"
   ]
  ],
  "qs": [
   {
    "q": "Why does the pump remanufacturer recommend flushing the steering system when replacing the pump?",
    "o": [
     "To raise the fluid's boiling point",
     "To remove particles that may have caused the old pump to fail",
     "To reset the steering angle sensor",
     "To loosen the tie rod sleeves"
    ],
    "a": 1,
    "why": "The guide says flushing ensures particles that could have caused the pump failure are removed.",
    "src": [
     "Troubleshooting guidelines: Steering Pumps",
     "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
    ]
   },
   {
    "q": "After normal bleeding, a hydraulic steering system still has an air lock. What does the remanufacturer suggest?",
    "o": [
     "Use a vacuum pump to remove the air",
     "Overfill above MAX",
     "Replace the tie rod ends",
     "Disconnect the battery for 10 minutes"
    ],
    "a": 0,
    "why": "The guide says some units need vacuum bleeding to remove all air locks.",
    "src": [
     "Troubleshooting guidelines: Steering Pumps",
     "https://www.elstock.com/media/1644/troubleshooting_steering_pumps.pdf"
    ]
   }
  ]
 },
 "D9": {
  "body": [
   "This task is reading the stored fault codes for the steering and suspension systems and writing them down before any repair or code clearing.",
   "Volvo's manual describes OBD II as part of the engine management system: it stores diagnostic information about emission controls, records a message about each fault, permanent or temporary, and can light the Check Engine light.",
   "The manual notes that disconnecting the battery leaves OBD II data incomplete and not ready for inspection, and that about two half-hour trips of mixed stop-and-go and highway driving are typically needed to reach readiness again.",
   "Other systems report faults through their own warnings: the V60's electric steering assist shows a message in the instrument panel when it overheats and reduces assist.",
   "No sourced procedure found yet for reading the V60's steering and suspension control-module codes."
  ],
  "car": "Volvo's manual says the V60's power steering can get too warm, reduce assist slightly and show a message in the instrument panel; the manual does not describe how to read steering or chassis codes.",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Onboard Diagnostic System, Adjustable steering force",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A V60's battery was just disconnected during a repair. According to Volvo's manual, which is most likely at an OBD II emissions inspection the same day?",
    "o": [
     "The car shows not ready because diagnostic data is incomplete",
     "All monitors report ready immediately",
     "The Check Engine light flashes continuously",
     "The SRS light stays on"
    ],
    "a": 0,
    "why": "Volvo says disconnecting the battery can leave OBD II information incomplete and not ready, and two half-hour mixed trips are typically needed to reach readiness.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Onboard Diagnostic System",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D10": {
  "body": [
   "This task covers checking the electronic parts of an adjustable or self-levelling suspension, such as ride-height sensors, actuators and their wiring.",
   "On the V60, Volvo's optional Four-C (Continuously Controlled Chassis Concept) adjusts the shock absorbers' characteristics, with three settings: Comfort, Sport and Advanced.",
   "The setting in use when the engine is switched off comes back at the next start, and the setting is changed with buttons in the center console.",
   "Volvo's manual also links Four-C to an optional speed-dependent power steering whose steering force can be set to Low, Medium or High, but only when the car is not moving.",
   "No sourced procedure found yet for testing ride-height sensors or suspension wiring."
  ],
  "car": "Four-C is an option on the V60 according to Volvo's manual; whether this car has it is unconfirmed. Volvo's September 2016 spec sheet lists McPherson struts at the front and independent rear suspension, both with coil springs and hydraulic shock absorbers.",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Active chassis (Four C), Adjustable steering force",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A V60 with Four-C was switched off in Sport mode. Which setting is active at the next engine start, according to Volvo?",
    "o": [
     "Comfort, always",
     "Sport",
     "Advanced",
     "None until a button is pressed"
    ],
    "a": 1,
    "why": "Volvo's manual says the setting in use when the engine is switched off is activated the next time the engine is started.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Active chassis (Four C)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D11": {
  "body": [
   "The pitman arm, centre link (drag link) and idler arm are parts of a steering-box linkage; in TRW's linkage manual the drag link joins the pitman arm to the steering arm, and tie rods join the tie rod arms.",
   "TRW's linkage service manual starts with a visual check of drag links, tie rods, tie rod ends and the pitman arm for cracks, breaks, bends, broken clamps and gouges from rubbing parts, and confirms the correct pitman arm and steering arms are fitted.",
   "It also checks for torn seals, missing or damaged grease fittings, wear at the socket throat, excessive lash in the sockets and missing cotter pins.",
   "Nuts must be tight at the drag-link-to-pitman-arm and drag-link-to-steering-arm joints and at the clamps on the adjustable sections.",
   "That manual is written for heavy commercial vehicles; the carmaker's procedure applies to a passenger car."
  ],
  "car": "Volvo's September 2016 V60 specification sheet lists 'Power Assisted Rack and Pinion Steering', so the V60 has no pitman arm, centre link or idler arm; the same sheet lists McPherson strut front and independent rear suspension, each with coil springs, hydraulic shock absorbers and a stabilizer bar.",
  "src": [
   [
    "TRW Commercial Steering Systems linkage service manual, Section 2: On-Vehicle Inspection",
    "https://www.trwaftermarket.com/globalassets/na/trucksteering---literature/linkages-lit/linkages-sm/lnk-insp.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician is asked to inspect the idler arm on a 2016 Volvo V60. What is the most likely finding?",
    "o": [
     "The idler arm is worn and needs grease",
     "The car has none, because it uses rack-and-pinion steering",
     "The idler arm is behind the rear subframe",
     "The idler arm is part of the airbag module"
    ],
    "a": 1,
    "why": "Volvo's V60 specification sheet lists power assisted rack-and-pinion steering, which uses no idler arm, pitman arm or centre link.",
    "src": [
     "Volvo V60 specifications (Volvo Cars, Sept 2016)",
     "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
    ]
   },
   {
    "q": "During a visual inspection of a pitman-arm steering linkage, all of these are faults EXCEPT:",
    "o": [
     "A missing cotter pin at a socket",
     "A torn socket seal",
     "A missing grease fitting",
     "Tight nuts at the drag link to pitman arm joint"
    ],
    "a": 3,
    "why": "TRW lists missing cotter pins, seal tears and missing or damaged grease fittings as faults, and says the drag link to pitman arm nuts must be tight.",
    "src": [
     "TRW Commercial Steering Systems linkage service manual, Section 2: On-Vehicle Inspection",
     "https://www.trwaftermarket.com/globalassets/na/trucksteering---literature/linkages-lit/linkages-sm/lnk-insp.pdf"
    ]
   }
  ]
 },
 "D12": {
  "body": [
   "Tie rod ends are ball-stud-and-socket joints in the steering linkage; small wear in each one can add up to a significant change in toe.",
   "For outer tie rod ends, a parts-industry inspection guide says to push and pull the joint by hand, not with a pry bar, and to do a dry-park test with the car on the ground while a helper rocks the steering wheel; any free play or vertical movement means replacement.",
   "Inner tie rods are checked for horizontal movement during the dry-park test and for knocking or clicking when steering; squeezing the rack boot helps tell a worn joint from a loose rack, and the boot is replaced with the joint.",
   "Torn seals or water or corrosion at the stud also mean replacement; before removing an outer end, measure its position or count the turns so toe can be set close again, then confirm toe with an alignment.",
   "In TRW's heavy-vehicle linkage manual, any threaded joint looseness needs repair, socket thread ends visible through the sleeve slot mean the rod is misadjusted, and in-and-out ball stud movement of 1/8 in (3 mm) or more takes the vehicle out of service."
  ],
  "car": "Volvo's September 2016 V60 specification sheet lists power assisted rack-and-pinion steering with McPherson strut front suspension (coil springs, hydraulic shock absorbers, stabilizer bar), so the car has inner tie rods inside the rack boots and outer tie rod ends at the knuckles; no Volvo tie rod specification was found.",
  "src": [
   [
    "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
    "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
   ],
   [
    "TRW Commercial Steering Systems linkage service manual, Section 2: On-Vehicle Inspection",
    "https://www.trwaftermarket.com/globalassets/na/trucksteering---literature/linkages-lit/linkages-sm/lnk-insp.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "During a dry-park test, a helper rocks the steering wheel while the technician watches an outer tie rod end. The joint moves up and down. What is the correct action?",
    "o": [
     "Grease it and retest next service",
     "Replace the outer tie rod end",
     "Adjust the toe only",
     "Replace the rack boot only"
    ],
    "a": 1,
    "why": "The inspection guide says any vertical movement of the outer joint during the dry-park test means it should be replaced.",
    "src": [
     "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
     "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
    ]
   },
   {
    "q": "Technician A says a pry bar gives the best check for tie rod end play. Technician B says to measure or count turns before removing an outer tie rod end so toe can be reset close to before. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "The guide says not to use a pry bar, which can give skewed readings, and to measure the tie rod's position or count turns before removal, then confirm toe is in specification.",
    "src": [
     "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
     "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
    ]
   }
  ]
 },
 "D13": {
  "body": [
   "A steering linkage damper (steering stabilizer) is a damper unit clamped to the steering linkage, in Roadmaster's kit by a bracket on the tie rod; MOOG describes its job as reducing vibration and steering shimmy and stopping steering oscillation.",
   "Roadmaster's installation instructions say to inspect the drag link, tie rod ends and other steering parts first, because worn parts with excessive play cause handling problems that a stabilizer will not fix.",
   "The steering wheel is centred and locked before fitting, the stabilizer must clear all chassis and steering parts through the full suspension travel, and a test drive confirms the car does not pull and the wheel returns to centre.",
   "Roadmaster also says to inspect the stabilizer's fasteners for tightness once a year and not to use an air impact wrench on its bolts.",
   "No sourced wear limits found yet for steering dampers."
  ],
  "car": null,
  "src": [
   [
    "Auto Steering Stabilizers & Car Steering Dampers | MOOG Parts",
    "https://www.moogparts.com/parts/steering/steering-stabilizers.html"
   ],
   [
    "Steering Stabilizer Installation Instructions, Kit RBK32 (Roadmaster)",
    "https://www.roadmasterinc.com/content/pdfinst/RBK32.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A vehicle has front-end shimmy, and the owner wants a steering stabilizer fitted. Inspection finds excessive play in the tie rod ends. What should happen first, according to Roadmaster?",
    "o": [
     "Fit the stabilizer; it will mask the play",
     "Replace the worn steering parts before fitting the stabilizer",
     "Increase tire pressure",
     "Remove the steering damper entirely"
    ],
    "a": 1,
    "why": "Roadmaster says worn drag link and tie rod ends cause handling problems a stabilizer will not fix, and should be replaced before it is installed.",
    "src": [
     "Steering Stabilizer Installation Instructions, Kit RBK32 (Roadmaster)",
     "https://www.roadmasterinc.com/content/pdfinst/RBK32.pdf"
    ]
   }
  ]
 },
 "D14": {
  "body": [
   "Diagnosing a front noise, handling, ride height or ride quality complaint begins with the vehicle's history: past repairs, how it handles, how it is used, and whether the shocks or struts have 50,000 miles (80,000 km) or more on them.",
   "A road test checks for harshness over bumps, bouncing or floating, diving, squatting or rolling in maneuvers, poor stability on rough roads, abrupt topping out or bottoming out, and unusual suspension noise.",
   "Moog's symptom chart lists coil springs, strut assemblies, sway bar bushings and sway bar links among the parts behind body lean when turning, accelerating or braking.",
   "Ride height is checked against the factory service manual before parts are replaced or the car is aligned, because camber and toe readings are only accurate at the correct ride height.",
   "On Volvos with leveling control (air suspension), Volvo says to turn leveling control off before lifting the car with a jack, because the height change can cause problems in the pneumatic suspension; the V90 menu path is Settings, My Car, Parking Brake and Suspension, Disable Leveling Control."
  ],
  "car": "Volvo's V60 specification lists the front suspension as McPherson struts with coil springs, hydraulic shock absorbers and a stabilizer bar, so there is no air suspension to disable on this car.",
  "src": [
   [
    "How to Conduct a Shock or Strut Inspection",
    "https://www.monroe.com/technical-resources/tech-tips/how-to-conduct-a-shock-strut-inspection.html"
   ],
   [
    "Car Suspension & Steering Diagrams | MOOG Parts",
    "https://www.moogparts.com/technical/diagnostic-center/car-crossover.html"
   ],
   [
    "THE IMPACTS OF AGED, OVERLOADED AND MODIFIED SUSPENSIONS – WHAT YOU NEED TO KNOW FOR A SUCCESSFUL INSPECTION AND REPAIR - Mevotech",
    "https://www.mevotech.com/article/the-impacts-of-aged-overloaded-and-modified-suspensions-what-you-need-to-know-for-a-successful-inspection-and-repair/"
   ],
   [
    "V90 Leveling control settings | Volvo Support US",
    "https://www.volvocars.com/us/support/car/v90/article/68aee4d18e50b791c0a80151549e8abd/"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A car is going in for a wheel alignment after a suspension repair. Technician A says ride height should be checked against the service manual first. Technician B says that on a Volvo with leveling control, leveling control should be turned off before the car is lifted with a jack. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Mevotech says alignments are accurate only at the correct ride height, checked by the factory method, and Volvo says to turn off leveling control before jacking because the height change can upset the pneumatic suspension.",
    "src": [
     "V90 Leveling control settings | Volvo Support US",
     "https://www.volvocars.com/us/support/car/v90/article/68aee4d18e50b791c0a80151549e8abd/"
    ]
   },
   {
    "q": "A customer says the car leans excessively when cornering and braking. Which part is LEAST likely to cause this?",
    "o": [
     "Coil springs",
     "Strut assemblies",
     "Sway bar links",
     "Wheel hub assembly"
    ],
    "a": 3,
    "why": "Moog's diagnostic chart ties lean in turns, acceleration and braking to coil springs, strut assemblies, sway bar bushings and links; hub assemblies are listed for vibration, shimmy and ABS light complaints instead.",
    "src": [
     "Car Suspension & Steering Diagrams | MOOG Parts",
     "https://www.moogparts.com/technical/diagnostic-center/car-crossover.html"
    ]
   }
  ]
 },
 "D15": {
  "body": [
   "A control arm is made up of the arm body, a bushing that attaches it to the frame, and a ball joint that attaches it to the wheel; many front suspensions have an upper and a lower arm on each side.",
   "Worn control arm bushings show up as a clunk over bumps or when accelerating or braking, pulling or wandering, loose steering in corners, steering wheel shimmy, and wear on the inner or outer tread edges.",
   "Mevotech says control arm bushings take most of the force during braking, accelerating and cornering, and lists pulling under braking or acceleration and camber-type tire wear as signs they are failing.",
   "The check includes a road test (accelerate from a stop and feel for a clunk) and a look at each bushing for cracks, tears, leaks, wear and excess movement.",
   "Know Your Parts warns that pry bars and pliers are rarely called for in manufacturer procedures and can give misleading readings, so bushings and joints are checked by hand and by eye."
  ],
  "car": "Volvo's V60 specification lists McPherson struts at the front; Mevotech describes that design as pivoting on the upper strut mount and a lower ball joint.",
  "src": [
   [
    "Signs & Symptoms of a Failing Control Arm",
    "https://www.moogparts.com/parts-matter/Signs-of-a-Failing-Control-Arm.html"
   ],
   [
    "Top 5 Indicators of Bushing Failure and What to do About Them - Mevotech",
    "https://www.mevotech.com/article/5-indicators-of-bushing-failure/"
   ],
   [
    "Accurate Diagnoses: How to Check for Worn or Loose Chassis Parts - Mevotech",
    "https://www.mevotech.com/article/accurate-diagnoses-how-to-check-for-worn-or-loose-chassis-parts/"
   ],
   [
    "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
    "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
   ],
   [
    "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
    "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A car clunks from the front when pulling away from a stop and pulls slightly under braking. The front tires show camber-type wear. Which is the most likely cause?",
    "o": [
     "Worn control arm bushings",
     "A worn wheel hub bearing",
     "A leaking strut boot",
     "Low brake fluid"
    ],
    "a": 0,
    "why": "Mevotech lists a clunk when accelerating or braking, pulling under braking or acceleration, and camber wear as indicators of control arm bushing failure.",
    "src": [
     "Top 5 Indicators of Bushing Failure and What to do About Them - Mevotech",
     "https://www.mevotech.com/article/5-indicators-of-bushing-failure/"
    ]
   },
   {
    "q": "Technician A says a large pry bar is the standard tool for checking control arm bushings and ball joints. Technician B says pry bar checks can give misleading readings and cause damage. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Know Your Parts says manufacturer procedures rarely call for a pry bar and that using one can cause damage and skewed readings, so inspection is done by hand and eye.",
    "src": [
     "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
     "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
    ]
   }
  ]
 },
 "D16": {
  "body": [
   "The jounce bumper (KYB calls it a strut bumper) limits suspension travel so the strut does not bottom out; the strut boot covers the polished piston rod.",
   "A missing or damaged bumper or boot is replaced to avoid early strut failure; the boot keeps dirt, salt and debris off the rod, which helps prevent leaks and rod corrosion.",
   "Monroe's Strut-Mate boot kit is a direct replacement for a damaged jounce bumper or boot, and its bumper is closed-cell urethane meant to soften severe impacts.",
   "On a road test, abrupt topping out or bottoming out of the suspension is one of the faults Monroe lists for a shock or strut inspection.",
   "KYB recommends replacing the strut boot (and mount) whenever the struts are replaced. No sourced procedure for rebound bumpers specifically was found yet."
  ],
  "car": null,
  "src": [
   [
    "KYB Strut Mounts & Boots | OE-Quality Suspension Components",
    "https://www.kyb.com/products/strut-mounts-and-boots/"
   ],
   [
    "Strut Accessories | Monroe Shocks & Struts",
    "https://www.monroe.com/products/restore-your-ride/accessories.html"
   ],
   [
    "How to Conduct a Shock or Strut Inspection",
    "https://www.monroe.com/technical-resources/tech-tips/how-to-conduct-a-shock-strut-inspection.html"
   ],
   [
    "Should I replace other parts while having my struts replaced? - KYB Americas LLC",
    "https://www.kyb.com/resource/faqs/should-i-replace-other-parts-while-having-my-struts-replaced/"
   ]
  ],
  "qs": [
   {
    "q": "During strut replacement, the old jounce bumper is found crumbled and the boot is torn. Technician A says these should be replaced because they protect the new strut. Technician B says the bumper only reduces noise and can be left out. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "KYB says the bumper limits travel so the strut does not bottom out and the boot keeps contaminants off the shaft; Monroe says replacing missing or damaged bumpers and boots helps avoid premature strut failure.",
    "src": [
     "KYB Strut Mounts & Boots | OE-Quality Suspension Components",
     "https://www.kyb.com/products/strut-mounts-and-boots/"
    ]
   },
   {
    "q": "What is the main job of a strut boot?",
    "o": [
     "To set ride height",
     "To keep dirt and debris off the polished piston rod",
     "To act as the steering pivot bearing",
     "To hold the coil spring in compression"
    ],
    "a": 1,
    "why": "KYB says boots protect the strut shaft from contaminants, and Monroe says its boot protects the piston rod from rust and corrosion.",
    "src": [
     "Strut Accessories | Monroe Shocks & Struts",
     "https://www.monroe.com/products/restore-your-ride/accessories.html"
    ]
   }
  ]
 },
 "D17": {
  "body": [
   "Track bars and radius arms are suspension linkages that connect the chassis to the suspension, in the same family as control arms.",
   "The federal minimum periodic inspection standard (49 CFR 396, Appendix A) rejects any part of a torque, radius or tracking component assembly, or its attaching parts, that is cracked, loose, broken or missing.",
   "That same standard notes that loose bushings in torque or track rods are not, by themselves, a reject item under that rule.",
   "No sourced step-by-step procedure for this task was found yet."
  ],
  "car": "Volvo's V60 specification lists the front suspension as McPherson struts, coil springs, hydraulic shock absorbers and a stabilizer bar; no track bar or radius arm is listed.",
  "src": [
   [
    "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
    "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
   ],
   [
    "Appendix A to Part 396—Minimum Periodic Inspection Standards",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Under the federal minimum periodic inspection standards, which radius or tracking component condition is NOT listed as a reject item on its own?",
    "o": [
     "A cracked radius arm",
     "A missing attaching bolt",
     "A broken track bar",
     "A loose bushing in a track rod"
    ],
    "a": 3,
    "why": "Appendix A to Part 396 rejects cracked, loose, broken or missing torque, radius or tracking components but excludes loose bushings in torque or track rods.",
    "src": [
     "Appendix A to Part 396—Minimum Periodic Inspection Standards",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
    ]
   }
  ]
 },
 "D18": {
  "body": [
   "A ball joint has a housing, a ball stud, bearings, an end cover and a Belleville washer or spring that keeps axial play at zero as it wears; the spring cannot take up sideways wear, which affects camber and tire wear.",
   "Load-carrying joints are checked with the arm supported so the joint is unloaded, using a dial indicator for axial (up-down) movement and moving the knuckle for lateral movement.",
   "On a strut suspension the lower joint is a follower joint: the strut is let fully extend with a stand under the cradle to read axial play, then a jack under the joint and a turn of the steering wheel show lateral play.",
   "A joint with a built-in wear indicator is checked with the vehicle on its wheels; on some joints with grease fittings, a grease gun that will no longer couple to the fitting means the joint is worn out.",
   "A torn boot lets water and road debris into the socket and leads to wear; the commercial-vehicle inspection standard rejects any non-rotational motion over 1/4 inch between a linkage member and its attachment point."
  ],
  "car": "Volvo's V60 specification lists McPherson struts at the front; Mevotech describes that design as pivoting on the upper strut mount and a lower ball joint.",
  "src": [
   [
    "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
    "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
   ],
   [
    "Socket-Style Chassis Parts | MOOG Parts",
    "https://www.moogparts.com/parts-matter/Whats-Inside-a-Socket-Style-Part.html"
   ],
   [
    "Appendix A to Part 396—Minimum Periodic Inspection Standards",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
   ],
   [
    "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
    "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A ball joint has a built-in wear indicator. How should it be checked?",
    "o": [
     "With the vehicle raised and the wheel hanging",
     "With the vehicle on its wheels",
     "With a pry bar under the tire",
     "With the strut removed"
    ],
    "a": 1,
    "why": "Know Your Parts says a joint with a built-in wear indicator is checked for play with the vehicle on its wheels.",
    "src": [
     "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
     "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
    ]
   },
   {
    "q": "Technician A says the lower ball joint on a MacPherson strut suspension is a follower joint. Technician B says a ball joint's Belleville spring takes up sideways wear as well as axial wear. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Know Your Parts lists the strut-suspension lower joint under follower (unloaded) joint inspection and says the Belleville washer keeps axial play at zero but cannot compensate for lateral wear.",
    "src": [
     "Ball Joint, Control Arm, and Tie Rod Inspection Tips | KnowYourParts",
     "https://www.knowyourparts.com/technical-resources/ride-control/ball-joint-control-arm-and-tie-rod-inspection-tips/"
    ]
   }
  ]
 },
 "D19": {
  "body": [
   "A solid axle is a dependent suspension: both wheels are tied to one beam and move together; it comes in driven and non-driven forms and is used for heavy loads.",
   "Mevotech lists high load capacity and easy maintenance as its strengths and poor handling, weight and limited adjustment as its weaknesses.",
   "The federal minimum periodic inspection standard rejects a front axle beam with any crack or any obvious welded repair.",
   "No sourced procedure for measuring solid-axle misalignment was found yet."
  ],
  "car": "Volvo's V60 specification lists the front suspension as McPherson struts with coil springs, hydraulic shock absorbers and a stabilizer bar, not a solid axle. The sheet uses the word independent only for the rear suspension.",
  "src": [
   [
    "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
    "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
   ],
   [
    "Appendix A to Part 396—Minimum Periodic Inspection Standards",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Which statement about a solid front axle is correct?",
    "o": [
     "Each front wheel moves independently of the other",
     "Both wheels are joined by a common beam and move together",
     "It is the usual design on light unibody cars",
     "It pivots on an upper strut mount and a lower ball joint"
    ],
    "a": 1,
    "why": "Mevotech describes a solid axle as a dependent suspension whose wheels are connected by a common beam and move together; the strut-mount pivot describes a MacPherson strut.",
    "src": [
     "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
     "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
    ]
   },
   {
    "q": "A front axle beam shows a neat weld across one section. Under the federal periodic inspection standard, this is:",
    "o": [
     "Acceptable if painted",
     "Acceptable if the weld is under 1/4 inch",
     "A reject item",
     "Only a concern if the tires show wear"
    ],
    "a": 2,
    "why": "Appendix A to Part 396 lists any crack or any obvious welded repair in the front axle beam as a reject condition.",
    "src": [
     "Appendix A to Part 396—Minimum Periodic Inspection Standards",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
    ]
   }
  ]
 },
 "D20": {
  "body": [
   "The steering knuckle holds the hub or spindle, mounts the brake caliper, ABS sensor and wheel bearing, and carries the tie rod end and the upper and lower pivot connections.",
   "Every attachment point is inspected for bends, cracks and breaks; curb or pothole hits can bend a knuckle enough to throw off alignment.",
   "The knuckle is checked whenever a ball joint or control arm is replaced; a ball stud hole that is worn, corroded or distorted means the knuckle is replaced, and after torquing no gap should show between the ball stud and the knuckle.",
   "Mating surfaces are cleaned before assembly, since rust at a pivot point can change camber; pinch bolts and ball studs are never hammered into place.",
   "The federal periodic inspection standard rejects any crack or obvious welded repair in steering components and any loose or missing nut on a steering arm or tie rod arm."
  ],
  "car": null,
  "src": [
   [
    "All You Need to Know About Knuckles: Inspecting, Cleaning and When to Replace - Mevotech",
    "https://www.mevotech.com/article/all-you-need-to-know-about-knuckles-inspecting-cleaning-and-when-to-replace/"
   ],
   [
    "Handling Issues? Check the 3 Potential Causes of Steering Knuckle Failure - Mevotech",
    "https://www.mevotech.com/article/handling-issues-check-the-3-potential-causes-of-steering-knuckle-failure/"
   ],
   [
    "Appendix A to Part 396—Minimum Periodic Inspection Standards",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
   ]
  ],
  "qs": [
   {
    "q": "After a hard curb strike, a car pulls to one side and the steering wheel is off center. All of these knuckle checks are correct EXCEPT:",
    "o": [
     "Inspect the attachment points for cracks and bends",
     "Check the ball stud hole for wear or distortion",
     "Hammer the ball stud into the knuckle to seat it",
     "Clean rust from the mating surfaces before assembly"
    ],
    "a": 2,
    "why": "Mevotech says never to hammer a pinch bolt or ball joint stud into place, while the other three are part of its knuckle inspection and cleaning advice.",
    "src": [
     "All You Need to Know About Knuckles: Inspecting, Cleaning and When to Replace - Mevotech",
     "https://www.mevotech.com/article/all-you-need-to-know-about-knuckles-inspecting-cleaning-and-when-to-replace/"
    ]
   },
   {
    "q": "Technician A says the knuckle should be inspected whenever a ball joint is replaced. Technician B says a visible gap between the ball stud and the knuckle after torquing is normal. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Mevotech says to inspect the knuckle when replacing a ball joint or control arm and that no gap should be visible between the ball stud and the knuckle after torquing.",
    "src": [
     "Handling Issues? Check the 3 Potential Causes of Steering Knuckle Failure - Mevotech",
     "https://www.mevotech.com/article/handling-issues-check-the-3-potential-causes-of-steering-knuckle-failure/"
    ]
   }
  ]
 },
 "D21": {
  "body": [
   "Springs carry the vehicle's weight and absorb bumps; coil, leaf, torsion bar and air springs are the common types.",
   "Aged springs sag or break; a car that rides lower than it used to may have worn struts, springs or strut mounts, and ride height is checked against the factory service manual.",
   "A broken coil spring or a deflated air suspension (leak or system failure) is a reject item under the federal periodic inspection standard.",
   "Spring isolators (insulators) sit between the spring and its seats; Monroe's Strut-Mate kit includes upper and lower isolators, and KYB's Strut-Plus assemblies come with the spring, top mount and insulators already fitted.",
   "On Volvos with air suspension (leveling control), leveling control is turned off before jacking the car."
  ],
  "car": "Volvo's V60 specification lists coil springs and hydraulic shock absorbers at the front, so this car has no front air springs.",
  "src": [
   [
    "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
    "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
   ],
   [
    "THE IMPACTS OF AGED, OVERLOADED AND MODIFIED SUSPENSIONS – WHAT YOU NEED TO KNOW FOR A SUCCESSFUL INSPECTION AND REPAIR - Mevotech",
    "https://www.mevotech.com/article/the-impacts-of-aged-overloaded-and-modified-suspensions-what-you-need-to-know-for-a-successful-inspection-and-repair/"
   ],
   [
    "Shock & Strut Buying Guide | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/shocks-101/shock-strut-assembly-buying-guide.html"
   ],
   [
    "Appendix A to Part 396—Minimum Periodic Inspection Standards",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
   ],
   [
    "Strut Accessories | Monroe Shocks & Struts",
    "https://www.monroe.com/products/restore-your-ride/accessories.html"
   ],
   [
    "KYB Strut-Plus complete strut assemblies - KYB Americas LLC",
    "https://www.kyb.com/products/strut-plus/"
   ],
   [
    "V90 Leveling control settings | Volvo Support US",
    "https://www.volvocars.com/us/support/car/v90/article/68aee4d18e50b791c0a80151549e8abd/"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A customer says the front of the car sits lower than it used to. Which is LEAST likely to be the cause?",
    "o": [
     "Sagging coil springs",
     "Worn struts",
     "Worn strut mounts",
     "A worn wheel hub bearing"
    ],
    "a": 3,
    "why": "Monroe says a car riding lower than before points to the strut, springs or strut mount, and Mevotech lists sagging springs as an aged-suspension fault; a hub bearing does not hold the car's height.",
    "src": [
     "Shock & Strut Buying Guide | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/shocks-101/shock-strut-assembly-buying-guide.html"
    ]
   },
   {
    "q": "Technician A says a broken coil spring is a reject item under the federal periodic inspection standard. Technician B says a deflated air suspension is also a reject item. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Appendix A to Part 396 lists both a broken coil spring and a deflated air suspension from leak or system failure under spring assembly defects.",
    "src": [
     "Appendix A to Part 396—Minimum Periodic Inspection Standards",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
    ]
   }
  ]
 },
 "D22": {
  "body": [
   "Leaf springs are one of the spring types used to carry a vehicle's weight, mostly on solid-axle and heavy-duty designs.",
   "The federal periodic inspection standard rejects any broken or missing leaf, a broken main leaf, and any leaf displaced so it could contact a tire, rim, brake drum or frame.",
   "The same standard rejects any cracked, broken, loose or missing U-bolt, spring hanger or other axle positioning part.",
   "No sourced step-by-step procedure for this task was found yet."
  ],
  "car": "Not on this car: Volvo's V60 specification lists coil springs at both the front and rear.",
  "src": [
   [
    "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
    "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
   ],
   [
    "Appendix A to Part 396—Minimum Periodic Inspection Standards",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Under the federal periodic inspection standard, all of these leaf spring conditions are reject items EXCEPT:",
    "o": [
     "A broken main leaf",
     "A loose U-bolt",
     "A leaf shifted so it could touch the tire",
     "Surface rust on an intact leaf"
    ],
    "a": 3,
    "why": "Appendix A to Part 396 lists broken or missing leaves, a broken main leaf, displaced leaves that could contact a tire, and loose or broken U-bolts; surface rust is not listed.",
    "src": [
     "Appendix A to Part 396—Minimum Periodic Inspection Standards",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
    ]
   }
  ]
 },
 "D23": {
  "body": [
   "A torsion bar is a spring that carries vehicle weight by twisting; Mevotech lists it with coil, leaf and air springs as the main spring types.",
   "A stabilizer (anti-roll) bar is also a torsional spring, but its job is to control side-to-side load transfer and body roll, not to carry the vehicle's weight.",
   "The federal periodic inspection standard rejects a broken torsion bar spring in a torsion bar suspension.",
   "No sourced procedure for inspecting or adjusting torsion bars and their mounts was found yet."
  ],
  "car": "Not on this car: Volvo's V60 specification lists coil springs as the front springs.",
  "src": [
   [
    "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
    "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
   ],
   [
    "SLOW YOUR ROLL: ALL ABOUT ANTI-ROLL SYSTEMS! - Mevotech",
    "https://www.mevotech.com/article/slow-your-roll-all-about-anti-roll-systems/"
   ],
   [
    "Appendix A to Part 396—Minimum Periodic Inspection Standards",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/appendix-Appendix%20A%20to%20Part%20396"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says a torsion bar is a type of spring that carries vehicle weight. Technician B says a stabilizer bar is a torsional spring that controls body roll. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Mevotech lists the torsion bar among the springs that carry vehicle weight and describes the anti-roll bar as a torsional spring that controls left-right load transfer and body roll.",
    "src": [
     "SLOW YOUR ROLL: ALL ABOUT ANTI-ROLL SYSTEMS! - Mevotech",
     "https://www.mevotech.com/article/slow-your-roll-all-about-anti-roll-systems/"
    ]
   }
  ]
 },
 "D24": {
  "body": [
   "The stabilizer (sway or anti-roll) bar is a torsional spring that limits body roll; bushings mount it to the chassis, and end links connect each end to a moving suspension part such as the control arm, knuckle or strut.",
   "Worn links or bushings cause clunks, pops or rattles over bumps, loose or vague steering, an unsettled feel in lane changes, and excess body roll.",
   "Links and bushings are checked with the wheels on the ground at ride height: grip a link at its rod and shake it hard in every direction, and grasp the bar near each bushing and push it up, down and sideways while looking for gaps between bar and bushing.",
   "Free play at either end of a link, or a cracked, worn, dried-out or loose bushing, means replacement.",
   "Bushing hardware is torqued at static ride height to the service manual value; most bushings go in dry but some need grease, and they should not be over-compressed."
  ],
  "car": "Volvo's V60 specification lists a stabilizer bar in the front suspension.",
  "src": [
   [
    "SLOW YOUR ROLL: ALL ABOUT ANTI-ROLL SYSTEMS! - Mevotech",
    "https://www.mevotech.com/article/slow-your-roll-all-about-anti-roll-systems/"
   ],
   [
    "Accurate Diagnoses: How to Check for Worn or Loose Chassis Parts - Mevotech",
    "https://www.mevotech.com/article/accurate-diagnoses-how-to-check-for-worn-or-loose-chassis-parts/"
   ],
   [
    "Diagnostic Tips for Hubs, Links and Bushings - Mevotech",
    "https://www.mevotech.com/article/diagnostic-tips-for-hubs-links-and-bushings/"
   ],
   [
    "Symptoms of Bad Sway Bar Links",
    "https://www.moogparts.com/parts-matter/Symptoms-of-Bad-Sway-Bar-Links.html"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician is about to check the front stabilizer links for play. How should the car be positioned?",
    "o": [
     "Raised with the front wheels hanging free",
     "On its wheels at ride height",
     "Raised with only one wheel off the ground",
     "On a lift with the stabilizer bar disconnected"
    ],
    "a": 1,
    "why": "Mevotech says end links and stabilizer bushings are checked with weight on the wheels and the vehicle at ride height.",
    "src": [
     "Accurate Diagnoses: How to Check for Worn or Loose Chassis Parts - Mevotech",
     "https://www.mevotech.com/article/accurate-diagnoses-how-to-check-for-worn-or-loose-chassis-parts/"
    ]
   },
   {
    "q": "New stabilizer bar bushings are being installed. Technician A says the bushing hardware should be torqued with the suspension at static ride height. Technician B says every stabilizer bushing must be packed with grease. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Mevotech says to always torque bushing hardware at static ride height and that most bushings install dry, with only some needing grease per the service manual.",
    "src": [
     "SLOW YOUR ROLL: ALL ABOUT ANTI-ROLL SYSTEMS! - Mevotech",
     "https://www.mevotech.com/article/slow-your-roll-all-about-anti-roll-systems/"
    ]
   }
  ]
 },
 "D25": {
  "body": [
   "A strut inspection starts with the customer's history and a road test, then a physical check of the unit.",
   "On the physical check, Monroe looks for a bent, rusted, loose or scratched rod, fluid leaking down the side or from the bottom, damaging corrosion, damaged or missing non-replaceable bushings, and cupped or uneven tire wear.",
   "Worn struts let the tire move too much and wear a cupped pattern; KYB lists nose dive, body roll, dripping fluid and broken brackets as reasons to replace, and says replacement usually restores ride and control after 50,000 miles.",
   "Struts cannot be refilled or rebuilt; a strut with a replaceable cartridge is identified by a large hex nut at the top of the strut body.",
   "A complete strut assembly comes with the strut already fitted with its coil spring and top mount, so no spring compressor is needed."
  ],
  "car": "Volvo's V60 specification lists McPherson struts with coil springs and hydraulic shock absorbers at the front.",
  "src": [
   [
    "How to Conduct a Shock or Strut Inspection",
    "https://www.monroe.com/technical-resources/tech-tips/how-to-conduct-a-shock-strut-inspection.html"
   ],
   [
    "How do I know if I need new shocks? - KYB Americas LLC",
    "https://www.kyb.com/resource/faqs/how-do-i-know-if-i-need-new-shocks/"
   ],
   [
    "Can worn shocks or struts cause new tires to wear unevenly? - KYB Americas LLC",
    "https://www.kyb.com/resource/faqs/can-worn-shocks-or-struts-cause-new-tires-to-wear-unevenly/"
   ],
   [
    "How do I know if a strut can be rebuilt? - KYB Americas LLC",
    "https://www.kyb.com/resource/faqs/how-do-i-know-if-a-strut-can-be-rebuilt/"
   ],
   [
    "Quick-Strut Assemblies | Monroe Shocks & Struts",
    "https://www.monroe.com/products/restore-your-ride/quick-strut-assembly.html"
   ],
   [
    "KYB Strut-Plus complete strut assemblies - KYB Americas LLC",
    "https://www.kyb.com/products/strut-plus/"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "New front tires show a cupped wear pattern after a few thousand miles. Which is the most likely cause?",
    "o": [
     "Worn struts",
     "A weak battery",
     "Low coolant",
     "A sticking parking brake"
    ],
    "a": 0,
    "why": "KYB says worn shocks and struts let the tires move excessively, which produces a cupping wear pattern.",
    "src": [
     "Can worn shocks or struts cause new tires to wear unevenly? - KYB Americas LLC",
     "https://www.kyb.com/resource/faqs/can-worn-shocks-or-struts-cause-new-tires-to-wear-unevenly/"
    ]
   },
   {
    "q": "Technician A says a leaking sealed strut can be refilled with fluid. Technician B says a large hex nut at the top of the strut body identifies a strut with a replaceable cartridge. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "KYB says struts cannot be refilled or rebuilt, but some have a replaceable cartridge identified by a large hexagonal nut at the top of the body.",
    "src": [
     "How do I know if a strut can be rebuilt? - KYB Americas LLC",
     "https://www.kyb.com/resource/faqs/how-do-i-know-if-a-strut-can-be-rebuilt/"
    ]
   }
  ]
 },
 "D26": {
  "body": [
   "The strut mount supports the top of the strut and damps road vibration; where the mount is also the steering pivot it contains a bearing, which is a wear item that affects steering response and alignment.",
   "Worn mounts or bearing plates cause noise, steering bind or pull, early tire wear, and upper strut movement that changes alignment angles.",
   "With the car on the ground, turn the steering stop to stop and listen for noise or binding, and check the rubber for cracks or separation from the metal.",
   "Note the piston rod position, raise the car, then grip the spring near the top mount and push and pull the strut: a slight downward shift is normal, but side-to-side movement or a rod that moves freely means the mount is worn.",
   "Monroe and KYB both recommend replacing the strut mount (and bearing plate) whenever struts are replaced."
  ],
  "car": "Volvo's V60 specification lists McPherson struts at the front; Mevotech describes that design as pivoting on the upper strut mount, which is the case where KYB says the mount carries a bearing.",
  "src": [
   [
    "Strut Mounts Vital to Vehicle Safety - Monroe Shock Absorbers",
    "https://monroe.com.au/?p=1240"
   ],
   [
    "Do KYB strut mounts come with the bearings? - KYB Americas LLC",
    "https://www.kyb.com/resource/faqs/do-kyb-strut-mounts-come-with-the-bearings/"
   ],
   [
    "Should I replace other parts while having my struts replaced? - KYB Americas LLC",
    "https://www.kyb.com/resource/faqs/should-i-replace-other-parts-while-having-my-struts-replaced/"
   ],
   [
    "Suspension 101: The Pros & Cons of Common Suspension Types - Mevotech",
    "https://www.mevotech.com/article/suspension-101-the-pros-cons-of-common-suspension-types/"
   ],
   [
    "Volvo V60 specifications (Volvo Cars, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A car makes a creaking noise and the steering binds when the wheel is turned from lock to lock while parked. Which is the most likely cause?",
    "o": [
     "A worn strut mount bearing",
     "A worn rear wheel bearing",
     "Low tire pressure",
     "A worn stabilizer link"
    ],
    "a": 0,
    "why": "Monroe says a defective strut mount bearing shows up as noise or binding when the steering is turned lock to lock.",
    "src": [
     "Strut Mounts Vital to Vehicle Safety - Monroe Shock Absorbers",
     "https://monroe.com.au/?p=1240"
    ]
   },
   {
    "q": "After the car is raised, the top of a strut mount is seen to shift slightly downward. Technician A says this alone is normal. Technician B says side-to-side movement of the mount usually means wear. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Monroe's inspection steps say a slight downward shift after lifting is normal and side-to-side movement usually indicates a worn mount.",
    "src": [
     "Strut Mounts Vital to Vehicle Safety - Monroe Shock Absorbers",
     "https://monroe.com.au/?p=1240"
    ]
   }
  ]
 },
 "D27": {
  "body": [
   "A bearing hum, rumble or growl is present driving straight and gets louder with a slight steering input; Timken says the defective bearing is typically on the side opposite the noise. Clicking on sharp turns more often points to an outer CV joint or loose clamping.",
   "Other hub bearing signs include play or vibration through the steering wheel, uneven tire wear, pulling, and an ABS warning light; extreme play can damage the ABS sensor.",
   "The hand check is to grip the tire at 3 and 9, then 12 and 6 o'clock, rock it and feel for roughness; with the wheel, caliper and rotor off, a hub that feels rough, loose or noisy when turned by hand is replaced.",
   "Timken's dial indicator check seats the bearing by pushing and pulling while rocking the hub at least five times each way; total movement over 0.004 in. means the hub bearing assembly is replaced.",
   "Most modern hubs are sealed, pre-lubricated Gen 3 units with flanges for the knuckle and the wheel; they are never taken apart and rebuilt.",
   "On replacement, the knuckle bore is cleaned, the hub goes in without hammering, and the knuckle bolts and axle nut are torqued to the vehicle maker's spec with a torque wrench, never an impact wrench; the ABS sensor wire is routed as before."
  ],
  "car": null,
  "src": [
   [
    "Symptoms of a Worn Wheel Hub Bearing",
    "https://www.timken.com/resources/md17-symptoms-of-a-worn-wheel-hub-bearing"
   ],
   [
    "Checking A Hub Bearing Assembly",
    "https://www.timken.com/resources/lv3-checking-a-hub-bearing-assembly/"
   ],
   [
    "Removing and Installing a Hub Unit Bearing",
    "https://www.timken.com/resources/lv1-removing-and-installing-a-hub-unit-bearing/"
   ],
   [
    "Diagnostic Tips for Hubs, Links and Bushings - Mevotech",
    "https://www.mevotech.com/article/diagnostic-tips-for-hubs-links-and-bushings/"
   ],
   [
    "WHEEL BEARINGS AND HUBS 101: WHAT YOU NEED TO KNOW - Mevotech",
    "https://www.mevotech.com/article/wheel-bearings-and-hubs-101-what-you-need-to-know/"
   ]
  ],
  "qs": [
   {
    "q": "A front hub bearing is measured with a dial indicator after the bearing is seated. Which reading means the hub bearing assembly must be replaced?",
    "o": [
     "0.001 in.",
     "0.002 in.",
     "0.003 in.",
     "0.006 in."
    ],
    "a": 3,
    "why": "Timken says to replace the hub bearing assembly if total indicator movement exceeds 0.004 in.",
    "src": [
     "Checking A Hub Bearing Assembly",
     "https://www.timken.com/resources/lv3-checking-a-hub-bearing-assembly/"
    ]
   },
   {
    "q": "A new hub bearing is being installed. All of these are correct practice EXCEPT:",
    "o": [
     "Cleaning burrs and debris from the knuckle bore",
     "Torquing the axle nut with a torque wrench to the maker's spec",
     "Tapping the hub onto the axle splines with a hammer",
     "Routing the ABS sensor wire through the original clips"
    ],
    "a": 2,
    "why": "Timken says never to force the hub onto the shaft or strike it with a hammer; the other steps are part of its installation procedure.",
    "src": [
     "Removing and Installing a Hub Unit Bearing",
     "https://www.timken.com/resources/lv1-removing-and-installing-a-hub-unit-bearing/"
    ]
   }
  ]
 },
 "D28": {
  "body": [
   "This task covers tracing rear suspension noise, poor handling or wrong ride height to its cause, and making an air suspension safe before work.",
   "Monroe's inspection starts with the history and a road test: harsh hits over potholes, bouncing or floating, dive, squat, roll or sway, abrupt bottoming or topping out, and odd suspension noises.",
   "For a rear noise, Moog puts the car on a drive-on rack, has a helper push the rear up and down, and looks underneath for missing, worn or damaged parts.",
   "Static ride height alone can mislead: Monroe notes a car can sit at an acceptable height yet bottom out when moving or loaded, usually from worn or damaged coil springs.",
   "On an air suspension, the usual failure is one corner or axle that no longer holds pressure, so the car leans and rides harshly; leaks show as bubbles under soapy water or as hissing, and codes and system pressure are checked against the maker's figures.",
   "No sourced procedure for switching an air suspension off before lifting the car was found yet."
  ],
  "car": "Volvo's Sept 2016 V60 spec sheet lists the rear as independent with coil springs, hydraulic shock absorbers and a stabilizer bar, and the 2016 owner's manual describes only an optional Four-C system that adjusts the shock absorbers; neither document describes an air suspension. The spec sheet is a European one, so the match to this US car is unconfirmed.",
  "src": [
   [
    "Inspecting Shocks & Struts | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/how-to-conduct-a-shock-strut-inspection.html"
   ],
   [
    "How to Isolate Suspension Noises",
    "https://www.moogparts.com/technical/bulletins/tech-tips/How-to-Isolate-Suspension-Noises.html"
   ],
   [
    "Diagnosing Bad Coil Springs | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/servicegrams/how-to-know-if-coil-springs-are-worn.html"
   ],
   [
    "Signs of Bad Air Suspension | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/shocks-101/what-is-an-air-suspension.html"
   ],
   [
    "Air Suspension Problems | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/diagnosing-common-air-suspension-problems.html"
   ],
   [
    "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual MY16, TP 20238 (English - USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A car's rear ride height measures within specification while parked, but it bottoms out over dips when loaded. Which is the most likely cause?",
    "o": [
     "A worn wheel bearing",
     "Worn or damaged coil springs",
     "A loose outer tie rod end",
     "Low brake fluid"
    ],
    "a": 1,
    "why": "Monroe notes that a car with acceptable static ride height can still bottom out in motion or under load, and that worn or damaged coil springs are often the cause.",
    "src": [
     "Diagnosing Bad Coil Springs | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/servicegrams/how-to-know-if-coil-springs-are-worn.html"
    ]
   },
   {
    "q": "An air-suspended car sags at one rear corner. Technician A says spraying soapy water on the air lines and springs will show a leak as bubbles. Technician B says a leak makes the compressor work harder to hold pressure. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Monroe lists soapy water and bubbles as the leak check, and says air leaks wear the compressor by making it work harder to keep pressure.",
    "src": [
     "Air Suspension Problems | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/tech-tips/diagnosing-common-air-suspension-problems.html"
    ]
   }
  ]
 },
 "D29": {
  "body": [
   "Coil springs carry the car's weight, compress to soak up bumps, and hold the ride height the maker set.",
   "Monroe's signs of worn springs are worn, smashed or missing jounce bumpers, marks where a bumper has hit its stop, rust or corrosion, uneven spring ramp angles or kinks, and sagging, leaning or swaying, most of all when loaded.",
   "Monroe says a 15% drop in ride height can make the car visibly sag and upset the alignment, and that left and right spring rates can differ, so replacements must match the original application.",
   "Air springs use a flexible rubber or plastic bellows; cracks and tears from age, dirt and chemicals are the leading cause of failure, and one side sitting low points to the spring on that side.",
   "The upper spring seat must go back in its original orientation, because it sets which way the spring bows; turned wrong, the spring can rub the inner fender."
  ],
  "car": "Volvo's Sept 2016 V60 spec sheet lists coil springs at the rear (independent suspension), not air springs.",
  "src": [
   [
    "About Car Coil Springs | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/What-Every-Technician-Needs-to-Know-About-Coil-Springs.html"
   ],
   [
    "Diagnosing Bad Coil Springs | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/servicegrams/how-to-know-if-coil-springs-are-worn.html"
   ],
   [
    "Signs of Bad Air Springs | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/diagnosing-air-spring-problems.html"
   ],
   [
    "Shock & Strut Installation Tips | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/troubleshooting-installation-issues.html"
   ],
   [
    "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "All of these are signs of a worn coil spring EXCEPT:",
    "o": [
     "Marks on the suspension stop where the jounce bumper hits",
     "A kink or uneven ramp angle in the coils",
     "A smashed jounce bumper",
     "A grinding noise that gets louder when turning one way"
    ],
    "a": 3,
    "why": "Monroe's list of worn-spring signs covers bumper marks, kinks or uneven ramp angles, smashed bumpers, rust and sagging; a turn-sensitive grinding noise is not on it.",
    "src": [
     "Diagnosing Bad Coil Springs | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/servicegrams/how-to-know-if-coil-springs-are-worn.html"
    ]
   },
   {
    "q": "Technician A says cracks and tears in the bellows are the leading cause of air spring failure. Technician B says one side of the car sitting lower can point to a bad air spring on that side. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Monroe names wear, cracks and tears in the rubber bellows as the main cause of failure, and lists one low side as a sign of a bad spring on that side.",
    "src": [
     "Signs of Bad Air Springs | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/tech-tips/diagnosing-air-spring-problems.html"
    ]
   }
  ]
 },
 "D30": {
  "body": [
   "This task covers checking the arms and links that locate each rear wheel, with their bushings and mounting points.",
   "Moog describes a control arm as a body, a ball joint and a bushing: the bushing mounts it to the frame and the ball joint to the wheel, and an independent rear suspension uses a similar layout.",
   "Arms are damaged by potholes, curbs and road salt; signs are a clunk over bumps (often the bushing knocking), wandering or pulling, wear on the inner or outer tread edge, vibration and a rougher ride.",
   "For a rear noise, Moog has a helper push the rear up and down on a drive-on rack while the technician looks for missing, worn or damaged parts.",
   "Rubber bushings must be tightened with the suspension at ride height; tightened with the wheels hanging, they twist too far and wear out early.",
   "On a track bar with a ball joint, Moog's check is to disconnect the bar and swing the stud: it should move smoothly, and catching, binding or a sudden release means replacement."
  ],
  "car": "Volvo's Sept 2016 V60 spec sheet lists an independent rear suspension with coil springs but does not name the individual links or arms, so the V60's exact rear link layout is unconfirmed here.",
  "src": [
   [
    "Bad Control Arm Symptoms | MOOG Parts",
    "https://www.moogparts.com/parts-matter/Signs-of-a-Failing-Control-Arm.html"
   ],
   [
    "How to Isolate Suspension Noises",
    "https://www.moogparts.com/technical/bulletins/tech-tips/How-to-Isolate-Suspension-Noises.html"
   ],
   [
    "Rubber Bushing Torquing Tip | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/how-to-torque-rubber-suspension-bushings.html"
   ],
   [
    "Track Bar Ball Joint Solves Front End Shimmy | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/track-bar-ball-joint-solves-front-end-shimmy.html"
   ],
   [
    "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A new control arm with rubber bushings was installed and the bushing bolts were torqued with the wheels hanging. What is the most likely result?",
    "o": [
     "Nothing; bushings are always torqued unloaded",
     "The bushings twist too far and wear out early",
     "The wheel bearing preload increases",
     "The ABS sensor gap closes"
    ],
    "a": 1,
    "why": "Moog says torquing rubber bushings with the suspension hanging leaves them at too steep an angle, so they twist and fail early; they must be torqued at ride height.",
    "src": [
     "Rubber Bushing Torquing Tip | MOOG Parts",
     "https://www.moogparts.com/technical/bulletins/tech-tips/how-to-torque-rubber-suspension-bushings.html"
    ]
   },
   {
    "q": "A clunk is heard over bumps and the suspension arm is suspected. Which part of the arm is most likely making the noise?",
    "o": [
     "The bushing",
     "The paint coating",
     "The wheel stud",
     "The brake hose bracket"
    ],
    "a": 0,
    "why": "Moog says the clunk from a bad control arm is typically the bushing knocking between the frame and the arm.",
    "src": [
     "Bad Control Arm Symptoms | MOOG Parts",
     "https://www.moogparts.com/parts-matter/Signs-of-a-Failing-Control-Arm.html"
    ]
   }
  ]
 },
 "D31": {
  "body": [
   "A stabilizer bar (also called a sway bar or anti-roll bar) is a steel bar running across the car that ties the two sides together to cut body roll and lean in turns.",
   "Links join the bar ends to the suspension; at the rear they attach to the control arms or the frame, and a car with bars front and rear can have four links.",
   "Signs of worn links are a metallic clunk or knock over bumps, a loose or vague feel when turning, instability in lane changes, uneven tire wear and more body roll.",
   "Links fail from rust and corrosion, impacts such as potholes and curbs, and overloading.",
   "Moog notes that many original bars have welded ends that can rust and split, and that over-tightening a bolt-style link can overstress and break its stud."
  ],
  "car": "Volvo's Sept 2016 V60 spec sheet lists a stabilizer bar on both the front and the rear suspension.",
  "src": [
   [
    "Bad Sway Bar Link Signs | MOOG Parts",
    "https://www.moogparts.com/parts-matter/Symptoms-of-Bad-Sway-Bar-Links.html"
   ],
   [
    "Restoring Handling with MOOG Solid Sway Bar Kit | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/restoring-handling-with-moog-solid-sway-bar-kit.html"
   ],
   [
    "Avoiding Sway Bar Link Damage | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/avoiding-sway-bar-link-damage-due-to-overtightening.html"
   ],
   [
    "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "All of these are symptoms of a worn sway bar link EXCEPT:",
    "o": [
     "A metallic knock over bumps",
     "Extra body roll in turns",
     "A loose feel when turning",
     "Humming that rises at 30-45 mph"
    ],
    "a": 3,
    "why": "Moog lists knocking over bumps, extra body roll, a loose feel when turning, instability and uneven tire wear as sway bar link symptoms; speed-related humming is not among them.",
    "src": [
     "Bad Sway Bar Link Signs | MOOG Parts",
     "https://www.moogparts.com/parts-matter/Symptoms-of-Bad-Sway-Bar-Links.html"
    ]
   },
   {
    "q": "An older car's original sway bar has broken at one end. What is the most likely cause?",
    "o": [
     "The welded end rusted and split",
     "The bar was made too long",
     "Low tire pressure",
     "A worn wheel bearing"
    ],
    "a": 0,
    "why": "Moog notes that many original sway bars have welded ends that rust and fail, splitting the bar at the weld.",
    "src": [
     "Restoring Handling with MOOG Solid Sway Bar Kit | MOOG Parts",
     "https://www.moogparts.com/technical/bulletins/tech-tips/restoring-handling-with-moog-solid-sway-bar-kit.html"
    ]
   }
  ]
 },
 "D32": {
  "body": [
   "This task covers inspecting leaf springs and the hardware that mounts them, on vehicles built with leaf springs.",
   "Volvo's Sept 2016 V60 spec sheet lists an independent rear suspension with coil springs, so the V60 has no leaf springs.",
   "No sourced procedure found yet."
  ],
  "car": "Volvo's Sept 2016 V60 spec sheet lists coil springs front and rear; there are no leaf springs on this car.",
  "src": [
   [
    "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Which spring type does Volvo's V60 specification list for the rear suspension?",
    "o": [
     "Leaf springs",
     "Torsion bars",
     "Coil springs",
     "Air springs"
    ],
    "a": 2,
    "why": "Volvo's spec sheet describes the V60 rear as an independent suspension with coil springs, hydraulic shock absorbers and a stabilizer bar.",
    "src": [
     "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
     "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
    ]
   }
  ]
 },
 "D33": {
  "body": [
   "A jounce bumper sits around the damper's piston rod and only comes into play at the end of compression travel, cushioning a bottom-out so the suspension, body and damper are not damaged.",
   "A rebound bumper sits inside the strut and cushions the top of the stroke when the suspension fully extends, preventing internal damage and metal-on-metal topping-out noise.",
   "Monroe lists worn, smashed or missing jounce bumpers, and marks on the stop where a bumper hits, among the signs of worn coil springs, so a damaged bumper is a reason to check the springs too.",
   "Monroe makes its jounce bumpers from polyurethane for resistance to weather and abrasion."
  ],
  "car": null,
  "src": [
   [
    "Essential Components Every Strut Assembly Needs | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/7-essential-components-every-quality-strut-assembly-needs.html"
   ],
   [
    "Diagnosing Bad Coil Springs | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/servicegrams/how-to-know-if-coil-springs-are-worn.html"
   ]
  ],
  "qs": [
   {
    "q": "A rear jounce bumper is smashed and there are fresh marks on the stop it hits. Which part should be checked next?",
    "o": [
     "The coil spring",
     "The wheel bearing",
     "The cabin air filter",
     "The parking brake switch"
    ],
    "a": 0,
    "why": "Monroe lists smashed jounce bumpers and marks where the bumper hits its stop as warning signs of worn coil springs.",
    "src": [
     "Diagnosing Bad Coil Springs | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/servicegrams/how-to-know-if-coil-springs-are-worn.html"
    ]
   },
   {
    "q": "Technician A says the jounce bumper works at the end of compression travel. Technician B says the rebound bumper works when the suspension fully extends. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Monroe describes the jounce bumper as cushioning excessive compression and the rebound bumper as cushioning full extension at the top of the stroke.",
    "src": [
     "Essential Components Every Strut Assembly Needs | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/tech-tips/7-essential-components-every-quality-strut-assembly-needs.html"
    ]
   }
  ]
 },
 "D34": {
  "body": [
   "A strut is a structural part: it takes the place of the upper control arm and upper ball joint, holds the spring, keeps the tire aligned and takes side loads, with a damper inside its housing.",
   "A bare strut needs a spring compressor to move the spring across; a complete strut assembly comes with the spring, mount and other parts already fitted.",
   "The upper mount has a rubber bushing that cushions it against the body and a seal that keeps dirt out of the mount bearing; Monroe ties noise over bumps to the upper mounting plate and noise while turning to the upper bearing.",
   "To install, fit one or two upper nuts loosely, bolt the strut to the knuckle, lower the car onto its tires, torque the lower bolts, then torque the upper nuts in an alternating pattern with a torque wrench.",
   "Monroe recommends an alignment after strut replacement, because camber, toe and caster can change."
  ],
  "car": "Volvo's Sept 2016 V60 spec sheet lists McPherson struts at the front only; the rear is listed as independent with coil springs and hydraulic shock absorbers.",
  "src": [
   [
    "Difference Between Shocks & Struts | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/shocks-101/shocks-vs-struts.html"
   ],
   [
    "Parts of Strut Assembly | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/shocks-101/what-is-a-strut-assembly.html"
   ],
   [
    "Essential Components Every Strut Assembly Needs | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/7-essential-components-every-quality-strut-assembly-needs.html"
   ],
   [
    "Noise With New Shocks & Struts | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/diagnosing-noise-with-new-shock-struts.html"
   ],
   [
    "Shock & Strut Installation Tips | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/troubleshooting-installation-issues.html"
   ],
   [
    "Alignment After Strut Replacement | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/importance-of-alignment-shock-strut-replacement.html"
   ],
   [
    "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "After strut replacement, a strut makes noise only while the wheel is being turned. Which part is most likely at fault?",
    "o": [
     "The upper bearing",
     "The jounce bumper",
     "The coil spring coating",
     "The brake rotor"
    ],
    "a": 0,
    "why": "Monroe says noise while turning points to the upper bearing assembly, while noise over bumps points to the upper mounting plate.",
    "src": [
     "Noise With New Shocks & Struts | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/tech-tips/diagnosing-noise-with-new-shock-struts.html"
    ]
   },
   {
    "q": "Technician A says the upper strut nuts should be fully torqued before the car's weight is on the tires. Technician B says the lower bolts are torqued with the weight on the tires, then the upper nuts in an alternating pattern. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Monroe warns that fully tightening the upper nuts before the car rests on its tires can stretch studs or crush the bearing, and gives Technician B's order.",
    "src": [
     "Shock & Strut Installation Tips | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/tech-tips/troubleshooting-installation-issues.html"
    ]
   }
  ]
 },
 "D35": {
  "body": [
   "This task covers checking a solid (one-piece) rear axle for damage and for sitting square to the car.",
   "Moog says a thrust alignment is usually recommended for vehicles with a solid rear axle; the thrust measurement compares the rear axle's direction with the car's centerline and checks that the front and rear axles are parallel.",
   "A four-wheel alignment, which also sets the rear wheel angles, is typical for front-wheel-drive cars with an adjustable or independent rear suspension.",
   "Volvo's Sept 2016 V60 spec sheet lists an independent rear suspension, so the V60 has no solid rear axle.",
   "No sourced procedure for checking a solid axle housing for damage was found yet."
  ],
  "car": "Volvo lists the V60 rear as independent, which by Moog's description puts it in the four-wheel alignment group rather than the solid-axle thrust alignment group.",
  "src": [
   [
    "Performing a Car Alignment | MOOG Parts",
    "https://www.moogparts.com/parts-matter/adjusting-your-car-alignment.html"
   ],
   [
    "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Which alignment type does Moog say is usually recommended for a vehicle with a solid rear axle?",
    "o": [
     "Front-end only",
     "Thrust alignment",
     "Camber-only alignment",
     "No alignment is possible"
    ],
    "a": 1,
    "why": "Moog says a thrust alignment is usually recommended for vehicles with a solid rear axle, squaring all four wheels to each other.",
    "src": [
     "Performing a Car Alignment | MOOG Parts",
     "https://www.moogparts.com/parts-matter/adjusting-your-car-alignment.html"
    ]
   },
   {
    "q": "The thrust measurement during an alignment compares:",
    "o": [
     "Front toe left to right",
     "Tire pressure front to rear",
     "The rear axle's direction with the car's centerline",
     "Caster left to right"
    ],
    "a": 2,
    "why": "Moog describes thrust as comparing the rear axle direction to the vehicle centerline and checking that the axles are parallel.",
    "src": [
     "Performing a Car Alignment | MOOG Parts",
     "https://www.moogparts.com/parts-matter/adjusting-your-car-alignment.html"
    ]
   }
  ]
 },
 "D36": {
  "body": [
   "A ball joint is a ball stud in a grease-filled socket with internal bearings, sealed by a rubber boot; it lets the suspension pivot while the wheel moves up and down.",
   "Many original ball joints are built as sealed units, so a split boot lets in water and dirt that wear the joint quickly; boots are part of the inspection.",
   "Load-carrying joints support the car's weight and tend to wear faster; follower joints do not carry weight but take load in cornering and braking.",
   "To check for play, raise the wheel so the joint is unloaded, lever the tire upward with a pry bar for vertical play, and push and pull the tire for side play; a dial indicator measures it.",
   "Signs of wear are a faint, intermittent clunk from one corner, worse over bumps or in turns, and wear on the inner or outer tread edge; severe wear can let the stud pull out of the housing.",
   "Moog notes that play within a maker's allowance can still upset alignment and handling, and that joints should be checked before an alignment."
  ],
  "car": null,
  "src": [
   [
    "All About Ball Joints | MOOG Parts",
    "https://www.moogparts.com/parts-matter/all-about-ball-joints.html"
   ],
   [
    "Symptoms of Bad Ball Joints | MOOG Parts",
    "https://www.moogparts.com/parts-matter/symptoms-of-bad-ball-joints.html"
   ],
   [
    "Signs of Loose Ball Joints | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/how-to-inspect-ball-joints-for-looseness.html"
   ]
  ],
  "qs": [
   {
    "q": "Both edges of a tire are worn more than the center. Which is the most likely cause?",
    "o": [
     "A worn ball joint",
     "Underinflation",
     "A worn wheel bearing",
     "A broken sway bar link"
    ],
    "a": 1,
    "why": "Moog says wear on one edge points to ball joints, but wear on both edges faster than the middle points to underinflation.",
    "src": [
     "Symptoms of Bad Ball Joints | MOOG Parts",
     "https://www.moogparts.com/parts-matter/symptoms-of-bad-ball-joints.html"
    ]
   },
   {
    "q": "Technician A says ball joints should be checked for looseness before a wheel alignment. Technician B says play within the maker's allowance can never affect handling. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Moog says to check ball joints before an alignment and warns that looseness within specification can still cause alignment and handling problems.",
    "src": [
     "Signs of Loose Ball Joints | MOOG Parts",
     "https://www.moogparts.com/technical/bulletins/tech-tips/how-to-inspect-ball-joints-for-looseness.html"
    ]
   }
  ]
 },
 "D37": {
  "body": [
   "A steering tie rod has an inner rod with an inline ball joint at the rack and an outer end at the knuckle; worn ends cause one-sided tire wear, misalignment, play or shake at the wheel, and a knock when turning slowly.",
   "At installation, keep the stud centred in its socket and torque the nut to the maker's figure; over-tightening a steel stud into an aluminium knuckle deforms the knuckle.",
   "Toe is the angle at which the tires point in or out seen from above, and a toe setting that is well off wears tires quickly.",
   "Moog says an outer tie rod job is not complete until the car is aligned, and the steering angle sensor is then recalibrated so driver-assist systems read straight-ahead correctly.",
   "The sources found cover front steering tie rods; no sourced procedure for rear toe links was found yet."
  ],
  "car": null,
  "src": [
   [
    "What Do Tie Rods Do? | MOOG Parts",
    "https://www.moogparts.com/parts-matter/all-about-tie-rods.html"
   ],
   [
    "Symptoms of Bad Tie Rods | MOOG Parts",
    "https://www.moogparts.com/parts-matter/symptoms-of-bad-tie-rods.html"
   ],
   [
    "Installing Tie Rods | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/tie-rod-installation-tips.html"
   ],
   [
    "Alignment After Strut Replacement | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/importance-of-alignment-shock-strut-replacement.html"
   ],
   [
    "Alignment & Outer Tie Rods | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/Why-an-Alignment-is-Needed-After-an-Outer-Tie-Rod-Replacement.html"
   ]
  ],
  "qs": [
   {
    "q": "An outer tie rod is replaced on a car with lane keeping and automatic emergency braking. After the alignment, what else is needed?",
    "o": [
     "Bleed the brakes",
     "Recalibrate the steering angle sensor",
     "Replace the cabin filter",
     "Reset the oil life monitor"
    ],
    "a": 1,
    "why": "Moog says the steering angle sensor must be recalibrated after the alignment so driver-assist systems know the new straight-ahead position.",
    "src": [
     "Alignment & Outer Tie Rods | MOOG Parts",
     "https://www.moogparts.com/technical/bulletins/tech-tips/Why-an-Alignment-is-Needed-After-an-Outer-Tie-Rod-Replacement.html"
    ]
   },
   {
    "q": "A tie rod end nut was over-tightened into an aluminium knuckle. What is the most likely result?",
    "o": [
     "The knuckle deforms, and vibration wears the socket bearing",
     "The tire pressure light comes on",
     "The toe setting becomes self-correcting",
     "Nothing; over-torque only affects steel knuckles"
    ],
    "a": 0,
    "why": "Moog warns that over-torquing the nut deforms an aluminium knuckle, and the resulting vibration damages the socket bearing over time.",
    "src": [
     "Installing Tie Rods | MOOG Parts",
     "https://www.moogparts.com/technical/bulletins/tech-tips/tie-rod-installation-tips.html"
    ]
   }
  ]
 },
 "D38": {
  "body": [
   "The knuckle carries the wheel hub; Moog notes the hub assembly mounts to it either bolted on or pressed in.",
   "Over-tightening a ball joint or tie rod nut, often with an impact gun, damages the knuckle's tapered hole: the stud sits lower and has play, and the castle nut runs past the cotter pin hole.",
   "Washers do not fix a damaged taper; Moog says the knuckle has to be replaced, and recommends a torque wrench to prevent it.",
   "Before a new hub goes in, burrs and loose metal are cleaned from the knuckle's bearing bore so the hub seats square.",
   "Moog sells complete knuckle assemblies with the hub already fitted, which avoids pressing bearings."
  ],
  "car": null,
  "src": [
   [
    "All About Wheel Hub Assemblies | MOOG Parts",
    "https://www.moogparts.com/parts-matter/all-about-hub-assemblies.html"
   ],
   [
    "Ball Joint Tightening Tip | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/how-to-avoid-steering-knuckle-damage-from-overtightening.html"
   ],
   [
    "How to Install a Hub Assembly | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/How-to-Install-a-Hub-Assembly.html"
   ],
   [
    "Complete Steering Knuckle & Hub Assemblies | MOOG Parts",
    "https://www.moogparts.com/parts/wheel-end/complete-knuckle-assemblies.html"
   ]
  ],
  "qs": [
   {
    "q": "After a ball joint was installed with an impact gun, the castle nut has run past the cotter pin hole and the stud has play. What is the correct repair?",
    "o": [
     "Add washers under the nut",
     "Replace the knuckle",
     "Drill a new cotter pin hole",
     "Re-torque with the impact gun"
    ],
    "a": 1,
    "why": "Moog says washers are not a fix: the taper is damaged and the knuckle must be replaced.",
    "src": [
     "Ball Joint Tightening Tip | MOOG Parts",
     "https://www.moogparts.com/technical/bulletins/tech-tips/how-to-avoid-steering-knuckle-damage-from-overtightening.html"
    ]
   },
   {
    "q": "Before a new hub assembly is installed in a knuckle, the technician should:",
    "o": [
     "Paint the bearing bore",
     "Remove burrs and loose metal from the bearing bore",
     "Grease the brake rotor face",
     "Loosen the ball joint nut"
    ],
    "a": 1,
    "why": "Moog's hub instructions say to clean burrs and loose metal from the knuckle bore so the hub seats in proper alignment.",
    "src": [
     "How to Install a Hub Assembly | MOOG Parts",
     "https://www.moogparts.com/technical/bulletins/tech-tips/How-to-Install-a-Hub-Assembly.html"
    ]
   }
  ]
 },
 "D39": {
  "body": [
   "A shock absorber does not carry weight; it slows spring and suspension movement by forcing oil through small holes in a piston, turning motion into heat, and resists harder the faster the suspension moves.",
   "Inspection looks for a bent, rusted or scratched rod, oil running down the body, damaged or missing bushings and cupped tires, plus bouncing, swaying or bottoming on a road test.",
   "A light film carried past the rod seal is weepage and is normal; a body that is mostly wet or dripping is leakage, and the shock must be replaced.",
   "Monroe recommends replacing shocks in pairs on an axle, because one new and one old shock give uneven damping.",
   "Shocks go in with the suspension at ride height, since shock length often limits wheel travel; twin-tube shocks must not be mounted upside down, and a clunk after replacement usually means loose or worn mounting hardware."
  ],
  "car": "Volvo's Sept 2016 V60 spec sheet lists hydraulic shock absorbers at the rear, and the 2016 owner's manual describes an optional Four-C system that adjusts the shock absorbers (Comfort, Sport, Advanced); whether this car has Four-C is unconfirmed.",
  "src": [
   [
    "Difference Between Shocks & Struts | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/shocks-101/shocks-vs-struts.html"
   ],
   [
    "Inspecting Shocks & Struts | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/how-to-conduct-a-shock-strut-inspection.html"
   ],
   [
    "Shock Weepage vs Leakage | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/servicegrams/weepage-vs-leakage-shocks-struts.html"
   ],
   [
    "Replacing Shocks in Pairs | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/shocks-101/should-shocks-and-struts-be-replaced-in-pairs.html"
   ],
   [
    "Shock & Strut Installation Tips | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/troubleshooting-installation-issues.html"
   ],
   [
    "Noise With New Shocks & Struts | Monroe Shocks & Struts",
    "https://www.monroe.com/technical-resources/tech-tips/diagnosing-noise-with-new-shock-struts.html"
   ],
   [
    "Volvo V60 specifications, Sept 2016 (Volvo Cars press PDF)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual MY16, TP 20238 (English - USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A rear shock has a thin film of oil near the top seal, but the rest of the body is dry. What is the most likely conclusion?",
    "o": [
     "Leakage; replace the shock",
     "Weepage; no replacement needed",
     "The shock is mounted upside down",
     "The coil spring is broken"
    ],
    "a": 1,
    "why": "Monroe calls a small amount of oil pulled past the seal weepage, which is acceptable; only a mostly wet or dripping unit is leakage.",
    "src": [
     "Shock Weepage vs Leakage | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/servicegrams/weepage-vs-leakage-shocks-struts.html"
    ]
   },
   {
    "q": "One rear shock is leaking. Technician A says only the leaking shock needs replacing. Technician B says both rear shocks should be replaced. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Monroe recommends replacing shocks in pairs on an axle so both sides damp the same.",
    "src": [
     "Replacing Shocks in Pairs | Monroe Shocks & Struts",
     "https://www.monroe.com/technical-resources/shocks-101/should-shocks-and-struts-be-replaced-in-pairs.html"
    ]
   }
  ]
 },
 "D40": {
  "body": [
   "A wheel hub assembly is a pre-built unit of bearings, seals and often the ABS wheel speed sensor; on most cars since 1998 it is replaced as a whole, while older separate bearings can be serviced.",
   "Moog's symptoms of a failing hub are growling, humming, squeaking, chirping or squealing at 30-45 mph, and an ABS light if the sensor signal is lost.",
   "A bearing grinding noise that is louder in one turning direction points to the wheel bearing rather than other rotating parts.",
   "Replacement: remove the wheel, caliper and rotor, clean the knuckle bore, fit the hub, connect the ABS sensor and check its signal with the key on, then torque the hub bolts and, where fitted, a new axle nut to the maker's figure.",
   "Moog says to torque the axle nut with a torque wrench while the hub is unloaded and never with an impact wrench, which over-tightens and damages the bearing.",
   "A badly worn hub is dangerous: the wheel can stop turning smoothly and, if the steel fractures, come off."
  ],
  "car": null,
  "src": [
   [
    "All About Wheel Hub Assemblies | MOOG Parts",
    "https://www.moogparts.com/parts-matter/all-about-hub-assemblies.html"
   ],
   [
    "Grinding Noises When Driving | MOOG Parts",
    "https://www.moogparts.com/parts-matter/what-causes-grinding-noise-under-my-car.html"
   ],
   [
    "How to Install a Hub Assembly | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/How-to-Install-a-Hub-Assembly.html"
   ],
   [
    "Hub Assembly Tip | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/how-to-properly-tighten-axle-nut-on-wheel-hub-bearing.html"
   ]
  ],
  "qs": [
   {
    "q": "A grinding noise gets noticeably louder in right turns than in left turns. Which part is most likely failing?",
    "o": [
     "A wheel bearing",
     "The water pump",
     "The A/C compressor",
     "The alternator"
    ],
    "a": 0,
    "why": "Moog's road test says a grinding noise that is louder turning one way than the other most likely comes from a failing wheel bearing.",
    "src": [
     "Grinding Noises When Driving | MOOG Parts",
     "https://www.moogparts.com/parts-matter/what-causes-grinding-noise-under-my-car.html"
    ]
   },
   {
    "q": "Technician A says the axle nut on a new hub can be run down with an impact wrench. Technician B says it is torqued with a torque wrench while the hub is unloaded. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Moog says never to use an impact wrench on the axle nut and to torque it to specification with the vehicle raised and the hub unloaded.",
    "src": [
     "Hub Assembly Tip | MOOG Parts",
     "https://www.moogparts.com/technical/bulletins/tech-tips/how-to-properly-tighten-axle-nut-on-wheel-hub-bearing.html"
    ]
   }
  ]
 },
 "D41": {
  "body": [
   "Driver-assist systems matter in suspension and steering work: Moog notes that lane keeping, stability control and automatic emergency braking rely on the steering angle sensor, which is recalibrated after an alignment.",
   "Volvo's City Safety uses a laser sensor at the top of the windshield and brakes automatically between about 2 and 30 mph (4-50 km/h); it can help avoid a collision only when the speed difference is under about 9 mph (15 km/h), and it switches back on at every engine start.",
   "The 2016 V60 manual marks Collision Warning with Full Auto Brake and Pedestrian and Cyclist Detection, BLIS with Cross Traffic Alert, Road Sign Information, Active High Beams, Park Assist Pilot and the Four-C active chassis as options, and calls Adaptive Cruise Control (which includes Distance Alert) an optional system.",
   "The Driver Alert System pairs Driver Alert Control with Lane Departure Warning on 5- and 6-cylinder models or Lane Keeping Aid on 4-cylinder models; it works above 40 mph (65 km/h), drops out below 37 mph (60 km/h), and needs painted lane lines.",
   "Park assist uses ultrasonic sensors in the bumpers and is described as an information aid, not a safety system.",
   "Volvo recommends replacing, not repairing, a windshield with a crack, scratch or chip in front of the City Safety sensor, and using the correct windshield type."
  ],
  "car": "The B4204T11 is a four-cylinder, so by the manual's footnote this car's Driver Alert System uses Lane Keeping Aid rather than Lane Departure Warning. Which optional systems this car actually has is unconfirmed.",
  "src": [
   [
    "Volvo V60 Owner's Manual MY16, TP 20238 (English - USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Alignment & Outer Tie Rods | MOOG Parts",
    "https://www.moogparts.com/technical/bulletins/tech-tips/Why-an-Alignment-is-Needed-After-an-Outer-Tie-Rod-Replacement.html"
   ]
  ],
  "qs": [
   {
    "q": "According to the 2016 V60 owner's manual, which lane function does a V60 with a four-cylinder engine use in its Driver Alert System?",
    "o": [
     "Lane Departure Warning",
     "Lane Keeping Aid",
     "Both Lane Departure Warning and Lane Keeping Aid",
     "Neither; the system is not offered"
    ],
    "a": 1,
    "why": "The manual's footnotes limit Lane Departure Warning to 5- and 6-cylinder models and Lane Keeping Aid to 4-cylinder models.",
    "src": [
     "Volvo V60 Owner's Manual MY16, TP 20238 (English - USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "A 2016 V60 has a stone chip in the windshield directly in front of the City Safety laser sensor. What does Volvo recommend?",
    "o": [
     "Fill the chip with resin",
     "Ignore it; the sensor is behind the mirror",
     "Replace the whole windshield with the correct type",
     "Switch City Safety off permanently"
    ],
    "a": 2,
    "why": "The manual recommends that damage in front of the laser sensor not be repaired, and that the whole windshield be replaced with the correct Volvo type.",
    "src": [
     "Volvo V60 Owner's Manual MY16, TP 20238 (English - USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D42": {
  "body": [
   "A car that pulls or drifts to one side on a flat, straight road, a steering wheel that sits off center while driving straight, and uneven wear on the inner or outer tread edges are the common signs of misalignment.",
   "Michelin also lists a vague or wandering feel through the steering as a reason to have the alignment checked; NHTSA describes alignment as what keeps a car from veering left or right on a straight, level road.",
   "Pull and wander are not always alignment faults: MOOG lists pulling and wandering among signs of worn steering and suspension, and free play in the steering gear or linkage sockets can make a car wander side to side and need constant correction.",
   "Tread wear points to the angle: feathered edges point to wrong toe, faster wear on the inner or outer ribs points to excessive camber, and cupped dips point to worn or bent suspension parts.",
   "Vibration through the steering wheel can come from misalignment, but also from worn parts or tire imbalance.",
   "An alignment check is due after a pothole or curb strike, a collision, a ride-height change, or any replacement of steering or suspension parts, including struts."
  ],
  "car": "Volvo's 2016 V60 manual lists incorrect front end alignment among the factors that decrease gas mileage and says correct front wheel alignment is very important for tire economy. It does not describe alignment symptoms.",
  "src": [
   [
    "Discover the what, why and how of car alignment",
    "https://www.moogparts.com/en-eu/support/the-problem-solver/technical-support/educational-articles/why-what-how-wheel-alignment.html"
   ],
   [
    "Wheel Alignment & Balancing Explained - Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-maintenance/wheel-alignment-wheel-balancing"
   ],
   [
    "Tires | NHTSA",
    "https://www.nhtsa.gov/vehicle-safety/tires"
   ],
   [
    "When to inspect your steering and suspension system | MOOG",
    "https://www.moogparts.com/en-eu/support/the-problem-solver/technical-support/educational-articles/inspect-steering-suspension.html"
   ],
   [
    "Why Does My Steering Feel Loose?",
    "https://www.moogparts.com/en-ca/parts-matter/why-does-my-steering-feel-loose.html"
   ],
   [
    "MOOG Easy Solutions Bulletin PRMMO1506-EN: Wheel alignment",
    "https://www.moogparts.com/content/dam/marketing/emea/moog/pdf/technical-tips/lv/en/tt-wheel-alignment-en.pdf"
   ],
   [
    "Importance of Alignment After Strut Replacement",
    "https://www.monroe.com/technical-resources/tech-tips/importance-of-alignment-shock-strut-replacement.html"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Each of the following can point to a wheel alignment problem EXCEPT:",
    "o": [
     "The car drifts to one side on a straight road",
     "The inner ribs of one front tire wear faster than the rest",
     "The edges of the tread are feathered",
     "Wear concentrated in the center ribs of the tread"
    ],
    "a": 3,
    "why": "MOOG traces center wear to overinflation, while drift, one-sided rib wear (camber) and feathering (toe) are alignment signs.",
    "src": [
     "MOOG Easy Solutions Bulletin PRMMO1506-EN: Wheel alignment",
     "https://www.moogparts.com/content/dam/marketing/emea/moog/pdf/technical-tips/lv/en/tt-wheel-alignment-en.pdf"
    ]
   },
   {
    "q": "A car wanders from side to side and needs constant steering correction. Technician A says looseness in the steering gear or the linkage sockets could cause this. Technician B says wander is always cured by an alignment alone. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "MOOG ties wander and constant correction to free play in the steering gear or linkage sockets, which are worn parts found by inspection, not by setting angles.",
    "src": [
     "Why Does My Steering Feel Loose?",
     "https://www.moogparts.com/en-ca/parts-matter/why-does-my-steering-feel-loose.html"
    ]
   }
  ]
 },
 "D43": {
  "body": [
   "Before an alignment, the car is inspected for loose or worn steering and suspension parts that would prevent a correct alignment; Hunter's aligner flags excessive total toe as a sign of such parts.",
   "John Bean's pre-alignment checklist covers tire size, damage, wear, tread depth and pressure, rim condition, ride height against the maker's specification, and play in the steering and suspension.",
   "Ride height matters because sagging springs change front toe and camber, and sagging rear springs hurt caster and camber, giving poor handling and tire wear.",
   "Tire pressure is set before measuring, and Hunter says not to run the procedure on a car with uneven or out-of-round tires.",
   "The car sits on a level lift with the wheels straight ahead and the turnplate and slip-plate pins in; targets are mounted on all four wheels and the car is rolled to compensate for runout of the wheel, adaptor and target.",
   "For rolling compensation Hunter has the parking brake released, the transmission in neutral and the car pushed by the left rear tire, never by the front wheels; the aligner then recalls the maker's specifications by vehicle or VIN and saves the first readings as before measurements."
  ],
  "car": "Volvo's 2016 V60 manual says the brakes, front wheel alignment and steering gear should be checked only by a trained and qualified Volvo service technician; the tire pressures to set first are on the decal in the driver's door opening.",
  "src": [
   [
    "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
    "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
   ],
   [
    "Make the Most of Your John Bean® Wheel Aligner with These Pro Tips",
    "https://pages.diagnosticsmarketing.snapon.com/Equipment-Focus-Wheel-Alignment-Quick-Tips"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "On the first aligner reading, a car shows excessive total toe before any adjustment. This most likely indicates:",
    "o": [
     "Loose or worn steering or suspension parts",
     "Correct ride height",
     "An uncalibrated steering angle sensor only",
     "Tire pressure set 1 psi high"
    ],
    "a": 0,
    "why": "Hunter's manual says excessive total toe at the start is a good indication of loose or worn parts, which must be found before aligning.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   },
   {
    "q": "Which step is LEAST likely to be part of the pre-alignment preparation?",
    "o": [
     "Checking ride height against specification",
     "Setting tire pressures",
     "Checking for loose or worn suspension parts",
     "Resetting the steering angle sensor"
    ],
    "a": 3,
    "why": "Hunter prompts for the steering system reset only after all adjustments are made and checked; inspection, tire pressure and ride height come first.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   }
  ]
 },
 "D44": {
  "body": [
   "Camber is the inward or outward tilt of the top of the wheel from vertical, seen from the front, measured in degrees: positive when the top leans outward, negative when it leans inward.",
   "Hunter's adjustment order is rear camber, rear toe, front camber and caster, then front toe, each only where the car is adjustable.",
   "Excessive camber wears the inner or outer ribs faster than the rest; MOOG's remedy is to align the wheels and check the shock absorbers, ball joints and control arm bushings.",
   "Many late-model cars have little factory camber adjustment; MOOG's order is to follow the maker's procedure, then inspect and replace worn or damaged parts, and only then fit aftermarket adjusting parts such as adjustable ball joints, cam bolts or rear shims.",
   "When an angle the maker says is non-adjustable reads out of specification, Hunter treats it as a sign of a suspension or steering problem to diagnose and repair.",
   "New struts can change camber, so Monroe recommends an alignment whenever struts or other steering and suspension parts are replaced."
  ],
  "car": "Volvo's 2016 V60 owner's manual gives no alignment specifications or adjustment procedures; it only says correct front wheel alignment is very important for tire life and that the front wheel alignment should be checked by a trained and qualified Volvo service technician. Whether the V60's camber is adjustable is unconfirmed.",
  "src": [
   [
    "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
    "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
   ],
   [
    "MOOG Easy Solutions Bulletin PRMMO1506-EN: Wheel alignment",
    "https://www.moogparts.com/content/dam/marketing/emea/moog/pdf/technical-tips/lv/en/tt-wheel-alignment-en.pdf"
   ],
   [
    "How to Adjust Camber and Caster on Non-Adjustable Vehicles",
    "https://www.moogparts.com/technical/bulletins/tech-tips/How-to-Adjust-Camber-and-Caster-on-Non-Adjustable-Vehicles.html"
   ],
   [
    "Alignment Camber Adjustment Bolt | MOOG Parts",
    "https://www.moogparts.com/parts/suspension/alignment-parts/adjustment-cams-and-cam-bolts.html"
   ],
   [
    "Front End Alignment & Camber Shims | MOOG Parts",
    "https://www.moogparts.com/parts/suspension/alignment-parts/rear-contact-shims.html"
   ],
   [
    "Importance of Alignment After Strut Replacement",
    "https://www.monroe.com/technical-resources/tech-tips/importance-of-alignment-shock-strut-replacement.html"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Viewed from the front, the top of the left front wheel leans in toward the engine. This is:",
    "o": [
     "Positive camber",
     "Negative camber",
     "Positive caster",
     "Toe-in"
    ],
    "a": 1,
    "why": "Hunter defines camber as negative when the top of the wheel tilts inward and positive when it tilts outward.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   },
   {
    "q": "A car's front camber is out of specification and the maker provides no camber adjustment. Technician A says the angle can be ignored because it is not adjustable. Technician B says the steering and suspension should be inspected for worn or damaged parts before fitting an aftermarket adjusting part. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "MOOG says to inspect for and replace worn or damaged parts, realign, and only then use an adjustable part if the car is still out of specification.",
    "src": [
     "How to Adjust Camber and Caster on Non-Adjustable Vehicles",
     "https://www.moogparts.com/technical/bulletins/tech-tips/How-to-Adjust-Camber-and-Caster-on-Non-Adjustable-Vehicles.html"
    ]
   }
  ]
 },
 "D45": {
  "body": [
   "Caster is the forward or rearward tilt of the steering axis from vertical, seen from the side, measured in degrees: positive when the top of the steering axis leans rearward, negative when it leans forward.",
   "The aligner measures caster by having the technician steer the front wheels left, then right, then back to straight ahead while it records; the standard procedure locks the brakes with a pedal depressor, and steering too fast causes a data error.",
   "Total toe greater than 2 inches or 4 degrees should be corrected before the caster steer.",
   "The same steer can measure steering axis inclination (the line through the upper and lower steering pivots against vertical, seen from the front) and included angle (SAI plus camber), which help find bent suspension or steering parts.",
   "Wrong caster can make it hard to keep the car on a straight course and affects steering return and stability.",
   "Where caster is adjustable by shims at the control-arm pivots, each shim change moves camber and caster together; many late-model cars have limited caster adjustment."
  ],
  "car": "Volvo's 2016 V60 owner's manual gives no alignment specifications or adjustment procedures; it only says correct front wheel alignment is very important for tire life and that the front wheel alignment should be checked by a trained and qualified Volvo service technician.",
  "src": [
   [
    "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
    "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
   ],
   [
    "Importance of Alignment After Strut Replacement",
    "https://www.monroe.com/technical-resources/tech-tips/importance-of-alignment-shock-strut-replacement.html"
   ],
   [
    "How to Adjust Camber and Caster on Non-Adjustable Vehicles",
    "https://www.moogparts.com/technical/bulletins/tech-tips/How-to-Adjust-Camber-and-Caster-on-Non-Adjustable-Vehicles.html"
   ],
   [
    "Understanding Wheel Alignment: A guide for independent garages",
    "https://pages.diagnosticsmarketing.snapon.com/2024-SOE-Essential-Guide-to-Wheel-Alignment-1"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Before the caster steer, the aligner shows front total toe of 5 degrees. The technician should FIRST:",
    "o": [
     "Proceed with the caster steer",
     "Correct the toe before steering for caster",
     "Reset the steering angle sensor",
     "Raise the tire pressures"
    ],
    "a": 1,
    "why": "Hunter's manual says total toe greater than 2 inches or 4 degrees should be corrected before steering caster.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   },
   {
    "q": "Incorrect caster is most likely to cause:",
    "o": [
     "Difficulty keeping the car on a straight course",
     "Wear in the center of the tread only",
     "A pulsating brake pedal",
     "A tire pressure warning"
    ],
    "a": 0,
    "why": "Monroe says incorrect caster can make it difficult to keep the vehicle on a straight course.",
    "src": [
     "Importance of Alignment After Strut Replacement",
     "https://www.monroe.com/technical-resources/tech-tips/importance-of-alignment-shock-strut-replacement.html"
    ]
   }
  ]
 },
 "D46": {
  "body": [
   "Toe is the direction a wheel points relative to the car's reference line, seen from above: toe-in when lines through the wheels meet ahead of the wheel, toe-out when they meet behind it. It is measured in degrees and may be shown in inches or millimeters.",
   "Total toe is the angle between the two wheels on the same axle.",
   "Front toe is the last adjustment, after rear camber, rear toe and front camber and caster.",
   "On cars with a tie rod for each front wheel, toe is set side by side at the tie rods with the steering wheel held level; after each change the front is jounced, the adjuster locked, and the reading checked again.",
   "Before locking, each ball-and-socket joint in the steering linkage should be able to rotate the same distance in either direction.",
   "Wrong toe feathers the tread edges, and toe that is far off can wear tires quickly."
  ],
  "car": "Volvo's 2016 V60 owner's manual gives no alignment specifications or adjustment procedures; it only says correct front wheel alignment is very important for tire life and that the front wheel alignment should be checked by a trained and qualified Volvo service technician.",
  "src": [
   [
    "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
    "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
   ],
   [
    "MOOG Easy Solutions Bulletin PRMMO1506-EN: Wheel alignment",
    "https://www.moogparts.com/content/dam/marketing/emea/moog/pdf/technical-tips/lv/en/tt-wheel-alignment-en.pdf"
   ],
   [
    "Importance of Alignment After Strut Replacement",
    "https://www.monroe.com/technical-resources/tech-tips/importance-of-alignment-shock-strut-replacement.html"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Seen from above, lines drawn through the two front wheels meet ahead of the car. The wheels have:",
    "o": [
     "Toe-out",
     "Toe-in",
     "Negative camber",
     "Positive caster"
    ],
    "a": 1,
    "why": "Hunter defines toe-in as the lines through the wheels intersecting in front of the wheels.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   },
   {
    "q": "Both front tires show feathered tread edges. The most likely cause is:",
    "o": [
     "Incorrect toe",
     "Overinflation",
     "Worn shock absorbers",
     "Incorrect caster"
    ],
    "a": 0,
    "why": "MOOG names incorrect toe as the cause of feathering and says to correct the toe and check the front suspension bushings.",
    "src": [
     "MOOG Easy Solutions Bulletin PRMMO1506-EN: Wheel alignment",
     "https://www.moogparts.com/content/dam/marketing/emea/moog/pdf/technical-tips/lv/en/tt-wheel-alignment-en.pdf"
    ]
   }
  ]
 },
 "D47": {
  "body": [
   "John Bean notes that many technicians who skip its toe-guidance step end up with a crooked steering wheel after the alignment.",
   "Hunter's method levels the wheel before toe adjustment: with the engine running on power steering cars, the technician rocks the steering wheel left and right in shrinking arcs so the gear sits at the middle of its lash and power steering valve travel.",
   "The level position is marked with chalk on the column, the engine is switched off, and the technician gets out without touching the wheel.",
   "The steering wheel is centered by setting each front wheel's toe separately at its tie rod relative to the leveled wheel; Hunter's WinToe does this without a steering wheel holder.",
   "To verify, the wheels are steered straight ahead and the steering wheel must read level; if not, the toe procedure is repeated.",
   "If the rear thrust line is not parallel to the geometric centerline, aligning the front to the centerline can still leave the wheel off center when driving straight; aligning the front to the thrust line avoids this."
  ],
  "car": "Volvo's 2016 V60 owner's manual gives no alignment specifications or adjustment procedures; it only says correct front wheel alignment is very important for tire life and that the front wheel alignment should be checked by a trained and qualified Volvo service technician.",
  "src": [
   [
    "Make the Most of Your John Bean® Wheel Aligner with These Pro Tips",
    "https://pages.diagnosticsmarketing.snapon.com/Equipment-Focus-Wheel-Alignment-Quick-Tips"
   ],
   [
    "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
    "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "After a front-only alignment to the geometric centerline, the steering wheel is off center while the car drives straight. The most likely cause is:",
    "o": [
     "The rear thrust line is not parallel to the geometric centerline",
     "Front camber is within specification",
     "The tire pressures were set before measuring",
     "The brake pedal depressor was used"
    ],
    "a": 0,
    "why": "Hunter says that when the rear wheels create a thrust line not parallel to the geometric centerline, the steering wheel may not be centered as the car moves straight.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   },
   {
    "q": "Technician A says the steering wheel should be rocked in shrinking arcs before it is leveled so the steering gear sits mid-lash. Technician B says the steering wheel must be locked with a holder during Hunter's WinToe procedure. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Hunter describes the shrinking-arc leveling and states that locking the steering wheel is not necessary with WinToe.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   }
  ]
 },
 "D48": {
  "body": [
   "Rear toe uses the same definition as front toe: the angle of each rear wheel to the car's reference line, seen from above.",
   "The rear thrust line is the line that bisects the rear axle's total toe.",
   "In a total four-wheel alignment, rear individual toe is measured and adjusted to the factory specification so the thrust line becomes parallel to the geometric centerline; the front wheels are then aligned to that thrust line.",
   "Rear camber and rear toe are adjusted before any front angle.",
   "On rear suspensions without factory adjustment, MOOG full-contact rear shims can set camber, toe, or both, to a tenth of a degree.",
   "Rear slip plates must be used when adjusting rear toe or camber."
  ],
  "car": "Volvo's 2016 V60 owner's manual gives no alignment specifications or adjustment procedures; it only says correct front wheel alignment is very important for tire life and that the front wheel alignment should be checked by a trained and qualified Volvo service technician.",
  "src": [
   [
    "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
    "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
   ],
   [
    "Front End Alignment & Camber Shims | MOOG Parts",
    "https://www.moogparts.com/parts/suspension/alignment-parts/rear-contact-shims.html"
   ],
   [
    "Make the Most of Your John Bean® Wheel Aligner with These Pro Tips",
    "https://pages.diagnosticsmarketing.snapon.com/Equipment-Focus-Wheel-Alignment-Quick-Tips"
   ],
   [
    "Handling Problems : Symptom Poor Alignment | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/handling-problems/symptom-poor-alignment"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "In a total four-wheel alignment, adjusting rear toe to specification results in:",
    "o": [
     "A thrust line parallel to the geometric centerline",
     "Zero front camber",
     "Equal caster side to side",
     "A reset steering angle sensor"
    ],
    "a": 0,
    "why": "Hunter says correctly adjusted rear toe makes the rear thrust line parallel to the geometric centerline.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   },
   {
    "q": "Technician A says rear toe is adjusted before front toe. Technician B says a thrust line alignment adjusts rear toe to specification. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Hunter's order puts rear toe before front toe, and in a thrust line alignment rear toe is measured but not adjusted.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   }
  ]
 },
 "D49": {
  "body": [
   "The geometric centerline is a line through the midpoints of the front and rear axles; the thrust line is the bisector of the rear axle's total toe.",
   "Thrust angle is the angle between the geometric centerline and the thrust line, measured and displayed in degrees.",
   "Hunter names three alignment types: geometric centerline (front toe set to the centerline), thrust line (rear toe measured, front aligned to the thrust line), and total four-wheel (rear toe adjusted, then front aligned to the thrust line).",
   "Thrust line and total four-wheel alignments give a straight steering wheel; only total four-wheel alignment corrects dog-tracking.",
   "A rear subframe (cradle) out of position can change rear camber, toe and thrust angle, causing dog-tracking and early tire wear."
  ],
  "car": "Volvo's 2016 V60 owner's manual gives no alignment specifications or adjustment procedures; it only says correct front wheel alignment is very important for tire life and that the front wheel alignment should be checked by a trained and qualified Volvo service technician.",
  "src": [
   [
    "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
    "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Thrust angle is the angle between:",
    "o": [
     "The geometric centerline and the thrust line",
     "The steering axis and vertical, seen from the side",
     "The two front wheels on the same axle",
     "The wheel and vertical, seen from the front"
    ],
    "a": 0,
    "why": "Hunter defines thrust angle as the angle formed by the geometric centerline and the thrust line of an axle.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   },
   {
    "q": "A car dog-tracks down the road. Which alignment type can correct this?",
    "o": [
     "Geometric centerline alignment",
     "Thrust line alignment",
     "Total four-wheel alignment",
     "Front toe only"
    ],
    "a": 2,
    "why": "Hunter says total four-wheel alignment corrects a dog-tracking condition because rear toe is adjusted to make the thrust line parallel to the centerline.",
    "src": [
     "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
     "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
    ]
   }
  ]
 },
 "D50": {
  "body": [
   "The steering angle sensor reports the driver's steering input to the car's computers; according to Hunter, every vehicle built for the US market since 2012 has one.",
   "After an alignment the sensor's position is unknown, so many makers require a steering system reset as part of the alignment.",
   "Electronic stability control uses steering input together with lateral force, yaw rate and wheel speed; lane keeping and blind spot systems also use it.",
   "The reset comes after all mechanical adjustments are made and checked: a scan tool on the OBD-II port runs the maker's procedure and sets the sensor to the new thrust line, and some cars also need torque angle or yaw rate sensors reset.",
   "Hunter's software stresses following the on-screen reset instructions precisely and in order; codes in the related systems are read and cleared, and a post-scan and printout record the work."
  ],
  "car": "Volvo's 2016 V60 manual describes Electronic Stability Control (with Active Yaw Control) and Lane Keeping Aid but gives no steering angle sensor reset procedure; whether this car needs a reset after alignment is unconfirmed.",
  "src": [
   [
    "Performing a Steering Angle Sensor Reset | Hunter Engineering Company®",
    "https://hunter.com/media-center/industry-insight/steering-angle-sensor-reset"
   ],
   [
    "WinAlign® Alignment Software Operation Manual, Version 16 (Hunter Engineering Form 3850-T)",
    "https://www.hunter.com/globalassets/hunter/products/alignment-systems/winalign-standard/documents/align-winalign-ops-3850-t.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Why do many makers require a steering angle sensor reset after a wheel alignment?",
    "o": [
     "The sensor's position is unknown after the alignment",
     "The sensor wears out with every alignment",
     "Tire pressures change during alignment",
     "The battery must be disconnected for alignment"
    ],
    "a": 0,
    "why": "Hunter states that after a wheel alignment the position of the steering angle sensor is unknown, so a reset is required by many makers.",
    "src": [
     "Performing a Steering Angle Sensor Reset | Hunter Engineering Company®",
     "https://hunter.com/media-center/industry-insight/steering-angle-sensor-reset"
    ]
   },
   {
    "q": "Technician A says the steering angle sensor is reset after all mechanical alignment adjustments are finished. Technician B says some vehicles also need related sensors, such as yaw rate, reset. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Hunter says the reset is prompted once mechanical adjustments are complete, and that some vehicles also require torque angle or yaw rate sensor resets.",
    "src": [
     "Performing a Steering Angle Sensor Reset | Hunter Engineering Company®",
     "https://hunter.com/media-center/industry-insight/steering-angle-sensor-reset"
    ]
   }
  ]
 },
 "D51": {
  "body": [
   "Reading a wear pattern means looking at how the tread has worn across its width and around the tire, then matching the shape to a cause before fitting a new tire, because a replacement on the same uncorrected cause wears the same way.",
   "Wear concentrated down the center points to chronic overinflation; wear on both outer shoulders points to chronic underinflation; wear on one edge only points to an alignment fault.",
   "Feathered or sawtooth block edges come from toe misalignment scrubbing the tread sideways against the road; cupping or scalloping (a wavy, dipped surface around the tire) points to out-of-balance wheels or worn shock absorbers, steering and suspension parts, and is most common on front tires.",
   "Flat spots come from a wheel locking under hard braking or from the car standing for a long time; a solid bar showing across the tread is the wear indicator at 2/32 inch, and the tire is worn out.",
   "A wear pattern cannot be reversed; fixing the cause only stops it getting worse, and a tire that starts wearing unevenly is rotated right away instead of at the next scheduled interval.",
   "Volvo's manual lists the same causes for its own tires: under- or over-inflation gives uneven tread wear, correct front wheel alignment is very important, and unbalanced wheels impair tire economy and comfort."
  ],
  "car": "Volvo's V60 manual ties uneven tread wear to incorrect inflation, stresses front alignment and names unbalanced wheels as a tire-economy problem; its TWI wear strips appear when about 1/16 inch (1.6 mm) of tread is left, the same depth as the 2/32-inch bar Michelin describes.",
  "src": [
   [
    "Wear Problems | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/wear-problems"
   ],
   [
    "Tread Problems | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/tread-problems"
   ],
   [
    "Tread Problems : Symptom Sawtooth | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/tread-problems/symptom-sawtooth"
   ],
   [
    "Tread Problems : Symptom Cups | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/tread-problems/symptom-cups"
   ],
   [
    "Tread Problems : Symptom Bar Across Tread | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/tread-problems/symptom-bar-across-tread"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A customer's front tires are worn down on both outer shoulders while the center of the tread is still deep. The most likely cause is:",
    "o": [
     "Chronic overinflation",
     "Chronic underinflation",
     "Toe misalignment",
     "Worn shock absorbers"
    ],
    "a": 1,
    "why": "Michelin lists wear on both outer edges as the sign of chronic underinflation; center wear is the overinflation pattern, and toe and shock problems show up as feathering and cupping instead.",
    "src": [
     "Wear Problems | Michelin USA",
     "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/wear-problems"
    ]
   },
   {
    "q": "Technician A says a sawtooth or feathered edge on the tread blocks is caused by toe misalignment scrubbing the tread against the road. Technician B says cupping or scalloping around the tire points to out-of-balance wheels or worn suspension and steering parts. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Michelin's sawtooth page attributes feathered edges to misalignment and a toe correction, and its cups page says cupping points to wheels out of balance or suspension and steering components needing service.",
    "src": [
     "Tread Problems : Symptom Sawtooth | Michelin USA",
     "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/tread-problems/symptom-sawtooth"
    ]
   }
  ]
 },
 "D52": {
  "body": [
   "A tire inspection covers tread depth, the tread surface, both sidewalls, the date code, and whether the size, load index and speed rating molded on the sidewall match the vehicle's tire placard.",
   "Tread is measured with a depth gauge; a tire is worn out at 2/32 inch, when the built-in wear bars sit flush with the tread, or when a penny placed upside down in a groove shows all of Lincoln's head. Volvo's manual puts its TWI strips at about 1/16 inch (1.6 mm) and says tires below that give very poor traction.",
   "Cuts, gouges, cracks, discoloration and bulges take a tire out of service; a sidewall bulge is an internal structural failure and the tire is replaced immediately.",
   "In a size such as 215/50R17, 215 is the section width in millimeters, 50 is the sidewall height as a percentage of the width, R means radial construction and 17 is the rim diameter in inches; the load index that follows is a weight code (95 equals 1,521 lb per tire) and the speed letter is the top sustained speed (T 118 mph, H 130 mph, V 149 mph, W 168 mph, Y 186 mph).",
   "XL or Extra Load marks a tire that carries more weight than a standard-load tire of the same size when inflated higher; MAX LOAD and MAX PRESS are limits set by the tire maker, not the pressure to run, and a replacement must match the original size, load index and speed rating, never smaller or lower in load capacity, with the two newest tires fitted on the rear axle.",
   "The DOT tire identification number ends in a four-digit date code, week then year (1513 means week 15 of 2013); Volvo recommends replacing tires after 6 years of normal service. Volvo's 2016 manual describes a two-character plant code after DOT, while 49 CFR 574.5 now specifies a three-symbol plant code, the older two-symbol format having been allowed until April 13, 2025."
  ],
  "car": "The V60's placard tire is 215/50 R17 Extra Load; Volvo's manual notes that the load index and speed rating may be missing from a sidewall because US law does not require them, and warns against any replacement tire with a lower load capacity than the originals because it lowers the car's GVW rating.",
  "src": [
   [
    "Tire Safety Ratings and Awareness | TireWise | NHTSA",
    "https://www.nhtsa.gov/vehicle-safety/tires"
   ],
   [
    "Tire Care Essentials | USTMA",
    "https://www.ustires.org/tire-care-safety/tire-care-essentials"
   ],
   [
    "Replacing Tires | USTMA",
    "https://www.ustires.org/tire-care-safety/replacing-tires"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "How to Read Tire Size and Specs | Continental Tire",
    "https://continentaltire.com/learn/how-read-your-tire-sidewall"
   ],
   [
    "Flat and Damage Problems | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/flat-and-damage-problems"
   ],
   [
    "49 CFR Part 574 -- Tire Identification and Recordkeeping",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-574"
   ]
  ],
  "qs": [
   {
    "q": "A tire sidewall reads 215/50R17 95H. Which statement about these markings is correct?",
    "o": [
     "215 is the rim diameter in millimeters",
     "50 is the ratio of the tire's height to its width, in percent",
     "H means the tire is rated for 118 mph",
     "95 is the maximum inflation pressure in psi"
    ],
    "a": 1,
    "why": "Volvo's sidewall guide defines the second number as the ratio of height to width in percent; H is a 130 mph speed rating, 95 is a load index equal to 1,521 lb, and the rim diameter is the 17.",
    "src": [
     "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "A tire's DOT code ends in 2319. Technician A says the tire was built in the 23rd week of 2019. Technician B says Volvo recommends replacing tires after 6 years of normal service even if tread remains. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "49 CFR 574.5(b)(3) defines the final four digits as the week and year of manufacture, and Volvo's manual says tires degrade with time and are generally replaced after 6 years of normal service.",
    "src": [
     "49 CFR Part 574 -- Tire Identification and Recordkeeping",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-574"
    ]
   }
  ]
 },
 "D53": {
  "body": [
   "The pressure to set is the vehicle maker's cold pressure on the tire information placard, found on the driver's side B-pillar or door edge, not the MAX PRESS molded on the tire, which is the tire maker's ceiling.",
   "Tires are cold when they match the surrounding air, normally after at least 3 hours parked; after about 1 mile of driving they count as hot, pressure rises with heat, and a hot tire reading at or below the cold figure may be badly underinflated, so air is never bled from a hot tire.",
   "Procedure: remove the valve cap, press the gauge firmly onto the valve, add air to the placard figure, release any excess by pressing the metal pin in the valve and recheck, refit a plastic cap (metal caps can corrode), then check the tread for embedded nails and the sidewalls for gouges, cuts and bulges, and repeat for every tire including the spare.",
   "Pressure moves with temperature: Volvo's manual gives about 1 psi (7 kPa) lost per 10-degree drop, while USTMA gives one to two pounds per 10 degrees; both say to check at least monthly and before long trips, and Volvo adds that gas-station gauges may be inaccurate.",
   "Underinflation is the most common cause of tire failure: it builds heat, cuts load capacity and can end in tread separation or a blowout, while overinflation makes the tire easier to cut or damage on potholes; either one wears the tread unevenly.",
   "On a Volvo with the Tire Monitor, the system is recalibrated after any pressure change so its reference values match the new pressures."
  ],
  "car": "Volvo's pressure table gives 38 psi (260 kPa) front and rear for the V60's 215/50 R17 Extra Load tires for up to five persons, and 60 psi (420 kPa) for the optional T125/80R17 temporary spare; the placard on the driver's B-pillar covers only the tires fitted at the factory.",
  "src": [
   [
    "Tire Safety Ratings and Awareness | TireWise | NHTSA",
    "https://www.nhtsa.gov/vehicle-safety/tires"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Tire Care Essentials | USTMA",
    "https://www.ustires.org/tire-care-safety/tire-care-essentials"
   ],
   [
    "How to Read Tire Size and Specs | Continental Tire",
    "https://continentaltire.com/learn/how-read-your-tire-sidewall"
   ]
  ],
  "qs": [
   {
    "q": "Which of the following is the LEAST likely place to find the correct cold inflation pressure for a 2016 V60?",
    "o": [
     "The tire information placard on the driver's side B-pillar",
     "The tire inflation pressure table in the owner's manual",
     "The MAX PRESS figure molded on the tire sidewall",
     "The tire inflation decal in the driver's door opening"
    ],
    "a": 2,
    "why": "Volvo's manual says the maximum permissible inflation pressure on the sidewall is a limit set by the tire manufacturer, and sends the owner to the B-pillar placard or its pressure table for the recommended pressure.",
    "src": [
     "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "A driver checks a tire right after a 20-mile highway run and reads 41 psi against a placard of 38 psi. Technician A says to bleed the tire down to 38 psi. Technician B says the tire is hot, the higher reading is normal, and it is rechecked after the car has sat at least 3 hours. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Volvo's manual says never to bleed a hot tire because pressures normally rise above the cold spec after driving, and defines cold as parked for at least 3 hours.",
    "src": [
     "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D54": {
  "body": [
   "Unbalanced wheels cause a shake felt through the steering wheel, seat or floor, especially at higher speeds; noise, vibration or pressure loss are signs to have a tire professional inspect the tires.",
   "Imbalance is the first suspect: it causes vibration, driver fatigue, premature and uneven tread wear and extra wear on suspension parts, and rebalancing may be the whole fix; if rebalancing does not cure it, the alignment and suspension components are checked next.",
   "Problems a plain spin balance cannot fix include tire uniformity (road force) variation, a bent rim with runout, a bead that is not seated evenly, and a tire that pulls; a load-roller balancer measures these and can show where to turn the tire on the rim to make the assembly round.",
   "A tire with a cut, crack or bulge comes out of service, and a sidewall bulge means an internal structural failure; cupped tread, most common on the front, points to out-of-balance wheels or worn steering and suspension parts.",
   "Curb and pothole strikes can permanently damage tires and wheels; Volvo's manual says that if heavy vibration, unsteady steering or noise appears while driving on a temporarily sealed tire, the driver slows down, parks safely, rechecks the tire for bumps and cracks and rechecks its pressure, and does not continue below 19 psi (1.3 bar)."
  ],
  "car": "Volvo's V60 manual names curb and pothole hits as permanent tire and wheel damage and unbalanced wheels as a comfort problem; its sealant procedure treats heavy vibration, unsteady steering or noise as a stop-and-recheck signal.",
  "src": [
   [
    "Do New Tyres Need Balancing? A Guide To | Goodyear Tyres",
    "https://goodyear.eu/en_gb/consumer/learn/do-new-tyres-need-balancing.html"
   ],
   [
    "Handling Problems : Symptom Vibration | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/handling-problems/symptom-vibration"
   ],
   [
    "Road Force WalkAway® Wheel Balancer | Hunter Engineering Company®",
    "https://hunter.com/gsp9700"
   ],
   [
    "Tire Safety Ratings and Awareness | TireWise | NHTSA",
    "https://www.nhtsa.gov/vehicle-safety/tires"
   ],
   [
    "Flat and Damage Problems | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/flat-and-damage-problems"
   ],
   [
    "Tread Problems : Symptom Cups | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/tread-problems/symptom-cups"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A car shakes through the steering wheel at highway speed. The wheels were just rebalanced on a conventional spin balancer and the shake remains. Which is the LEAST likely next step?",
    "o": [
     "Check the rims for runout (a bent wheel)",
     "Check that both beads are seated evenly on each wheel",
     "Measure road force (tire uniformity) on a load-roller balancer",
     "Lower the tire pressures below the placard figure to soften the ride"
    ],
    "a": 3,
    "why": "Hunter lists rim runout, improper bead seating and tire uniformity (road force) as vibration causes a standard spin balance cannot fix; lowering pressure is not among the checks it names.",
    "src": [
     "Road Force WalkAway® Wheel Balancer | Hunter Engineering Company®",
     "https://hunter.com/gsp9700"
    ]
   },
   {
    "q": "Technician A says wheel imbalance can cause premature, uneven tire wear and extra wear on suspension parts, not just a shake. Technician B says that if rebalancing does not cure a vibration, the alignment and suspension components are checked next. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Michelin's vibration page says imbalance leads to fatigue, premature or uneven wear and suspension wear, and that if rebalancing does not help, the alignment and suspension are checked.",
    "src": [
     "Handling Problems : Symptom Vibration | Michelin USA",
     "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/handling-problems/symptom-vibration"
    ]
   }
  ]
 },
 "D55": {
  "body": [
   "Rotation moves tires between positions to even out wear; NHTSA and USTMA give 5,000 to 8,000 miles when the vehicle maker recommends rotating, but Volvo's V60 manual says the car has no required rotation, so Volvo's guidance governs this car.",
   "When Volvo tires are rotated they move only front to rear or rear to front on the same side, never left to right, so each tire keeps its direction of rotation; Volvo suggests a first rotation at about 3,000 miles (5,000 km), then every 6,000 miles (10,000 km), and only when front and rear wear is fairly even and tread is above 1/16 inch (1.6 mm).",
   "The tires with the most tread go on the rear axle to reduce the chance of oversteer under hard braking; directional tires carry an arrow on the sidewall; when swapping seasonal sets, each tire is marked with its position (LF, RR).",
   "Wheel removal: with the car on the ground, loosen the fasteners half to one turn, then jack at the marked attachment points on a firm, level surface and unscrew them fully; refitting starts by cleaning the contact surfaces on the wheel and hub, hand-tightening the fasteners, snugging them crosswise with the wrench, lowering the car, then tightening alternately crosswise to 103 ft-lb (140 Nm).",
   "After rotating, pressures are reset to the vehicle maker's spec and the assemblies are rebalanced; on a car with Volvo's Tire Monitor the system is recalibrated whenever the wheels are changed, and a tire that begins wearing unevenly is rotated at once."
  ],
  "car": "The V60's wheel bolts are torqued crosswise to 103 ft-lb (140 Nm) with the car back on the ground; Volvo requires no rotation, allows only front-to-rear moves, and the Tire Monitor needs a recalibration after any wheel change.",
  "src": [
   [
    "Tire Safety Ratings and Awareness | TireWise | NHTSA",
    "https://www.nhtsa.gov/vehicle-safety/tires"
   ],
   [
    "Tire Care Essentials | USTMA",
    "https://www.ustires.org/tire-care-safety/tire-care-essentials"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Do New Tyres Need Balancing? A Guide To | Goodyear Tyres",
    "https://goodyear.eu/en_gb/consumer/learn/do-new-tyres-need-balancing.html"
   ],
   [
    "Wear Problems | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/wear-problems"
   ]
  ],
  "qs": [
   {
    "q": "Which rotation pattern does Volvo's 2016 V60 manual allow?",
    "o": [
     "Front to rear on the same side only",
     "Rearward cross: fronts straight back, rears crossed to the front",
     "Side to side on the same axle",
     "Any pattern, as long as it is done every 5,000 miles"
    ],
    "a": 0,
    "why": "Volvo's manual says the car has no required rotation and that rotated tires move only front to rear or rear to front, never left to right, so each tire keeps its direction of rotation.",
    "src": [
     "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Technician A says the wheel fasteners are torqued to final spec while the wheel is still in the air so the wheel cannot turn. Technician B says they are snugged crosswise, the car is lowered to the ground, and then they are tightened alternately crosswise to 103 ft-lb (140 Nm). Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Volvo's wheel-installation steps are hand-tight, crosswise snug with the lug wrench, lower the vehicle, then alternately tighten crosswise to 103 ft. lbs. (140 Nm).",
    "src": [
     "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D56": {
  "body": [
   "Dismounting and mounting is done on a tire machine by trained people because a mis-fitted assembly can burst with explosive force; the tire's diameter and width must match the rim (a 17-inch tire goes only on a 17-inch rim, never a 17.5), and a tire mounted on the wrong rim by mistake is scrapped, not moved to the right one, because the stretch can damage it invisibly.",
   "Before dismounting, the valve core is removed so every bit of pressure is released; the rim is checked for damage, rust, corrosion and distortion, tubeless tires go only on rims with safety humps, a new snap-in rubber valve (usually rated to 65 psi) is fitted, and a TPMS sensor is serviced as its maker specifies.",
   "The rim sits on the machine with its narrow ledge and deep well toward the mounting head: standard-mount rims face up, reverse-mount rims face down; both tire beads and the rim's bead humps, bead seats and flange are coated with a tire-mounting lubricant, never silicone, petroleum or solvent products.",
   "The bottom bead is worked into the rim well, then the top bead goes over the flange while pressure is kept on the sidewall 180 degrees from the head so the bead stays in the well; low-profile tires are harder and a plastic rim protector helps, and the technician watches for the most common mounting damage, a cut on the inside of the bead, which can cause an explosion during inflation or a failure later.",
   "Beads are seated with the rim locked on the machine or the assembly in a safety cage using a clip-on extension hose, with nobody standing, leaning or reaching over it, and never above 40 psi (275 kPa); if the beads have not popped at 40 psi the air is released and the cause found, and no flammable substance is ever used to seat a bead.",
   "Once both beads are seated evenly on both sides, pressure is set to the vehicle maker's operating figure; self-supporting run-flat tires are mounted only by shops certified for them."
  ],
  "car": "The V60's 215/50 R17 tires are mounted on 17-inch rims and set to Volvo's 38 psi after seating; Volvo's manual adds that the valve cap goes back on and only plastic caps are used because metal ones can corrode and seize.",
  "src": [
   [
    "Tire Mounting Safety Instruction for Continental Passenger Car and Light Truck Tires",
    "https://www.continental-tires.com/content/dam/conti-tires-cms/continental/market-content/ca/total-confidence-plan/tcs/Tire_Mounting_SafetyInstruction_PLT%20_LT%20Tires_EN_2023%20V2.pdf.coredownload.pdf"
   ],
   [
    "TISB Vol. 43 No. 4: Avoid Tire Bead Damage on Tire Mounting Machines that Secure the Rim from Underneath",
    "https://ustires.org/sites/default/files/2024-09/TISB_43%20No%204%20June%202024.pdf"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "While seating the beads of a passenger tire, the beads have not popped onto the rim shoulders at 40 psi. The technician should most likely:",
    "o": [
     "Keep inflating up to the MAX PRESS figure on the sidewall",
     "Release the air, find and fix the cause, relubricate and try again",
     "Spray a flammable aerosol into the tire and ignite it to seat the beads",
     "Strike the sidewall with a hammer while adding more air"
    ],
    "a": 1,
    "why": "Continental and USTMA both cap bead-seating pressure at 40 psi (275 kPa); if the beads do not seat, the pressure is released and the cause identified, and flammable substances are never used.",
    "src": [
     "Tire Mounting Safety Instruction for Continental Passenger Car and Light Truck Tires",
     "https://www.continental-tires.com/content/dam/conti-tires-cms/continental/market-content/ca/total-confidence-plan/tcs/Tire_Mounting_SafetyInstruction_PLT%20_LT%20Tires_EN_2023%20V2.pdf.coredownload.pdf"
    ]
   },
   {
    "q": "Technician A says the valve core is removed to release all pressure before a tire is dismounted. Technician B says a 17-inch tire that was mistakenly mounted on a 17.5-inch rim can be moved to the correct rim as long as it looks undamaged. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Continental's bulletin requires the valve insert to be removed before dismounting, and says a tire mounted in error on the wrong-sized rim is scrapped because the dangerous stretch can cause internal damage that is not visible.",
    "src": [
     "Tire Mounting Safety Instruction for Continental Passenger Car and Light Truck Tires",
     "https://www.continental-tires.com/content/dam/conti-tires-cms/continental/market-content/ca/total-confidence-plan/tcs/Tire_Mounting_SafetyInstruction_PLT%20_LT%20Tires_EN_2023%20V2.pdf.coredownload.pdf"
    ]
   }
  ]
 },
 "D57": {
  "body": [
   "Balancing spreads the weight of the wheel-and-tire assembly evenly so it spins without shaking; an unbalanced wheel vibrates at speed, fatigues the driver, wears tread unevenly and loads the suspension.",
   "The assembly is mounted on a balancer and spun; the machine reports how much weight is needed and where, the technician fits weights to the rim and spins again until no imbalance registers, then sets the tire pressure.",
   "Miscentering the wheel on the balancer is the number one cause of a bad balance and a returning customer, so how the wheel is mounted on the machine matters as much as the readout.",
   "New tires are always balanced when installed, and assemblies are rebalanced after a repair, after rotation, and when vibration or uneven wear appears; there is no mileage interval for balancing.",
   "A road-force balancer adds a load roller that presses on the spinning tire to find uniformity problems, rim runout and pull that weights alone cannot fix, and can show how to reposition the tire on the rim for a rounder assembly.",
   "Volvo's manual lists unbalanced wheels among the things that hurt tire economy and driving comfort."
  ],
  "car": "Volvo's V60 manual names unbalanced wheels as a tire-economy and driving-comfort problem.",
  "src": [
   [
    "Do New Tyres Need Balancing? A Guide To | Goodyear Tyres",
    "https://goodyear.eu/en_gb/consumer/learn/do-new-tyres-need-balancing.html"
   ],
   [
    "Handling Problems : Symptom Vibration | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/handling-problems/symptom-vibration"
   ],
   [
    "Road Force WalkAway® Wheel Balancer | Hunter Engineering Company®",
    "https://hunter.com/gsp9700"
   ],
   [
    "Tire Safety Ratings and Awareness | TireWise | NHTSA",
    "https://www.nhtsa.gov/vehicle-safety/tires"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "All of the following are reasons to rebalance a wheel-and-tire assembly EXCEPT:",
    "o": [
     "A tire was just repaired and remounted",
     "The tires were rotated",
     "A set mileage has passed since the last balance",
     "A new vibration has appeared at speed"
    ],
    "a": 2,
    "why": "Goodyear lists repair, rotation and noticeable vibration as reasons to rebalance and says there is no mileage-based interval for balancing.",
    "src": [
     "Do New Tyres Need Balancing? A Guide To | Goodyear Tyres",
     "https://goodyear.eu/en_gb/consumer/learn/do-new-tyres-need-balancing.html"
    ]
   },
   {
    "q": "Hunter Engineering names one factor as the number one cause of improper balancing and customer comebacks. It is:",
    "o": [
     "Using clip-on instead of adhesive weights",
     "Miscentering the wheel on the balancer",
     "Balancing with the tire overinflated",
     "Balancing a directional tire"
    ],
    "a": 1,
    "why": "Hunter's balancer page states that miscentering is the number one cause of improper balancing and customer comebacks.",
    "src": [
     "Road Force WalkAway® Wheel Balancer | Hunter Engineering Company®",
     "https://hunter.com/gsp9700"
    ]
   }
  ]
 },
 "D58": {
  "body": [
   "FMVSS 138 (49 CFR 571.138) requires vehicles of 10,000 lb GVWR or less to light a low-pressure telltale within 20 minutes of any tire falling to 25 percent below the placard cold pressure or the Table 1 minimum (20 psi standard-load, 23 psi extra-load P-metric), whichever is higher; a direct system reads sensors inside the wheels, an indirect system compares wheel speeds through the ABS sensors because a low tire shrinks in diameter and turns faster.",
   "Lamp check: the telltale lights as a bulb check when the ignition is switched to On with the engine off; a system malfunction is shown by the same lamp flashing for 60 to 90 seconds after each start (Volvo says about 1 minute) and then staying on until the fault is fixed, and the sequence repeats every start.",
   "A steady lamp means at least one tire is significantly underinflated: all four are checked with a gauge, inflated to the placard and, on a Volvo Tire Monitor car, the system is recalibrated; a lamp that lights on cold mornings and goes out later means marginally low pressure. Because the lamp only comes on at roughly 25 percent low, TPMS is no substitute for a monthly gauge check.",
   "Volvo's status screen (MY CAR > Settings > Car settings > Tire monitoring) shows all wheels green when the system is working and pressures are at or above spec, one yellow wheel for one low tire, all yellow for two or more, and all gray while the system is unavailable, which can need several minutes above 20 mph (30 km/h) to clear.",
   "Relearn on Volvo's indirect Tire Monitor: engine off, inflate all tires to the placard, ignition mode II, MY CAR > Settings > Car settings > Tire monitoring, OK/MENU, Calibrate tire pressure, OK/MENU, then drive; calibration completes while driving, pauses if the car is parked and switched off, resumes on the next drive, gives no confirmation when finished but reports a failure, and must be redone every time wheels or pressures change.",
   "Direct TPMS on these Volvos transmits above about 20 mph; when a sensor is moved its seal, nut and valve core are replaced, the car sits 15 minutes with the ignition off after sensors are installed, a different tire dimension needs the system reconfigured by a technician, wheels without sensors trigger a message after 10 minutes above 20 mph, and a temporary spare has no sensor."
  ],
  "car": "A 2016 V60 can carry either system: the MY CAR menu shows 'Tire monitoring' for the indirect Tire Monitor (this car) or 'Tire pressure' for direct TPMS. With a 38 psi placard, 25 percent below is 28.5 psi; in its TPMS section Volvo also notes the systems use temperature-compensated values, so clearing a warning may take inflating about 3 to 4 psi above the cold spec.",
  "src": [
   [
    "49 CFR 571.138 -- Standard No. 138; Tire pressure monitoring systems.",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.138"
   ],
   [
    "Tire Safety Ratings and Awareness | TireWise | NHTSA",
    "https://www.nhtsa.gov/vehicle-safety/tires"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Tire Monitor - introduction",
    "https://www.volvocars.com/us/support/car/v60/2016/article/c43f9d2decd9952dc0a801513772c990"
   ],
   [
    "Tire Care Essentials | USTMA",
    "https://www.ustires.org/tire-care-safety/tire-care-essentials"
   ]
  ],
  "qs": [
   {
    "q": "A 2016 V60's tire pressure lamp flashes for about a minute after every start and then stays on. This most likely indicates:",
    "o": [
     "One tire is 25 percent below the placard pressure",
     "A fault in the tire pressure monitoring system itself",
     "The temporary spare is low",
     "The system is in the middle of a calibration drive"
    ],
    "a": 1,
    "why": "FMVSS 138 S4.4(c) and Volvo's manual both describe a malfunction as the low-pressure lamp flashing (60 to 90 seconds, about 1 minute per Volvo) and then staying lit, repeating at each start until repaired; a low tire gives a steady lamp.",
    "src": [
     "49 CFR 571.138 -- Standard No. 138; Tire pressure monitoring systems.",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.138"
    ]
   },
   {
    "q": "Technician A says that after correcting the pressures on a Volvo with the indirect Tire Monitor, the system is recalibrated from the MY CAR menu and finishes on its own while driving. Technician B says the indirect system measures pressure with sensors inside each wheel. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Volvo's manual says Tire Monitor works from the tires' rotational speed through the ABS sensors, not pressure sensors, and that calibration is started from MY CAR > Settings > Car settings > Tire monitoring and completes while driving.",
    "src": [
     "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "D59": {
  "body": [
   "A puncture is repairable only when it is in the tread area, no larger than 1/4 inch (6 mm) in diameter, and does not run into the shoulder or belt edge; shoulder and sidewall injuries are not repaired and the tire comes out of service.",
   "The tire is dismounted and inspected inside, including the inner liner; the repair fills the injury channel with a rubber stem or plug and seals the liner with a patch, often as a one-piece combination unit, and repairs may not overlap one another.",
   "Not acceptable: a plug alone, an outside-in repair, any repair made with the tire still on the wheel (Michelin calls an on-the-wheel plug-only repair unreliable and dangerous), and repairing a tire that already carries an improper repair, which is scrapped.",
   "A nail found in a tire is left in place and the car driven carefully to a shop, because a nail that has not fully penetrated may not have caused a puncture; a sidewall bulge is an internal failure and the tire is replaced immediately.",
   "Volvo's optional tire sealing kit is a temporary fix for tread holes only: the nail stays in, the tire is inflated to 22 to 44 psi within seven minutes (below 22 psi the hole is too large and the car is not driven), then driven about 2 miles (3 km) at no more than 50 mph (80 km/h) to spread the compound, kept under 120 miles (200 km) and 50 mph, and inspected by a technician who decides between permanent repair and replacement.",
   "Volvo warns the sealing compound can cause wrong readings or damage a direct TPMS sensor, and the empty compound bottle cannot be removed by the owner; a Volvo technician removes and disposes of it."
  ],
  "car": "If your V60 has the optional Volvo tire sealing kit, its 120-mile (200 km) and 50 mph (80 km/h) limits apply until a shop inspects the tire; Volvo says large holes or tears cannot be sealed and the hole must be in the tread, not the sidewall.",
  "src": [
   [
    "Tire Repair Basics | USTMA",
    "https://www.ustires.org/tire-care-safety/tire-repair-basics"
   ],
   [
    "Tread Problems | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/tread-problems"
   ],
   [
    "Handling Problems : Symptom Steering Problems | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/handling-problems/symptom-steering-problems"
   ],
   [
    "Flat and Damage Problems | Michelin USA",
    "https://www.michelinman.com/auto/auto-tips-and-advice/tire-damage/flat-and-damage-problems"
   ],
   [
    "V60 Owner's Manual MY16 (TP 20238, USA & Canada)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Which puncture is most likely repairable under USTMA's tire repair guidance?",
    "o": [
     "A 3/16-inch nail hole in the center of the tread",
     "A 1/4-inch cut in the sidewall",
     "A 3/8-inch hole in the tread",
     "A tread puncture that angles into the shoulder"
    ],
    "a": 0,
    "why": "USTMA limits repairs to the tread area, to injuries no larger than 1/4 inch (6 mm), and rules out anything extending into the shoulder or belt edge.",
    "src": [
     "Tire Repair Basics | USTMA",
     "https://www.ustires.org/tire-care-safety/tire-repair-basics"
    ]
   },
   {
    "q": "Technician A says a string plug pushed in from outside, with the tire left on the wheel, is an acceptable permanent repair for a small tread puncture. Technician B says the tire is dismounted, inspected inside, and repaired with a plug through the injury plus a patch on the inner liner. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "USTMA rules out plug-only, outside-in and on-the-wheel repairs and requires dismounting, a full inner-liner inspection, and a stem or plug plus a patch.",
    "src": [
     "Tire Repair Basics | USTMA",
     "https://www.ustires.org/tire-care-safety/tire-repair-basics"
    ]
   }
  ]
 },
 "E1": {
  "body": [
   "Brake complaint diagnosis starts by placing the driver's report into one symptom: low or spongy pedal, high pedal effort, pulling, grabbing, dragging, noise or vibration.",
   "Bendix lists air in the hydraulic system, low master cylinder fluid and contaminated fluid among the causes of a low or spongy pedal, and worn or glazed pads, frozen calipers and booster failure among the causes of high pedal effort.",
   "A pull to one side under braking points to contaminated or mismatched pads, a seized caliper or a collapsed brake hose; dragging brakes can come from a blocked master cylinder bypass port or a sticking wheel cylinder.",
   "A high-pitched squeal or grind usually means worn pads, often the metal wear tab touching the rotor; pulsation through the pedal sends the technician to the rotors first, then to uneven pad wear.",
   "Volvo notes that a pedal that travels farther than normal and needs more foot pressure means a longer stopping distance, and a warning light comes on for the fault."
  ],
  "car": "Volvo's manual says the V60 has two separate hydraulic brake circuits, so the car can still stop on one if the other fails. Water from rain, slush or a car wash can delay braking until light pedal applications dry the discs and pads.",
  "src": [
   [
    "Brake Problems | Bendix Brakes",
    "https://www.bendix.com.au/faqs/brake-problems"
   ],
   [
    "Spotting Brake System Failures | Bendix Brakes",
    "https://www.bendix.com.au/news-events/spotting-brake-system-failures"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A car pulls to one side only when the brakes are applied. Which is the most likely cause?",
    "o": [
     "Air in the hydraulic system",
     "A seized caliper",
     "Low fluid in the master cylinder",
     "A failed brake booster"
    ],
    "a": 1,
    "why": "Bendix lists a seized caliper and contaminated or mismatched pads as causes of brake pull. Air and low fluid give a low pedal, and booster failure gives high pedal effort.",
    "src": [
     "Brake Problems | Bendix Brakes",
     "https://www.bendix.com.au/faqs/brake-problems"
    ]
   },
   {
    "q": "A customer reports a spongy brake pedal. Technician A says air in the hydraulic system could cause it. Technician B says worn, glazed pads are the most likely cause. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Bendix links a low or spongy pedal to air in the system, low fluid or contaminated fluid. Worn or glazed pads are listed under high pedal effort, not a spongy pedal.",
    "src": [
     "Brake Problems | Bendix Brakes",
     "https://www.bendix.com.au/faqs/brake-problems"
    ]
   }
  ]
 },
 "E2": {
  "body": [
   "The master cylinder reservoir is checked for fluid level, fluid condition and signs of leakage at the reservoir, its cap and the master cylinder body.",
   "FMVSS 135 requires a separate reservoir compartment for each brake subsystem, so a leak from one compartment cannot drain the other, and the level must be checkable without opening the reservoir.",
   "The same standard requires a permanent label within 100 mm of the filler cap that begins 'WARNING: Clean filler cap before removing' and names the correct fluid type.",
   "Brembo says dark or cloudy fluid carries impurities and should be replaced; ATE recommends testing the fluid's boiling point and replacing it when the reading is below 180 °C.",
   "A low level can mean a leak, so the lines and fittings are inspected next; Cardone also says to check the master cylinder for leaking fluid before fitting a new brake booster."
  ],
  "car": "The V60's reservoir sits under a round cover at the rear of the engine compartment; Volvo says to check that the level is between MIN and MAX without removing the cap, and not to drive if it is below MIN. Volvo specifies DOT 4 fluid with a boiling point above 536 °F (280 °C).",
  "src": [
   [
    "49 CFR 571.135 -- Standard No. 135; Light vehicle brake systems.",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
   ],
   [
    "Which brake fluid do I need for my car?",
    "https://www.bremboparts.com/america/en/support/car/how-to-choose-the-right-product/which-is-the-right-brake-fluid-for-my-car-195105"
   ],
   [
    "Brake fluids from ATE – The safe solution for every brake system",
    "https://www.ate-brakes.com/media/2310/download_broschuere_bremsfluessigkeit_en.pdf"
   ],
   [
    "Spotting Brake System Failures | Bendix Brakes",
    "https://www.bendix.com.au/news-events/spotting-brake-system-failures"
   ],
   [
    "Power Brake Boosters (Cardone 931199-53)",
    "https://www.cardone.com/content/Products/931199-53%20Power%20Brake%20Boosters%20Digital%20English.pdf"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "On a 2016 V60, the brake fluid is below the MIN mark and a brake message is shown in the display. According to Volvo, what is the correct action?",
    "o": [
     "Top up to MAX and drive normally",
     "Do not drive; have the car towed and the brakes inspected",
     "Drive slowly to the nearest workshop",
     "Pump the pedal until the message clears"
    ],
    "a": 1,
    "why": "Volvo's manual says that if the level is below MIN or a brake message is shown, the car must not be driven and should be towed to a Volvo technician for inspection.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "A boiling-point tester reads 165 °C on a sample from the reservoir. Following ATE's guidance, what should be done?",
    "o": [
     "Nothing; the fluid is acceptable",
     "Replace the brake fluid",
     "Add fresh fluid on top to raise the boiling point",
     "Bleed only the front calipers"
    ],
    "a": 1,
    "why": "ATE recommends replacing brake fluid when the measured boiling point is below 180 °C.",
    "src": [
     "Brake fluids from ATE – The safe solution for every brake system",
     "https://www.ate-brakes.com/media/2310/download_broschuere_bremsfluessigkeit_en.pdf"
    ]
   }
  ]
 },
 "E3": {
  "body": [
   "Flexible hoses carry fluid from the fixed brake lines to the calipers; they must flex with the steering and suspension without swelling under pressure.",
   "Bendix lists cracks of any size, bubbles or bulges, leaks or stains, and corroded fittings as reasons to replace a hose; most vehicle makers set no replacement interval.",
   "Hoses are checked by eye and by feel, and a helper pumping the pedal shows whether a hose balloons under pressure.",
   "Lines and fittings are checked for leaks and damage; a collapsed hose can cause a pull to one side, and kinked or clogged lines and hoses can make the brakes grab.",
   "Under DOT rules and SAE J1401, a hose must hold 4,000 psi of water pressure for two minutes, and its end fitting must show no base-metal corrosion after 24 hours of salt spray."
  ],
  "car": null,
  "src": [
   [
    "Brake hoses are a small component with a big job says Bendix | Bendix Brakes",
    "https://www.bendix.com.au/news-events/brake-hoses-are-a-small-component-with-a-big-job-says-bendix"
   ],
   [
    "Spotting Brake System Failures | Bendix Brakes",
    "https://www.bendix.com.au/news-events/spotting-brake-system-failures"
   ],
   [
    "Brake Problems | Bendix Brakes",
    "https://www.bendix.com.au/faqs/brake-problems"
   ]
  ],
  "qs": [
   {
    "q": "While a helper pumps the brake pedal, a front brake hose visibly swells. What is the correct action?",
    "o": [
     "Replace the hose",
     "Bleed the brakes",
     "Tighten the hose fitting",
     "No action; hoses are meant to expand under pressure"
    ],
    "a": 0,
    "why": "Bendix says a hose should not change shape under braking pressure, and bubbles or other deformities mean it must be replaced.",
    "src": [
     "Brake hoses are a small component with a big job says Bendix | Bendix Brakes",
     "https://www.bendix.com.au/news-events/brake-hoses-are-a-small-component-with-a-big-job-says-bendix"
    ]
   },
   {
    "q": "Technician A says most vehicle makers set a fixed replacement interval for brake hoses. Technician B says corrosion on a hose end fitting is a reason to replace the hose. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Bendix says most makers have no set hose replacement schedule, and lists corroded fittings among the flaws that call for replacement.",
    "src": [
     "Brake hoses are a small component with a big job says Bendix | Bendix Brakes",
     "https://www.bendix.com.au/news-events/brake-hoses-are-a-small-component-with-a-big-job-says-bendix"
    ]
   }
  ]
 },
 "E4": {
  "body": [
   "FMVSS 135 requires a brake warning indicator that lights for low fluid in any reservoir compartment, a gross loss of fluid pressure, an electrical failure in the ABS, or an applied parking brake.",
   "The lamps are tested at key-on: each indicator must light as a function check when the ignition is turned on with the engine off, and must stay lit for as long as its fault exists.",
   "The standard calls for red on the main brake warning and yellow on the ABS warning, labelled 'Brake' and 'ABS' (or 'Antilock'/'Anti-lock').",
   "Volvo says that when the ABS lamp lights, the normal brakes still work; the check is to stop, switch off, restart, and have the car inspected if the lamp stays on.",
   "The ABS circuits are fused; the 2016 V60 engine-compartment fuse box has ABS pump (40 A), ABS valves (20 A) and ABS (5 A) fuses."
  ],
  "car": "On the 2016 V60 all warning symbols light in ignition mode II or at start and should go out once the engine runs, except the parking brake symbol. If the red brake and yellow ABS symbols light together, Volvo says brake force distribution may be at fault.",
  "src": [
   [
    "49 CFR 571.135 -- Standard No. 135; Light vehicle brake systems.",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Under FMVSS 135, the brake warning indicator must light for all of these conditions EXCEPT:",
    "o": [
     "Fluid in a reservoir compartment below the safe level",
     "An electrical failure in the antilock system",
     "Application of the parking brake",
     "Worn pads on a vehicle with no electrical lining-wear warning"
    ],
    "a": 3,
    "why": "FMVSS 135 requires the indicator for low reservoir fluid, ABS electrical failure and parking brake application; lining wear is covered only where the maker uses an electrical wear warning device.",
    "src": [
     "49 CFR 571.135 -- Standard No. 135; Light vehicle brake systems.",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
    ]
   },
   {
    "q": "On a 2016 V60, the red brake and yellow ABS symbols come on together. After a restart both stay lit, but the brake fluid level is normal. According to Volvo, what is correct?",
    "o": [
     "Do not drive; tow the car",
     "The car can be driven with great care to a Volvo workshop",
     "This is a normal self-test; ignore it",
     "Top up the fluid above MAX"
    ],
    "a": 1,
    "why": "Volvo's manual says that if the fluid level is normal but both symbols stay lit, the car can be driven with great care to an authorized Volvo workshop for a brake check.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "E5": {
  "body": [
   "The parking brake lamp tells the driver the parking brake is applied; FMVSS 135 requires the brake warning indicator to light whenever the parking brake is applied with the ignition on.",
   "The standard allows the parking brake indicator to be checked by applying the parking brake with the ignition on, and allows it to read 'Park' or 'Parking Brake'.",
   "The lamp test is to switch the ignition on, apply the parking brake and confirm the lamp lights, then release it and confirm the lamp goes out.",
   "FMVSS 135 also requires a friction parking brake that stays engaged by purely mechanical means.",
   "No sourced procedure for testing the switch or its wiring was found yet."
  ],
  "car": "The 2016 V60 has an electric parking brake: its symbol flashes while it applies and glows steadily once set, and a flashing symbol at any other time means a fault. Volvo lists the messages 'Park brake not fully released', 'Parking brake not applied' and 'Parking brake Service required', and notes the brake cannot be applied or released if the battery voltage is too low.",
  "src": [
   [
    "49 CFR 571.135 -- Standard No. 135; Light vehicle brake systems.",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "On a parked 2016 V60, the parking brake symbol is flashing although no one is applying the parking brake. What does this most likely mean?",
    "o": [
     "A fault in the parking brake system",
     "The parking brake is being applied normally",
     "The bulb check is running",
     "The brake fluid is due for replacement"
    ],
    "a": 0,
    "why": "Volvo's manual says the symbol flashes while the brake is being applied; a flashing symbol in any other situation means a fault, and the display message should be read.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Technician A says FMVSS 135 allows the parking brake indicator to be checked by applying the parking brake with the ignition on. Technician B says the standard allows a parking brake that is held engaged only by hydraulic pressure. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "FMVSS 135 lets the parking brake indicator be checked by applying the parking brake with the ignition on, and requires the parking brake to stay engaged by solely mechanical means.",
    "src": [
     "49 CFR 571.135 -- Standard No. 135; Light vehicle brake systems.",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
    ]
   }
  ]
 },
 "E6": {
  "body": [
   "Bleeding removes air from the hydraulic system; flushing replaces the old fluid with new fluid through the same bleeder valves.",
   "Bendix's procedure starts at the rear wheel farthest from the master cylinder: a hose goes on the bleeder valve, the valve is opened, and fluid is drawn through until the bubbles stop and clean, lighter fluid runs; the valve is then closed and the next wheel done.",
   "The reservoir level drops during the job and is topped up to the fill line between wheels.",
   "Pressure bleeders feed fluid in from the reservoir end; ATE's FB 5e offers 1.0 and 2.0 bar settings, which ATE says match leading carmakers' requirements, and uses a pulsing flow to help flush electronic brake systems.",
   "After all four wheels the pedal may have extra travel and the ABS lamp may light; Bendix says to pump the pedal until it is firm, cycle the ignition so the lamp goes out, then road test."
  ],
  "car": "Volvo's manual says brake fluid changes on the V60 should be done by a trained Volvo technician, lists the brake fluid volume as 0.63 US qts (0.6 liters), and says hard driving such as mountain use may call for more frequent changes. The change interval is in Volvo's Warranty and Service Records Information booklet and is unconfirmed here.",
  "src": [
   [
    "Bendix's tips for brake fluid change and bleeding using a brake bleeder kit | Bendix Brakes",
    "https://www.bendix.com.au/news-events/bendixs-tips-for-brake-fluid-change-and-bleeding-using-a-brake-bleeder-kit"
   ],
   [
    "Brake service equipment and tools WK 2019 (ATE)",
    "https://www.ate-brakes.com/media/3523/ate-wk2019_en.pdf"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Following Bendix's bleeding procedure with a bleeder kit, which wheel is bled first?",
    "o": [
     "The left front",
     "The rear wheel farthest from the master cylinder",
     "The wheel closest to the master cylinder",
     "Any wheel; the order does not matter"
    ],
    "a": 1,
    "why": "Bendix's procedure begins at the rear wheel farthest from the master cylinder and then works through the other wheels.",
    "src": [
     "Bendix's tips for brake fluid change and bleeding using a brake bleeder kit | Bendix Brakes",
     "https://www.bendix.com.au/news-events/bendixs-tips-for-brake-fluid-change-and-bleeding-using-a-brake-bleeder-kit"
    ]
   },
   {
    "q": "After all four wheels are bled, the pedal has extra travel and the ABS lamp is on. Technician A says to pump the pedal until it firms up, then cycle the ignition. Technician B says the ABS control unit must be replaced. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Bendix says extra pedal travel and an ABS lamp can follow bleeding; pumping the pedal firms it up, and the lamp should go out after the ignition is turned off and on.",
    "src": [
     "Bendix's tips for brake fluid change and bleeding using a brake bleeder kit | Bendix Brakes",
     "https://www.bendix.com.au/news-events/bendixs-tips-for-brake-fluid-change-and-bleeding-using-a-brake-bleeder-kit"
    ]
   }
  ]
 },
 "E7": {
  "body": [
   "FMVSS 116 sets minimum dry and wet boiling points: DOT 3 205 °C (401 °F) and 140 °C (284 °F); DOT 4 230 °C (446 °F) and 155 °C (311 °F); DOT 5 grade, which covers silicone DOT 5 and non-silicone DOT 5.1, 260 °C (500 °F) and 180 °C (356 °F).",
   "DOT 3, DOT 4 and DOT 5.1 are colorless to amber; silicone DOT 5 is purple; hydraulic system mineral oil is green and is not compatible with the rubber parts of brake systems built for DOT fluids.",
   "Glycol brake fluids are hygroscopic: they absorb water over time, the boiling point falls, and under hard braking vapor bubbles can form and the pedal can drop to the floor.",
   "Every container must warn to follow the vehicle maker's recommendations, keep the fluid clean and dry, store it only in its original tightly closed container, and never refill the container or use it for other liquids.",
   "Brembo warns that switching to a lower DOT grade than the vehicle maker specifies is dangerous, while moving from DOT 3 to DOT 4 is acceptable."
  ],
  "car": "Volvo specifies DOT 4 with a boiling point above 536 °F (280 °C) for the V60, well above the FMVSS 116 minimum of 230 °C (446 °F) for DOT 4, and says DOT 4 should never be mixed with any other type of brake fluid. Continental calls its ATE DOT 5.1 compatible with DOT 3 and DOT 4 but advises against mixing; for this car, Volvo's no-mixing rule applies.",
  "src": [
   [
    "49 CFR 571.116 -- Standard No. 116; Motor vehicle brake fluids.",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.116"
   ],
   [
    "Brake fluids from ATE – The safe solution for every brake system",
    "https://www.ate-brakes.com/media/2310/download_broschuere_bremsfluessigkeit_en.pdf"
   ],
   [
    "Which brake fluid do I need for my car?",
    "https://www.bremboparts.com/america/en/support/car/how-to-choose-the-right-product/which-is-the-right-brake-fluid-for-my-car-195105"
   ],
   [
    "Replacing brake fluid: What you should know",
    "https://www.continental-aftermarket.com/en-en/magazine/technology-products/replacing-brake-fluid-what-you-should-know"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A container of brake fluid is purple. It is most likely:",
    "o": [
     "DOT 3",
     "DOT 4",
     "DOT 5 silicone base",
     "DOT 5.1 non-silicone base"
    ],
    "a": 2,
    "why": "FMVSS 116 requires silicone-base DOT 5 fluid to be purple; DOT 3, DOT 4 and DOT 5.1 are colorless to amber.",
    "src": [
     "49 CFR 571.116 -- Standard No. 116; Motor vehicle brake fluids.",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.116"
    ]
   },
   {
    "q": "Technician A says DOT 4 must have a higher minimum wet boiling point than DOT 3. Technician B says brake fluid may be stored in any clean container that seals. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "FMVSS 116 sets the minimum wet boiling point at 155 °C for DOT 4 and 140 °C for DOT 3, and requires containers to warn that fluid be stored only in its original container.",
    "src": [
     "49 CFR 571.116 -- Standard No. 116; Motor vehicle brake fluids.",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.116"
    ]
   }
  ]
 },
 "E8": {
  "body": [
   "This task covers removing a brake drum, cleaning off the brake dust safely, checking the drum for damage and measuring its inside diameter to decide whether it can be reused, machined or must be replaced.",
   "OSHA's guidance says to assume every brake shoe, old or replacement, may contain asbestos, because worn non-asbestos shoes cannot be reliably told apart from asbestos ones; exposure must stay below 0.1 fiber per cubic centimeter averaged over 8 hours.",
   "OSHA's brake appendix allows a sealed negative-pressure enclosure with a HEPA vacuum, or low-pressure wet cleaning that gently floods the assembly over a catch basin and lets the solution run between the drum and backing plate before the drum comes off; shops doing no more than 5 brake jobs a week may instead mist the parts with water and wipe them with a cloth. Dry brushing is prohibited in the wet methods.",
   "Brembo's shoe instructions say to work on one wheel at a time, keeping the other side as an assembly reference, and not to press the brake pedal once the drum is off.",
   "A 1944 SAE guide on drum reconditioning measures with an inside micrometer at the open and closed edges, at right angles to each other and at points in between, which reveals out-of-round, bell-mouth and bulge; it treated 0.010 in of out-of-round, or any bell-mouth, as needing reconditioning.",
   "Dexter's instructions say the maximum machining diameter is usually stamped on the drum, and to inspect the drum and resurface or replace it as needed. Pro-Cut's lathe manual says a drum that still shows excessive runout once correctly mounted should not go back into service."
  ],
  "car": "Volvo's press specification lists brake disc diameters for the front (300 to 371 mm, by rim size) and the rear (302 mm), and the owner's manual refers to brake discs and pads, so this car has no drum brakes to service. Neither document uses the word drum, and the spec sheet is a European one dated Sept 2016.",
  "src": [
   [
    "Asbestos-Automotive Brake and Clutch Repair Work (OSHA SHIB 07-26-06)",
    "https://www.osha.gov/sites/default/files/publications/shib072606.pdf"
   ],
   [
    "1910.1001 App F - Work practices and engineering controls for automotive brake and clutch inspection, disassembly, repair and assembly - Mandatory | Occupational Safety and Health Administration",
    "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1001AppF"
   ],
   [
    "Instructions for replacing the brake shoes on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
   ],
   [
    "Reconditioning Brake Drums: Limits and Tolerances (SAE Maintenance Methods Coordinating Committee for the Office of Defense Transportation, 1944)",
    "https://govinfo.gov/content/pkg/GOVPUB-PR32_4900-609c61ff7d137460cc33ad7cbeb87637/html/GOVPUB-PR32_4900-609c61ff7d137460cc33ad7cbeb87637.htm"
   ],
   [
    "Installation Instructions for the Hydraulic Drum Brake Replacement Shoe Lining Kit, 10\" x 2-1/4\" or 12\" x 2\" (Dexter Axle 059-260-00)",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10165671-0001.pdf"
   ],
   [
    "Pro-Cut B17 Multi-Speed Bench Brake Lathe Technical Manual (50-4150)",
    "https://www.procutusa.com/pdf/50-4150.pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press material, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician in a shop that does about 20 brake jobs a week is about to pull a rear brake drum. Which cleaning method meets OSHA's asbestos rule?",
    "o": [
     "Blowing the dust out with a compressed-air gun in open air",
     "Dry brushing the backing plate before removing the shoes",
     "Low-pressure wet cleaning that floods the assembly over a catch basin",
     "Wiping the parts with a dry rag"
    ],
    "a": 2,
    "why": "OSHA's appendix requires the negative-pressure HEPA enclosure, low-pressure wet cleaning or a proven equivalent; the simple mist-and-wipe method is limited to shops doing 5 or fewer brake jobs a week, and dry brushing is prohibited.",
    "src": [
     "1910.1001 App F - Work practices and engineering controls for automotive brake and clutch inspection, disassembly, repair and assembly - Mandatory | Occupational Safety and Health Administration",
     "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1001AppF"
    ]
   },
   {
    "q": "A technician measures a brake drum with an inside micrometer and gets different readings at two points 90 degrees apart at the same depth. This most likely means the drum is:",
    "o": [
     "Out of round",
     "Exactly at its maximum diameter",
     "Bell-mouthed only at the closed edge",
     "Contaminated with brake fluid"
    ],
    "a": 0,
    "why": "Readings taken at right angles to each other are how out-of-round is found; the SAE guide also measures at the open and closed edges to find bell-mouth.",
    "src": [
     "Reconditioning Brake Drums: Limits and Tolerances (SAE Maintenance Methods Coordinating Committee for the Office of Defense Transportation, 1944)",
     "https://govinfo.gov/content/pkg/GOVPUB-PR32_4900-609c61ff7d137460cc33ad7cbeb87637/html/GOVPUB-PR32_4900-609c61ff7d137460cc33ad7cbeb87637.htm"
    ]
   }
  ]
 },
 "E9": {
  "body": [
   "Machining (turning) a drum on a brake lathe cuts a thin layer off the friction surface to remove scoring, out-of-round and other surface defects.",
   "Before cutting, check the drum's size and clean the mounting faces where the cones and clamps seat. Pro-Cut's lathe manual says the finished drum must never go past the vehicle maker's machine-to or maximum specification, because an over-machined drum is dangerous.",
   "When a spec book lists one figure as both the maximum machining and the discard diameter, Phoenix Systems says the trade stops 0.015 in short of it (a 9.040 in listing becomes 9.025 in), so the drum is not over the limit soon after it goes back in service.",
   "Pro-Cut's bench-lathe settings: cut no more than 0.015 in per side, always wrap the silencer band around the drum, and run small drums faster (180 RPM up to 12 in, 140 RPM for 12 to 14 in, 100 RPM for 14 to 19.5 in).",
   "Feed rate sets the finish. Pro-Cut cites about 100 micro-inch Ra as the upper roughness limit for many vehicles, reached at its coarsest feed with its own inserts, and about 45 micro-inch at its finest.",
   "Measure again after the cut and replace the drum if it is past the limit. Clean the friction surface before fitting, because machining leaves fine metal dust (Phoenix Systems)."
  ],
  "car": "Volvo's press specification lists brake disc diameters for the front (300 to 371 mm, by rim size) and the rear (302 mm), and the owner's manual refers to brake discs and pads, so this car has no drums to machine.",
  "src": [
   [
    "Pro-Cut B17 Multi-Speed Bench Brake Lathe Technical Manual (50-4150)",
    "https://www.procutusa.com/pdf/50-4150.pdf"
   ],
   [
    "Rotor & Drum Specification Issues",
    "https://phoenixsystems.co/blogs/brake-system-tips/rotor-drum-specification-issues"
   ],
   [
    "Steps to a Quality Drum Brake Job",
    "https://phoenixsystems.co/blogs/brake-system-tips/steps-to-a-quality-drum-brake-job"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press material, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A scored drum measures slightly under the maximum diameter stamped on it. Technician A says it can be machined as long as the finished size stays within the maker's specification. Technician B says the cut can go past the stamped figure if that is what it takes to get a smooth surface. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Pro-Cut's manual says metal removal must never exceed the vehicle maker's machine-to or maximum specification, and that driving on an over-machined drum is dangerous; a drum that cannot clean up within the limit is replaced.",
    "src": [
     "Pro-Cut B17 Multi-Speed Bench Brake Lathe Technical Manual (50-4150)",
     "https://www.procutusa.com/pdf/50-4150.pdf"
    ]
   },
   {
    "q": "When machining a passenger-car drum on a bench lathe, which of these is LEAST likely to be correct?",
    "o": [
     "Wrapping a silencer band around the drum",
     "Cleaning the faces where the cones and clamps contact the drum",
     "Taking a 0.050 in cut per side to finish in one pass",
     "Using a slower spindle speed for a larger drum"
    ],
    "a": 2,
    "why": "Pro-Cut gives 0.015 in per side as the maximum recommended cut for all drum sizes; the silencer band is required, mounting faces must be clean, and larger drums use slower speeds.",
    "src": [
     "Pro-Cut B17 Multi-Speed Bench Brake Lathe Technical Manual (50-4150)",
     "https://www.procutusa.com/pdf/50-4150.pdf"
    ]
   }
  ]
 },
 "E10": {
  "body": [
   "This task covers taking the shoes, return and hold-down springs, adjuster and other hardware off the backing plate, cleaning them and deciding what must be replaced.",
   "Work on one side at a time and keep the other side assembled as a reference (Brembo). Phoenix Systems lays the parts out in the order they came off, and Dexter's instructions say to note where the adjuster and springs sit before removal.",
   "Under OSHA's low-pressure wet method, the backing plate, shoes and shoe hardware are washed thoroughly before the old shoes come off; dry brushing is prohibited.",
   "Brembo says to replace any damaged brake part found during the job and any part contaminated with grease, oil or mineral-based cleaner, and to replace shoes on both wheels of an axle.",
   "Check the shoe lands, the raised pads on the backing plate the shoes slide on. Phoenix Systems says worn lands change where the shoe sits, and the backing plate must then be repaired or replaced.",
   "Dexter's kits use new hold-down nuts and washers, and its shoes are not interchangeable: the primary shoe, with the shorter lining, faces forward and the secondary shoe, with the longer lining, faces rearward."
  ],
  "car": "Volvo's press specification lists brake disc diameters for the front (300 to 371 mm, by rim size) and the rear (302 mm), and the owner's manual refers to brake discs and pads, so this car has no brake shoes or drum hardware.",
  "src": [
   [
    "Instructions for replacing the brake shoes on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
   ],
   [
    "Steps to a Quality Drum Brake Job",
    "https://phoenixsystems.co/blogs/brake-system-tips/steps-to-a-quality-drum-brake-job"
   ],
   [
    "Installation Instructions for the Hydraulic Drum Brake Replacement Shoe Lining Kit, 10\" x 2-1/4\" or 12\" x 2\" (Dexter Axle 059-260-00)",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10165671-0001.pdf"
   ],
   [
    "Installation Instructions: Shoe and Lining Kit for 12-1/4\" x 3-3/8\", 12-1/4\" x 4\" & 12-1/4\" x 5\" Hydraulic Brakes (Dexter Axle 059-101-00)",
    "https://dextergroup.com/user_area/content_media/raw/shoe-and-lining-kit-12-25-x-3-375-12-25-x-4-amp-12-25-x-5-hydraulic-brakes-(059-101-00).pdf"
   ],
   [
    "1910.1001 App F - Work practices and engineering controls for automotive brake and clutch inspection, disassembly, repair and assembly - Mandatory | Occupational Safety and Health Administration",
    "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1001AppF"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press material, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "During a rear drum inspection, the shoe linings on the left side are soaked with oil from a leaking axle seal. Which action is most likely correct?",
    "o": [
     "Clean the linings with brake cleaner and reuse them",
     "Replace the contaminated shoes, as a set across that axle",
     "Sand the linings and reinstall them",
     "Replace only the shoe with the most oil on it"
    ],
    "a": 1,
    "why": "Brembo's instructions say any part contaminated with grease, oil or mineral-based cleaner must be replaced, and shoes are replaced across the whole axle.",
    "src": [
     "Instructions for replacing the brake shoes on cars and light commercial vehicles",
     "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
    ]
   },
   {
    "q": "Before servicing drum brakes on both rear wheels, Technician A says to take both sides apart at once to save time. Technician B says to work on one side at a time and use the other side as a reference. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Brembo's shoe instructions say to remove one wheel at a time and keep the other as a reference for reassembly.",
    "src": [
     "Instructions for replacing the brake shoes on cars and light commercial vehicles",
     "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
    ]
   }
  ]
 },
 "E11": {
  "body": [
   "Drum brakes need a thin film of high-temperature lubricant wherever metal slides on metal, so the shoes can move on the backing plate and the adjuster can turn.",
   "Brembo says to use high-temperature-resistant grease only on the parts of the backing plate that touch the shoes, and never on the friction material or the inside of the drum.",
   "Dexter's instructions list the shoe rest pads on the backing plate (six on its brakes), the adjuster threads, and the shoe web areas under the hold-down washers.",
   "Phoenix Systems cleans the shoe lands first, then puts a light film of moly lubricant on every metal-to-metal contact point.",
   "For the adjuster screw, Dexter says to clean the threads with a wire brush, apply a light coat of high-temperature anti-seize and screw it fully in before fitting.",
   "Keep lubricant and dirty hands off the linings: Phoenix Systems washes hands or covers the linings with masking tape during fitting, and Brembo says any part contaminated with grease must be replaced."
  ],
  "car": "Volvo's press specification lists brake disc diameters for the front (300 to 371 mm, by rim size) and the rear (302 mm), and the owner's manual refers to brake discs and pads, so this car has no drum brake contact points to lubricate.",
  "src": [
   [
    "Instructions for replacing the brake shoes on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
   ],
   [
    "Installation Instructions: Shoe and Lining Kit for 12-1/4\" x 3-3/8\", 12-1/4\" x 4\" & 12-1/4\" x 5\" Hydraulic Brakes (Dexter Axle 059-101-00)",
    "https://dextergroup.com/user_area/content_media/raw/shoe-and-lining-kit-12-25-x-3-375-12-25-x-4-amp-12-25-x-5-hydraulic-brakes-(059-101-00).pdf"
   ],
   [
    "Installation Instructions for the Hydraulic Drum Brake Replacement Shoe Lining Kit, 10\" x 2-1/4\" or 12\" x 2\" (Dexter Axle 059-260-00)",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10165671-0001.pdf"
   ],
   [
    "Steps to a Quality Drum Brake Job",
    "https://phoenixsystems.co/blogs/brake-system-tips/steps-to-a-quality-drum-brake-job"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press material, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "During a drum brake job, all of these points may receive a light coat of high-temperature brake lubricant EXCEPT:",
    "o": [
     "The shoe contact pads on the backing plate",
     "The adjuster screw threads",
     "The friction surface inside the drum",
     "The shoe web areas under the hold-down washers"
    ],
    "a": 2,
    "why": "Brembo says grease goes only on the backing plate points that touch the shoes and must never go on the friction material or the inside of the drum, because it compromises braking.",
    "src": [
     "Instructions for replacing the brake shoes on cars and light commercial vehicles",
     "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
    ]
   },
   {
    "q": "Technician A says the adjuster threads should be cleaned and given a light coat of high-temperature anti-seize. Technician B says a little lubricant on the lining surface helps stop squeal. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Dexter's instructions call for wire-brushing the adjuster threads and applying a light coat of high-temperature anti-seize, and say to keep grease off the linings.",
    "src": [
     "Installation Instructions for the Hydraulic Drum Brake Replacement Shoe Lining Kit, 10\" x 2-1/4\" or 12\" x 2\" (Dexter Axle 059-260-00)",
     "https://static.nhtsa.gov/odi/tsbs/2019/MC-10165671-0001.pdf"
    ]
   }
  ]
 },
 "E12": {
  "body": [
   "The wheel cylinder sits at the top of the backing plate; pedal pressure pushes its pistons outward, which forces the shoes against the drum (Wagner).",
   "To check for leaks, pull back each dust boot, or pry press-on boots down from the push rod with a dull pick. Phoenix Systems says a light sheen on the bore and piston is normal; fluid pooled at the bottom of the bore, or dripping out when the boot is pulled back, means the cylinder is replaced, and replacing both sides is the accepted practice.",
   "Corrosion inside a wheel cylinder can let fluid leak, which lowers hydraulic pressure and gives a soft or low pedal (Wagner). Phoenix Systems adds that fluid under the boots by itself does not lower the pedal, because the cup seals leak only on release, so a low pedal needs its own diagnosis.",
   "To check operation, push each piston in a short way and compare the effort; a piston that will not move or needs much more force needs investigating. Pushing too far can damage the seal (Phoenix Systems).",
   "Hydraulic pressure must be zero before the drum comes off, and the pedal must not be pressed with the drum removed, or the pistons can be forced out (Dexter, Brembo). Brake fluid is corrosive, and a new cylinder means bleeding the brake circuit (Brembo)."
  ],
  "car": "Volvo's press specification lists brake disc diameters for the front (300 to 371 mm, by rim size) and the rear (302 mm), and the owner's manual refers to brake discs and pads, so this car has calipers rather than wheel cylinders.",
  "src": [
   [
    "Causes of Spongy Brakes | Wagner Brake",
    "http://www.wagnerbrake.com/technical/technical-tips/why-are-my-brakes-spongy.html"
   ],
   [
    "Wheel Cylinder Inspection Tips",
    "https://phoenixsystems.co/blogs/brake-system-tips/wheel-cylinder-inspection-tips"
   ],
   [
    "Installation Instructions for the Hydraulic Drum Brake Replacement Shoe Lining Kit, 10\" x 2-1/4\" or 12\" x 2\" (Dexter Axle 059-260-00)",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10165671-0001.pdf"
   ],
   [
    "Instructions for replacing the brake shoes on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press material, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician pulls back a wheel cylinder dust boot and finds a slight sheen of fluid on the piston, with no fluid collected in the bore. What is the most likely conclusion?",
    "o": [
     "This is normal and does not by itself call for replacement",
     "The wheel cylinder must be replaced",
     "The master cylinder has failed",
     "The brake fluid is contaminated with oil"
    ],
    "a": 0,
    "why": "Phoenix Systems says some wetness and a sheen on the bore and piston are normal; replacement is called for when fluid collects in the bottom of the bore or drips out with the boot pulled back.",
    "src": [
     "Wheel Cylinder Inspection Tips",
     "https://phoenixsystems.co/blogs/brake-system-tips/wheel-cylinder-inspection-tips"
    ]
   },
   {
    "q": "A car with rear drums has fluid under both wheel cylinder boots and a low brake pedal. Technician A says new wheel cylinders will cure the low pedal. Technician B says the cylinders need replacing for the leak, but the low pedal needs its own diagnosis. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Phoenix Systems explains that wheel cylinder cups leak only when the pedal is released and let no air in, so fluid under the boots does not cause a low pedal and replacing the cylinders will not fix one.",
    "src": [
     "Wheel Cylinder Inspection Tips",
     "https://phoenixsystems.co/blogs/brake-system-tips/wheel-cylinder-inspection-tips"
    ]
   }
  ]
 },
 "E13": {
  "body": [
   "Installation puts the shoes, springs, adjuster, parking brake linkage and hold-downs back on the backing plate in their original positions.",
   "Brembo's order of work: fit the wheel cylinder, grease the backing plate contact points, hook the parking brake cable to the shoe lever, seat the shoe tips on the wheel cylinder and then the lower ends on the lower stop, refit the springs, and centre the shoes on the backing plate.",
   "Brembo says not to interfere with the automatic adjuster so it keeps working; FMVSS 135 requires light-vehicle service brakes to make up for wear by automatic adjustment.",
   "Dexter's instructions turn the adjuster screw in to shrink the shoe diameter so the drum will slide on. Phoenix Systems keeps the linings clean by washing hands first or covering them with masking tape.",
   "Before refitting the drum, apply the parking brake lightly to check that the levers and mechanisms move, then return everything to rest (Brembo). Clean the drum's friction surface first: machined drums carry metal dust and new ones a rust-preventive coating (Phoenix Systems)."
  ],
  "car": "Volvo's press specification lists brake disc diameters for the front (300 to 371 mm, by rim size) and the rear (302 mm), and the owner's manual refers to brake discs and pads, so this car has no brake shoes to install.",
  "src": [
   [
    "Instructions for replacing the brake shoes on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
   ],
   [
    "Instructions for replacing brake shoe kits",
    "https://www.bremboparts.com/europe/en/support/car/car-fitting/instructions-for-replacing-brake-shoe-kits-280499"
   ],
   [
    "49 CFR 571.135 - Standard No. 135; Light vehicle brake systems",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
   ],
   [
    "Installation Instructions: Shoe and Lining Kit for 12-1/4\" x 3-3/8\", 12-1/4\" x 4\" & 12-1/4\" x 5\" Hydraulic Brakes (Dexter Axle 059-101-00)",
    "https://dextergroup.com/user_area/content_media/raw/shoe-and-lining-kit-12-25-x-3-375-12-25-x-4-amp-12-25-x-5-hydraulic-brakes-(059-101-00).pdf"
   ],
   [
    "Steps to a Quality Drum Brake Job",
    "https://phoenixsystems.co/blogs/brake-system-tips/steps-to-a-quality-drum-brake-job"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press material, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "While reassembling a drum brake, which step is LEAST likely to be correct?",
    "o": [
     "Centring the shoes on the backing plate",
     "Hooking the parking brake cable to the shoe lever before seating the shoes",
     "Disabling the automatic adjuster so it cannot over-adjust",
     "Checking the parking brake levers move before refitting the drum"
    ],
    "a": 2,
    "why": "Brembo says the automatic adjustment devices must not be tampered with so they keep working, and lists centring the shoes, hooking up the cable and a light parking brake check as normal steps.",
    "src": [
     "Instructions for replacing the brake shoes on cars and light commercial vehicles",
     "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
    ]
   },
   {
    "q": "After new shoes are installed, the drum will not slide over them. What is the most likely fix?",
    "o": [
     "Turn the adjuster screw to shrink the shoe diameter",
     "Machine the drum oversize",
     "Leave out one return spring",
     "Press the brake pedal to pull the shoes in"
    ],
    "a": 0,
    "why": "Dexter's instructions turn the adjuster screw to shrink the shoe diameter so the drum fits over the shoes.",
    "src": [
     "Installation Instructions: Shoe and Lining Kit for 12-1/4\" x 3-3/8\", 12-1/4\" x 4\" & 12-1/4\" x 5\" Hydraulic Brakes (Dexter Axle 059-101-00)",
     "https://dextergroup.com/user_area/content_media/raw/shoe-and-lining-kit-12-25-x-3-375-12-25-x-4-amp-12-25-x-5-hydraulic-brakes-(059-101-00).pdf"
    ]
   }
  ]
 },
 "E14": {
  "body": [
   "Shoe adjustment sets the gap between the linings and the drum, and the parking brake is set to match once the shoes are adjusted.",
   "FMVSS 135 requires light-vehicle service brakes to make up for wear automatically. Brembo says to set the automatic adjuster after refitting the drum by pressing the brake pedal several times, then adjust the hand brake.",
   "Dexter's method for manual adjusters: turn the adjuster out until the linings drag hard as the drum turns, then back it off until the drum turns freely with slight lining drag, and give every brake the same clearance.",
   "Wagner notes that on some designs applying the parking brake makes the shoes adjust themselves, and that a pedal which improves when pumped on a car with rear drums can mean the rear shoes are out of adjustment.",
   "On duo-servo brakes with the adjuster at the bottom, Phoenix Systems confirms the parking brake is fully released by looking for a small gap, about 1/8 in, between the parking brake strut rod and the primary shoe."
  ],
  "car": "Volvo's press specification lists brake disc diameters for the front (300 to 371 mm, by rim size) and the rear (302 mm), and the owner's manual describes an electric parking brake, so there are no drum shoes or parking brake shoes to adjust on this car.",
  "src": [
   [
    "49 CFR 571.135 - Standard No. 135; Light vehicle brake systems",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
   ],
   [
    "Instructions for replacing the brake shoes on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
   ],
   [
    "Instructions for replacing brake shoe kits",
    "https://www.bremboparts.com/europe/en/support/car/car-fitting/instructions-for-replacing-brake-shoe-kits-280499"
   ],
   [
    "Installation Instructions: Shoe and Lining Kit for 12-1/4\" x 3-3/8\", 12-1/4\" x 4\" & 12-1/4\" x 5\" Hydraulic Brakes (Dexter Axle 059-101-00)",
    "https://dextergroup.com/user_area/content_media/raw/shoe-and-lining-kit-12-25-x-3-375-12-25-x-4-amp-12-25-x-5-hydraulic-brakes-(059-101-00).pdf"
   ],
   [
    "Installation Instructions for the Hydraulic Drum Brake Replacement Shoe Lining Kit, 10\" x 2-1/4\" or 12\" x 2\" (Dexter Axle 059-260-00)",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10165671-0001.pdf"
   ],
   [
    "Causes of Spongy Brakes | Wagner Brake",
    "http://www.wagnerbrake.com/technical/technical-tips/why-are-my-brakes-spongy.html"
   ],
   [
    "Steps to a Quality Drum Brake Job",
    "https://phoenixsystems.co/blogs/brake-system-tips/steps-to-a-quality-drum-brake-job"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press material, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "After relining drum brakes that have manual adjusters, how should the shoes be set?",
    "o": [
     "Expanded until the drum locks, and left there",
     "Expanded to a heavy drag, then backed off until the drum turns freely with slight drag",
     "Fully retracted so the linings never touch the drum",
     "Set tight on one side and loose on the other to suit road crown"
    ],
    "a": 1,
    "why": "Dexter's instructions turn the adjuster out until the linings drag hard, then back it off so the drum turns freely with slight lining drag, with the same clearance at every brake.",
    "src": [
     "Installation Instructions: Shoe and Lining Kit for 12-1/4\" x 3-3/8\", 12-1/4\" x 4\" & 12-1/4\" x 5\" Hydraulic Brakes (Dexter Axle 059-101-00)",
     "https://dextergroup.com/user_area/content_media/raw/shoe-and-lining-kit-12-25-x-3-375-12-25-x-4-amp-12-25-x-5-hydraulic-brakes-(059-101-00).pdf"
    ]
   },
   {
    "q": "A car with rear drum brakes has a brake pedal that rises when pumped. Technician A says the rear shoes may be out of adjustment. Technician B says the parking brake never plays a part in shoe adjustment. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Wagner says a pedal that improves with pumping on a rear-drum car can mean the rear shoes are out of adjustment, and that on some designs applying the parking brake adjusts the shoes automatically.",
    "src": [
     "Causes of Spongy Brakes | Wagner Brake",
     "http://www.wagnerbrake.com/technical/technical-tips/why-are-my-brakes-spongy.html"
    ]
   }
  ]
 },
 "E15": {
  "body": [
   "This task checks that the parking brake applies, holds and fully releases, and that its cable and levers move freely and are not worn or damaged.",
   "Brembo says to inspect the parking brake cable while it is unhooked and replace it if it is worn or damaged, and after reassembly to apply the parking brake lightly to confirm all levers and mechanisms work before returning them to rest.",
   "Brembo's kit instructions order the final work as refit the drum, press the brake pedal repeatedly to set the shoes, then adjust the hand brake.",
   "The parking brake must be fully released before shoe work; on duo-servo brakes Phoenix Systems looks for about 1/8 in of clearance between the strut rod and the primary shoe.",
   "The federal standard for new light vehicles (FMVSS 135, S7.12) requires the parking brake to hold the vehicle, loaded to its GVWR, on a 20% grade for 5 minutes facing both up and down, with no more than 400 N (89.9 lb) on a hand control or 500 N (112.4 lb) on a foot control."
  ],
  "car": "The owner's manual describes an electric parking brake applied by a control and an electric motor, with separate 30 A fuses for the left and right sides in the cargo-area fuse box; it cannot be applied or released if battery voltage is too low, and the manual gives no cable adjustment. For a \"Park brake not fully released\" or \"Parking brake Service required\" message, Volvo says to apply and release it several times and contact a Volvo workshop if the fault remains.",
  "src": [
   [
    "Instructions for replacing the brake shoes on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
   ],
   [
    "Instructions for replacing brake shoe kits",
    "https://www.bremboparts.com/europe/en/support/car/car-fitting/instructions-for-replacing-brake-shoe-kits-280499"
   ],
   [
    "Steps to a Quality Drum Brake Job",
    "https://phoenixsystems.co/blogs/brake-system-tips/steps-to-a-quality-drum-brake-job"
   ],
   [
    "49 CFR 571.135 - Standard No. 135; Light vehicle brake systems",
    "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Under FMVSS 135, a new light vehicle loaded to its GVWR must be held by its parking brake for 5 minutes on what grade, facing both directions?",
    "o": [
     "10%",
     "15%",
     "20%",
     "30%"
    ],
    "a": 2,
    "why": "FMVSS 135 S7.12 tests the parking brake on a 20% grade, with the vehicle held stationary for 5 minutes facing uphill and downhill.",
    "src": [
     "49 CFR 571.135 - Standard No. 135; Light vehicle brake systems",
     "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.135"
    ]
   },
   {
    "q": "During a drum brake job that includes the parking brake, which step is LEAST likely to be correct?",
    "o": [
     "Inspecting the cable while it is unhooked and replacing it if worn",
     "Applying the parking brake lightly after assembly to check the levers move",
     "Adjusting the parking brake before the drum is refitted and the shoes are set",
     "Confirming the parking brake is fully released before working on the shoes"
    ],
    "a": 2,
    "why": "Brembo's kit instructions refit the drum and press the pedal repeatedly to set the shoes before the hand brake is adjusted.",
    "src": [
     "Instructions for replacing brake shoe kits",
     "https://www.bremboparts.com/europe/en/support/car/car-fitting/instructions-for-replacing-brake-shoe-kits-280499"
    ]
   }
  ]
 },
 "E16": {
  "body": [
   "The last steps refit the drum and wheel, tighten the wheel fasteners to the maker's torque in a crosswise pattern, set and bleed the brakes, and check them before driving.",
   "Brembo says to refit the drum, press the brake pedal several times to set the automatic adjuster, and bleed the brake circuit when the hydraulics were opened, such as for a new wheel cylinder.",
   "Volvo's wheel procedure: clean the contact faces on the wheel and hub, fit the nuts hand-tight, snug them crosswise, then lower the car and tighten them crosswise to 103 lb-ft (140 Nm).",
   "Dexter's instructions for its trailer drum brakes burnish new shoes with 20 to 30 stops from 40 mph down to 20 mph, letting the brakes cool between stops."
  ],
  "car": "Volvo's owner's manual gives 103 ft. lbs. (140 Nm) for the wheel nuts, tightened crosswise after the car is lowered to the ground. Volvo's press specification lists brake disc diameters front and rear, so there is no drum to refit on this car.",
  "src": [
   [
    "Instructions for replacing the brake shoes on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
   ],
   [
    "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Installation Instructions: Shoe and Lining Kit for 12-1/4\" x 3-3/8\", 12-1/4\" x 4\" & 12-1/4\" x 5\" Hydraulic Brakes (Dexter Axle 059-101-00)",
    "https://dextergroup.com/user_area/content_media/raw/shoe-and-lining-kit-12-25-x-3-375-12-25-x-4-amp-12-25-x-5-hydraulic-brakes-(059-101-00).pdf"
   ],
   [
    "Volvo V60 specifications (Volvo Cars press material, Sept 2016)",
    "https://mb.cision.com/Public/23609/4188195/aa2ab97f7dbcaad0.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician refits a wheel on a 2016 Volvo V60. Which procedure matches Volvo's owner's manual?",
    "o": [
     "Tighten each nut fully to 103 lb-ft in a circle while the wheel is still in the air",
     "Snug the nuts crosswise, lower the car, then tighten them crosswise to 103 lb-ft (140 Nm)",
     "Run the nuts on with an impact wrench at its highest setting",
     "Tighten to 140 lb-ft crosswise with the car on the ground"
    ],
    "a": 1,
    "why": "The manual says to fit the nuts hand-tight, snug them crosswise, lower the car and then tighten them crosswise to 103 ft. lbs. (140 Nm).",
    "src": [
     "Volvo V60 Owner's Manual, model year 2016, US web edition (TP 20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "After fitting new shoes and a new wheel cylinder, Technician A says the brake circuit must be bled. Technician B says the brake pedal should be pressed several times after the drum is refitted to set the automatic adjuster. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Brembo's instructions say to refit the drum, set the automatic adjuster by operating the brake pedal several times, and then bleed the brake fluid circuit.",
    "src": [
     "Instructions for replacing the brake shoes on cars and light commercial vehicles",
     "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_BrakeShoe"
    ]
   }
  ]
 },
 "E17": {
  "body": [
   "Some rear calipers have the parking brake built in, so the piston cannot just be pushed straight back the way a plain hydraulic piston is.",
   "On calipers with a mechanical parking brake and clearance adjuster, Brembo returns the piston by turning it or by using an adjustment screw, depending on the caliper type.",
   "For electric parking brake calipers, Brembo's instructions connect a diagnostic tool and enter maintenance mode as the vehicle maker specifies; after an electrical failure, the actuator is removed and the piston pulled back by turning its Torx screw clockwise.",
   "ZF warns not to press an electric parking brake piston back while rotating it, because that damages the spindle, and says the notches on the piston have no function.",
   "Pushing any piston back sends fluid up into the reservoir, so the cap is opened and the level watched to stop an overflow that can damage paint."
  ],
  "car": "Volvo says the V60's rear brake linings must be replaced at a workshop because of the electric parking brake's design, and recommends an authorized Volvo workshop. The owner's manual adds that the parking brake can be neither applied nor released if battery voltage is too low.",
  "src": [
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "Instructions for replacing brake rotors and pads: Greenance Kit",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_EvKit"
   ],
   [
    "Instructions for replacing the brake calipers on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-calipers-on-cars-and-light-commercial-vehicles-280504"
   ],
   [
    "The best electric parking brake",
    "https://aftermarket.zf.com/en/aftermarket-portal/whats-new/expert-blog/inbrief-trw-epb-actuators/"
   ],
   [
    "Instructions for replacing the brake caliper",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-caliper-280503"
   ],
   [
    "V60 Parking brake | Volvo Support AU",
    "https://www.volvocars.com/au/support/car/v60/14w20/article/063c7e8bf78eea4dc0a801e800a131f7/"
   ],
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician is retracting the piston of a rear caliper fitted with an electric parking brake actuator. Which action is MOST likely to damage the actuator spindle?",
    "o": [
     "Entering the maintenance mode with a diagnostic tool first",
     "Pressing the piston back while rotating it",
     "Opening the reservoir cap before retracting",
     "Supporting the caliper so the hose is not stretched"
    ],
    "a": 1,
    "why": "ZF warns that pressing an electric parking brake piston back while rotating it damages the spindle.",
    "src": [
     "The best electric parking brake",
     "https://aftermarket.zf.com/en/aftermarket-portal/whats-new/expert-blog/inbrief-trw-epb-actuators/"
    ]
   },
   {
    "q": "A rear caliper has a mechanical parking brake with an automatic clearance adjuster. How is its piston MOST likely returned before fitting new pads?",
    "o": [
     "By turning the piston or using the adjustment screw, as the caliper type requires",
     "By opening the bleeder and pumping the brake pedal",
     "By applying the parking brake with the pads removed",
     "By pulling the piston out and refitting it deeper"
    ],
    "a": 0,
    "why": "Brembo's pad instructions say that on calipers with a mechanical parking brake adjustment feature, the piston is returned by turning it or with an adjustment screw, depending on the type.",
    "src": [
     "How to replace brake pad. Brake pad assembly instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
    ]
   }
  ]
 },
 "E18": {
  "body": [
   "Before the caliper comes off, the reservoir cap is opened and the fluid level checked, because pushing the pistons back raises the level.",
   "For pad or rotor work the caliper's fluid hose stays connected, and the caliper is supported from the chassis so the hose is not stretched, kinked or clamped.",
   "When the caliper itself is being replaced, Brembo puts a spacer between the seat and the brake pedal to hold the hydraulic circuit closed, loosens the supply line, removes the fastening screws and keeps the detached line raised to limit leakage.",
   "Inspection covers the caliper and its sliding parts for wear; a caliper showing fluid contamination or damage is replaced.",
   "Brake fluid irritates skin and eyes and damages paint, so spills are wiped up at once and cleaned with water."
  ],
  "car": "Volvo's manual says that if the fluid is below the MIN mark or a brake system message shows, the V60 must not be driven and should be towed to a Volvo technician for a brake inspection.",
  "src": [
   [
    "Instructions for replacing the brake caliper",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-caliper-280503"
   ],
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "How to replace brake rotors - Brembo Instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
   ],
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Only the pads are being replaced. Technician A says the caliper is unbolted and hung from the chassis with the fluid hose still connected. Technician B says the fluid hose is disconnected so the caliper can be set on the bench. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Brembo's pad instructions say the caliper fluid hose must not be disconnected and the caliper must be supported so the hose is not stretched, kinked or clamped.",
    "src": [
     "How to replace brake pad. Brake pad assembly instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
    ]
   },
   {
    "q": "With the pads removed, a caliper body is found wet with brake fluid. What is the MOST likely correct action?",
    "o": [
     "Clean it and refit it with new pads",
     "Replace the caliper",
     "Top up the reservoir and road test",
     "Grease the piston boot"
    ],
    "a": 1,
    "why": "Brembo says a caliper showing brake fluid contamination or damage is to be replaced.",
    "src": [
     "How to replace brake pad. Brake pad assembly instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
    ]
   }
  ]
 },
 "E19": {
  "body": [
   "The pad seat, bracket, caliper body and guides are cleaned with a cleaner that contains no mineral oil, using a damp cloth; compressed air and hard brushes are not used.",
   "Cracked or damaged dust boots are replaced, and so are corroded guide bolts.",
   "On a floating caliper the pins and guide bushes must slide smoothly; damaged rubber parts are replaced.",
   "Slide guides get a light coat of the grease the vehicle or caliper maker specifies; Brembo's bracket kit greases the inside of the boots, the bushes and their seats, and grease must never reach the braking surfaces.",
   "Petrol and similar solvents are kept off the boots because they damage them.",
   "Sticking caliper sliding parts are one of the causes Brembo names for brake noise and vibration."
  ],
  "car": null,
  "src": [
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "How to replace brake rotors - Brembo Instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
   ],
   [
    "Instructions for replacing the caliper bracket on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-caliper-bracket-on-cars-and-light-commercial-vehicles-280505"
   ],
   [
    "Noises and vibrations - Maintenance",
    "https://www.bremboparts.com/america/en/support/car/maintenance/noises-and-vibrations-113941"
   ]
  ],
  "qs": [
   {
    "q": "During a pad job, one guide bolt of a floating caliper is found corroded. What is the MOST likely correct action?",
    "o": [
     "Replace the guide bolt",
     "Wire-brush it and refit it dry",
     "Coat it with engine oil",
     "Leave it, since only the pads are being replaced"
    ],
    "a": 0,
    "why": "Brembo's pad instructions say corroded guide bolts are replaced.",
    "src": [
     "How to replace brake pad. Brake pad assembly instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
    ]
   },
   {
    "q": "All of the following are acceptable when cleaning a caliper bracket and guides EXCEPT:",
    "o": [
     "Wiping with a damp cloth",
     "Using a cleaner without mineral oil",
     "Blowing the dust off with compressed air",
     "Replacing a cracked dust boot"
    ],
    "a": 2,
    "why": "Brembo says brake parts are not cleaned with compressed air or hard brushes; a damp cloth and a non-mineral-oil cleaner are used instead.",
    "src": [
     "How to replace brake pad. Brake pad assembly instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
    ]
   }
  ]
 },
 "E20": {
  "body": [
   "The position of every part is noted before removal, and one side of the axle is done at a time so the other side serves as a reference.",
   "Pad springs are released under control; Brembo fits new pad springs at every pad change and replaces worn shims, and its noise guidance says old anti-noise shims should not be reused.",
   "Brembo's fitting instructions replace all pads on the axle when friction material is under 2 mm or the wear indicator has come on; its owner article gives new pads as about 10-12 mm and calls for replacement below 3 mm.",
   "Uneven wear points to damaged discs, incorrect assembly or a caliper malfunction, and the color and surface of removed pads and rotors can reveal caliper, pad or bearing problems.",
   "Pads touched by grease or oil are replaced, always as an axle set."
  ],
  "car": "Volvo's manual says pad condition is checked by raising the V60, removing the wheel and looking at the pads, after letting hot parts cool. Volvo also says the rear linings must be replaced at a workshop because of the electric parking brake.",
  "src": [
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "Noises and vibrations - Maintenance",
    "https://www.bremboparts.com/america/en/support/car/maintenance/noises-and-vibrations-113941"
   ],
   [
    "Worn brake pads? Solutions and remedies",
    "https://www.bremboparts.com/america/en/support/car/maintenance/how-can-i-tell-if-my-brake-pads-are-worn-335458"
   ],
   [
    "When to replace disc brake rotors. Car repair and maintenance",
    "https://www.bremboparts.com/america/en/support/maintenance/indications-and-bedding-in-90374"
   ],
   [
    "Instructions for replacing brake rotors and pads: Greenance Kit",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_EvKit"
   ],
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "V60 Parking brake | Volvo Support AU",
    "https://www.volvocars.com/au/support/car/v60/14w20/article/063c7e8bf78eea4dc0a801e800a131f7/"
   ]
  ],
  "qs": [
   {
    "q": "On one front wheel the inner pad is worn far more than the outer pad. Which is the MOST likely cause?",
    "o": [
     "A caliper malfunction",
     "Brake fluid that is due for replacement",
     "Wheel bolts tightened in a star pattern",
     "DOT 4 fluid in the reservoir"
    ],
    "a": 0,
    "why": "Brembo lists a caliper malfunction, along with damaged discs and incorrect assembly, as a cause of uneven pad wear.",
    "src": [
     "Worn brake pads? Solutions and remedies",
     "https://www.bremboparts.com/america/en/support/car/maintenance/how-can-i-tell-if-my-brake-pads-are-worn-335458"
    ]
   },
   {
    "q": "One front pad has 1.5 mm of friction material left; the other three front pads have more. Technician A says only that pad needs replacing. Technician B says all pads on the front axle are replaced. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Brembo replaces all pads on the axle when friction material is under 2 mm, and says pads are always replaced across the axle.",
    "src": [
     "How to replace brake pad. Brake pad assembly instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
    ]
   }
  ]
 },
 "E21": {
  "body": [
   "Caliper inspection covers the pistons, seals, dust boots and sliding parts for damage, corrosion and free movement.",
   "A caliper showing fluid contamination or damage is replaced, and parts fixed to the piston are not taken apart; Brembo leaves their repair to an authorized workshop.",
   "Caliper parts are cleaned with agents free of mineral oil, solvents that attack rubber are avoided, and sharp tools are never used to fit rubber parts.",
   "A replacement caliper is bolted on to the vehicle maker's torque, the line reconnected, and the system bled; Brembo's torque table is a reference only.",
   "ZF recommends replacing calipers in pairs, replacing an electric parking brake actuator alone only once the caliper is confirmed sound, and calibrating the parking brake after either job."
  ],
  "car": "Volvo's manual says a \"Parking brake Service required\" message means a fault: try applying and releasing, and contact a Volvo workshop if it remains. Volvo also routes rear lining replacement on the V60 to a workshop.",
  "src": [
   [
    "Noises and vibrations - Maintenance",
    "https://www.bremboparts.com/america/en/support/car/maintenance/noises-and-vibrations-113941"
   ],
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "Instructions for replacing brake rotors and pads: Greenance Kit",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_EvKit"
   ],
   [
    "Instructions for replacing the brake caliper",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-caliper-280503"
   ],
   [
    "The best electric parking brake",
    "https://aftermarket.zf.com/en/aftermarket-portal/whats-new/expert-blog/inbrief-trw-epb-actuators/"
   ],
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "V60 Parking brake | Volvo Support AU",
    "https://www.volvocars.com/au/support/car/v60/14w20/article/063c7e8bf78eea4dc0a801e800a131f7/"
   ]
  ],
  "qs": [
   {
    "q": "A rear caliper with an electric parking brake actuator has just been replaced. What is MOST likely required before the job is finished?",
    "o": [
     "Calibrating the parking brake system",
     "Replacing the brake master cylinder",
     "Adjusting a parking brake cable",
     "Removing the actuator from the new caliper"
    ],
    "a": 0,
    "why": "ZF states that the parking brake system must be calibrated after electric parking brake calipers or actuators are replaced.",
    "src": [
     "The best electric parking brake",
     "https://aftermarket.zf.com/en/aftermarket-portal/whats-new/expert-blog/inbrief-trw-epb-actuators/"
    ]
   },
   {
    "q": "Which cleaner is MOST appropriate for a caliper body and its guides?",
    "o": [
     "Petrol",
     "A cleaning agent containing no mineral oil",
     "Engine oil",
     "Any mineral-based solvent"
    ],
    "a": 1,
    "why": "Brembo specifies cleaning the caliper body and guides with non-mineral-oil cleaning agents, since mineral oil must never reach the friction material.",
    "src": [
     "Instructions for replacing brake rotors and pads: Greenance Kit",
     "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_EvKit"
    ]
   }
  ]
 },
 "E22": {
  "body": [
   "Rotor thickness is measured with a gauge at four or more points, and the lowest reading is compared with the MIN TH value stamped on the disc in millimetres.",
   "A disc under MIN TH is replaced, on both sides of the axle; Brembo also replaces discs with deep scoring, radial cracks, blue or dark spots, or significant deformation.",
   "Lateral runout is read with a dial gauge set 5 mm in from the outer edge, with the disc held by several wheel nuts; Brembo's limit is 0.10 mm for cars.",
   "If runout is too high, the disc is refitted in a different position on the hub and measured again; if it is still high, the hub face is measured, with a limit about half the disc's (0.050 mm in Brembo's noise guide).",
   "Raybestos and Pro-Cut aim for 0.002 in of runout or less as installed, and Pro-Cut names excess runout as the root cause of thickness variation and pedal pulsation.",
   "A machined rotor must still be above the maker's minimum or machine-to thickness."
  ],
  "car": null,
  "src": [
   [
    "Minimum brake disc thickness - Maintenance",
    "https://www.bremboparts.com/europe/is/support/car/maintenance/minimum-brake-disc-thickness-212337"
   ],
   [
    "When to replace disc brake rotors. Car repair and maintenance",
    "https://www.bremboparts.com/america/en/support/maintenance/indications-and-bedding-in-90374"
   ],
   [
    "How to replace brake rotors - Brembo Instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
   ],
   [
    "Noises and vibrations - Maintenance",
    "https://www.bremboparts.com/america/en/support/car/maintenance/noises-and-vibrations-113941"
   ],
   [
    "Bulletin BPI 12-01: Importance of On-Vehicle Brake Lathe Use",
    "https://www.procutusa.com/pdf/oem/Raybestor-Bulletin-BPI-12-01.pdf"
   ],
   [
    "PFM Quick Start Training Guide",
    "https://www.procutusa.com/pdf/trainsmart_pfm-training_guide.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A new rotor shows 0.15 mm of lateral runout on a car where the limit is 0.10 mm. Technician A says to refit the rotor in a different position on the hub and measure again. Technician B says that if runout is still high, the hub mounting face is measured next. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Brembo's disc instructions say to refit the disc in a different position and re-measure, and if runout is still unacceptable, to measure the hub face and replace the hub if needed.",
    "src": [
     "How to replace brake rotors - Brembo Instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
    ]
   },
   {
    "q": "A rotor is measured at four points around the disc. Which reading is compared with the MIN TH stamped on the rotor?",
    "o": [
     "The highest reading",
     "The average of the four",
     "The lowest reading",
     "The reading nearest the valve stem"
    ],
    "a": 2,
    "why": "Brembo says to measure at least four points and use the lowest value as the reference for the whole disc.",
    "src": [
     "Minimum brake disc thickness - Maintenance",
     "https://www.bremboparts.com/europe/is/support/car/maintenance/minimum-brake-disc-thickness-212337"
    ]
   }
  ]
 },
 "E23": {
  "body": [
   "The wheel and pads come off, the pistons are retracted, and the caliper is removed from its mount without disconnecting the hose and is supported from the chassis; the carrier is removed if needed, then the disc.",
   "The hub mounting face is cleaned of rust and deposits and checked for damage, and the new disc's mounting face is cleaned and kept free of oil and grease.",
   "The wheel bearings are checked for smooth rotation and correct end float before the new disc goes on, and directional vented discs are fitted the right way round.",
   "Both discs on the axle are replaced together, with new pads, and the brake pedal and parking brake are never applied while the system is apart.",
   "After fitting, disc runout is checked, the caliper refitted with its slides checked, the pads fitted, the pedal pumped until it feels right, and the fluid level checked."
  ],
  "car": "Volvo's manual says to clean the contact surfaces on the wheel and hub before refitting a V60 wheel, then tighten the bolts crosswise to 103 ft. lbs. (140 Nm).",
  "src": [
   [
    "How to replace brake rotors - Brembo Instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
   ],
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "One front rotor is cracked and the other is in good condition. Technician A says both front rotors are replaced along with the pads. Technician B says the brake pedal may be pressed while the caliper is off to check the master cylinder. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Brembo says both discs on the axle are always replaced together with the pads, and that the brake pedal and parking brake must never be applied while the system is open.",
    "src": [
     "How to replace brake rotors - Brembo Instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
    ]
   },
   {
    "q": "Before a new rotor is mounted, which step does MOST to prevent excess runout once it is installed?",
    "o": [
     "Greasing the hub face",
     "Cleaning rust and deposits from the hub mounting face",
     "Pumping the brake pedal",
     "Overfilling the brake fluid reservoir"
    ],
    "a": 1,
    "why": "Brembo has the hub mounting face cleaned of rust and deposits and checked for deformation before fitting, then checks runout; grease or oil must not touch the mounting face.",
    "src": [
     "How to replace brake rotors - Brembo Instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
    ]
   }
  ]
 },
 "E24": {
  "body": [
   "Before machining, the rotor is checked for cracks, severe discoloration or corrosion and its thickness measured to confirm it is serviceable.",
   "A Raybestos bulletin says some carmakers, including Honda, Hyundai, Mazda and Volkswagen, stress the on-vehicle lathe as the only way to resurface rotors.",
   "On an on-car lathe, the hub, rotor and adapter mating faces are cleaned, the adapter nuts are tightened evenly (no more than 20-25 ft-lb in Pro-Cut's PFM guide), and the lathe compensates for runout before it cuts.",
   "Pro-Cut's PFM guide gives a cut of .004 to .020 in per side, with .005 in per side at most on thin solid or drilled or slotted rotors, and a runout target under .002 in.",
   "After the cut, runout and thickness are rechecked before the adapter comes off, the rotor must still be above minimum thickness, and it is washed with warm soapy water and wiped until clean to remove metal grit.",
   "If the rotor has to come off afterwards, it is match-marked to the hub so the runout correction is kept."
  ],
  "car": null,
  "src": [
   [
    "Bulletin BPI 12-01: Importance of On-Vehicle Brake Lathe Use",
    "https://www.procutusa.com/pdf/oem/Raybestor-Bulletin-BPI-12-01.pdf"
   ],
   [
    "PFM Quick Start Training Guide",
    "https://www.procutusa.com/pdf/trainsmart_pfm-training_guide.pdf"
   ],
   [
    "Pro-Cut 9.0 Technical Manual",
    "https://www.procutusa.com/pdf/90-technical-manual.pdf"
   ]
  ],
  "qs": [
   {
    "q": "After an on-car lathe cut, the rotor faces are covered in fine metal dust. What is the MOST appropriate cleaning method?",
    "o": [
     "Blowing the dust off with compressed air",
     "Washing with hot soapy water and a brush",
     "Wiping with a shop rag and brake grease",
     "Leaving it for the pads to clean off"
    ],
    "a": 1,
    "why": "The Raybestos bulletin says machined rotors are washed with hot, soapy water and a brush to remove grit.",
    "src": [
     "Bulletin BPI 12-01: Importance of On-Vehicle Brake Lathe Use",
     "https://www.procutusa.com/pdf/oem/Raybestor-Bulletin-BPI-12-01.pdf"
    ]
   },
   {
    "q": "Technician A says a rotor machined on the car is match-marked to the hub if it must be removed afterwards. Technician B says no pulsation on the road test proves the runout was corrected. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Pro-Cut's guide says to match-mark and refit the rotor in the same position to keep the runout correction, and warns that pulsation can take 5,000-7,000 miles to appear, so a clean test drive proves nothing.",
    "src": [
     "PFM Quick Start Training Guide",
     "https://www.procutusa.com/pdf/trainsmart_pfm-training_guide.pdf"
    ]
   }
  ]
 },
 "E25": {
  "body": [
   "New pads must move freely in their seats, with friction material facing the disc and any direction arrow pointing the way the wheel turns going forward.",
   "Grease goes only on the backing plate where it touches the guides and pistons, as the vehicle maker specifies; the back is skipped if the pad has a noise shim, and friction surfaces stay clean.",
   "Caliper fastening screws are tightened to the vehicle maker's torque, and self-locking screws are replaced with new ones.",
   "If the hydraulic line was opened, each bleeder is bled into a container through a clear tube: open the bleeder, press the pedal, hold it down, close the bleeder, release, and repeat until the fluid has no bubbles and the pedal feels normal.",
   "The pedal is then pumped until its travel settles at about one-third of full travel, and with the engine running a firm pedal check confirms no leaks and that the brake lights come on."
  ],
  "car": "Volvo's manual says to always leave brake fluid changes to a trained and qualified Volvo service technician, and specifies DOT 4 fluid for the V60.",
  "src": [
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "How to replace brake rotors - Brembo Instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
   ],
   [
    "Instructions for replacing brake rotors and pads: Greenance Kit",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_EvKit"
   ],
   [
    "Instructions for replacing the brake caliper",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-caliper-280503"
   ],
   [
    "Instructions for replacing the brake calipers on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-calipers-on-cars-and-light-commercial-vehicles-280504"
   ],
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "When new disc brake pads are installed, where is grease MOST likely applied?",
    "o": [
     "On the friction material",
     "On the rotor braking surface",
     "On the metal backing plate where it contacts the guides and pistons",
     "Inside the bleeder screw"
    ],
    "a": 2,
    "why": "Brembo applies grease only to the pad's metal backing and back, as the vehicle maker specifies, and never to friction surfaces.",
    "src": [
     "How to replace brake pad. Brake pad assembly instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
    ]
   },
   {
    "q": "A caliper is being bled with a clear tube from the bleeder into a container. When is the bleeder MOST likely closed?",
    "o": [
     "While the pedal is held down",
     "Just after the pedal is released",
     "Only once the reservoir is empty",
     "Before the pedal is first pressed"
    ],
    "a": 0,
    "why": "Brembo's procedure holds the pedal down, closes the bleeder, then releases the pedal and repeats until the fluid runs free of bubbles.",
    "src": [
     "Instructions for replacing the brake caliper",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-caliper-280503"
    ]
   }
  ]
 },
 "E26": {
  "body": [
   "After reassembly, calipers with a built-in parking brake or automatic clearance adjustment are applied a few times to restore clearance, following the vehicle or caliper maker.",
   "Brembo requires a caliper with parking brake adjustment to have free travel after repeated applications.",
   "On a cable-operated caliper, the cable is reconnected, the lever locking pin removed, and the parking brake applied repeatedly until the lever stroke comes back to its minimum.",
   "The piston must not be moved by the pedal or the parking brake lever while the caliper body is off or the pads are out.",
   "After electric parking brake caliper or actuator work, the system is reset or calibrated with a diagnostic tool, as the vehicle maker specifies."
  ],
  "car": "The V60's parking brake is electric; Volvo's manual notes a faint motor sound when it applies and during its automatic function check, and that the brake pedal moves slightly when it applies or releases. Volvo says the rear linings must be replaced at a workshop because of this design.",
  "src": [
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "Instructions for replacing brake rotors and pads: Greenance Kit",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_EvKit"
   ],
   [
    "Instructions for replacing the brake calipers on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-calipers-on-cars-and-light-commercial-vehicles-280504"
   ],
   [
    "Instructions for replacing the caliper bracket on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-caliper-bracket-on-cars-and-light-commercial-vehicles-280505"
   ],
   [
    "The best electric parking brake",
    "https://aftermarket.zf.com/en/aftermarket-portal/whats-new/expert-blog/inbrief-trw-epb-actuators/"
   ],
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "V60 Parking brake | Volvo Support AU",
    "https://www.volvocars.com/au/support/car/v60/14w20/article/063c7e8bf78eea4dc0a801e800a131f7/"
   ]
  ],
  "qs": [
   {
    "q": "New pads have been fitted to a rear caliper with a cable-operated integral parking brake, and the cable is reconnected. What is MOST likely the next step?",
    "o": [
     "Apply the parking brake repeatedly until the lever stroke returns to minimum",
     "Bleed the caliper with the parking brake applied",
     "Lengthen the cable until the lever is slack",
     "Drive the car with the parking brake applied to seat the pads"
    ],
    "a": 0,
    "why": "Brembo's caliper instructions reconnect the parking cable, remove the lever locking pin, and apply the parking brake repeatedly until the lever stroke returns to minimum.",
    "src": [
     "Instructions for replacing the brake calipers on cars and light commercial vehicles",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-calipers-on-cars-and-light-commercial-vehicles-280504"
    ]
   },
   {
    "q": "Technician A says that after a cable-operated integral parking brake caliper is reconnected, nothing more is needed because it adjusts on the first drive. Technician B says that after electric parking brake caliper work, a reset is performed with a diagnostic tool as the vehicle maker specifies. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Brembo's instructions cycle the parking brake repeatedly after reconnecting the cable, and for electric parking brake calipers finish with a reset done through the diagnostic tool per the vehicle maker.",
    "src": [
     "Instructions for replacing the brake calipers on cars and light commercial vehicles",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-calipers-on-cars-and-light-commercial-vehicles-280504"
    ]
   }
  ]
 },
 "E27": {
  "body": [
   "The reservoir is topped up to between MIN and MAX with new fluid of the grade the vehicle specifies, and the cap, membrane and diaphragm are cleaned before refitting.",
   "Brake fluid absorbs moisture over time, which lowers its boiling point and can lead to vapour lock; dark or cloudy fluid is replaced.",
   "Brembo's general rule is to replace fluid every 2 to 3 years or as the vehicle maker says, and never to switch to a lower DOT grade than the maker specifies.",
   "The pedal is pumped until its stroke stabilizes; if a firm, steady pedal cannot be reached, the whole system is rechecked for leaks and fluid level and the car is not driven.",
   "On cars with an electric parking brake, the reset and any internal counters are handled with a diagnostic tool, as the vehicle maker specifies."
  ],
  "car": "Volvo specifies DOT 4 fluid with a boiling point above 536 °F (280 °C), 0.63 US qts (0.6 liters), in a reservoir under a round cover at the rear of the engine compartment; it says DOT 4 should never be mixed with any other type of brake fluid. Volvo also says to leave brake fluid changes to a trained and qualified Volvo service technician.",
  "src": [
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "Which brake fluid do I need for my car?",
    "https://www.bremboparts.com/america/en/support/car/how-to-choose-the-right-product/which-is-the-right-brake-fluid-for-my-car-195105"
   ],
   [
    "Instructions for replacing the brake calipers on cars and light commercial vehicles",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacing-the-brake-calipers-on-cars-and-light-commercial-vehicles-280504"
   ],
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Which fluid does Volvo specify for topping up the brake reservoir on a 2016 V60?",
    "o": [
     "DOT 3",
     "DOT 4 with a boiling point above 536 °F (280 °C)",
     "Power steering fluid",
     "Any mix of DOT 4 and DOT 5"
    ],
    "a": 1,
    "why": "The owner's manual specifies DOT 4 with a boiling point above 536 °F (280 °C) and says DOT 4 should never be mixed with any other type of brake fluid.",
    "src": [
     "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Four-year-old brake fluid looks dark and cloudy. Technician A says the fluid has absorbed moisture, which lowers its boiling point. Technician B says the fluid should be replaced. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Brembo explains that fluid absorbs moisture, lowering its boiling point and risking vapour lock, and that dark or cloudy fluid should be replaced.",
    "src": [
     "Which brake fluid do I need for my car?",
     "https://www.bremboparts.com/america/en/support/car/how-to-choose-the-right-product/which-is-the-right-brake-fluid-for-my-car-195105"
    ]
   }
  ]
 },
 "E28": {
  "body": [
   "The wheel and hub contact surfaces are cleaned, the nuts or bolts are run in by hand, snugged crosswise, and the final torque is applied crosswise with the car back on the ground.",
   "A torque wrench is used in a star pattern; an impact gun at full power can damage threads and the hub.",
   "Too little torque lets bolts loosen, too much can distort the rotor or break bolts, and uneven tightening can cause vibration in the steering wheel and pedal and uneven pad wear.",
   "Before driving, the pedal is pumped until it is firm, the fluid level is checked, and the brake warning lights are confirmed to work.",
   "Brembo's rotor instructions also call for balancing the wheel after it is refitted."
  ],
  "car": "Volvo's manual gives 103 ft. lbs. (140 Nm) for the V60's wheel bolts, tightened alternately crosswise after the car is lowered.",
  "src": [
   [
    "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Tightening torques - Maintenance",
    "https://www.bremboparts.com/america/en/support/car/maintenance/tightening-torques-198994"
   ],
   [
    "How to replace brake rotors - Brembo Instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
   ],
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ]
  ],
  "qs": [
   {
    "q": "What final torque does Volvo give for the wheel bolts on a 2016 V60?",
    "o": [
     "76 ft. lbs. (103 Nm)",
     "103 ft. lbs. (140 Nm)",
     "129 ft. lbs. (175 Nm)",
     "150 ft. lbs. (203 Nm)"
    ],
    "a": 1,
    "why": "The owner's manual says to lower the car and tighten the bolts alternately crosswise to 103 ft. lbs. (140 Nm).",
    "src": [
     "Volvo V60 2016 Owner's Manual, Web Edition (TP 20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Technician A says the wheel nuts get their final tightening with an impact gun at full power. Technician B says they get their final torque with a torque wrench in a star pattern. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Brembo calls for a torque wrench and a star pattern, and warns that air or electric guns at maximum power can damage threads and the hub.",
    "src": [
     "Tightening torques - Maintenance",
     "https://www.bremboparts.com/america/en/support/car/maintenance/tightening-torques-198994"
    ]
   }
  ]
 },
 "E29": {
  "body": [
   "Braking can be weaker when new parts are first used, so the road test starts with low-speed trial stops at moderate speed.",
   "During the test the pedal is not held down for more than 3 seconds at a time, and the technician listens and feels for noise or vibration.",
   "The vehicle maker's bedding-in instructions come first; without them, Brembo calls for at least 200 km (125 miles) of gentle, sparing braking without triggering ABS.",
   "Brembo's maintenance guidance describes bedding-in as about 300 km of brief, gradual applications, and warns that hard braking can overheat the pad and rotor friction material.",
   "Brakes that are not bedded in properly may not work as they should, and Pro-Cut notes that pulsation from runout can take 5,000-7,000 miles to appear, so a smooth test drive does not prove the rotors are true."
  ],
  "car": null,
  "src": [
   [
    "How to replace brake rotors - Brembo Instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
   ],
   [
    "How to replace brake pad. Brake pad assembly instruction",
    "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
   ],
   [
    "When to replace disc brake rotors. Car repair and maintenance",
    "https://www.bremboparts.com/america/en/support/maintenance/indications-and-bedding-in-90374"
   ],
   [
    "Instructions for replacing brake rotors and pads: Greenance Kit",
    "https://www.bremboparts.com/america/en/support/assembly-instructions/CarAM_EvKit"
   ],
   [
    "PFM Quick Start Training Guide",
    "https://www.procutusa.com/pdf/trainsmart_pfm-training_guide.pdf"
   ]
  ],
  "qs": [
   {
    "q": "New pads and rotors are fitted, and the vehicle maker gives no bedding-in procedure. Which procedure is MOST in line with Brembo's guidance?",
    "o": [
     "Ten hard stops from highway speed to activate ABS",
     "At least 200 km (125 miles) of gentle, sparing braking without triggering ABS",
     "Holding the brake pedal down for 30 seconds at a stop",
     "Driving with the parking brake partly applied"
    ],
    "a": 1,
    "why": "Brembo's disc instructions say that without the maker's procedure, the brakes are run in over at least 200 km (125 miles) with gentle, sparing braking and no ABS activation.",
    "src": [
     "How to replace brake rotors - Brembo Instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-replacement-of-brake-disc-278446"
    ]
   },
   {
    "q": "All of the following are part of Brembo's road test after a pad replacement EXCEPT:",
    "o": [
     "Keeping the pedal down no more than 3 seconds at a time",
     "Checking for noise or vibration",
     "Making low-speed trial stops first",
     "Repeated hard stops to finish bedding-in quickly"
    ],
    "a": 3,
    "why": "Brembo's pad instructions call for reduced speed, no sudden braking, pedal applications of no more than 3 seconds and checks for noise or vibration, then the maker's bedding-in or gentle braking.",
    "src": [
     "How to replace brake pad. Brake pad assembly instruction",
     "https://www.bremboparts.com/america/en/support/car/car-fitting/instructions-for-disassembly-and-installation-of-brake-pads-for-car-commercial-vehicles-280496"
    ]
   }
  ]
 },
 "E30": {
  "body": [
   "This task compares pedal travel and feel with the engine off and with it running, to confirm the power booster is adding assist.",
   "Cardone's test: with the engine off, pump the pedal 5 times to use up stored vacuum, hold moderate pressure, then start the engine; the pedal should drop about 1 inch.",
   "If the vacuum supply is adequate and the pedal stays hard when the engine starts, the booster may have an internal fault.",
   "Without engine power the assist is gone, so the pedal feels harder and needs much more force; Volvo warns against letting the car roll to a stop with the engine off.",
   "After a booster replacement, Cardone calls for adjusting pedal free play or the brake light switch if needed."
  ],
  "car": "Volvo's manual says the V60's power brakes use vacuum created only while the engine runs, and that after the car has been parked for some time the pedal may sink more than usual at start-up, which is normal. The pedal also moves slightly when the electric parking brake applies or releases.",
  "src": [
   [
    "Diagnosing a Vacuum Brake Booster (Cardone ProTech PT54-0006)",
    "https://www.cardone.com/content/Products/PT54-0006.pdf"
   ],
   [
    "Power Brake Boosters (Cardone 931199-53)",
    "https://www.cardone.com/content/Products/931199-53%20Power%20Brake%20Boosters%20Digital%20English.pdf"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "With the engine off, the pedal is pumped five times and held. When the engine starts the pedal does not move, and the vacuum supply tests normal. What is the most likely cause?",
    "o": [
     "An internal booster fault",
     "Air in the hydraulic system",
     "Worn rear pads",
     "A faulty brake light switch"
    ],
    "a": 0,
    "why": "Cardone says the pedal should fall about 1 inch when the engine starts; if vacuum supply is adequate and the pedal stays hard, the booster may have an internal problem.",
    "src": [
     "Diagnosing a Vacuum Brake Booster (Cardone ProTech PT54-0006)",
     "https://www.cardone.com/content/Products/PT54-0006.pdf"
    ]
   },
   {
    "q": "A 2016 V60 is rolling with its engine switched off. Compared with normal driving, the brake pedal will most likely:",
    "o": [
     "Feel harder and need more pressure",
     "Sink to the floor",
     "Feel the same",
     "Pulsate from ABS activity"
    ],
    "a": 0,
    "why": "Volvo's manual says the power brakes rely on vacuum made only with the engine running; without it the pedal feels harder and needs considerably more pressure.",
    "src": [
     "Volvo 2016 V60 US Owner's Manual (TP20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "E31": {
  "body": [
   "A vacuum booster needs a steady vacuum supply, usually a hose from the intake manifold.",
   "Cardone says boosters need 18-21 in. of vacuum, measured with a gauge in the booster supply line; a lower reading calls for engine diagnosis, since worn internal engine parts or a large camshaft can reduce vacuum.",
   "Supply hoses age: they can turn brittle and crack, or go soft and collapse, cutting vacuum to the booster.",
   "Engines whose intake manifold cannot make enough vacuum, such as direct-injection, turbocharged and variable-valve-timing engines, use a separate vacuum pump; MS Motorservice says these pumps produce about 0.7-0.9 bar of vacuum and are mostly vane pumps on the end of the camshaft.",
   "ATE's pressure gauge unit reads vacuum from 0 to -1.0 bar and can test the vacuum system, including the brake booster, for leaks and correct operation."
  ],
  "car": "Volvo's manual says the V60's power brakes use vacuum created when the engine runs. Whether the B4204T11 turbo engine feeds the booster from the manifold or from a separate vacuum pump is unconfirmed.",
  "src": [
   [
    "Diagnosing a Vacuum Brake Booster (Cardone ProTech PT54-0006)",
    "https://www.cardone.com/content/Products/PT54-0006.pdf"
   ],
   [
    "Vacuum pumps | MS Motorservice",
    "https://www.ms-motorservice.com/tr/en/technipedia/vacuum-pumps-4"
   ],
   [
    "Brake service equipment and tools WK 2019 (ATE)",
    "https://www.ate-brakes.com/media/3523/ate-wk2019_en.pdf"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A vacuum gauge in the booster supply line reads well below 18 in. at idle. According to Cardone, what is the next step?",
    "o": [
     "Replace the booster",
     "Diagnose the engine for the cause of low vacuum",
     "Bleed the brakes",
     "Replace the master cylinder"
    ],
    "a": 1,
    "why": "Cardone says the reading at the booster supply line should be 18-21 in.; a lower reading calls for further engine diagnosis.",
    "src": [
     "Diagnosing a Vacuum Brake Booster (Cardone ProTech PT54-0006)",
     "https://www.cardone.com/content/Products/PT54-0006.pdf"
    ]
   },
   {
    "q": "A separate vacuum pump may be fitted for the brake booster on all of these engines EXCEPT:",
    "o": [
     "Direct-injection engines",
     "Turbocharged engines",
     "Engines with variable valve timing",
     "Engines whose intake manifold makes enough vacuum"
    ],
    "a": 3,
    "why": "MS Motorservice says vacuum pumps are fitted where the intake manifold cannot produce enough vacuum, naming direct-injection, turbo and variable-valve-timing engines.",
    "src": [
     "Vacuum pumps | MS Motorservice",
     "https://www.ms-motorservice.com/tr/en/technipedia/vacuum-pumps-4"
    ]
   }
  ]
 },
 "E32": {
  "body": [
   "The vacuum booster multiplies the driver's pedal force and pushes on the master cylinder, working on the difference between engine vacuum and atmospheric pressure.",
   "The booster has a one-way check valve; a faulty check valve can cause a hard pedal.",
   "A constant hissing sound can point to a vacuum leak, and a cracked or torn vacuum hose often leads to a booster being wrongly blamed.",
   "Operation test: with the engine off, pump the pedal several times and hold it down; when the engine starts, the pedal should drop slightly.",
   "Before a booster is replaced, Cardone says to check the master cylinder for leaking fluid and replace it if it leaks, to protect the new booster."
  ],
  "car": "Volvo's manual describes the V60's power brakes as vacuum-assisted, working only while the engine runs.",
  "src": [
   [
    "Diagnosing a Vacuum Brake Booster (Cardone ProTech PT54-0006)",
    "https://www.cardone.com/content/Products/PT54-0006.pdf"
   ],
   [
    "Power Brake Boosters (Cardone 931199-53)",
    "https://www.cardone.com/content/Products/931199-53%20Power%20Brake%20Boosters%20Digital%20English.pdf"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A vacuum booster's one-way check valve has failed. Which symptom is most likely?",
    "o": [
     "A hard brake pedal",
     "A pull to one side",
     "Brake squeal",
     "Pedal pulsation"
    ],
    "a": 0,
    "why": "Cardone says vacuum boosters use a one-way check valve and that a faulty check valve can lead to a hard brake pedal.",
    "src": [
     "Diagnosing a Vacuum Brake Booster (Cardone ProTech PT54-0006)",
     "https://www.cardone.com/content/Products/PT54-0006.pdf"
    ]
   },
   {
    "q": "Technician A says a constant hissing sound near the booster can indicate a vacuum leak. Technician B says a damaged booster vacuum hose can lead to a misdiagnosed booster. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Cardone lists a constant hissing sound as a sign of a possible vacuum leak and warns that a damaged vacuum hose often leads to misdiagnosis of the booster.",
    "src": [
     "Power Brake Boosters (Cardone 931199-53)",
     "https://www.cardone.com/content/Products/931199-53%20Power%20Brake%20Boosters%20Digital%20English.pdf"
    ]
   }
  ]
 },
 "E33": {
  "body": [
   "Electric-hydraulic assist replaces engine vacuum with an electric motor that builds brake pressure, so the vehicle needs no vacuum pump or vacuum booster.",
   "In Bosch's Integrated Power Brake, sensors read the driver's pedal request, the brake circuits are separated from the pedal and a pedal-feel simulator takes its place, and an electric motor drives a hydraulic piston that sends pressure to the wheel brakes.",
   "Bosch's iBooster uses a pedal travel sensor and an electric motor with a three-stage gear unit to push on a standard master cylinder; it runs above 9.8 V and gives up to 6.2 kN of assist.",
   "No sourced leak-check procedure for electric-hydraulic units was found yet."
  ],
  "car": "Volvo's manual describes the V60's power brakes as using engine vacuum, not electric assist.",
  "src": [
   [
    "Integrated power brake (Bosch Mobility)",
    "https://www.bosch-mobility.com/en/solutions/driving-safety/integrated-power-brake/"
   ],
   [
    "iBooster (Bosch Mobility)",
    "https://www.bosch-mobility.com/en/solutions/driving-safety/ibooster/"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Which component is NOT needed on a vehicle fitted with Bosch's Integrated Power Brake?",
    "o": [
     "A vacuum brake booster",
     "Wheel brakes",
     "Brake fluid",
     "An electric motor"
    ],
    "a": 0,
    "why": "Bosch says the Integrated Power Brake removes the need for a vacuum pump, vacuum brake booster and separate ESP, while its motor still sends pressure through brake fluid to the wheel brakes.",
    "src": [
     "Integrated power brake (Bosch Mobility)",
     "https://www.bosch-mobility.com/en/solutions/driving-safety/integrated-power-brake/"
    ]
   },
   {
    "q": "Technician A says Bosch's iBooster acts on a standard master cylinder. Technician B says the iBooster needs engine vacuum to build pressure. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Bosch describes the iBooster as a vacuum-independent electromechanical booster whose motor force becomes hydraulic pressure in a standard master brake cylinder.",
    "src": [
     "iBooster (Bosch Mobility)",
     "https://www.bosch-mobility.com/en/solutions/driving-safety/ibooster/"
    ]
   }
  ]
 },
 "E34": {
  "body": [
   "Hydro-boost uses pressure from the power steering pump, not engine vacuum, to assist the brakes.",
   "Cardone's test: with the engine off, apply and release the pedal 5 to 10 times to empty the accumulator, then hold light pedal pressure and start the engine; the pedal should drop and then push back against the foot.",
   "Accumulator check: with the engine running, turn the steering lightly against its stop for 5 seconds, return to straight ahead and switch off; at least one power-assisted brake application should remain.",
   "Cardone lists a slipping belt, low pump pressure or a restriction for a hard pedal, contamination in the booster for a pedal that stays down, and a hydraulic brake fault for a long or no pedal.",
   "For leaks and contamination, damaged hydraulic lines and rubber hoses more than 4 years old are replaced; pedal kickback, grabbing or hissing while braking can come from contaminated fluid, which a flush through an in-line filter may clear."
  ],
  "car": "Volvo's manual describes the V60's power brakes as vacuum-assisted, so hydro-boost does not apply to this car.",
  "src": [
   [
    "Hydro-Boost Tips & Hints (Cardone ProTech PT52-0001)",
    "https://www.cardone.com/content/Products/PT52-0001.pdf"
   ],
   [
    "Hydro-Boost Flush Procedure (Cardone ProTech PT52-0002)",
    "https://www.cardone.com/content/Products/PT52-0002.pdf"
   ],
   [
    "Volvo 2016 V60 US Owner's Manual (TP20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "On a hydro-boost system, the brake pedal stays down after it is applied. What is the most likely cause?",
    "o": [
     "Contamination in the booster",
     "A slipping drive belt",
     "Low engine vacuum",
     "Worn front pads"
    ],
    "a": 0,
    "why": "Cardone lists contamination in the booster as the cause of a pedal that stays down; a slipping belt is listed for a hard pedal.",
    "src": [
     "Hydro-Boost Tips & Hints (Cardone ProTech PT52-0001)",
     "https://www.cardone.com/content/Products/PT52-0001.pdf"
    ]
   },
   {
    "q": "Technician A says a hydro-boost accumulator should give at least one power-assisted application after the engine is switched off. Technician B says a slipping power steering belt can cause a hard brake pedal. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Cardone's accumulator test expects at least one power-assisted application with the engine off, and it lists a slipping belt among the causes of a hard pedal.",
    "src": [
     "Hydro-Boost Tips & Hints (Cardone ProTech PT52-0001)",
     "https://www.cardone.com/content/Products/PT52-0001.pdf"
    ]
   }
  ]
 },
 "F1": {
  "body": [
   "The task is to make the airbag (SRS) system safe before work near its parts, then restore power and confirm the warning lamp runs its self-check.",
   "FMVSS 208 (S4.5.2) requires any occupant protection system that deploys in a crash to have a readiness indicator that monitors its own readiness and is clearly visible from the driver's seat.",
   "Volvo's SRS covers the seat belt pretensioners, front airbags, side (SIPS) airbags, the front passenger occupant weight sensor and the inflatable curtains, all monitored by the SRS control module.",
   "In ignition mode I or II the SRS light comes on and should go out after about 6 seconds if the module finds no fault; a light that stays on after the engine starts, or comes on while driving, means a fault has been detected. If the SRS symbol itself fails, the general warning symbol and a text message appear instead.",
   "Volvo's owner's manual gives no disarm procedure for owners and says all SRS work belongs to a trained Volvo technician. Its only instruction for cutting SRS power is for a flood-damaged car: ignition off for at least 10 minutes, then disconnect the battery, before towing."
  ],
  "car": "On the 2016 V60 the SRS page says the light goes out about 6 seconds after ignition mode I or II, while the warning-symbol page treats a light still on about 10 seconds after starting as a fault; the two Volvo pages differ. Volvo says never to repair SRS parts yourself.",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Supplemental Restraint System (SRS); Information displays – warning symbols (pp. 31–32, 75)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "49 CFR 571.208 -- Standard No. 208; Occupant crash protection (eCFR)",
    "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-49?part=571&section=571.208"
   ]
  ],
  "qs": [
   {
    "q": "After a battery reconnection on a 2016 V60, the ignition is set to mode II. The SRS warning light comes on, then goes out after about 6 seconds. This most likely means:",
    "o": [
     "The SRS control module found no fault during its self-check",
     "The passenger airbag has been switched off",
     "The occupant weight sensor needs calibration",
     "The SRS warning bulb has burned out"
    ],
    "a": 0,
    "why": "Volvo says the SRS light comes on in ignition mode I or II and normally goes out after about 6 seconds if no faults are detected.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Supplemental Restraint System (SRS); Information displays – warning symbols (pp. 31–32, 75)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Technician A says FMVSS 208 requires an airbag readiness indicator that monitors its own readiness. Technician B says the indicator must be clearly visible from the driver's seating position. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "S4.5.2 of FMVSS 208 requires the readiness indicator to monitor its own readiness and to be clearly visible from the driver's designated seating position.",
    "src": [
     "49 CFR 571.208 -- Standard No. 208; Occupant crash protection (eCFR)",
     "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-49?part=571&section=571.208"
    ]
   }
  ]
 },
 "F2": {
  "body": [
   "Voltage drop is the voltage lost across a wire, connection, switch or ground while current flows. By Ohm's law (V = I × R), 10 A through 0.5 Ω loses 5 V.",
   "Drop only shows with the circuit working, because a multimeter's own battery cannot push normal circuit current; the meter is connected across the section under test on DC volts or the mV range.",
   "Starter example (Fluke): disable ignition or fuel so the engine cannot start, put the red probe on the battery positive post and the black on the starter battery stud, crank 4 to 5 seconds and capture the reading with AutoHOLD or MIN/MAX; then measure from the battery negative post to the starter housing for the ground side.",
   "Fluke's guide for that test is about 0.3 V on the positive side and about 0.2 V or less on the ground side (0.2 to 0.5 V total); higher readings point to corrosion, loose terminals or damaged cables.",
   "Where the maker gives no values, Fluke's general maximums are 0.00 V across a connection, 0.20 V across a wire or cable, 0.30 V across a switch and 0.10 V at a ground; low-current computer circuits should stay under 0.10 V and need a 10-megohm meter.",
   "Fluke suggests testing engine and body grounds first. Delco Remy notes that 1 V of drop costs roughly 30 cranking rpm."
  ],
  "car": "Volvo describes the V60 as a 12-volt single-pole system in which the chassis and engine block carry current back to the battery and the battery negative is connected to the chassis, so body and engine grounds are part of every circuit tested.",
  "src": [
   [
    "How to Check Starter Circuit Voltage Drop with a Multimeter | Fluke",
    "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-check-starter-circuit-voltage-drop-with-a-multimeter"
   ],
   [
    "Diagnosing Voltage Drops: Electrical Automotive Troubleshooting | Fluke",
    "https://www.fluke.com/en-au/learn/blog/automotive/electrical-automotive-troubleshooting"
   ],
   [
    "Tech Tip: Checking Voltage Drops | Delco Remy",
    "https://www.delcoremy.com/the-latest/2013/june/tech-tip-checking-voltage-drops"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – handling, maintenance, changing; Battery specifications (pp. 352–355, 389)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "During cranking, a meter connected from the battery positive post to the starter battery stud reads 0.9 V. Which is the most likely cause?",
    "o": [
     "Normal drop for a starter positive cable",
     "Corrosion, a loose terminal or a damaged cable in the positive path",
     "A fault on the ground side only",
     "An overcharged battery"
    ],
    "a": 1,
    "why": "Fluke gives about 0.3 V as the guide for the positive side; anything higher suggests corrosion, loose terminals or damaged cables.",
    "src": [
     "How to Check Starter Circuit Voltage Drop with a Multimeter | Fluke",
     "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-check-starter-circuit-voltage-drop-with-a-multimeter"
    ]
   },
   {
    "q": "Technician A says voltage drop can be measured accurately with the circuit switched off. Technician B says that, without a maker's value, a ground should show no more than about 0.10 V drop. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Fluke says voltage drop can only be measured with current flowing, and lists 0.10 V at a ground as a maximum when manuals give no value.",
    "src": [
     "Diagnosing Voltage Drops: Electrical Automotive Troubleshooting | Fluke",
     "https://www.fluke.com/en-au/learn/blog/automotive/electrical-automotive-troubleshooting"
    ]
   }
  ]
 },
 "F3": {
  "body": [
   "Current is measured either by opening the circuit and placing the meter in series, or with a clamp-on (inductive) ammeter around the wire. Delco Remy prefers the clamp because it does not disturb the circuit and cannot be damaged by misconnection.",
   "An in-line meter with an internal shunt is generally for 10 A or less and must not be overloaded. Fluke's drain test starts on the 10 A jack and moves to the mA jack once current falls below 400 mA.",
   "With a clamp meter on DC, select A dc, zero the display with the jaws closed and empty, then close the jaws around the conductor and center it on the alignment marks; Delco Remy adds that the jaw arrow points in the direction of current flow.",
   "Parasitic draw is read with everything off, doors closed and modules asleep (Fluke allows 10–45 minutes; Snap-on says most vehicles shut down within 10 minutes), the meter in series between the battery post and the removed cable, and no cranking while in current mode.",
   "Guide values differ: Snap-on uses under 50 mA, Fluke treats over 100 mA as suspect, and Denso says draws above 0.35 A should be investigated. The vehicle maker's specification overrides all three.",
   "To find the circuit, pull fuses one at a time or read the voltage drop across each fuse until the current falls. Snap-on notes a scan tool left on the DLC (pin 16 is always live) or a keyless key nearby can keep modules awake."
  ],
  "car": null,
  "src": [
   [
    "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
    "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
   ],
   [
    "How to Measure Current with a Clamp Meter | Fluke",
    "https://www.fluke.com/en-us/learn/blog/clamps/how-to-measure-current"
   ],
   [
    "How to Find Parasitic Battery Drain with a Multimeter | Fluke",
    "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-find-parasitic-battery-drain-with-a-multimeter"
   ],
   [
    "Parasitic Draw Diagnosis | Snap-on",
    "https://www.snapon.com/EN/US/Diagnostics/News-Center/Technical-Focus-Archive/Parasitic-Draw-Diagnosis"
   ],
   [
    "Battery Visual Inspection & Performance Testing for Starters & Alternators | DENSO",
    "https://www.densoautoparts.com/battery-visual-inspection-performance-testing-for-starters-alternators/"
   ]
  ],
  "qs": [
   {
    "q": "After the modules have slept for 45 minutes, a meter in series with the battery reads 300 mA. Which is the most likely next step?",
    "o": [
     "Replace the battery",
     "Crank the engine with the meter still in series to confirm the draw",
     "Pull fuses one at a time, or read fuse voltage drops, until the current falls",
     "Move the red lead to the 10 A jack for a finer reading"
    ],
    "a": 2,
    "why": "Fluke treats over 100 mA as suspect and isolates the circuit by removing fuses one by one or reading the voltage drop across each fuse.",
    "src": [
     "How to Find Parasitic Battery Drain with a Multimeter | Fluke",
     "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-find-parasitic-battery-drain-with-a-multimeter"
    ]
   },
   {
    "q": "Technician A says a clamp meter should be zeroed for DC with the jaws closed and no conductor inside. Technician B says the conductor should be centered using the alignment marks on the jaw. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Fluke's steps zero the meter with closed, empty jaws before DC readings and then center the conductor on the jaw's alignment marks.",
    "src": [
     "How to Measure Current with a Clamp Meter | Fluke",
     "https://www.fluke.com/en-us/learn/blog/clamps/how-to-measure-current"
    ]
   }
  ]
 },
 "F4": {
  "body": [
   "Continuity and resistance are checked with power removed: disconnect the battery negative or isolate the circuit, since an ohmmeter on a live circuit can be damaged. A fuse taken out of the vehicle can be tested without disconnecting anything.",
   "Set the meter to Ω and the continuity beeper, red lead in V/Ω and black in COM, then touch the probes to each end of the path.",
   "A steady beep with about 0.0–0.2 Ω means good continuity. No beep with OL or a high reading means an open circuit, a break, corrosion or a bad connection. The beeper typically sounds below about 25–50 Ω.",
   "Ground continuity is checked from bare engine block or chassis metal to the component ground; no continuity points to a broken ground strap or corroded terminal. Wiggling the harness helps catch intermittent faults, and testing a known-good part first proves the meter.",
   "Diodes and transistors are checked on the meter's diode scale, not the ohms scale (Delco Remy).",
   "A meter's small internal battery cannot load a circuit, so a voltage drop test with the circuit operating finds restrictions more accurately than a resistance check (Fluke)."
  ],
  "car": "Volvo's manual checks a V60 fuse by pulling it and looking at the wire from the side, and says to replace it with one of the same color and amperage; a removed fuse can also be read on the Ω range without disconnecting the battery.",
  "src": [
   [
    "How to Perform Automotive Continuity Checks with a Multimeter | Fluke",
    "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-perform-automotive-continuity-checks-with-a-multimeter"
   ],
   [
    "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
    "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
   ],
   [
    "Diagnosing Voltage Drops: Electrical Automotive Troubleshooting | Fluke",
    "https://www.fluke.com/en-au/learn/blog/automotive/electrical-automotive-troubleshooting"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Fuses – introduction (p. 355)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A fuse removed from the vehicle reads OL on the ohms range with no beep. The fuse is most likely:",
    "o": [
     "Good, with near-zero resistance",
     "Open (blown)",
     "Shorted to ground",
     "Unreadable unless the battery is connected"
    ],
    "a": 1,
    "why": "Fluke says no beep with OL or a high reading indicates an open circuit or a break.",
    "src": [
     "How to Perform Automotive Continuity Checks with a Multimeter | Fluke",
     "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-perform-automotive-continuity-checks-with-a-multimeter"
    ]
   },
   {
    "q": "All of these are correct ohmmeter practices EXCEPT:",
    "o": [
     "Disconnect the battery ground cable before using the ohmmeter",
     "Measure resistance with the circuit powered so current flows",
     "Use the diode scale to check diodes",
     "Read an infinite reading as an open circuit"
    ],
    "a": 1,
    "why": "Delco Remy warns never to connect an ohmmeter to a circuit under voltage and to disconnect the battery ground cable first.",
    "src": [
     "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
     "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
    ]
   }
  ]
 },
 "F5": {
  "body": [
   "Testing starts with a visual check (correct size, type and CCA; no loose posts, cracks, bulges or leaks; clean, tight connections) and a state-of-charge reading. Odyssey wants an AGM battery at 12.6 V or more before a load or conductance test.",
   "Load test (½ CCA): enter the battery's CCA, apply half that current for 15 seconds and read terminal voltage. At 70°F or warmer it must stay at or above 9.6 V; the limit drops in the cold, for example 9.1 V at 30°F and 8.5 V at 0°F (Odyssey's table).",
   "Denso removes surface charge first (a 150 A load for 10–15 seconds after charging), replaces a battery that will not reach 12.6 V open-circuit, and runs the load test twice about 30 seconds apart.",
   "Conductance (electronic) testing sends a small AC signal through the battery and correlates the response with cranking amps. Midtronics says it takes under two minutes, does not stress the battery and works on AGM and EFB when the matching battery-type profile is selected.",
   "Tester decisions set the service: Good, Good–Recharge, Charge & Retest (replace if it repeats after a full charge), Replace Battery (retest out of the vehicle first, since a poor cable connection can cause it) or Bad Cell–Replace.",
   "Conductance alone checks cranking health; Midtronics adds longer profiling and charge-acceptance tests for reserve capacity, which matter on start/stop vehicles."
  ],
  "car": "Volvo specifies a 12 V AGM battery with 800 A CCA for start/stop engines, so a ½ CCA load test on a matching battery applies 400 A, and an electronic tester should be set to AGM.",
  "src": [
   [
    "ODYSSEY Installation, Operation and Maintenance Manual (EnerSys)",
    "https://www.enersys.com/4a5285/globalassets/documents/product-documentation/odyssey/_multi/amer/odyssey-installation-operation-and-maintenance-manual.pdf"
   ],
   [
    "Battery Visual Inspection & Performance Testing for Starters & Alternators | DENSO",
    "https://www.densoautoparts.com/battery-visual-inspection-performance-testing-for-starters-alternators/"
   ],
   [
    "Which Battery Test Technology is Right for You? | Midtronics",
    "https://www.midtronics.com/blog/which-battery-test-technology-is-right-for-you/"
   ],
   [
    "Midtronics MDX-650P Battery Conductance & System Analyzer Instruction Manual",
    "https://www.midtronics.com/wp-content/uploads/2019/06/MDX-650-EN-Instruction-Manual.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – handling, maintenance, changing; Battery specifications (pp. 352–355, 389)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "An 800 CCA AGM battery at 75% charge or more is load-tested at 70°F with 400 A for 15 seconds. Voltage ends at 9.2 V. Which is most likely?",
    "o": [
     "The battery passed",
     "The battery failed",
     "The test should have used 800 A",
     "The result is normal for AGM batteries"
    ],
    "a": 1,
    "why": "Odyssey's ½ CCA test requires the voltage to stay above 9.6 V at 70°F or warmer; lower indicates a failed battery.",
    "src": [
     "ODYSSEY Installation, Operation and Maintenance Manual (EnerSys)",
     "https://www.enersys.com/4a5285/globalassets/documents/product-documentation/odyssey/_multi/amer/odyssey-installation-operation-and-maintenance-manual.pdf"
    ]
   },
   {
    "q": "An in-vehicle conductance test shows REPLACE BATTERY. Technician A says to disconnect the cables and retest out of the vehicle first, because a poor cable connection can cause this result. Technician B says the result means the battery must be replaced with no further testing. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Midtronics says REPLACE BATTERY can also mean a poor cable connection and recommends an out-of-vehicle retest before replacing the battery.",
    "src": [
     "Midtronics MDX-650P Battery Conductance & System Analyzer Instruction Manual",
     "https://www.midtronics.com/wp-content/uploads/2019/06/MDX-650-EN-Instruction-Manual.pdf"
    ]
   }
  ]
 },
 "F6": {
  "body": [
   "Control modules hold data such as adaptive fuel values, diagnostic results, idle settings and audio presets. Interstate notes that losing it can bring rough idle, harsh shifting, warning lights from reinitialized checks and other faults after a battery change.",
   "A memory saver keeps the modules powered while the battery is out, commonly through the OBD II port; Snap-on notes DLC pin 16 is a constant battery feed.",
   "Connect the memory saver before disconnecting the negative cable, wrap the loose clamp so it cannot touch metal, and leave the vehicle's systems off while the battery is out so the backup is not drained.",
   "The memory saver must be disconnected during an actual parasitic-draw measurement (Fluke).",
   "Volvo: switch off, remove the remote key and wait at least 5 minutes before disconnecting the battery so the control modules can store their information.",
   "After a disconnect, Volvo's power-window auto function needs a reset: raise the switch front to close the window and hold one second, release briefly, then raise it again for one second."
  ],
  "car": "The V60 manual gives the 5-minute wait before battery disconnection and the power-window auto function reset; it does not mention a memory saver.",
  "src": [
   [
    "Red or Black First? How to Disconnect a Car Battery Safely | Interstate Batteries",
    "https://www.interstatebatteries.com/en-CA/blog/how-to-disconnect-car-battery-terminals-safely"
   ],
   [
    "Here's How to Charge an AGM Battery and Why It's Different | Interstate Batteries",
    "https://www.interstatebatteries.com/blog/how-to-charge-an-agm-battery"
   ],
   [
    "Parasitic Draw Diagnosis | Snap-on",
    "https://www.snapon.com/EN/US/Diagnostics/News-Center/Technical-Focus-Archive/Parasitic-Draw-Diagnosis"
   ],
   [
    "How to Find Parasitic Battery Drain with a Multimeter | Fluke",
    "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-find-parasitic-battery-drain-with-a-multimeter"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – changing (p. 354); Power windows (pp. 101–102)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "After a battery replacement on a 2016 V60, the driver's window no longer opens or closes fully with one press. The most likely fix is:",
    "o": [
     "Replace the window motor",
     "Reset the auto up/down function with the window switch",
     "Recalibrate the tire monitor",
     "Replace the door module fuse"
    ],
    "a": 1,
    "why": "Volvo says that after the battery has been disconnected the auto function must be reset by holding the switch up for one second, releasing, and holding again for one second.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Power windows (pp. 101–102)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Which device do repair shops commonly plug into the OBD II port to keep module memory alive while a battery is replaced?",
    "o": [
     "A scan tool",
     "A memory saver (backup power supply)",
     "A fuse loop tool",
     "A conductance tester"
    ],
    "a": 1,
    "why": "Interstate says many shops plug a backup battery into the OBD II port during battery replacement to keep the computers powered.",
    "src": [
     "Red or Black First? How to Disconnect a Car Battery Safely | Interstate Batteries",
     "https://www.interstatebatteries.com/en-CA/blog/how-to-disconnect-car-battery-terminals-safely"
    ]
   }
  ]
 },
 "F7": {
  "body": [
   "Inspection checks the size, type and CCA rating; loose posts; a cracked, bulging or leaking case; dirt and moisture on top; corroded terminals; frayed or stiff cables; and a hold-down that secures the battery without being overtightened (Denso, Odyssey).",
   "Only batteries with access caps are filled: use distilled or deionized water and never fill above the level mark. A sealed AGM (VRLA) battery never needs water, and opening it damages the battery and voids the warranty (Odyssey).",
   "Corrosion comes off with a wire brush on metal and a wet rag elsewhere, wearing rubber gloves; Odyssey warns against solvents and other chemicals on AGM cases, and Optima suggests one tablespoon of baking soda in a cup of hot water for flooded-battery terminals.",
   "Replacement: ignition off, disconnect the negative cable first and the positive second, inspect the cables, seat and clamp the new battery in the tray, connect positive first and negative last, and torque the terminals to spec.",
   "The new battery must match the original's cold-start capacity; Odyssey installs an AGM battery only at 12.65 V or more and charges it first if lower."
  ],
  "car": "Volvo requires an AGM battery with 800 A CCA on start/stop engines. Its steps add removing the front and rear covers, the vent hose and the clamp screw, and waiting 5 minutes after switching off before disconnecting; the manual's maintenance page also describes opening cell caps to add distilled water, which battery makers say a sealed AGM never needs.",
  "src": [
   [
    "Battery Visual Inspection & Performance Testing for Starters & Alternators | DENSO",
    "https://www.densoautoparts.com/battery-visual-inspection-performance-testing-for-starters-alternators/"
   ],
   [
    "ODYSSEY Installation, Operation and Maintenance Manual (EnerSys)",
    "https://www.enersys.com/4a5285/globalassets/documents/product-documentation/odyssey/_multi/amer/odyssey-installation-operation-and-maintenance-manual.pdf"
   ],
   [
    "How Do I Know When My Car Battery Needs Replacing? - optimabatteries",
    "https://www.optimabatteries.com/experience/blog/how-do-i-know-when-my-car-battery-needs-replacing"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – handling, maintenance, changing; Battery specifications (pp. 352–355, 389)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says the negative cable is disconnected first when removing a battery. Technician B says the positive cable is connected first when installing one. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Volvo's removal steps detach the black negative cable before the red positive, and its installation steps connect the red positive before the black negative.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – handling, maintenance, changing; Battery specifications (pp. 352–355, 389)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Which service is LEAST likely to be needed on a sealed AGM battery?",
    "o": [
     "Cleaning terminal corrosion with a wire brush",
     "Checking the hold-down for looseness",
     "Adding distilled water to the cells",
     "Inspecting the case for swelling"
    ],
    "a": 2,
    "why": "Odyssey says its sealed AGM batteries never need water added and that opening the cover damages the battery.",
    "src": [
     "ODYSSEY Installation, Operation and Maintenance Manual (EnerSys)",
     "https://www.enersys.com/4a5285/globalassets/documents/product-documentation/odyssey/_multi/amer/odyssey-installation-operation-and-maintenance-manual.pdf"
    ]
   }
  ]
 },
 "F8": {
  "body": [
   "Slow, low-amp charging limits heat. Interstate notes flooded batteries are stressed above about 10 A, while AGM batteries can take 30–50 A; charge time is roughly amp-hours divided by charger amps (70 Ah at 5 A is about 14 hours, at 20 A about 3.5 hours).",
   "AGM batteries need the charger's AGM (Absorbed) setting: above about 15 V an AGM can overheat and vent through its safety valve, and Odyssey says over 15.0 V causes irreversible damage. Optima advises against gel settings on its AGM batteries.",
   "Manual chargers keep pushing current until disconnected and must be watched with the ammeter, a voltmeter or a hydrometer; automatic chargers switch to a maintain (float) mode when the battery is full (Schumacher).",
   "Optima recommends charging its batteries at no more than 10 A and floating at 13.2–13.8 V with at most 1 A; Odyssey's float voltage is 13.6 V at 77°F.",
   "Charge in a ventilated area with eye protection and no jewelry; never charge a frozen battery (Clore), and Odyssey says not to charge above 104°F (40°C).",
   "Volvo's rules for the V60 override generic advice: never use a quick charger, only a traditional charger; never connect a charger to the battery negative terminal, only the chassis ground point; and disconnect the battery from the car when charging directly at its posts."
  ],
  "car": "The V60 manual forbids quick chargers and the battery negative post for charger connections. Start/stop cars use an AGM battery, so the charger should be on its AGM setting; AGM makers' high-current figures do not override Volvo's quick-charger ban.",
  "src": [
   [
    "Here's How to Charge an AGM Battery and Why It's Different | Interstate Batteries",
    "https://www.interstatebatteries.com/blog/how-to-charge-an-agm-battery"
   ],
   [
    "ODYSSEY Installation, Operation and Maintenance Manual (EnerSys)",
    "https://www.enersys.com/4a5285/globalassets/documents/product-documentation/odyssey/_multi/amer/odyssey-installation-operation-and-maintenance-manual.pdf"
   ],
   [
    "Nevermind your vector, Victor. What's your voltage? - optimabatteries",
    "https://www.optimabatteries.com/experience/blog/nevermind-your-vector-victor.-what's-your-voltage"
   ],
   [
    "An Introduction to Battery Chargers | Schumacher Electric",
    "https://www.schumacherelectric.com/blog/intro-guide-to-battery-chargers/"
   ],
   [
    "Jump Starting 101 - Clore Automotive",
    "https://cloreautomotive.com/jump-starting-101/"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – handling, maintenance (pp. 352–353); Battery specifications (p. 389)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says the AGM battery in a 2016 V60 may be fast-charged because AGM batteries accept high current. Technician B says Volvo allows only traditional battery chargers on this car. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Volvo's manual says never to use a quick charger on the battery and to use only traditional chargers.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – handling (p. 352)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "A standard charger holds an AGM battery at 16 V. The most likely result is:",
    "o": [
     "A faster, complete charge with no harm",
     "Irreversible battery damage",
     "Removal of sulfation with no side effects",
     "An accurate state-of-charge reading"
    ],
    "a": 1,
    "why": "Odyssey says charging voltages higher than 15.0 V cause irreversible damage to its AGM batteries.",
    "src": [
     "ODYSSEY Installation, Operation and Maintenance Manual (EnerSys)",
     "https://www.enersys.com/4a5285/globalassets/documents/product-documentation/odyssey/_multi/amer/odyssey-installation-operation-and-maintenance-manual.pdf"
    ]
   }
  ]
 },
 "F9": {
  "body": [
   "Cables are checked for frayed strands, damaged insulation, corrosion and acid damage. A good cable bends freely; popping or crackling when it is flexed means internal corrosion and the cable should be replaced (Denso).",
   "Every connection in the path counts: battery clamps, frame and body grounds, and the connections at the starter, solenoid and alternator.",
   "Hold-downs must keep the battery secure without being overtightened; loose hold-downs, loose connections and case swelling are part of routine inspection (Odyssey).",
   "Flooded-battery corrosion is cleaned with a wire brush and baking soda solution (one tablespoon per cup of hot water, Optima). Odyssey says sealed AGM batteries should show little corrosion and are cleaned with a wire brush on metal and a wet rag elsewhere, without chemicals.",
   "A visual check cannot show resistance inside a cable or connector; Delco Remy calls voltage-drop testing the only sure check of the current path, and Fluke notes burnt or blistered body-ground insulation means starter current has overheated it.",
   "Cables are sized for the current they carry, and Odyssey suggests a heavier gauge for runs longer than six feet; terminals are torqued to the battery or vehicle maker's figure."
  ],
  "car": "On the V60 one screw holds the battery clamp, a ventilation hose runs from the battery to a body vent and must be refitted correctly, and the manual says to check that the cables are correctly connected and tightened. The rally bar (22 ft-lb) is fitted only on R-Design models.",
  "src": [
   [
    "Battery Visual Inspection & Performance Testing for Starters & Alternators | DENSO",
    "https://www.densoautoparts.com/battery-visual-inspection-performance-testing-for-starters-alternators/"
   ],
   [
    "ODYSSEY Installation, Operation and Maintenance Manual (EnerSys)",
    "https://www.enersys.com/4a5285/globalassets/documents/product-documentation/odyssey/_multi/amer/odyssey-installation-operation-and-maintenance-manual.pdf"
   ],
   [
    "How Do I Know When My Car Battery Needs Replacing? - optimabatteries",
    "https://www.optimabatteries.com/experience/blog/how-do-i-know-when-my-car-battery-needs-replacing"
   ],
   [
    "Tech Tip: Checking Voltage Drops | Delco Remy",
    "https://www.delcoremy.com/the-latest/2013/june/tech-tip-checking-voltage-drops"
   ],
   [
    "Diagnosing Voltage Drops: Electrical Automotive Troubleshooting | Fluke",
    "https://www.fluke.com/en-au/learn/blog/automotive/electrical-automotive-troubleshooting"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – handling, maintenance, changing; Battery specifications (pp. 352–355, 389)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A battery cable makes a crackling sound when it is bent. The most likely cause is:",
    "o": [
     "Normal stiffness of heavy-gauge cable",
     "Internal corrosion, so the cable should be replaced",
     "A loose battery hold-down",
     "An overcharged battery"
    ],
    "a": 1,
    "why": "Denso says popping or crackling sounds while bending a battery cable indicate corrosion and the cable should be replaced.",
    "src": [
     "Battery Visual Inspection & Performance Testing for Starters & Alternators | DENSO",
     "https://www.densoautoparts.com/battery-visual-inspection-performance-testing-for-starters-alternators/"
    ]
   },
   {
    "q": "Technician A says a cable that looks clean can still have excessive resistance inside it. Technician B says a voltage drop test is the way to confirm the current path. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Delco Remy says a visual inspection does not show what is happening inside cables or connections and that voltage drop testing is the only sure method.",
    "src": [
     "Tech Tip: Checking Voltage Drops | Delco Remy",
     "https://www.delcoremy.com/the-latest/2013/june/tech-tip-checking-voltage-drops"
    ]
   }
  ]
 },
 "F10": {
  "body": [
   "Before jumping, confirm both systems are 12 V, wear eye protection, make sure two vehicles are not touching, and keep sparks and flames away, because batteries give off flammable, explosive hydrogen.",
   "With the ignition off, the positive (red) lead goes to the dead battery's positive terminal or the maker's remote starting point, and the negative (black) lead goes last to a heavy, non-moving engine or frame ground, never to fuel parts, moving parts or sheet-metal body panels.",
   "Clore calls the negative battery post an unsafe final connection because a spark there can ignite battery gases. Interstate's jump-pack guide still shows the negative post; Volvo forbids it on this car.",
   "With two vehicles, start the booster's engine first, then the disabled one. With a jump pack, Clore limits cranking to 6 seconds, then a 3-minute cool-down to protect the starter.",
   "After the engine starts, remove the negative (ground) clamp first, then the positive, keeping the clamps away from each other and from metal.",
   "A jump start does not fix the cause; the battery and charging system should be tested afterward (Interstate)."
  ],
  "car": "Volvo's V60 steps: ignition to mode 0, red cable to the booster's positive and then to the V60's positive post under its folding cover, black from the booster's negative to the ground point at the top of the right engine mount (outer screw), never the battery negative. A dead battery also prevents the electric parking brake from being applied or released.",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Jump starting (p. 259); Battery – handling (p. 352)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Jump Starting 101 - Clore Automotive",
    "https://cloreautomotive.com/jump-starting-101/"
   ],
   [
    "How to Use a Portable Jump Starter or Jump Box | Interstate Batteries",
    "https://www.interstatebatteries.com/blog/how-to-use-a-jump-starter"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Transmission – shiftlock override (footnote, p. 264)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Where does Volvo say the black jumper cable connects on a 2016 V60?",
    "o": [
     "The battery's negative terminal",
     "The ground point at the top of the right engine mount, outer screw",
     "Any painted body panel",
     "The fuel rail"
    ],
    "a": 1,
    "why": "Volvo's jump-starting steps connect the black cable to the ground point at the right engine mount (top, outer screw) and say the battery's negative terminal must never be used.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Jump starting (p. 259); Battery – handling (p. 352)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Technician A says to remove the negative clamp from the vehicle ground first once the engine starts. Technician B says that if the engine does not start within 6 seconds on a jump pack, cranking should continue until it does. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Clore disconnects the negative clamp from the vehicle ground first and says to let the jump starter cool for 3 minutes if the vehicle has not started within 6 seconds.",
    "src": [
     "Jump Starting 101 - Clore Automotive",
     "https://cloreautomotive.com/jump-starting-101/"
    ]
   }
  ]
 },
 "F11": {
  "body": [
   "The starter current-draw test measures the amps the starter pulls while cranking, normally with an inductive clamp around the battery cable. Delco Remy zeroes the clamp first, keeps the jaws fully closed, and points the jaw arrow in the direction of current flow.",
   "The battery must be good and fully charged first, because starting-system results depend on it (Midtronics). Disable ignition or fuel so the engine cranks without starting, and crank only a few seconds (Fluke uses 4 to 5).",
   "Midtronics gives 150 to 400 A as a typical cranking draw, depending on the vehicle, engine size and temperature; the vehicle maker's specification is the figure to compare against.",
   "High draw with slow cranking points to a failing starter (worn brushes, damaged bearings or a failing armature) or to cold, thick oil, which Midtronics says can make the starter work two to three times harder.",
   "Resistance in the circuit lowers both voltage and current (Fluke), so slow cranking with low draw calls for voltage drop tests on the positive and ground cables.",
   "A weak battery and a failing starter show nearly the same symptoms (slow cranking, clicking, intermittent no-start), so both are tested before either is replaced."
  ],
  "car": null,
  "src": [
   [
    "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
    "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
   ],
   [
    "Battery Health and Starter Motor Failure | Midtronics",
    "https://www.midtronics.com/blog/battery-health-starter-motor-correlation/"
   ],
   [
    "Midtronics MDX-650P Battery Conductance & System Analyzer Instruction Manual",
    "https://www.midtronics.com/wp-content/uploads/2019/06/MDX-650-EN-Instruction-Manual.pdf"
   ],
   [
    "How to Check Starter Circuit Voltage Drop with a Multimeter | Fluke",
    "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-check-starter-circuit-voltage-drop-with-a-multimeter"
   ],
   [
    "Diagnosing Voltage Drops: Electrical Automotive Troubleshooting | Fluke",
    "https://www.fluke.com/en-au/learn/blog/automotive/electrical-automotive-troubleshooting"
   ]
  ],
  "qs": [
   {
    "q": "A car cranks slowly. The battery tests good and fully charged, and both cable voltage drops are within limits, but starter current draw is well above specification. Which is most likely?",
    "o": [
     "A corroded positive battery cable",
     "A discharged battery",
     "A failing starter with worn brushes or bearings",
     "A loose engine ground strap"
    ],
    "a": 2,
    "why": "Midtronics says a failing starter with worn brushes, damaged bearings or a failing armature draws excessive current; the battery and cable tests rule out the other choices.",
    "src": [
     "Battery Health and Starter Motor Failure | Midtronics",
     "https://www.midtronics.com/blog/battery-health-starter-motor-correlation/"
    ]
   },
   {
    "q": "Technician A says a clamp-on ammeter should be zeroed before the starter draw test. Technician B says the jaws can be left slightly open around a large battery cable. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Delco Remy says to zero the clamp-on meter before use and make sure the jaws are completely closed during use.",
    "src": [
     "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
     "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
    ]
   }
  ]
 },
 "F12": {
  "body": [
   "The starter control circuit is the low-current path that tells the starter to engage: from the battery through the start switch and any relay or magnetic switch to the solenoid's S terminal, and back to the battery.",
   "Delco Remy notes that too much voltage loss in this circuit can make the solenoid pull in and drop out repeatedly (chatter) or not engage at all, which also damages the solenoid's contact disc and terminals; a deeply discharged battery can cause the same symptom.",
   "In Delco Remy's solenoid circuit test, a carbon pile loads the switch lead to 100 A and a voltmeter reads from the solenoid BAT terminal to that lead; on a 12-volt system the loss must not exceed 1.0 V, and the wiring alone must not exceed 0.8 V.",
   "High loss points to loose or corroded terminals, wire that is too small, a switch mounted too far from the starter, or a worn switch, and those parts are repaired or replaced.",
   "Hella lists a starter that keeps running after the key or button is released as a faulty ignition switch or relay; the engine must be shut off at once and the switch and relay checked.",
   "For any cranking voltage-drop test, Fluke advises disabling ignition or fuel so the engine cannot start, setting park or neutral with the parking brake on, and keeping hands and leads away from moving parts."
  ],
  "car": "On the 2016 V60 with Start/Stop, the 30 A starter motor relay is in the engine compartment cold-zone fuse box, where Volvo says positions A1, A2 and 1–11 are relays or circuit breakers for a trained Volvo technician only. Pressing START/STOP ENGINE runs the starter until the engine starts, for at most 10 seconds per try.",
  "src": [
   [
    "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
    "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
   ],
   [
    "Checking the starter - Causes of failure, troubleshooting | HELLA",
    "https://www.hella.com/techworld/us/technical/car-electronics-and-electrics/starting-and-charging-system/checking-the-starter/"
   ],
   [
    "How to Check Starter Circuit Voltage Drop with a Multimeter | Fluke",
    "https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-check-starter-circuit-voltage-drop-with-a-multimeter"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Starting the engine (p. 255); Fuses – engine compartment (p. 359); Fuses – engine compartment cold zone (Start/Stop only) (pp. 365–366)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "With a good, fully charged battery, a starter solenoid clicks in and out rapidly while the start switch is held. Which is the most likely cause?",
    "o": [
     "Excessive voltage loss in the solenoid control circuit",
     "A damaged flywheel ring gear",
     "An overcharging alternator",
     "A slipping accessory drive belt"
    ],
    "a": 0,
    "why": "Delco Remy says excessive voltage loss in the solenoid circuit can make the solenoid shift in and out (chatter), resulting in a no-start.",
    "src": [
     "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
     "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
    ]
   },
   {
    "q": "A 12-volt solenoid circuit shows a 1.6 V loss under Delco Remy's 100 A load test. Technician A says loose or corroded terminals or undersized wire could cause this. Technician B says the starter should be replaced because the circuit failed. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "The limit is 1.0 V; Delco Remy blames excessive loss on terminals, wire size, switch location or a worn switch, and sends the technician to the wiring and switch tests rather than to starter replacement.",
    "src": [
     "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
     "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
    ]
   }
  ]
 },
 "F13": {
  "body": [
   "Delco Remy checks the battery, cables and switch circuits before blaming the starter; if all of them pass and the engine still cranks poorly, the fault is the starter or the engine, and if a new starter does not fix it, the engine has a mechanical problem.",
   "Denso's removal order: disconnect the negative battery cable first, label each wire, disconnect the battery cable and the control wire at the solenoid, loosen the mounting bolts, then support the starter while removing them and note each bolt's size and location.",
   "With the starter out, inspect every tooth of the flywheel or flex plate, through the starter opening if there is no inspection cover; Delco Remy replaces the starter for a damaged pinion, and replaces the ring gear for a damaged ring gear while expecting the pinion to be damaged too.",
   "Compare the new starter with the old one: case, nose cone, mounting offsets and hole locations, connector positions and nose cone clocking (Denso). Dixie adds cleaning oil and corrosion off the mounting surface and moving heat shields, locating pins and alignment sleeves to the new unit.",
   "Torque the mounting bolts and terminal nuts to the vehicle maker's specifications, route the harness clear of other parts, reconnect the negative cable last, then start the engine several times, including once it is hot."
  ],
  "car": "Volvo's 2016 V60 manual warns never to disconnect the battery while the engine is running or the key is in the ignition, and after three failed start attempts to wait about 3 minutes so the battery can recover. The manual has no starter removal procedure, so the V60's bolt torques are unconfirmed here.",
  "src": [
   [
    "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
    "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
   ],
   [
    "Starter Removal & Installation | DENSO Auto Parts",
    "https://densoautoparts.com/?p=239077"
   ],
   [
    "Dixie Electric Tech Tips: Starter Installation Guide (TSB_021)",
    "https://cdn.motorcarparts.com/dixie/quickconnect/techtip/pdfs/TSB_021.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Starting the engine (p. 255); Battery – maintenance (p. 353)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A starter was replaced after the battery, cables and control circuit all tested good, but the engine still cranks slowly. What is the most likely cause?",
    "o": [
     "A mechanical problem in the engine",
     "The new starter needs a break-in period",
     "The alternator is undercharging",
     "The negative cable was reconnected first"
    ],
    "a": 0,
    "why": "Delco Remy says that if the engine still does not crank properly after the starter is replaced, look for a mechanical problem in the engine.",
    "src": [
     "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
     "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
    ]
   },
   {
    "q": "Technician A says the negative battery cable is disconnected before removing a starter. Technician B says the flywheel teeth can be inspected through the starter mounting opening when no inspection plate is available. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Denso's starter procedure begins by disconnecting the negative battery cable and calls for inspecting all flywheel or flex plate teeth through the starter port if there is no inspection plate.",
    "src": [
     "Starter Removal & Installation | DENSO Auto Parts",
     "https://densoautoparts.com/?p=239077"
    ]
   }
  ]
 },
 "F14": {
  "body": [
   "Test the battery first: Denso wants it fully charged (12.6 V) with clean cables, terminals and grounds, and Delco Remy wants it load tested and above 12.4 V with no load before the alternator is judged.",
   "Denso's output check: at about 2,000 rpm, voltage at the alternator and at the battery should be 13–15 V, then the test is repeated with headlights, blower and defrosters on; refer to the vehicle maker's specification.",
   "Delco Remy's current test loads the system with a carbon pile until an inductive ammeter on the output wire reads its highest value; output must be within 10% of the rating stamped on the alternator, and an output over 15.5 V means the alternator (internal regulator) is replaced.",
   "Wiring is checked by voltage drop: Denso allows 0.2 V or less on the positive side (output stud to battery +) and on the negative side (alternator case to battery −) at 2,000 rpm with loads on.",
   "Undercharge shows as slow cranking, low voltmeter readings and dim lights or slow turn signals; overcharge as high readings, a bad-smelling or acid-spewing battery and bright or burned-out bulbs (Delco Remy). For no charge, Denso lists a loose or worn belt, bad battery connections, a blown fuse or fusible link, wiring faults, a failed alternator or too much electrical load."
  ],
  "car": "The 2016 V60 manual says the 'Generator not charging' symbol comes on while driving when the electrical system has a fault, and to contact a Volvo workshop. Hella's charging test is shown on a V60 with Start-Stop, where the engine control module sets charging voltage at the central electronics module's request; whether that matches the T5 Drive-E exactly is unconfirmed.",
  "src": [
   [
    "Charging System Diagnosis - DENSO Auto Parts",
    "https://www.densoautoparts.com/charging-system-diagnosis"
   ],
   [
    "Charging System Troubleshooting | DENSO Auto Parts",
    "https://densoautoparts.com/?p=238978"
   ],
   [
    "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
    "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Information displays – warning symbols (pp. 74–75)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Service work on the charging system | HELLA",
    "https://www.hella.com/techworld/us/technical/car-electronics-and-electrics/starting-and-charging-system/service-work-on-the-charging-system/"
   ]
  ],
  "qs": [
   {
    "q": "At about 2,000 rpm with loads off, a voltmeter at a cool, good battery's alternator reads 15.9 V. The alternator has an internal regulator. According to Delco Remy, what is the repair?",
    "o": [
     "Replace the alternator",
     "Tighten the drive belt",
     "Replace the battery",
     "Clean the battery terminals"
    ],
    "a": 0,
    "why": "Delco Remy's overcharge chart and replacement criteria call for replacing the alternator when output voltage exceeds 15.5 V and the regulator is internal.",
    "src": [
     "Delco Remy Diagnostic Procedures Manual for Starters and Alternators",
     "https://www.delcoremy.com/getmedia/30ff0e99-7084-451b-8f2a-6745dd18a3b5/DelcoRemy_DiagnosticManual_Updated_Digital.pdf.aspx"
    ]
   },
   {
    "q": "A battery is not being charged. Technician A says a reading of 0.5 V between the alternator output stud and battery positive at 2,000 rpm with loads on is acceptable. Technician B says a loose or worn drive belt can cause this complaint. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Denso allows 0.2 V or less on the positive side of the charging circuit and lists insufficient belt tension or a worn belt as a cause of batteries not charging.",
    "src": [
     "Charging System Troubleshooting | DENSO Auto Parts",
     "https://densoautoparts.com/?p=238978"
    ]
   }
  ]
 },
 "F15": {
  "body": [
   "Gates says modern EPDM belts rarely crack, so the old rule of three cracks in three inches does not apply; wear shows as rib material loss, and as little as 5% loss can cause problems.",
   "Worn ribs let the belt bottom out in the pulley grooves, causing slip and, when wet, hydroplaning. Gates' belt wear gauge is pressed into the grooves: if it rocks side to side, the belt is worn out; Gates suggests starting belt checks at 60,000 miles.",
   "Automatic tensioners are wear items. With the engine off and cold, swing the arm through its full travel: sticking or roughness means replacement. Side-to-side arm play means a worn pivot bushing (belt tracking problems), and a bouncing or chattering arm while running means a worn damper and a failed tensioner.",
   "Squeal points to low tension; Gates says to confirm the belt is the correct length before replacing the tensioner, and to spin each pulley to check its bearing.",
   "Denso: a belt that is too loose slips and charges irregularly or not at all, while a belt that is too tight damages the alternator bearings.",
   "An overrunning (decoupler) alternator pulley passes drive in one direction only, which cuts belt vibration and wear (Hella); Dixie warns these clutch pulleys have a short life and should be checked whenever an alternator is replaced."
  ],
  "car": "Hella's start-stop service example, shown on a Volvo V60, notes that start-stop systems use alternators with an overrunning pulley; whether the 2016 V60 T5 Drive-E alternator has one is unconfirmed. The owner's manual has no drive belt inspection or replacement interval.",
  "src": [
   [
    "Gates Tech Tip TT002-15: Belt Inspection Changes",
    "https://www.techtips.ie/Gates/belt-inspection-changes.pdf"
   ],
   [
    "Gates Tech Tip TT004-15: Diagnosing Tensioner Failure",
    "https://www.techtips.ie/Gates/diagnosing-tensioner-failure.pdf"
   ],
   [
    "Charging System Diagnosis - DENSO Auto Parts",
    "https://www.densoautoparts.com/charging-system-diagnosis"
   ],
   [
    "Function and assembly of the alternator freewheel clutch explained | HELLA",
    "https://www.hella.com/techworld/us/technical/car-electronics-and-electrics/starting-and-charging-system/function-and-assembly-of-the-alternator-freewheel-clutch/"
   ],
   [
    "Dixie Electric Tech Tips: Alternator Installation Guide (TSB_011)",
    "https://cdn.motorcarparts.com/dixie/quickconnect/techtip/pdfs/TSB_011.pdf"
   ],
   [
    "Service work on the charging system | HELLA",
    "https://www.hella.com/techworld/us/technical/car-electronics-and-electrics/starting-and-charging-system/service-work-on-the-charging-system/"
   ]
  ],
  "qs": [
   {
    "q": "An EPDM serpentine belt at 95,000 miles shows no cracks, but a belt wear gauge pressed into its grooves rocks from side to side. What does this indicate?",
    "o": [
     "The ribs have lost material and the belt should be replaced",
     "The belt is fine because it has no cracks",
     "The tensioner spring is too strong",
     "The belt is the wrong length"
    ],
    "a": 0,
    "why": "Gates says crack counts do not reveal EPDM wear; if the gauge pivots side to side, rib material is gone and the belt's life has expired.",
    "src": [
     "Gates Tech Tip TT002-15: Belt Inspection Changes",
     "https://www.techtips.ie/Gates/belt-inspection-changes.pdf"
    ]
   },
   {
    "q": "With the engine running, an automatic belt tensioner arm bounces and chatters. Which is most likely?",
    "o": [
     "The tensioner's damper is worn and the tensioner has failed",
     "The belt is too short",
     "The alternator is overcharging",
     "The power steering pump is low on fluid"
    ],
    "a": 0,
    "why": "Gates says abnormal chattering or bouncing of the tensioner arm in normal operation means the damper is worn and the tensioner has already failed.",
    "src": [
     "Gates Tech Tip TT004-15: Diagnosing Tensioner Failure",
     "https://www.techtips.ie/Gates/diagnosing-tensioner-failure.pdf"
    ]
   }
  ]
 },
 "F16": {
  "body": [
   "Confirm the alternator is at fault first: Dixie calls for a charged, load-tested battery, a voltage-drop test of the cables under load (over 0.2 V needs attention), a check of fusible links, and an inspection of the belt and decoupler pulley.",
   "Disconnect the battery before removal; Hella warns never to disconnect, short or connect battery terminals while the engine runs, because the voltage spikes can do damage. Denso then labels each wire, releases belt tension (an automatic tensioner is rotated with the proper tool), and supports the alternator while removing its bolts, noting bracket orientation and bolt lengths.",
   "Compare the new unit with the old: pulley offset, size, type and groove count, mounting holes, and connector locations or rear housing clocking (Denso, Dixie).",
   "Fit the bolts, install the belt, set tension and torque to the vehicle maker's specifications, check pulley alignment and harness clearance, and never pry or hammer on the alternator housing (Denso).",
   "Charge a deeply discharged battery before start-up rather than using the new alternator to do it (Dixie). Denso runs the engine 10 minutes to seat a new belt, rechecks tension to the used specification, and retests the charging system."
  ],
  "car": "Volvo's 2016 V60 manual says never to disconnect the battery while the engine is running or the key is in the ignition. The manual has no alternator removal procedure, so V60-specific steps and torques are unconfirmed here.",
  "src": [
   [
    "Dixie Electric Tech Tips: Alternator Installation Guide (TSB_011)",
    "https://cdn.motorcarparts.com/dixie/quickconnect/techtip/pdfs/TSB_011.pdf"
   ],
   [
    "Checking the alternator | HELLA",
    "https://www.hella.com/techworld/us/technical/car-electronics-and-electrics/starting-and-charging-system/checking-the-alternator/"
   ],
   [
    "Alternator Removal & Installation - DENSO Auto Parts",
    "https://www.densoautoparts.com/?p=238945"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Battery – maintenance (p. 353)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "All of these help confirm an alternator needs replacing EXCEPT:",
    "o": [
     "Disconnecting a battery cable with the engine running to see if it stalls",
     "Charging and load testing the battery",
     "Voltage-drop testing the charging cables under load",
     "Checking the fusible links in the charging circuit"
    ],
    "a": 0,
    "why": "Hella says battery terminals must not be disconnected while the engine is running because voltage peaks can cause damage; the other three are standard checks.",
    "src": [
     "Checking the alternator | HELLA",
     "https://www.hella.com/techworld/us/technical/car-electronics-and-electrics/starting-and-charging-system/checking-the-alternator/"
    ]
   },
   {
    "q": "Technician A says that after installing an alternator with a new belt, the engine should idle about 10 minutes and the belt be reset to the used tension specification. Technician B says the alternator housing can be pried on to set belt tension. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Denso calls for a 10-minute idle to break in the belt and readjustment to the used specification, and warns not to pry or hit the alternator housing.",
    "src": [
     "Alternator Removal & Installation - DENSO Auto Parts",
     "https://www.densoautoparts.com/?p=238945"
    ]
   }
  ]
 },
 "F17": {
  "body": [
   "Halogen headlight bulbs must not be touched on the glass: oils from fingers vaporize and leave a deposit that damages the reflector (Volvo).",
   "FMVSS 108 requires each headlamp to be aimable both up-down and left-right without removing vehicle parts, except covers that come off without tools; adjustments must be possible for one person with ordinary tools.",
   "On a visually/optically aimable lower beam, the cutoff is set either on the left at 0.4° below the horizontal line or on the right at the horizontal line; a combined upper beam is not re-aimed separately (FMVSS 108).",
   "Before aiming, Hella checks that the lamps work and the lenses are not chipped, scratched or dull, sets the tire pressures, and loads the driver's seat with a person or 75 kg.",
   "J.W. Speaker's wall method parks the car 25 ft from a wall marked with each headlamp's center, aims on low beam, adjusts vertical aim first and horizontal second, and checks each lamp on its own; the high beam follows the low-beam aim.",
   "Fog and other auxiliary lamps are aimed so their cutoff runs as level as possible along the screen's dividing line (Hella)."
  ],
  "car": "Volvo lists the 2016 V60's halogen low beam as H11 LL, 55 W, and high beam as H9, 65 W; both are owner-replaceable after lifting out the whole headlight housing with the ignition off and the key removed. Active Bending Light bulbs (an option) are for a Volvo technician only because of their high voltage. The manual gives no aiming procedure.",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Bulbs – introduction, headlight housing, cover, low beam, high beam, specifications (pp. 340–347)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "49 CFR 571.108 -- Standard No. 108; Lamps, reflective devices, and associated equipment (eCFR)",
    "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-49?part=571&section=571.108"
   ],
   [
    "Headlamp adjustment – instructions | HELLA",
    "https://hella.com/techworld/us/technical/automotive-lighting/headlight-adjustment"
   ],
   [
    "How to Aim Your Headlights After Installation (J.W. Speaker)",
    "https://info.jwspeaker.com/knowledge/blog/education-center/how-to-aim-headlights-high-low-or-low-beam-headlights"
   ]
  ],
  "qs": [
   {
    "q": "While installing a halogen headlight bulb, a technician holds it by the glass with bare fingers. What is the most likely result?",
    "o": [
     "Finger oils vaporize and leave a deposit that damages the reflector",
     "The bulb will only work on high beam",
     "The headlamp aim shifts to the left",
     "The headlight washer stops working"
    ],
    "a": 0,
    "why": "Volvo cautions never to touch bulb glass with fingers, because grease and oils vaporize in the heat and leave a deposit that damages the reflector.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Bulbs – headlight housing (p. 341)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "Technician A says a visually aimable lower beam with a left-side cutoff is aimed so the cutoff is 0.4° below horizontal. Technician B says FMVSS 108 requires headlamp aim to be adjustable without removing vehicle parts other than covers that come off without tools. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "FMVSS 108 S10.18.9.1.1 sets a left-side cutoff at 0.4° down from the H-H line, and S10.18.1 requires aim inspection and adjustment without removing vehicle parts except tool-free covers.",
    "src": [
     "49 CFR 571.108 -- Standard No. 108; Lamps, reflective devices, and associated equipment (eCFR)",
     "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-49?part=571&section=571.108"
    ]
   }
  ]
 },
 "F18": {
  "body": [
   "Volvo separates bulbs an owner may change from those for a technician; it also says to switch off the ignition before changing any bulb and to see a workshop if an error message stays on after a new bulb is fitted.",
   "A turn signal indicator that flashes faster than normal points to a burned-out turn signal bulb (Volvo). FMVSS 108 requires the turn signal pilot indicator to show a lamp failure by staying on, staying off, or clearly changing its flash rate.",
   "Hella finds that many lamp failures come from moisture: corroded plug connections, oxidized crimp contacts and decayed bulb holders. Water can also wick along a wire under its insulation from an unsealed connector into the lamp.",
   "Hella's repair: cut off corroded crimp contacts, strip about 10 mm, fit heat-shrink crimp contacts, seal the cable entry, clean or replace the lamp base contacts, and never glue or seal a lamp into the body with sealant.",
   "FMVSS 108 sets each lamp's color in its Table I, and any replacement lamp must meet the standard and include every function of the lamp it replaces."
  ],
  "car": "On the 2016 V60, the backup, rear fog and rear turn signal bulbs are changed from inside the cargo area; front side markers, cornering lights, mirror turn signals and approach lights, rear parking/side markers and LED lights are for a Volvo technician. Volvo's documents conflict on the brake light: the taillight drawing labels it LED, while the bulb table lists a 21 W P21W LL brake bulb.",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Bulbs – introduction, taillight housing, specifications (pp. 340, 345, 347); Turn signals (p. 96)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "49 CFR 571.108 -- Standard No. 108; Lamps, reflective devices, and associated equipment (eCFR)",
    "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-49?part=571&section=571.108"
   ],
   [
    "Condensation in headlight – troubleshooting | HELLA",
    "https://www.hella.com/techworld/us/technical/automotive-lighting/condensation-in-headlight/"
   ]
  ],
  "qs": [
   {
    "q": "When the driver signals a left turn, the dash indicator flashes much faster than normal. Right turns are normal. What is the most likely cause?",
    "o": [
     "A burned-out left turn signal bulb",
     "A failed hazard warning switch",
     "An overcharging alternator",
     "A blown horn fuse"
    ],
    "a": 0,
    "why": "Volvo says a turn signal indicator flashing faster than normal means a turn signal bulb has burned out, and FMVSS 108 requires a lamp failure to change the pilot indicator's signal.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Turn signals (p. 96)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "A tail lamp keeps failing; its socket has green corrosion. Technician A says to replace the corroded crimp contacts and seal the cable entry. Technician B says to seal the lamp to the body with sealant so water cannot get in. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Hella replaces corroded crimp contacts and seals cable ducts, but says recessed lamps should never be fitted or sealed with sealant or adhesive.",
    "src": [
     "Condensation in headlight – troubleshooting | HELLA",
     "https://www.hella.com/techworld/us/technical/automotive-lighting/condensation-in-headlight/"
    ]
   }
  ]
 },
 "F19": {
  "body": [
   "A light mist inside a lamp lens can be normal: warm air leaves through the vents when the lamp is on, humid air is drawn back in as it cools, and the mist should clear after the lamp has been on for a while (Hella).",
   "Water droplets on the inside of the lens are a different matter. Hella checks the vents for blockage, dries the lamp with oil-free compressed air, and replaces the lamp if water collects again.",
   "Most headlamp lenses are now polycarbonate with a scratch-resistant coating. Hella warns never to wipe them with a dry cloth and notes that harsh cleaners can destroy them.",
   "Before aiming, Hella checks lenses for stone chips, scratches and dullness. After aiming, if a halogen low beam's measured glare clearly exceeds 1.0 lux, Hella says the headlamp must be replaced.",
   "FMVSS 108 requires original and replacement headlamp lenses to carry the 'DOT' mark; a replacement lens must also be marked with the maker and part number of the headlamp it fits and with the lens maker's name. Plastic headlamp lenses must pass the standard's abrasion test."
  ],
  "car": "Volvo's 2016 V60 manual says condensation can form briefly inside the headlights, fog lights or taillights, is normal, and usually clears soon after the lights are switched on. When a headlight housing is removed, Volvo says to set it on a soft surface so the lens is not scratched.",
  "src": [
   [
    "Condensation in headlight – troubleshooting | HELLA",
    "https://www.hella.com/techworld/us/technical/automotive-lighting/condensation-in-headlight/"
   ],
   [
    "Headlight lens components, types & regulations | HELLA",
    "https://www.hella.com/techworld/us/technical/automotive-lighting/headlights/"
   ],
   [
    "Headlamp adjustment – instructions | HELLA",
    "https://hella.com/techworld/us/technical/automotive-lighting/headlight-adjustment"
   ],
   [
    "49 CFR 571.108 -- Standard No. 108; Lamps, reflective devices, and associated equipment (eCFR)",
    "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-49?part=571&section=571.108"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Bulbs – introduction (p. 340); Bulbs – headlight housing (pp. 341–342)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "On cool, humid mornings a light mist forms inside a taillight lens and clears after the lights have been on for a while. There are no water droplets. What is the correct action?",
    "o": [
     "No repair; this condensation is normal",
     "Replace the taillight assembly",
     "Seal the vents with silicone",
     "Replace the bulb with a higher wattage bulb"
    ],
    "a": 0,
    "why": "Volvo and Hella both describe temporary condensation that clears with the lights on as normal; only pooled water or droplets need repair.",
    "src": [
     "Condensation in headlight – troubleshooting | HELLA",
     "https://www.hella.com/techworld/us/technical/automotive-lighting/condensation-in-headlight/"
    ]
   },
   {
    "q": "Water keeps collecting inside a headlamp even after its vents were cleared and it was dried with oil-free compressed air. What is the correct repair?",
    "o": [
     "Replace the lamp",
     "Drill a drain hole in the lens",
     "Polish the lens",
     "Aim the headlamp lower"
    ],
    "a": 0,
    "why": "Hella says that if water still collects after the vents are checked and the lamp is dried with compressed air, the lamp has to be replaced.",
    "src": [
     "Condensation in headlight – troubleshooting | HELLA",
     "https://www.hella.com/techworld/us/technical/automotive-lighting/condensation-in-headlight/"
    ]
   }
  ]
 },
 "F20": {
  "body": [
   "Volvo's function check: every indicator and warning symbol lights in ignition mode II or at engine start. After start-up all go out except the parking brake symbol while the brake is applied. Without starting, all go out after 5 seconds except the malfunction indicator and low oil pressure symbols.",
   "Denso describes a normal charge lamp: on with the ignition on and engine off, then out shortly after start-up. Some charging systems will not work properly if the charge lamp bulb has failed.",
   "Denso's voltmeter readings: 12.0–12.6 V with the ignition on and engine off, and 13.0–14.5 V running. Engine off, below 12 V suggests undercharging, a low battery or poor wiring; running, below 13.2 V suggests a failed alternator or poor wiring, and above 14.5 V a bad battery, failed regulator or poor connections.",
   "FMVSS 108 requires an upper beam indicator at least the size of a 3/16 in circle, and an inside turn signal pilot indicator that shows green and flashes at the same rate as the lamps.",
   "Volvo's 'Time for regular maintenance' message is timed by miles driven, months since the last service and engine running time; 'Maintenance overdue' follows if intervals are missed. No owner reset procedure was found in the sources, so the reset method is unconfirmed."
  ],
  "car": "On the 2016 V60, the red warning symbol means a safety or drivability problem: stop safely and read the message. With Connected Service Booking, if the owner accepts a booking, Volvo switches off the service reminder light remotely; if not, the light stays on.",
  "src": [
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Indicator and warning symbols – function check (p. 70); Information displays – warning symbols (pp. 74–75); Information display – messages (p. 114); Connected Service Booking (pp. 331–332)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Charging System Diagnosis - DENSO Auto Parts",
    "https://www.densoautoparts.com/charging-system-diagnosis"
   ],
   [
    "49 CFR 571.108 -- Standard No. 108; Lamps, reflective devices, and associated equipment (eCFR)",
    "https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-49?part=571&section=571.108"
   ]
  ],
  "qs": [
   {
    "q": "With the ignition on and the engine not running, a dash voltmeter reads 11.6 V. According to Denso, this most likely indicates:",
    "o": [
     "A low battery, undercharging, or poor wiring connections",
     "A normal reading",
     "A failed regulator causing overcharge",
     "A gauge that should read 14.5 V with the engine off"
    ],
    "a": 0,
    "why": "Denso gives 12.0–12.6 V as normal with the ignition on and engine off, and says readings below 12 V can mean insufficient charging, a low battery, or poor wiring.",
    "src": [
     "Charging System Diagnosis - DENSO Auto Parts",
     "https://www.densoautoparts.com/charging-system-diagnosis"
    ]
   },
   {
    "q": "On a 2016 V60, Technician A says that after the engine starts, all warning symbols should go out except the parking brake symbol if the brake is still applied. Technician B says the malfunction indicator lamp goes out 5 seconds after ignition mode II even if the engine is not started. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Volvo says all symbols go out after start-up except the parking brake symbol; in mode II without starting, all go out after 5 seconds except the malfunction indicator and low oil pressure symbols.",
    "src": [
     "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Indicator and warning symbols – function check (p. 70)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "F21": {
  "body": [
   "Hella's diagnosis order: check for voltage at the horn connector, then the ground, then the horn itself. With voltage present, a horn that is silent or only hums usually has a torn or blocked diaphragm and is replaced.",
   "Check the fuse first; hairline cracks can be invisible, so Hella confirms the fuse with a multimeter and cleans corroded fuse contacts.",
   "With no voltage at the horn, check the harness for continuity; breaks are common where the wire flexes, near connectors and where it passes from the body into the engine bay.",
   "A weak, distorted or irregular sound usually means a poor ground or oxidized connectors. A jumper wire to ground isolates a bad ground point, which is then cleaned and protected with contact grease.",
   "If voltage and ground are good but the button does nothing, test the horn switch or steering wheel slip ring with a multimeter; disconnect the battery first and follow airbag safety rules.",
   "A replacement horn is mounted facing forward, sheltered from splash water, and clear of body parts so it can vibrate. Hella's example: a 66 W pair of horns draws about 11 A at 12 V, so the wiring, relay and fuse must suit the load."
  ],
  "car": "On the 2016 V60, the horn sounds when the steering wheel hub is pressed, and the horn fuse is 15 A in the engine compartment fuse box.",
  "src": [
   [
    "HELLA horns and fanfares: identifying faults and correctly eliminating them | HELLA",
    "https://www.hella.com/techworld/uk/lounge/hella-horns-and-fanfares-identifying-faults-and-correctly-eliminating-them/"
   ],
   [
    "Replacing the horn - Instructions | HELLA",
    "https://www.hella.com/techworld/us/technical/car-electronics-and-electrics/car-horn-replacement/"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Steering wheel – horn (p. 88); Fuses – engine compartment (p. 359)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A horn produces only a low hum. Battery voltage and a good ground are present at its connector. What is the most likely cause?",
    "o": [
     "A faulty horn with a torn or blocked diaphragm",
     "A blown horn fuse",
     "An open horn relay coil",
     "A broken wire between the relay and the horn"
    ],
    "a": 0,
    "why": "Hella says that if voltage is present but the horn is silent or only hums, the horn itself, usually its diaphragm, is faulty and should be replaced.",
    "src": [
     "HELLA horns and fanfares: identifying faults and correctly eliminating them | HELLA",
     "https://www.hella.com/techworld/uk/lounge/hella-horns-and-fanfares-identifying-faults-and-correctly-eliminating-them/"
    ]
   },
   {
    "q": "A horn sounds weak and uneven. Technician A says a corroded ground point could cause this. Technician B says a jumper wire from the horn to a good ground can confirm it. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Hella links a weak, distorted or irregular signal to corroded or dirty grounds and suggests a quick jumper-cable test to confirm the ground point is at fault.",
    "src": [
     "HELLA horns and fanfares: identifying faults and correctly eliminating them | HELLA",
     "https://www.hella.com/techworld/uk/lounge/hella-horns-and-fanfares-identifying-faults-and-correctly-eliminating-them/"
    ]
   }
  ]
 },
 "F22": {
  "body": [
   "A wiper system is a DC motor, usually under the hood near the firewall, driving a linkage that turns rotation into a sweep, plus spring-loaded arms whose down-force is matched to the blade and glass (Trico).",
   "Trico lists louder motor noise, slower wiping, intermittent operation and wipers stalling mid-glass as signs of motor failure. An arm that stops or moves intermittently may have a loose pivot nut, which is tightened to the specified torque.",
   "Replace blades when they streak (torn, bent or sun-dried rubber), squeak (grime, dry glass, or worn rubber letting the frame touch the glass) or chatter (heat or cold set); Trico's general rule is every six months.",
   "To fit blades, use the maker's sizes (too long can scratch the glass), protect the windshield in case the arm snaps back, remove the rubber's plastic protector, click the blade in untwisted, then test at every speed with washer fluid; never run wipers dry.",
   "Hella lists washer faults as a bad power supply or connection, a jammed motor, a pump cracked by impact or frost, damaged or clogged hoses, a dirty tank, unsuitable cleaning agents, a leaking pump-to-tank seal, and a clogged or faulty nozzle or non-return valve. Dual-outlet pumps reverse direction to feed the front or rear."
  ],
  "car": "On the 2016 V60, the wipers are put in the service position by switching the ignition to mode I and off, then holding the right steering wheel lever up for at least 1 second within 3 seconds; the driver's blade is longer than the passenger's. The windshield and optional headlight washers share one reservoir on the driver's side, and Volvo calls for its washer fluid or an equivalent with a pH of 6–8, with antifreeze in cold weather.",
  "src": [
   [
    "How Windshield Wipers Work: Components and Mechanisms (TRICO)",
    "https://www.tricoproducts.com/resources/how-windshield-wipers-work-components-and-mechanisms.html"
   ],
   [
    "Four Signs You Should Replace Your Wiper Blades (TRICO)",
    "https://www.tricoproducts.com/resources/four-signs-you-should-replace-your-wiper-blades.html"
   ],
   [
    "How to Replace Windshield Wipers: Step-by-Step Guide | TRICO",
    "https://www.tricoproducts.com/resources/how-to-replace-your-windshield-wipers.html"
   ],
   [
    "Brief Information: Washer pumps (HELLA)",
    "https://www.hella.com/forvia-us/assets/documents/BI_Washer_Pumps_2026.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Web Edition, Model Year 2016, US (TP 20238): Windshield wipers and washers (pp. 98–100); Wiper blades – service position, windshield, tailgate (pp. 348–350); Engine compartment – washer fluid (p. 350)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "When the wipers are switched on, the driver's arm moves only intermittently and sometimes stops partway, while the passenger arm works normally. Which is most likely?",
    "o": [
     "A loose attachment nut on the wiper arm pivot shaft",
     "Worn wiper blade rubber",
     "A blown washer pump fuse",
     "A clogged washer nozzle"
    ],
    "a": 0,
    "why": "Trico says intermittent arm travel, or an arm stopping between strokes, may mean the arm's attachment nut on the pivot shaft is loose and needs tightening to the specified torque.",
    "src": [
     "How Windshield Wipers Work: Components and Mechanisms (TRICO)",
     "https://www.tricoproducts.com/resources/how-windshield-wipers-work-components-and-mechanisms.html"
    ]
   },
   {
    "q": "The washer pump can be heard running, but no fluid reaches the windshield, and the reservoir is full. Technician A says a damaged or clogged hose could be the cause. Technician B says a clogged nozzle or non-return valve could be the cause. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 2,
    "why": "Hella lists damaged or contaminated hoses and a contaminated or faulty nozzle or non-return valve among the causes of washer system failure.",
    "src": [
     "Brief Information: Washer pumps (HELLA)",
     "https://www.hella.com/forvia-us/assets/documents/BI_Washer_Pumps_2026.pdf"
    ]
   }
  ]
 },
 "G1": {
  "body": [
   "HELLA's A/C check is a visual inspection of every part plus a function and performance test: the high- and low-side pressures are read on gauges and compared with the maker's values, and the air temperature at the center vent is compared with the maker's figure.",
   "Cabin temperature comes from blending cold and hot air; on Volvo's ECC the driver picks where the air goes with three buttons (floor, dashboard vents, defroster), or AUTO, which runs temperature, A/C, blower speed, recirculation and air distribution by itself.",
   "In HELLA's pressure table, both sides high with vent air near outside temperature points to a dirty condenser, a condenser fan that is dead or spinning the wrong way, an overfilled system or an overheated engine; both sides low with warm air points to low refrigerant; equal pressures with ambient-temperature air point to no refrigerant, a failed compressor or an electrical fault.",
   "Many newer compressors have no clutch: they turn whenever the engine runs, and the climate control unit sets their output through a control valve fed a pulse-width signal, so a working compressor is confirmed by a change in signal followed by a change in pressure and vent temperature.",
   "Volvo's A/C pressure check (an attachment to TJ 34648) runs the engine with both sides set to 20 °C in automatic mode, all doors, windows and the tailgate closed, lets the system settle, then reads the gauges against Volvo's specification.",
   "Some behavior is normal on this car: Volvo says the A/C cuts out briefly at full acceleration or when towing uphill, switching the blower fully off also switches the A/C off, and the radiator cooling fan may run for up to 6 minutes after the engine is turned off."
  ],
  "car": "Volvo's fuse list gives 4-cylinder engines an \"A/C solenoid\" fuse (7.5 A, shared with fuel leakage detection) and marks the separate \"A/C compressor\" fuse as not for 4-cylinder engines; whether the B4204T11's compressor has a clutch is unconfirmed. Volvo's pressure-check attachment to TJ 34648 lists 2017-2018 V60s of this generation, not the 2016 model year.",
  "src": [
   [
    "Air-conditioning service: Car function & repairs | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning/"
   ],
   [
    "Changing the air conditioning compressor | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/change-air-conditioning-compressor/"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "Volvo TJ 34648.1.2: Prior Approval - Lack of airflow causing poor cabin cooling",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10164854-9999.pdf"
   ]
  ],
  "qs": [
   {
    "q": "An A/C system with an expansion valve shows high readings on both the high and low sides, and the center-vent air is almost as warm as the outside air. Which is LEAST likely to be the cause?",
    "o": [
     "A condenser packed with dirt",
     "A condenser fan that does not run",
     "Too much refrigerant in the system",
     "A low refrigerant charge"
    ],
    "a": 3,
    "why": "HELLA links high pressure on both sides with a dirty condenser, a faulty condenser fan or an overfilled system; a low charge gives low readings on both sides.",
    "src": [
     "Air-conditioning service: Car function & repairs | HELLA",
     "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning/"
    ]
   },
   {
    "q": "On a 2016 V60, Technician A says the A/C cutting out for a moment at full throttle is normal. Technician B says that with the blower switched fully off, the A/C keeps running to keep the windows clear. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Volvo's manual says the A/C disengages briefly during full acceleration, and that switching the blower fully off disengages the A/C, which can let the windows fog.",
    "src": [
     "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "G2": {
  "body": [
   "Anyone who services a vehicle A/C system for pay or barter must be certified under Clean Air Act section 609 by an EPA-approved program (ASE is one), whatever the refrigerant, and must use refrigerant handling equipment certified by EPA, UL or Intertek (formerly ETL).",
   "Refrigerant must be recovered with that equipment before the system is opened, and recycled on site or reclaimed off site to AHRI Standard 700 before it goes back into any car, even the one it came from; venting is illegal for every MVAC refrigerant except CO2 (R-744).",
   "The refrigerant is identified by its service fittings: each EPA-approved refrigerant has its own set (R-134a quick-connect ports; R-1234yf quick-connects with 17 mm high-side and 14 mm low-side outside diameters), adapters may not be used to convert them, and EPA's assigned label color for HFC-134a is sky blue.",
   "EPA lists separate certified recover/recycle/recharge machines for HFC-134a (SAE J2788) and HFO-1234yf (SAE J2843); Robinair's R-134a unit is to be used with R-134a only, because mixed refrigerants damage both the machine and the car.",
   "In Robinair's sequence the machine recovers to 0 psi, drains the oil it pulled out (that amount of new oil goes back in), evacuates to remove air and boil off moisture, then charges the weight entered; Robinair's manual gives both a 10-minute minimum and a 15-minute recommendation for vacuum, HELLA suggests about 30 minutes, and the vehicle maker's figure overrides both.",
   "Since model year 2025, new light-duty vehicles cannot use refrigerants with a global warming potential of 150 or more, such as HFC-134a (GWP 1,430), but existing HFC-134a cars may still be serviced with HFC-134a."
  ],
  "car": "Volvo's manual says this car uses R134a (HFC134a) with PAG oil, but gives two charge amounts: 1.76 lbs (800 g) on the climate page and 1.7 lbs (770 g) in the specifications. Volvo says climate system work needs special tools and should be done only by a trained and qualified Volvo technician.",
  "src": [
   [
    "Regulatory Requirements for MVAC System Servicing | US EPA",
    "https://www.epa.gov/mvac/regulatory-requirements-mvac-system-servicing"
   ],
   [
    "Section 609 Technician Training and Certification Programs | US EPA",
    "https://www.epa.gov/mvac/section-609-technician-training-and-certification-programs"
   ],
   [
    "Certified Equipment | US EPA",
    "https://www.epa.gov/mvac/certified-equipment"
   ],
   [
    "Unique Fittings and Label Colors | US EPA",
    "https://www.epa.gov/mvac/unique-fittings-and-label-colors"
   ],
   [
    "Acceptable Refrigerants and their Impacts | US EPA",
    "https://www.epa.gov/mvac/acceptable-refrigerants-and-their-impacts"
   ],
   [
    "Robinair: Operating Manual for Model 34288 Recovery, Recycling, Recharging Unit",
    "https://www.robinair.com/sites/default/files/documents/543175_EN_1.pdf"
   ],
   [
    "Air-conditioning service: Car function & repairs | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning/"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A shop is paid to recharge a customer's R-134a system. All of the following are EPA requirements EXCEPT:",
    "o": [
     "The technician holds section 609 certification",
     "The refrigerant is removed with certified recovery equipment",
     "Recovered refrigerant is recycled or reclaimed before going back into the same car",
     "Old refrigerant may be vented if it will not be reused"
    ],
    "a": 3,
    "why": "EPA requires 609 certification, certified equipment, and recycling or reclaiming before reuse, and the Clean Air Act forbids intentionally venting MVAC refrigerant other than CO2.",
    "src": [
     "Regulatory Requirements for MVAC System Servicing | US EPA",
     "https://www.epa.gov/mvac/regulatory-requirements-mvac-system-servicing"
    ]
   },
   {
    "q": "Technician A says an adapter can be used to connect an R-134a machine to an R-1234yf service port. Technician B says EPA assigned a sky-blue label color to HFC-134a. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "EPA requires a unique set of fittings for each refrigerant and says an adapter may not be used to convert a fitting; its label color table lists HFC-134a as sky blue.",
    "src": [
     "Unique Fittings and Label Colors | US EPA",
     "https://www.epa.gov/mvac/unique-fittings-and-label-colors"
    ]
   }
  ]
 },
 "G3": {
  "body": [
   "Leaks are one of the most common causes of A/C trouble: the charge drops unnoticed until cooling fades or fails, and a low charge also damages parts.",
   "HELLA notes R-134a slowly passes through rubber hoses and joints, with losses of up to 10% a year even in a new system, so a careful leak search is needed to tell a real leak from normal loss.",
   "With fluorescent dye, the dye is added to the system, allowed to circulate, and the parts are then scanned with a UV lamp; Spectroline says this takes 5 to 45 minutes depending on system size and works best in a dark area.",
   "An electronic leak detector senses halogen gas and sounds a tone, and can find very small leaks in places that are hard to reach, such as the evaporator.",
   "An empty system can be pressure tested with nitrogen (HELLA's maximum is 12 bar) and watched for 5 to 10 minutes for a pressure drop, with foam spray to show the spot, or filled with forming gas (95% nitrogen, 5% hydrogen) and checked by moving the sensor slowly above suspect joints, because hydrogen rises.",
   "Robinair warns never to pressure test or leak test an A/C system with compressed air, because some air and refrigerant mixtures can ignite at high pressure; HELLA lists leaks at the compressor shaft or housing among compressor failures."
  ],
  "car": "Volvo's manual lists the system as R134a with PAG oil and says climate system work needs special tools and a trained and qualified Volvo technician.",
  "src": [
   [
    "Air-conditioning system leak detection - Instructions | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning-leak-detection/"
   ],
   [
    "Air-conditioning service: Car function & repairs | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning/"
   ],
   [
    "Changing the air conditioning compressor | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/change-air-conditioning-compressor/"
   ],
   [
    "How Fluorescent Leak Detection Works - Spectroline.com",
    "https://spectroline.com/how-fluorescent-leak-detection-works/"
   ],
   [
    "Robinair: Operating Manual for Model 34288 Recovery, Recycling, Recharging Unit",
    "https://www.robinair.com/sites/default/files/documents/543175_EN_1.pdf"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A technician wants to pressure test an empty A/C system to find a leak. Which should NOT be used?",
    "o": [
     "Compressed shop air",
     "Dry nitrogen",
     "Forming gas (95% nitrogen, 5% hydrogen)",
     "Nitrogen, followed by foam spray on suspect joints"
    ],
    "a": 0,
    "why": "Robinair warns against pressure or leak testing A/C systems with compressed air because some air and refrigerant mixtures can ignite at high pressure.",
    "src": [
     "Robinair: Operating Manual for Model 34288 Recovery, Recycling, Recharging Unit",
     "https://www.robinair.com/sites/default/files/documents/543175_EN_1.pdf"
    ]
   },
   {
    "q": "Technician A says that when using forming gas, the detector should be held below each joint because hydrogen sinks. Technician B says an R-134a system can lose some refrigerant through its rubber hoses without a failed part. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "HELLA says the sensor must be moved slowly above suspect spots because hydrogen is lighter than air, and that R-134a is known to diffuse out of rubber pipes and connections.",
    "src": [
     "Air-conditioning system leak detection - Instructions | HELLA",
     "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning-leak-detection/"
    ]
   }
  ]
 },
 "G4": {
  "body": [
   "The condenser sits at the front of the car to catch airflow; hot, high-pressure gas from the compressor gives up its heat there and turns into a high-pressure liquid, helped by a fan or by air from driving.",
   "Because it faces the road, the condenser collects dirt and corrosion, and its coils can be bent, cracked or crushed by debris or impact; any of these cuts its ability to shed heat, and severe corrosion can cause leaks or blockages that call for replacement.",
   "Restricted condenser airflow shows on the gauges as high pressure on both sides with vent air that gets warmer, up to outside temperature; a condenser fan that is dead or turning the wrong way gives the same pattern.",
   "HELLA lists a high-side reading that drops when the condenser is cooled with water among the signs of this fault, and the fix is to clean or replace the condenser and check the fan."
  ],
  "car": "Volvo's manual advises removing auxiliary lights from in front of the grille when driving in hot weather, as part of avoiding engine overheating. It also warns that the cooling fan can start or keep running for up to 6 minutes after the engine is switched off, and lists a 60 A cooling fan fuse for 4- and 5-cylinder engines.",
  "src": [
   [
    "HELLA A/C Condensers – High-Performance Cooling | HELLA",
    "https://www.hella.com/techworld/uk/car-parts/thermal-management/a-c-condensers/"
   ],
   [
    "Air-conditioning service: Car function & repairs | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning/"
   ],
   [
    "Changing the air conditioning compressor | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/change-air-conditioning-compressor/"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A car's A/C blows warm at idle on a hot day and both gauges read high. Spraying water on the condenser makes the high-side reading drop. Which is the most likely cause?",
    "o": [
     "Restricted airflow through the condenser",
     "A low refrigerant charge",
     "A blockage on the suction side",
     "Too much refrigerant oil"
    ],
    "a": 0,
    "why": "HELLA pairs high readings on both sides, plus a high side that falls when the condenser is cooled with water, with a dirty or blocked condenser or a fan problem.",
    "src": [
     "Changing the air conditioning compressor | HELLA",
     "https://www.hella.com/techworld/us/technical/car-air-conditioning/change-air-conditioning-compressor/"
    ]
   },
   {
    "q": "Technician A says condenser coils bent by road debris can reduce A/C performance. Technician B says the condenser's job is to turn liquid refrigerant into a gas. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "HELLA says bent, cracked or damaged coils can stop the condenser working properly, and that the condenser turns high-pressure gas into high-pressure liquid, not the other way round.",
    "src": [
     "HELLA A/C Condensers – High-Performance Cooling | HELLA",
     "https://www.hella.com/techworld/uk/car-parts/thermal-management/a-c-condensers/"
    ]
   }
  ]
 },
 "G5": {
  "body": [
   "The cabin air filter cleans the outside air coming in through the ventilation system, trapping dust and pollen; some types also use carbon to cut odors and gases.",
   "A clogged filter shows as weak airflow on the highest blower setting, bad or musty smells from the vents, slower heating and cooling, and fog that is slow to clear from the windshield.",
   "FRAM suggests changing it at least once a year or as the carmaker recommends, and sooner in dusty or polluted areas or when the symptoms appear; HELLA includes a new cabin filter in its yearly A/C check.",
   "When fitting the new filter, keep debris from dropping into the blower motor; a blower that is louder after the change can mean something fell in."
  ],
  "car": "Volvo's manual says the cabin filter cannot be cleaned and must be replaced, more often in dirty and dusty driving, and that several filter types exist, so the correct one must be fitted; for the interval it points to the Warranty and Service Records booklet or a Volvo technician. Cars with the optional Interior Air Quality System use a multifilter, and Volvo says to ask a retailer for its interval.",
  "src": [
   [
    "How Often Should You Change Your Cabin Air Filter | FRAM",
    "https://www.fram.com/vehicle-maintenance-center/post/how-often-should-you-change-your-cabin-air-filter"
   ],
   [
    "How to Tell if Your Cabin Air Filter is Dirty | FRAM",
    "https://www.fram.com/vehicle-maintenance-center/post/dirty-cabin-air-filter-symptoms"
   ],
   [
    "Air-conditioning service: Car function & repairs | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning/"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "A customer reports weak airflow from every vent even on the highest blower speed, plus a musty smell. Which is the most likely cause?",
    "o": [
     "A clogged cabin air filter",
     "A low refrigerant charge",
     "A slipping compressor belt",
     "A dirty condenser"
    ],
    "a": 0,
    "why": "FRAM lists reduced airflow on the high setting and bad or musty smells from the vents as signs of a clogged cabin air filter.",
    "src": [
     "How to Tell if Your Cabin Air Filter is Dirty | FRAM",
     "https://www.fram.com/vehicle-maintenance-center/post/dirty-cabin-air-filter-symptoms"
    ]
   },
   {
    "q": "Technician A says a dirty Volvo cabin filter can be blown clean and reused. Technician B says Volvo calls for replacing it more often when the car is driven in dusty conditions. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 1,
    "why": "Volvo's manual says the filter cannot be cleaned and must always be replaced with a new one, and should be replaced more often in dirty and dusty conditions.",
    "src": [
     "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   }
  ]
 },
 "G6": {
  "body": [
   "The A/C compressor is driven by the engine through a ribbed (serpentine) belt, so belt slip shows up as poor A/C performance along with weaker engine cooling and other symptoms.",
   "Gates says the old rule of replacing a belt with three cracks in three inches suits neoprene belts but not modern EPDM belts, which can pass 100,000 miles without visible cracks; on EPDM the wear is lost rib material.",
   "Worn ribs round off and the belt sits deeper in the pulley, so it grips less, slips, and can hydroplane on water; Gates says as little as 5% rib loss can cause trouble and suggests starting checks at 60,000 miles.",
   "With the engine off, a belt wear gauge is pressed into the grooves: if it stays seated and will not rock, the belt has life left; if it rocks side to side, the belt is worn out.",
   "Other reasons to replace: chunks missing (the belt can fail at any time), a rib separating from the base, or oil contamination (fix the leak first and do not use belt dressing); tension is checked with a tension tester on a correctly aligned drive.",
   "HELLA lists defective tensioning parts among the causes of compressor failure, and Gates advises checking the belt and tensioner together when any part of the drive gives trouble."
  ],
  "car": "Volvo's manual lists checking the condition of the drive belts before any long trip. It gives no belt tension figure or adjustment procedure, and whether this engine uses an automatic tensioner is unconfirmed.",
  "src": [
   [
    "Changing the air conditioning compressor | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/change-air-conditioning-compressor/"
   ],
   [
    "Gates Tech Tip TT002-15: Belt Inspection Changes",
    "https://www.gates.com/content/dam/documents-library/tech-tips-bulletins/tt002-15.pdf"
   ],
   [
    "Gates: Accessory Belt Wear Symptoms",
    "https://www.gatestechzone.com/en/problem-diagnosis/accessory-drive-system/micro-v-belt-wear-symptoms"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ]
  ],
  "qs": [
   {
    "q": "Technician A says an EPDM serpentine belt with no visible cracks can still be worn out. Technician B says that if a belt wear gauge rocks from side to side in the grooves, the belt still has plenty of life. Who is correct?",
    "o": [
     "Technician A only",
     "Technician B only",
     "Both A and B",
     "Neither A nor B"
    ],
    "a": 0,
    "why": "Gates says EPDM belts resist cracking and wear by losing rib material, and that a gauge that rocks side to side means the belt is worn out.",
    "src": [
     "Gates Tech Tip TT002-15: Belt Inspection Changes",
     "https://www.gates.com/content/dam/documents-library/tech-tips-bulletins/tt002-15.pdf"
    ]
   },
   {
    "q": "A drive belt's surface is swollen and sticky from an oil leak. Which is the best repair?",
    "o": [
     "Fix the oil leak and replace the belt",
     "Apply belt dressing and recheck tension",
     "Wipe the belt with solvent and reinstall it",
     "Tighten the belt to stop it slipping"
    ],
    "a": 0,
    "why": "Gates says oil weakens belt rubber, so the source must be eliminated and the belt replaced, and it advises against belt sprays.",
    "src": [
     "Gates: Accessory Belt Wear Symptoms",
     "https://www.gatestechzone.com/en/problem-diagnosis/accessory-drive-system/micro-v-belt-wear-symptoms"
    ]
   }
  ]
 },
 "G7": {
  "body": [
   "The evaporator cools the incoming air, and moisture from that air condenses on its fins; the water leaves the car through a drain, and HELLA notes the wet fins can grow bacteria and mold, so the evaporator is disinfected when needed.",
   "A drain hose that is blocked, kinked, loose or badly fitted sends the water into the cabin instead, with a damp front footwell carpet and a musty smell as the usual complaints.",
   "MINI's bulletin names three causes: a drain blocked by a heat shield, a drain not attached properly to the HVAC housing, or one damaged at installation; the drain is replaced if it is damaged or drains slowly, and if no leak is found there the water entry is searched for elsewhere.",
   "GM's fix for water on the front passenger floor is to dry the carpet and fully seat or reinstall the evaporator drain hose.",
   "Volvo recalled 2016-2017 XC90 and 2017 S90 models (R89707) because a misinstalled drain hose could leak condensation into the cabin, which over time could affect airbag and engine management electronics; the fix was to inspect or replace the hose and check any wet wiring under the carpet."
  ],
  "car": "Volvo's manual says a small amount of water under the car after parking in warm weather is condensation from the A/C and is normal. Volvo's drain-hose recall and the drain check in TJ 34648 cover other models (XC90, S90 and vehicle types 234, 238 and 256), not the 2016 V60.",
  "src": [
   [
    "Air-conditioning service: Car function & repairs | HELLA",
    "https://www.hella.com/techworld/us/technical/car-air-conditioning/car-air-conditioning/"
   ],
   [
    "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
    "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
   ],
   [
    "MINI SIM 64 01 16: Water Ingress in Footwell Area from A/C Condensate Drain",
    "https://static.nhtsa.gov/odi/tsbs/2024/MC-10249431-0001.pdf"
   ],
   [
    "GM PI1299B: Water Present on Front Passenger Floor, A/C Drain Hose Not Positioned Correctly",
    "https://static.nhtsa.gov/odi/tsbs/2015/MC-10126360-9999.pdf"
   ],
   [
    "Volvo Quality Bulletin R89707.1.2: Recall R89707, Air Conditioning Drain Hose, 2016-2017 XC90, 2017 S90",
    "https://static.nhtsa.gov/odi/tsbs/2016/MC-10167744-9999.pdf"
   ],
   [
    "Volvo TJ 34648.1.2: Prior Approval - Lack of airflow causing poor cabin cooling",
    "https://static.nhtsa.gov/odi/tsbs/2019/MC-10164854-9999.pdf"
   ]
  ],
  "qs": [
   {
    "q": "After parking on a hot day with the A/C on, a 2016 V60 owner finds a small puddle of clear water under the car. The carpets are dry. What is most likely?",
    "o": [
     "Normal A/C condensation draining",
     "A heater core leak",
     "A refrigerant leak",
     "A blocked evaporator drain"
    ],
    "a": 0,
    "why": "Volvo's manual says water collecting under the parked car in warm weather is condensation from the A/C system and is normal.",
    "src": [
     "Volvo V60 Owner's Manual, Model Year 2016 (US, TP 20238)",
     "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf"
    ]
   },
   {
    "q": "A car has a damp front footwell carpet and a musty smell. Which is LEAST likely to be the cause?",
    "o": [
     "A condensate drain blocked by a heat shield",
     "A drain hose not attached properly to the HVAC housing",
     "A drain hose damaged during installation",
     "A low refrigerant charge"
    ],
    "a": 3,
    "why": "MINI's bulletin lists a drain blocked by the heat shield, an improperly attached drain and a damaged drain as causes of a damp footwell and musty odor; a low refrigerant charge is not among them.",
    "src": [
     "MINI SIM 64 01 16: Water Ingress in Footwell Area from A/C Condensate Drain",
     "https://static.nhtsa.gov/odi/tsbs/2024/MC-10249431-0001.pdf"
    ]
   }
  ]
 }
};
