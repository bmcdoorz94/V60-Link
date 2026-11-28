/* Answers (Kyle, 2026-11-28): "a free form section that becomes curated to the question ... almost in a sandbox mode with
   all the most relevant correct information". One page per question, the same sections every time, and switches that
   reshape the page (no hose / hose, satin / gloss, which fluid) without asking again. These four are the questions Kyle has
   already asked; new ones are written by Claude on his PC (bridge/data/notes/answers.json, carried in summary.json) in the
   same format, documented in docs/ANSWERS.md.

   An answer: { id, q (the question as asked), t (title), topic, parts: [manual item ids], date, by: "app"|"claude",
     status: "ready"|"quick"|"questions"|"building"|"waiting", short (the short answer),
     sw: [{ id, t, opts: [[value, label]], def }],            switches; an item or section with when: {switchId: value} shows only then
     ask: [{ id, q, opts: [[value, label]] }],                 questions before researching (status "questions")
     sec: [{ k: kind, t: title, when, items: [...] }],         k: car | tell | how | ways | buy | avoid | yours | more
     src: [[title, url]], follow: [{ q, a, at }] }
   Items (text only, never HTML): { p }, { ul: [] }, { ol: [] }, { note } (a caution), { from } (a source line),
     { table: { head: [], rows: [[]], pick } }, { go: [label, jump] }, { buy: { name, price, why, from, links: [[store, url]], caveat } },
     each optionally with when. Jumps: tab:, item:, view:, diy:, msg:, om:, shop:, kb:, tree:, case:. Prices only with the store and date seen. */
