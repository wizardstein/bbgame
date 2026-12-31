// Every word on the page, in both languages. Same keys, same order.
// Five rules: the bricks in the game are play and a real one is something else;
// nothing here says that playing or buying coins helps the school; nothing says
// the game is for children or that it is official; the two stores are always named
// together, neither before the other in size or time; what the trophies are stays a
// surprise, in words, pictures and film.

export const WORDS = {
  ro: {
    home: {
      title: "Școala de Meserii",
      what: "Prinzi cărămizi cu roaba, le arunci la zid și ridici cu ele o școală întreagă.",
      soon: "În curând în App\u00a0Store și Google\u00a0Play.",
      stores: { appStore: "Descarcă din App\u00a0Store", googlePlay: "Descarcă din Google\u00a0Play" },
      scan: "Scanează cu telefonul",
      together: "în asociere cu",
      other: "English",
      film: "Film din joc: roaba prinde cărămizi pe drum, zidul unei încăperi se umple cărămidă cu cărămidă, apoi școala e gata, cu acoperiș cu tot.",
      play: "Pornește filmul",
      pause: "Oprește filmul",
      scene: "Un zidar cu barbă și cască albă împinge o roabă plină cu cărămizi pe drumul din sat.",
      card: "Zidarul cu barbă din joc, cu roaba plină, sub titlul Școala de Meserii",
      how: "Cum se joacă",
      steps: [
        {
          name: "Prinzi cărămizi",
          text: "Împingi roaba prin sat și ocolești <span>„Birocrație”</span>, <span>„Merge și-așa”</span> și <span>„Las’ pe mâine”</span>. La zid, atingi ecranul și arunci tot.",
          alt: "În joc: zidarul aruncă la zid cărămizile din roabă și primește „Perfect!”, plus 100.",
        },
        {
          name: "Zidești școala",
          text: "12.520 de cărămizi, 65 de pereți, 15 încăperi. Ții apăsat și zidul crește.",
          alt: "În joc: cărămizile zboară spre un perete aproape gata, în jurul unei ferestre.",
        },
        {
          name: "Strângi trofee și surprize",
          text: "Fiecare școală terminată îți aduce un trofeu. Care? Afli când ajungi acolo. Pe drum mai câștigi realizări, stickere pentru album, haine, roabe și multe altele.",
          alt: "Patru socluri în curtea școlii. Ce e pe ele stă ascuns sub pânză roșie.",
        },
      ],
      real: "Școala adevărată",
      realText: "Beard Brothers ridică la Florești o școală de meserii, din donații.",
      realApart: "Cărămizile din joc sunt joacă. Una adevărată costă 50\u00a0de\u00a0lei și rămâne în școală.",
      donate: "Donează o cărămidă reală",
      // The key of each line is the plural that Romanian asks for. {n} = how many were donated;
      // {each} = how many real bricks one drawn brick stands for, {total} = the goal.
      counter: {
        one: "{n} cărămidă donată",
        few: "{n} cărămizi donate",
        other: "{n} de cărămizi donate",
      },
      wall: {
        one: "O cărămidă din desen înseamnă una adevărată. Ținta: {total}.",
        few: "O cărămidă din desen înseamnă {each} cărămizi adevărate. Ținta: {total}.",
        other: "O cărămidă din desen înseamnă {each} de cărămizi adevărate. Ținta: {total}.",
      },
    },
    foot: { home: "Pagina jocului", support: "Suport", privacy: "Confidențialitate", publisher: "Publicat de" },
    support: {
      title: "Suport",
      description: "Ajutor la jocul Școala de Meserii: progresul, monedele cumpărate, clasamentul și cum ne scrii.",
    },
    privacy: {
      title: "Confidențialitate",
      description: "Ce date folosesc jocul Școala de Meserii și pagina lui.",
      date: "Ultima schimbare: 31 decembrie 2026",
    },
  },

  en: {
    home: {
      title: "Școala de Meserii",
      what: "Catch bricks, throw them at the walls and build a whole school with them.",
      soon: "Coming\u00a0soon to the App\u00a0Store and Google\u00a0Play.",
      stores: { appStore: "Get it on the App\u00a0Store", googlePlay: "Get it on Google\u00a0Play" },
      scan: "Scan with your phone",
      together: "in association with",
      other: "Română",
      film: "Film from the game: the wheelbarrow catches bricks on the road, the wall of a room fills up brick by brick, then the school is finished, roof and all.",
      play: "Play the film",
      pause: "Pause the film",
      scene: "A bearded bricklayer in a white hard hat pushes a wheelbarrow full of bricks down the village road.",
      card: "The bearded bricklayer from the game with his full wheelbarrow, under the title Școala de Meserii",
      how: "How to play",
      steps: [
        {
          name: "Catch bricks",
          text: "Push your wheelbarrow through the village and steer around <span>“Red tape”</span>, <span>“Good enough”</span> and “Maybe tomorrow”. At a wall, tap and throw the lot.",
          alt: "In the game: the bricklayer throws the bricks from his wheelbarrow at a wall and gets “Perfect!”, plus 100.",
        },
        {
          name: "Build the school",
          text: "12,520 bricks, 65 walls, 15 rooms. Hold the button and the wall grows.",
          alt: "In the game: bricks fly towards a wall that is almost done, around a window.",
        },
        {
          name: "Win trophies and surprises",
          text: "Every school you finish brings you a trophy. Which one? You’ll see when you get there. Along the way you win achievements, stickers for your album, clothes, wheelbarrows and much more.",
          alt: "Four pedestals in the school yard. What stands on them is hidden under red cloth.",
        },
      ],
      real: "The real school",
      realText: "Beard Brothers is building a trade school in Florești, Romania, from donations.",
      realApart: "The bricks in the game are just for fun. A real one costs 50\u00a0lei and stays in the school.",
      donate: "Donate a real brick",
      counter: { one: "{n} brick donated", few: "{n} bricks donated", other: "{n} bricks donated" },
      wall: {
        one: "One brick in the drawing stands for one real brick. The goal is {total}.",
        few: "One brick in the drawing stands for {each} real ones. The goal is {total}.",
        other: "One brick in the drawing stands for {each} real ones. The goal is {total}.",
      },
    },
    foot: { home: "The game's page", support: "Support", privacy: "Privacy", publisher: "Published by" },
    support: {
      title: "Support",
      description: "Help with the game Școala de Meserii: progress, coins you bought, the leaderboard and how to write to us.",
    },
    privacy: {
      title: "Privacy",
      description: "What data the game Școala de Meserii and its page use.",
      date: "Last changed: 31 December 2026",
    },
  },
};

export const otherLang = (lang) => (lang === "ro" ? "en" : "ro");
