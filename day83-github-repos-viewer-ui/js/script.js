// GitHub Repos Viewer UI

class GitHubReposViewer {
  constructor() {
    this.repos = [];
    this.filteredRepos = [];
    this.currentSort = "updated";
    this.currentLanguage = "all";
    this.currentType = "all";
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadDemoData();
  }

  setupEventListeners() {
    // Search
    const searchBtn = document.getElementById("search-btn");
    const searchInput = document.getElementById("search-input");

    searchBtn.addEventListener("click", () => this.handleSearch());
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.handleSearch();
      }
    });

    // Sort
    document.getElementById("sort-select").addEventListener("change", (e) => {
      this.currentSort = e.target.value;
      this.applyFilters();
    });

    // Language filter
    document.getElementById("language-filter").addEventListener("change", (e) => {
      this.currentLanguage = e.target.value;
      this.applyFilters();
    });

    // Type filter
    document.getElementById("type-filter").addEventListener("change", (e) => {
      this.currentType = e.target.value;
      this.applyFilters();
    });
  }

  handleSearch() {
    const username = document.getElementById("search-input").value.trim();
    if (username) {
      // In a real app, you would fetch from GitHub API here
      // For demo, we'll use demo data
      this.loadUserData(username);
      document.getElementById("search-input").value = "";
    }
  }

  loadDemoData() {
    // Demo user data
    const demoUser = {
      username: "octocat",
      name: "Professor X",
      bio: "GitHub's mascot",
      avatar: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=150&h=150&fit=crop",
      repos: 8,
      followers: 3938,
      following: 9,
    };

    // Demo repositories
    this.repos = [
      {
        id: 1,
        name: "Hello-World",
        fullName: "octocat/Hello-World",
        description: "A simple Hello World repository",
        language: "JavaScript",
        stars: 1723,
        forks: 1234,
        updated: "2024-01-10T10:30:00Z",
        visibility: "public",
        topics: ["hello-world", "demo"],
        url: "https://github.com/octocat/Hello-World",
      },
      {
        id: 2,
        name: "Spoon-Knife",
        fullName: "octocat/Spoon-Knife",
        description: "This repo is for demonstration purposes only.",
        language: "HTML",
        stars: 11234,
        forks: 9876,
        updated: "2024-01-08T14:20:00Z",
        visibility: "public",
        topics: ["fork", "demo"],
        url: "https://github.com/octocat/Spoon-Knife",
      },
      {
        id: 3,
        name: "git-consortium",
        fullName: "octocat/git-consortium",
        description: "A collaborative project for learning Git",
        language: "Python",
        stars: 456,
        forks: 234,
        updated: "2024-01-05T09:15:00Z",
        visibility: "public",
        topics: ["git", "learning", "collaboration"],
        url: "https://github.com/octocat/git-consortium",
      },
      {
        id: 4,
        name: "octocat.github.io",
        fullName: "octocat/octocat.github.io",
        description: "Personal website built with Jekyll",
        language: "CSS",
        stars: 789,
        forks: 456,
        updated: "2024-01-12T16:45:00Z",
        visibility: "public",
        topics: ["jekyll", "website", "blog"],
        url: "https://github.com/octocat/octocat.github.io",
      },
      {
        id: 5,
        name: "test-repo1",
        fullName: "octocat/test-repo1",
        description: "Testing repository for various experiments",
        language: "TypeScript",
        stars: 234,
        forks: 123,
        updated: "2024-01-15T11:30:00Z",
        visibility: "private",
        topics: ["testing", "experiments"],
        url: "https://github.com/octocat/test-repo1",
      },
      {
        id: 6,
        name: "linguist",
        fullName: "octocat/linguist",
        description: "Language Savant. If your repository's language is being reported incorrectly, send us a pull request!",
        language: "Ruby",
        stars: 5678,
        forks: 3456,
        updated: "2024-01-14T13:20:00Z",
        visibility: "public",
        topics: ["language", "detection", "github"],
        url: "https://github.com/octocat/linguist",
      },
      {
        id: 7,
        name: "gitignore",
        fullName: "octocat/gitignore",
        description: "A collection of useful .gitignore templates",
        language: "Go",
        stars: 12345,
        forks: 7890,
        updated: "2024-01-11T08:10:00Z",
        visibility: "public",
        topics: ["gitignore", "templates", "tools"],
        url: "https://github.com/octocat/gitignore",
      },
      {
        id: 8,
        name: "awesome-project",
        fullName: "octocat/awesome-project",
        description: "A curated list of awesome resources",
        language: "JavaScript",
        stars: 2345,
        forks: 1234,
        updated: "2024-01-09T15:30:00Z",
        visibility: "public",
        topics: ["awesome", "curated", "resources"],
        url: "https://github.com/octocat/awesome-project",
      },
    ];

    this.displayUserProfile(demoUser);
    this.updateLanguageFilter();
    this.applyFilters();
  }

  loadUserData(username) {
    // In a real app, you would fetch from GitHub API:
    // fetch(`https://api.github.com/users/${username}`)
    // fetch(`https://api.github.com/users/${username}/repos`)
    
    // For demo, we'll just show the demo data
    this.loadDemoData();
  }

  displayUserProfile(user) {
    document.getElementById("profile-section").style.display = "block";
    document.getElementById("filters-section").style.display = "block";
    
    const avatarImg = document.getElementById("profile-avatar");
    avatarImg.src = user.avatar;
    avatarImg.alt = user.name;
    
    // Add error handling for image loading
    avatarImg.onerror = function() {
      // Fallback to a placeholder if image fails to load
      this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect width='120' height='120' fill='%23334155'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='48' fill='%2394a3b8'%3E👤%3C/text%3E%3C/svg%3E";
    };
    
    document.getElementById("profile-name").textContent = user.name || user.username;
    document.getElementById("profile-bio").textContent = user.bio || "No bio available";
    document.getElementById("profile-repos").textContent = user.repos || this.repos.length;
    document.getElementById("profile-followers").textContent = user.followers || 0;
    document.getElementById("profile-following").textContent = user.following || 0;
  }

  updateLanguageFilter() {
    const languages = [...new Set(this.repos.map((repo) => repo.language).filter(Boolean))];
    const languageFilter = document.getElementById("language-filter");
    
    // Keep "All Languages" option
    languageFilter.innerHTML = '<option value="all">All Languages</option>';
    
    languages.forEach((lang) => {
      const option = document.createElement("option");
      option.value = lang.toLowerCase();
      option.textContent = lang;
      languageFilter.appendChild(option);
    });
  }

  applyFilters() {
    this.filteredRepos = [...this.repos];

    // Filter by language
    if (this.currentLanguage !== "all") {
      this.filteredRepos = this.filteredRepos.filter(
        (repo) => repo.language && repo.language.toLowerCase() === this.currentLanguage
      );
    }

    // Filter by type
    if (this.currentType !== "all") {
      this.filteredRepos = this.filteredRepos.filter(
        (repo) => repo.visibility === this.currentType
      );
    }

    // Sort
    this.filteredRepos.sort((a, b) => {
      switch (this.currentSort) {
        case "stars":
          return b.stars - a.stars;
        case "forks":
          return b.forks - a.forks;
        case "name":
          return a.name.localeCompare(b.name);
        case "updated":
        default:
          return new Date(b.updated) - new Date(a.updated);
      }
    });

    this.renderRepos();
  }

  renderRepos() {
    const grid = document.getElementById("repos-grid");
    const emptyState = document.getElementById("empty-state");
    const reposCount = document.getElementById("repos-count");

    reposCount.textContent = `${this.filteredRepos.length} ${this.filteredRepos.length === 1 ? "repository" : "repositories"}`;

    if (this.filteredRepos.length === 0) {
      emptyState.style.display = "block";
      grid.innerHTML = "";
      grid.appendChild(emptyState);
      return;
    }

    emptyState.style.display = "none";
    grid.innerHTML = "";

    this.filteredRepos.forEach((repo) => {
      const card = this.createRepoCard(repo);
      grid.appendChild(card);
    });
  }

  createRepoCard(repo) {
    const card = document.createElement("div");
    card.className = "repo-card";

    const updatedDate = new Date(repo.updated).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const languageClass = repo.language
      ? repo.language.toLowerCase().replace(/\s+/g, "-")
      : "";

    card.innerHTML = `
      <div class="repo-header">
        <div class="repo-name-section">
          <h3 class="repo-name">
            <a href="${repo.url}" target="_blank" rel="noopener noreferrer">
              ${this.escapeHtml(repo.name)}
            </a>
            <span class="repo-visibility">${repo.visibility}</span>
          </h3>
        </div>
      </div>
      ${repo.description ? `<p class="repo-description">${this.escapeHtml(repo.description)}</p>` : ""}
      ${repo.topics && repo.topics.length > 0 ? `
        <div class="repo-topics">
          ${repo.topics.map((topic) => `<span class="repo-topic">${this.escapeHtml(topic)}</span>`).join("")}
        </div>
      ` : ""}
      <div class="repo-footer">
        <div class="repo-meta">
          ${repo.language ? `
            <span class="repo-language">
              <span class="language-dot ${languageClass}"></span>
              ${this.escapeHtml(repo.language)}
            </span>
          ` : ""}
          <span class="repo-stat">
            <svg viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-.416.711l-3.834 2.015a.75.75 0 0 1-.698 0l-3.834-2.015a.75.75 0 0 1-.416-.711l.719-4.192L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"></path>
            </svg>
            ${this.formatNumber(repo.stars)}
          </span>
          <span class="repo-stat">
            <svg viewBox="0 0 16 16" fill="currentColor">
              <path d="M5 3.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm0 2.122a2.25 2.25 0 1 0-1.5 0v.878A2.25 2.25 0 0 0 5.75 8.5h1.5v2.128a2.251 2.251 0 1 0 1.5 0V8.5h1.5a2.25 2.25 0 0 0 2.25-2.25v-.878a2.25 2.25 0 1 0-1.5 0v.878a.75.75 0 0 1-.75.75h-4.5A.75.75 0 0 1 5 6.25v-.878ZM3.75 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm9.5 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z"></path>
            </svg>
            ${this.formatNumber(repo.forks)}
          </span>
          <span class="repo-stat">
            <svg viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path>
              <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0ZM1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Z"></path>
            </svg>
            Updated ${updatedDate}
          </span>
        </div>
      </div>
    `;

    return card;
  }

  formatNumber(num) {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }
    return num.toString();
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize the GitHub repos viewer
const githubViewer = new GitHubReposViewer();

