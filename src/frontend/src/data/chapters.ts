export interface PullQuote {
  text: string;
  attribution?: string;
}

export interface ChapterSection {
  heading?: string;
  paragraphs: string[];
}

export interface Chapter {
  id: number;
  romanNumeral: string;
  title: string;
  ageRange: string;
  readingTime: string;
  tagline: string;
  sections: ChapterSection[];
  pullQuotes: PullQuote[];
}

export const chapters: Chapter[] = [
  {
    id: 1,
    romanNumeral: "I",
    title: "The Beginning",
    ageRange: "Age 0–5",
    readingTime: "6 min read",
    tagline: "Every legend begins with a first breath.",
    pullQuotes: [
      {
        text: "A child who watches the world with wide eyes is already learning to conquer it.",
      },
      {
        text: "The soil from which greatness grows is not gold, but struggle.",
      },
    ],
    sections: [
      {
        heading: "A Birth That Changed Everything",
        paragraphs: [
          "On a morning that seemed ordinary to the rest of the world, Rahul Raja Khakha arrived into it — and from that instant, nothing would remain quite the same. Born into a humble household where the walls may have been modest but the love within them was immeasurable, Rahul entered a world brimming with both hardship and hope.",
          "His parents, ordinary people carrying extraordinary dreams, welcomed him with tears of joy. His mother held him close and whispered prayers into his tiny ears, prayers that spoke of dignity, of honor, of a future brighter than anything their present circumstances could promise. His father, a man of few words but iron convictions, placed a single coin in the child's tiny fist — not as a symbol of wealth, but as a reminder that every fortune begins with one.",
        ],
      },
      {
        heading: "The World Through Infant Eyes",
        paragraphs: [
          "In those earliest years, Rahul's universe was small: the courtyard where he played, the kitchen where his mother's voice rose and fell in lullabies, the threshold where his father returned each evening smelling of effort and the outside world. Yet within this small universe, an extraordinary awareness was taking root.",
          "Neighbors recall a toddler who rarely cried without reason, who watched adults with unsettling attentiveness, who seemed to process conversations happening far above his comprehension. As a child of two, he would reach for his grandfather's newspaper, not to tear it apart as other babies might, but to hold it with both hands and stare at the characters as though willing them to speak to him.",
          'The village elders would smile at the sight of him. "This one," they would say, "has the eyes of someone who has been here before." It was not superstition speaking — it was recognition.',
        ],
      },
      {
        heading: "Simple Joys, Deep Roots",
        paragraphs: [
          "Life in those years was rich with the kind of richness money cannot manufacture. Festivals meant everything, and Rahul celebrated them with total abandon — the colors of Holi on his cheeks, the sparkle of Diwali lamps reflecting in his eyes, the taste of sweets that his mother saved for weeks to afford.",
          "He ran barefoot on summer afternoons, chased butterflies in the courtyard, and fell asleep on his grandmother's lap listening to stories of kings and warriors. Those stories were not mere bedtime tales — they were seeds planted deep in the fertile soil of his imagination. A boy who grows up hearing that ordinary people can do extraordinary things will one day test that hypothesis.",
          'By the time he turned five, Rahul had already developed the two qualities that would define his entire life: an insatiable curiosity about how things worked, and an innate refusal to accept "that\'s just how it is" as a final answer.',
        ],
      },
    ],
  },
  {
    id: 2,
    romanNumeral: "II",
    title: "The School Years Begin",
    ageRange: "Age 6–10",
    readingTime: "7 min read",
    tagline: "The classroom was small. His ambition was not.",
    pullQuotes: [
      {
        text: "The child who struggles the hardest in the beginning often soars the highest in the end.",
      },
      {
        text: "Every small win is a brick. Build enough bricks, and you have a palace.",
      },
    ],
    sections: [
      {
        heading: "First Day, Forever Changed",
        paragraphs: [
          "The morning of Rahul's first day at school was electric with nervous energy. He wore a freshly pressed uniform — his mother had stayed up until midnight ironing it — and carried a canvas bag that held two pencils, a notebook, and more hope than its small frame could logically contain.",
          "He walked to school with his father, small hand clasped in large one, each step feeling momentous. When the school gate came into view, Rahul did not shrink back as many children did. He squared his shoulders and walked in with the composure of someone who had been waiting for this moment.",
          "The classroom was crowded, loud, and smelled of chalk dust and ambition. Rahul found a seat in the second row and sat very straight. He did not know it yet, but this room — these four walls — would be the launching pad for everything he would become.",
        ],
      },
      {
        heading: "Struggles Before Breakthroughs",
        paragraphs: [
          "The early months of school were not easy. Numbers seemed to slither and rearrange themselves when he tried to calculate. Letters blurred at the edges when he read too fast. There were days he came home with low scores on tests and sat quietly at the dinner table, unwilling to show his parents the disappointment written on his face.",
          'But Rahul had an unusual relationship with failure. Where other children might internalize a bad grade as evidence of incompetence, he treated each one as a puzzle to be solved. "What did I miss?" was the question he learned to ask, rather than "Why am I so bad at this?" That distinction — subtle as it seems — would prove to be everything.',
          "He began staying after school to ask his teacher questions. He carried his notebook to the park and reviewed lessons while other children played. Not because he lacked joy, but because he had discovered that mastery itself was its own form of play.",
        ],
      },
      {
        heading: "Friendship and Teamwork",
        paragraphs: [
          "It was during these years that Rahul made his first real friends — not the casual acquaintances of proximity, but the genuine bonds forged in shared struggle. There was Arjun, who taught him cricket strategy under the afternoon sun. There was Priya, the sharpest mind in the class, who challenged him in every subject. And there was Chotu, the class clown, who taught him that laughter was not the enemy of ambition but its essential companion.",
          "Together, this small group became each other's study partners, each other's defenders, each other's mirrors. Rahul learned that excellence was not a solitary pursuit — that the people surrounding you could either lift you toward your potential or drag you away from it. He chose, consciously and carefully, to surround himself with those who lifted.",
        ],
      },
      {
        heading: "Discovering the Love of Learning",
        paragraphs: [
          "By age nine, something transformative had occurred. The subject that once seemed impenetrable had cracked open, and through the crack streamed light. Rahul discovered not just ability, but passion. He discovered that knowledge was not a burden to be accumulated for examinations, but a world to be explored for the sheer wonder of it.",
          "His teacher, noticing the change, gave him a small book of biographies — men and women who had started with nothing and built empires of influence. Rahul read it in two days, then read it again, then began underlining passages in pencil. He had found his people, even across centuries and continents. He belonged to the tribe of the determined.",
          "Small wins accumulated: a perfect score, then another, a commendation from a teacher, a note from a principal. Each one added another layer to a confidence that was not arrogance but earned self-knowledge. He was learning who he was — and who he intended to become.",
        ],
      },
    ],
  },
  {
    id: 3,
    romanNumeral: "III",
    title: "The Fire Within",
    ageRange: "Age 11–14",
    readingTime: "8 min read",
    tagline: "Adversity does not break the strong. It reveals them.",
    pullQuotes: [
      {
        text: "The bullies of boyhood taught me more about strength than any gym ever could.",
      },
      {
        text: "The moment you decide who you will become, the world begins to arrange itself accordingly.",
      },
    ],
    sections: [
      {
        heading: "The Storm of Adolescence",
        paragraphs: [
          "The years between eleven and fourteen are a crucible. The body is changing, the social hierarchy of childhood is dissolving and reforming in brutal new configurations, and every young person is forced to answer a question that will shape decades of their life: when the world pushes back, will you push harder or fold?",
          "For Rahul, this crucible was particularly hot. His family faced a difficult period financially — his father's small business encountered a stretch of bad luck, and there were months when dinner was simple and shoes were worn past their usefulness. Children notice these things and so, cruelly, do their peers.",
        ],
      },
      {
        heading: "Rising Above Ridicule",
        paragraphs: [
          "There were boys at school who noticed the fraying edges of Rahul's uniform and made it their sport to comment. There were moments of humiliation in the corridor, taunts that landed with surgical precision. A lesser spirit might have retreated into invisibility, learned to make himself small, to disappear into the background.",
          "Rahul did the opposite. Each slight became fuel. He did not respond to mockery with anger — he responded with performance. He became better at everything the mockers were not: more disciplined in his studies, more composed under pressure, more respected by the teachers who saw past the surface to the steel beneath.",
          "By the time he was thirteen, the dynamic had shifted completely. The boys who had once laughed now fell quiet in his presence. Not because he had threatened them, but because excellence creates its own gravity. People are drawn to it whether they intend to be or not.",
        ],
      },
      {
        heading: "Finding His Passion",
        paragraphs: [
          "It was during these years that Rahul discovered his deepest passion: the art of communication. Whether on the debate stage, in the written word, or in the quiet authority of a well-timed silence, he found that language — wielded with precision — was the most powerful tool in existence.",
          "He joined the school debate team and lost his first three competitions catastrophically. But he studied the winners the way a scientist studies specimens: their cadence, their pauses, their use of narrative, their ability to make an argument feel inevitable. He practiced alone in his room, he practiced with his mother as his audience, he practiced until the words came not from his head but from somewhere deeper.",
          "His fourth competition, he won. His tenth, he dominated. By fourteen, he was not just a debater — he was a student of persuasion, of leadership, of the immense power that resides in a human being who has learned to articulate exactly what they mean.",
        ],
      },
      {
        heading: "The Decision That Changed Everything",
        paragraphs: [
          "One evening at age fourteen, Rahul sat on the roof of his home and watched the city lights flicker on in the dusk. Below, he could hear his parents talking — the quiet, tired voices of people working hard and not yet seeing the reward. He felt the full weight of their sacrifice in his chest, not as a burden, but as a compass.",
          "He made a promise to himself that night. Not the vague, theatrical kind of promise that evaporates by morning, but the deep, bone-level kind that rewires a person. He would be someone. He would make the struggle mean something. He would stand one day and look back at this rooftop and know that the boy who sat here chose — chose consciously and irrevocably — to be great.",
          "That night was not the beginning. The beginning was at birth. But that night was the first time Rahul Raja Khakha looked his future in the eye and said: I am coming for you.",
        ],
      },
    ],
  },
  {
    id: 4,
    romanNumeral: "IV",
    title: "The Turning Point",
    ageRange: "Age 15–17",
    readingTime: "7 min read",
    tagline: "Leadership is not a title. It is a decision.",
    pullQuotes: [
      {
        text: "A mentor doesn't give you the answers. They show you the right questions.",
      },
      {
        text: "Discipline is the bridge between the person you are and the person you intend to become.",
      },
    ],
    sections: [
      {
        heading: "High School: The World Gets Larger",
        paragraphs: [
          "High school opened new horizons. Suddenly, Rahul was part of a larger ecosystem — older students who carried themselves with the easy confidence of those who had already proven something, teachers who spoke about the future as though it were a place you could actually visit if you worked hard enough, competitions and opportunities that stretched beyond the neighborhood and into the wider world.",
          "He arrived on his first day of high school with the quiet intensity of someone who had been preparing for this stage for years. And he had been. The months of self-imposed discipline, the debates, the relentless reading — all of it had been rehearsal. High school was the main event.",
        ],
      },
      {
        heading: "Stepping Into Leadership",
        paragraphs: [
          "Within months, Rahul's natural authority was apparent to everyone around him. He was elected class representative in his first term — not because he campaigned loudly, but because his classmates recognized, instinctively, that he was the person they wanted making decisions on their behalf.",
          "Leadership revealed dimensions of character that even he had not fully encountered. It required not just competence but empathy, not just vision but patience. He learned to listen before speaking, to build consensus before announcing decisions, to take responsibility when things went wrong and to give credit generously when things went right. These were not lessons from a textbook. They were lessons from life, learned in the urgent school of consequence.",
        ],
      },
      {
        heading: "The Mentor Who Saw What Others Missed",
        paragraphs: [
          "In his second year of high school, Rahul encountered a teacher who would alter the trajectory of his life. Mr. Sharma — a man of roughly sixty with the energy of someone half that age — taught history, but what he really taught was perspective. He had a gift for finding the extraordinary in the ordinary, for seeing potential in students that the students themselves could not yet see.",
          'He took Rahul aside after class one afternoon and spoke to him with the directness of someone who had seen many young people waste their gifts and was determined that this one would not. "You have something," Mr. Sharma said, "that cannot be taught. But it can be wasted. Don\'t waste it."',
          "Those words accompanied Rahul every day thereafter. On mornings when waking was difficult. On evenings when the effort seemed disproportionate to the return. On days when the path seemed longer than his legs could carry him. Don't waste it.",
        ],
      },
      {
        heading: "The Discipline of Greatness",
        paragraphs: [
          "By seventeen, Rahul had constructed around himself a discipline that was almost architectural in its precision. He rose early — before the rest of the household — and spent the first hour of every morning in reading and reflection. He kept a journal in which he tracked not only his achievements but his failures and the lessons they contained. He maintained a strict limit on time spent in distraction, understanding at an unusually young age that attention is the fundamental resource, and that where you place it determines everything.",
          "His first major recognition came in his final year of high school: a state-level academic competition in which he placed first, standing on a stage before hundreds of people and receiving an award with hands that did not tremble. His parents were in the audience. When the announcement was made, he heard his mother's gasp above all the applause, and that sound — that single exhalation of pride and disbelief and joy — was worth more than any trophy.",
          "He was becoming the person he had promised himself, at fourteen, on a rooftop, watching the city lights come on.",
        ],
      },
    ],
  },
  {
    id: 5,
    romanNumeral: "V",
    title: "Breaking Barriers",
    ageRange: "Age 18–20",
    readingTime: "8 min read",
    tagline: "The grind they never see is the glory they one day will.",
    pullQuotes: [
      {
        text: "Failure is not the opposite of success. It is the curriculum through which success is taught.",
      },
      {
        text: "Most people quit three feet from gold. Resilience is simply the refusal to be most people.",
      },
    ],
    sections: [
      {
        heading: "Crossing the Threshold",
        paragraphs: [
          "Eighteen is the age at which life removes its training wheels, and for Rahul, this transition was no metaphor. With school behind him and the vast, unpredictable terrain of adulthood stretching ahead, he made choices that required not just courage but clarity of purpose — a clarity he had been sharpening for years.",
          "He enrolled in a program that aligned with his emerging passion, balancing academic demands with the first serious professional explorations of his life. He took on work — not out of desperation, but out of intention, understanding that the real education happened not in classrooms but in the world, in the friction of actual problems and the responsibility of actual consequences.",
        ],
      },
      {
        heading: "The First Failures",
        paragraphs: [
          "The early professional experiments did not go smoothly, and he had not expected them to. His first venture — a small project that required him to organize, lead, and deliver — collapsed midway through due to a miscalculation he had made with complete confidence. The embarrassment was significant. The lesson was more so.",
          "He had assumed that intelligence plus effort equaled success. What he discovered was a more complex equation: intelligence plus effort plus judgment plus timing plus iteration equaled something like success. He began to understand that experience was not the passive accumulation of time, but the active extraction of wisdom from every encounter, especially the painful ones.",
          "He failed again at twenty, in a different domain. This failure was public and left him exposed in ways that were deeply uncomfortable. He lay awake that night cataloguing everything that had gone wrong and found, by morning, that he was not defeated — only wiser. The capacity to transmute humiliation into education is perhaps the most valuable skill a person can possess. Rahul was becoming a master of it.",
        ],
      },
      {
        heading: "Building Resilience Muscle",
        paragraphs: [
          "Between eighteen and twenty, what was being built was not a career or a reputation — those would come later. What was being built was the internal infrastructure of resilience: the deep, quiet certainty that no setback was permanent, that the problem always contained the solution, that getting back up was not heroism but simply what you did.",
          "He surrounded himself with people who had experienced real failure and emerged from it. He sought mentors not in their triumphs but in their reconstructions — he wanted to understand how people rebuilt themselves after things fell apart. Each conversation added another layer to his own architecture of resilience.",
          "The grind during these years was invisible to everyone except those closest to him. The late nights, the rejected proposals, the meetings that led nowhere, the projects that taught lessons but generated no income. These years were the unsexy, unglamorous, absolutely essential foundation upon which everything that followed would stand.",
        ],
      },
    ],
  },
  {
    id: 6,
    romanNumeral: "VI",
    title: "The Rise",
    ageRange: "Age 21–23",
    readingTime: "9 min read",
    tagline: "The world begins to notice those who refuse to be ignored.",
    pullQuotes: [
      {
        text: "Give first. Build trust. The influence follows naturally — always.",
      },
      {
        text: "True success is measured not in what you accumulate but in what you elevate around you.",
      },
    ],
    sections: [
      {
        heading: "The Momentum Shifts",
        paragraphs: [
          "There is a moment in the arc of every significant life when the years of invisible work suddenly become visible. For Rahul, that moment arrived at twenty-one. It did not announce itself with fanfare — it arrived quietly, in the form of a single opportunity that presented itself to someone who was, for the first time, genuinely ready for it.",
          "The opportunity required everything he had built in the years before: the communication skills from the debate stage, the discipline from the early mornings, the resilience from the failures, the leadership from high school, and the sheer hunger that had been burning since that night on the rooftop at fourteen. The convergence was not luck. It was preparation meeting its moment.",
        ],
      },
      {
        heading: "First Major Achievement",
        paragraphs: [
          "The milestone that arrived at twenty-one was the kind that changes a person's relationship with their own possibilities. It was not simply an external achievement — it was internal confirmation that the vision he had held of himself was real, that the distance between who he was and who he intended to become was crossable.",
          "He delivered results that exceeded expectations and did so with the quiet confidence of someone who knows their work well. The recognition that followed — from peers, from figures of authority, from the wider community — was not something he sought but something he had earned so thoroughly that withholding it would have been an act of injustice.",
          "He stood in the acknowledgment with grace, as he had been taught by his mother to stand in all things: with gratitude, with humility, and with the understanding that every peak is simply the base camp for the next ascent.",
        ],
      },
      {
        heading: "Expanding the Circle",
        paragraphs: [
          "Between twenty-one and twenty-three, Rahul's world expanded dramatically. He met people who operated at levels he had previously only read about — entrepreneurs who had built companies from nothing, thinkers whose ideas shaped policy, artists whose work altered culture. He learned to move in these rooms without shrinking, to contribute without overreaching, to absorb without becoming derivative.",
          "His circle of influence grew in all directions. He became known not just as someone who was good at his work, but as someone who made the people around him better — who asked questions that shifted conversations, who offered perspectives that unlocked problems, who gave credit generously and took responsibility readily. These qualities, above all others, accelerated his rise.",
        ],
      },
      {
        heading: "Giving Back",
        paragraphs: [
          "With the first tastes of financial stability came an impulse that surprised some but surprised no one who knew him well: the impulse to give back. He began quietly supporting his family in ways that his parents did not ask for but deeply needed. He invested in the education of a younger cousin. He returned to his old school and spoke to students about his journey.",
          "Returning to that school was a homecoming in the deepest sense. Standing in the classroom where a younger Rahul had struggled with numbers and letters, speaking to children who reminded him of himself, he felt the full circle of his story. He told them the truth: that he had not had advantages, but that he had made decisions. That decisions, made consistently and with courage, were their own form of advantage.",
          "The community was beginning to notice Rahul Raja Khakha. And Rahul Raja Khakha was just getting started.",
        ],
      },
    ],
  },
  {
    id: 7,
    romanNumeral: "VII",
    title: "Crowned",
    ageRange: "Age 24–25",
    readingTime: "10 min read",
    tagline:
      "The crown is not placed. It is earned, moment by moment, year by year.",
    pullQuotes: [
      {
        text: "To the boy on the rooftop at fourteen: You made it. And this is only the beginning.",
      },
      {
        text: "The most powerful thing any person can do is become, completely and unapologetically, exactly who they were meant to be.",
      },
    ],
    sections: [
      {
        heading: "The Peak of a Chapter",
        paragraphs: [
          "By twenty-four, Rahul Raja Khakha had become something the world has a name for but rarely encounters: a person who had translated vision into reality through sheer force of character. The achievements of his twenty-fourth and twenty-fifth years were not accidents or windfalls — they were the natural culmination of two and a half decades of relentless, disciplined, purposeful becoming.",
          "He built what he had set out to build. He stood where he had decided to stand. He was, in the most complete sense of the word, the person he had chosen to become.",
        ],
      },
      {
        heading: "What He Built",
        paragraphs: [
          "The tangible achievements of this period were significant: professional recognition that reached well beyond his immediate community, a network of relationships that spanned industries and generations, financial independence that allowed him to make choices from abundance rather than desperation, and a reputation built not on marketing but on the consistent, high-quality delivery of work that mattered.",
          "But the intangible achievements were greater still. He had built a character that could be trusted. A mind that had been rigorously tested. A spirit that had proven, over and over, its capacity to rise from difficulty. These were possessions that no circumstance could confiscate.",
        ],
      },
      {
        heading: "Who He Became",
        paragraphs: [
          "Rahul at twenty-five was a man defined by certain qualities that had been present from the beginning but had been refined by experience into something close to art. He was disciplined without being rigid. Ambitious without being ruthless. Confident without being arrogant. Generous without being weak. He held his convictions with strength and held his assumptions lightly — understanding that certainty is often the enemy of growth.",
          "He had learned to fail gracefully, to win humbly, to lead generously, to work silently, and to speak only when he had something worth saying. These are not qualities that can be taught in a classroom. They are forged in the same furnace as character — in the daily choice to be a certain kind of person, made and remade across years.",
        ],
      },
      {
        heading: "Lessons from Twenty-Five Years",
        paragraphs: [
          "If the first twenty-five years of Rahul Raja Khakha's life had a curriculum, it would contain these essential lessons: That your origin is not your destiny. That the most powerful force in human development is a decision — made clearly, held firmly, and acted upon daily. That failure is not the opposite of success but its prerequisite. That the people around you are your most important environment, and you must choose them with the same care you would choose any environment in which something precious is growing.",
          "And perhaps most importantly: that the crown is not given. It is not inherited. It is not bestowed by circumstance or luck or the goodwill of others. The crown is earned — built, piece by piece, through every early morning and late night, every defeat survived and every doubt overcome, every moment of choosing discipline over comfort and purpose over distraction.",
          "Rahul Raja Khakha earned his crown. And he wore it not as a final destination, but as the first chapter's closing symbol — the sigil of a story that was only beginning to be written.",
        ],
      },
      {
        heading: "A Message to the World",
        paragraphs: [
          "To the world that watched, to the skeptics who doubted, to the well-wishers who believed: Rahul's message is simple. Nothing he achieved was beyond the reach of a person who decides. The deciding is everything. The deciding is the miracle.",
          "And to the younger version of himself — the boy who ran barefoot in the courtyard, the child who struggled with numbers, the teenager who sat on a rooftop and made a promise to the city lights — this message: You were enough. You were always enough. Everything you needed was already inside you, waiting for the world to give it enough friction to catch fire.",
        ],
      },
    ],
  },
];

export interface Epilogue {
  title: string;
  content: string[];
}

export const epilogue: Epilogue = {
  title: "The Legend Continues",
  content: [
    "The story of Rahul Raja Khakha does not end at twenty-five. It begins there.",
    "For twenty-five years represent not a completion but a foundation — the first act of a story whose arc bends toward something far greater than any single chapter can contain. The man who stands at twenty-five is not a finished product. He is a launching pad.",
    "The coming years will bring challenges that make the previous ones seem small. They will bring opportunities that the boy on the rooftop could not have dreamed of, and difficulties that will demand everything the man has built. They will bring moments of transcendence and moments of reckoning, of expansion and of loss.",
    "And through all of it, Rahul Raja Khakha will bring what he has always brought: the crown — not as a symbol of arrival, but as a commitment to the standard. A reminder, worn internally, that he has decided who he is and what he stands for, and that no circumstance is powerful enough to take that away.",
    "The legend is not written. It is being written. Chapter by chapter. Day by day. Choice by choice.",
    "And you — reading this — are a witness to a story that is not yet close to finished. 👑",
  ],
};
