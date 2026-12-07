
const games = [
  {
    name: "Paddle Pals",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=700",
    description: "Table tennis sports game",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Hoop Hustle",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700",
    description: "Basketball challenge",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Corner Pocket",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=700",
    description: "Pool table game",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Penalty Kings",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700",
    description: "Football challenge",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Sunset Drive",
    category: "Racing",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=700",
    description: "Retro racing adventure",
    link: "https://nixcapegames.com/game/sunset-drive"
  },
  {
    name: "Snow Glide",
    category: "Racing",
    image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=700",
    description: "Snowy slope adventure",
    link: "https://nixcapegames.com/game/snow-glide"
  },
  {
    name: "Egg Rover",
    category: "Racing",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700",
    description: "Driving adventure",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Nudgewood",
    category: "Puzzle",
    image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=700",
    description: "Think and solve puzzles",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Jam Jar",
    category: "Puzzle",
    image: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=700",
    description: "Puzzle challenge",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Nut Nest",
    category: "Puzzle",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=700",
    description: "Colour sorting puzzle",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Pinball Parade",
    category: "Arcade",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=700",
    description: "Classic arcade fun",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Wobble Dash",
    category: "Arcade",
    image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=700",
    description: "3D knockout racing",
    link: "https://nixcapegames.com/game/wobble-dash"
  },
  {
    name: "Topple Town",
    category: "Casual",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=700",
    description: "Fun building challenge",
    link: "https://nixcapegames.com/"
  },
  {
    name: "Herd Rush",
    category: "Casual",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=700",
    description: "Casual adventure",
    link: "https://nixcapegames.com/"
  }
];

const grid = document.getElementById("game-grid");
const title = document.getElementById("category-title");

function showGames(category = "All") {
  const filtered = category === "All"
    ? games
    : games.filter(game => game.category === category);

  title.textContent = category === "All"
    ? "All featured games"
    : category + " Games";

  grid.innerHTML = filtered.map(game => `
    <article class="game-card">
      <img src="${game.image}" alt="${game.name}"
        onerror="this.src='https://placehold.co/700x400/151525/00eaff?text=Game+Image'">
      <div class="game-info">
        <h3>${game.name}</h3>
        <p>${game.category} · ${game.description}</p>
        <a class="play-btn" href="${game.link}" target="_blank" rel="noopener">
          PLAY GAME
        </a>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item =>
      item.classList.remove("active")
    );
    button.classList.add("active");
    showGames(button.dataset.category);
  });
});

document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    document.querySelectorAll(".filter").forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.category === category
      );
    });

    showGames(category);
    document.getElementById("games").scrollIntoView({
      behavior: "smooth"
    });
  });
});

showGames();
