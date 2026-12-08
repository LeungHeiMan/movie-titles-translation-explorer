const CATEGORIES = [
  "Adaptation / Free Translation",
  "Hybrid / Partial Translation",
  "Literal Translation",
  "Transliteration"
];

const CATEGORY_COLORS = {
  "Adaptation / Free Translation": "#8b1e24",
  "Hybrid / Partial Translation": "#c58f00",
  "Literal Translation": "#246a73",
  "Transliteration": "#4a5568"
};

const DECADES = ["1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];

const I18N = {
  en: {
    siteTitle: "Hong Kong Western Film Title Translations",
    siteSubtitle: "A diachronic corpus explorer of 550 Western film titles localized in Hong Kong across 75 years",
    kpiTotal: "Total Corpus Entries (500 Archive + 50 Famous)",
    kpiAdapt: "Adaptation / Free Translation (388 Titles)",
    kpiHybrid: "Hybrid Title Surge (1950s vs. 2000s–2010s Peak)",
    kpiChecked: "Human-Verified Entries (Incl. All 50 Famous)",
    audienceHeading: "Explore by Perspective",
    tabPublic: "Film Fans & General Public",
    tabTranslator: "Translators & Researchers",
    tabOrigins: "Research Origins",
    tabMethod: "Methodological Reflection",
    codebookHeading: "Four-Category Translation Codebook",
    codebookHint: "Click any strategy card to filter the corpus below",
    vizHeading: "Interactive Corpus Visualizations",
    resetFilters: "Reset All Filters",
    chart1Title: "1. Strategy Evolution Across Decades (1950s–2020s)",
    chart1Desc: "Share of each translation strategy by decade. Click a decade bar to filter the explorer table.",
    modePct: "% Share",
    modeCnt: "Count",
    chart2Title: "2. Archive Sample (1–500) vs. Famous Classics (501–550)",
    chart2Desc: "Comparing strategy proportions between the 500-title baseline and 50 iconic releases.",
    chart3Title: "3. Hong Kong Title Length (Characters) Across Strategies",
    chart3Desc: "Distribution of HK title character counts by strategy (with slight horizontal jitter). Click any dot to inspect.",
    explorerHeading: "Bilingual Corpus Explorer",
    labelSearch: "Search English or HK Title",
    labelCategory: "Strategy",
    labelDecade: "Decade",
    labelSubset: "Subset / Verification",
    optAllStrategies: "All Strategies (550)",
    optAllDecades: "All Decades (1950s–2020s)",
    optAllSubsets: "All Entries (550)",
    optFamous: "Famous Examples (IDs 501–550)",
    optBaseline: "Archive Baseline (IDs 1–500)",
    optChecked: "Human Checked Only (61)",
    colYear: "Year",
    colSource: "Source Title (EN)",
    colTarget: "Hong Kong Title (繁中)",
    colStrategy: "Translation Strategy",
    colStatus: "Tags & Source",
    footerText: "2026R1 Translation Technology in the Age of AI · Primary data sampled from the Play It Again archive (playitagain.info) and human-audited for bilingual corpus research.",
    navExplorer: "Explorer",
    navCodebook: "Codebook",
    navReport: "Learning Report",
    navAi: "AI Use Declaration",
    cbTitle: "Codebook",
    cbLead: "Annotation definitions, dataset fields, and classification rules for Hong Kong translations of Western movie titles (1950–2025).",
    cbFieldsHeading: "Dataset Fields",
    colField: "Field",
    colType: "Type",
    colDesc: "Description",
    typeInteger: "Integer",
    fId: "Unique corpus identifier.",
    typeYearDecade: "Integer / String",
    fYear: "Release year and corresponding decade (1950s–2020s).",
    typeString: "String",
    fSource: "Original Western film or television title.",
    fTarget: "Official Hong Kong Chinese release title.",
    typeCategory: "Category",
    fCategory: "Primary translation strategy assigned to the title pair.",
    typeBoolean: "Boolean",
    fSubset: "Marks whether the row belongs to the 50 famous examples rather than the 500-entry archive baseline.",
    typeStatus: "String / Status",
    fChecked: "Records whether human verification is yes or no.",
    typeUrl: "URL",
    fUrl: "Direct Play It Again record supporting the title pair.",
    cbCatHeading: "Translation Strategy Categories & Decision Rules",
    catLitLabel: "Literal Translation (直譯):",
    catLit: "Directly renders the semantic meaning of the source title without major idiomatic reframing or phonetic name borrowing.",
    catTranslitLabel: "Transliteration (音譯):",
    catTranslit: "Represents names, terms, or titles primarily through Cantonese/Chinese phonetic approximation.",
    catAdaptLabel: "Adaptation / Free Translation (意譯 / 創譯):",
    catAdapt: "Reimagines, adapts, or adds a cultural, idiomatic, or marketing hook in Chinese that diverges from a literal rendering.",
    catHybridLabel: "Hybrid / Partial Translation (混合譯法):",
    catHybrid: "Combines two approaches within one title, such as a phonetic name plus a descriptive phrase, or retained English words alongside Chinese text.",
    cbEdgeHeading: "Boundary & Edge-Case Rules",
    edgeOneLabel: "Character name + descriptive tag:",
    edgeOne: "Classified as Hybrid / Partial Translation when a transliterated or English character name is paired with a meaningful descriptive phrase.",
    edgeTwoLabel: "Retained English words:",
    edgeTwo: "Titles keeping English terms alongside Chinese equivalents are coded as Hybrid / Partial Translation unless the entire title is an untranslated English string.",
    edgeThreeLabel: "AI versus manual review:",
    edgeThree: "Where automated or initial labels appeared ambiguous, manual review against source records took precedence.",
    rpTitle: "Learning Report",
    rpLead: "A diachronic account of how Hong Kong audiences met Western cinema through Chinese release titles, from the post-war studio era to contemporary franchise and streaming releases.",
    rpFocusHeading: "Research Focus",
    rpFocusBody: "This project examines how Hong Kong translators and distributors have localized Western movie titles from 1950 to 2025, comparing historical shifts across decades, differences between archival samples and prominent titles, and changes in Chinese title length.",
    rpFindHeading: "Key Observations",
    findOneLabel: "Evolving naming norms:",
    findOne: "Translation strategies shift over time rather than staying fixed in a single formula, reflecting changing audience familiarity with English, marketing conventions, and cultural positioning.",
    findTwoLabel: "Sample vs. prominent titles:",
    findTwo: "Comparing broader archival entries against well-known titles highlights how visibility and commercial framing interact with translation choices.",
    findThreeLabel: "Title-length patterns:",
    findThree: "Tracking character counts across periods shows how conciseness, subtitle additions, and bilingual phrasing vary over time.",
    rpLimitHeading: "Limitations & Reflection",
    rpLimitBody: "Archival coverage is uneven across decades, and boundary cases between literal translation, adaptation, and hybrid forms require judgment calls. Building this interactive explorer reinforced the value of pairing transparent coding rules and manual verification with visual exploration.",
    aiTitle: "AI Use Declaration",
    aiLead: "Transparent disclosure of how AI tools supported development and how human review governed the final work.",
    aiToolsHeading: "Tools & Tasks Supported by AI",
    aiOneLabel: "Coding and UI assistance:",
    aiOne: "AI coding assistants such as Codex and conversational AI such as Gemini were used to help draft, structure, and refine HTML/CSS/JavaScript visualization and interface code.",
    aiTwoLabel: "Data and drafting support:",
    aiTwo: "AI assisted with data-formatting scripts, initial category generation, and drafting or polishing bilingual text.",
    aiHumanHeading: "Human Oversight & Verification",
    aiThreeLabel: "Corpus and category auditing:",
    aiThree: "Dataset selection, coding rules, edge-case decisions, and title accuracy were manually checked and corrected rather than accepted blindly from model output.",
    aiFourLabel: "Design and publication review:",
    aiFour: "Layout clarity, bilingual phrasing, source traceability, and deployment were reviewed and verified before submission.",
    colExample: "Example",
    colStrategyDoc: "Strategy",
    colDefinition: "Definition",
    colDecision: "Decision criteria",
    colExamples: "Examples",
    catLitDecision: "Use when the central object, action, number, or relationship remains recognizable and no separate marketing or cultural replacement dominates.",
    catLitExamples: "Rear Window → 後窗; Twelfth Night → 第十二夜",
    catTranslitDecision: "Use when sound is the main translation mechanism and no separately translated descriptive phrase or genre hook is added.",
    catTranslitExamples: "Avatar → 阿凡達; Oppenheimer → 奧本海默; Jane Eyre → 簡愛",
    catAdaptDecision: "Use when a new idiom, genre promise, plot frame, or marketing concept replaces the source title's literal semantic center.",
    catAdaptExamples: "Roman Holiday → 金枝玉葉; Interstellar → 星際啟示錄; Chain Lightning → 征空噴射機",
    catHybridDecision: "Use when English letters, a brand, number, or phonetic component coexist with Chinese semantic material; this takes priority over pure transliteration.",
    catHybridExamples: "Barbie → Barbie 芭比; John Wick → 殺神 John Wick; E.T. → E.T. 外星人",
    edgeReissueLabel: "Re-release and version differences:",
    edgeReissue: "Festival, streaming, and restored-release labels remain part of the recorded target string; classification focuses on the title pair while acknowledging that platform additions may increase visible length.",
    reportContents: "Contents",
    reportOriginNav: "Origin",
    reportBackgroundNav: "Background",
    reportGapNav: "Gap",
    reportQuestionsNav: "Questions",
    reportMethodNav: "Method",
    reportAnalysisNav: "Analysis",
    reportConclusionNav: "Conclusion",
    reportReflectionNav: "Reflection",
    reportReferencesNav: "References",
    reportOriginTitle: "Origin",
    reportOriginBody: "Hong Kong translations of Western movie titles offer a compact record of language contact, Cantonese wordplay, changing bilingualism, and commercial localization. This project turns 550 bilingual title pairs from 1950–2025 into a reproducible visual dataset so that broad historical patterns can be compared with individual release choices instead of relying on isolated memories.",
    reportBackgroundTitle: "Background",
    reportBackgroundBody: "Hong Kong release titles sit between English-language marketing, Cantonese entertainment culture, and Chinese literary registers. Mid-century names often draw on four-character idioms and dramatic genre hooks, as in Roman Holiday → 金枝玉葉; later titles move among phonetic transliteration, literal rendering, adaptive frames such as Interstellar → 星際啟示錄, and English-Chinese hybrids such as Free Guy → Guy 你是誰 and John Wick → 殺神 John Wick.",
    reportGapTitle: "Gap",
    reportGapBody: "Film archives preserve many bilingual release records, while translation theory supplies broad labels such as borrowing, literal translation, and adaptation. Studying hundreds of titles systematically still requires explicit operational rules, verifiable source links, separation of general archival releases from famous blockbusters, and interactive views that connect aggregate trends back to individual records.",
    reportQuestionsTitle: "Questions",
    reportQuestionOne: "How did the distribution of the four translation strategies change across the 1950s–2020s?",
    reportQuestionTwo: "How does the 500-entry archival baseline differ from the 50 classic or widely recognized examples?",
    reportQuestionThree: "How do title length, subtitles, retained English, and bilingual phrasing change over time?",
    reportMethodTitle: "Method",
    reportMethodBody: "The corpus was collected from the Play It Again archive at playitagain.info/site/movies/1920/, cleaned, deduplicated, and organised into 500 baseline records plus 50 famous examples spanning 1950–2025. Each row records year, decade, English source title, Hong Kong Chinese title, one strategy category, sample status, human verification status, and a traceable source URL.",
    reportMethodAudit: "Codex generated an initial category framework, followed by pilot testing on ambiguous titles, character-name hybrids, retained English, and subtitle-heavy names. A 10% human audit then reviewed 55 entries and found 3 errors (3/55); these were corrected, definitions were tightened, and 61 records are currently marked human_checked. Manual decisions take priority whenever an automated label conflicts with the source evidence.",
    reportAnalysisTitle: "Analysis",
    reportEvolutionTitle: "Strategy evolution across decades",
    reportEvolutionBody: "Adaptation / Free Translation dominates the whole corpus at 388 of 550 titles (70.5%), but its decade share is not constant: it accounts for 84.1% in the 1950s, falls to 49.3% in the 2000s, and returns to 57.1% in the 2010s. Hybrid / Partial Translation moves in the opposite direction, rising from 1.4% in the 1950s to 37.7% in the 2000s, visible in Roman Holiday → 金枝玉葉, John Wick → 殺神 John Wick, and Barbie → Barbie 芭比.",
    reportSampleTitle: "Archive baseline versus famous examples",
    reportSampleBody: "The baseline is more strongly adaptive: 362 of 500 titles (72.4%) are Adaptation / Free Translation, compared with 26 of 50 famous examples (52.0%). Among famous examples, literal and transliterated titles together account for 14 of 50 (28.0%), compared with 54 of 500 (10.8%) in the baseline, showing that canon selection can materially change the apparent balance of strategies.",
    reportLengthTitle: "Chinese title length and structure",
    reportLengthBody: "The charted title-string length rises from a mean of 4.29 characters in the 1950s to 7.19 in the 2000s and 12.59 in the 2020s. The recent figure is affected by festival, streaming, and subtitle additions, while Hybrid titles have a much longer mean string length (9.78) than Adaptation titles (5.48), reflecting retained English names and explanatory Chinese material.",
    reportConclusionTitle: "Conclusion",
    reportConclusionBody: "Across 75 years, Hong Kong Western title translation is neither static nor reducible to a single formula: adaptation remains dominant while its textual form changes from classical idioms and compact dramatic phrasing to genre hooks, bilingual brand recognition, and longer strings. Pairing trend charts with a searchable, source-linked table makes both macro historical movement and individual title choices legible.",
    reportReflectionTitle: "Reflection",
    reportReflectionBody: "Coverage is uneven: the baseline contains 65–78 titles in most decades but only 44 in the 2020s, and the famous-title sample is deliberately selective rather than random. Border cases still require judgement, and the 10% audit's three errors show why source checking matters. Future work could broaden the archive, distinguish festival and streaming labels from the core title, add release context, and test inter-coder agreement.",
    reportReferencesTitle: "References",
    refPlayItAgain: "— primary archive used for title, year, and Hong Kong source records.",
    refTheory: "— theoretical basis for direct, borrowing, and adaptation procedures.",
    refNorms: "— target-culture norms and descriptive translation research.",
    refDomestication: "— domestication and target-audience orientation.",
    refD3: "— JavaScript library used for the interactive corpus charts.",
    colTool: "Tool",
    colAITasks: "Tasks supported",
    aiCodexTasks: "Front-end structure, HTML/CSS/JavaScript implementation, D3.js chart support, data-processing scripts, initial translation-category suggestions, and bilingual copy drafting.",
    aiGeminiTasks: "Conversational brainstorming, wording review, explanation refinement, and comparative suggestions during the drafting process.",
    aiClassificationTool: "AI-assisted classification",
    aiClassificationTasks: "A first corpus-scale category pass was generated from initial rules. It functioned as a draft to be tested against examples, not as an authoritative final code.",
    aiHumanSourceLabel: "Source confirmation:",
    aiHumanSource: "Play It Again records were checked for title accuracy, screening year, Hong Kong release title, and source_url traceability.",
    aiHumanCodebookLabel: "Codebook ownership:",
    aiHumanCodebook: "The researcher established the four strategy definitions, priority rules, and boundary-case reasoning with concrete corpus examples.",
    aiHumanAuditLabel: "Manual auditing:",
    aiHumanAudit: "A 10% audit reviewed 55 rows and corrected 3 errors (3/55); ambiguous categories were resolved through manual comparison with the archive record.",
    aiHumanDataLabel: "Data and chart verification:",
    aiHumanData: "Counts, percentages, sample membership, title-length measures, chart interactions, and displayed labels were checked against the dataset.",
    aiHumanPublishLabel: "Final design and publication:",
    aiHumanPublish: "Bilingual wording, layout clarity, navigation behavior, file compatibility, and the final published version were reviewed before submission.",
    aiExamplesHeading: "Examples caught during human review",
    aiExampleOne: "Barbie → Barbie 芭比 retained the English brand and was confirmed as Hybrid / Partial Translation rather than a Chinese-only rendering.",
    aiExampleTwo: "Jane Eyre → 簡愛 was reviewed as a sound-led personal-name rendering and retained under Transliteration rather than treated as a literal semantic translation.",
    aiExampleThree: "The Lord of the Rings: The Fellowship of the Ring → 魔戒首部曲之魔戒現身 was checked as a commercial subtitle and franchise reframing, supporting Adaptation / Free Translation.",
    aiFinalStatement: "The researcher completed the final review and takes responsibility for the corpus selection, coding decisions, corrections, interpretation, presentation, and submitted work.",
    colAllowed: "Allowed values / format",
    allowedId: "Unique integer from 1 to 550",
    allowedYear: "1950–2025",
    fDecade: "Decade derived from year and used for diachronic aggregation.",
    allowedSource: "Non-empty Western film or television title",
    allowedTarget: "Non-empty Hong Kong Chinese or bilingual release title",
    allowedCategory: "One of the four exact strategy labels",
    cbStrategyDetailHeading: "Operational Specifications & Verified Examples",
    specDefinition: "Formal definition",
    specInclude: "Include when",
    specExclude: "Exclude when",
    specExamples: "Verified examples",
    catLitExclude: "The source's central semantic identity is replaced by an idiom or marketing frame, or a retained English or phonetic component is mixed with Chinese explanation.",
    catTranslitExclude: "Meaningful translation, a separate Chinese genre phrase, or retained English mixed with semantic material outweighs the phonetic rendering.",
    catAdaptExclude: "The core semantic image remains essentially direct, or phonetic or retained English material is paired with a separately translated Chinese component.",
    catHybridExclude: "The title is purely phonetic with no semantic addition, entirely untranslated English, or a wholesale Chinese rewrite with no retained source-language form.",
    exLitOne: "Rear Window → 《後窗》 — the spatial image remains direct.",
    exLitTwo: "Twelfth Night → 《第十二夜》 — the ordinal title is preserved.",
    exLitThree: "The Godfather → 《教父》 — the central role is transferred directly.",
    exLitFour: "Star Wars → 《星球大戰》 — both core referents remain recognizable.",
    exTranslitOne: "Avatar → 《阿凡達》 — the invented name is phonetically rendered.",
    exTranslitTwo: "Oppenheimer → 《奧本海默》 — the personal name remains sound-led.",
    exTranslitThree: "Titanic → 《鐵達尼號》 — the ship name is phonetically transferred.",
    exTranslitFour: "Jane Eyre → 《簡愛》 — a euphonic character rendering of the name.",
    exAdaptOne: "Roman Holiday → 《金枝玉葉》 — an idiom of refinement replaces the holiday setting.",
    exAdaptTwo: "Interstellar → 《星際啟示錄》 — a science-fiction revelation frame is added.",
    exAdaptThree: "Chain Lightning → 《征空噴射機》 — the title is recast as an aviation adventure.",
    exAdaptFour: "The Terminator → 《未來戰士》 — the character becomes a futuristic action figure.",
    exHybridOne: "Barbie → 《Barbie 芭比》 — the English brand and Chinese phonetic rendering coexist.",
    exHybridTwo: "John Wick → 《殺神 John Wick》 — an action hook precedes the retained English name.",
    exHybridThree: "E.T. → 《E.T. 外星人》 — the acronym is retained with a Chinese semantic gloss.",
    exHybridFour: "Jurassic Park → 《侏羅紀公園》 — a transliterated franchise term is combined with a translated noun.",
    edgeSubtitleLabel: "Subtitle or colon extensions:",
    edgeSubtitle: "Subtitle material is assessed with the main title; a Chinese subtitle that reframes the film may support Adaptation, while retained source-language material may support Hybrid.",
    reportKpiTotalLabel: "Total bilingual pairs",
    reportKpiTotalDetail: "Combined corpus after deduplication",
    reportKpiBaselineLabel: "Archival sample",
    reportKpiBaselineIds: "IDs 1–500",
    reportKpiFamousLabel: "Famous examples",
    reportKpiFamousIds: "IDs 501–550",
    reportKpiSpanLabel: "Time span",
    reportKpiYearsLabel: "years",
    reportKpiCheckedLabel: "human-checked",
    reportVizTitle: "How the interactive views work",
    reportVizOne: "This stacked chart asks how the four strategy shares shift by decade; clicking a decade bar sends that decade to the searchable table.",
    reportVizTwo: "This grouped chart compares baseline and famous-title proportions; clicking a category-and-sample bar filters both dimensions in the table.",
    reportVizThree: "This dot distribution reveals length and script-mix variation by strategy; clicking a film dot searches for that exact title.",
    reportVizTableTitle: "Searchable corpus table",
    reportVizTable: "The table links aggregate patterns back to individual records through search, strategy, decade, sample/verification filters, source links, and 20-row pagination.",
    reflectionLearnedTitle: "What I learned",
    reflectionLearnedBody: "The productive question shifted from “Is this translation faithful?” to “What observable lexical, phonetic, and cultural relationship connects the English and Chinese titles?” That change made disagreement productive because each label could be tied to visible evidence.",
    reflectionDifficultTitle: "What was most difficult",
    reflectionDifficultBody: "The hardest task was defining non-overlapping rules for borderline titles, especially character names paired with genre tags or titles that mixed phonetic, English, and adaptive material. The project avoids guessing unrecorded distributor intentions and instead codes the observable title relationship.",
    reflectionDifferentTitle: "What I would do differently",
    reflectionDifferentBody: "I would establish formal tie-breaking rules and inter-rater or sample validation earlier, then test the interface with both general moviegoers and translators before finalising the information architecture.",
    reflectionAICanTitle: "What AI could do",
    reflectionAICanBody: "AI accelerated data structuring from spreadsheet to JSON, produced initial category suggestions, helped build D3.js visualizations and responsive front-end components, checked count consistency, and polished bilingual interface copy.",
    reflectionAICannotTitle: "What AI could not do",
    reflectionAICannotBody: "AI could not reliably resolve Cantonese or cultural nuance, adjudicate borderline categories without human judgement, identify every misclassification in its own output, or take scholarly responsibility for the final interpretation.",
    chartLoadError: "D3.js could not be loaded. Check the network connection and refresh the page.",
    corpusLoadError: "The corpus could not be loaded. Confirm that corpus.json and corpus-data.js are in this folder.",
    catNames: {
      "Adaptation / Free Translation": "Adaptation / Free Translation",
      "Hybrid / Partial Translation": "Hybrid / Partial Translation",
      "Literal Translation": "Literal Translation",
      "Transliteration": "Transliteration"
    },
    catDefs: {
      "Adaptation / Free Translation": "Reimagines the original title using Cantonese/Chinese idioms, genre hooks, or dramatic framing rather than word-for-word transfer.",
      "Hybrid / Partial Translation": "Retains original English words, acronyms, brand names, or alphanumeric codes paired with a Chinese hook.",
      "Literal Translation": "Direct word-for-word or close semantic rendering of the English title without adding a separate commercial hook.",
      "Transliteration": "Phonetic sound borrowing of proper names into Chinese characters, including euphonic choices like Jane Eyre → 簡愛."
    },
    catExamples: {
      "Adaptation / Free Translation": "e.g., Roman Holiday → 金枝玉葉 · Interstellar → 星際啟示錄",
      "Hybrid / Partial Translation": "e.g., Barbie → Barbie 芭比 · John Wick → 殺神 John Wick",
      "Literal Translation": "e.g., Rear Window → 後窗 · Cloud Atlas → 雲圖",
      "Transliteration": "e.g., Oppenheimer → 奧本海默 · Jane Eyre → 簡愛"
    },
    audienceCards: {
      public: [
        {
          kicker: "Mid-century idiom",
          title: "Poetic titles as emotional shorthand",
          body: "From the 1950s to the 1970s, 102 of 216 sampled Hong Kong titles use exactly four Han characters, often turning a plot into classical imagery or an idiom. Roman Holiday → 金枝玉葉 replaces the holiday with a phrase suggesting precious refinement, promising romance and status before the plot is known.",
          action: "See 1950s adaptations",
          filter: { category: "Adaptation / Free Translation", decade: "1950s" }
        },
        {
          kicker: "Commercial hook",
          title: "Genre and star power enter the title",
          body: "Later distributors increasingly advertise pace, violence, stardom, or a joke before viewers decode the plot. Hybrid titles grow from 8.2% of the sample in the 1980s to 37.7% in the 2000s; John Wick → 殺神 John Wick sells lethal stardom, while Free Guy, listed in this archive as GUY, becomes Guy 你是誰.",
          action: "See hybrid titles",
          filter: { category: "Hybrid / Partial Translation", decade: "ALL" }
        },
        {
          kicker: "Global branding",
          title: "The bilingual blockbuster",
          body: "Across 2000–2025, 62 of 183 entries combine retained English, names, or numbers with Chinese semantic material. Barbie → Barbie 芭比 keeps a globally recognizable brand while adding a familiar Chinese personal name for local audiences.",
          action: "See 2020s hybrids",
          filter: { category: "Hybrid / Partial Translation", decade: "2020s" }
        },
        {
          kicker: "Sound and sense",
          title: "Why phonetic titles rarely stand alone",
          body: "Only 10 of 550 entries are classified as pure Transliteration, while 94 Hybrid titles join sound or English script to a meaningful Chinese hook. The imbalance shows that sound is usually recruited into a larger promise about genre, identity, or entertainment value.",
          action: "See transliteration cases",
          filter: { category: "Transliteration", decade: "ALL" }
        }
      ],
      translator: [
        {
          kicker: "Four-strategy framework",
          title: "Operational boundaries, not impressions",
          body: "Adaptation / Free Translation is the largest category at 388 entries, followed by Hybrid / Partial Translation at 94, Literal Translation at 58, and Transliteration at 10. The coding question is whether the Hong Kong title preserves core meaning, borrows sound, reframes the source, or combines source form with an added Chinese explanation.",
          action: "Compare all strategies",
          filter: { category: "ALL", decade: "ALL", subset: "ALL" }
        },
        {
          kicker: "Coding boundaries",
          title: "Three decisions that define the edges",
          body: "Jane Eyre → 簡愛 is coded Transliteration because the name is primarily rendered through euphonic characters rather than translated semantically. The Lord of the Rings: The Fellowship of the Ring → 魔戒首部曲之魔戒現身 is Adaptation because the subtitle is commercially reframed, while Barbie → Barbie 芭比 is Hybrid because English branding and Chinese phonetic material remain together.",
          action: "Open the Lord of the Rings record",
          filter: { search: "Lord of the Rings", category: "ALL", decade: "ALL" }
        },
        {
          kicker: "Verification trail",
          title: "AI-assisted tagging with human audit",
          body: "Every one of the 550 entries carries a provisional strategy label, a direct Play It Again source_url, and a human_checked status. The audit currently covers 61 rows—50 baseline entries and 11 famous examples—so the subset filter can separate reviewed evidence from titles still awaiting final confirmation.",
          action: "Show human-checked entries",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        },
        {
          kicker: "Sample comparison",
          title: "Archive baseline versus famous classics",
          body: "The 500-entry baseline contains 362 adaptations, 84 hybrids, 49 literal titles, and 5 transliterations. Among the 50 famous examples, adaptations fall to 26 while literal and transliterated titles rise to 14, showing how a canon-weighted sample can shift the apparent balance of strategies.",
          action: "Compare famous examples",
          filter: { category: "ALL", decade: "ALL", subset: "FAMOUS" }
        }
      ],
      origins: [
        {
          kicker: "Research origins",
          title: "From viewing memory to a 75-year corpus",
          body: "The project began with a question about why the same Western film can sound lyrical, comic, threatening, or faintly foreign in different Hong Kong release eras. Comparing those viewing memories across distributors, genres, and decades revealed a recurring pattern of strategic naming rather than isolated translation choices.",
          action: "Explore the full corpus",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "Temporal scope",
          title: "Seventy-five years, 550 title pairs",
          body: "The final dataset spans 1950–2025 and combines a 500-entry archive baseline with 50 famous examples. It includes eight decades and all four coding categories, allowing early studio-era idioms to be compared directly with recent bilingual franchise titles.",
          action: "Start with the 1950s sample",
          filter: { category: "ALL", decade: "1950s", subset: "ALL", search: "" }
        },
        {
          kicker: "Course context",
          title: "Designed for Translation Technology in the Age of AI",
          body: "The corpus was developed for 2026R1 Translation Technology in the Age of AI as a practical test of how computational tools can support translation research. The interface therefore connects a traditional codebook to structured data, interactive charts, and an auditable verification workflow.",
          action: "Compare all 550 records",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "Analytical lens",
          title: "From memorable titles to measurable patterns",
          body: "The research question shifted from asking which Hong Kong title is cleverest to asking what recurring strategies produce those effects. That reframing made it possible to compare adaptation, transliteration, literal transfer, and mixed forms at corpus scale while still preserving individual title histories.",
          action: "Open the strategy explorer",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        }
      ],
      method: [
        {
          kicker: "Data collection and audit",
          title: "A 10% spot check revealed real errors",
          body: "Source records were collected from the Play It Again archive, then reviewed through a 10% human spot check. The audit examined 55 entries and found that 3 were wrong (3/55), showing why an archive extraction must be verified rather than treated as ground truth.",
          action: "Show human-checked entries",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        },
        {
          kicker: "Automated first pass",
          title: "Codex generated the initial category framework",
          body: "Category definitions and the first corpus-scale classification were generated automatically with Codex. Reviewing that output revealed that parts of the initial classification were off, especially where a title combined sound, English branding, and localized semantic material.",
          action: "Compare the strategy distribution",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "Rule refinement",
          title: "Concrete examples made the boundaries sharper",
          body: "Adding explicit examples sharpened the rules: Barbie → Barbie 芭比 became a benchmark for Hybrid / Partial Translation. Adaptation / Free Translation was defined as reimagining, adapting, or adding a cultural, idiomatic, or marketing hook in Chinese that diverges from a literal rendering, with examples including 征空噴射機, 金枝玉葉, and 星際啟示錄.",
          action: "Open Adaptation / Free Translation",
          filter: { category: "Adaptation / Free Translation", decade: "ALL" }
        },
        {
          kicker: "Post-refinement accuracy",
          title: "Consistent rules, then targeted human fixes",
          body: "Once the refined definitions and examples were in place, the categories were applied consistently across the corpus and only a few remaining errors needed manual human correction. The human_checked field keeps those fixes visible and auditable rather than hiding the judgement behind the final labels.",
          action: "Review the human-fixed records",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        }
      ]
    },
    edgeHeading: "Edge-Case Decision Spotlight",
    edgeHint: "Three labels that require more than surface keyword matching",
    edgeCases: [
      {
        source: "Jane Eyre",
        target: "簡愛",
        category: "Transliteration",
        reason: "簡愛 is an established, euphonic Chinese rendering of the personal name. The title transfers the name primarily through sound rather than translating its semantic component or adding a separate genre phrase."
      },
      {
        source: "The Lord of the Rings: The Fellowship of the Ring",
        target: "魔戒首部曲之魔戒現身",
        category: "Adaptation / Free Translation",
        reason: "魔戒 identifies the object and franchise, while 首部曲之魔戒現身 turns the subtitle into a commercial franchise-chapter phrase. No transliterated or retained English component remains, so the result is a semantic reframing."
      },
      {
        source: "Barbie",
        target: "Barbie 芭比",
        category: "Hybrid / Partial Translation",
        reason: "The title retains the English brand and adds the phonetic Chinese name 芭比. This bilingual brand positioning exceeds pure transliteration while stopping short of a full semantic translation."
      }
    ]
  },
  zh: {
    siteTitle: "香港西片譯名演變語料庫（1950–2025）",
    siteSubtitle: "橫跨 75 年、收錄 550 部西方電影香港本地化譯名的雙語互動探索平台",
    kpiTotal: "語料庫總筆數（500 筆檔案抽樣 + 50 筆經典代表作）",
    kpiAdapt: "意譯 / 創譯佔比（共 388 部，歷年主流策略）",
    kpiHybrid: "混合翻譯（中英夾雜）激增（1950s 1.4% → 2000s 37.7%）",
    kpiChecked: "人工校核筆數（含全部 50 部經典代表作）",
    audienceHeading: "依使用視角探索",
    tabPublic: "影迷與大眾讀者",
    tabTranslator: "翻譯學者與研究者",
    tabOrigins: "研究緣起",
    tabMethod: "方法反思",
    codebookHeading: "四分法翻譯策略編碼手冊（Codebook）",
    codebookHint: "點擊任一策略卡片，即可篩選下方語料庫列表",
    vizHeading: "互動式語料數據視覺化",
    resetFilters: "重設所有篩選",
    chart1Title: "1. 各年代翻譯策略演變趨勢（1950s–2020s）",
    chart1Desc: "呈現各年代四種翻譯策略的比例或數量變化。點擊任一年代長條可即時篩選下方片單。",
    modePct: "百分比 (%)",
    modeCnt: "篇數",
    chart2Title: "2. 檔案抽樣（1–500）與經典代表作（501–550）策略對比",
    chart2Desc: "比較一般檔案樣本與 50 部知名經典西片在翻譯策略分佈上的差異。",
    chart3Title: "3. 各翻譯策略的香港譯名字數分佈",
    chart3Desc: "檢視不同翻譯策略下香港譯名的字元長度分佈。點擊圓點可查看該部電影詳情。",
    explorerHeading: "雙語語料庫檢索器",
    labelSearch: "搜尋英文原名或香港譯名",
    labelCategory: "翻譯策略",
    labelDecade: "年代",
    labelSubset: "子集 / 校核狀態",
    optAllStrategies: "全部策略 (550)",
    optAllDecades: "全部年代 (1950s–2020s)",
    optAllSubsets: "全部語料 (550)",
    optFamous: "經典代表作 (ID 501–550)",
    optBaseline: "檔案基準抽樣 (ID 1–500)",
    optChecked: "僅顯示已人工校核 (61)",
    colYear: "年份",
    colSource: "英文原片名",
    colTarget: "香港譯名（繁中）",
    colStrategy: "翻譯策略",
    colStatus: "標籤與檔案來源",
    footerText: "2026R1 AI 時代的翻譯科技期末專案 · 原始數據採樣自 Play It Again 電影檔案庫（playitagain.info）並經人工校核。",
    navExplorer: "探索主頁",
    navCodebook: "編碼手冊",
    navReport: "學習報告",
    navAi: "AI 使用聲明",
    cbTitle: "編碼手冊（Codebook）",
    cbLead: "1950–2025年香港西片譯名語料之欄位說明、翻譯策略定義與邊界判定規則。",
    cbFieldsHeading: "資料欄位說明",
    colField: "欄位",
    colType: "型態",
    colDesc: "說明",
    typeInteger: "整數",
    fId: "語料庫的唯一識別碼。",
    typeYearDecade: "整數／字串",
    fYear: "上映年份與所屬年代（1950s–2020s）。",
    typeString: "字串",
    fSource: "西片或西方電視作品的英文原名。",
    fTarget: "香港正式上映所用的中文譯名。",
    typeCategory: "類別",
    fCategory: "該筆片名對照所歸類的主要翻譯策略。",
    typeBoolean: "布林值",
    fSubset: "標示該筆資料屬於50個著名例子，抑或500筆基礎檔案樣本。",
    typeStatus: "字串／狀態",
    fChecked: "記錄該筆資料是否已由人工核查，值為yes或no。",
    typeUrl: "網址",
    fUrl: "支持該筆片名對照的Play It Again原始紀錄連結。",
    cbCatHeading: "四大翻譯策略定義與判定原則",
    catLitLabel: "直譯（Literal Translation）：",
    catLit: "以貼近原文語意的方式直接轉譯片名，不作大幅文化改寫或純音譯借詞。",
    catTranslitLabel: "音譯（Transliteration）：",
    catTranslit: "主要透過粵語或中文發音近似字，轉寫人名、專有名詞或片名。",
    catAdaptLabel: "意譯／創譯（Adaptation / Free Translation）：",
    catAdapt: "以文化、成語或市場賣點重新想像、改寫或加入偏離直譯的中文提示。",
    catHybridLabel: "混合譯法（Hybrid / Partial Translation）：",
    catHybrid: "在同一片名中結合多種策略，例如音譯或英文名搭配描述性詞組，或中英夾雜。",
    cbEdgeHeading: "邊界案例與衝突處理規則",
    edgeOneLabel: "角色／專有名詞＋描述詞組：",
    edgeOne: "若同時包含音譯或英文名稱與具意義的描述詞組，歸入混合／部分翻譯。",
    edgeTwoLabel: "保留英文詞彙：",
    edgeTwo: "若片名保留英文詞彙並搭配中文文字，除全英文片名外，一般歸入混合／部分翻譯。",
    edgeThreeLabel: "AI初標與人工複核衝突：",
    edgeThree: "當自動或初步分類出現模糊時，以對照原始資料後的人工核查結果為準。",
    rpTitle: "學習報告（Learning Report）",
    rpLead: "追溯香港觀眾如何透過中文譯名接觸西方電影，由戰後片廠年代延伸至當代系列片與串流發行。",
    rpFocusHeading: "研究焦點",
    rpFocusBody: "本專題探討1950至2025年間香港翻譯者與發行商如何本地化西片譯名，並比較不同年代的策略轉變、檔案抽樣與知名片名的差異，以及中文片名字數的變化。",
    rpFindHeading: "主要觀察重點",
    findOneLabel: "譯名風格隨時代演變：",
    findOne: "翻譯策略並非一成不變，而是隨觀眾對英文的熟悉程度、市場宣傳慣例及文化定位而調整。",
    findTwoLabel: "抽樣與知名片名對照：",
    findTwo: "把一般檔案條目與廣為人知的片名並列，可觀察曝光度及商業定位如何影響翻譯選擇。",
    findThreeLabel: "片名長度模式：",
    findThree: "追蹤不同時期的中文字數，可看出精簡化、副標補充與中英並置策略的變化。",
    rpLimitHeading: "研究限制與反思",
    rpLimitBody: "各年代的檔案覆蓋並不平均，而直譯、意譯與混合形式之間的部分邊界個案仍需研究者判斷。建立這個互動探索平台，進一步證明透明編碼規則、人工核查與視覺分析必須互相配合。",
    aiTitle: "AI 使用聲明（AI Use Declaration）",
    aiLead: "清楚說明AI工具如何輔助開發，以及人工核查如何把關最終成果。",
    aiToolsHeading: "AI輔助的工具與工作",
    aiOneLabel: "程式與介面輔助：",
    aiOne: "使用Codex等AI程式輔助工具，以及Gemini等對話式AI，協助撰寫、組織及修訂HTML/CSS/JavaScript視覺化與介面程式碼。",
    aiTwoLabel: "資料與文字支援：",
    aiTwo: "AI協助處理資料格式腳本、生成初步分類，以及撰寫和潤飾雙語文字。",
    aiHumanHeading: "人工把關與核查",
    aiThreeLabel: "語料與分類核查：",
    aiThree: "資料選擇、編碼規則、邊界個案判定及片名準確度均由人工檢查與修正，而非直接採用模型輸出。",
    aiFourLabel: "設計與發布確認：",
    aiFour: "版面清晰度、雙語用詞、來源追溯及發布結果均於提交前經人工審視確認。",
    colExample: "例子",
    colStrategyDoc: "策略",
    colDefinition: "定義",
    colDecision: "判定條件",
    colExamples: "真實片名例子",
    catLitDecision: "當核心物件、動作、數字或關係仍可辨認，而且沒有另一組文化或市場概念主導譯名時使用。",
    catLitExamples: "Rear Window → 《後窗》；Twelfth Night → 《第十二夜》",
    catTranslitDecision: "當聲音是主要翻譯機制，而且沒有另加獨立的中文描述或類型提示時使用。",
    catTranslitExamples: "Avatar → 《阿凡達》；Oppenheimer → 《奧本海默》；Jane Eyre → 《簡愛》",
    catAdaptDecision: "當新的成語、類型承諾、情節框架或市場概念取代原題的字面語義中心時使用。",
    catAdaptExamples: "Roman Holiday → 《金枝玉葉》；Interstellar → 《星際啟示錄》；Chain Lightning → 《征空噴射機》",
    catHybridDecision: "當英文字母、品牌、數字或音譯成分與中文語義材料並存時使用；此類別優先於純音譯。",
    catHybridExamples: "Barbie → 《Barbie 芭比》；John Wick → 《殺神 John Wick》；E.T. → 《E.T. 外星人》",
    edgeReissueLabel: "重映與版本差異：",
    edgeReissue: "影展、串流及修復重映標籤仍保留在紀錄中的完整香港片名；分類聚焦片名對照的核心，同時承認平台附加文字會增加可見長度。",
    reportContents: "目錄",
    reportOriginNav: "研究緣起",
    reportBackgroundNav: "背景脈絡",
    reportGapNav: "研究缺口",
    reportQuestionsNav: "研究問題",
    reportMethodNav: "研究方法",
    reportAnalysisNav: "分析發現",
    reportConclusionNav: "研究結論",
    reportReflectionNav: "學習反思",
    reportReferencesNav: "參考資料",
    reportOriginTitle: "研究緣起",
    reportOriginBody: "香港的西方電影譯名記錄了語言接觸、粵語文字遊戲、雙語能力轉變及商業本地化。本研究把1950至2025年的550對中英片名整理成可重現的視覺化資料集，使宏觀歷時趨勢能與個別上映選擇互相對照，而非依靠零散記憶。",
    reportBackgroundTitle: "背景脈絡",
    reportBackgroundBody: "香港上映片名同時處於英語市場宣傳、粵語娛樂文化與中文文學語域之間。二十世紀中葉譯名常用四字成語及戲劇類型包裝，如Roman Holiday → 《金枝玉葉》；其後在音譯、直譯、改編框架如Interstellar → 《星際啟示錄》，以及Free Guy → 《Guy 你是誰》、John Wick → 《殺神 John Wick》等中英混合形式之間游移。",
    reportGapTitle: "研究缺口",
    reportGapBody: "電影檔案保留大量雙語上映紀錄，翻譯理論亦提供借詞、直譯與改編等宏觀標籤。然而，要系統研究數百個片名，仍須建立明確操作規則、可核實的來源連結、把一般檔案上映與著名大片分開，並以互動視圖把整體趨勢連回個別紀錄。",
    reportQuestionsTitle: "研究問題",
    reportQuestionOne: "四類翻譯策略在1950s至2020s之間的分佈如何變化？",
    reportQuestionTwo: "500筆檔案基礎樣本與50個經典或知名例子之間有何差異？",
    reportQuestionThree: "片名字數、副標、保留英文與中英並置結構如何隨年代改變？",
    reportMethodTitle: "研究方法",
    reportMethodBody: "語料採自Play It Again檔案庫的playitagain.info/site/movies/1920/，經清理及去重後整理成500筆基礎紀錄與50個著名例子，涵蓋1950至2025年。每行記錄年份、年代、英文原題、香港中文片名、一個主要策略類別、樣本狀態、人工核查狀態及可追溯的來源網址。",
    reportMethodAudit: "Codex先產生初步類別框架，再以邊界片名、角色名混合譯法、保留英文及含副題片名進行先導測試。研究其後進行10%人工抽查，檢視55筆並發現3筆錯誤（3/55）；相關紀錄已修正、定義亦收緊，目前有61筆標記為human_checked。當自動標籤與來源證據衝突時，以人工決定為準。",
    reportAnalysisTitle: "分析發現",
    reportEvolutionTitle: "各年代策略演變",
    reportEvolutionBody: "改編／意譯是全語料庫最大類別，550筆中有388筆（70.5%），但各年代比例並不固定：1950s為84.1%，2000s降至49.3%，2010s回升至57.1%。混合／部分翻譯則由1950s的1.4%升至2000s的37.7%，例子包括Roman Holiday → 《金枝玉葉》、John Wick → 《殺神 John Wick》及Barbie → 《Barbie 芭比》。",
    reportSampleTitle: "檔案樣本與著名例子對照",
    reportSampleBody: "基礎樣本較偏向改編／意譯：500筆中有362筆（72.4%），而50個著名例子中則有26筆（52.0%）。著名例子中的直譯與音譯合共14/50（28.0%），明顯高於基礎樣本的54/500（10.8%），說明經典片單的選材會改變策略比例的整體外觀。",
    reportLengthTitle: "中文片名字數與結構",
    reportLengthBody: "圖表所示片名總長度由1950s平均4.29字，升至2000s的7.19字及2020s的12.59字。近期數字受影展、串流及副標文字影響；混合式片名的平均長度為9.78字，明顯高於改編／意譯的5.48字，反映保留英文名稱及加入中文說明的結構。",
    reportConclusionTitle: "研究結論",
    reportConclusionBody: "七十五年間，香港西方電影譯名既非靜止，也不能化約為單一公式：改編／意譯保持主導，但其語言形式由古典成語及濃縮戲劇措辭，轉向類型賣點、雙語品牌辨識及更長片名字串。趨勢圖與可搜尋、可追溯的資料表並置，使宏觀歷史轉向與個別片名選擇同樣清晰。",
    reportReflectionTitle: "學習反思與限制",
    reportReflectionBody: "資料覆蓋並不平均：多數年代的基礎樣本有65至78筆，但2020s只有44筆；著名例子亦屬刻意選擇而非隨機抽樣。部分邊界個案仍需判斷，10%抽查發現的三筆錯誤亦說明來源核對的重要。未來可擴充檔案、把影展與串流標籤和核心片名分開記錄、加入上映脈絡，並測試編碼者間一致性。",
    reportReferencesTitle: "參考資料",
    refPlayItAgain: "—— 用於片名、年份及香港上映紀錄的主要原始檔案。",
    refTheory: "—— 直譯、借詞及改編程序的理論基礎。",
    refNorms: "—— 目標文化規範與描述性翻譯研究。",
    refDomestication: "—— 歸化翻譯與目標讀者取向。",
    refD3: "—— 製作互動語料圖表所用的JavaScript圖像庫。",
    colTool: "工具",
    colAITasks: "協助項目",
    aiCodexTasks: "前端結構、HTML/CSS/JavaScript實作、D3.js圖表支援、資料處理腳本、初步翻譯策略建議，以及中英文案草擬。",
    aiGeminiTasks: "在草擬階段協助對話式構思、用語檢視、解釋潤飾及比較不同表述方案。",
    aiClassificationTool: "AI輔助分類",
    aiClassificationTasks: "根據初步規則產生第一輪全語料庫分類。此輪結果只作為待驗證草稿，並非權威性的最終編碼。",
    aiHumanSourceLabel: "來源確認：",
    aiHumanSource: "逐筆核對Play It Again紀錄中的片名、上映年份、香港譯名及source_url可追溯性。",
    aiHumanCodebookLabel: "編碼規則主導：",
    aiHumanCodebook: "由研究者制定四類策略定義、優先次序及邊界個案理據，並以真實語料例子校驗。",
    aiHumanAuditLabel: "人工抽查：",
    aiHumanAudit: "以10%比例檢查55筆資料並修正3筆錯誤（3/55）；模糊類別均透過與原始檔案紀錄對照後決定。",
    aiHumanDataLabel: "數據與圖表核查：",
    aiHumanData: "數量、百分比、樣本歸屬、片名長度、圖表互動及顯示標籤均與資料集核對。",
    aiHumanPublishLabel: "最終設計與發布：",
    aiHumanPublish: "雙語用詞、版面清晰度、導覽行為、檔案兼容性及最終發布版本均於提交前審視。",
    aiExamplesHeading: "人工審核期間發現的具體案例",
    aiExampleOne: "Barbie → 《Barbie 芭比》保留英文品牌，因此確認為混合／部分翻譯，而不是只有中文的譯名。",
    aiExampleTwo: "Jane Eyre → 《簡愛》經審核後視為由聲音主導的人名呈現，保留在音譯類別，而非當作字面語義直譯。",
    aiExampleThree: "The Lord of the Rings: The Fellowship of the Ring → 《魔戒首部曲之魔戒現身》經核對為商業副題與系列重構，因此支持改編／意譯。",
    aiFinalStatement: "研究者完成最終審核，並對語料選擇、編碼判斷、修正、詮釋、呈現及提交成果負責。",
    colAllowed: "容許值／格式",
    allowedId: "1至550的唯一整數",
    allowedYear: "1950–2025",
    fDecade: "由年份推導、供歷時分析彙總使用的年代欄位。",
    allowedSource: "非空的西方電影或電視作品原名",
    allowedTarget: "非空的香港中文或中英並置上映片名",
    allowedCategory: "四個既定策略標籤之一",
    cbStrategyDetailHeading: "操作規範與已核實例子",
    specDefinition: "正式定義",
    specInclude: "納入條件",
    specExclude: "排除條件",
    specExamples: "已核實片名例子",
    catLitExclude: "原題核心語義被成語或市場包裝取代，或保留英文或音譯成分並加入中文解釋時，不歸為直譯。",
    catTranslitExclude: "當有意義翻譯、獨立中文類型詞組，或保留英文並混合語義材料時，音譯已不是主要機制，因此不歸為音譯。",
    catAdaptExclude: "核心語義仍基本直接保留，或音譯／保留英文成分與另行翻譯的中文部分並存時，不歸為改編／意譯。",
    catHybridExclude: "全為純音譯而沒有語義補充、全為未翻譯英文，或完全改寫而沒有保留原文形式時，不歸為混合／部分翻譯。",
    exLitOne: "Rear Window → 《後窗》——空間意象直接保留。",
    exLitTwo: "Twelfth Night → 《第十二夜》——序數與時間意象均保留。",
    exLitThree: "The Godfather → 《教父》——核心角色關係直接轉移。",
    exLitFour: "Star Wars → 《星球大戰》——兩個核心指涉均可辨認。",
    exTranslitOne: "Avatar → 《阿凡達》——虛構名稱以聲音呈現。",
    exTranslitTwo: "Oppenheimer → 《奧本海默》——人物姓氏以音譯為主。",
    exTranslitThree: "Titanic → 《鐵達尼號》——船名以聲音轉寫。",
    exTranslitFour: "Jane Eyre → 《簡愛》——以悅耳漢字呈現人物姓名。",
    exAdaptOne: "Roman Holiday → 《金枝玉葉》——以形容尊貴秀雅的成語取代假期場景。",
    exAdaptTwo: "Interstellar → 《星際啟示錄》——加入科幻啟示式框架。",
    exAdaptThree: "Chain Lightning → 《征空噴射機》——改寫成航空冒險片名。",
    exAdaptFour: "The Terminator → 《未來戰士》——角色被重塑為未來動作人物。",
    exHybridOne: "Barbie → 《Barbie 芭比》——英文品牌與中文音譯同時保留。",
    exHybridTwo: "John Wick → 《殺神 John Wick》——中文動作提示置於保留英文名之前。",
    exHybridThree: "E.T. → 《E.T. 外星人》——保留英文縮寫並加入中文語義說明。",
    exHybridFour: "Jurassic Park → 《侏羅紀公園》——音譯系列詞與意譯名詞結合。",
    edgeSubtitleLabel: "副題或冒號延伸：",
    edgeSubtitle: "副題須與主片名一併判斷；若中文副題重構電影定位，可支持改編／意譯；若保留原文材料，則可支持混合／部分翻譯。",
    reportKpiTotalLabel: "雙語片名對照總數",
    reportKpiTotalDetail: "去重後的合併語料庫",
    reportKpiBaselineLabel: "檔案基礎樣本",
    reportKpiBaselineIds: "ID 1–500",
    reportKpiFamousLabel: "著名例子",
    reportKpiFamousIds: "ID 501–550",
    reportKpiSpanLabel: "時間範圍",
    reportKpiYearsLabel: "年",
    reportKpiCheckedLabel: "筆已人工核查",
    reportVizTitle: "互動圖表與資料表如何運作",
    reportVizOne: "堆疊圖顯示四類策略比例如何隨年代改變；點擊年代長條會把該年代送入可搜尋片單。",
    reportVizTwo: "分組柱圖比較基礎樣本與著名例子的策略比例；點擊類別及樣本柱會同時篩選兩個維度。",
    reportVizThree: "點狀分佈圖展示不同策略的片名字數與中英文字組合；點擊電影圓點會搜尋該片名。",
    reportVizTableTitle: "可搜尋語料表",
    reportVizTable: "資料表透過搜尋、策略、年代、樣本／核查狀態、來源連結及每頁20筆分頁，把宏觀趨勢連回個別紀錄。",
    reflectionLearnedTitle: "我的學習",
    reflectionLearnedBody: "研究問題由「這個譯名是否忠實？」轉變為「英文與中文片名之間有何可觀察的詞彙、語音及文化關係？」這使每個分類標籤都能連結到可見證據，也讓分歧變得可討論。",
    reflectionDifficultTitle: "最困難之處",
    reflectionDifficultBody: "最困難的是為邊界片名訂立互斥規則，例如角色姓名加上類型標籤，或同時混合音譯、英文及改編材料。本研究避免猜測未記錄的發行商意圖，只編碼可觀察的片名關係。",
    reflectionDifferentTitle: "如可重做，我會改變甚麼",
    reflectionDifferentBody: "我會更早建立正式破例規則與編碼者間／樣本檢驗，並在定稿資訊架構前，分別邀請一般觀眾及翻譯工作者試用介面。",
    reflectionAICanTitle: "AI能做到甚麼",
    reflectionAICanBody: "AI可加快由試算表整理成JSON、提供初步分類建議、協助建立D3.js圖表及響應式前端、檢查數字一致性，以及潤飾雙語介面文字。",
    reflectionAICannotTitle: "AI不能取代甚麼",
    reflectionAICannotBody: "AI不能可靠判斷粵語及文化細節、在沒有人工判斷下裁決邊界類別、自行找出輸出中的所有誤分類，也不能承擔最終學術詮釋責任。",
    chartLoadError: "未能載入 D3.js。請檢查網絡連線並重新整理頁面。",
    corpusLoadError: "未能載入語料庫。請確認 corpus.json 及 corpus-data.js 位於同一資料夾。",
    catNames: {
      "Adaptation / Free Translation": "意譯 / 創譯 (Adaptation)",
      "Hybrid / Partial Translation": "混合 / 部分翻譯 (Hybrid)",
      "Literal Translation": "直譯 (Literal)",
      "Transliteration": "音譯 (Transliteration)"
    },
    catDefs: {
      "Adaptation / Free Translation": "脫離字面直譯，運用四字成語、類型片賣點或戲劇化中文副標重新創作片名。",
      "Hybrid / Partial Translation": "保留英文單字、縮寫、品牌名稱或數字代號，並搭配中文宣傳語。",
      "Literal Translation": "貼近原文詞義進行直接語義轉換，未額外添加商業噱頭或改寫副標。",
      "Transliteration": "依原文發音轉寫為漢字，包含《簡愛》（Jane Eyre）等音義兼顧的人名音譯。"
    },
    catExamples: {
      "Adaptation / Free Translation": "例：Roman Holiday → 《金枝玉葉》 · 《魔戒首部曲之魔戒現身》",
      "Hybrid / Partial Translation": "例：Barbie → 《Barbie 芭比》 · John Wick → 《殺神 John Wick》",
      "Literal Translation": "例：Rear Window → 《後窗》 · Cloud Atlas → 《雲圖》",
      "Transliteration": "例：Oppenheimer → 《奧本海默》 · Jane Eyre → 《簡愛》"
    },
    audienceCards: {
      public: [
        {
          kicker: "二十世紀中葉的典雅意象",
          title: "以詩意片名預告情感",
          body: "在一九五〇至七〇年代的216個樣本中，有102個香港譯名恰好使用四個漢字，常把情節轉化為古典意象或成語。《Roman Holiday》譯作《金枝玉葉》，以形容尊貴秀雅的成語取代假期的字面場景，在觀眾知道劇情前先承諾浪漫與身分想像。",
          action: "查看一九五〇年代的改編片名",
          filter: { category: "Adaptation / Free Translation", decade: "1950s" }
        },
        {
          kicker: "商業賣點",
          title: "類型、動作與明星走進片名",
          body: "較後期的片商更傾向先推銷節奏、暴力、明星或笑點，再讓觀眾辨認原片情節。混合式片名由1980s樣本的8.2%升至2000s的37.7%；《John Wick》成為《殺神 John Wick》以突出殺手形象，而語料庫列作GUY的《Free Guy》則譯成《Guy 你是誰》。",
          action: "查看混合式片名",
          filter: { category: "Hybrid / Partial Translation", decade: "ALL" }
        },
        {
          kicker: "全球品牌",
          title: "中英並置的現代大片",
          body: "在2000至2025年的183個條目中，有62個保留英文、專名或數字，並加入中文語義材料。《Barbie》譯作《Barbie 芭比》，既保留全球辨識度，也以熟悉的中文名字提高本地親近感。",
          action: "查看二〇二〇年代的混合片名",
          filter: { category: "Hybrid / Partial Translation", decade: "2020s" }
        },
        {
          kicker: "聲音與意義",
          title: "純音譯為何很少單獨出現",
          body: "550個條目中只有10個被歸為純音譯，卻有94個混合式片名把聲音或英文文字與具意義的中文提示結合。這個差距顯示，語音通常不是獨立答案，而是被納入類型、身分或娛樂賣點之中。",
          action: "查看音譯個案",
          filter: { category: "Transliteration", decade: "ALL" }
        }
      ],
      translator: [
        {
          kicker: "四類策略框架",
          title: "以操作邊界取代印象判斷",
          body: "最大類別是改編／意譯，共388個，其次是混合／部分翻譯94個、直譯58個與音譯10個。編碼問題不是片名「好不好」，而是它究竟保留核心意義、借用聲音、重構原題，還是同時保留原文形式並加入中文解釋。",
          action: "比較全部策略",
          filter: { category: "ALL", decade: "ALL", subset: "ALL" }
        },
        {
          kicker: "編碼邊界",
          title: "三個決定策略分界的個案",
          body: "《Jane Eyre》譯作《簡愛》，姓名主要以悅耳漢字呈現而非語義直譯，因此歸為音譯。《The Lord of the Rings: The Fellowship of the Ring》在《魔戒首部曲之魔戒現身》中被改寫為系列章節，故屬改編／意譯；《Barbie 芭比》同時保留英文品牌與中文音譯，因此屬混合／部分翻譯。",
          action: "開啟《魔戒》條目",
          filter: { search: "Lord of the Rings", category: "ALL", decade: "ALL" }
        },
        {
          kicker: "核查紀錄",
          title: "AI輔助標註與人工審核",
          body: "全部550個條目均有暫定策略標籤、直接的Play It Again source_url及human_checked狀態。目前人工核查涵蓋61行，包括50個基礎條目與11個著名例子，因此子集篩選可區分已審核證據與仍待確認的片名。",
          action: "顯示已人工核查條目",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        },
        {
          kicker: "樣本比較",
          title: "基礎檔案與著名經典",
          body: "500個基礎條目包括362個改編／意譯、84個混合、49個直譯及5個音譯。50個著名例子中，改編／意譯降至26個，直譯與音譯合共升至14個，顯示以經典作品為主的樣本會改變策略比例的外觀。",
          action: "比較著名例子",
          filter: { category: "ALL", decade: "ALL", subset: "FAMOUS" }
        }
      ],
      origins: [
        {
          kicker: "研究緣起",
          title: "從觀影記憶走向七十五年語料庫",
          body: "本研究始於一個問題：為何同一部西方電影在不同年代的香港上映版本中，會顯得典雅、惹笑、具威脅感或帶異國味？比較不同發行商、類型與年代的觀影記憶後，研究發現這些名稱並非零散選擇，而是反覆出現的策略模式。",
          action: "探索完整語料庫",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "時間範圍",
          title: "橫跨七十五年、共550對片名",
          body: "最終資料集涵蓋1950至2025年，由500個基礎檔案條目及50個著名例子組成。語料橫跨八個年代及四類策略，讓早期片廠時期的典雅命名可直接對照近年的中英混合系列片名。",
          action: "由一九五〇年代樣本開始",
          filter: { category: "ALL", decade: "1950s", subset: "ALL", search: "" }
        },
        {
          kicker: "課程背景",
          title: "為人工智能時代的翻譯科技而設",
          body: "語料庫為2026R1「人工智能時代的翻譯科技」而開發，旨在實測數碼工具如何支援翻譯研究。網站因此把傳統編碼手冊連接到結構化資料、互動圖表及可審核的核查流程。",
          action: "比較全部550項紀錄",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "分析視角",
          title: "由難忘片名走向可量度模式",
          body: "研究問題由「哪個香港譯名最巧妙」轉向「哪些反覆出現的策略造成這些效果」。這個轉向讓我們能在語料層面比較改編、音譯、直譯及混合形式，同時保留每一個片名的個別歷史。",
          action: "開啟策略探索視圖",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        }
      ],
      method: [
        {
          kicker: "資料收集與抽查",
          title: "10%人工抽查揭示實際錯誤",
          body: "原始資料先從Play It Again檔案庫收集，再以10%比例進行人工抽查。抽查共檢視55筆紀錄，其中3筆發現有誤（3/55），說明檔案擷取結果必須經過核查，不能直接視為準確無誤的基準資料。",
          action: "顯示已人工核查條目",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        },
        {
          kicker: "自動初標",
          title: "Codex生成初步類別框架",
          body: "最初的類別定義及語料庫層級分類由Codex自動產生。檢視輸出後發現，部分初步分類出現偏差，尤其在片名同時結合聲音、英文品牌與本地語義材料時更為明顯。",
          action: "比較策略分佈",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "收緊分類規則",
          title: "具體例子令類別界線更清晰",
          body: "加入具體例子後，分類規則變得更嚴謹：《Barbie 芭比》成為混合／部分翻譯的基準案例。改編／意譯則界定為以文化、成語或市場賣點重新想像、改寫或加入偏離直譯的中文提示，例子包括《征空噴射機》、《金枝玉葉》及《星際啟示錄》。",
          action: "查看改編／意譯片名",
          filter: { category: "Adaptation / Free Translation", decade: "ALL" }
        },
        {
          kicker: "修訂後準確度",
          title: "規則一致後只需少量人工修正",
          body: "在修訂後的定義與例子確立後，各類別已能一致地套用於整個語料庫，只剩少數錯誤需要人工修正。human_checked欄位保留這些修正的紀錄，使判斷過程可被查看和審核，而不會在最終標籤中消失。",
          action: "檢視人工修正紀錄",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        }
      ]
    },
    edgeHeading: "分類邊界個案對照",
    edgeHint: "三個不能只靠表面關鍵詞判斷的標籤",
    edgeCases: [
      {
        source: "Jane Eyre",
        target: "簡愛",
        category: "Transliteration",
        reason: "《簡愛》是既有而悅耳的中文姓名音譯，主要透過聲音移譯人物專名，既沒有逐字轉換語義，也沒有加入另一組類型詞。"
      },
      {
        source: "The Lord of the Rings: The Fellowship of the Ring",
        target: "魔戒首部曲之魔戒現身",
        category: "Adaptation / Free Translation",
        reason: "「魔戒」點出核心物件與系列品牌，而「首部曲之魔戒現身」把副題改寫為帶商業色彩的系列章節。譯名沒有保留英文或音譯部分，因此屬於語義重構。"
      },
      {
        source: "Barbie",
        target: "Barbie 芭比",
        category: "Hybrid / Partial Translation",
        reason: "片名保留英文品牌Barbie，同時加入中文音譯「芭比」。這種中英並置的品牌定位超出純音譯，也不是完整的語義翻譯。"
      }
    ]
  }
};

let state = {
  lang: "en",
  audience: "public",
  chartMode: "pct",
  search: "",
  category: "ALL",
  decade: "ALL",
  subset: "ALL",
  page: 1,
  pageSize: 20,
  docPage: "explorer",
  data: []
};

const tooltip = window.d3 ? d3.select("#d3-tooltip") : null;
const DOC_PAGES = ["explorer", "codebook", "report", "ai"];

function getRequestedLanguage() {
  const requested = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
  if (requested.startsWith("zh")) return "zh";
  if (requested === "en") return "en";
  return document.documentElement.lang.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function syncLanguageControls() {
  document.getElementById("btn-lang-en").classList.toggle("active", state.lang === "en");
  document.getElementById("btn-lang-zh").classList.toggle("active", state.lang === "zh");
  document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
}

async function init() {
  try {
    state.lang = getRequestedLanguage();
    state.data = await loadCorpus();
    bindEvents();
    syncLanguageControls();
    renderAll();
    const requestedPage = new URLSearchParams(window.location.search).get("page");
    setDocPage(requestedPage || "explorer", false);
  } catch (error) {
    console.error("Corpus initialization failed:", error);
    showLoadError();
  }
}

async function loadCorpus() {
  const embeddedCorpus = Array.isArray(window.HK_CORPUS_DATA)
    ? window.HK_CORPUS_DATA
    : null;

  if (window.location.protocol === "file:" && embeddedCorpus) {
    return embeddedCorpus;
  }

  try {
    const response = await fetch("corpus.json");
    if (!response.ok) {
      throw new Error(`corpus.json returned HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    if (embeddedCorpus) return embeddedCorpus;
    throw error;
  }
}

function showLoadError() {
  const message = I18N[state.lang].corpusLoadError;
  ["audience-content", "codebook-grid", "chart-decades", "chart-famous", "chart-length", "corpus-tbody"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.innerHTML = `<p class="load-error">${message}</p>`;
  });
}

function setDocPage(page, updateUrl = true) {
  const target = DOC_PAGES.includes(page) ? page : "explorer";
  state.docPage = target;

  document.querySelectorAll(".doc-tab").forEach(tab => {
    const active = tab.dataset.page === target;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });

  const views = {
    explorer: document.getElementById("explorer-view"),
    codebook: document.getElementById("panel-codebook"),
    report: document.getElementById("panel-report"),
    ai: document.getElementById("panel-ai")
  };
  Object.entries(views).forEach(([key, view]) => {
    if (view) view.hidden = key !== target;
  });

  if (target === "explorer" && state.data.length) {
    renderChartDecades();
    renderChartFamous();
    renderChartLength();
  }
  if (target === "report") {
    requestAnimationFrame(updateReportActiveSection);
  }

  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set("page", target);
    window.history.replaceState({}, "", url);
  }
}

function updateReportActiveSection() {
  if (state.docPage !== "report") return;
  const sections = [...document.querySelectorAll(".report-section")];
  const links = [...document.querySelectorAll(".report-contents a")];
  if (!sections.length) return;

  let active = sections[0];
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= 170) active = section;
  });
  links.forEach(link => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${active.id}`);
  });
}

function bindEvents() {
  document.getElementById("btn-lang-en").addEventListener("click", () => setLang("en"));
  document.getElementById("btn-lang-zh").addEventListener("click", () => setLang("zh"));

  let reportScrollFrame = 0;
  window.addEventListener("scroll", () => {
    if (reportScrollFrame) return;
    reportScrollFrame = requestAnimationFrame(() => {
      reportScrollFrame = 0;
      updateReportActiveSection();
    });
  }, { passive: true });

  const docTabs = [...document.querySelectorAll(".doc-tab")];
  docTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => setDocPage(tab.dataset.page, true));
    tab.addEventListener("keydown", event => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % docTabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + docTabs.length) % docTabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = docTabs.length - 1;
      if (nextIndex === index) return;
      event.preventDefault();
      docTabs[nextIndex].focus();
      setDocPage(docTabs[nextIndex].dataset.page, true);
    });
  });

  const audienceTabs = [...document.querySelectorAll(".tab-btn")];
  const activateAudience = btn => {
    state.audience = btn.dataset.audience;
    audienceTabs.forEach(tab => {
      const active = tab === btn;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document
      .getElementById("audience-content")
      .setAttribute("aria-labelledby", btn.id);
    renderAudience();
  };

  audienceTabs.forEach((btn, index) => {
    btn.addEventListener("click", () => activateAudience(btn));
    btn.addEventListener("keydown", event => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % audienceTabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + audienceTabs.length) % audienceTabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = audienceTabs.length - 1;
      if (nextIndex === index) return;
      event.preventDefault();
      audienceTabs[nextIndex].focus();
      activateAudience(audienceTabs[nextIndex]);
    });
  });

  document.getElementById("btn-mode-pct").addEventListener("click", () => {
    state.chartMode = "pct";
    document.getElementById("btn-mode-pct").classList.add("active");
    document.getElementById("btn-mode-cnt").classList.remove("active");
    renderChartDecades();
  });

  document.getElementById("btn-mode-cnt").addEventListener("click", () => {
    state.chartMode = "cnt";
    document.getElementById("btn-mode-cnt").classList.add("active");
    document.getElementById("btn-mode-pct").classList.remove("active");
    renderChartDecades();
  });

  document.getElementById("search-input").addEventListener("input", e => {
    state.search = e.target.value.trim().toLowerCase();
    state.page = 1;
    renderTable();
  });

  document.getElementById("filter-category").addEventListener("change", e => {
    state.category = e.target.value;
    state.page = 1;
    renderCodebook();
    renderTable();
  });

  document.getElementById("filter-decade").addEventListener("change", e => {
    state.decade = e.target.value;
    state.page = 1;
    renderTable();
  });

  document.getElementById("filter-subset").addEventListener("change", e => {
    state.subset = e.target.value;
    state.page = 1;
    renderTable();
  });

  document.getElementById("btn-reset-filters").addEventListener("click", () => {
    state.search = "";
    state.category = "ALL";
    state.decade = "ALL";
    state.subset = "ALL";
    state.page = 1;
    document.getElementById("search-input").value = "";
    document.getElementById("filter-category").value = "ALL";
    document.getElementById("filter-decade").value = "ALL";
    document.getElementById("filter-subset").value = "ALL";
    renderCodebook();
    renderTable();
  });

  window.addEventListener("resize", () => {
    renderChartDecades();
    renderChartFamous();
    renderChartLength();
  });
}

