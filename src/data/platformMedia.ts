import { MediaCardItem } from "@/components/MediaCard";
import { PlatformId } from "@/components/PlatformTabs";

export const PLATFORM_MEDIA_MAP: Record<PlatformId, MediaCardItem[]> = {
  netflix: [
    {
      id: "the-last-kingdom",
      tmdbId: 63333,
      title: "The Last Kingdom",
      backdropUrl: "https://images.metahub.space/background/medium/tt4179452/img",
      rating: 8.3,
      year: 2015,
      type: "tv",
      description:
        "As Alfred the Great defends his kingdom from Norse invaders, Uhtred—born a Saxon but raised by Vikings—seeks to claim his ancestral birthright.",
    },
    {
      id: "you",
      tmdbId: 78191,
      title: "You",
      backdropUrl: "https://images.metahub.space/background/medium/tt7335184/img",
      rating: 8.0,
      year: 2018,
      type: "tv",
      description:
        "A dangerously charming, intensely obsessive young man goes to extreme measures to insert himself into the lives of the women who transfix him.",
    },
    {
      id: "the-crown",
      tmdbId: 65494,
      title: "The Crown",
      backdropUrl: "https://images.metahub.space/background/medium/tt4786824/img",
      rating: 8.2,
      year: 2016,
      type: "tv",
      description:
        "The story of Queen Elizabeth II and the political and personal events that shaped her reign and the modern monarchy.",
    },
    {
      id: "the-order",
      tmdbId: 87834,
      title: "The Order",
      backdropUrl: "https://images.metahub.space/background/medium/tt8295472/img",
      rating: 7.6,
      year: 2019,
      type: "tv",
      description:
        "Out to avenge his mother's death, a college student pledges to a secret order and lands in a war between werewolves and practitioners of dark magic.",
    },
    {
      id: "stranger-things",
      tmdbId: 66732,
      title: "Stranger Things",
      backdropUrl: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
      rating: 8.6,
      year: 2016,
      type: "tv",
      description:
        "A young boy vanishes and a small town uncovers a mystery involving secret experiments and supernatural forces.",
    },
    {
      id: "squid-game",
      tmdbId: 93405,
      title: "Squid Game",
      backdropUrl: "https://images.metahub.space/background/medium/tt10919420/img",
      rating: 8.0,
      year: 2021,
      type: "tv",
      description:
        "Hundreds of cash-strapped players accept a strange invitation to compete in children's games with deadly stakes.",
    },
  ],
  prime: [
    {
      id: "the-boys",
      tmdbId: 76479,
      title: "The Boys",
      backdropUrl: "https://images.metahub.space/background/medium/tt1190634/img",
      rating: 8.4,
      year: 2019,
      type: "tv",
      description:
        "A fun and irreverent take on what happens when superheroes abuse their superpowers rather than use them for good.",
    },
    {
      id: "reacher",
      tmdbId: 108978,
      title: "Reacher",
      backdropUrl: "https://images.metahub.space/background/medium/tt9288030/img",
      rating: 8.1,
      year: 2022,
      type: "tv",
      description:
        "Jack Reacher, a veteran military police investigator, is arrested for a murder he did not commit and uncovers a deadly conspiracy.",
    },
    {
      id: "fallout",
      tmdbId: 106379,
      title: "Fallout",
      backdropUrl: "https://images.metahub.space/background/medium/tt12637874/img",
      rating: 8.4,
      year: 2024,
      type: "tv",
      description:
        "In a post-apocalyptic future, citizens must live in underground bunkers to protect themselves from radiation, mutants and bandits.",
    },
    {
      id: "panchayat",
      tmdbId: 101340,
      title: "Panchayat",
      backdropUrl: "https://image.tmdb.org/t/p/original/zFfqhQWk65pYQ1M93b95uL2dY5h.jpg",
      rating: 8.9,
      year: 2020,
      type: "tv",
      description:
        "An engineering graduate works as secretary of a Panchayat office in a remote village in Uttar Pradesh.",
    },
    {
      id: "mirzapur",
      tmdbId: 84661,
      title: "Mirzapur",
      backdropUrl: "https://images.metahub.space/background/medium/tt6473300/img",
      rating: 8.5,
      year: 2018,
      type: "tv",
      description:
        "A shocking incident at a wedding procession ignites a series of events entangling two families in the lawless city of Mirzapur.",
    },
  ],
  max: [
    {
      id: "house-of-the-dragon",
      tmdbId: 94997,
      title: "House of the Dragon",
      backdropUrl: "https://images.metahub.space/background/medium/tt11198330/img",
      rating: 8.4,
      year: 2022,
      type: "tv",
      description:
        "The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke.",
    },
    {
      id: "the-last-of-us",
      tmdbId: 100088,
      title: "The Last of Us",
      backdropUrl: "https://images.metahub.space/background/medium/tt3581920/img",
      rating: 8.7,
      year: 2023,
      type: "tv",
      description:
        "Twenty years after modern civilization has been destroyed, Joel is hired to smuggle Ellie out of an oppressive quarantine zone.",
    },
    {
      id: "succession",
      tmdbId: 76331,
      title: "Succession",
      backdropUrl: "https://images.metahub.space/background/medium/tt7660850/img",
      rating: 8.9,
      year: 2018,
      type: "tv",
      description:
        "The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world changes when their aging father steps down.",
    },
    {
      id: "the-penguin",
      tmdbId: 135402,
      title: "The Penguin",
      backdropUrl: "https://images.metahub.space/background/medium/tt15435876/img",
      rating: 8.8,
      year: 2024,
      type: "tv",
      description:
        "Following the events of The Batman, Oz Cobb makes a play to seize the reins of the crime world in Gotham City.",
    },
    {
      id: "game-of-thrones",
      tmdbId: 1399,
      title: "Game of Thrones",
      backdropUrl: "https://images.metahub.space/background/medium/tt0944947/img",
      rating: 9.2,
      year: 2011,
      type: "tv",
      description:
        "Seven noble families fight for control of the mythical land of Westeros, while an ancient enemy returns after being dormant for millennia.",
    },
  ],
  disney: [
    {
      id: "the-mandalorian",
      tmdbId: 82856,
      title: "The Mandalorian",
      backdropUrl: "https://images.metahub.space/background/medium/tt8111088/img",
      rating: 8.6,
      year: 2019,
      type: "tv",
      description:
        "After the fall of the Galactic Empire, a lone gunfighter makes his way through the outer reaches of the galaxy.",
    },
    {
      id: "loki",
      tmdbId: 84958,
      title: "Loki",
      backdropUrl: "https://images.metahub.space/background/medium/tt9140554/img",
      rating: 8.2,
      year: 2021,
      type: "tv",
      description:
        "The mercurial villain Loki resumes his role as the God of Mischief in a new series that takes place after the events of Avengers: Endgame.",
    },
    {
      id: "andor",
      tmdbId: 83867,
      title: "Andor",
      backdropUrl: "https://images.metahub.space/background/medium/tt9253284/img",
      rating: 8.4,
      year: 2022,
      type: "tv",
      description:
        "The prequel series to Star Wars' Rogue One, following the character Cassian Andor five years before the events of the film.",
    },
    {
      id: "shogun",
      tmdbId: 126308,
      title: "Shōgun",
      backdropUrl: "https://images.metahub.space/background/medium/tt2788316/img",
      rating: 8.7,
      year: 2024,
      type: "tv",
      description:
        "In Japan in the year 1600, Lord Yoshii Toranaga is fighting for his life as his enemies on the Council of Regents unite against him.",
    },
  ],
  apple: [
    {
      id: "severance",
      tmdbId: 95396,
      title: "Severance",
      backdropUrl: "https://images.metahub.space/background/medium/tt11280740/img",
      rating: 8.7,
      year: 2022,
      type: "tv",
      description:
        "Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.",
    },
    {
      id: "ted-lasso",
      tmdbId: 97546,
      title: "Ted Lasso",
      backdropUrl: "https://images.metahub.space/background/medium/tt10986410/img",
      rating: 8.8,
      year: 2020,
      type: "tv",
      description:
        "An American football coach leads a British soccer team. What he lacks in knowledge, he makes up for with optimism and determination.",
    },
    {
      id: "silo",
      tmdbId: 125988,
      title: "Silo",
      backdropUrl: "https://images.metahub.space/background/medium/tt14688458/img",
      rating: 8.1,
      year: 2023,
      type: "tv",
      description:
        "In a ruined and toxic future, thousands live in a giant silo deep underground. After its sheriff breaks a cardinal rule, engineer Juliette starts uncovering shocking secrets.",
    },
    {
      id: "slow-horses",
      tmdbId: 93740,
      title: "Slow Horses",
      backdropUrl: "https://images.metahub.space/background/medium/tt11363478/img",
      rating: 8.3,
      year: 2022,
      type: "tv",
      description:
        "This quick-witted spy drama follows a dysfunctional team of MI5 agents—and their obnoxious boss—as they navigate the espionage world.",
    },
  ],
  paramount: [
    {
      id: "yellowstone",
      tmdbId: 73586,
      title: "Yellowstone",
      backdropUrl: "https://images.metahub.space/background/medium/tt4236770/img",
      rating: 8.7,
      year: 2018,
      type: "tv",
      description:
        "Follow the violent world of the Dutton family, who controls the largest contiguous ranch in the United States.",
    },
    {
      id: "tulsa-king",
      tmdbId: 153312,
      title: "Tulsa King",
      backdropUrl: "https://images.metahub.space/background/medium/tt16358384/img",
      rating: 8.0,
      year: 2022,
      type: "tv",
      description:
        "Just after he is released from prison after 25 years, New York mafia capo Dwight 'The General' Manfredi is unceremoniously exiled by his boss to set up shop in Tulsa, Oklahoma.",
    },
    {
      id: "halo",
      tmdbId: 52814,
      title: "Halo",
      backdropUrl: "https://images.metahub.space/background/medium/tt2934286/img",
      rating: 7.3,
      year: 2022,
      type: "tv",
      description:
        "Depicting an epic 26th-century conflict between humanity and an alien threat known as the Covenant, the series weaves deeply drawn personal stories with action.",
    },
    {
      id: "1923",
      tmdbId: 153313,
      title: "1923",
      backdropUrl: "https://images.metahub.space/background/medium/tt18335752/img",
      rating: 8.4,
      year: 2022,
      type: "tv",
      description:
        "The Duttons face a new set of challenges in the early 20th century, including the rise of Western expansion, Prohibition, and the Great Depression.",
    },
  ],
  hulu: [
    {
      id: "the-bear",
      tmdbId: 136283,
      title: "The Bear",
      backdropUrl: "https://images.metahub.space/background/medium/tt14452776/img",
      rating: 8.6,
      year: 2022,
      type: "tv",
      description:
        "A young fine-dining chef returns home to Chicago to run his family's Italian beef sandwich shop after a heartbreaking death.",
    },
    {
      id: "only-murders-in-the-building",
      tmdbId: 105872,
      title: "Only Murders in the Building",
      backdropUrl: "https://images.metahub.space/background/medium/tt11691774/img",
      rating: 8.1,
      year: 2021,
      type: "tv",
      description:
        "Three strangers who share an obsession with true crime podcasting suddenly find themselves wrapped up in one when a gruesome death occurs inside their apartment building.",
    },
    {
      id: "fargo",
      tmdbId: 60622,
      title: "Fargo",
      backdropUrl: "https://images.metahub.space/background/medium/tt2802850/img",
      rating: 8.9,
      year: 2014,
      type: "tv",
      description:
        "A close-knit anthology series inspired by the Coen brothers' classic film, exploring deception, intrigue and murder in Minnesota.",
    },
    {
      id: "the-handmaids-tale",
      tmdbId: 69478,
      title: "The Handmaid's Tale",
      backdropUrl: "https://images.metahub.space/background/medium/tt2631186/img",
      rating: 8.4,
      year: 2017,
      type: "tv",
      description:
        "Set in a dystopian future, a woman is forced to live as a concubine under a fundamentalist theocratic dictatorship.",
    },
  ],
};

