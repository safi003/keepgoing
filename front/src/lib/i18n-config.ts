export type Lang = "fr" | "en";

export const LANG_COOKIE = "keepgoing-lang";

export function normalizeLang(value?: string | null): Lang {
  return value === "en" ? "en" : "fr";
}

const fr = {
  meta: {
    description: "Reste constant, jour après jour.",
  },
  nav: {
    brand: "Keepgoing",
    dashboard: "Tableau de bord",
    newChallenge: "Nouveau challenge",
    logout: "Déconnexion",
    profileAlt: "Profil",
    you: "Vous",
    languageLabel: "Choisir la langue",
    themeToggle: "Basculer le mode clair/sombre",
  },
  home: {
    tagline: "Reste constant, jour après jour.",
    signInTitle: "Connexion avec Google",
    continueWithGoogle: "Continuer avec Google",
    greeting: (name: string) => `Bonjour, ${name} !`,
    ready: "Prêt à rester constant aujourd'hui ?",
    viewChallenges: "Voir mes challenges",
  },
  dashboard: {
    title: "Mes challenges",
    empty: "Aucun challenge pour le moment.",
    createFirst: "Créer mon premier challenge",
  },
  challenge: {
    back: "Retour",
    notFound: "Challenge non trouvé",
    loadError: "Erreur lors du chargement",
    dateRange: (start: string, end: string) => `Du ${start} au ${end}`,
    dayName: (n: number) => `Jour ${n}`,
    progressMeta: (done: number, total: number) => `${done} / ${total} jours`,
  },
  newChallenge: {
    title: "Nouveau challenge",
    subtitle: "Donne un nom à ton challenge et choisis tes dates.",
    nameLabel: "Nom du challenge",
    namePlaceholder: "Ex. Lire 10 pages par jour",
    startLabel: "Date de début",
    endLabel: "Date de fin",
    submit: "Créer le challenge",
    createError: "Erreur lors de la création du challenge",
    limitMessage:
      "Avec peu, on avance plus vite. Trop à la fois, et on risque d'être débordé.",
    cancel: "Annuler",
    createAnyway: "Créer quand même",
  },
  progress: {
    title: "Progression",
    streak: (n: number) =>
      `Série : ${n} jour${n > 1 ? "s" : ""} d'affilée`,
    missedYesterday: "Jour manqué hier — reprends doucement demain",
  },
  encouragement: {
    quoteLabel: "Citation",
  },
  wall: {
    title: "Mur de progression",
    weekdays: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
    done: "Fait",
    completed: "Terminé ✓",
    todo: "À faire",
    markDone: "Marquer comme fait",
    markNotDone: "Marquer comme non fait",
    futureHint: "Jour futur — non modifiable",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    description: "Stay consistent, day after day.",
  },
  nav: {
    brand: "Keepgoing",
    dashboard: "Dashboard",
    newChallenge: "New challenge",
    logout: "Log out",
    profileAlt: "Profile",
    you: "You",
    languageLabel: "Choose language",
    themeToggle: "Toggle light/dark mode",
  },
  home: {
    tagline: "Stay consistent, day after day.",
    signInTitle: "Sign in with Google",
    continueWithGoogle: "Continue with Google",
    greeting: (name: string) => `Hello, ${name}!`,
    ready: "Ready to stay consistent today?",
    viewChallenges: "View my challenges",
  },
  dashboard: {
    title: "My challenges",
    empty: "No challenges yet.",
    createFirst: "Create my first challenge",
  },
  challenge: {
    back: "Back",
    notFound: "Challenge not found",
    loadError: "Error while loading",
    dateRange: (start: string, end: string) => `From ${start} to ${end}`,
    dayName: (n: number) => `Day ${n}`,
    progressMeta: (done: number, total: number) => `${done} / ${total} days`,
  },
  newChallenge: {
    title: "New challenge",
    subtitle: "Give your challenge a name and pick your dates.",
    nameLabel: "Challenge name",
    namePlaceholder: "E.g. Read 10 pages a day",
    startLabel: "Start date",
    endLabel: "End date",
    submit: "Create challenge",
    createError: "Error while creating the challenge",
    limitMessage:
      "With a little, we move faster. Too much at once, and we risk getting overwhelmed.",
    cancel: "Cancel",
    createAnyway: "Create anyway",
  },
  progress: {
    title: "Progress",
    streak: (n: number) =>
      `Streak: ${n} day${n === 1 ? "" : "s"} in a row`,
    missedYesterday: "Missed yesterday — pick up gently tomorrow",
  },
  encouragement: {
    quoteLabel: "Quote",
  },
  wall: {
    title: "Progress Wall",
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    done: "Done",
    completed: "Completed ✓",
    todo: "To do",
    markDone: "Mark as done",
    markNotDone: "Mark as not done",
    futureHint: "Future day — not editable",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { fr, en };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}