function setLang(lang, updateUrl = true) {
  state.lang = lang === "zh" ? "zh" : "en";
  syncLanguageControls();
  renderAll();
  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", state.lang);
    window.history.replaceState({}, "", url);
  }
}

function applyStaticI18n() {
  const dict = I18N[state.lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("search-input").placeholder =
    state.lang === "en"
      ? "e.g., Barbie, Roman Holiday, 金枝玉葉, 007..."
      : "例如：Barbie、Roman Holiday、金枝玉葉、007...";
}

function renderAudience() {
  const dict = I18N[state.lang];
  const cards = dict.audienceCards[state.audience];
  const container = document.getElementById("audience-content");
  const edgeCases = dict.edgeCases
    .map(
      item => `
        <article class="edge-card">
          <div class="edge-titles">
            <p class="edge-source">${item.source}</p>
            <p class="edge-target">${item.target}</p>
          </div>
          <span class="edge-pill ${getPillClass(item.category)}">${dict.catNames[item.category]}</span>
          <p class="edge-reason">${item.reason}</p>
        </article>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="audience-cards">
      ${cards
        .map(
          (card, index) => `
            <article class="aud-card">
              <span class="aud-card-kicker">${card.kicker}</span>
              <h4>${card.title}</h4>
              <p>${card.body}</p>
              <button class="aud-action" type="button" data-card-index="${index}">
                ${card.action}
              </button>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="edge-spotlight">
      <div class="edge-heading">
        <div>
          <h3>${dict.edgeHeading}</h3>
          <p>${dict.edgeHint}</p>
        </div>
      </div>
      <div class="edge-grid">${edgeCases}</div>
    </div>
  `;

  container.querySelectorAll(".aud-action").forEach(button => {
    button.addEventListener("click", () => {
      const card = cards[Number(button.dataset.cardIndex)];
      applyAudienceFilter(card.filter);
    });
  });
}

function applyAudienceFilter(filter) {
  state.search = (filter.search || "").toLowerCase();
  state.category = filter.category || "ALL";
  state.decade = filter.decade || "ALL";
  state.subset = filter.subset || "ALL";
  state.page = 1;

  document.getElementById("search-input").value = filter.search || "";
  document.getElementById("filter-category").value = state.category;
  document.getElementById("filter-decade").value = state.decade;
  document.getElementById("filter-subset").value = state.subset;

  renderCodebook();
  renderTable();
  document.getElementById("explorer-anchor").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function renderCodebook() {
  const dict = I18N[state.lang];
  const counts = {};
  CATEGORIES.forEach(c => (counts[c] = 0));
  state.data.forEach(d => {
    if (counts[d.category] !== undefined) counts[d.category]++;
  });

  const grid = document.getElementById("codebook-grid");
  grid.innerHTML = CATEGORIES.map(cat => {
    const selected = state.category === cat ? "selected" : "";
    return `
      <div class="cb-card ${selected}" data-cat="${cat}">
        <div class="cb-top">
          <span class="cb-title"><span class="cb-dot" style="background:${CATEGORY_COLORS[cat]}"></span>${dict.catNames[cat]}</span>
          <span class="cb-count">${counts[cat]} (${((counts[cat] / state.data.length) * 100).toFixed(1)}%)</span>
        </div>
        <p class="cb-def">${dict.catDefs[cat]}</p>
        <div class="cb-example">${dict.catExamples[cat]}</div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".cb-card").forEach(card => {
    card.addEventListener("click", () => {
      const clicked = card.dataset.cat;
      state.category = state.category === clicked ? "ALL" : clicked;
      state.page = 1;
      document.getElementById("filter-category").value = state.category;
      renderCodebook();
      renderTable();
    });
  });
}

function renderReportMetrics() {
  if (!state.data.length) return;
  const total = state.data.length;
  const baseline = state.data.filter(d => !d.is_famous_example).length;
  const famous = state.data.filter(d => d.is_famous_example).length;
  const years = state.data.map(d => d.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const checked = state.data.filter(d => d.human_checked === "yes").length;

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setText("report-kpi-total", total);
  setText("report-kpi-baseline", baseline);
  setText("report-kpi-famous", famous);
  setText("report-kpi-span", `${minYear}–${maxYear}`);
  setText("report-kpi-years", maxYear - minYear);
  setText("report-kpi-checked", checked);

  const ids = {
    "Literal Translation": ["report-kpi-literal", "report-kpi-literal-share"],
    "Transliteration": ["report-kpi-translit", "report-kpi-translit-share"],
    "Adaptation / Free Translation": ["report-kpi-adapt", "report-kpi-adapt-share"],
    "Hybrid / Partial Translation": ["report-kpi-hybrid", "report-kpi-hybrid-share"]
  };
  CATEGORIES.forEach(category => {
    const count = state.data.filter(d => d.category === category).length;
    setText(ids[category][0], count);
    setText(ids[category][1], `${((count / total) * 100).toFixed(1)}%`);
  });
}

function renderChartDecades() {
  if (!window.d3) {
    document.getElementById("chart-decades").innerHTML =
      `<p class="load-error">${I18N[state.lang].chartLoadError}</p>`;
    return;
  }
  const container = d3.select("#chart-decades");
  container.html("");
  const width = container.node().clientWidth || 760;
  const height = 310;
  const margin = { top: 20, right: 24, bottom: 40, left: 48 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = container.append("svg").attr("width", width).attr("height", height);
  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const rows = DECADES.map(dec => {
    const items = state.data.filter(d => d.decade === dec);
    const total = items.length || 1;
    const obj = { decade: dec, total };
    CATEGORIES.forEach(c => {
      const cnt = items.filter(d => d.category === c).length;
      obj[c] = state.chartMode === "pct" ? (cnt / total) * 100 : cnt;
      obj[c + "_cnt"] = cnt;
    });
    return obj;
  });

  const stack = d3.stack().keys(CATEGORIES);
  const series = stack(rows);

  const x = d3.scaleBand().domain(DECADES).range([0, innerW]).padding(0.28);
  const maxY = state.chartMode === "pct" ? 100 : d3.max(rows, d => d.total);
  const y = d3.scaleLinear().domain([0, maxY]).nice().range([innerH, 0]);

  g.append("g")
    .attr("transform", `translate(0,${innerH})`)
    .call(d3.axisBottom(x))
    .selectAll("text")
    .style("font-size", "12px")
    .style("font-weight", "600");

  g.append("g")
    .call(d3.axisLeft(y).ticks(5).tickFormat(d => (state.chartMode === "pct" ? `${d}%` : d)))
    .selectAll("text")
    .style("font-size", "12px");

  const dict = I18N[state.lang];

  g.selectAll(".layer")
    .data(series)
    .join("g")
    .attr("fill", d => CATEGORY_COLORS[d.key])
    .selectAll("rect")
    .data(d => d.map(item => ({ ...item, key: d.key })))
    .join("rect")
    .attr("x", d => x(d.data.decade))
    .attr("y", d => y(d[1]))
    .attr("height", d => Math.max(0, y(d[0]) - y(d[1])))
    .attr("width", x.bandwidth())
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => {
      const cnt = d.data[d.key + "_cnt"];
      const pct = ((cnt / d.data.total) * 100).toFixed(1);
      tooltip
        .style("opacity", 1)
        .html(
          `<strong>${d.data.decade}</strong> (n=${d.data.total})<br/>` +
          `${dict.catNames[d.key]}: <strong>${cnt}</strong> (${pct}%)<br/>` +
          `<em>${state.lang === "en" ? "Click to filter decade" : "點擊篩選此年代"}</em>`
        );
    })
    .on("mousemove", event => {
      tooltip.style("left", event.pageX + 12 + "px").style("top", event.pageY - 28 + "px");
    })
    .on("mouseout", () => tooltip.style("opacity", 0))
    .on("click", (_, d) => {
      state.decade = state.decade === d.data.decade ? "ALL" : d.data.decade;
      state.page = 1;
      document.getElementById("filter-decade").value = state.decade;
      renderTable();
      document.getElementById("explorer-anchor").scrollIntoView({ behavior: "smooth" });
    });

  // Legend
  const legend = d3.select("#legend-decades");
  legend.html("");
  CATEGORIES.forEach(cat => {
    const item = legend.append("span").attr("class", "legend-item");
    item.append("span").attr("class", "legend-swatch").style("background", CATEGORY_COLORS[cat]);
    item.append("span").text(dict.catNames[cat]);
    item.on("click", () => {
      state.category = state.category === cat ? "ALL" : cat;
      state.page = 1;
      document.getElementById("filter-category").value = state.category;
      renderCodebook();
      renderTable();
    });
  });
}

function renderChartFamous() {
  if (!window.d3) {
    document.getElementById("chart-famous").innerHTML =
      `<p class="load-error">${I18N[state.lang].chartLoadError}</p>`;
    return;
  }
  const container = d3.select("#chart-famous");
  container.html("");
  const width = container.node().clientWidth || 480;
  const height = 290;
  const margin = { top: 24, right: 20, bottom: 52, left: 46 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = container.append("svg").attr("width", width).attr("height", height);
  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const baseItems = state.data.filter(d => !d.is_famous_example);
  const famItems = state.data.filter(d => d.is_famous_example);

  const shortLabels = {
    "Adaptation / Free Translation": state.lang === "en" ? "Adaptation" : "意譯/創譯",
    "Hybrid / Partial Translation": state.lang === "en" ? "Hybrid" : "混合翻譯",
    "Literal Translation": state.lang === "en" ? "Literal" : "直譯",
    "Transliteration": state.lang === "en" ? "Translit." : "音譯"
  };

  const groups = ["Baseline (500)", "Famous (50)"];
  const groupLabels = {
    "Baseline (500)": state.lang === "en" ? "Archive (1–500)" : "檔案抽樣 (500)",
    "Famous (50)": state.lang === "en" ? "Famous (501–550)" : "經典代表 (50)"
  };

  const chartData = CATEGORIES.map(cat => {
    const bCnt = baseItems.filter(d => d.category === cat).length;
    const fCnt = famItems.filter(d => d.category === cat).length;
    return {
      category: cat,
      short: shortLabels[cat],
      values: [
        { group: "Baseline (500)", pct: (bCnt / baseItems.length) * 100, cnt: bCnt, subset: "BASELINE" },
        { group: "Famous (50)", pct: (fCnt / famItems.length) * 100, cnt: fCnt, subset: "FAMOUS" }
      ]
    };
  });

  const x0 = d3.scaleBand().domain(chartData.map(d => d.short)).range([0, innerW]).padding(0.25);
  const x1 = d3.scaleBand().domain(groups).range([0, x0.bandwidth()]).padding(0.12);
  const y = d3.scaleLinear().domain([0, 80]).range([innerH, 0]);

  g.append("g")
    .attr("transform", `translate(0,${innerH})`)
    .call(d3.axisBottom(x0))
    .selectAll("text")
    .style("font-size", "11.5px")
    .style("font-weight", "700");

  g.append("g")
    .call(d3.axisLeft(y).ticks(4).tickFormat(d => `${d}%`));

  const dict = I18N[state.lang];
  const barColors = { "Baseline (500)": "#8b1e24", "Famous (50)": "#c58f00" };

  const catGroup = g
    .selectAll(".cat-g")
    .data(chartData)
    .join("g")
    .attr("transform", d => `translate(${x0(d.short)},0)`);

  catGroup
    .selectAll("rect")
    .data(d => d.values.map(v => ({ ...v, category: d.category })))
    .join("rect")
    .attr("x", d => x1(d.group))
    .attr("y", d => y(d.pct))
    .attr("width", x1.bandwidth())
    .attr("height", d => innerH - y(d.pct))
    .attr("fill", d => barColors[d.group])
    .attr("rx", 3)
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => {
      tooltip
        .style("opacity", 1)
        .html(
          `<strong>${groupLabels[d.group]}</strong><br/>` +
          `${dict.catNames[d.category]}: <strong>${d.pct.toFixed(1)}%</strong> (${d.cnt})`
        );
    })
    .on("mousemove", event => tooltip.style("left", event.pageX + 12 + "px").style("top", event.pageY - 28 + "px"))
    .on("mouseout", () => tooltip.style("opacity", 0))
    .on("click", (_, d) => {
      state.category = d.category;
      state.subset = d.subset;
      state.page = 1;
      document.getElementById("filter-category").value = state.category;
      document.getElementById("filter-subset").value = state.subset;
      renderCodebook();
      renderTable();
    });

  // Mini top legend
  const leg = svg.append("g").attr("transform", `translate(${margin.left}, 8)`);
  groups.forEach((grp, idx) => {
    const item = leg.append("g").attr("transform", `translate(${idx * 145}, 0)`);
    item.append("rect").attr("width", 11).attr("height", 11).attr("fill", barColors[grp]).attr("rx", 2);
    item.append("text").attr("x", 16).attr("y", 10).style("font-size", "11px").style("font-weight", "600").text(groupLabels[grp]);
  });
}

function renderChartLength() {
  if (!window.d3) {
    document.getElementById("chart-length").innerHTML =
      `<p class="load-error">${I18N[state.lang].chartLoadError}</p>`;
    return;
  }
  const container = d3.select("#chart-length");
  container.html("");
  const width = container.node().clientWidth || 480;
  const height = 290;
  const margin = { top: 20, right: 20, bottom: 52, left: 46 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = container.append("svg").attr("width", width).attr("height", height);
  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const shortLabels = {
    "Adaptation / Free Translation": state.lang === "en" ? "Adaptation" : "意譯/創譯",
    "Hybrid / Partial Translation": state.lang === "en" ? "Hybrid" : "混合翻譯",
    "Literal Translation": state.lang === "en" ? "Literal" : "直譯",
    "Transliteration": state.lang === "en" ? "Translit." : "音譯"
  };

  const points = state.data.map(d => {
    const clean = d.target_text_hk.replace(/\(HKIFF\)/gi, "").trim();
    // Deterministic pseudo-jitter based on id
    const jitter = (((d.id * 37) % 100) / 100 - 0.5) * 0.55;
    return {
      ...d,
      charLen: Math.min(clean.length, 16),
      rawLen: clean.length,
      short: shortLabels[d.category],
      jitter
    };
  });

  const x = d3.scaleBand().domain(CATEGORIES.map(c => shortLabels[c])).range([0, innerW]).padding(0.2);
  const y = d3.scaleLinear().domain([0, 17]).range([innerH, 0]);

  g.append("g")
    .attr("transform", `translate(0,${innerH})`)
    .call(d3.axisBottom(x))
    .selectAll("text")
    .style("font-size", "11.5px")
    .style("font-weight", "700");

  g.append("g")
    .call(d3.axisLeft(y).ticks(5));

  g.selectAll("circle")
    .data(points)
    .join("circle")
    .attr("cx", d => x(d.short) + x.bandwidth() / 2 + d.jitter * x.bandwidth())
    .attr("cy", d => y(d.charLen))
    .attr("r", d => (d.is_famous_example ? 4.4 : 2.8))
    .attr("fill", d => CATEGORY_COLORS[d.category])
    .attr("fill-opacity", d => (d.is_famous_example ? 0.92 : 0.48))
    .attr("stroke", d => (d.is_famous_example ? "#1f1b18" : "none"))
    .attr("stroke-width", 0.8)
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => {
      tooltip
        .style("opacity", 1)
        .html(
          `<strong>${d.source_text}</strong> (${d.year})<br/>` +
          `HK: <strong>${d.target_text_hk}</strong> (${d.rawLen} chars)<br/>` +
          `<em>${I18N[state.lang].catNames[d.category]}</em>`
        );
    })
    .on("mousemove", event => tooltip.style("left", event.pageX + 12 + "px").style("top", event.pageY - 28 + "px"))
    .on("mouseout", () => tooltip.style("opacity", 0))
    .on("click", (_, d) => {
      state.search = d.source_text.toLowerCase();
      state.page = 1;
      document.getElementById("search-input").value = d.source_text;
      renderTable();
      document.getElementById("explorer-anchor").scrollIntoView({ behavior: "smooth" });
    });
}

function getFilteredData() {
  return state.data.filter(d => {
    if (state.category !== "ALL" && d.category !== state.category) return false;
    if (state.decade !== "ALL" && d.decade !== state.decade) return false;
    if (state.subset === "FAMOUS" && !d.is_famous_example) return false;
    if (state.subset === "BASELINE" && d.is_famous_example) return false;
    if (state.subset === "CHECKED" && d.human_checked !== "yes") return false;
    if (state.search) {
      const hay = `${d.source_text} ${d.target_text_hk} ${d.year}`.toLowerCase();
      if (!hay.includes(state.search)) return false;
    }
    return true;
  });
}

function getPillClass(cat) {
  if (cat === "Adaptation / Free Translation") return "pill-adapt";
  if (cat === "Hybrid / Partial Translation") return "pill-hybrid";
  if (cat === "Literal Translation") return "pill-literal";
  return "pill-translit";
}

function renderTable() {
  const filtered = getFilteredData();
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * state.pageSize;
  const pageItems = filtered.slice(start, start + state.pageSize);
  const dict = I18N[state.lang];

  document.getElementById("result-summary").textContent =
    state.lang === "en"
      ? `Showing ${pageItems.length ? start + 1 : 0}–${start + pageItems.length} of ${total} matching entries (Total corpus: 550)`
      : `顯示第 ${pageItems.length ? start + 1 : 0}–${start + pageItems.length} 筆，共 ${total} 筆符合條件（總語料：550 筆）`;

  const tbody = document.getElementById("corpus-tbody");
  tbody.innerHTML = pageItems
    .map(d => {
      const famousBadge = d.is_famous_example
        ? `<span class="tag-badge tag-famous">${state.lang === "en" ? "Famous" : "經典"}</span>`
        : "";
      const checkedBadge =
        d.human_checked === "yes"
          ? `<span class="tag-badge tag-checked">${state.lang === "en" ? "Verified" : "已校核"}</span>`
          : "";
      return `
        <tr>
          <td>${d.id}</td>
          <td>${d.year} <span style="color:#786c63;font-size:0.8rem;">(${d.decade})</span></td>
          <td><strong>${d.source_text}</strong></td>
          <td class="hk-title">${d.target_text_hk}</td>
          <td><span class="pill ${getPillClass(d.category)}">${dict.catNames[d.category]}</span></td>
          <td>
            ${famousBadge}${checkedBadge}
            <a class="archive-link" href="${d.source_url}" target="_blank" rel="noopener">Archive ↗</a>
          </td>
        </tr>
      `;
    })
    .join("");

  const pagBar = document.getElementById("pagination-bar");
  pagBar.innerHTML = `
    <div>${state.lang === "en" ? `Page ${state.page} of ${totalPages}` : `第 ${state.page} / ${totalPages} 頁`}</div>
    <div class="page-btns">
      <button class="btn-secondary" id="prev-page" ${state.page <= 1 ? "disabled" : ""}>${state.lang === "en" ? "← Prev" : "← 上一頁"}</button>
      <button class="btn-secondary" id="next-page" ${state.page >= totalPages ? "disabled" : ""}>${state.lang === "en" ? "Next →" : "下一頁 →"}</button>
    </div>
  `;

  document.getElementById("prev-page").addEventListener("click", () => {
    if (state.page > 1) {
      state.page--;
      renderTable();
    }
  });
  document.getElementById("next-page").addEventListener("click", () => {
    if (state.page < totalPages) {
      state.page++;
      renderTable();
    }
  });
}

function renderAll() {
  applyStaticI18n();
  renderAudience();
  renderCodebook();
  renderReportMetrics();
  renderChartDecades();
  renderChartFamous();
  renderChartLength();
  renderTable();
}

init();