(function () {
  var OM = "Volvo 2016 V60 owner's manual";
  var MS = "Volvo 2016 maintenance schedule";
  window.V60_ANSWERS_BUILTIN = [
    { id: "a-fluids", q: "Fluids: how do I know what is enough, what kind, and if it's needed?", t: "Fluids: what kind, how much, when", topic: "fluids", parts: ["oil", "coolant", "bfluid", "washer", "trans"], date: "2026-11-28", by: "app", status: "ready",
      short: "Your car has five fluids you look after: engine oil (read in the driver display; no dipstick), coolant, brake fluid, washer fluid and transmission fluid. Check oil at each fill-up and the others monthly, cold, between MIN and MAX. Pick a fluid to see its type, amount, how to tell and what to do.",
      sw: [{ id: "f", t: "Which fluid", opts: [["oil", "Engine oil"], ["coolant", "Coolant"], ["brake", "Brake fluid"], ["washer", "Washer fluid"], ["trans", "Transmission"]], def: "coolant" }],
      sec: [
        { k: "car", t: "What your car needs", items: [
          { when: { f: "oil" }, table: { head: ["", "Volvo"], rows: [["Type", "Full synthetic, ACEA A5/B5, SAE 5W-30 (0W-30 for extreme driving; Volvo's 0W-20 VCC RBS0-2AE also listed for 4-cylinder engines)"], ["Amount", "About 6.2 US qt (5.9 L) with the filter"], ["Change", "Every 10,000 mi or 1 year (Volvo's schedule)"], ["Additives", "None: Volvo says not to use oil additives"]] } },
          { when: { f: "oil" }, from: OM + " pp. 335–337, 383–384; " + MS + " p. 15" },
          { when: { f: "coolant" }, table: { head: ["", "Volvo"], rows: [["Type", "Volvo Genuine Coolant/Antifreeze, a 50/50 mix with water. Don't mix types; never water alone; no chlorinated tap water"], ["Amount", "About 8.7 US qt (8.3 L) in the whole system"], ["Change", "Normally never: Volvo says the coolant does not need changing; top up only"], ["Where", "The expansion tank, passenger side of the engine bay"]] } },
          { when: { f: "coolant" }, from: OM + " pp. 337–338, 385" },
          { when: { f: "brake" }, table: { head: ["", "Volvo"], rows: [["Type", "DOT 4 (boiling point over 536 °F). Never mix with another type"], ["Amount", "About 0.63 US qt (0.6 L)"], ["Change", "By a technician, every 40,000 mi or 3 years per Volvo's schedule (yearly in mountains or humid climates)"], ["Where", "Under the round cover at the rear of the engine bay"]] } },
          { when: { f: "brake" }, from: OM + " pp. 338–339, 385; " + MS + " p. 18, footnote I" },
          { when: { f: "washer" }, table: { head: ["", "Volvo"], rows: [["Type", "Volvo washer fluid or an equivalent with pH 6–8; with antifreeze in cold weather"], ["Where", "Driver's side of the engine bay; the windshield and headlight washers share it"], ["Change", "Top up whenever it's low"]] } },
          { when: { f: "washer" }, from: OM + " p. 350" },
          { when: { f: "trans" }, table: { head: ["", "Volvo"], rows: [["Type", "Transmission fluid AW1 (your Aisin TG-81SC)"], ["Amount", "About 7 US qt (6.6 L)"], ["Change", "Not in normal driving. Volvo's schedule: every 50,000 mi only when towing, or when a message asks"], ["Check", "Only if you see a leak"]] } },
          { when: { f: "trans" }, from: OM + " p. 385 and footnote; " + MS + " p. 17, footnote F" }
        ] },
        { k: "tell", t: "How to tell if it needs some", items: [
          { when: { f: "oil" }, ul: ["Ignition on (mode II), thumb wheel on the left stalk to Oil level: the bar between min and max.", "Read it after about 20 miles of driving or 5 minutes parked level with the engine off; 'No values available' only means not yet.", "A low-level message: top up with the amount shown, same oil as in the engine.", "'Oil service required' can mean too much oil: Volvo says see a workshop."] },
          { when: { f: "coolant" }, ul: ["Engine cold: the level in the expansion tank sits between MIN and MAX.", "The dash shows 'Coolant level low, Stop safely'.", "A drip under the front of the car (see Leaks & drips under The car)."] },
          { when: { f: "brake" }, ul: ["Look without opening the cap: the level is between MIN and MAX.", "A slow drop over months is the pads wearing.", "Below MIN, or a brake message on the dash: Volvo says do not drive; have it towed."] },
          { when: { f: "washer" }, ul: ["Look at the reservoir on the driver's side of the engine bay and top up when it's low."] },
          { when: { f: "trans" }, ul: ["A transmission message on the dash.", "Volvo gives no owner level check: its schedule says check the level only if a leak is found."] }
        ] },
        { k: "how", t: "Check and top up", items: [
          { when: { f: "oil" }, go: ["Step by step: Check the oil level", "diy:j-oilcheck"] },
          { when: { f: "coolant" }, go: ["Step by step: Check coolant, brake and washer fluid", "diy:j-fluids"] },
          { when: { f: "brake" }, go: ["Step by step: Check coolant, brake and washer fluid", "diy:j-fluids"] },
          { when: { f: "washer" }, go: ["Step by step: Check coolant, brake and washer fluid", "diy:j-fluids"] },
          { when: { f: "trans" }, go: ["The Transmission part page", "item:trans"] },
          { when: { f: "coolant" }, note: "Never open the expansion tank cap while the engine is warm. If you must, unscrew it slowly so the pressure escapes (Volvo, p. 338)." },
          { when: { f: "oil" }, note: "Never above max: Volvo says overfilling can raise oil use. Keep oil off the hot exhaust." }
        ] },
        { k: "yours", t: "Your car", items: [
          { when: { f: "coolant" }, p: "You've seen the low-coolant message when you brake harder. The app's reading, not Volvo's: the level may sit near the sensor's limit and the coolant moves when the car slows. A level that keeps dropping between checks points to a leak to find." },
          { when: { f: "coolant" }, go: ["The coolant messages", "msg:coolant-low"] },
          { when: { f: "coolant" }, go: ["Log it as a problem case", "tab:cases"] },
          { when: { f: "oil" }, p: "2015–2016 Drive-E engines are known for burning oil (Volvo bulletins). A run of logged readings shows whether yours does." },
          { when: { f: "oil" }, go: ["Oil watch in Maintenance", "tab:maint"] },
          { p: "No record of any fluid service came with the car (bought without history), so the schedule shows 'No record' until you log one." }
        ] },
        { k: "buy", t: "What to buy", items: [
          { when: { f: "coolant" }, p: "Volvo Genuine Coolant/Antifreeze, the only coolant the manual names for topping up. Get it from a Volvo dealer's parts counter (ask for the premixed 50/50). Price not checked yet." },
          { when: { f: "coolant" }, note: "'Universal' or 'all makes' coolants are not Volvo's; Volvo says types must not be mixed." },
          { when: { f: "oil" }, p: "A full-synthetic 5W-30 that lists ACEA A5/B5 on the label, or Volvo's own oil from a dealer. Buy about 1 US qt for topping up between changes. Price not checked yet." },
          { when: { f: "brake" }, p: "Nothing to buy for yourself: Volvo says brake fluid changes are for a technician. Low fluid means find out why, not just top up." },
          { when: { f: "washer" }, p: "Any washer fluid with antifreeze for the season, pH 6–8 (Volvo's own or an equivalent). Price not checked yet." },
          { when: { f: "trans" }, p: "Nothing for normal driving." }
        ] }
      ],
      src: [["Volvo 2016 V60 US Owner's Manual (TP20238)", "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf#page=337"], ["Volvo 2016 Maintenance Schedule (US/Canada)", "https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltd8992f59bb25d587/684189d0f08427b79f2c3893/2016-Volvo-Maintenance-Schedule-v1.pdf?branch=prod_alias"]] },

    { id: "a-clean", q: "What should I get to clean brake dust off my wheels, the wheels in general, the tires (darken them), the body, and the interior fabric, dash and plastic? With reviews and where to buy.", t: "Clean the car: wheels, tires, body, inside", topic: "cleaning", parts: ["tires", "paint", "seats", "glass"], date: "2026-11-28", by: "app", status: "ready",
      short: "No hose: a rinseless wash (Optimum No Rinse) with a bucket and 8–12 towels; an acid-free wheel cleaner (Meguiar's Ultimate All Wheel) rinsed at a self-serve bay; a low-sheen tire dressing; a spray wax; ammonia-free glass cleaner; carpet foam; a matte dash protectant; and Volvo's or a well-reviewed leather kit. About $138–163 for the lot (prices read 28 Nov 2026).",
      sw: [{ id: "w", t: "Where you wash", opts: [["nohose", "No hose"], ["hose", "Hose at home"], ["bay", "Self-serve bay"]], def: "nohose" }, { id: "tire", t: "Tire look", opts: [["satin", "Satin"], ["gloss", "Glossy"]], def: "satin" }],
      sec: [
        { k: "car", t: "Volvo's rules for this car", items: [
          { ul: ["Wash out of direct sun; soften the dirt first; a soft sponge and plenty of suds.", "Pressure washer no closer than 13 in (30 cm), never into the locks.", "No aggressive wheel cleaners on chrome wheels; brake gently after washing to dry the brakes.", "No solvents on plastic, rubber or chrome trim; don't wax those. No long-life paint coatings.", "Inside: cleaner on a cloth, never sprayed onto buttons; no high-alcohol cleaners on the instrument glass; leather 2–4 times a year."] },
          { from: OM + " pp. 329, 367–370" }
        ] },
        { k: "ways", t: "Ways to wash, compared", items: [
          { when: { w: "nohose" }, table: { head: ["Way", "For", "Note"], rows: [["Rinseless: bucket and towels", "Light to medium dirt", "ONR, about 1 oz in 2 gal (check the label)"], ["Waterless spray", "Dust only", "Spreads grit on a dirty car (AutoGuide)"], ["Self-serve bay", "Mud, wheels", "Rinse the wheel cleaner here"]], pick: 0 } },
          { when: { w: "hose" }, table: { head: ["Way", "For", "Note"], rows: [["Bucket wash with a mitt", "Any dirt", "Volvo: lukewarm water, soft sponge, lots of suds"], ["Rinseless", "Light dirt", "Saves water"], ["Pressure washer", "Heavy dirt", "13 in from the paint (Volvo)"]], pick: 0 } },
          { when: { w: "bay" }, table: { head: ["Way", "For", "Note"], rows: [["Bay rinse plus your own mitt", "Any dirt", "Skip the bay's foam brush; it can scratch"], ["Bay only", "Quick", "The foam brush holds grit from other cars"], ["Rinseless at home after", "Finish", "Dry and wax at home"]], pick: 0 } }
        ] },
        { k: "how", t: "Your steps", items: [
          { when: { w: "nohose" }, ol: ["Shade, cool car. Mix the rinseless wash in a 5-gallon bucket; drop in 8–12 plush towels.", "Spray one panel with the same mix to soften the dirt. Keep it out of the locks.", "Wring a towel, wipe lightly one way, flip to a clean side each pass.", "Never put a used towel back in the bucket; take a fresh one.", "Dry each panel at once with a dry towel. Lowest, dirtiest parts last.", "Very muddy: rinse at a self-serve bay first."] },
          { when: { w: "hose" }, ol: ["Shade. Rinse to soften the dirt.", "Wheels first: cleaner on, brush, rinse well.", "Wash top-down with a mitt; rinse the mitt in a second bucket.", "Rinse, dry with a clean chamois; clear the drain holes in the doors and sills.", "Drive off and brake gently a few times to dry the brakes."] },
          { when: { w: "bay" }, ol: ["Wheels: spray the wheel cleaner, brush, rinse with the wand before it dries.", "Rinse the car with the wand, 13 in from the paint.", "Wash with your own mitt and bucket, not the bay's brush.", "Rinse, then dry with towels before water spots form."] },
          { from: "Rag Company rinseless guide; Autogeek forum; Volvo p. 367" },
          { go: ["Step by step: Wash the car the Volvo way", "diy:j-wash"] },
          { go: ["Step by step: Clean the wheels and tires", "diy:j-wheels"] }
        ] },
        { k: "buy", t: "What to buy", items: [
          { when: { w: "nohose" }, buy: { name: "Optimum No Rinse Wash & Shine V6, 32 oz", price: "Walmart $19.29 (28 Nov 2026)", why: "A plain rinseless wash with no wax or coating; top group in a 17-product rinseless test (Autogeek forum, 2023).", links: [["Walmart", "https://www.walmart.com/ip/OPTIMUM-No-Rinse-Wash-Shine-V6-Blue-ONR-32oz/17618314451"]] } },
          { buy: { name: "Meguiar's Ultimate All Wheel Cleaner, 24 oz", price: "Walmart $9.85 (28 Nov 2026)", why: "Acid-free, pH-balanced gel; 4.6/5 in Automoblog's wheel-cleaner test; on AutoGuide's brake-dust list. Needs a rinse.", links: [["Walmart", "https://www.walmart.com/ip/Meguiar-s-Ultimate-All-Wheel-Cleaner-G180124-24-oz-Spray/408141552"]], caveat: "Acid-free per tests and store listings; Meguiar's own page blocked automated reading." } },
          { buy: { name: "Wheel woolies, 2-pack", price: "Walmart $11.88 (28 Nov 2026)", why: "Soft brushes for between the spokes and inside the barrel (Adam's wheel guide).", links: [["Walmart", "https://www.walmart.com/ip/Auto-Drive-Soft-Wheel-Cleaning-Woolies-Brush-Rim-Cleaning-2-Pack/5039706095"]] } },
          { when: { tire: "satin" }, buy: { name: "Chemical Guys Natural Shine, 16 oz", price: "$12.99 at Chemical Guys and AutoZone (28 Nov 2026)", why: "The maker: 'low-sheen', 'dry-to-the-touch' for tires and trim; AutoZone reviewers 4.7/5 (135) for its natural look.", links: [["Chemical Guys", "https://www.chemicalguys.com/products/natural-shine-new-look-shine-plastic-rubber-vinyl-dressing"], ["AutoZone", "https://www.autozone.com/p/chemical-guys-detail-dressing-tvd20116/1205128"]], caveat: "Chemical Guys doesn't say it's water-based, which BFGoodrich advises. Griot's Ceramic Tire Dressing is water-based (satin to low gloss per Griot's); price not confirmed." } },
          { when: { tire: "gloss" }, p: "Glossy tires: BFGoodrich advises a water-based dressing used sparingly, and nothing solvent- or petroleum-based. A glossy pick that meets that hasn't been researched yet: ask for it with Research this." },
          { buy: { name: "Meguiar's Ultimate Quik Wax, 24 oz", price: "Walmart $8.70 · Target $9.99 (28 Nov 2026)", why: "An ordinary spray wax, not a long-life coating; Car and Driver's wax test: it 'worked well'. Keep it off black trim.", links: [["Walmart", "https://www.walmart.com/ip/Meguiar-s-Ultimate-Quik-Wax-G200924-24oz/382422282"], ["Target", "https://www.target.com/p/meguiars-24oz-ultimate-quick-car-wax/-/A-13794560"]] } },
          { buy: { name: "Invisible Glass, 22 oz", price: "Walmart $4.48 · Target $4.49 (28 Nov 2026)", why: "Ammonia-free, labelled tint-safe; AutoGuide editor's pick, The Drive's best overall.", links: [["Walmart", "https://www.walmart.com/ip/Invisible-Glass-92164-Premium-Glass-Cleaner-Spray-Automotive-and-Home-Window-Cleaner-Ammonia-Free-Tint-Safe-22-fl-oz-Pack-of-1/16879959"], ["Target", "https://www.target.com/p/stoner-invisible-glass-premium-glass-cleaner-22-oz/-/A-13793586"]], caveat: "Your side windows have peeling tint: spray the towel, not the glass, and stay off the peeling edges." } },
          { buy: { name: "Meguiar's Carpet & Upholstery Cleaner, 19 oz", price: "Walmart $6.57 (28 Nov 2026)", why: "Foam for carpet, mats and the cargo-area fabric: spray, brush, blot. Walmart 4.3/5 (418).", links: [["Walmart", "https://www.walmart.com/ip/Meguiar-s-Carpet-Upholstery-Cleaner-G191419-19-Oz-Foam-Spray/104343541"]] } },
          { buy: { name: "303 Aerospace Protectant, 16 oz", price: "Walmart $16.72 (28 Nov 2026)", why: "Matte, non-greasy UV protection for the dash and door plastic. On a cloth; keep it off screens, the steering wheel and the pedals.", links: [["Walmart", "https://www.walmart.com/ip/Aerospace-Protectant-Automotive-Cleaners-16-oz/45626471"]], caveat: "No independent test of this exact product found." } },
          { buy: { name: "Leather: Volvo's kit, or Chemical Guys' kit", price: "$56.11 (FCP Euro, Volvo 32447169) · $30.99 (Chemical Guys)", why: "The manual names Volvo kit 951 0251, which no longer shows up for sale; ask a Volvo parts counter whether 32447169 replaces it. Chemical Guys' kit: Bob Vila's best all-purpose, The Drive's best creme.", links: [["FCP Euro", "https://www.fcpeuro.com/Volvo-parts/V60/Car-Care-and-Detailing/"], ["Chemical Guys", "https://www.chemicalguys.com/products/leather-cleaner-conditioner-complete-leather-care-kit"]] } },
          { from: "Prices from the store pages on 28 Nov 2026; they change. H-E-B and Meguiar's sites blocked automated checks." }
        ] },
        { k: "more", t: "Headliner, screens and the cargo area", items: [
          { p: "Headliner and door cloth: almost no liquid. Cleaner on a microfiber, blot from the edge in, never rub, leave sagging areas alone (Chemical Guys and Jalopnik guides)." },
          { p: "Screens: a dry or barely damp microfiber kept for them; no ammonia, wet wipes or paper towels (Volvo p. 329; Jalopnik)." },
          { go: ["Step by step: Clean the interior the Volvo way", "diy:j-interior"] }
        ] }
      ],
      src: [["Volvo 2016 V60 US Owner's Manual (TP20238)", "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf#page=369"], ["BFGoodrich: tire care products", "https://www.bfgoodrich.ca/en/auto/learn/maintenance/tire-care-products"], ["Automoblog: wheel cleaner tests", "https://www.automoblog.com/reviews/products/wheel-cleaner/"], ["AutoGuide: wheel cleaners for brake dust", "https://www.autoguide.com/auto/roundups/the-best-wheel-cleaners-for-brake-dust-44638441"], ["Adam's: wheel and tire guide", "https://adamspolishes.com/pages/wheel-and-tire-cleaning-detailing-guide"], ["Autogeek: 17 rinseless washes reviewed", "https://autogeekonline.net/goto/post?id=1765392"], ["Rag Company: rinseless guide", "https://www.theragcompany.com/blogs/detailing-how-tos/rinseless-car-wash-guide-how-to-best-solutions-safe-techniques"], ["The Drive: spray wax", "https://www.thedrive.com/reviews/27653/best-spray-wax"], ["AutoGuide: glass cleaners", "https://www.autoguide.com/top-10-best-auto-glass-cleaners"], ["The Drive: leather conditioners", "https://www.thedrive.com/reviews/27434/best-leather-conditioner"], ["Bob Vila: leather cleaners", "https://www.bobvila.com/reviews/best-leather-cleaners-of-2025/"], ["Jalopnik: headliner", "https://jalopnik.com/1991832/clean-old-stains-car-hoodliner/"], ["Jalopnik: screens", "https://jalopnik.com/2190789/best-and-worst-ways-to-clean-car-touch-screen/"]] },

    { id: "a-tbelt", q: "The timing belt: do I need to replace it, and what would it take?", t: "Timing belt: when, and what it takes", topic: "engine", parts: ["belts"], date: "2026-11-28", by: "app", status: "ready",
      short: "Volvo's 2016 schedule says replace at 150,000 miles or 10 years, whichever comes first. Your car is about 10 years old and its history is unknown, so treat it as due unless a receipt shows it was done. It's a shop job on an interference engine.",
      sec: [
        { k: "car", t: "What Volvo says", items: [
          { p: "\"Timing belt tensioner & idler pulley, replace\" at 150,000 miles; footnote D: \"Replace at 150 000 miles/240 000 kilometers or 10 years, whichever comes first.\"" },
          { from: MS + " p. 16, footnote D" },
          { go: ["Volvo's schedule rows", "tab:vsched"] }
        ] },
        { k: "tell", t: "How to tell if it's been done", items: [
          { ul: ["A shop sticker under the hood or on the belt cover with a date and mileage.", "Paperwork from the lot or a previous owner.", "A Volvo dealer can look up dealer service history by VIN."] },
          { go: ["The timing belt article", "kb:a-belt"] }
        ] },
        { k: "ways", t: "Ways to get it done", items: [
          { table: { head: ["Way", "What it means"], rows: [["Volvo dealer", "Volvo's parts and procedure; usually the highest price"], ["Independent Volvo specialist", "Ask that they use Volvo's parts list for your VIN"], ["Do it yourself", "Not advised: no owner procedure; it needs Volvo's paid workshop information"]], pick: 1 } },
          { p: "Ask whether the water pump and the accessory belt kit (also due at 150,000 mi or 10 years) should be done at the same visit." }
        ] },
        { k: "buy", t: "What it costs", items: [
          { p: "RepairPal's 2016 V60 estimate is $736–986 for the belt alone; tensioner, idler and water pump are extra. Get two quotes by VIN." },
          { go: ["The timing belt kit in Plan & shop", "shop:tbelt"] },
          { note: "Some kits sold as '2016 V60 T5' are for the 2.5 L five-cylinder. Yours is the 2.0 L four (B4204T11)." }
        ] },
        { k: "yours", t: "Your car", items: [
          { p: "Bought without service history at about 84,550 miles; no timing belt record so far. Log it when it's done and the schedule stops showing it as due." },
          { go: ["Log a service", "tab:maint"] }
        ] }
      ],
      src: [["Volvo 2016 Maintenance Schedule (US/Canada)", "https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltd8992f59bb25d587/684189d0f08427b79f2c3893/2016-Volvo-Maintenance-Schedule-v1.pdf?branch=prod_alias"], ["RepairPal: 2016 Volvo V60 timing belt (updated Sep 3, 2026)", "https://repairpal.com/estimator/volvo/v60/2016/timing-belt-replacement-cost"]] },

    { id: "a-flat", q: "How do I change a tire, step by step?", t: "A flat tire: what to do", topic: "tires", parts: ["tires"], date: "2026-11-28", by: "app", status: "ready",
      short: "First look under the cargo floor: Volvo sold the spare as an accessory, so your car may have a temporary spare, the tire sealing kit, or neither. With a spare, change the wheel and tighten to 103 lb-ft. With the kit, seal and re-inflate, then drive at most 50 mph and about 120 miles to a shop.",
      sw: [{ id: "has", t: "Under your cargo floor", opts: [["spare", "A spare wheel"], ["kit", "The sealing kit"], ["unknown", "Don't know yet"]], def: "unknown" }],
      sec: [
        { k: "car", t: "What Volvo says", items: [
          { when: { has: "unknown" }, p: "A spare tire is an accessory for this car (p. 302); the tire sealing system is marked as fitted on some cars (p. 320). Lift the cargo floor hatch to see which yours has; if neither, call roadside assistance." },
          { when: { has: "spare" }, ul: ["The temporary spare is for temporary use only; replace it with a normal wheel as soon as possible.", "Never more than one temporary spare at a time.", "Tighten the wheel bolts crosswise to 103 lb-ft (140 Nm).", "Its pressure is on the tire label in the driver's door opening."] },
          { when: { has: "kit" }, ul: ["For holes in the tread only, not the sidewall; large holes or tears can't be sealed.", "Afterwards: no faster than 50 mph (80 km/h) and no farther than about 120 miles (200 km).", "Have the tire inspected as soon as possible: repair or replace.", "The sealant is harmful if swallowed; keep it from children."] },
          { from: OM + " pp. 299–303, 320–326" }
        ] },
        { k: "how", t: "Your steps", items: [
          { when: { has: "spare" }, go: ["Step by step: Change a wheel (with drawings)", "diy:j-wheel"] },
          { when: { has: "kit" }, go: ["The sealing kit, sealant and spare", "kb:a-tirekit"] },
          { when: { has: "unknown" }, ol: ["Park safely off the road, hazard lights on, parking brake on.", "Lift the cargo floor hatch and see what's there.", "Spare: follow Change a wheel. Sealing kit: follow the kit's steps. Neither: call roadside assistance."] },
          { note: "Never put any part of your body under a car held up by the jack (Volvo)." }
        ] },
        { k: "yours", t: "Your car", items: [
          { p: "Your tire pressure light has been on since you bought the car. It's the indirect monitor: after any tire change, set the pressures cold and recalibrate it." },
          { go: ["Step by step: Set tire pressures and calibrate the monitor", "diy:j-tires"] }
        ] }
      ],
      src: [["Volvo 2016 V60 US Owner's Manual (TP20238)", "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf#page=301"]] }
  ];
})();
