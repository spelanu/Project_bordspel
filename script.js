const setupForm = document.querySelector("#setup-form");
const playerList = document.querySelector("#player-list");
const playerCount = document.querySelector("#player-count");
const addPlayerButton = document.querySelector("#add-player");
const firstPlayerSelect = document.querySelector("#first-player");
const randomStartingPlayerToggle = document.querySelector("#random-starting-player");
const experimentalModeToggle = document.querySelector("#experimental-mode");
const youngestPlayerSettings = document.querySelector("#youngest-player-settings");
const feedback = document.querySelector("#setup-feedback");
const homeScreen = document.querySelector("#home-screen");
const setupScreen = document.querySelector("#setup-screen");
const roleRevealScreen = document.querySelector("#role-reveal-screen");
const handoffView = document.querySelector("#handoff-view");
const roleView = document.querySelector("#role-view");
const roleOutfit = document.querySelector("#role-outfit");
const roleOutfitVisual = document.querySelector("#role-outfit-visual");
const gameReadyView = document.querySelector("#game-ready-view");
const roleGiftChoices = document.querySelector("#role-gift-choices");
const roleGiftInstruction = document.querySelector("#role-gift-instruction");
const handoffProgress = document.querySelector("#handoff-progress");
const handoffTitle = document.querySelector("#handoff-title");
const handoffPlayer = document.querySelector("#handoff-player");
const roleProgress = document.querySelector("#role-progress");
const rolePlayerBanner = document.querySelector("#role-player-banner");
const roleArt = document.querySelector("#role-art");
const roleMark = document.querySelector("#role-mark");
const roleTitle = document.querySelector("#role-title");
const roleDescription = document.querySelector("#role-description");
const hideRoleButton = document.querySelector("#hide-role-button");
const firstTurnMessage = document.querySelector("#first-turn-message");
const announcementSoundToggle = document.querySelector("#announcement-sound-toggle");
const saveStateWarning = document.querySelector("#save-state-warning");
const locationScreen = document.querySelector("#location-screen");
const locationTitle = document.querySelector("#location-title");
const locationSubtitle = document.querySelector("#location-subtitle");
const locationPlayerForm = document.querySelector("#location-player-form");
const activePlayerList = document.querySelector("#active-player-list");
const continueAsPlayerButton = document.querySelector("#continue-as-player");
const locationFeedback = document.querySelector("#location-feedback");
const locationNoGame = document.querySelector("#location-no-game");
const gameEndedNotice = document.querySelector("#game-ended-notice");
const selectedPlayerConfirmation = document.querySelector("#selected-player-confirmation");
const locationVisitComplete = document.querySelector("#location-visit-complete");
const activePlayerStatus = document.querySelector("#active-player-status");
const activePlayerStatusName = document.querySelector("#active-player-status-name");
const selectedPlayerRole = document.querySelector("#selected-player-role");
const selectedPlayerRoleIcon = document.querySelector("#selected-player-role-icon");
const toggleRoleVisibilityButton = document.querySelector("#toggle-role-visibility");
const locationIllustration = document.querySelector("#location-illustration");
const showImpostorObjectiveButton = document.querySelector("#show-impostor-objective");
const impostorObjectiveScreen = document.querySelector("#impostor-objective-screen");
const impostorObjectiveTitle = document.querySelector("#impostor-objective-title");
const impostorObjectivePrompt = document.querySelector("#impostor-objective-prompt");
const impostorObjectiveList = document.querySelector("#impostor-objective-list");
const hideImpostorObjectiveButton = document.querySelector("#hide-impostor-objective");
const detectiveAccusation = document.querySelector("#detective-accusation");
const beginDetectiveAccusationButton = document.querySelector("#begin-detective-accusation");
const detectiveAccusationForm = document.querySelector("#detective-accusation-form");
const accusationTargetPlayerSelect = document.querySelector("#accusation-target-player");
const detectiveAccusationFeedback = document.querySelector("#detective-accusation-feedback");
const cancelDetectiveAccusationButton = document.querySelector("#cancel-detective-accusation");
const detectiveMailboxChat = document.querySelector("#detective-mailbox-chat");
const detectiveMailboxChatDialog = document.querySelector("#detective-mailbox-chat-dialog");
const detectiveMailboxMessageList = document.querySelector("#detective-mailbox-messages");
const detectiveMailboxChatBlocked = document.querySelector("#detective-mailbox-chat-blocked");
const detectiveCollection = document.querySelector("#detective-collection");
const detectiveCollectionDialog = document.querySelector("#detective-collection-dialog");
const detectiveCollectionList = document.querySelector("#detective-collection-list");
const detectiveCollectionEmpty = document.querySelector("#detective-collection-empty");
const openDetectiveCollectionButton = document.querySelector("#open-detective-collection");
const openDetectiveChatButton = document.querySelector("#open-detective-chat");
const locationTools = document.querySelector("#location-tools");
const outfitReveal = document.querySelector("#outfit-reveal");
const mailboxChatCompose = document.querySelector("#mailbox-chat-compose");
const chatSuspectPlayer = document.querySelector("#chat-suspect-player");
const sendPrivateMessageButton = document.querySelector("#send-private-message");
const locationGiftDialog = document.querySelector("#location-gift-dialog");
const locationGiftIllustration = document.querySelector("#location-gift-illustration");
const locationGiftCopy = document.querySelector("#location-gift-copy");
const openLocationGiftButton = document.querySelector("#open-location-gift");
const passLocationGiftButton = document.querySelector("#pass-location-gift");
const discardLocationGiftButton = document.querySelector("#discard-location-gift");
const changePlayerButton = document.querySelector("#change-player-button");
const showPropositionsButton = document.querySelector("#show-propositions-button");
const propositionView = document.querySelector("#proposition-view");
const propositionTitle = document.querySelector("#proposition-title");
const propositionNote = document.querySelector("#proposition-note");
const propositionList = document.querySelector("#proposition-list");
const propositionTargetStep = document.querySelector("#proposition-target-step");
const propositionTargetList = document.querySelector("#proposition-target-list");
const propositionMessageForm = document.querySelector("#proposition-message-form");
const propositionMessageLabel = propositionMessageForm.querySelector("label");
const propositionMessageInput = document.querySelector("#proposition-message-input");
const propositionMessageFeedback = document.querySelector("#proposition-message-feedback");
const cancelTargetChoiceButton = document.querySelector("#cancel-target-choice");
const propositionResult = document.querySelector("#proposition-result");
const addClueToCollectionButton = document.querySelector("#add-clue-to-collection");
const resultDialog = document.querySelector("#result-dialog");
const resultDialogTitle = document.querySelector("#result-dialog-title");
const resultEffectArt = document.querySelector("#result-effect-art");
const resultGift = document.querySelector("#result-gift");
const resultDialogContent = document.querySelector("#result-dialog-content");
const resultVisibility = document.querySelector("#result-visibility");
const resultVisibilityCopy = document.querySelector("#result-visibility-copy");
const resultGiftOpenButton = document.querySelector("#open-result-gift");
const resultDialogCloseButton = document.querySelector("#result-dialog-close");
const fakeDeathDialog = document.querySelector("#fake-death-dialog");
const confirmFakeDeathButton = document.querySelector("#confirm-fake-death");
const cancelFakeDeathButton = document.querySelector("#cancel-fake-death");
const accusationReadButton = document.querySelector("#accusation-read-button");
const locationCard = document.querySelector(".location-card");
const locationSwitcher = document.querySelector("#location-switcher");
const homeLink = document.querySelector("#home-link");
const homeButton = document.querySelector("[data-home]");

const MIN_PLAYER_COUNT = 4;
const MAX_PLAYER_COUNT = 8;
const SAVED_GAME_KEY = "bullerby-julmysteriet-saved-game";
const SAVED_GAME_VERSION = 1;
const PLAYER_COLORS = [
  { id: "red", label: "Julröd" },
  { id: "green", label: "Grangrön" },
  { id: "yellow", label: "Guld" },
  { id: "blue", label: "Isblå" },
  { id: "teal", label: "Turkos" },
  { id: "purple", label: "Plommon" },
  { id: "orange", label: "Kanel" },
  { id: "pink", label: "Bärrosa" },
  { id: "black", label: "Svart" },
  { id: "white", label: "Vit" },
  { id: "gray", label: "Grå" },
  { id: "brown", label: "Brun" },
];

let nextPlayerNumber = 5;
let gamePlayers = [];
let experimentalMode = false;
let currentRevealIndex = 0;
let roleGiftOpenTimer = null;
let roleGiftPool = [];
let startingPlayerName = "";
let startingPlayerId = "";
let activeHomeScreen = setupScreen;
let activePlayer = null;
let currentLocation = null;
let isPlayerRoleVisible = true;
let returnToPlayerSelectionAfterReadAloud = false;
let isRunningResultCloseAction = false;
let targetMode = "";
let currentPropositionSelectedAt = 0;
let hasUsedProposition = false;
let propositionsAllowedThisVisit = 1;
let usedPropositionsThisVisit = 0;
const usedPropositionIds = new Set();
const previouslyUsedPropositions = new Set();
const propositionShuffleBags = new Map();
let currentVisitBlocked = false;
let currentVisitEffectsResolved = true;
let resultDialogCloseAction = null;
let resultRequiresReadAloud = false;
let announcementSoundEnabled = true;
let announcementAudioContext = null;
const AnnouncementAudioContext = window.AudioContext || window.webkitAudioContext;
let pendingResultTitle = "";
let resultGiftRequiresOpening = false;
let resultGiftOpenTimer = null;
let currentOfferPlayerId = "";
let currentOfferLocationCode = "";
let currentPropositionOffers = null;
let currentTargetProposition = null;
let pendingChancePropositionId = "";
let pendingOutfitRevealPlayerId = "";
let saveGameTimer = null;
let lastSavedGameSnapshot = "";
let persistenceErrorShown = false;
let mailboxMagnifyingGlassReady = false;
let mailboxMagnifyingGlassClaimed = false;
const detectiveMailboxMessages = [];
let mailboxChatSabotagePending = false;
let mailboxChatDisabledForCurrentVisit = false;
let locationGiftOpenTimer = null;
let chanceRevealTimer = null;
let isChanceRevealPending = false;
let gameEnded = false;
let gameEndMessage = "";
let detectiveIdentityPendingReveal = "";
let pendingAccusation = null;
let pendingFakeDeath = null;
const suspicionsByTargetId = new Map();
const visitHistory = new Map();
const locationVisitHistory = new Map();
let currentVisitRecord = null;
let totalConfirmedLocationVisits = 0;
const impostorProgressByPlayerId = new Map();
const claimedMagnifyingGlassSources = new Set();
const magnifyingGlassClaimsByHouse = new Map();
const magnifyingGlassCardSeenByPlayer = new Set();
const impostorFootstepEvents = [];
const detectiveTripwireSystems = new Map();
const detectiveFootstepWarnings = new Map();
const locationEventLog = [];
let nextLocationEventId = 0;
const activeTraps = new Map();
const activeSnowstorms = new Map();
const activePoisonBottles = new Set();
const pendingCluePresents = new Map();
const pendingCursedPresents = new Map();
const clothingCluesByLocation = new Map();
let nextClueGiftBurned = false;
let currentPendingLocationGift = null;
let pendingClueToCollect = null;
let impostorNextVisitMessage = "";
let currentVisitPoisonLocationCode = "";
let mailboxSnowPileBlocksRemaining = 0;
let mailboxChatBlockedMessage = "";

const roleDetails = {
  impostor: {
    name: "Impostorn",
    icon: '<path d="M32 6 53 15v15c0 14-8 24-21 29C19 54 11 44 11 30V15L32 6Z"/><path d="M17 29c5-5 10-5 15 0 5-5 10-5 15 0M22 38h20"/>',
    description: "Besök alla platser och återvänd till Torget utan att bli avslöjad.",
  },
  detective: {
    name: "Detektiven",
    icon: '<circle cx="27" cy="27" r="16"/><path d="m39 39 15 15M21 27h12M27 21v12"/>',
    description: "Hjälp de andra detektiverna att hitta Impostorn.",
  },
  neighbour: {
    name: "Granne",
    icon: '<path d="m8 30 24-21 24 21M14 27v27h36V27M25 54V38h14v16M20 33h6v7h-6zM38 33h6v7h-6z"/>',
    description: "Hitta ett förstoringsglas för att bli Detektiv.",
  },
};

const checkpointLocations = [
  { code: "4821", name: "Blå huset", subtitle: "" },
  { code: "7153", name: "Gula huset S&F", subtitle: "" },
  { code: "2964", name: "Gröna huset", subtitle: "" },
  { code: "8347", name: "Gula huset C&J", subtitle: "" },
  { code: "3605", name: "Torget", subtitle: "Startplats" },
  { code: "9272", name: "Brevlådor", subtitle: "" },
];

const HOUSE_PET_NAMES = {
  "4821": "kaninerna",
  "7153": "Valle",
  "8347": "Lovis",
};

const houseIllustrations = {
  "4821": "blue-house.svg",
  "7153": "yellow-house-1.svg",
  "2964": "green-house.svg",
  "8347": "yellow-house-2.svg",
};

const locationIllustrations = {
  "3605": `<svg viewBox="0 0 180 140" focusable="false"><path d="M19 93c4-26 24-45 47-48 18-21 56-23 74-5 20 7 28 28 22 49-6 22-29 34-56 34H60c-25 0-44-11-41-30Z" fill="#83b978" stroke="#4d784b" stroke-width="6"/><path d="m70 66 40 40m0-40-40 40" stroke="#fff5df" stroke-width="12" stroke-linecap="round"/><path d="m38 87 7-9m94 22 8 4m-61-48 5-10" stroke="#4d784b" stroke-width="5" stroke-linecap="round"/></svg>`,
  "9272": `<svg viewBox="0 0 180 140" focusable="false"><path d="M36 116h110M90 43v73" stroke="#745130" stroke-width="8" stroke-linecap="round"/><path d="M27 33h43v39H27zM76 22h43v50H76zM125 36h31v36h-31z" fill="#d95b52" stroke="#762f32" stroke-width="4" stroke-linejoin="round"/><path d="M32 46h32M81 38h33M130 48h21" stroke="#f7e3bb" stroke-width="4" stroke-linecap="round"/><path d="M29 76h127" stroke="#315a46" stroke-width="6" stroke-linecap="round"/></svg>`,
};

const CLOTHING_COLORS = [
  { id: "red", label: "röd", plural: "röda", hex: "#c83e49" },
  { id: "yellow", label: "gul", plural: "gula", hex: "#e1b333" },
  { id: "green", label: "grön", plural: "gröna", hex: "#318153" },
  { id: "blue", label: "blå", plural: "blå", hex: "#3479b7" },
  { id: "purple", label: "lila", plural: "lila", hex: "#8154a5" },
];

const CLOTHING_TYPES = [
  {
    id: "hat",
    label: "vintermössa",
    plural: false,
    icon: '<path d="M10 31c1-10 7-18 14-18s13 8 14 18H10Z" fill="COLOR"/><path d="M8 31h32v7H8z" fill="COLOR"/><path d="M21 13a3 3 0 1 1 6 0" fill="COLOR"/>',
  },
  {
    id: "jacket",
    label: "vinterjacka",
    plural: false,
    icon: '<path d="m17 9-8 5-4 23 10 2 2-12v14h14V27l2 12 10-2-4-23-8-5-7 6-7-6Z" fill="COLOR"/><path d="M24 15v25M19 24h2m6 0h2m-10 7h2m6 0h2" fill="none"/>',
  },
  {
    id: "pants",
    label: "vinterbyxor",
    plural: true,
    icon: '<path d="M12 8h24l-2 17-3 17h-9l-2-15-2 15h-9l3-17-2-17Z" fill="COLOR"/><path d="M12 14h24M24 14v11" fill="none"/>',
  },
  {
    id: "shoes",
    label: "vinterskor",
    plural: true,
    icon: '<path d="M8 26h12l3 8 14 3v6H7v-7l5-3-4-7Zm17-1h8l2 9-9-2-1-7Z" fill="COLOR"/><path d="M7 39h30M12 34l4 2m4-2 3 2" fill="none"/>',
  },
  {
    id: "gloves",
    label: "vinterhandskar",
    plural: true,
    icon: '<path d="M13 25V12a3 3 0 0 1 6 0v9-13a3 3 0 0 1 6 0v13-11a3 3 0 0 1 6 0v13l2-7a3 3 0 0 1 6 2l-3 14c-1 6-5 9-11 9h-5c-7 0-11-4-11-11v-5a3 3 0 0 1 4-3Z" fill="COLOR"/>',
  },
  {
    id: "scarf",
    label: "halsduk",
    plural: false,
    icon: '<path d="M14 9c0 11 4 17 10 17s10-6 10-17h-7c0 7-1 10-3 10s-3-3-3-10h-7Z" fill="COLOR"/><path d="M18 22v18h9V25" fill="COLOR"/><path d="M18 36h9" fill="none"/>',
  },
];

const CLOTHING_COLOR_BY_ID = new Map(
  CLOTHING_COLORS.map((color) => [color.id, color]),
);
const CLOTHING_TYPE_BY_ID = new Map(
  CLOTHING_TYPES.map((type) => [type.id, type]),
);

const propositionLibrary = [
  {
    id: "switch-positions",
    icon: "swap",
    title: "Byt plats med en spelare",
    description: "Välj en spelare. Ni måste byta plats på era spelpjäser.",
    roles: ["all"],
    locations: ["all"],
    rarity: "normal",
    targetRequired: true,
  },
  {
    id: "double-roll",
    icon: "dice",
    title: "Slå tärningen två gånger",
    description: "Nästa tur får du slå två gånger.",
    roles: ["all"],
    locations: ["all"],
    rarity: "normal",
    selectionWeight: 0.65,
    targetRequired: false,
    announcement: (player) => `${player.name} får slå tärningen två gånger nästa tur.`,
  },
  {
    id: "detective-place-clue-gift",
    icon: "gift",
    title: "Skicka en ledtråd i en present",
    description: "Välj en ledtråd ur din samling. Nästa spelare på platsen får presenten.",
    roles: ["detective"],
    locations: ["all"],
    rarity: "normal",
    selectionWeight: 10,
    targetRequired: true,
    targetType: "clue-gift",
    targetTitle: "Välj en ledtråd att skicka",
    visibility: "private",
    propositionHighlight: "gift",
    isAvailable: (player, location) =>
      player.clothingClues.length > 0 &&
      !pendingCluePresents.has(location.code) &&
      !pendingCursedPresents.has(location.code),
  },
  {
    id: "clothing-clue",
    icon: "clothing",
    title: "Hitta ett klädspår",
    description: "Lägg till ett sant klädspår om Impostorn i din samling.",
    roles: ["detective"],
    locations: ["all"],
    rarity: "normal",
    selectionWeight: 1.5,
    targetRequired: false,
    visibility: "private",
    propositionHighlight: "clothing-clue",
    isAvailable: (player, location) =>
      Boolean(
        clothingCluesByLocation.has(location.code) &&
          !player.knownClothingClueIds.has(`clothing:${location.code}`),
      ),
    resolve: (_player, location) => {
      const clue = clothingCluesByLocation.get(location.code);
      if (!clue) {
        return {
          isPublic: false,
          message: "Det fanns inget nytt klädspår här.",
        };
      }
      return {
        isPublic: false,
        clothingClue: clue,
        effect: "clothing",
        message: clue.text,
      };
    },
  },
  {
    id: "inspect-player-outfit",
    icon: "outfit",
    title: "Granska en spelares klädsel",
    description: "Välj en spelare och se hela hens vinterklädsel.",
    roles: ["detective"],
    locations: ["all"],
    rarity: "normal",
    selectionWeight: 3,
    targetRequired: true,
    targetType: "player",
    targetTitle: "Vems klädsel vill du granska?",
    targetPrompt: "Välj en spelare vars klädsel du vill se.",
    visibility: "private",
    propositionHighlight: "outfit",
    isAvailable: (player) => gamePlayers.some((candidate) => candidate.id !== player.id),
    resolve: (player, _location, target) => {
      if (!target || target.id === player.id) {
        throw new Error("A Detective must choose another player to inspect.");
      }
      return {
        isPublic: false,
        outfitRevealPlayerId: target.id,
        effect: "outfit",
        message: `Du granskar ${target.name}s hela klädsel. Jämför den med klädspåren i din samling.`,
      };
    },
  },
  {
    id: "burn-next-clue-gift",
    icon: "burning-gift",
    title: "Bränn nästa ledtrådspresent",
    description: "Nästa ledtrådspresent som öppnas brinner upp innan någon får innehållet.",
    roles: ["impostor"],
    locations: ["all"],
    rarity: "rare",
    targetRequired: false,
    visibility: "private",
    isAvailable: () => !nextClueGiftBurned,
    resolve: (_player, location) => {
      nextClueGiftBurned = true;
      recordLocationActivity(location, "En presentförstörelse förbereddes.");
      return "Nästa ledtrådspresent som öppnas brinner upp innan innehållet kan tas emot.";
    },
  },
  {
    id: "plant-cursed-gift",
    icon: "cursed-gift",
    title: "Plantera en kolpresent",
    description: "Välj en annan plats där nästa besökare kan råka illa ut.",
    roles: ["impostor"],
    locations: ["all"],
    rarity: "rare",
    targetRequired: true,
    targetType: "gift-location",
    targetTitle: "Välj var presenten ska vänta",
    visibility: "private",
    propositionHighlight: "cursed-gift",
    isAvailable: (_player, location) =>
      !pendingCluePresents.has(location.code) &&
      !pendingCursedPresents.has(location.code),
    resolve: (_player, _location, targetLocation) => {
      pendingCursedPresents.set(targetLocation.code, {
        giverId: _player.id,
      });
      recordLocationActivity(targetLocation, "En present lämnades.");
      return `En present väntar nu vid ${formatLocationName(targetLocation)}.`;
    },
  },
  {
    id: "house-magnifying-glass",
    icon: "spyglass",
    title: "Hitta ett förstoringsglas",
    description: "Bli Detektiv genom att hitta ett förstoringsglas i ett hus.",
    roles: ["neighbour"],
    locations: ["4821", "7153", "2964", "8347"],
    rarity: "normal",
    selectionWeight: 2.5,
    targetRequired: false,
    visibility: "private",
    propositionHighlight: "spyglass",
    magnifyingGlassReward: true,
    prototypeNote: "Det här förstoringsglaset kan bara hämtas en gång per spel.",
    isAvailable: (player) =>
      player.magnifyingGlassCount === 0 &&
      !claimedMagnifyingGlassSources.has("house-magnifying-glass"),
    resolve: (player, location) =>
      claimHouseMagnifyingGlass(player, location, "house-magnifying-glass"),
  },
  {
    id: "house-magnifying-glass-after-visits",
    icon: "spyglass",
    title: "Ta ett förstoringsglas",
    description: "Bli Detektiv genom att ta ett förstoringsglas i ett hus.",
    roles: ["neighbour"],
    locations: ["4821", "7153", "2964", "8347"],
    rarity: "normal",
    selectionWeight: 2,
    targetRequired: false,
    visibility: "private",
    propositionHighlight: "spyglass",
    magnifyingGlassReward: true,
    prototypeNote: "Tillgängligt efter fem bekräftade platsbesök. Kan hämtas en gång per spel.",
    isAvailable: (player) =>
      totalConfirmedLocationVisits >= 5 &&
      player.magnifyingGlassCount === 0 &&
      !claimedMagnifyingGlassSources.has("house-magnifying-glass-after-visits"),
    resolve: (player, location) =>
      claimHouseMagnifyingGlass(player, location, "house-magnifying-glass-after-visits"),
  },
  {
    id: "power-coin-use-reminder",
    icon: "coin",
    title: "Påminn om Power Coins",
    description: "Läs upp att alla som har Power Coins måste använda en på sin nästa tur.",
    roles: ["neighbour"],
    locations: ["all"],
    rarity: "normal",
    selectionWeight: 2,
    targetRequired: false,
    visibility: "public",
    resolve: () =>
      "Läs upp för de andra: Alla spelare som har Power Coins måste använda en Power Coin på sin nästa tur. Power Coins som inte har hämtats påverkas inte.",
  },
  {
    id: "detective-investigation",
    icon: "speech",
    title: "Misstänk en spelare",
    description: "Lägg din röst. Alla Grannar och Detektiver utom den misstänkta måste misstänka samma person för att hen ska dö.",
    roles: ["neighbour", "detective"],
    locations: ["all"],
    rarity: "normal",
    targetRequired: true,
    targetType: "player",
    targetTitle: "Misstänk en spelare",
    targetPrompt: "Välj en spelare att misstänka",
    visibility: "private",
    prototypeNote: "Misstankar är hemliga. En spelare kan rösta en gång per mål tills målet dör. Impostorn kan inte rösta.",
    resolve: (player, _location, targetPlayer) =>
      resolvePlayerSuspicion(player, targetPlayer),
  },
  {
    id: "mailbox-magnifying-glass",
    icon: "spyglass",
    title: "Lämna ett förstoringsglas vid brevlådorna",
    description: "Lämna ett förstoringsglas vid brevlådorna åt den första spelaren som kommer dit.",
    roles: ["all"],
    locations: ["4821", "7153", "2964", "8347", "3605"],
    rarity: "rare",
    selectionWeight: 2,
    targetRequired: false,
    isAvailable: () =>
      !mailboxMagnifyingGlassReady && !mailboxMagnifyingGlassClaimed,
    resolve: () => {
      mailboxMagnifyingGlassReady = true;
      const mailboxLocation = checkpointLocations.find(
        ({ code }) => code === "9272",
      );
      recordLocationActivity(
        mailboxLocation,
        "Ett förstoringsglas placerades vid brevlådorna.",
      );
      return "Ett förstoringsglas väntar vid brevlådorna. Första spelaren dit får det.";
    },
  },
  {
    id: "mailbox-chat-message",
    icon: "speech",
    title: "Skicka ett meddelande till detektivchatten",
    description: "Skriv anonymt till de andra Detektiverna. Ett meddelande per besök.",
    roles: ["detective"],
    locations: ["9272"],
    rarity: "normal",
    targetRequired: true,
    targetType: "mailbox-chat",
    alwaysOffer: true,
    visibility: "private",
    isAvailable: () => !mailboxChatDisabledForCurrentVisit,
  },
  {
    id: "block-impostor-visit",
    icon: "blocked-message",
    title: "Stoppa nästa besök",
    description: "Impostorns nästa platsbesök blir utan förslag. Du kan lämna ett hemligt meddelande.",
    roles: ["detective"],
    locations: ["all"],
    rarity: "rare",
    targetRequired: true,
    targetType: "message",
    visibility: "private",
    isAvailable: () => !impostorNextVisitMessage,
  },
  {
    id: "double-proposition-next-visit",
    icon: "cards",
    title: "Öppna två förslag nästa platsbesök",
    description: "Nästa gång du besöker en plats får du öppna två förslag.",
    roles: ["all"],
    locations: ["all"],
    rarity: "normal",
    selectionWeight: 0.65,
    targetRequired: false,
    visibility: "private",
    isAvailable: (player) => !player.doublePropositionNextVisit,
    resolve: (player) => {
      player.doublePropositionNextVisit = true;
      return "Nästa gång du besöker en plats får du öppna två förslag.";
    },
  },
  {
    id: "fake-footsteps",
    icon: "footsteps",
    title: "Plantera falska fotspår",
    description: "Välj ett hus där andra kan tro att Impostorn har varit.",
    roles: ["impostor"],
    locations: ["all"],
    rarity: "normal",
    targetRequired: true,
    targetType: "location",
    targetTitle: "Välj ett hus för de falska fotspåren",
    visibility: "private",
    prototypeNote: "Prototyp: falska fotspår sparas separat från riktiga besök.",
    resolve: (player, _location, targetLocation) => {
      recordImpostorFootstep(
        player,
        targetLocation,
        "fake",
        currentPropositionSelectedAt,
      );
      return `Falska fotspår planterade vid ${formatLocationName(targetLocation)}.`;
    },
  },
  {
    id: "neighbour-trap-clue",
    icon: "trap",
    title: "Leta efter en fälla",
    description: "Ta reda på var en aktiv Impostorfälla finns.",
    roles: ["neighbour"],
    locations: ["all"],
    rarity: "normal",
    targetRequired: false,
    visibility: "private",
    isAvailable: () => {
      const impostor = gamePlayers.find((player) => player.role === "impostor");
      return (
        impostor &&
        getLocationsVisitedByPlayer(impostor.id).length >= 3 &&
        activeTraps.size > 0
      );
    },
    resolve: () => {
      const locations = Array.from(activeTraps.keys())
        .map((code) => checkpointLocations.find((location) => location.code === code))
        .filter(Boolean)
        .map(formatLocationName);
      return `Aktiva Impostorfällor finns vid: ${locations.join(", ")}.`;
    },
  },
  {
    id: "place-poison-bottle",
    icon: "poison",
    title: "Placera en giftflaska",
    description: "Nästa besökare har 50 % risk att dö av giftet utan någon varning i förväg.",
    roles: ["impostor"],
    locations: ["all"],
    rarity: "rare",
    targetRequired: false,
    visibility: "private",
    isAvailable: (player, location) => {
      const visitors = visitHistory.get(location.code) || new Set();
      const otherVisitors = Array.from(visitors).filter(
        (playerId) => playerId !== player.id,
      );
      return otherVisitors.length >= 2 && !activePoisonBottles.has(location.code);
    },
    resolve: (_player, location) => {
      activePoisonBottles.add(location.code);
      recordLocationActivity(location, "En giftflaska placerades.");
      return `En giftflaska är placerad vid ${formatLocationName(location)}. Nästa besökare har 50 % risk att dö av giftet.`;
    },
  },
  {
    id: "place-stored-poison-bottle",
    icon: "poison",
    title: "Placera din giftflaska",
    description: "Välj en plats där flaskan väntar på nästa besökare.",
    roles: ["impostor"],
    locations: ["all"],
    rarity: "normal",
    targetRequired: true,
    targetType: "any-location",
    targetTitle: "Välj var giftflaskan ska placeras",
    visibility: "private",
    isAvailable: (player) => player.poisonBottleCount > 0,
    resolve: (player, _location, targetLocation) => {
      if (activePoisonBottles.has(targetLocation.code)) {
        return "Det finns redan en giftflaska på den platsen. Din flaska finns kvar.";
      }
      player.poisonBottleCount -= 1;
      activePoisonBottles.add(targetLocation.code);
      recordLocationActivity(targetLocation, "En giftflaska placerades.");
      return `Du har placerat din giftflaska vid ${formatLocationName(targetLocation)}.`;
    },
  },
  {
    id: "healing-potion",
    icon: "potion",
    title: "Ta en läkande dryck",
    description: "Skyddar mot gift här och vid dina två nästa husbesök.",
    roles: ["detective", "neighbour"],
    locations: ["all"],
    rarity: "normal",
    targetRequired: false,
    visibility: "private",
    isAvailable: (player) =>
      player.role !== "impostor" && player.healingHousesRemaining === 0,
    resolve: (player, location) => {
      player.healingHousesRemaining = isHouseLocation(location) ? 3 : 2;
      return isHouseLocation(location)
        ? "Du har en läkande dryck. Den skyddar dig mot gift här och vid dina två nästa husbesök."
        : "Du har en läkande dryck. Den skyddar dig mot gift vid dina två nästa husbesök.";
    },
  },
  {
    id: "steal-power-coin",
    icon: "coin",
    title: "Stjäl en Power Coin",
    description:
      "Ta en Power Coin du väljer från en slumpmässig spelare som har en. Om ingen har en, ta den närmaste på spelplanen.",
    roles: ["all"],
    locations: ["4821", "7153", "2964", "8347"],
    rarity: "normal",
    targetRequired: false,
    visibility: "public",
    isAvailable: () => totalConfirmedLocationVisits >= 2,
    announcement: (player) =>
      `Läs upp för de andra: ${player.name} har fått en valfri Power Coin. Berätta vilken du tog.`,
  },
  {
    id: "place-trap",
    icon: "trap",
    title: "Placera en fälla",
    description:
      "Placera en fälla här. Varje besökare utom Impostorn har 75 % risk att dö innan förslagen visas. Om fällan missar ligger den kvar för nästa besökare. Den försvinner efter två andra husbesök av Impostorn.",
    roles: ["impostor"],
    locations: ["all"],
    rarity: "normal",
    selectionWeight: 1.5,
    targetRequired: false,
    visibility: "private",
    isAvailable: (player, location) =>
      getLocationsVisitedByPlayer(player.id).length >= 3 &&
      !activeTraps.has(location.code),
    silent: true,
    resolve: (player, location) => {
      if (activeTraps.has(location.code)) {
        return "Det finns redan en aktiv fälla här.";
      }

      activeTraps.set(location.code, new Set());
      recordLocationActivity(location, "En fälla placerades.");
      return `Fällan är placerad vid ${formatLocationName(location)}. Varje besökare utom Impostorn har 75 % risk att dö innan förslagen visas.`;
    },
  },
  {
    id: "snowstorm",
    icon: "snowstorm",
    title: "Kalla till snöstorm",
    description: "Placera en snöstorm här. Nästa spelare som kommer hit måste stå över en tur.",
    roles: ["all"],
    locations: ["4821", "7153", "2964", "8347"],
    rarity: "normal",
    targetRequired: false,
    visibility: "private",
    resolve: (_player, location) => {
      activeSnowstorms.set(location.code, (activeSnowstorms.get(location.code) || 0) + 1);
      recordLocationActivity(location, "En snöstorm kallades till platsen.");
      return {
        isPublic: false,
        effect: "snowstorm",
        message: `Du har kallat till snöstorm vid ${formatLocationName(location)}. Nästa spelare som kommer hit måste stå över en tur.`,
      };
    },
  },
  {
    id: "weather-chance",
    icon: "weather",
    title: "Låt vädret bestämma",
    description: "50/50 chans: snöstorm i en tur eller dubbelt tärningsslag nästa tur.",
    roles: ["all"],
    locations: ["4821", "7153", "2964", "8347"],
    rarity: "normal",
    isChance: true,
    targetRequired: false,
    prototypeNote: "Förslagets tidsgräns är inte aktiv i prototypen.",
    chanceOutcomes: [
      { label: "Snöstorm", style: "storm" },
      { label: "Dubbelt tärningsslag", style: "double" },
    ],
    resolve: (player) =>
      Math.random() < 0.5
        ? `Snöstorm! ${player.name} måste stå över sin nästa tur.`
        : `Dubbelt tärningsslag! ${player.name} får slå två gånger nästa tur.`,
  },
  {
    id: "disable-detective-chat",
    icon: "blocked-message",
    title: "Sabotera detektivernas gruppchatt",
    description: "Stäng av gruppchatten för nästa Detektiv som kommer till brevlådorna.",
    roles: ["impostor"],
    locations: ["all"],
    rarity: "rare",
    targetRequired: false,
    visibility: "private",
    isAvailable: () => !mailboxChatSabotagePending,
    resolve: () => {
      mailboxChatSabotagePending = true;
      const mailboxLocation = checkpointLocations.find(
        ({ code }) => code === "9272",
      );
      recordLocationActivity(mailboxLocation, "Detektivernas gruppchatt saboterades.");
      return "Gruppchatten är saboterad för nästa Detektiv som kommer till brevlådorna.";
    },
  },
  {
    id: "glass-house-history",
    icon: "spyglass",
    title: "Se vilka hus som gett förstoringsglas",
    description: "Se om ett förstoringsglas har hämtats i varje hus.",
    roles: ["impostor", "detective"],
    locations: ["all"],
    rarity: "normal",
    targetRequired: false,
    visibility: "private",
    prototypeNote: "Tillgängligt när varje hus har besökts av minst två olika spelare.",
    isAvailable: () =>
      checkpointLocations
        .filter(isHouseLocation)
        .every((location) => (visitHistory.get(location.code) || new Set()).size >= 2),
    resolve: () => getMagnifyingGlassHouseHistory(),
  },
  {
    id: "fake-death",
    icon: "mask",
    title: "Fejk din död",
    description: "Fejka en fälla eller förgiftning och återvänd till Torget.",
    roles: ["impostor"],
    locations: ["all"],
    rarity: "rare",
    targetRequired: false,
    confirmBeforeResolve: true,
    isAvailable: (player, location) => {
      const progress = impostorProgressByPlayerId.get(player.id);
      return (
        Boolean(progress && progress.confirmedVisitCount >= 3) &&
        Array.from(visitHistory.get(location.code) || []).some(
          (playerId) => playerId !== player.id,
        )
      );
    },
  },
  {
    id: "pet-investigation",
    icon: "paw",
    title: "Fråga husdjuren",
    titleForLocation: (location) =>
      `Fråga ${HOUSE_PET_NAMES[location.code]} om de sett något`,
    description: "Hör om husdjuren har känt av Impostorns spår här.",
    roles: ["detective"],
    locations: ["4821", "7153", "8347"],
    rarity: "normal",
    selectionWeight: 2.5,
    experimental: true,
    targetRequired: false,
    visibility: "private",
    isAvailable: (player, location) =>
      (visitHistory.get(location.code) || new Set()).size -
        Number((visitHistory.get(location.code) || new Set()).has(player.id)) >=
      1,
    resolve: (_player, location) => {
      const visitors = visitHistory.get(location.code) || new Set();
      const impostor = gamePlayers.find((player) => player.role === "impostor");
      if (!impostor) throw new Error("The game has no assigned Impostor.");
      const report = visitors.has(impostor.id) ? "har varit här" : "har inte varit här";
      return `${HOUSE_PET_NAMES[location.code]} känner igen Impostorns spår: ${impostor.name} ${report}.`;
    },
  },
  {
    id: "detective-tripwires",
    icon: "tripwire",
    title: "Placera snubbeltrådar vid alla hus",
    description: "Få en hemlig signal nästa gång du besöker en plats efter att Impostorn har passerat ett hus.",
    roles: ["detective"],
    locations: ["all"],
    rarity: "normal",
    targetRequired: false,
    visibility: "private",
    isAvailable: (player) => !detectiveTripwireSystems.has(player.id),
    resolve: (player) => {
      detectiveTripwireSystems.set(player.id, {
        lastCheckedSequence: currentVisitRecord ? currentVisitRecord.sequence : 0,
        activatedSequence: null,
      });
      return "Dina snubbeltrådar är placerade vid alla hus. Nästa gång Impostorn trampar på en av dem får du veta det vid ditt nästa platsbesök.";
    },
  },
  {
    id: "check-house-camera",
    icon: "camera",
    title: "Granska övervakningskameran",
    description: "Se vilket förslag den senaste besökaren valde här, utan att få veta vem det var.",
    roles: ["all"],
    locations: ["8347", "2964"],
    rarity: "rare",
    experimental: true,
    targetRequired: false,
    visibility: "private",
    isAvailable: (_player, location) =>
      Boolean(getPreviousLocationVisitRecord(location)),
    resolve: (_player, location) => {
      const previousVisit = getPreviousLocationVisitRecord(location);
      if (!previousVisit || !previousVisit.propositions.length) {
        return "Kameran visar att den senaste besökaren inte valde något förslag här.";
      }
      const choices = previousVisit.propositions.join(", ");
      return `Kameran visar att den senaste besökaren valde: ${choices}. Vem besökaren var avslöjas inte.`;
    },
  },
  {
    id: "basement-discovery",
    icon: "stairs",
    title: "Besök källaren",
    description: "Ta chansen på ett slumpmässigt fynd. Det kan hjälpa dig – eller ställa till det.",
    roles: ["all"],
    locations: ["4821", "7153", "2964"],
    rarity: "normal",
    selectionWeight: 2,
    experimental: true,
    isChance: true,
    targetRequired: false,
    prototypeNote: "Vanliga utfall är dubbelt så sannolika som sällsynta. Dåliga utfall läses upp för de andra.",
    resolve: (player, location) => resolveBasementDiscovery(player, location),
  },
  {
    id: "town-square-footsteps",
    icon: "footsteps",
    title: "Följ fotspåren från Torget",
    description: "Ta reda på vilken plats Impostorn besökte först efter Torget.",
    roles: ["detective"],
    locations: ["3605"],
    rarity: "normal",
    targetRequired: false,
    visibility: "private",
    isAvailable: (player, location) =>
      getLocationsVisitedByPlayer(player.id).filter(
        (visitedLocation) => visitedLocation.code !== location.code,
      ).length >= 2,
    resolve: () => {
      recordLocationActivity(
        checkpointLocations.find(({ code }) => code === "3605"),
        "Fotspåren från Torget undersöktes.",
      );
      const reports = gamePlayers
        .filter((player) => player.role === "impostor")
        .map((player) => {
          const progress = impostorProgressByPlayerId.get(player.id);
          const firstLocation = progress
            ? checkpointLocations.find(
                (location) =>
                  location.code === progress.firstLocationAfterTownSquareCode,
              )
            : null;
          return firstLocation
            ? `${player.name}: mot ${formatLocationName(firstLocation)}`
            : `${player.name}: har ännu inte lämnat Torget`;
        });
      return `De första fotspåren från Torget leder: ${reports.join("; ")}.`;
    },
  },
  {
    id: "balcony-watch",
    icon: "binoculars",
    title: "Upp på balkongen!",
    description: "Missa nästa tärningsslag och håll utkik efter aktiviteter vid alla platser.",
    roles: ["all"],
    locations: ["4821", "7153", "2964", "8347"],
    rarity: "rare",
    experimental: true,
    targetRequired: false,
    resolve: (player) => {
      player.pendingBalconyReport = {
        afterEventId: nextLocationEventId,
      };
      return `Läs upp för de andra: ${player.name} går upp på balkongen, missar sitt nästa tärningsslag och får vid nästa tur se vilka aktiviteter som inträffat vid alla platser.`;
    },
  },
  {
    id: "mailbox-discovery",
    icon: "mailbox",
    title: "Något oväntat vid brevlådorna",
    description: "En överraskning vid brevlådorna kan hjälpa alla – eller stoppa posten en stund.",
    roles: ["all"],
    locations: ["9272"],
    rarity: "normal",
    isChance: true,
    targetRequired: false,
    chanceOutcomes: [
      { label: "Snöhög blockerar chatten", style: "storm" },
      { label: "Traktorn röjer vägarna", style: "double" },
    ],
    resolve: (player) => {
      if (Math.random() < 0.5) {
        mailboxSnowPileBlocksRemaining = Math.max(
          mailboxSnowPileBlocksRemaining,
          2,
        );
        recordLocationActivity(
          checkpointLocations.find(({ code }) => code === "9272"),
          "En snöhög blockerade detektivernas gruppchatt.",
        );
        return `Läs upp för de andra: En snöhög blockerar vägen till brevlådorna. De två nästa Detektiverna som kommer hit kan inte läsa eller skicka meddelanden i gruppchatten.`;
      }
      recordLocationActivity(
        checkpointLocations.find(({ code }) => code === "9272"),
        "Traktorn röjde vägarna.",
      );
      return `Läs upp för de andra: Traktorn kommer och röjer alla vägar! Alla spelare får gå dubbelt så många steg på sin nästa tur.`;
    },
  },
  {
    id: "sweep-player-to-forest",
    icon: "forest",
    title: "Svep bort en spelare till skogen",
    description: "Välj en annan spelare som sveps bort till skogen och får gå tillbaka därifrån med sina tärningsslag.",
    roles: ["all"],
    locations: ["all"],
    rarity: "rare",
    targetRequired: true,
    targetType: "player",
    targetTitle: "Vem sveps bort till skogen?",
    targetPrompt: "Välj en annan spelare",
    visibility: "public",
    resolve: (_player, _location, targetPlayer) => ({
      isPublic: true,
      effect: "forest",
      message: `Läs upp för de andra: ${targetPlayer.name} sveps bort till skogen i en snöstorm. Flytta spelpjäsen dit. Hen får gå tillbaka därifrån med sina vanliga tärningsslag.`,
    }),
  },
  {
    id: "santa-sleigh-ride",
    icon: "sleigh",
    title: "Ta en tur med tomtens släde",
    description: "Nästa tur kan du i stället för att slå tärningen åka med tomtens släde till valfri plats på spelplanen.",
    roles: ["all"],
    locations: ["all"],
    rarity: "rare",
    experimental: true,
    targetRequired: false,
    visibility: "public",
    resolve: (player) =>
      `Läs upp för de andra: ${player.name} får åka med tomtens släde nästa tur i stället för att slå tärningen. Hen väljer själv valfri plats på spelplanen.`,
  },
];

const propositionIconPaths = {
  clothing: '<path d="M12 22c1-8 5-13 12-13s11 5 12 13M9 22h30l-4 17H13L9 22Z" /><path d="M19 11 15 6l-7 5m21 0 4-5 7 5M24 13v13" />',
  outfit: '<circle cx="24" cy="10" r="6" /><path d="M12 44V32c0-7 5-12 12-12s12 5 12 12v12M16 28l-6 10m22-10 6 10M17 44V34m14 10V34M14 4h20" /><path d="M17 4c0-4 4-6 7-2 3-4 7-2 7 2" />',
  "burning-gift": '<path d="M7 19h34v23H7zM5 19h38v7H5zM24 19v23M24 19c-9 0-12-3-10-7 2-4 8-2 10 7Zm0 0c9 0 12-3 10-7-2-4-8-2-10 7Z" /><path d="M11 14c-3-4 2-6 1-10m23 10c4-5-1-7 1-11" />',
  swap: '<path d="M8 16h27l-6-6m11 22H13l6 6" /><path d="M35 10l6 6-6 6M13 26l-6 6 6 6" />',
  dice: '<rect x="7" y="7" width="34" height="34" rx="6" /><circle cx="16" cy="16" r="2" /><circle cx="32" cy="16" r="2" /><circle cx="24" cy="24" r="2" /><circle cx="16" cy="32" r="2" /><circle cx="32" cy="32" r="2" />',
  gift: '<rect x="7" y="18" width="34" height="25" rx="3" /><path d="M5 18h38v8H5zM24 18v25M24 18c-10 0-13-3-11-7 2-4 9-2 11 7Zm0 0c10 0 13-3 11-7-2-4-9-2-11 7Z" />',
  footsteps: '<ellipse cx="17" cy="14" rx="5" ry="8" transform="rotate(-25 17 14)" /><ellipse cx="31" cy="34" rx="5" ry="8" transform="rotate(-25 31 34)" /><circle cx="9" cy="8" r="2" /><circle cx="26" cy="27" r="2" />',
  spyglass: '<circle cx="19" cy="18" r="11" /><path d="m27 27 13 13" />',
  coin: '<circle cx="24" cy="24" r="17" /><path d="M29 17c-2-3-10-3-11 2-1 6 12 3 12 10 0 6-9 7-13 3M24 11v26" />',
  speech: '<path d="M7 10h34v23H22l-10 8v-8H7z" /><path d="M15 20h18M15 26h12" />',
  "blocked-message": '<path d="M6 9h36v25H22l-9 7v-7H6z" /><path d="m15 15 18 14m0-14L15 29" />',
  cards: '<rect x="7" y="11" width="24" height="31" rx="3" transform="rotate(-9 7 11)" /><rect x="19" y="7" width="22" height="31" rx="3" transform="rotate(8 19 7)" />',
  trap: '<path d="M8 37h32M12 35l4-16h16l4 16M16 19l8-10 8 10M24 9v10" /><path d="M20 27h8" />',
  poison: '<path d="M19 7h10M21 7v10l-9 17a5 5 0 0 0 4 7h16a5 5 0 0 0 4-7l-9-17V7" /><path d="M16 30h16M21 24h6" />',
  potion: '<path d="M19 7h10M21 7v12L11 35a4 4 0 0 0 4 6h18a4 4 0 0 0 4-6L27 19V7" /><path d="M16 31h16" /><path d="m21 26 3-3 3 3" />',
  snowstorm: '<path d="M24 5v38M7.5 14.5l33 19M7.5 33.5l33-19M19 10l5 5 5-5M19 38l5-5 5 5M9 20l7-1-2-7M39 28l-7 1 2 7M14 37l2-7-7 1M34 11l-2 7 7-1" />',
  weather: '<path d="M13 28a9 9 0 0 1 2-18 12 12 0 0 1 22 5 7 7 0 0 1-1 13H13Z" /><path d="m17 35-2 4m12-4-2 4m12-4-2 4" />',
  mask: '<path d="M7 13c11-6 23-6 34 0v15c-5 8-11 12-17 14-6-2-12-6-17-14V13Z" /><path d="M13 24c4-5 8-5 12 0 4-5 8-5 12 0M18 32h12" />',
  paw: '<ellipse cx="24" cy="31" rx="11" ry="8" /><circle cx="11" cy="18" r="4" /><circle cx="20" cy="12" r="4" /><circle cx="29" cy="12" r="4" /><circle cx="37" cy="18" r="4" />',
  tripwire: '<path d="M8 38 24 10l16 28M8 38h32M14 28h20" /><path d="M20 20h8M17 27l-4 4m22-4 4 4" />',
  camera: '<path d="M6 15h9l4-5h10l4 5h9v25H6z" /><circle cx="24" cy="27" r="8" /><circle cx="24" cy="27" r="3" />',
  stairs: '<path d="M8 40h8v-8h8v-8h8v-8h8V8" /><path d="M8 8v32h32" />',
  binoculars: '<path d="M12 18h8v22h-8a6 6 0 0 1-6-6v-8a8 8 0 0 1 6-8Zm24 0h-8v22h8a6 6 0 0 0 6-6v-8a8 8 0 0 0-6-8ZM20 24h8M16 18v-6h16v6" />',
  mailbox: '<path d="M8 40V18a9 9 0 0 1 18 0v22M26 40V14h14v26M6 40h36M12 22h9M30 20h6" />',
  forest: '<path d="m24 5-12 17h7L9 35h12v8h6v-8h12L29 22h7L24 5Z" /><path d="M5 43h38" />',
  sleigh: '<path d="M8 31h32l-4 7H14l-6-7Zm6-9h19l7 9M18 22l-4-9h9l4 9M5 42h30a8 8 0 0 0 8-8" /><path d="M27 8h.1M35 14h.1" />',
};

function showScreen(screen) {
  const isLocationScreen = screen === locationScreen;

  homeScreen.hidden = isLocationScreen;
  setupScreen.hidden = screen !== setupScreen;
  roleRevealScreen.hidden = screen !== roleRevealScreen;
  locationScreen.hidden = !isLocationScreen;

  if (!isLocationScreen) {
    activeHomeScreen = screen;
  }
}

function updateLocationUrl(locationCode) {
  const pageUrl = new URL(window.location.href);

  if (locationCode) {
    pageUrl.searchParams.set("location", locationCode);
  } else {
    pageUrl.searchParams.delete("location");
  }

  window.history.replaceState(null, "", pageUrl);
}

function showSaveStateWarning(message) {
  saveStateWarning.textContent = message;
  saveStateWarning.hidden = false;
  persistenceErrorShown = true;
}

function serializeGameStateValue(_key, value) {
  if (value instanceof Map) {
    return { $savedGameType: "Map", entries: [...value.entries()] };
  }
  if (value instanceof Set) {
    return { $savedGameType: "Set", values: [...value.values()] };
  }
  return value;
}

function reviveGameStateValue(_key, value) {
  if (!value || typeof value !== "object") return value;
  if (value.$savedGameType === "Map" && Array.isArray(value.entries)) {
    return new Map(value.entries);
  }
  if (value.$savedGameType === "Set" && Array.isArray(value.values)) {
    return new Set(value.values);
  }
  return value;
}

function getSavedGameSnapshot() {
  const screen = !locationScreen.hidden
    ? "location"
    : !roleRevealScreen.hidden
      ? "roles"
      : "setup";
  const result = resultDialog.open
    ? {
        message: propositionResult.textContent,
        title: resultDialogTitle.textContent,
        isPublic: resultVisibility.dataset.visibility !== "private",
        requiresGiftReveal: resultGiftRequiresOpening,
        effect: resultDialog.dataset.effect || "",
      }
    : null;

  return {
    version: SAVED_GAME_VERSION,
    savedAt: Date.now(),
    ui: {
      screen,
      homeScreen: activeHomeScreen.id,
      roleStep: !handoffView.hidden
        ? "handoff"
        : !roleView.hidden
          ? "role"
          : "ready",
      locationMode:
        activePlayer && locationPlayerForm.hidden ? "active" : "selection",
      result,
      chancePropositionId: pendingChancePropositionId,
      outfitRevealPlayerId: pendingOutfitRevealPlayerId,
      targetPropositionId: currentTargetProposition?.id || "",
      targetMode,
      targetStepOpen: !propositionTargetStep.hidden,
      messageFormOpen: !propositionMessageForm.hidden,
      messageInput: propositionMessageInput.value,
      propositionViewOpen: !propositionView.hidden,
      accusationFormOpen: !detectiveAccusationForm.hidden,
      accusationTargetId: accusationTargetPlayerSelect.value,
      locationGiftOpen: locationGiftDialog.open,
      fakeDeathOpen: fakeDeathDialog.open,
    },
    state: {
      nextPlayerNumber,
      gamePlayers,
      experimentalMode,
      currentRevealIndex,
      roleGiftPool,
      startingPlayerName,
      startingPlayerId,
      activePlayerId: activePlayer?.id || "",
      currentLocationCode: currentLocation?.code || "",
      isPlayerRoleVisible,
      returnToPlayerSelectionAfterReadAloud,
      hasUsedProposition,
      propositionsAllowedThisVisit,
      usedPropositionsThisVisit,
      usedPropositionIds,
      previouslyUsedPropositions,
      propositionShuffleBags,
      currentVisitBlocked,
      currentVisitEffectsResolved,
      currentOfferPlayerId,
      currentOfferLocationCode,
      currentPropositionOfferIds:
        currentPropositionOffers?.map((proposition) => proposition.id) || null,
      mailboxMagnifyingGlassReady,
      mailboxMagnifyingGlassClaimed,
      detectiveMailboxMessages,
      mailboxChatSabotagePending,
      mailboxChatDisabledForCurrentVisit,
      gameEnded,
      gameEndMessage,
      detectiveIdentityPendingReveal,
      pendingAccusation,
      pendingFakeDeath: pendingFakeDeath
        ? {
            playerId: pendingFakeDeath.playerId,
            locationCode: pendingFakeDeath.locationCode,
            propositionId: pendingFakeDeath.proposition.id,
          }
        : null,
      suspicionsByTargetId,
      visitHistory,
      locationVisitHistory,
      currentVisitRecord,
      totalConfirmedLocationVisits,
      impostorProgressByPlayerId,
      claimedMagnifyingGlassSources,
      magnifyingGlassClaimsByHouse,
      magnifyingGlassCardSeenByPlayer,
      impostorFootstepEvents,
      detectiveTripwireSystems,
      detectiveFootstepWarnings,
      locationEventLog,
      nextLocationEventId,
      activeTraps,
      activeSnowstorms,
      activePoisonBottles,
      pendingCluePresents,
      pendingCursedPresents,
      clothingCluesByLocation,
      nextClueGiftBurned,
      pendingClueToCollect,
      impostorNextVisitMessage,
      currentVisitPoisonLocationCode,
      mailboxSnowPileBlocksRemaining,
      mailboxChatBlockedMessage,
      randomStartingPlayer: randomStartingPlayerToggle.checked,
    },
  };
}

function validateSavedGameSnapshot(snapshot) {
  if (
    !snapshot ||
    snapshot.version !== SAVED_GAME_VERSION ||
    !snapshot.state ||
    !snapshot.ui ||
    !Array.isArray(snapshot.state.gamePlayers)
  ) {
    throw new Error("The saved game has an unsupported format.");
  }

  const { gamePlayers: players } = snapshot.state;
  if (
    players.length < MIN_PLAYER_COUNT ||
    players.length > MAX_PLAYER_COUNT ||
    players.some(
      (player) =>
        !player ||
        typeof player.id !== "string" ||
        typeof player.name !== "string" ||
        !PLAYER_COLORS.some((color) => color.id === player.color) ||
        !["impostor", "detective", "neighbour"].includes(player.role) ||
        !Array.isArray(player.clothingClues) ||
        !(player.knownClothingClueIds instanceof Set),
    ) ||
    new Set(players.map((player) => player.id)).size !== players.length
  ) {
    throw new Error("The saved game contains invalid player data.");
  }
  if (
    snapshot.state.activePlayerId &&
    !players.some((player) => player.id === snapshot.state.activePlayerId)
  ) {
    throw new Error("The saved game references an unknown active player.");
  }

  const mapKeys = [
    "propositionShuffleBags",
    "suspicionsByTargetId",
    "visitHistory",
    "locationVisitHistory",
    "impostorProgressByPlayerId",
    "magnifyingGlassClaimsByHouse",
    "detectiveTripwireSystems",
    "detectiveFootstepWarnings",
    "activeTraps",
    "activeSnowstorms",
    "pendingCluePresents",
    "pendingCursedPresents",
    "clothingCluesByLocation",
  ];
  if (mapKeys.some((key) => !(snapshot.state[key] instanceof Map))) {
    throw new Error("The saved game is missing required game data.");
  }

  const setKeys = [
    "usedPropositionIds",
    "previouslyUsedPropositions",
    "claimedMagnifyingGlassSources",
    "magnifyingGlassCardSeenByPlayer",
    "activePoisonBottles",
  ];
  if (setKeys.some((key) => !(snapshot.state[key] instanceof Set))) {
    throw new Error("The saved game is missing required game data.");
  }
}

function readSavedGame() {
  let serialized;
  try {
    serialized = window.localStorage.getItem(SAVED_GAME_KEY);
  } catch (error) {
    console.error("Could not read the saved game from this browser.", error);
    showSaveStateWarning(
      "Det sparade spelet kunde inte läsas i den här webbläsaren.",
    );
    return null;
  }

  if (!serialized) return null;

  try {
    const snapshot = JSON.parse(serialized, reviveGameStateValue);
    validateSavedGameSnapshot(snapshot);
    lastSavedGameSnapshot = serialized;
    return snapshot;
  } catch (error) {
    console.error("The saved game could not be restored.", error);
    try {
      window.localStorage.removeItem(SAVED_GAME_KEY);
    } catch (removeError) {
      console.error("Could not remove the invalid saved game.", removeError);
    }
    showSaveStateWarning(
      "Det sparade spelet kunde inte återställas. Starta ett nytt spel.",
    );
    return null;
  }
}

function saveGameState() {
  if (!gamePlayers.length) {
    try {
      window.localStorage.removeItem(SAVED_GAME_KEY);
      lastSavedGameSnapshot = "";
      return;
    } catch (error) {
      console.error("Could not clear the saved game from this browser.", error);
      showSaveStateWarning("Det gamla spelet kunde inte tas bort från webbläsaren.");
      return;
    }
  }

  let serialized;
  try {
    serialized = JSON.stringify(getSavedGameSnapshot(), serializeGameStateValue);
    if (serialized === lastSavedGameSnapshot) return;
    window.localStorage.setItem(SAVED_GAME_KEY, serialized);
    lastSavedGameSnapshot = serialized;
    persistenceErrorShown = false;
    saveStateWarning.hidden = true;
    saveStateWarning.textContent = "";
  } catch (error) {
    console.error("Could not save the game in this browser.", error);
    if (!persistenceErrorShown) {
      showSaveStateWarning(
        "Spelet kunde inte sparas på den här enheten. Lämna inte sidan innan problemet är löst.",
      );
    }
  }
}

function scheduleGameStateSave() {
  if (saveGameTimer !== null) window.clearTimeout(saveGameTimer);
  saveGameTimer = window.setTimeout(() => {
    saveGameTimer = null;
    saveGameState();
  }, 0);
}

function restoreSavedGameState(snapshot, locationCode, activePlayerId) {
  const state = snapshot.state;
  nextPlayerNumber = state.nextPlayerNumber;
  gamePlayers = state.gamePlayers;
  experimentalMode = state.experimentalMode;
  currentRevealIndex = state.currentRevealIndex;
  roleGiftPool = state.roleGiftPool;
  startingPlayerName = state.startingPlayerName;
  startingPlayerId = state.startingPlayerId;
  activePlayer = gamePlayers.find((player) => player.id === activePlayerId) || null;
  currentLocation =
    checkpointLocations.find((location) => location.code === locationCode) || null;
  isPlayerRoleVisible = state.isPlayerRoleVisible;
  returnToPlayerSelectionAfterReadAloud = state.returnToPlayerSelectionAfterReadAloud;
  hasUsedProposition = state.hasUsedProposition;
  propositionsAllowedThisVisit = state.propositionsAllowedThisVisit;
  usedPropositionsThisVisit = state.usedPropositionsThisVisit;
  usedPropositionIds.clear();
  state.usedPropositionIds.forEach((id) => usedPropositionIds.add(id));
  previouslyUsedPropositions.clear();
  state.previouslyUsedPropositions.forEach((key) => previouslyUsedPropositions.add(key));
  propositionShuffleBags.clear();
  state.propositionShuffleBags.forEach((bag, key) =>
    propositionShuffleBags.set(key, bag),
  );
  currentVisitBlocked = state.currentVisitBlocked;
  currentVisitEffectsResolved = state.currentVisitEffectsResolved;
  currentOfferPlayerId = state.currentOfferPlayerId;
  currentOfferLocationCode = state.currentOfferLocationCode;
  currentPropositionOffers = Array.isArray(state.currentPropositionOfferIds)
    ? state.currentPropositionOfferIds
        .map((id) => propositionLibrary.find((proposition) => proposition.id === id))
        .filter(Boolean)
    : null;
  currentTargetProposition = snapshot.ui.targetPropositionId
    ? propositionLibrary.find(
        (proposition) => proposition.id === snapshot.ui.targetPropositionId,
      ) || null
    : null;
  targetMode = snapshot.ui.targetMode || "";
  mailboxMagnifyingGlassReady = state.mailboxMagnifyingGlassReady;
  mailboxMagnifyingGlassClaimed = state.mailboxMagnifyingGlassClaimed;
  detectiveMailboxMessages.splice(0, detectiveMailboxMessages.length, ...state.detectiveMailboxMessages);
  mailboxChatSabotagePending = state.mailboxChatSabotagePending;
  mailboxChatDisabledForCurrentVisit = state.mailboxChatDisabledForCurrentVisit;
  gameEnded = state.gameEnded;
  gameEndMessage = state.gameEndMessage;
  detectiveIdentityPendingReveal = state.detectiveIdentityPendingReveal;
  pendingAccusation = state.pendingAccusation;
  pendingFakeDeath = state.pendingFakeDeath
    ? {
        playerId: state.pendingFakeDeath.playerId,
        locationCode: state.pendingFakeDeath.locationCode,
        proposition: propositionLibrary.find(
          (proposition) =>
            proposition.id === state.pendingFakeDeath.propositionId,
        ),
      }
    : null;
  suspicionsByTargetId.clear();
  state.suspicionsByTargetId.forEach((voters, id) =>
    suspicionsByTargetId.set(id, voters),
  );
  visitHistory.clear();
  state.visitHistory.forEach((visitors, code) => visitHistory.set(code, visitors));
  locationVisitHistory.clear();
  state.locationVisitHistory.forEach((visits, code) =>
    locationVisitHistory.set(code, visits),
  );
  currentVisitRecord = state.currentVisitRecord;
  totalConfirmedLocationVisits = state.totalConfirmedLocationVisits;
  impostorProgressByPlayerId.clear();
  state.impostorProgressByPlayerId.forEach((progress, id) =>
    impostorProgressByPlayerId.set(id, progress),
  );
  claimedMagnifyingGlassSources.clear();
  state.claimedMagnifyingGlassSources.forEach((source) =>
    claimedMagnifyingGlassSources.add(source),
  );
  magnifyingGlassClaimsByHouse.clear();
  state.magnifyingGlassClaimsByHouse.forEach((claimants, code) =>
    magnifyingGlassClaimsByHouse.set(code, claimants),
  );
  magnifyingGlassCardSeenByPlayer.clear();
  state.magnifyingGlassCardSeenByPlayer.forEach((key) =>
    magnifyingGlassCardSeenByPlayer.add(key),
  );
  impostorFootstepEvents.splice(0, impostorFootstepEvents.length, ...state.impostorFootstepEvents);
  detectiveTripwireSystems.clear();
  state.detectiveTripwireSystems.forEach((system, id) =>
    detectiveTripwireSystems.set(id, system),
  );
  detectiveFootstepWarnings.clear();
  state.detectiveFootstepWarnings.forEach((warnings, code) =>
    detectiveFootstepWarnings.set(code, warnings),
  );
  locationEventLog.splice(0, locationEventLog.length, ...state.locationEventLog);
  nextLocationEventId = state.nextLocationEventId;
  activeTraps.clear();
  state.activeTraps.forEach((traps, code) => activeTraps.set(code, traps));
  activeSnowstorms.clear();
  state.activeSnowstorms.forEach((count, code) => activeSnowstorms.set(code, count));
  activePoisonBottles.clear();
  state.activePoisonBottles.forEach((code) => activePoisonBottles.add(code));
  pendingCluePresents.clear();
  state.pendingCluePresents.forEach((gift, code) => pendingCluePresents.set(code, gift));
  pendingCursedPresents.clear();
  state.pendingCursedPresents.forEach((gift, code) =>
    pendingCursedPresents.set(code, gift),
  );
  clothingCluesByLocation.clear();
  state.clothingCluesByLocation.forEach((clue, code) =>
    clothingCluesByLocation.set(code, clue),
  );
  nextClueGiftBurned = state.nextClueGiftBurned;
  pendingClueToCollect = state.pendingClueToCollect;
  impostorNextVisitMessage = state.impostorNextVisitMessage;
  currentVisitPoisonLocationCode = state.currentVisitPoisonLocationCode;
  mailboxSnowPileBlocksRemaining = state.mailboxSnowPileBlocksRemaining;
  mailboxChatBlockedMessage = state.mailboxChatBlockedMessage;
  randomStartingPlayerToggle.checked = state.randomStartingPlayer;
  experimentalModeToggle.checked = experimentalMode;
  activeHomeScreen =
    snapshot.ui.homeScreen === roleRevealScreen.id ? roleRevealScreen : setupScreen;

  if (pendingFakeDeath && !pendingFakeDeath.proposition) {
    throw new Error("The saved game references an unknown proposition.");
  }
}

function restorePlayerSetup(snapshot) {
  const players = snapshot.state.gamePlayers;
  while (getPlayerRows().length > players.length) {
    const rows = getPlayerRows();
    rows[rows.length - 1].remove();
  }
  while (getPlayerRows().length < players.length) addPlayerRow();
  getPlayerRows().forEach((row, index) => {
    row.querySelector("input").value = players[index].name;
    row.dataset.playerColor = players[index].color;
  });
  refreshPlayerRows();
  updateStartingPlayerMode();
  firstPlayerSelect.value = snapshot.state.startingPlayerId;
}

function restoreSavedGameInterface(snapshot, initialLocationCode) {
  const requestedLocation = checkpointLocations.find(
    ({ code }) => code === initialLocationCode,
  );
  if (snapshot.ui.screen === "roles" && !requestedLocation) {
    showScreen(roleRevealScreen);
    if (snapshot.ui.roleStep === "handoff") {
      showHandoff();
    } else if (snapshot.ui.roleStep === "role") {
      revealCurrentRole();
    } else {
      showGameReady();
    }
    return;
  }

  if (snapshot.ui.screen !== "location" && !requestedLocation) {
    showScreen(activeHomeScreen);
    return;
  }

  const savedLocationCode = snapshot.state.currentLocationCode;
  const hasSavedPendingAccusation = Boolean(snapshot.state.pendingAccusation);
  const targetLocationCode =
    (hasSavedPendingAccusation && savedLocationCode) ||
    requestedLocation?.code ||
    savedLocationCode ||
    checkpointLocations[0].code;
  const resumeActiveVisit =
    targetLocationCode === savedLocationCode &&
    snapshot.ui.locationMode === "active" &&
    Boolean(snapshot.state.activePlayerId);
  const savedPendingAccusation = snapshot.state.pendingAccusation;
  snapshot.state.pendingAccusation = null;
  pendingAccusation = null;
  showLocation(targetLocationCode, false);
  restoreSavedGameState(
    snapshot,
    targetLocationCode,
    resumeActiveVisit ? snapshot.state.activePlayerId : "",
  );
  snapshot.state.pendingAccusation = savedPendingAccusation;
  pendingAccusation = savedPendingAccusation;
  updateLocationUrl(targetLocationCode);

  if (!resumeActiveVisit) {
    prepareLocationPlayerSelection();
    scheduleGameStateSave();
    return;
  }

  const returnToSelectionAfterResult = returnToPlayerSelectionAfterReadAloud;
  returnToPlayerSelectionAfterReadAloud = false;
  isPlayerRoleVisible = false;
  restoreActivePlayerPanel(
    snapshot.ui.propositionViewOpen || snapshot.ui.targetStepOpen,
  );
  returnToPlayerSelectionAfterReadAloud = returnToSelectionAfterResult;
  restoreSavedLocationInteraction(snapshot);
}

function restoreSavedLocationInteraction(snapshot) {
  const ui = snapshot.ui;
  if (ui.chancePropositionId) {
    pendingChancePropositionId = ui.chancePropositionId;
    const proposition = propositionLibrary.find(
      (item) => item.id === ui.chancePropositionId,
    );
    if (!proposition) throw new Error("The saved game references an unknown proposition.");
    showChanceSuspense(proposition);
    return;
  }

  if (ui.result) {
    const result = ui.result;
    returnToPlayerSelectionAfterReadAloud =
      snapshot.state.returnToPlayerSelectionAfterReadAloud;
    if (pendingClueToCollect) {
      showClueCollectionResult(
        pendingClueToCollect.clue,
        result.message,
        result.title,
        closePropositionResult,
        result.effect,
      );
    } else {
      showPropositionResult(
        result.message,
        result.isPublic,
        result.title,
        () => {
          if (hasPendingLocationEffects()) {
            resolveCurrentLocationEffects();
          } else {
            restoreActivePlayerPanel();
          }
        },
        result.requiresGiftReveal,
        result.effect,
      );
      if (ui.outfitRevealPlayerId) {
        renderSavedOutfitReveal(ui.outfitRevealPlayerId);
      }
    }
    if (pendingAccusation) accusationReadButton.hidden = false;
    return;
  }

  if (ui.locationGiftOpen && activePlayer && currentLocation) {
    const gift = getPendingLocationGift(activePlayer, currentLocation);
    if (gift) showLocationGiftOffer(gift);
    return;
  }

  if (pendingFakeDeath && ui.fakeDeathOpen) {
    fakeDeathDialog.showModal();
    confirmFakeDeathButton.focus();
    return;
  }

  if (ui.targetStepOpen && currentTargetProposition) {
    showTargetChoices(currentTargetProposition);
    if (ui.messageFormOpen) {
      propositionMessageInput.value = ui.messageInput;
    }
    return;
  }

  if (ui.accusationFormOpen && activePlayer?.role === "detective") {
    detectiveAccusation.hidden = false;
    beginDetectiveAccusationButton.hidden = true;
    detectiveAccusationForm.hidden = false;
    accusationTargetPlayerSelect.value = ui.accusationTargetId;
    showPropositionsButton.hidden = true;
    changePlayerButton.hidden = true;
    return;
  }

  if (ui.propositionViewOpen) showPropositionChoices();
}

function getLocationsVisitedByPlayer(playerId) {
  return checkpointLocations.filter((location) => {
    const visitors = visitHistory.get(location.code);
    return visitors && visitors.has(playerId);
  });
}

function recordLocationVisit(player, location) {
  if (!player || !location) return {};

  totalConfirmedLocationVisits += 1;
  const visitRecord = {
    sequence: totalConfirmedLocationVisits,
    playerId: player.id,
    propositions: [],
  };
  currentVisitRecord = visitRecord;
  recordLocationActivity(location, `${player.name} besökte platsen.`);
  const visits = locationVisitHistory.get(location.code) || [];
  visits.push(visitRecord);
  locationVisitHistory.set(location.code, visits);

  if (location.code !== "9272") {
    player.canPostMailboxChat = true;
  }
  let visitors = visitHistory.get(location.code);
  if (!visitors) {
    visitors = new Set();
    visitHistory.set(location.code, visitors);
  }
  visitors.add(player.id);

  let tripwireNotice = "";
  let detectiveFootstepNotice = "";
  if (player.role === "impostor") {
    const progress = impostorProgressByPlayerId.get(player.id);
    if (progress) {
      progress.confirmedVisitCount += 1;
      if (!progress.firstLocationAfterTownSquareCode && location.code !== "3605") {
        progress.firstLocationAfterTownSquareCode = location.code;
      }
      if (progress.requiredRepeatLocationCode === location.code) {
        progress.requiredRepeatLocationComplete = true;
      }
      if (!progress.visitedLocations.has(location.code)) {
        progress.visitedLocations.add(location.code);
        progress.visitOrder.push(location.code);
      }
    }
    recordImpostorFootstep(player, location, "real", Date.now(), visitRecord.sequence);
    if (isHouseLocation(location)) {
      detectiveTripwireSystems.forEach((system) => {
        if (system.activatedSequence === null) {
          system.activatedSequence = visitRecord.sequence;
          recordLocationActivity(location, "En dold Detektivsnubbeltråd utlöstes.");
        }
      });
    }
  }

  if (player.role === "detective") {
    const system = detectiveTripwireSystems.get(player.id);
    if (
      system &&
      system.activatedSequence !== null &&
      system.activatedSequence > system.lastCheckedSequence
    ) {
      detectiveTripwireSystems.delete(player.id);
      tripwireNotice =
        "En av dina snubbeltrådar har aktiverats sedan ditt senaste platsbesök. En Impostor har besökt ett hus, men du vet inte vilket.";
    } else if (system) {
      system.lastCheckedSequence = visitRecord.sequence;
    }
  }

  detectiveFootstepNotice = resolveDetectiveFootstepWarnings(player, location);

  if (player.role === "impostor" && isHouseLocation(location)) {
    expireTrapsAfterOtherHouseVisits(activeTraps, location);
  }

  return { tripwireNotice, detectiveFootstepNotice };
}

function resolveDetectiveFootstepWarnings(player, location) {
  const warnings = detectiveFootstepWarnings.get(location.code);
  if (!warnings || !warnings.length) return "";

  const remainingWarnings = [];
  let detectedNotice = "";
  warnings.forEach((warning) => {
    if (warning.detectiveId === player.id) {
      remainingWarnings.push(warning);
      return;
    }

    if (player.role === "impostor") {
      detectedNotice = `Du hittar färska Detektivfotspår vid ${formatLocationName(location)}.`;
      recordLocationActivity(location, "Färska Detektivfotspår upptäcktes.");
      return;
    }

    warning.visitorIds.add(player.id);
    if (warning.visitorIds.size < 3) remainingWarnings.push(warning);
  });

  if (remainingWarnings.length) {
    detectiveFootstepWarnings.set(location.code, remainingWarnings);
  } else {
    detectiveFootstepWarnings.delete(location.code);
  }

  return detectedNotice;
}

function clearDetectiveTracking(player) {
  detectiveTripwireSystems.delete(player.id);
  detectiveFootstepWarnings.forEach((warnings, locationCode) => {
    const remainingWarnings = warnings.filter(
      (warning) => warning.detectiveId !== player.id,
    );
    if (remainingWarnings.length) {
      detectiveFootstepWarnings.set(locationCode, remainingWarnings);
    } else {
      detectiveFootstepWarnings.delete(locationCode);
    }
  });
  clearClothingCollection(player);
}

function clearClothingCollection(player) {
  if (!player) return;
  player.clothingClues = [];
  player.knownClothingClueIds.clear();
  if (activePlayer && activePlayer.id === player.id) renderDetectiveCollection();
}

function addClothingClue(player, clue) {
  if (!player || player.role !== "detective" || !clue) return false;
  if (player.clothingClues.some((knownClue) => knownClue.id === clue.id)) {
    return false;
  }
  player.clothingClues.push({ ...clue });
  player.knownClothingClueIds.add(clue.id);
  if (activePlayer && activePlayer.id === player.id) renderDetectiveCollection();
  return true;
}

function createCollectionClueElement(clue) {
  const item = document.createElement("li");
  item.className = "collection-clue";
  item.dataset.clueId = clue.id;
  item.append(
    createClothingIcon(clue.clothingTypeId, clue.colorId, "collection-clue-icon"),
  );
  const text = document.createElement("span");
  text.className = "collection-clue-text";
  text.textContent = clue.text;
  item.append(text);
  return item;
}

function renderDetectiveCollection() {
  const isDetective = Boolean(
    activePlayer &&
      activePlayer.role === "detective" &&
      isPlayerRoleVisible,
  );
  detectiveCollection.hidden = !isDetective;
  if (!isDetective) {
    detectiveCollectionList.replaceChildren();
    return;
  }

  detectiveCollectionList.replaceChildren();
  const knownCluesByType = new Map(
    activePlayer.clothingClues.map((clue) => [clue.clothingTypeId, clue]),
  );
  CLOTHING_TYPES.forEach((type) => {
    const clue = knownCluesByType.get(type.id);
    if (clue) {
      detectiveCollectionList.append(createCollectionClueElement(clue));
      return;
    }

    const item = document.createElement("li");
    item.className = "collection-clue collection-clue-unknown";
    item.append(
      createClothingIcon(
        type.id,
        CLOTHING_COLORS[0].id,
        "collection-clue-icon",
      ),
    );
    const text = document.createElement("span");
    text.className = "collection-clue-text";
    text.textContent = `Okänt klädspår: ${type.label}`;
    item.append(text);
    detectiveCollectionList.append(item);
  });
  detectiveCollectionEmpty.hidden = activePlayer.clothingClues.length > 0;
  if (!activePlayer.clothingClues.length) {
    detectiveCollectionEmpty.textContent =
      "Mörka plagg visar vilka klädspår du ännu inte har hittat.";
  }
}

function expireTrapsAfterOtherHouseVisits(traps, location) {
  traps.forEach((visitedHouses, trapLocationCode) => {
    if (trapLocationCode !== location.code) {
      visitedHouses.add(location.code);
    }
    if (visitedHouses.size >= 2) {
      traps.delete(trapLocationCode);
    }
  });
}

function recordImpostorKill(player, cause) {
  const deathMessage =
    cause === "poison"
      ? `${player.name} har dött av förgiftningen.`
      : cause === "cursed-present"
        ? `En present utlöstes och ${player.name} har dött.`
        : `En fälla utlöstes och ${player.name} har dött.`;

  if (player.role === "impostor") {
    gameEnded = true;
    gameEndMessage = `${deathMessage} Detektiverna och grannarna vinner.`;
    return `Läs upp för de andra: ${gameEndMessage}`;
  }

  if (player.role === "detective") clearClothingCollection(player);
  if (player.magnifyingGlassCount > 0) {
    player.magnifyingGlassCount -= 1;
    if (player.magnifyingGlassCount === 0) {
      player.role = "neighbour";
      clearDetectiveTracking(player);
      return `Läs upp för de andra: ${deathMessage} Hen förlorar sitt förstoringsglas och blir återigen en vanlig granne. Flytta spelpjäsen till Torget.`;
    }

    return `Läs upp för de andra: ${deathMessage} Hen förlorar ett förstoringsglas men har kvar ett och är fortfarande Detektiv. Flytta spelpjäsen till Torget.`;
  }

  return `Läs upp för de andra: ${deathMessage} Flytta spelpjäsen till Torget.`;
}

function triggerImpostorTrap(player, location) {
  if (
    !player ||
    player.role === "impostor" ||
    !location ||
    !activeTraps.has(location.code)
  ) {
    return null;
  }

  recordLocationActivity(location, "En fälla utlöstes.");
  if (Math.random() < 0.75) {
    activeTraps.delete(location.code);
    return {
      hit: true,
      message: recordImpostorKill(player, "trap"),
    };
  }

  return {
    hit: false,
  };
}

function recordImpostorFootstep(
  player,
  location,
  source,
  timestamp,
  visitSequence = null,
) {
  if (!player || player.role !== "impostor" || !location) return;

  impostorFootstepEvents.push({
    playerId: player.id,
    locationCode: location.code,
    source,
    timestamp,
    visitSequence,
  });
}

function isHouseLocation(location) {
  return ["4821", "7153", "2964", "8347"].includes(location.code);
}

function recordLocationActivity(location, message) {
  if (
    !location ||
    !checkpointLocations.some(({ code }) => code === location.code)
  ) {
    return;
  }
  nextLocationEventId += 1;
  locationEventLog.push({
    id: nextLocationEventId,
    locationCode: location.code,
    message,
  });
}

function getBalconyObservationReport(afterEventId) {
  const locationReports = checkpointLocations
    .map((location) => {
      const events = locationEventLog
        .filter(
          (entry) =>
            entry.id > afterEventId && entry.locationCode === location.code,
        )
        .map((entry) => entry.message);
      return `${formatLocationName(location)}: ${
        events.length ? events.join(" ") : "Inga händelser."
      }`;
    });
  return `Aktiviteter vid alla platser sedan du gick upp på balkongen:\n${locationReports.join("\n")}\n\nDu har nu fått din balkongrapport.`;
}

function getPreviousLocationVisitRecord(location) {
  if (!location) return null;
  const visits = locationVisitHistory.get(location.code) || [];
  return [...visits].reverse().find((visit) => visit !== currentVisitRecord) || null;
}

function getImpostorHouseVisitResults(location) {
  const visitors = visitHistory.get(location.code) || new Set();
  const impostor = gamePlayers.find((player) => player.role === "impostor");
  if (!impostor) throw new Error("The game has no assigned Impostor.");
  return `${impostor.name}: ${visitors.has(impostor.id) ? "har varit här" : "har inte varit här"}`;
}

function chooseWeightedOutcome(outcomes) {
  const totalWeight = outcomes.reduce(
    (total, outcome) => total + (outcome.rarity === "rare" ? 0.5 : 1),
    0,
  );
  let choice = Math.random() * totalWeight;

  for (const outcome of outcomes) {
    choice -= outcome.rarity === "rare" ? 0.5 : 1;
    if (choice < 0) return outcome;
  }

  return outcomes[outcomes.length - 1];
}

function resolveBasementDiscovery(player, location) {
  const impostor = gamePlayers.find((candidate) => candidate.role === "impostor");
  if (!impostor) throw new Error("The game has no assigned Impostor.");
  const impostorProgress = impostorProgressByPlayerId.get(impostor.id);
  const unvisitedImpostorLocations = checkpointLocations.filter(
    (candidate) =>
      impostorProgress && !impostorProgress.visitedLocations.has(candidate.code),
  );
  const outcomes = [
    {
      rarity: "rare",
      resolve: () => ({
        isPublic: false,
        message: `Fyndet visar Impostorns spår här: ${getImpostorHouseVisitResults(location)}.`,
      }),
    },
    ...(unvisitedImpostorLocations.length
      ? [
          {
            resolve: () => {
              const unvisitedLocation =
                unvisitedImpostorLocations[
                  Math.floor(Math.random() * unvisitedImpostorLocations.length)
                ];
              return {
                isPublic: false,
                message: `Du hittar en ledtråd: Impostorn har ännu inte besökt ${formatLocationName(unvisitedLocation)}.`,
              };
            },
          },
        ]
      : []),
    ...(player.role === "impostor"
      ? [
          ...(player.poisonBottleCount === 0
            ? [
                {
                  resolve: () => {
                    player.poisonBottleCount = 1;
                    return {
                      isPublic: false,
                      message: "Du hittar en giftflaska. Du kan placera den vid valfri plats nästa gång ett sådant förslag dyker upp.",
                    };
                  },
                },
              ]
            : []),
          {
            resolve: () => {
              const recentMessages = detectiveMailboxMessages.slice(-3);
              return {
                isPublic: false,
                message: recentMessages.length
                  ? `Den trasiga Detektivtelefonen visar de senaste meddelandena:\n${recentMessages.join("\n")}`
                  : "Du hittar en trasig Detektivtelefon, men den innehåller inga meddelanden.",
              };
            },
          },
          {
            resolve: () => ({
              isPublic: true,
              message: `Läs upp för de andra: ${player.name} får slå tärningen två gånger nästa gång hen ska slå.`,
            }),
          },
          {
            resolve: () => ({
              isPublic: true,
              message: `Läs upp för de andra: ${player.name} snubblar i källartrappan och måste stå över sitt nästa tärningsslag.`,
            }),
          },
          {
            resolve: () => {
              const progress = impostorProgressByPlayerId.get(player.id);
              const firstLocationCode = progress
                ? progress.firstLocationAfterTownSquareCode
                : "";
              const firstLocation = checkpointLocations.find(
                (candidate) => candidate.code === firstLocationCode,
              );
              if (!progress || !firstLocation) {
                return {
                  isPublic: false,
                  message: "Du har ännu inte besökt någon plats efter Torget, så källaren kan inte lägga till ett återbesök.",
                };
              }
              progress.requiredRepeatLocationCode = firstLocation.code;
              progress.requiredRepeatLocationComplete = false;
              progress.returnedToTownSquare = false;
              progress.returnToTownSquareNotified = false;
              return {
                isPublic: false,
                message: `Du måste återvända till ${formatLocationName(firstLocation)} en gång till innan du kan vinna.`,
              };
            },
          },
        ]
      : [
          ...(player.role === "neighbour"
            ? [
                {
                  resolve: () => {
                    claimHouseMagnifyingGlass(
                      player,
                      location,
                      `basement:${location.code}`,
                    );
                    updateActivePlayerDetails();
                    return {
                      isPublic: false,
                      effect: "spyglass",
                      message: "Du hittar ett förstoringsglas. Du är nu Detektiv.",
                    };
                  },
                },
              ]
            : [
                ...(!impostorNextVisitMessage
                  ? [
                      {
                        resolve: () => {
                          impostorNextVisitMessage =
                            "Du har blivit stoppad av en hemlig Detektivåtgärd. Du får inga förslag vid det här besöket.";
                          return {
                            isPublic: false,
                            message: "Du hittar en fungerande sändare. Nästa gång Impostorn besöker en plats får hen inga förslag.",
                          };
                        },
                      },
                    ]
                  : []),
                {
                  resolve: () => {
                    player.magnifyingGlassCount = 0;
                    player.role = "neighbour";
                    clearDetectiveTracking(player);
                    updateActivePlayerDetails();
                    return {
                      isPublic: false,
                      message: "Du tappar ditt förstoringsglas i mörkret. Du är nu en vanlig Granne igen.",
                    };
                  },
                },
                {
                  resolve: () => {
                    const warnings = detectiveFootstepWarnings.get(location.code) || [];
                    warnings.push({
                      detectiveId: player.id,
                      visitorIds: new Set([player.id]),
                    });
                    detectiveFootstepWarnings.set(location.code, warnings);
                    return {
                      isPublic: false,
                      message: `Du lämnar tydliga Detektivfotspår vid ${formatLocationName(location)}. Om Impostorn kommer hit inom de tre nästa olika besökarna får hen veta det.`,
                    };
                  },
                },
              ]),
          {
            resolve: () => {
              if (!activeTraps.has(location.code)) {
                activeTraps.set(location.code, new Set());
              }
              const trap = triggerImpostorTrap(player, location);
              if (trap.hit) {
                return {
                  isPublic: true,
                  effect: "trap",
                  message: trap.message,
                };
              }
              return {
                isPublic: true,
                effect: "trap",
                message: `Läs upp för de andra: ${trap.message}`,
              };
            },
          },
          {
            resolve: () => ({
              isPublic: true,
              message: `Läs upp för de andra: ${player.name} snubblar i källartrappan och måste stå över sitt nästa tärningsslag.`,
            }),
          },
        ]),
    ...(player.role !== "impostor" && !activeTraps.has(location.code)
      ? [
          {
            resolve: () => {
              activeTraps.set(location.code, new Set());
              recordLocationActivity(location, "En fälla placerades.");
              return {
                isPublic: false,
                effect: "trap",
                message: `Du placerar en fälla i källaren vid ${formatLocationName(location)}. Den fungerar som en vanlig Impostorfälla och kan döda nästa besökare innan förslagen visas.`,
              };
            },
          },
        ]
      : []),
  ];

  return chooseWeightedOutcome(outcomes).resolve();
}

function claimHouseMagnifyingGlass(player, location, sourceId) {
  if (!player || !location || !isHouseLocation(location)) {
    throw new Error("A house magnifying glass can only be claimed at a house.");
  }

  if (player.role !== "neighbour" || player.magnifyingGlassCount !== 0) {
    throw new Error("Only a neighbour without a magnifying glass can claim this reward.");
  }

  claimedMagnifyingGlassSources.add(sourceId);
  player.magnifyingGlassCount = 1;
  player.role = "detective";
  updateActivePlayerDetails();
  const claimants = magnifyingGlassClaimsByHouse.get(location.code) || new Set();
  claimants.add(player.id);
  magnifyingGlassClaimsByHouse.set(location.code, claimants);
  return {
    isPublic: false,
    effect: "spyglass",
    message: "Du hittade ett förstoringsglas. Du är nu Detektiv.",
  };
}

function resolvePlayerSuspicion(voter, targetPlayer) {
  if (
    !voter ||
    !targetPlayer ||
    voter.id === targetPlayer.id ||
    voter.role === "impostor" ||
    gameEnded
  ) {
    return {
      isPublic: false,
      message: "Den här misstanken kan inte registreras.",
    };
  }

  const eligibleVoters = gamePlayers.filter(
    (player) => player.role !== "impostor" && player.id !== targetPlayer.id,
  );
  if (!eligibleVoters.some((player) => player.id === voter.id)) {
    return {
      isPublic: false,
      message: "Bara Grannar och Detektiver får misstänka en spelare.",
    };
  }

  let voters = suspicionsByTargetId.get(targetPlayer.id);
  if (!voters) {
    voters = new Set();
    suspicionsByTargetId.set(targetPlayer.id, voters);
  }

  const threshold = eligibleVoters.length;
  if (voters.has(voter.id)) {
    const remaining = threshold - voters.size;
    return {
      isPublic: false,
      message: `Du har redan misstänkt ${targetPlayer.name}. ${remaining} ${
        remaining === 1 ? "person till behöver" : "personer till behöver"
      } misstänka hen för att hen ska dö.`,
    };
  }

  voters.add(voter.id);
  const remaining = threshold - voters.size;
  if (remaining > 0) {
    return {
      isPublic: false,
      message: `Du misstänker ${targetPlayer.name}. ${remaining} ${
        remaining === 1 ? "person till behöver" : "personer till behöver"
      } misstänka hen för att hen ska dö.`,
    };
  }

  suspicionsByTargetId.delete(targetPlayer.id);
  isPlayerRoleVisible = false;
  updateActivePlayerDetails();
  if (targetPlayer.role === "impostor") {
    gameEnded = true;
    returnToPlayerSelectionAfterReadAloud = false;
    currentVisitEffectsResolved = true;
    currentVisitPoisonLocationCode = "";
    gameEndMessage = `Läs upp för de andra: ${targetPlayer.name} var Impostorn. Spelet är slut och Impostorn vinner.`;
    return {
      isPublic: true,
      message: gameEndMessage,
    };
  }

  if (targetPlayer.role === "detective") {
    clearClothingCollection(targetPlayer);
  }
  let glassPenalty = "";
  if (targetPlayer.magnifyingGlassCount > 0) {
    targetPlayer.magnifyingGlassCount -= 1;
    if (targetPlayer.magnifyingGlassCount === 0) {
      targetPlayer.role = "neighbour";
      clearDetectiveTracking(targetPlayer);
      glassPenalty =
        "Hen förlorar sitt förstoringsglas och blir återigen en vanlig Granne. ";
    } else {
      glassPenalty =
        "Hen förlorar ett förstoringsglas men är fortfarande Detektiv. ";
    }
  }

  returnToPlayerSelectionAfterReadAloud = true;
  return {
    isPublic: true,
    message: `Läs upp för de andra: ${targetPlayer.name} har dött, men var inte Impostorn. ${glassPenalty}Hen måste lämna ifrån sig alla Power Coins och flytta spelpjäsen till Torget.`,
  };
}

function getMagnifyingGlassHouseHistory() {
  return checkpointLocations
    .filter(isHouseLocation)
    .map((location) => {
      const claimants = magnifyingGlassClaimsByHouse.get(location.code) || new Set();
      return `${formatLocationName(location)}: ${claimants.size ? "✓" : "✗"}`;
    })
    .join("\n");
}

function formatLocationName(location) {
  return location.subtitle && location.subtitle !== "Startplats"
    ? `${location.name}, ${location.subtitle}`
    : location.name;
}

function createLocationIcon(location, className = "inline-location-icon") {
  const icon = document.createElement("span");
  icon.className = className;
  icon.setAttribute("aria-hidden", "true");
  const illustration = houseIllustrations[location.code];
  if (illustration) {
    const image = document.createElement("img");
    image.src = illustration;
    image.alt = "";
    image.draggable = false;
    icon.append(image);
  } else {
    icon.innerHTML = locationIllustrations[location.code] || "";
  }
  return icon;
}

function renderLocationIllustration(container, location) {
  container.replaceChildren();
  const illustration = houseIllustrations[location.code];
  if (illustration) {
    const image = document.createElement("img");
    image.src = illustration;
    image.alt = "";
    image.draggable = false;
    container.append(image);
    return;
  }
  container.innerHTML = locationIllustrations[location.code] || "";
}

function createPropositionIcon(iconName, isMagnifyingGlassReward = false) {
  const iconPathName = iconName === "cursed-gift" ? "gift" : iconName;
  const paths = propositionIconPaths[iconPathName];
  if (!paths) {
    throw new Error(`Missing proposition icon: ${iconName}`);
  }

  const icon = document.createElement("span");
  icon.className = "proposition-icon";
  if (isMagnifyingGlassReward) {
    icon.classList.add("proposition-reward-icon");
    icon.setAttribute("role", "img");
    icon.setAttribute("aria-label", "Ger ett förstoringsglas");
  } else {
    icon.setAttribute("aria-hidden", "true");
  }
  icon.innerHTML = `<svg viewBox="0 0 48 48" focusable="false">${paths}</svg>`;
  return icon;
}

function getClothingDescription(typeId, colorId) {
  const type = CLOTHING_TYPE_BY_ID.get(typeId);
  const color = CLOTHING_COLOR_BY_ID.get(colorId);
  if (!type || !color) {
    throw new Error(`Unknown clothing attribute: ${typeId}/${colorId}`);
  }
  return `${type.plural ? color.plural : color.label} ${type.label}`;
}

function createClothingIcon(typeId, colorId, className = "clothing-item-icon") {
  const type = CLOTHING_TYPE_BY_ID.get(typeId);
  const color = CLOTHING_COLOR_BY_ID.get(colorId);
  if (!type || !color) {
    throw new Error(`Unknown clothing icon: ${typeId}/${colorId}`);
  }
  const icon = document.createElement("span");
  icon.className = className;
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = `<svg viewBox="0 0 48 48" focusable="false">${type.icon.replaceAll("COLOR", color.hex)}</svg>`;
  return icon;
}

function createOutfitPreview(player, caption = "", includeDetails = true) {
  const outfit = player && player.outfit;
  if (!outfit) throw new Error("Cannot render a player without an assigned outfit.");

  const color = (typeId) => {
    const colorEntry = CLOTHING_COLOR_BY_ID.get(outfit[typeId]);
    if (!colorEntry) throw new Error(`Missing outfit color for ${typeId}.`);
    return colorEntry.hex;
  };
  const preview = document.createElement("figure");
  preview.className = "outfit-preview";
  const figure = document.createElement("svg");
  figure.setAttribute("viewBox", "0 0 180 220");
  figure.setAttribute("role", "img");
  figure.setAttribute(
    "aria-label",
    `Vinterklädsel: ${CLOTHING_TYPES.map((type) =>
      getClothingDescription(type.id, outfit[type.id]),
    ).join(", ")}`,
  );
  figure.setAttribute("focusable", "false");
  figure.innerHTML = `
    <ellipse cx="90" cy="210" rx="57" ry="7" fill="#7892a0" opacity=".22"/>
    <path d="M66 142h21l-4 54H60l4-34-4-15Zm27 0h21l4 15-4 34H97l-4-54Z" fill="${color("pants")}" stroke="#3d4851" stroke-width="4" stroke-linejoin="round"/>
    <path d="M59 190h25l2 13H52c0-6 2-10 7-13Zm36 0h25c5 3 7 7 7 13h-34l2-13Z" fill="${color("shoes")}" stroke="#3d4851" stroke-width="4" stroke-linejoin="round"/>
    <path d="m66 76-20 8-11 38 14 5 10-23 1 43c18 11 42 11 60 0l1-43 10 23 14-5-11-38-20-8-18 7-12-7-18 7Z" fill="${color("jacket")}" stroke="#3d4851" stroke-width="4" stroke-linejoin="round"/>
    <path d="m77 82 13 13 13-13-7-7H84z" fill="${color("scarf")}" stroke="#3d4851" stroke-width="3" stroke-linejoin="round"/>
    <path d="M83 94h14v43H83z" fill="${color("scarf")}" stroke="#3d4851" stroke-width="3"/>
    <path d="M49 117c-7 0-12 5-12 12 0 6 4 9 10 9 7 0 12-5 12-11 0-7-4-10-10-10Zm82 0c7 0 12 5 12 12 0 6-4 9-10 9-7 0-12-5-12-11 0-7 4-10 10-10Z" fill="${color("gloves")}" stroke="#3d4851" stroke-width="4"/>
    <path d="M75 41c0-13 7-22 15-22s15 9 15 22v8H75z" fill="#f3c7a2" stroke="#3d4851" stroke-width="4"/>
    <path d="M69 43c0-15 9-25 21-25s21 10 21 25H69Z" fill="${color("hat")}" stroke="#3d4851" stroke-width="4" stroke-linejoin="round"/>
    <path d="M67 42h46v9H67z" fill="${color("hat")}" stroke="#3d4851" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="85" cy="39" r="2" fill="#3d4851"/><circle cx="96" cy="39" r="2" fill="#3d4851"/>
    <path d="M85 47q5 4 10 0" fill="none" stroke="#a65c4d" stroke-width="2" stroke-linecap="round"/>
    <path d="M74 67q16 8 32 0" fill="none" stroke="#3d4851" stroke-width="2" opacity=".45"/>
  `;
  preview.append(figure);
  if (caption) {
    const captionElement = document.createElement("figcaption");
    captionElement.textContent = caption;
    preview.append(captionElement);
  }

  if (includeDetails) {
    const details = document.createElement("ul");
    details.className = "outfit-detail-list";
    CLOTHING_TYPES.forEach((type) => {
      const item = document.createElement("li");
      item.append(
        createClothingIcon(type.id, outfit[type.id]),
        document.createTextNode(getClothingDescription(type.id, outfit[type.id])),
      );
      details.append(item);
    });
    preview.append(details);
  }

  return preview;
}

function createInlineLocationLabel(location) {
  const label = document.createElement("span");
  label.className = "inline-location-label";
  const name = document.createElement("span");
  name.className = "inline-location-name";
  name.textContent = formatLocationName(location);
  label.append(createLocationIcon(location), name);
  return label;
}

function renderTextWithLocationIcons(container, text) {
  container.replaceChildren();
  const namedLocations = checkpointLocations
    .map((location) => ({ location, name: formatLocationName(location) }))
    .sort((left, right) => right.name.length - left.name.length);
  let cursor = 0;

  while (cursor < text.length) {
    let nextMatch = null;
    for (const entry of namedLocations) {
      const index = text.indexOf(entry.name, cursor);
      if (
        index !== -1 &&
        (!nextMatch ||
          index < nextMatch.index ||
          (index === nextMatch.index && entry.name.length > nextMatch.entry.name.length))
      ) {
        nextMatch = { index, entry };
      }
    }

    if (!nextMatch) break;
    if (nextMatch.index > cursor) {
      container.append(document.createTextNode(text.slice(cursor, nextMatch.index)));
    }
    container.append(createInlineLocationLabel(nextMatch.entry.location));
    cursor = nextMatch.index + nextMatch.entry.name.length;
  }

  if (cursor < text.length) {
    container.append(document.createTextNode(text.slice(cursor)));
  }
}

function getEligiblePropositions(player, location) {
  if (!player || !location) return [];

  return propositionLibrary.filter((proposition) => {
    const experimentalMatches = !proposition.experimental || experimentalMode;
    const roleMatches =
      proposition.roles.includes("all") || proposition.roles.includes(player.role);
    const locationMatches =
      proposition.locations.includes("all") || proposition.locations.includes(location.code);
    const stateMatches = !proposition.isAvailable || proposition.isAvailable(player, location);
    return experimentalMatches && roleMatches && locationMatches && stateMatches;
  });
}

function getPendingLocationGift(player, location) {
  if (!player || !location) return null;
  const cursedGift = pendingCursedPresents.get(location.code);
  if (
    cursedGift &&
    cursedGift.giverId !== player.id &&
    !(cursedGift.passedBy instanceof Set && cursedGift.passedBy.has(player.id))
  ) {
    return {
      ...cursedGift,
      kind: "cursed",
      locationCode: location.code,
      source: cursedGift,
    };
  }
  const clueGift = pendingCluePresents.get(location.code);
  if (
    clueGift &&
    clueGift.giverId !== player.id &&
    !(clueGift.passedBy instanceof Set && clueGift.passedBy.has(player.id))
  ) {
    return {
      ...clueGift,
      kind: "clue",
      locationCode: location.code,
      source: clueGift,
    };
  }
  return null;
}

function removePendingLocationGift(gift) {
  if (!gift) return;
  if (gift.kind === "cursed") {
    if (pendingCursedPresents.get(gift.locationCode) === gift.source) {
      pendingCursedPresents.delete(gift.locationCode);
    }
    return;
  }
  const present = pendingCluePresents.get(gift.locationCode);
  if (present && present.giverId === gift.giverId && present.clue.id === gift.clue.id) {
    pendingCluePresents.delete(gift.locationCode);
  }
}

function propositionHistoryKey(player, location, proposition) {
  return `${player.id}:${location.code}:${proposition.id}`;
}

function getPropositionWeight(proposition, player, location) {
  const rarityWeight = proposition.rarity === "rare" ? 0.75 : 1;
  const selectionWeight = proposition.selectionWeight || 1;
  const repeatWeight = previouslyUsedPropositions.has(
    propositionHistoryKey(player, location, proposition),
  )
    ? 0.8
    : 1;
  return rarityWeight * selectionWeight * repeatWeight;
}

function shufflePropositionsByWeight(propositions, player, location) {
  const remaining = [...propositions];
  const shuffled = [];

  while (remaining.length) {
    const totalWeight = remaining.reduce(
      (total, proposition) => total + getPropositionWeight(proposition, player, location),
      0,
    );
    let randomWeight = Math.random() * totalWeight;
    let selectedIndex = remaining.length - 1;

    for (let index = 0; index < remaining.length; index += 1) {
      randomWeight -= getPropositionWeight(remaining[index], player, location);
      if (randomWeight < 0) {
        selectedIndex = index;
        break;
      }
    }

    shuffled.push(remaining.splice(selectedIndex, 1)[0]);
  }

  return shuffled;
}

function getPropositionShuffleBag(player, location, eligiblePropositions) {
  const key = `${player.id}:${location.code}`;
  let bag = propositionShuffleBags.get(key);
  if (!bag) {
    bag = { remainingIds: [], shownIds: new Set() };
    propositionShuffleBags.set(key, bag);
  }

  const eligibleById = new Map(
    eligiblePropositions.map((proposition) => [proposition.id, proposition]),
  );
  const eligibleIds = new Set(eligibleById.keys());
  bag.remainingIds = bag.remainingIds.filter((id) => eligibleIds.has(id));
  for (const id of bag.shownIds) {
    if (!eligibleIds.has(id)) bag.shownIds.delete(id);
  }

  const notYetShuffled = eligiblePropositions.filter(
    (proposition) =>
      !bag.shownIds.has(proposition.id) && !bag.remainingIds.includes(proposition.id),
  );
  bag.remainingIds.push(
    ...shufflePropositionsByWeight(notYetShuffled, player, location).map(
      (proposition) => proposition.id,
    ),
  );

  if (!bag.remainingIds.length && eligiblePropositions.length) {
    bag.shownIds.clear();
    bag.remainingIds = shufflePropositionsByWeight(
      eligiblePropositions,
      player,
      location,
    ).map((proposition) => proposition.id);
  }

  return { bag, eligibleById };
}

function selectPropositions(eligiblePropositions, player, location, offerLimit = 3) {
  const alwaysOffered = eligiblePropositions.filter((proposition) => proposition.alwaysOffer);
  const remaining = eligiblePropositions.filter((proposition) => !proposition.alwaysOffer);
  const selected = [];
  const selectionLimit = Math.max(0, offerLimit - alwaysOffered.length);
  const { bag, eligibleById } = getPropositionShuffleBag(player, location, remaining);

  while (bag.remainingIds.length && selected.length < selectionLimit) {
    const propositionId = bag.remainingIds.shift();
    const proposition = eligibleById.get(propositionId);
    if (!proposition) continue;
    bag.shownIds.add(propositionId);
    selected.push(proposition);
  }

  return [...alwaysOffered, ...selected];
}

function getCurrentPropositionOffers(player, location, eligiblePropositions) {
  if (
    currentPropositionOffers === null ||
    currentOfferPlayerId !== player.id ||
    currentOfferLocationCode !== location.code
  ) {
    currentOfferPlayerId = player.id;
    currentOfferLocationCode = location.code;
    const clothingClueProposition = eligiblePropositions.find(
      (proposition) => proposition.id === "clothing-clue",
    );
    const standardPropositions = eligiblePropositions.filter(
      (proposition) => proposition.id !== "clothing-clue",
    );
    currentPropositionOffers = selectPropositions(
      standardPropositions,
      player,
      location,
    );
    if (
      clothingClueProposition &&
      currentPropositionOffers.length &&
      Math.random() < 0.9
    ) {
      const replaceableIndexes = currentPropositionOffers
        .map((proposition, index) => ({ proposition, index }))
        .filter(({ proposition }) => !proposition.alwaysOffer)
        .map(({ index }) => index);
      if (replaceableIndexes.length) {
        const index =
          replaceableIndexes[Math.floor(Math.random() * replaceableIndexes.length)];
        const displacedProposition = currentPropositionOffers[index];
        currentPropositionOffers[index] = clothingClueProposition;
        const offerBag = propositionShuffleBags.get(`${player.id}:${location.code}`);
        if (offerBag) {
          offerBag.shownIds.delete(displacedProposition.id);
          offerBag.remainingIds.unshift(displacedProposition.id);
        }
      } else {
        currentPropositionOffers.push(clothingClueProposition);
      }
    }
    const offerBag = propositionShuffleBags.get(`${player.id}:${location.code}`);

    const frequencyBoostProposition = standardPropositions.find(
      (proposition) =>
        proposition.roleOfferFrequencyMultiplier &&
        proposition.roleOfferFrequencyMultiplier[player.role] > 1 &&
        !proposition.alwaysOffer,
    );
    if (
      frequencyBoostProposition &&
      !currentPropositionOffers.includes(frequencyBoostProposition) &&
      (!offerBag || !offerBag.shownIds.has(frequencyBoostProposition.id))
    ) {
      const standardOffers = currentPropositionOffers.filter(
        (proposition) => !proposition.alwaysOffer,
      );
      const eligibleStandardOffers = standardPropositions.filter(
        (proposition) => !proposition.alwaysOffer,
      );
      const baselineChance =
        eligibleStandardOffers.length > 0
          ? standardOffers.length / eligibleStandardOffers.length
          : 0;
      const frequencyMultiplier =
        frequencyBoostProposition.roleOfferFrequencyMultiplier[player.role];
      const boostChance =
        baselineChance < 1
          ? (baselineChance * (frequencyMultiplier - 1)) /
            (1 + baselineChance * (frequencyMultiplier - 1))
          : 0;

      if (standardOffers.length && Math.random() < boostChance) {
        const displacedProposition = standardOffers[standardOffers.length - 1];
        const displacedIndex = currentPropositionOffers.indexOf(displacedProposition);
        currentPropositionOffers[displacedIndex] = frequencyBoostProposition;

        if (offerBag) {
          offerBag.shownIds.delete(displacedProposition.id);
          offerBag.remainingIds.unshift(displacedProposition.id);
          offerBag.shownIds.add(frequencyBoostProposition.id);
          offerBag.remainingIds = offerBag.remainingIds.filter(
            (id) => id !== frequencyBoostProposition.id,
          );
        }
      }
    }
  }

  const eligibleIds = new Set(eligiblePropositions.map((proposition) => proposition.id));
  currentPropositionOffers = currentPropositionOffers.filter(
    (proposition) => eligibleIds.has(proposition.id) || usedPropositionIds.has(proposition.id),
  );
  const remainingOffers = currentPropositionOffers.filter(
    (proposition) => eligibleIds.has(proposition.id) && !usedPropositionIds.has(proposition.id),
  );
  const missingOffers = Math.max(0, 3 - remainingOffers.length);
  if (missingOffers > 0) {
    const offeredIds = new Set(currentPropositionOffers.map((proposition) => proposition.id));
    const replacements = eligiblePropositions.filter(
      (proposition) =>
        !offeredIds.has(proposition.id) &&
        !usedPropositionIds.has(proposition.id),
    );
    currentPropositionOffers.push(
      ...selectPropositions(replacements, player, location, missingOffers),
    );
  }

  return currentPropositionOffers.filter(
    (proposition) =>
      eligibleIds.has(proposition.id) && !usedPropositionIds.has(proposition.id),
  );
}

function getMailboxMagnifyingGlassMessage(player) {
  if (player.role === "impostor") {
    return "Du hittade ett förstoringsglas, men som Impostor blir du inte Detektiv. Förstoringsglaset är nu förbrukat.";
  }

  if (player.magnifyingGlassCount >= 2) {
    return "Du hittade ett förstoringsglas, men du har redan två. Förstoringsglaset är nu förbrukat.";
  }

  player.magnifyingGlassCount += 1;
  player.role = "detective";
  updateActivePlayerDetails();
  return player.magnifyingGlassCount === 1
    ? "Du har fått ett förstoringsglas och är nu Detektiv."
    : "Du har fått ditt andra förstoringsglas. Om du dör förlorar du ett men stannar som Detektiv.";
}

function tryApplyMailboxChatRestriction(player) {
  if (
    !player ||
    player.role !== "detective" ||
    !currentLocation ||
    currentLocation.code !== "9272"
  ) {
    return "";
  }

  const restrictions = [];
  if (mailboxChatSabotagePending) {
    mailboxChatSabotagePending = false;
    restrictions.push("Impostorn har saboterat gruppchatten.");
  }
  if (mailboxSnowPileBlocksRemaining > 0) {
    mailboxSnowPileBlocksRemaining -= 1;
    restrictions.push("En snöhög blockerar fortfarande gruppchatten vid brevlådorna.");
  }
  if (!restrictions.length) return "";

  mailboxChatDisabledForCurrentVisit = true;
  mailboxChatBlockedMessage = `${restrictions.join(" ")} Du kan inte läsa eller skicka meddelanden vid det här besöket. Övriga funktioner vid brevlådorna fungerar som vanligt.`;
  return mailboxChatBlockedMessage;
}

function hasRemainingPropositionChoices() {
  return (
    usedPropositionsThisVisit > 0 &&
    usedPropositionsThisVisit < propositionsAllowedThisVisit
  );
}

function resetPropositionView(keepCurrentOffers = false) {
  propositionView.hidden = true;
  propositionList.hidden = false;
  propositionList.replaceChildren();
  propositionTargetStep.hidden = true;
  propositionTargetList.replaceChildren();
  propositionTargetList.hidden = false;
  propositionMessageForm.hidden = true;
  propositionMessageForm.reset();
  mailboxChatCompose.hidden = true;
  propositionMessageLabel.hidden = false;
  propositionMessageInput.hidden = false;
  sendPrivateMessageButton.hidden = false;
  propositionMessageFeedback.hidden = true;
  propositionMessageFeedback.textContent = "";
  targetMode = "";
  currentPropositionSelectedAt = 0;
  cancelTargetChoiceButton.hidden = true;
  cancelTargetChoiceButton.textContent = "Avbryt";
  accusationReadButton.hidden = true;
  propositionTitle.textContent = "Välj ett förslag";
  propositionNote.hidden = false;
  propositionNote.textContent = "";
  if (!keepCurrentOffers) {
    currentOfferPlayerId = "";
    currentOfferLocationCode = "";
    currentPropositionOffers = null;
  }
  currentTargetProposition = null;
}

function showPropositionChoices() {
  if (!activePlayer || hasUsedProposition || currentVisitBlocked || gameEnded) return;

  const eligiblePropositions = getEligiblePropositions(activePlayer, currentLocation);
  const offeredPropositions = getCurrentPropositionOffers(
    activePlayer,
    currentLocation,
    eligiblePropositions,
  );
  if (!offeredPropositions.length && hasPendingLocationEffects()) {
    resolveCurrentLocationEffects();
    return;
  }
  propositionList.replaceChildren();
  propositionTargetList.replaceChildren();
  propositionTargetList.hidden = false;
  propositionTargetStep.hidden = true;
  targetMode = "";
  currentTargetProposition = null;
  propositionMessageForm.hidden = true;
  mailboxChatCompose.hidden = true;
  propositionMessageFeedback.hidden = true;
  accusationReadButton.hidden = true;
  cancelTargetChoiceButton.hidden = true;
  propositionTitle.textContent = "Välj ett förslag";
  propositionNote.hidden = offeredPropositions.length > 0;
  propositionNote.textContent = offeredPropositions.length
    ? ""
    : "Inga förslag är tillgängliga här just nu.";
  propositionList.hidden = offeredPropositions.length === 0;

  offeredPropositions.forEach((proposition) => {
    const choiceButton = document.createElement("button");
    choiceButton.className = "proposition-choice";
    choiceButton.type = "button";
    choiceButton.dataset.propositionId = proposition.id;
    if (proposition.propositionHighlight) {
      choiceButton.classList.add(
        `proposition-choice-${proposition.propositionHighlight}`,
      );
    }

    const title = document.createElement("span");
    title.className = "proposition-choice-title";
    title.textContent = proposition.titleForLocation
      ? proposition.titleForLocation(currentLocation)
      : proposition.title;

    const heading = document.createElement("span");
    heading.className = "proposition-choice-heading";
    const propositionIcon = createPropositionIcon(
      proposition.icon,
      proposition.magnifyingGlassReward,
    );
    heading.append(propositionIcon, title);
    if (proposition.magnifyingGlassReward) {
      choiceButton.classList.add("proposition-choice-magnifying-glass");
      const cardKey = `${activePlayer.id}:${proposition.id}`;
      if (!magnifyingGlassCardSeenByPlayer.has(cardKey)) {
        choiceButton.classList.add("is-new-magnifying-glass");
        magnifyingGlassCardSeenByPlayer.add(cardKey);
      }
    }

    const description = document.createElement("span");
    description.className = "proposition-choice-description";
    description.textContent =
      proposition.id === "mailbox-chat-message" && !activePlayer.canPostMailboxChat
        ? "Du har redan skickat ett meddelande. Besök en annan plats innan du skickar igen."
        : proposition.description;
    if (proposition.id === "mailbox-chat-message" && !activePlayer.canPostMailboxChat) {
      choiceButton.disabled = true;
    }

    choiceButton.append(heading, description);
    if (proposition.chanceOutcomes) {
      const outcomes = document.createElement("span");
      outcomes.className = "proposition-outcomes";
      proposition.chanceOutcomes.forEach((outcome) => {
        const outcomeLabel = document.createElement("span");
        outcomeLabel.className = `proposition-outcome proposition-outcome-${outcome.style}`;
        outcomeLabel.textContent = outcome.label;
        outcomes.append(outcomeLabel);
      });
      choiceButton.append(outcomes);
    }
    if (proposition.prototypeNote) {
      const prototypeNote = document.createElement("span");
      prototypeNote.className = "proposition-choice-note";
      prototypeNote.textContent = proposition.prototypeNote;
      choiceButton.append(prototypeNote);
    }
    propositionList.append(choiceButton);
  });

  selectedPlayerConfirmation.hidden = true;
  propositionView.hidden = false;
  if (eligiblePropositions.length) {
    propositionList.querySelector("button").focus();
  }
}

function showPropositionResult(
  message,
  isPublic = true,
  title = "",
  onClose = restoreActivePlayerPanel,
  requiresGiftReveal = false,
  effect = "",
) {
  currentTargetProposition = null;
  resetPropositionView(hasRemainingPropositionChoices());
  selectedPlayerConfirmation.hidden = true;
  showResultDialog(
    message,
    title,
    !isPublic,
    requiresGiftReveal,
    onClose,
    effect,
  );
  scheduleGameStateSave();
}

function updateAnnouncementSoundToggle() {
  if (!AnnouncementAudioContext) {
    announcementSoundToggle.disabled = true;
    announcementSoundToggle.setAttribute("aria-pressed", "false");
    announcementSoundToggle.setAttribute(
      "aria-label",
      "Ljud stöds inte i den här webbläsaren",
    );
    announcementSoundToggle.querySelector(".announcement-sound-label").textContent =
      "Ljud saknas";
    return;
  }

  const isEnabled = announcementSoundEnabled && Boolean(AnnouncementAudioContext);
  announcementSoundToggle.setAttribute("aria-pressed", String(isEnabled));
  announcementSoundToggle.setAttribute(
    "aria-label",
    isEnabled ? "Stäng av ljud för uppläsning" : "Slå på ljud för uppläsning",
  );
  announcementSoundToggle.querySelector(".announcement-sound-label").textContent =
    isEnabled ? "Ljud på" : "Ljud av";
}
updateAnnouncementSoundToggle();

function playAnnouncementJingle(kind = "announcement") {
  if (!announcementSoundEnabled || !AnnouncementAudioContext) return;

  if (!announcementAudioContext) {
    announcementAudioContext = new AnnouncementAudioContext();
  }

  const playNotes = () => {
    if (!announcementSoundEnabled) return;

    const notes =
      kind === "completion"
        ? [783.99, 987.77, 1174.66]
        : [659.25, 783.99, 987.77, 1046.5];
    const startTime = announcementAudioContext.currentTime + 0.02;
    notes.forEach((frequency, index) => {
      const noteStart = startTime + index * 0.14;
      const noteEnd = noteStart + 0.24;
      const oscillator = announcementAudioContext.createOscillator();
      const volume = announcementAudioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, noteStart);
      volume.gain.setValueAtTime(0.0001, noteStart);
      volume.gain.exponentialRampToValueAtTime(0.055, noteStart + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.0001, noteEnd);
      oscillator.connect(volume);
      volume.connect(announcementAudioContext.destination);
      oscillator.start(noteStart);
      oscillator.stop(noteEnd);
    });
  };

  if (announcementAudioContext.state === "running") {
    playNotes();
    return;
  }

  announcementAudioContext
    .resume()
    .then(playNotes)
    .catch((error) => {
      console.error("Could not start the announcement jingle.", error);
    });
}

function showLocationVisitComplete() {
  if (!locationVisitComplete.hidden) return;
  locationVisitComplete.hidden = false;
  playAnnouncementJingle("completion");
}

function showResultDialog(
  message,
  title,
  isPrivate,
  requiresGiftReveal,
  onClose = restoreActivePlayerPanel,
  effect = "",
) {
  if (resultGiftOpenTimer !== null) {
    window.clearTimeout(resultGiftOpenTimer);
    resultGiftOpenTimer = null;
  }
  pendingResultTitle = title;
  pendingClueToCollect = null;
  addClueToCollectionButton.hidden = true;
  outfitReveal.replaceChildren();
  outfitReveal.hidden = true;
  resultEffectArt.replaceChildren();
  const resultIconNames = {
    clothing: "clothing",
    outfit: "outfit",
    gift: "gift",
    "burning-gift": "burning-gift",
    "cursed-gift": "cursed-gift",
  };
  const resultIconName = resultIconNames[effect];
  if (resultIconName) {
    resultEffectArt.append(createPropositionIcon(resultIconName));
    resultDialog.dataset.customEffectIcon = "true";
  } else {
    delete resultDialog.dataset.customEffectIcon;
  }
  resultGiftRequiresOpening = requiresGiftReveal;
  resultGift.hidden = !requiresGiftReveal;
  resultDialogContent.hidden = requiresGiftReveal;
  resultDialogContent.classList.remove("is-revealing");
  resultDialogContent.classList.remove("is-suspense");
  resultVisibility.hidden = false;
  resultVisibility.dataset.visibility = isPrivate ? "private" : "public";
  resultVisibilityCopy.textContent = isPrivate
    ? "Hemlig information – läs inte upp"
    : "Läs upp för de andra";
  resultGiftOpenButton.classList.remove("is-opening");
  resultGiftOpenButton.disabled = false;
  resultGiftOpenButton.setAttribute("aria-expanded", "false");
  resultDialogTitle.textContent = requiresGiftReveal ? "En hemlig present väntar" : title;
  resultDialogTitle.hidden = !resultDialogTitle.textContent;
  resultRequiresReadAloud = !isPrivate && !requiresGiftReveal;
  resultDialog.dataset.effect = effect;
  resultEffectArt.hidden = requiresGiftReveal || !effect;
  const visibleMessage = isPrivate
    ? message
    : message.replace(/^Läs upp för de andra:\s*/i, "");
  renderTextWithLocationIcons(propositionResult, visibleMessage);
  propositionResult.classList.toggle("proposition-result-private", isPrivate);
  resultDialogCloseAction = onClose;
  resultDialogCloseButton.textContent =
    resultRequiresReadAloud ? "Klart" : "Stäng";
  resultDialogCloseButton.disabled = false;
  resultDialogCloseButton.classList.toggle(
    "result-read-aloud-button",
    resultRequiresReadAloud,
  );
  resultDialogCloseButton.hidden = requiresGiftReveal || Boolean(pendingAccusation);
  resultDialog.setAttribute(
    "aria-describedby",
    requiresGiftReveal
      ? "result-gift-copy"
      : "result-visibility-copy proposition-result",
  );
  if (resultRequiresReadAloud) {
    playAnnouncementJingle();
  }
  if (!resultDialog.open) {
    resultDialog.showModal();
  }
  if (requiresGiftReveal) {
    resultGiftOpenButton.focus();
  } else if (pendingAccusation) {
    accusationReadButton.focus();
  } else {
    resultDialogCloseButton.focus();
  }
}

function showClueCollectionResult(clue, message, title, onClose, effect = "clothing") {
  showPropositionResult(message, false, title, onClose, false, effect);
  resultEffectArt.replaceChildren(
    createClothingIcon(
      clue.clothingTypeId,
      clue.colorId,
      "clothing-item-icon result-clothing-icon",
    ),
  );
  pendingClueToCollect = {
    playerId: activePlayer.id,
    clue,
  };
  addClueToCollectionButton.hidden = false;
  resultDialogCloseButton.hidden = true;
  addClueToCollectionButton.focus();
}

function showResolvedProposition(proposition, result, onClose = closePropositionResult) {
  const resolved =
    typeof result === "string" ? { message: result } : result;
  pendingOutfitRevealPlayerId = resolved.outfitRevealPlayerId || "";
  if (resolved.clothingClue) {
    showClueCollectionResult(
      resolved.clothingClue,
      resolved.message,
      "",
      onClose,
      resolved.effect || "clothing",
    );
    return;
  }
  showPropositionResult(
    resolved.message,
    typeof resolved.isPublic === "boolean"
      ? resolved.isPublic
      : proposition.visibility !== "private",
    "",
    onClose,
    resolved.requiresGiftReveal || false,
    resolved.effect || "",
  );
  if (resolved.outfitRevealPlayerId) {
    renderSavedOutfitReveal(resolved.outfitRevealPlayerId);
  }
}

function renderSavedOutfitReveal(playerId) {
  const player = gamePlayers.find((candidate) => candidate.id === playerId);
  if (!player || !activePlayer) {
    throw new Error(`Could not restore outfit reveal for player ${playerId}.`);
  }
  const comparison = document.createElement("section");
  comparison.className = "outfit-clue-comparison";
  const heading = document.createElement("h3");
  heading.textContent = "Dina ledtrådar";
  comparison.append(heading);
  if (activePlayer.clothingClues.length) {
    const clueList = document.createElement("ol");
    clueList.className = "detective-collection-list";
    activePlayer.clothingClues.forEach((clue) => {
      clueList.append(createCollectionClueElement(clue));
    });
    comparison.append(clueList);
  } else {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "Du har inga ledtrådar i samlingen ännu.";
    comparison.append(emptyMessage);
  }
  outfitReveal.replaceChildren(
    createOutfitPreview(player, `Klädsel för ${player.name}`),
    comparison,
  );
  outfitReveal.hidden = false;
}

function showChanceSuspense(proposition) {
  isChanceRevealPending = true;
  pendingChancePropositionId = proposition.id;
  resultGiftRequiresOpening = false;
  resultRequiresReadAloud = false;
  resultDialogCloseAction = null;
  resultDialogTitle.textContent = "Vad händer?";
  resultDialogTitle.hidden = false;
  resultDialog.dataset.effect = "chance";
  delete resultDialog.dataset.customEffectIcon;
  resultEffectArt.replaceChildren();
  resultEffectArt.hidden = false;
  resultDialogContent.hidden = false;
  resultDialogContent.classList.remove("is-revealing");
  resultDialogContent.classList.add("is-suspense");
  resultVisibility.hidden = true;
  propositionResult.textContent = "Spänningen stiger ...";
  propositionResult.classList.remove("proposition-result-private");
  resultDialogCloseButton.hidden = true;
  resultDialogCloseButton.disabled = true;
  resultDialog.setAttribute("aria-describedby", "proposition-result");
  if (!resultDialog.open) resultDialog.showModal();
  scheduleGameStateSave();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  chanceRevealTimer = window.setTimeout(() => {
    chanceRevealTimer = null;
    if (!resultDialog.open || !isChanceRevealPending) return;

    isChanceRevealPending = false;
    pendingChancePropositionId = "";
    const result = proposition.resolve(activePlayer, currentLocation);
    showResolvedProposition(proposition, result);
  }, reduceMotion ? 0 : 1300);
}

function openResultGift() {
  if (!resultGiftRequiresOpening || resultGiftOpenButton.disabled) return;

  resultGiftOpenButton.disabled = true;
  resultGiftOpenButton.classList.add("is-opening");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  resultGiftOpenTimer = window.setTimeout(() => {
    resultGiftOpenTimer = null;
    if (!resultDialog.open || !resultGiftRequiresOpening) return;

    resultGiftRequiresOpening = false;
    resultGift.hidden = true;
    resultEffectArt.hidden = !resultDialog.dataset.effect;
    resultDialogTitle.textContent = pendingResultTitle;
    resultDialogTitle.hidden = !pendingResultTitle;
    resultDialogContent.hidden = false;
    resultDialogContent.classList.remove("is-revealing");
    void resultDialogContent.offsetWidth;
    resultDialogContent.classList.add("is-revealing");
    resultDialog.setAttribute(
      "aria-describedby",
      "result-visibility-copy proposition-result",
    );
    resultDialogCloseButton.hidden = Boolean(pendingAccusation);
    resultGiftOpenButton.disabled = false;
    resultGiftOpenButton.setAttribute("aria-expanded", "true");

    if (resultDialogCloseButton.hidden) {
      accusationReadButton.focus();
    } else {
      resultDialogCloseButton.focus();
    }
  }, reduceMotion ? 0 : 480);
}

function restoreActivePlayerPanel(keepCurrentOffers = false) {
  locationPlayerForm.hidden = true;
  if (
    returnToPlayerSelectionAfterReadAloud &&
    !isRunningResultCloseAction &&
    !resultDialog.open &&
    !locationGiftDialog.open &&
    !gameEnded
  ) {
    returnToPlayerSelectionAfterReadAloud = false;
    isPlayerRoleVisible = false;
    prepareLocationPlayerSelection();
    return;
  }

  resetLocationGiftOffer();
  if (detectiveCollectionDialog.open) detectiveCollectionDialog.close();
  if (detectiveMailboxChatDialog.open) detectiveMailboxChatDialog.close();
  if (impostorObjectiveScreen.open) impostorObjectiveScreen.close();
  resetPropositionView(
    keepCurrentOffers || hasRemainingPropositionChoices(),
  );
  selectedPlayerConfirmation.hidden = !activePlayer;
  changePlayerButton.hidden = !activePlayer || gameEnded;
  gameEndedNotice.hidden = !gameEnded;
  showPropositionsButton.hidden =
    hasUsedProposition || currentVisitBlocked || gameEnded;
  if (
    gameEnded ||
    (returnToPlayerSelectionAfterReadAloud && isRunningResultCloseAction) ||
    !showPropositionsButton.hidden ||
    hasPendingLocationEffects()
  ) {
    locationVisitComplete.hidden = true;
  } else {
    showLocationVisitComplete();
  }
  detectiveAccusation.hidden = !(
    activePlayer &&
    activePlayer.role === "detective" &&
    currentLocation &&
    currentLocation.code === "3605" &&
    !gameEnded
  );
  updateActivePlayerDetails();
  updateMailboxChatPanel();
  if (gameEnded) {
    detectiveAccusation.hidden = true;
    gameEndedNotice.textContent = "Spelet är slut.";
  }
  if (activePlayer) {
    const focusTarget = !showPropositionsButton.hidden
      ? showPropositionsButton
      : !changePlayerButton.hidden
        ? changePlayerButton
        : locationTitle;
    focusTarget.focus();
  }
  scheduleGameStateSave();
}

function updateActivePlayerDetails() {
  updateLocationTools();
  toggleRoleVisibilityButton.hidden = !activePlayer;
  if (!activePlayer) {
    renderDetectiveCollection();
    activePlayerStatus.hidden = true;
    delete activePlayerStatus.dataset.playerColor;
    activePlayerStatusName.textContent = "";
    selectedPlayerRole.textContent = "";
    selectedPlayerRoleIcon.replaceChildren();
    selectedPlayerRoleIcon.hidden = true;
    return;
  }

  activePlayerStatus.hidden = false;
  activePlayerStatus.dataset.playerColor = activePlayer.color;
  activePlayerStatusName.textContent = activePlayer.name;
  toggleRoleVisibilityButton.setAttribute("aria-pressed", String(isPlayerRoleVisible));
  toggleRoleVisibilityButton.setAttribute(
    "aria-label",
    isPlayerRoleVisible ? "Dölj roll" : "Visa roll",
  );
  toggleRoleVisibilityButton.querySelector("span").textContent =
    isPlayerRoleVisible ? "◉" : "○";
  if (!isPlayerRoleVisible) {
    selectedPlayerRole.textContent = "Roll: dold";
    selectedPlayerRoleIcon.replaceChildren();
    selectedPlayerRoleIcon.hidden = true;
    renderDetectiveCollection();
    return;
  }

  const roleIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  roleIcon.setAttribute("viewBox", "0 0 64 64");
  roleIcon.setAttribute("aria-hidden", "true");
  roleIcon.setAttribute("focusable", "false");
  roleIcon.innerHTML = roleDetails[activePlayer.role].icon;
  selectedPlayerRoleIcon.replaceChildren(roleIcon);
  selectedPlayerRoleIcon.dataset.role = activePlayer.role;
  selectedPlayerRoleIcon.hidden = false;
  renderDetectiveCollection();

  const role = roleDetails[activePlayer.role].name;
  const glassCount = activePlayer.magnifyingGlassCount;
  selectedPlayerRole.textContent =
    activePlayer.role === "impostor"
      ? `Roll: ${role}.`
      : `Roll: ${role}${glassCount ? ` · ${glassCount} förstoringsglas` : ""}.`;
}

function updateLocationTools() {
  const canUseTools = Boolean(activePlayer && !gameEnded);
  locationTools.hidden = !canUseTools;
  showImpostorObjectiveButton.hidden =
    !canUseTools || !isPlayerRoleVisible || activePlayer.role !== "impostor";
  openDetectiveCollectionButton.hidden =
    !canUseTools || !isPlayerRoleVisible || activePlayer.role !== "detective";
  openDetectiveChatButton.hidden =
    !canUseTools ||
    !isPlayerRoleVisible ||
    activePlayer.role !== "detective" ||
    !currentLocation ||
    currentLocation.code !== "9272";

  if (!canUseTools || !isPlayerRoleVisible) {
    if (detectiveCollectionDialog.open) detectiveCollectionDialog.close();
    if (detectiveMailboxChatDialog.open) detectiveMailboxChatDialog.close();
    if (impostorObjectiveScreen.open) impostorObjectiveScreen.close();
  }
}

function openDetectiveCollection() {
  if (
    !activePlayer ||
    activePlayer.role !== "detective" ||
    !isPlayerRoleVisible ||
    gameEnded
  ) {
    return;
  }
  detectiveCollectionDialog.showModal();
  detectiveCollectionDialog.querySelector("[data-close-tool-dialog]").focus();
}

function openDetectiveMailboxChat() {
  if (
    !activePlayer ||
    activePlayer.role !== "detective" ||
    !isPlayerRoleVisible ||
    !currentLocation ||
    currentLocation.code !== "9272" ||
    gameEnded
  ) {
    return;
  }
  detectiveMailboxChatDialog.showModal();
  detectiveMailboxChatDialog.querySelector("[data-close-tool-dialog]").focus();
}

function updateImpostorObjective() {
  impostorObjectiveList.replaceChildren();
  impostorObjectiveTitle.textContent = "Ditt uppdrag";
  const currentProgress = impostorProgressByPlayerId.get(activePlayer.id);
  if (!currentProgress) {
    throw new Error("The active Impostor has no route progress.");
  }
  checkpointLocations.forEach((location) => {
    const locationItem = document.createElement("li");
    const visited = currentProgress.visitedLocations.has(location.code);
    locationItem.classList.toggle("is-visited", visited);
    const locationIcon = createLocationIcon(location, "objective-location-icon");
    const locationName = document.createElement("span");
    locationName.className = "objective-location-name";
    locationName.textContent = formatLocationName(location);
    const locationStatus = document.createElement("strong");
    locationStatus.className = "objective-location-status";
    locationStatus.textContent = visited ? "Besökt" : "Inte besökt";
    locationItem.append(locationIcon, locationName, locationStatus);
    impostorObjectiveList.append(locationItem);
  });

  const returnItem = document.createElement("li");
  returnItem.classList.toggle("is-visited", currentProgress.returnedToTownSquare);
  returnItem.append(
    createLocationIcon(
      checkpointLocations.find((location) => location.code === "3605"),
      "objective-location-icon",
    ),
  );
  const returnName = document.createElement("span");
  returnName.className = "objective-location-name";
  returnName.textContent = "Återvänd till Torget";
  const returnStatus = document.createElement("strong");
  returnStatus.className = "objective-location-status";
  returnStatus.textContent = currentProgress.returnedToTownSquare
    ? "Klart"
    : "Återstår";
  returnItem.append(returnName, returnStatus);
  impostorObjectiveList.append(returnItem);

  if (currentProgress.requiredRepeatLocationCode) {
    const requiredLocation = checkpointLocations.find(
      (location) => location.code === currentProgress.requiredRepeatLocationCode,
    );
    if (requiredLocation) {
      const repeatItem = document.createElement("li");
      repeatItem.classList.toggle(
        "is-visited",
        currentProgress.requiredRepeatLocationComplete,
      );
      repeatItem.append(
        createLocationIcon(requiredLocation, "objective-location-icon"),
      );
      const repeatName = document.createElement("span");
      repeatName.className = "objective-location-name";
      repeatName.textContent = `Återbesök ${formatLocationName(requiredLocation)}`;
      const repeatStatus = document.createElement("strong");
      repeatStatus.className = "objective-location-status";
      repeatStatus.textContent = currentProgress.requiredRepeatLocationComplete
        ? "Klart"
        : "Återstår";
      repeatItem.append(repeatName, repeatStatus);
      impostorObjectiveList.append(repeatItem);
    }
  }

  const locationsStillNeeded = checkpointLocations.filter(
    (location) => !currentProgress.visitedLocations.has(location.code),
  );
  const repeatLocationStillNeeded = Boolean(
    currentProgress.requiredRepeatLocationCode &&
      !currentProgress.requiredRepeatLocationComplete,
  );
  if (currentProgress.returnedToTownSquare) {
    impostorObjectivePrompt.textContent = "Du har slutfört ditt uppdrag.";
  } else if (locationsStillNeeded.length || repeatLocationStillNeeded) {
    impostorObjectivePrompt.textContent =
      `Besök alla platser${repeatLocationStillNeeded ? " och återbesök den angivna platsen" : ""} och återvänd till Torget. Du har ${locationsStillNeeded.length} platser kvar.`;
  } else {
    impostorObjectivePrompt.textContent =
      "Du har besökt alla platser. Gå tillbaka till Torget för att slutföra ditt uppdrag.";
  }
}

function updateMailboxChatPanel() {
  const isDetectiveAtMailboxes = Boolean(
    activePlayer &&
      activePlayer.role === "detective" &&
      isPlayerRoleVisible &&
      currentLocation &&
      currentLocation.code === "9272" &&
      !gameEnded,
  );
  detectiveMailboxChat.hidden = !isDetectiveAtMailboxes || mailboxChatDisabledForCurrentVisit;
  detectiveMailboxChatBlocked.hidden =
    !isDetectiveAtMailboxes || !mailboxChatDisabledForCurrentVisit;
  openDetectiveChatButton.hidden = !isDetectiveAtMailboxes;
  if (!isDetectiveAtMailboxes && detectiveMailboxChatDialog.open) {
    detectiveMailboxChatDialog.close();
  }

  if (!isDetectiveAtMailboxes) return;
  if (mailboxChatDisabledForCurrentVisit) {
    detectiveMailboxChatBlocked.textContent =
      mailboxChatBlockedMessage ||
      "Gruppchatten är blockerad vid det här besöket. Övriga funktioner vid brevlådorna fungerar som vanligt.";
    return;
  }

  detectiveMailboxMessageList.replaceChildren();
  detectiveMailboxMessages.forEach((message) => {
    const item = document.createElement("li");
    item.textContent = message;
    detectiveMailboxMessageList.append(item);
  });
}

function showImpostorObjective() {
  if (!activePlayer || activePlayer.role !== "impostor" || gameEnded) return;

  updateImpostorObjective();
  impostorObjectiveScreen.showModal();
  impostorObjectiveTitle.focus({ preventScroll: true });
}

function hideImpostorObjective() {
  if (impostorObjectiveScreen.open) impostorObjectiveScreen.close();
  showImpostorObjectiveButton.focus();
}

function hasPendingLocationEffects() {
  return Boolean(
    !currentVisitEffectsResolved &&
      (currentVisitPoisonLocationCode ||
        (activePlayer &&
          activePlayer.healingHousesRemaining > 0 &&
          isHouseLocation(currentLocation))),
  );
}

function resolveCurrentLocationEffects(onClose = restoreActivePlayerPanel) {
  if (!activePlayer || !currentLocation) {
    onClose();
    return;
  }
  if (currentVisitEffectsResolved) {
    onClose();
    return;
  }
  currentVisitEffectsResolved = true;

  const messages = [];
  let publicMessage = "";
  let poisonTriggered = false;
  const poisonLocationCode = currentVisitPoisonLocationCode;
  currentVisitPoisonLocationCode = "";

  if (poisonLocationCode && activePoisonBottles.delete(poisonLocationCode)) {
    poisonTriggered = true;
    recordLocationActivity(currentLocation, "En giftflaska utlöstes.");
    if (Math.random() < 0.5) {
      if (activePlayer.healingHousesRemaining > 0) {
        activePlayer.healingHousesRemaining = 0;
      } else {
        currentVisitBlocked = true;
        showPropositionsButton.hidden = true;
        publicMessage = recordImpostorKill(activePlayer, "poison");
      }
    }
  }

  if (
    !publicMessage &&
    isHouseLocation(currentLocation) &&
    activePlayer.healingHousesRemaining > 0
  ) {
    activePlayer.healingHousesRemaining -= 1;
    if (activePlayer.healingHousesRemaining === 0 && !poisonTriggered) {
      messages.push("Din läkande dryck har nått slutet på sin verkan och är nu förbrukad.");
    }
  }

  if (publicMessage) {
    showPropositionResult(publicMessage, true, "", onClose, false, "poison");
  } else if (messages.length) {
    showPropositionResult(
      messages.join("\n\n"),
      false,
      "Hemlig information",
      onClose,
      false,
      "poison",
    );
  } else {
    onClose();
  }
}

function closePropositionResult() {
  if (hasUsedProposition && hasPendingLocationEffects()) {
    resolveCurrentLocationEffects();
  } else {
    restoreActivePlayerPanel();
  }
}

function showBlockedVisit(
  message,
  onClose = restoreActivePlayerPanel,
  effect = "",
) {
  currentVisitBlocked = true;
  showPropositionResult(
    message,
    false,
    "Inga förslag den här gången",
    onClose,
    true,
    effect,
  );
}

function resetLocationGiftOffer() {
  if (locationGiftOpenTimer !== null) {
    window.clearTimeout(locationGiftOpenTimer);
    locationGiftOpenTimer = null;
  }
  currentPendingLocationGift = null;
  if (locationGiftDialog.open) locationGiftDialog.close();
  locationGiftDialog.classList.remove("is-opening");
  openLocationGiftButton.hidden = false;
  openLocationGiftButton.disabled = false;
  openLocationGiftButton.setAttribute("aria-expanded", "false");
  passLocationGiftButton.hidden = false;
  passLocationGiftButton.disabled = false;
  discardLocationGiftButton.hidden = true;
  discardLocationGiftButton.disabled = false;
}

function showLocationGiftOffer(gift) {
  if (!gift || !activePlayer) return;

  restoreActivePlayerPanel();
  currentPendingLocationGift = gift;
  locationGiftDialog.classList.remove("is-opening");
  locationGiftIllustration.replaceChildren(createPropositionIcon("gift"));
  const isImpostor = activePlayer.role === "impostor";
  locationGiftCopy.textContent = isImpostor
    ? "Eftersom du är Impostor kan du kasta bort en present så att ingen annan får den."
    : "En present väntar här. Du kan ta emot den eller låta nästa spelare välja.";
  openLocationGiftButton.hidden = isImpostor;
  passLocationGiftButton.hidden = isImpostor;
  discardLocationGiftButton.hidden = !isImpostor;
  openLocationGiftButton.disabled = false;
  showPropositionsButton.hidden = true;
  changePlayerButton.hidden = true;
  if (!locationGiftDialog.open) locationGiftDialog.showModal();
  (isImpostor ? discardLocationGiftButton : openLocationGiftButton).focus();
}

function openLocationGift() {
  if (!currentPendingLocationGift || !activePlayer || locationGiftOpenTimer !== null) return;

  openLocationGiftButton.disabled = true;
  passLocationGiftButton.disabled = true;
  locationGiftDialog.classList.add("is-opening");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  locationGiftOpenTimer = window.setTimeout(() => {
    locationGiftOpenTimer = null;
    if (!currentPendingLocationGift) return;
    resolveOpenedLocationGift();
  }, reduceMotion ? 0 : 560);
}

function passLocationGift() {
  const gift = currentPendingLocationGift;
  if (!gift || !activePlayer || activePlayer.role === "impostor") return;

  if (!(gift.source.passedBy instanceof Set)) {
    gift.source.passedBy = new Set();
  }
  gift.source.passedBy.add(activePlayer.id);
  recordLocationActivity(currentLocation, "En present lämnades vidare.");
  const eligiblePlayers = gamePlayers.filter(
    (player) => player.id !== gift.giverId,
  );
  const passedByEveryone = eligiblePlayers.every((player) =>
    gift.source.passedBy.has(player.id),
  );
  if (passedByEveryone) removePendingLocationGift(gift);

  resetLocationGiftOffer();
  showPropositionResult(
    passedByEveryone
      ? "Ingen tog emot presenten. Den försvinner."
      : "Du passar vidare presenten. Nästa spelare på platsen får välja.",
    false,
    passedByEveryone ? "Presenten försvann" : "Presenten lämnas vidare",
    restoreActivePlayerPanel,
    false,
    "gift",
  );
}

function resolveOpenedLocationGift() {
  if (!currentPendingLocationGift || !activePlayer || !currentLocation) return;
  const gift = currentPendingLocationGift;
  const player = activePlayer;
  removePendingLocationGift(gift);
  recordLocationActivity(currentLocation, "En present öppnades.");
  resetLocationGiftOffer();
  const continueVisit = () => {
    if (currentVisitBlocked && hasPendingLocationEffects()) {
      resolveCurrentLocationEffects();
    } else {
      restoreActivePlayerPanel();
    }
  };

  if (player.role === "impostor") {
    showPropositionResult(
      "Du kastade bort presenten. Ingen annan får den.",
      false,
      "Presenten kastades bort",
      continueVisit,
    );
    return;
  }

  if (gift.kind === "cursed") {
    resolveCursedPresent(player, continueVisit, gift);
    return;
  }

  if (gift.kind !== "clue") {
    throw new Error(`Unknown present kind: ${gift.kind}`);
  }

  if (nextClueGiftBurned) {
    nextClueGiftBurned = false;
    showPropositionResult(
      "Impostorn brände presenten innan du kunde ta emot innehållet.",
      false,
      "Presenten brann upp",
      continueVisit,
      false,
      "burning-gift",
    );
    return;
  }

  if (player.role === "detective") {
    showClueCollectionResult(
      gift.clue,
      `Du fick en ledtråd från en annan Detektiv:\n${gift.clue.text}`,
      "Ny ledtråd i samlingen",
      continueVisit,
      "gift",
    );
    return;
  }

  player.magnifyingGlassCount = Math.max(1, player.magnifyingGlassCount);
  player.role = "detective";
  const restrictionNotice =
    currentLocation.code === "9272" ? tryApplyMailboxChatRestriction(player) : "";
  updateActivePlayerDetails();
  updateMailboxChatPanel();
  showPropositionResult(
    `Presenten innehöll ett förstoringsglas. Du är nu Detektiv.${restrictionNotice ? `\n\n${restrictionNotice}` : ""}`,
    false,
    "Förstoringsglas",
    continueVisit,
    false,
    "spyglass",
  );
}

function resolveCursedPresent(player, continueVisit, gift) {
  const sender = gamePlayers.find((candidate) => candidate.id === gift.giverId);
  if (!sender || sender.role !== "impostor") {
    throw new Error("Could not identify the Impostor who planted the cursed present.");
  }

  if (player.role === "detective") {
    const clueIndex = player.clothingClues.length
      ? Math.floor(Math.random() * player.clothingClues.length)
      : -1;
    const clue = player.clothingClues[clueIndex];
    if (clue) {
      player.knownClothingClueIds.delete(clue.id);
      player.clothingClues.splice(clueIndex, 1);
    }
    renderDetectiveCollection();
    showPropositionResult(
      clue
        ? `Kolpresenten skickades av Impostorn och förstörde en ledtråd ur din samling: ${clue.text}`
        : "Kolpresenten skickades av Impostorn, men din samling var tom.",
      false,
      "Kolpresent",
      continueVisit,
      false,
      "cursed-gift",
    );
    resultDialogCloseButton.textContent = "Okej";
    return;
  }

  currentVisitBlocked = true;
  currentVisitEffectsResolved = true;
  const deathMessage = recordImpostorKill(player, "cursed-present");
  showPropositionResult(
    "Kolpresenten skickades av Impostorn.",
    false,
    "Kolpresent avslöjad",
    () =>
      showPropositionResult(
        deathMessage,
        true,
        "En present utlöstes",
        continueVisit,
        false,
        "cursed-gift",
      ),
    false,
    "cursed-gift",
  );
}

function discardLocationGift() {
  if (
    !currentPendingLocationGift ||
    !activePlayer ||
    activePlayer.role !== "impostor"
  ) {
    return;
  }
  removePendingLocationGift(currentPendingLocationGift);
  resetLocationGiftOffer();
  showPropositionResult(
    "Du kastade bort presenten. Du får inget innehåll.",
    false,
    "Presenten kastades bort",
    restoreActivePlayerPanel,
  );
}

function showMessageComposer(mode, proposition = null) {
  currentTargetProposition = proposition;
  targetMode = mode;
  selectedPlayerConfirmation.hidden = true;
  propositionView.hidden = false;
  propositionList.hidden = true;
  propositionNote.hidden = true;
  propositionTargetStep.hidden = false;
  propositionTitle.textContent =
    mode === "message"
      ? "Stoppa Impostorns nästa besök"
      : "Skriv i detektivchatten";
  propositionTargetList.hidden = true;
  propositionMessageForm.hidden = false;
  const isMailboxChat = mode === "mailbox-chat";
  mailboxChatCompose.hidden = !isMailboxChat;
  propositionMessageLabel.hidden = isMailboxChat;
  propositionMessageInput.hidden = isMailboxChat;
  sendPrivateMessageButton.hidden = isMailboxChat;
  propositionMessageFeedback.hidden = true;
  propositionMessageFeedback.textContent = "";
  propositionMessageLabel.textContent =
    mode === "message"
      ? "Hemligt meddelande till Impostorn"
      : "Anonymt meddelande";
  propositionMessageForm.reset();
  if (isMailboxChat) {
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Välj en spelare";
    chatSuspectPlayer.replaceChildren(defaultOption);
    gamePlayers
      .filter((player) => player.id !== activePlayer.id)
      .forEach((player) => {
        const option = document.createElement("option");
        option.value = player.id;
        option.textContent = player.name;
        chatSuspectPlayer.append(option);
      });
    mailboxChatCompose.querySelector('[data-chat-action="share-clue"]').disabled =
      activePlayer.clothingClues.length === 0;
  }
  cancelTargetChoiceButton.hidden = Boolean(proposition) && mode !== "mailbox-chat";
  cancelTargetChoiceButton.textContent =
    mode === "mailbox-chat" ? "Tillbaka till förslagen" : "Avbryt";
  if (isMailboxChat) {
    mailboxChatCompose.querySelector('[data-chat-action="suspect"]').focus();
  } else {
    propositionMessageInput.focus();
  }
}

function showTargetChoices(proposition) {
  targetMode = proposition.targetType || "player";
  if (targetMode === "message" || targetMode === "mailbox-chat") {
    showMessageComposer(targetMode, proposition);
    return;
  }

  currentTargetProposition = proposition;
  propositionList.hidden = true;
  propositionNote.hidden = true;
  const isLocationTarget =
    targetMode === "location" ||
    targetMode === "any-location" ||
    targetMode === "gift-location";
  const isClueGiftChoice = targetMode === "clue-gift";
  propositionTitle.textContent =
    targetMode === "player"
      ? proposition.targetTitle || "Byt plats"
      : isClueGiftChoice
        ? proposition.targetTitle || "Välj en ledtråd att skicka"
      : isLocationTarget
        ? proposition.targetTitle ||
          (targetMode === "location" ? "Välj ett hus" : "Välj en plats")
        : "Välj ett mål";
  propositionTargetStep.hidden = false;
  propositionMessageForm.hidden = true;
  cancelTargetChoiceButton.hidden = true;
  propositionMessageFeedback.hidden = true;
  propositionMessageFeedback.textContent = "";
  propositionTargetList.hidden = false;
  propositionTargetList.replaceChildren();
  if (targetMode === "player") {
    gamePlayers
      .filter((player) => player.id !== activePlayer.id)
      .forEach((player) => {
        const targetButton = document.createElement("button");
        targetButton.className = "proposition-target";
        targetButton.type = "button";
        targetButton.dataset.playerId = player.id;
        targetButton.textContent = player.name;
        propositionTargetList.append(targetButton);
      });
  } else if (isClueGiftChoice) {
    activePlayer.clothingClues.forEach((clue) => {
      const targetButton = document.createElement("button");
      targetButton.className = "proposition-target proposition-target-clue";
      targetButton.type = "button";
      targetButton.dataset.clueId = clue.id;
      targetButton.append(
        createClothingIcon(clue.clothingTypeId, clue.colorId, "collection-clue-icon"),
      );
      const label = document.createElement("span");
      label.textContent = clue.text;
      targetButton.append(label);
      propositionTargetList.append(targetButton);
    });
  } else if (isLocationTarget) {
    checkpointLocations
      .filter((location) =>
        targetMode === "location"
          ? isHouseLocation(location)
          : targetMode === "gift-location"
            ? location.code !== currentLocation.code &&
              !pendingCluePresents.has(location.code) &&
              !pendingCursedPresents.has(location.code)
            : !activePoisonBottles.has(location.code),
      )
      .forEach((location) => {
        const targetButton = document.createElement("button");
        targetButton.className = "proposition-target proposition-target-location";
        targetButton.type = "button";
        targetButton.dataset.locationCode = location.code;
        targetButton.append(createInlineLocationLabel(location));
        propositionTargetList.append(targetButton);
      });
  }
  const firstTargetButton = propositionTargetList.querySelector("button");
  if (firstTargetButton) {
    firstTargetButton.focus();
  }
}

function prepareLocationPlayerSelection() {
  resetLocationGiftOffer();
  if (detectiveCollectionDialog.open) detectiveCollectionDialog.close();
  if (detectiveMailboxChatDialog.open) detectiveMailboxChatDialog.close();
  if (impostorObjectiveScreen.open) impostorObjectiveScreen.close();
  activePlayer = null;
  locationVisitComplete.hidden = true;
  hasUsedProposition = false;
  propositionsAllowedThisVisit = 1;
  usedPropositionsThisVisit = 0;
  usedPropositionIds.clear();
  currentVisitBlocked = false;
  currentVisitEffectsResolved = true;
  mailboxChatDisabledForCurrentVisit = false;
  locationFeedback.hidden = true;
  selectedPlayerConfirmation.hidden = true;
  updateLocationTools();
  activePlayerStatus.hidden = true;
  delete activePlayerStatus.dataset.playerColor;
  activePlayerStatusName.textContent = "";
  selectedPlayerRole.textContent = "";
  selectedPlayerRoleIcon.replaceChildren();
  selectedPlayerRoleIcon.hidden = true;
  toggleRoleVisibilityButton.hidden = true;
  isPlayerRoleVisible = false;
  detectiveMailboxChat.hidden = true;
  detectiveMailboxChatBlocked.hidden = true;
  delete selectedPlayerConfirmation.dataset.playerColor;
  gameEndedNotice.hidden = true;
  detectiveAccusation.hidden = true;
  beginDetectiveAccusationButton.hidden = false;
  detectiveAccusationForm.hidden = true;
  detectiveAccusationForm.reset();
  detectiveAccusationFeedback.hidden = true;
  detectiveAccusationFeedback.textContent = "";
  showPropositionsButton.hidden = false;
  changePlayerButton.hidden = true;
  resetPropositionView();
  locationPlayerForm.hidden = gamePlayers.length === 0;
  locationNoGame.hidden = gamePlayers.length > 0;
  continueAsPlayerButton.disabled = true;
  activePlayerList.replaceChildren();

  gamePlayers.forEach((player, index) => {
    const choiceButton = document.createElement("button");
    choiceButton.className = "player-choice";
    choiceButton.type = "button";
    choiceButton.dataset.playerId = player.id;
    choiceButton.dataset.playerColor = player.color;
    choiceButton.setAttribute("aria-pressed", "false");

    const number = document.createElement("span");
    number.className = "player-choice-number";
    number.textContent = String(index + 1);

    const name = document.createElement("span");
    name.className = "player-choice-name";
    name.textContent = player.name;

    choiceButton.append(number, name);
    activePlayerList.append(choiceButton);
  });
}

function showLocation(locationCode, updateUrl = true) {
  if (pendingAccusation) {
    propositionNote.textContent = "Läs upp anklagelsen innan du går vidare.";
    propositionNote.hidden = false;
    accusationReadButton.focus();
    return;
  }

  const selectedLocation = checkpointLocations.find((place) => place.code === locationCode);
  currentLocation = selectedLocation || null;
  if (selectedLocation) {
    renderLocationIllustration(locationIllustration, selectedLocation);
  } else {
    locationIllustration.replaceChildren();
  }
  locationIllustration.classList.remove("is-entering");
  void locationIllustration.offsetWidth;
  locationIllustration.classList.add("is-entering");
  locationTitle.textContent = selectedLocation ? selectedLocation.name : "Okänd plats";
  locationSubtitle.textContent = selectedLocation
    ? selectedLocation.subtitle
    : "Platskoden är inte giltig.";
  locationSubtitle.hidden = !locationSubtitle.textContent;
  prepareLocationPlayerSelection();
  showScreen(locationScreen);
  locationCard.classList.remove("is-entering");
  void locationCard.offsetWidth;
  locationCard.classList.add("is-entering");

  locationSwitcher.querySelectorAll("button").forEach((button) => {
    if (button.dataset.locationCode === locationCode) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  if (updateUrl && selectedLocation) {
    updateLocationUrl(selectedLocation.code);
  }

  locationTitle.focus({ preventScroll: true });
}

function showHome() {
  if (pendingAccusation) {
    propositionNote.textContent = "Läs upp anklagelsen innan du går vidare.";
    propositionNote.hidden = false;
    accusationReadButton.focus();
    return;
  }

  updateLocationUrl("");
  showScreen(activeHomeScreen);
  activePlayerStatus.hidden = true;
  locationSwitcher.querySelectorAll("button").forEach((button) => {
    button.removeAttribute("aria-current");
  });
  homeButton.setAttribute("aria-current", "page");

  let homeFocusTarget = document.querySelector("#page-title");
  if (activeHomeScreen === roleRevealScreen) {
    if (!gameReadyView.hidden) {
      homeFocusTarget = document.querySelector("#ready-title");
    } else if (!roleView.hidden) {
      homeFocusTarget = roleTitle;
    } else if (!handoffView.hidden) {
      homeFocusTarget = handoffTitle;
    }
  }

  homeFocusTarget.focus({ preventScroll: true });
}

function getPlayerRows() {
  return Array.from(playerList.querySelectorAll("[data-player-row]"));
}

function updateFirstPlayerOptions() {
  const selectedPlayer = firstPlayerSelect.value;
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Välj en spelare";
  firstPlayerSelect.replaceChildren(defaultOption);

  getPlayerRows().forEach((row, index) => {
    const playerId = row.dataset.playerId;
    const playerName = row.querySelector("input").value.trim();
    const option = document.createElement("option");
    option.value = playerId;
    option.textContent = playerName || `Spelare ${index + 1}`;
    firstPlayerSelect.append(option);
  });

  firstPlayerSelect.value = getPlayerRows().some((row) => row.dataset.playerId === selectedPlayer)
    ? selectedPlayer
    : "";
}

function updateStartingPlayerMode() {
  const youngestStarts = !randomStartingPlayerToggle.checked;
  youngestPlayerSettings.hidden = !youngestStarts;
  firstPlayerSelect.required = youngestStarts;
}

function refreshPlayerRows() {
  const rows = getPlayerRows();

  rows.forEach((row, index) => {
    const playerNumber = index + 1;
    const input = row.querySelector("input");
    const label = row.querySelector("label");
    let removeButton = row.querySelector(".remove-player");

    row.dataset.playerId = `player-${playerNumber}`;
    row.querySelector(".player-number").textContent = String(playerNumber);
    input.id = `player-name-${playerNumber}`;
    label.htmlFor = input.id;
    label.textContent = `Spelare ${playerNumber}`;
    const colorButton = row.querySelector(".player-color-button");
    const colorOptions = row.querySelector(".player-color-options");
    colorButton.setAttribute("aria-label", `Välj färg för Spelare ${playerNumber}`);
    colorButton.setAttribute("aria-controls", `player-color-options-${playerNumber}`);
    colorOptions.id = `player-color-options-${playerNumber}`;
    colorOptions.setAttribute("aria-label", `Färger för Spelare ${playerNumber}`);

    if (rows.length > MIN_PLAYER_COUNT && !removeButton) {
      removeButton = document.createElement("button");
      removeButton.className = "remove-player";
      removeButton.type = "button";
      removeButton.textContent = "−";
      row.append(removeButton);
    } else if (rows.length <= MIN_PLAYER_COUNT && removeButton) {
      removeButton.remove();
    }

    if (removeButton) {
      removeButton.setAttribute("aria-label", `Ta bort spelare ${playerNumber}`);
    }
  });

  updatePlayerColorOptions(rows);
  playerCount.textContent = `${rows.length} / ${MAX_PLAYER_COUNT}`;
  addPlayerButton.disabled = rows.length >= MAX_PLAYER_COUNT;
  updateFirstPlayerOptions();
}

function updatePlayerColorOptions(rows) {
  const assignedColors = new Set();

  rows.forEach((row, index) => {
    const preferredColor = row.dataset.playerColor || PLAYER_COLORS[index % PLAYER_COLORS.length].id;
    const selectedColor =
      PLAYER_COLORS.find((color) => color.id === preferredColor && !assignedColors.has(color.id)) ||
      PLAYER_COLORS.find((color) => !assignedColors.has(color.id));

    if (!selectedColor) {
      throw new Error("No unused player color is available.");
    }

    const colorButton = row.querySelector(".player-color-button");
    const colorOptions = row.querySelector(".player-color-options");
    const options = PLAYER_COLORS.map((color) => {
      const option = document.createElement("button");
      option.className = "player-color-option";
      option.type = "button";
      option.dataset.colorId = color.id;
      option.dataset.playerColor = color.id;
      option.setAttribute("aria-label", color.label);
      option.setAttribute("aria-pressed", String(color.id === selectedColor.id));
      const swatch = document.createElement("span");
      swatch.className = "player-color-swatch";
      swatch.setAttribute("aria-hidden", "true");
      option.append(swatch);
      return option;
    });
    colorOptions.replaceChildren(...options);
    colorButton.dataset.playerColor = selectedColor.id;
    colorButton.querySelector(".player-color-swatch").dataset.playerColor = selectedColor.id;
    row.dataset.playerColor = selectedColor.id;
    assignedColors.add(selectedColor.id);
  });
}

function addPlayerRow() {
  if (getPlayerRows().length >= MAX_PLAYER_COUNT) return;

  const row = document.createElement("div");
  row.className = "player-row";
  row.dataset.playerRow = "";

  const number = document.createElement("span");
  number.className = "player-number";
  number.setAttribute("aria-hidden", "true");

  const entry = document.createElement("div");
  entry.className = "player-entry";

  const label = document.createElement("label");
  label.className = "visually-hidden";
  const input = document.createElement("input");
  input.name = "players";
  input.type = "text";
  input.maxLength = 24;
  input.autocomplete = "off";
  input.placeholder = "Namn";

  const colorPicker = document.createElement("div");
  colorPicker.className = "player-color-picker";
  const colorButton = document.createElement("button");
  colorButton.className = "player-color-button";
  colorButton.type = "button";
  colorButton.setAttribute("aria-expanded", "false");
  const colorSwatch = document.createElement("span");
  colorSwatch.className = "player-color-swatch";
  colorSwatch.setAttribute("aria-hidden", "true");
  colorButton.append(colorSwatch);
  const colorOptions = document.createElement("div");
  colorOptions.className = "player-color-options";
  colorOptions.setAttribute("role", "group");
  colorOptions.hidden = true;
  colorPicker.append(colorButton, colorOptions);
  entry.append(label, input);
  row.append(number, entry, colorPicker);
  playerList.append(row);
  updateStartingPlayerMode();
  refreshPlayerRows();
  row.querySelector("input").focus();
}

function showFeedback(message, isError) {
  feedback.textContent = message;
  feedback.classList.toggle("setup-feedback-error", isError);
  feedback.hidden = false;
}

function clearFeedback() {
  feedback.hidden = true;
  feedback.textContent = "";
}

function shuffle(items) {
  const shuffledItems = [...items];

  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[swapIndex]] = [shuffledItems[swapIndex], shuffledItems[index]];
  }

  return shuffledItems;
}

function createGamePlayers() {
  const players = getPlayerRows().map((row) => ({
    id: row.dataset.playerId,
    name: row.querySelector("input").value.trim(),
    color: row.dataset.playerColor,
    role: "neighbour",
    magnifyingGlassCount: 0,
    canPostMailboxChat: true,
    doublePropositionNextVisit: false,
    healingHousesRemaining: 0,
    poisonBottleCount: 0,
    pendingBalconyReport: null,
    outfit: null,
    clothingClues: [],
    knownClothingClueIds: new Set(),
  }));
  const impostorId = shuffle(players.map((player) => player.id))[0];
  const impostor = players.find((player) => player.id === impostorId);
  if (!impostor) throw new Error("Could not assign the game's Impostor.");
  impostor.role = "impostor";

  assignClothingOutfits(players);
  assignClothingClues(players);
  return players;
}

function getClothingGroupSizes(playerCount) {
  if (playerCount === 4) return [2, 2];
  const sizes = [];
  let remaining = playerCount;
  while (remaining > 0) {
    if (remaining === 4) {
      sizes.push(2, 2);
      break;
    }
    if (remaining === 1) {
      sizes[sizes.length - 1] -= 1;
      sizes.push(2);
      break;
    }
    const size = Math.min(3, remaining);
    sizes.push(size);
    remaining -= size;
  }
  return sizes;
}

function assignClothingOutfits(players) {
  let outfits = [];
  for (let attempt = 0; attempt < 1000; attempt += 1) {
    outfits = players.map(() => ({}));
    CLOTHING_TYPES.forEach((type) => {
      const shuffledPlayers = shuffle(players.map((_, index) => index));
      const colors = shuffle(CLOTHING_COLORS);
      let groupStart = 0;
      getClothingGroupSizes(players.length).forEach((groupSize, groupIndex) => {
        const color = colors[groupIndex];
        shuffledPlayers
          .slice(groupStart, groupStart + groupSize)
          .forEach((playerIndex) => {
            outfits[playerIndex][type.id] = color.id;
          });
        groupStart += groupSize;
      });
    });

    const distinctOutfits = new Set(
      outfits.map((outfit) =>
        CLOTHING_TYPES.map((type) => outfit[type.id]).join(":"),
      ),
    );
    if (distinctOutfits.size === players.length) break;
    outfits = [];
  }

  if (outfits.length !== players.length) {
    throw new Error("Could not generate unique, fairly shared player outfits.");
  }
  players.forEach((player, index) => {
    player.outfit = outfits[index];
  });
}

function assignClothingClues(players) {
  clothingCluesByLocation.clear();
  const impostor = players.find((player) => player.role === "impostor");
  if (!impostor) throw new Error("A single Impostor is required to create clothing clues.");

  const shuffledTypes = shuffle(CLOTHING_TYPES);
  checkpointLocations.forEach((location, index) => {
    const type = shuffledTypes[index];
    const colorId = impostor.outfit[type.id];
    const color = CLOTHING_COLOR_BY_ID.get(colorId);
    const clue = {
      id: `clothing:${location.code}`,
      clothingTypeId: type.id,
      colorId,
      sourceLocationCode: location.code,
      text: `Impostorn bär ${type.plural ? color.plural : color.label} ${type.label}.`,
    };
    clothingCluesByLocation.set(location.code, clue);
  });
}

function showHandoff() {
  const player = gamePlayers[currentRevealIndex];
  if (roleGiftOpenTimer !== null) {
    window.clearTimeout(roleGiftOpenTimer);
    roleGiftOpenTimer = null;
  }
  handoffProgress.textContent = `${currentRevealIndex + 1} / ${gamePlayers.length}`;
  handoffPlayer.textContent = player.name;
  handoffPlayer.dataset.playerColor = player.color;
  handoffView.dataset.playerColor = player.color;
  roleGiftInstruction.textContent =
    `När du är ensam, välj en av ${roleGiftPool.length} presenter under granen.`;
  roleGiftChoices.replaceChildren();
  roleGiftPool.forEach((gift, index) => {
    const giftButton = document.createElement("button");
    giftButton.className = "role-gift-choice";
    giftButton.type = "button";
    giftButton.dataset.roleGift = "";
    giftButton.dataset.giftIndex = String(index);
    giftButton.dataset.design = String(gift.design);
    giftButton.setAttribute("aria-label", `Välj en av ${roleGiftPool.length} presenter, nummer ${index + 1}`);

    const illustration = document.createElement("span");
    illustration.className = "gift-illustration";
    illustration.setAttribute("aria-hidden", "true");
    const bow = document.createElement("span");
    bow.className = "gift-bow";
    illustration.append(bow);

    const number = document.createElement("span");
    number.className = "role-gift-number";
    number.textContent = String(index + 1);
    giftButton.append(illustration, number);
    roleGiftChoices.append(giftButton);
  });
  showScreen(roleRevealScreen);
  handoffView.hidden = false;
  roleView.hidden = true;
  gameReadyView.hidden = true;
  handoffTitle.focus({ preventScroll: true });
  scheduleGameStateSave();
}

function openRoleGift(event) {
  const giftButton = event.target.closest("[data-role-gift]");
  if (!giftButton || roleGiftOpenTimer !== null) return;

  const giftIndex = Number(giftButton.dataset.giftIndex);
  if (!Number.isInteger(giftIndex) || !roleGiftPool[giftIndex]) return;

  roleGiftPool.splice(giftIndex, 1);
  roleGiftChoices.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
  });
  giftButton.classList.add("is-opening");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  roleGiftOpenTimer = window.setTimeout(() => {
    roleGiftOpenTimer = null;
    revealCurrentRole();
  }, reduceMotion ? 0 : 480);
}

function revealCurrentRole() {
  const player = gamePlayers[currentRevealIndex];
  const role = roleDetails[player.role];

  roleProgress.textContent = `${currentRevealIndex + 1} / ${gamePlayers.length}`;
  rolePlayerBanner.textContent = player.name;
  rolePlayerBanner.dataset.playerColor = player.color;
  roleView.dataset.playerColor = player.color;
  roleArt.dataset.role = player.role;
  roleMark.innerHTML = role.icon;
  roleTitle.textContent = role.name;
  roleDescription.textContent = role.description;
  roleOutfitVisual.replaceChildren(
    createOutfitPreview(player, "", true),
  );
  roleOutfit.hidden = false;
  hideRoleButton.querySelector("span").textContent =
    currentRevealIndex === gamePlayers.length - 1 ? "Dölj min roll" : "Dölj och lämna över";

  handoffView.hidden = true;
  roleView.hidden = false;
  roleTitle.focus({ preventScroll: true });
  scheduleGameStateSave();
}

function showGameReady() {
  handoffView.hidden = true;
  roleView.hidden = true;
  gameReadyView.hidden = false;
  const startingPlayer = gamePlayers.find((player) => player.id === startingPlayerId);
  firstTurnMessage.textContent = `${startingPlayerName} börjar!`;
  firstTurnMessage.dataset.playerColor = startingPlayer.color;
  gameReadyView.dataset.playerColor = startingPlayer.color;
  document.querySelector("#ready-title").focus({ preventScroll: true });
  scheduleGameStateSave();
}

function hideCurrentRole() {
  roleView.hidden = true;
  roleTitle.textContent = "";
  roleDescription.textContent = "";
  roleOutfitVisual.replaceChildren();
  roleOutfit.hidden = true;

  if (currentRevealIndex + 1 < gamePlayers.length) {
    currentRevealIndex += 1;
    showHandoff();
    return;
  }

  showGameReady();
}

playerList.addEventListener("input", () => {
  updateFirstPlayerOptions();
  clearFeedback();
});
randomStartingPlayerToggle.addEventListener("change", () => {
  updateStartingPlayerMode();
  clearFeedback();
});
playerList.addEventListener("click", (event) => {
  const colorOption = event.target.closest("[data-color-id]");
  if (colorOption) {
    const row = colorOption.closest("[data-player-row]");
    const previousColor = row.dataset.playerColor;
    const nextColor = colorOption.dataset.colorId;
    const colorOwner = getPlayerRows().find(
      (playerRow) => playerRow !== row && playerRow.dataset.playerColor === nextColor,
    );
    if (colorOwner) colorOwner.dataset.playerColor = previousColor;
    row.dataset.playerColor = nextColor;
    updatePlayerColorOptions(getPlayerRows());
    row.querySelector(".player-color-options").hidden = true;
    row.classList.remove("is-color-picker-open");
    const colorPickerButton = row.querySelector(".player-color-button");
    colorPickerButton.setAttribute("aria-expanded", "false");
    colorPickerButton.focus();
    clearFeedback();
    return;
  }

  const colorButton = event.target.closest(".player-color-button");
  if (colorButton) {
    const colorOptions = colorButton.nextElementSibling;
    const shouldOpen = colorOptions.hidden;
    playerList.querySelectorAll(".player-color-options").forEach((options) => {
      options.hidden = true;
      options.previousElementSibling.setAttribute("aria-expanded", "false");
      options.closest(".player-row").classList.remove("is-color-picker-open");
    });
    colorOptions.hidden = !shouldOpen;
    colorButton.setAttribute("aria-expanded", String(shouldOpen));
    colorButton.closest(".player-row").classList.toggle("is-color-picker-open", shouldOpen);
    if (shouldOpen) {
      colorOptions.querySelector('[aria-pressed="true"]').focus();
    }
    return;
  }

  const removeButton = event.target.closest(".remove-player");
  if (!removeButton || getPlayerRows().length <= 4) return;

  removeButton.closest("[data-player-row]").remove();
  refreshPlayerRows();
  clearFeedback();
});
playerList.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openOptions = playerList.querySelector(".player-color-options:not([hidden])");
  if (!openOptions) return;

  openOptions.hidden = true;
  openOptions.previousElementSibling.setAttribute("aria-expanded", "false");
  openOptions.closest(".player-row").classList.remove("is-color-picker-open");
  openOptions.previousElementSibling.focus();
  event.preventDefault();
});
document.addEventListener("click", (event) => {
  if (event.target.closest(".player-color-picker")) return;
  playerList.querySelectorAll(".player-color-options").forEach((options) => {
    options.hidden = true;
    options.previousElementSibling.setAttribute("aria-expanded", "false");
    options.closest(".player-row").classList.remove("is-color-picker-open");
  });
});

addPlayerButton.addEventListener("click", addPlayerRow);

setupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const rows = getPlayerRows();
  if (rows.length < MIN_PLAYER_COUNT || rows.length > MAX_PLAYER_COUNT) {
    showFeedback(`Spelet behöver ha mellan ${MIN_PLAYER_COUNT} och ${MAX_PLAYER_COUNT} spelare.`, true);
    return;
  }

  const emptyInput = rows.map((row) => row.querySelector("input")).find((input) => !input.value.trim());

  if (emptyInput) {
    showFeedback("Fyll i ett namn för varje spelare först.", true);
    emptyInput.focus();
    return;
  }

  if (!randomStartingPlayerToggle.checked && !firstPlayerSelect.value) {
    showFeedback("Välj vem som är yngst och börjar första turen.", true);
    firstPlayerSelect.focus();
    return;
  }

  experimentalMode = experimentalModeToggle.checked;
  visitHistory.clear();
  locationVisitHistory.clear();
  currentVisitRecord = null;
  detectiveTripwireSystems.clear();
  detectiveFootstepWarnings.clear();
  locationEventLog.length = 0;
  nextLocationEventId = 0;
  mailboxSnowPileBlocksRemaining = 0;
  mailboxChatBlockedMessage = "";
  totalConfirmedLocationVisits = 0;
  impostorProgressByPlayerId.clear();
  claimedMagnifyingGlassSources.clear();
  magnifyingGlassClaimsByHouse.clear();
  magnifyingGlassCardSeenByPlayer.clear();
  impostorFootstepEvents.length = 0;
  detectiveMailboxMessages.length = 0;
  activeTraps.clear();
  activeSnowstorms.clear();
  activePoisonBottles.clear();
  pendingCluePresents.clear();
  pendingCursedPresents.clear();
  clothingCluesByLocation.clear();
  nextClueGiftBurned = false;
  currentVisitPoisonLocationCode = "";
  currentVisitEffectsResolved = true;
  impostorNextVisitMessage = "";
  mailboxMagnifyingGlassReady = false;
  mailboxMagnifyingGlassClaimed = false;
  mailboxChatSabotagePending = false;
  mailboxChatDisabledForCurrentVisit = false;
  gameEnded = false;
  gameEndMessage = "";
  hasUsedProposition = false;
  propositionsAllowedThisVisit = 1;
  usedPropositionsThisVisit = 0;
  usedPropositionIds.clear();
  previouslyUsedPropositions.clear();
  propositionShuffleBags.clear();
  currentVisitBlocked = false;
  detectiveIdentityPendingReveal = "";
  pendingAccusation = null;
  suspicionsByTargetId.clear();
  pendingFakeDeath = null;
  returnToPlayerSelectionAfterReadAloud = false;
  isPlayerRoleVisible = true;
  gamePlayers = createGamePlayers();
  const impostor = gamePlayers.find((player) => player.role === "impostor");
  if (!impostor) throw new Error("The new game has no assigned Impostor.");
  impostorProgressByPlayerId.set(impostor.id, {
    visitedLocations: new Set(["3605"]),
    visitOrder: ["3605"],
    confirmedVisitCount: 0,
    returnedToTownSquare: false,
    returnToTownSquareNotified: false,
    firstLocationAfterTownSquareCode: "",
    requiredRepeatLocationCode: "",
    requiredRepeatLocationComplete: true,
  });
  roleGiftPool = shuffle(
    Array.from({ length: gamePlayers.length }, (_, index) => ({
      design: (index % 4) + 1,
    })),
  );
  const startingPlayer =
    randomStartingPlayerToggle.checked
      ? gamePlayers[Math.floor(Math.random() * gamePlayers.length)]
      : gamePlayers.find((player) => player.id === firstPlayerSelect.value);
  startingPlayerName = startingPlayer.name;
  startingPlayerId = startingPlayer.id;
  currentRevealIndex = 0;
  clearFeedback();
  showHandoff();
});

announcementSoundToggle.addEventListener("click", () => {
  if (!AnnouncementAudioContext) return;

  announcementSoundEnabled = !announcementSoundEnabled;
  updateAnnouncementSoundToggle();
  if (!announcementSoundEnabled) return;

  if (!announcementAudioContext) {
    announcementAudioContext = new AnnouncementAudioContext();
  }
  if (announcementAudioContext.state !== "running") {
    announcementAudioContext.resume().catch((error) => {
      console.error("Could not start the announcement audio.", error);
    });
  }
});
roleGiftChoices.addEventListener("click", openRoleGift);
hideRoleButton.addEventListener("click", hideCurrentRole);
document.querySelector("#new-game-button").addEventListener("click", () => {
  gamePlayers = [];
  roleGiftPool = [];
  visitHistory.clear();
  locationVisitHistory.clear();
  currentVisitRecord = null;
  detectiveTripwireSystems.clear();
  detectiveFootstepWarnings.clear();
  locationEventLog.length = 0;
  nextLocationEventId = 0;
  mailboxSnowPileBlocksRemaining = 0;
  mailboxChatBlockedMessage = "";
  totalConfirmedLocationVisits = 0;
  impostorProgressByPlayerId.clear();
  claimedMagnifyingGlassSources.clear();
  magnifyingGlassClaimsByHouse.clear();
  magnifyingGlassCardSeenByPlayer.clear();
  impostorFootstepEvents.length = 0;
  detectiveMailboxMessages.length = 0;
  activeTraps.clear();
  activeSnowstorms.clear();
  activePoisonBottles.clear();
  pendingCluePresents.clear();
  pendingCursedPresents.clear();
  clothingCluesByLocation.clear();
  nextClueGiftBurned = false;
  currentVisitPoisonLocationCode = "";
  currentVisitEffectsResolved = true;
  impostorNextVisitMessage = "";
  mailboxMagnifyingGlassReady = false;
  mailboxMagnifyingGlassClaimed = false;
  mailboxChatSabotagePending = false;
  mailboxChatDisabledForCurrentVisit = false;
  gameEnded = false;
  gameEndMessage = "";
  hasUsedProposition = false;
  propositionsAllowedThisVisit = 1;
  usedPropositionsThisVisit = 0;
  usedPropositionIds.clear();
  previouslyUsedPropositions.clear();
  propositionShuffleBags.clear();
  currentVisitBlocked = false;
  detectiveIdentityPendingReveal = "";
  pendingAccusation = null;
  suspicionsByTargetId.clear();
  pendingFakeDeath = null;
  returnToPlayerSelectionAfterReadAloud = false;
  isPlayerRoleVisible = true;
  currentRevealIndex = 0;
  startingPlayerName = "";
  startingPlayerId = "";
  showScreen(setupScreen);
  updateLocationUrl("");
  homeButton.setAttribute("aria-current", "page");
  clearFeedback();
  document.querySelector("#page-title").focus({ preventScroll: true });
});

homeLink.addEventListener("click", (event) => {
  event.preventDefault();
  showHome();
});
activePlayerList.addEventListener("click", (event) => {
  const choiceButton = event.target.closest("[data-player-id]");
  if (!choiceButton) return;

  activePlayer = gamePlayers.find((player) => player.id === choiceButton.dataset.playerId);
  locationVisitComplete.hidden = true;
  isPlayerRoleVisible = true;
  activePlayerList.querySelectorAll("[data-player-id]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button === choiceButton));
  });
  continueAsPlayerButton.disabled = !activePlayer;
  locationFeedback.hidden = true;
});
toggleRoleVisibilityButton.addEventListener("click", () => {
  if (!activePlayer) return;
  isPlayerRoleVisible = !isPlayerRoleVisible;
  updateActivePlayerDetails();
  updateMailboxChatPanel();
});
locationPlayerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!activePlayer || !gamePlayers.includes(activePlayer)) {
    locationFeedback.textContent = "Välj en spelare.";
    locationFeedback.hidden = false;
    return;
  }

  if (!currentLocation) {
    locationFeedback.textContent = "Platskoden är inte giltig.";
    locationFeedback.hidden = false;
    return;
  }

  if (gameEnded) {
    locationPlayerForm.hidden = true;
    selectedPlayerConfirmation.hidden = true;
    changePlayerButton.hidden = true;
    showPropositionResult(gameEndMessage, true, "Spelet är slut");
    return;
  }

  if (activePlayer.pendingBalconyReport) {
    const report = getBalconyObservationReport(
      activePlayer.pendingBalconyReport.afterEventId,
    );
    activePlayer.pendingBalconyReport = null;
    currentVisitRecord = null;
    currentVisitPoisonLocationCode = "";
    selectedPlayerConfirmation.dataset.playerColor = activePlayer.color;
    locationPlayerForm.hidden = true;
    changePlayerButton.hidden = false;
    selectedPlayerConfirmation.hidden = false;
    showPropositionsButton.hidden = true;
    currentVisitBlocked = true;
    currentVisitEffectsResolved = true;
    hasUsedProposition = true;
    updateActivePlayerDetails();
    showPropositionResult(
      report,
      false,
      "Balkongrapport",
      restoreActivePlayerPanel,
    );
    return;
  }

  let detectiveNotice = "";
  if (activePlayer.role === "impostor" && detectiveIdentityPendingReveal) {
    const detective = gamePlayers.find(
      (player) => player.id === detectiveIdentityPendingReveal,
    );
    if (!detective) {
      locationFeedback.textContent = "Spelaren i anklagelsen kunde inte hittas.";
      locationFeedback.hidden = false;
      return;
    }
    detectiveNotice = `Du vet nu att ${detective.name} är Detektiven.`;
    detectiveIdentityPendingReveal = "";
  }

  hasUsedProposition = false;
  propositionsAllowedThisVisit = 1;
  usedPropositionsThisVisit = 0;
  usedPropositionIds.clear();
  currentVisitBlocked = false;
  currentVisitEffectsResolved = true;
  const impostorProgress = impostorProgressByPlayerId.get(activePlayer.id);
  const impostorHadVisitedAllLocations =
    activePlayer.role === "impostor" &&
    impostorProgress &&
    checkpointLocations.every((location) =>
      impostorProgress.visitedLocations.has(location.code),
    ) &&
    (!impostorProgress.requiredRepeatLocationCode ||
      impostorProgress.requiredRepeatLocationComplete);
  mailboxChatDisabledForCurrentVisit = false;
  mailboxChatBlockedMessage = "";
  const { tripwireNotice, detectiveFootstepNotice } = recordLocationVisit(
    activePlayer,
    currentLocation,
  );
  let returnToTownSquareNotice = "";
  const updatedImpostorProgress = impostorProgressByPlayerId.get(activePlayer.id);
  if (
    activePlayer.role === "impostor" &&
    currentLocation.code !== "3605" &&
    updatedImpostorProgress &&
    !updatedImpostorProgress.returnToTownSquareNotified &&
    checkpointLocations.every((location) =>
      updatedImpostorProgress.visitedLocations.has(location.code),
    ) &&
    (!updatedImpostorProgress.requiredRepeatLocationCode ||
      updatedImpostorProgress.requiredRepeatLocationComplete)
  ) {
    updatedImpostorProgress.returnToTownSquareNotified = true;
    returnToTownSquareNotice =
      "Du har besökt alla platser. Återvänd till Torget för att vinna.";
  }
  if (
    activePlayer.role === "impostor" &&
    currentLocation.code === "3605" &&
    impostorHadVisitedAllLocations
  ) {
    impostorProgress.returnedToTownSquare = true;
    gameEnded = true;
    gameEndMessage =
      `Läs upp för de andra: Impostorn ${activePlayer.name} har besökt alla platser och återvänt till Torget. Impostorn vinner.`;
    locationPlayerForm.hidden = true;
    changePlayerButton.hidden = true;
    showPropositionResult(gameEndMessage, true, "Impostorn vinner");
    return;
  }
  const mailboxChatRestrictionNotice =
    tryApplyMailboxChatRestriction(activePlayer);
  currentVisitEffectsResolved = false;
  currentVisitPoisonLocationCode = activePoisonBottles.has(currentLocation.code)
    ? currentLocation.code
    : "";
  selectedPlayerConfirmation.dataset.playerColor = activePlayer.color;
  locationPlayerForm.hidden = true;
  changePlayerButton.hidden = false;
  resetPropositionView();
  selectedPlayerConfirmation.hidden = false;
  gameEndedNotice.hidden = true;
  showPropositionsButton.hidden = false;
  updateActivePlayerDetails();
  updateMailboxChatPanel();
  detectiveAccusation.hidden = !(
    currentLocation &&
    currentLocation.code === "3605" &&
    activePlayer.role === "detective"
  );
  beginDetectiveAccusationButton.hidden = false;
  detectiveAccusationForm.hidden = true;
  detectiveAccusationFeedback.hidden = true;
  detectiveAccusationFeedback.textContent = "";
  let blockedMessage = "";
  if (activePlayer.role === "impostor" && impostorNextVisitMessage) {
    blockedMessage = impostorNextVisitMessage;
    impostorNextVisitMessage = "";
  }
  const impostorTrapOutcome = triggerImpostorTrap(activePlayer, currentLocation);
  if (impostorTrapOutcome && impostorTrapOutcome.hit) {
    currentVisitBlocked = true;
    currentVisitPoisonLocationCode = "";
    currentVisitEffectsResolved = true;
    showPropositionsButton.hidden = true;
    const showTripwireNoticeAfterAnnouncement = () => {
      if (tripwireNotice) {
        showPropositionResult(
          tripwireNotice,
          false,
          "Hemlig information",
          restoreActivePlayerPanel,
          true,
        );
      } else {
        restoreActivePlayerPanel();
      }
    };
    showPropositionResult(
      impostorTrapOutcome.message,
      true,
      "Fällan slog till",
      showTripwireNoticeAfterAnnouncement,
      false,
      "trap",
    );
    return;
  }
  let snowstormMessage = "";
  const snowstormsAtLocation = activeSnowstorms.get(currentLocation.code) || 0;
  if (snowstormsAtLocation > 0) {
    if (snowstormsAtLocation === 1) {
      activeSnowstorms.delete(currentLocation.code);
    } else {
      activeSnowstorms.set(currentLocation.code, snowstormsAtLocation - 1);
    }
    snowstormMessage = `Läs upp för de andra: ${activePlayer.name} har fastnat i en snöstorm vid ${formatLocationName(currentLocation)} och måste stå över en tur. Spelpjäsen får flyttas igen efter den turen.`;
    recordLocationActivity(currentLocation, "En snöstorm fångade en besökare.");
  }
  let extraPropositionNotice = "";
  if (activePlayer.doublePropositionNextVisit && !blockedMessage) {
    activePlayer.doublePropositionNextVisit = false;
    propositionsAllowedThisVisit = 2;
    extraPropositionNotice =
      "Du får öppna två förslag vid det här platsbesöket.";
  }
  const privateVisitNotices = [];
  if (extraPropositionNotice) privateVisitNotices.push(extraPropositionNotice);
  if (returnToTownSquareNotice) {
    privateVisitNotices.push(returnToTownSquareNotice);
  }
  if (detectiveNotice) privateVisitNotices.push(detectiveNotice);
  if (tripwireNotice) privateVisitNotices.push(tripwireNotice);
  if (detectiveFootstepNotice) privateVisitNotices.push(detectiveFootstepNotice);
  if (blockedMessage) privateVisitNotices.push(blockedMessage);
  if (mailboxChatRestrictionNotice) privateVisitNotices.push(mailboxChatRestrictionNotice);
  let hasUnexpectedVisitMessage = Boolean(
    detectiveNotice ||
      tripwireNotice ||
      detectiveFootstepNotice ||
      blockedMessage ||
      mailboxChatRestrictionNotice,
  );
  const pendingGift = getPendingLocationGift(activePlayer, currentLocation);
  const continueAfterVisit = () => {
    const finishVisit = () => {
      if (pendingGift) {
        showLocationGiftOffer(pendingGift);
      } else if (currentVisitBlocked && hasPendingLocationEffects()) {
        resolveCurrentLocationEffects();
      } else {
        restoreActivePlayerPanel();
      }
    };
    if (snowstormMessage) {
      showPropositionResult(
        snowstormMessage,
        true,
        "Läs upp för de andra",
        finishVisit,
        false,
        "snowstorm",
      );
    } else {
      finishVisit();
    }
  };
  if (
    currentLocation &&
    currentLocation.code === "9272" &&
    mailboxMagnifyingGlassReady &&
    !mailboxMagnifyingGlassClaimed
  ) {
    mailboxMagnifyingGlassReady = false;
    mailboxMagnifyingGlassClaimed = true;
    recordLocationActivity(currentLocation, "En spelare hämtade förstoringsglaset.");
    currentVisitBlocked = Boolean(blockedMessage);
    const previousGlassCount = activePlayer.magnifyingGlassCount;
    const mailboxGlassMessage = getMailboxMagnifyingGlassMessage(activePlayer);
    const receivedSpyglass =
      activePlayer.role !== "impostor" &&
      activePlayer.magnifyingGlassCount > previousGlassCount;
    if (!mailboxChatRestrictionNotice) {
      const restrictionNotice = tryApplyMailboxChatRestriction(activePlayer);
      if (restrictionNotice) {
        privateVisitNotices.push(restrictionNotice);
        hasUnexpectedVisitMessage = true;
      }
    }
    const privateInformation = [
      mailboxGlassMessage,
      ...privateVisitNotices,
    ].join("\n\n");
    showPropositionResult(
      privateInformation,
      false,
      "Hemlig information",
      continueAfterVisit,
      true,
      receivedSpyglass ? "spyglass" : "",
    );
    return;
  }
  if (blockedMessage) {
    showBlockedVisit(
      privateVisitNotices.join("\n\n"),
      continueAfterVisit,
    );
    return;
  }
  if (privateVisitNotices.length) {
    showPropositionResult(
      privateVisitNotices.join("\n\n"),
      false,
      "Hemlig information",
      continueAfterVisit,
      hasUnexpectedVisitMessage,
    );
  } else if (snowstormMessage) {
    continueAfterVisit();
  } else if (pendingGift) {
    showLocationGiftOffer(pendingGift);
  }
});
showPropositionsButton.addEventListener("click", showPropositionChoices);
showImpostorObjectiveButton.addEventListener("click", showImpostorObjective);
hideImpostorObjectiveButton.addEventListener("click", hideImpostorObjective);
openLocationGiftButton.addEventListener("click", openLocationGift);
passLocationGiftButton.addEventListener("click", passLocationGift);
discardLocationGiftButton.addEventListener("click", discardLocationGift);
openDetectiveCollectionButton.addEventListener("click", openDetectiveCollection);
openDetectiveChatButton.addEventListener("click", openDetectiveMailboxChat);
document.querySelectorAll("[data-close-tool-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = button.closest("dialog");
    if (dialog && dialog.open) dialog.close();
  });
});
locationGiftDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
});
beginDetectiveAccusationButton.addEventListener("click", () => {
  if (
    !activePlayer ||
    activePlayer.role !== "detective" ||
    !currentLocation ||
    currentLocation.code !== "3605" ||
    gameEnded
  ) {
    detectiveAccusationFeedback.textContent = "Anklagelser kan bara lämnas av Detektiven på Torget.";
    detectiveAccusationFeedback.hidden = false;
    return;
  }

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Välj en spelare";
  accusationTargetPlayerSelect.replaceChildren(defaultOption);
  gamePlayers
    .filter((player) => player.id !== activePlayer.id)
    .forEach((player) => {
      const option = document.createElement("option");
      option.value = player.id;
      option.textContent = player.name;
      accusationTargetPlayerSelect.append(option);
    });
  detectiveAccusationForm.reset();
  detectiveAccusationFeedback.hidden = true;
  detectiveAccusationFeedback.textContent = "";
  detectiveAccusationForm.hidden = false;
  beginDetectiveAccusationButton.hidden = true;
  showPropositionsButton.hidden = true;
  changePlayerButton.hidden = true;
  accusationTargetPlayerSelect.focus();
});
detectiveAccusationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (
    !activePlayer ||
    activePlayer.role !== "detective" ||
    !currentLocation ||
    currentLocation.code !== "3605" ||
    gameEnded
  ) {
    detectiveAccusationFeedback.textContent = "Anklagelsen kan inte lämnas just nu.";
    detectiveAccusationFeedback.hidden = false;
    return;
  }

  const targetPlayer = gamePlayers.find(
    (player) => player.id === accusationTargetPlayerSelect.value,
  );
  if (!targetPlayer || targetPlayer.id === activePlayer.id) {
    detectiveAccusationFeedback.textContent = "Välj en annan spelare.";
    detectiveAccusationFeedback.hidden = false;
    accusationTargetPlayerSelect.focus();
    return;
  }

  pendingAccusation = {
    targetPlayerId: targetPlayer.id,
    isCorrect: targetPlayer.role === "impostor",
  };
  detectiveAccusationForm.hidden = true;
  detectiveAccusation.hidden = true;
  showPropositionResult(`Jag anklagar ${targetPlayer.name} för att vara Impostorn.`);
  accusationReadButton.hidden = false;
  accusationReadButton.focus();
});
cancelDetectiveAccusationButton.addEventListener("click", () => {
  detectiveAccusationForm.hidden = true;
  beginDetectiveAccusationButton.hidden = false;
  showPropositionsButton.hidden = false;
  changePlayerButton.hidden = false;
  detectiveAccusationFeedback.hidden = true;
  detectiveAccusationFeedback.textContent = "";
  beginDetectiveAccusationButton.focus();
});
accusationReadButton.addEventListener("click", () => {
  if (!pendingAccusation || !activePlayer || activePlayer.role !== "detective") {
    propositionNote.textContent = "Anklagelsen kunde inte hittas.";
    propositionNote.hidden = false;
    return;
  }

  const targetPlayer = gamePlayers.find(
    (player) => player.id === pendingAccusation.targetPlayerId,
  );
  if (!targetPlayer) {
    propositionNote.textContent = "Spelaren i anklagelsen kunde inte hittas.";
    propositionNote.hidden = false;
    return;
  }

  recordLocationActivity(
    currentLocation,
    `En offentlig anklagelse riktades mot ${targetPlayer.name}.`,
  );
  isPlayerRoleVisible = false;
  returnToPlayerSelectionAfterReadAloud = true;
  if (pendingAccusation.isCorrect) {
    gameEnded = true;
    gameEndMessage = `Rätt! ${targetPlayer.name} är Impostorn. Detektiverna och grannarna vinner.`;
    pendingAccusation = null;
    showPropositionResult(gameEndMessage, true, "Spelet är slut");
    return;
  }

  detectiveIdentityPendingReveal = activePlayer.id;
  pendingAccusation = null;
  showPropositionResult(
    "Fel anklagelse. Nästa gång Impostorn bekräftar ett platsbesök får hen veta att du är Detektiv.",
    false,
  );
});
changePlayerButton.addEventListener("click", () => {
  if (hasPendingLocationEffects()) {
    resolveCurrentLocationEffects(() => {
      prepareLocationPlayerSelection();
      const firstPlayerChoice = activePlayerList.querySelector("button");
      if (firstPlayerChoice) {
        firstPlayerChoice.focus();
      }
    });
    return;
  }
  prepareLocationPlayerSelection();
  const firstPlayerChoice = activePlayerList.querySelector("button");
  if (firstPlayerChoice) {
    firstPlayerChoice.focus();
  }
});
function sendMailboxChatMessage(message) {
  if (
    !message ||
    !activePlayer ||
    activePlayer.role !== "detective" ||
    !currentLocation ||
    currentLocation.code !== "9272" ||
    mailboxChatDisabledForCurrentVisit ||
    !activePlayer.canPostMailboxChat ||
    !currentTargetProposition
  ) {
    propositionMessageFeedback.textContent = "Du kan inte skicka ett meddelande just nu.";
    propositionMessageFeedback.hidden = false;
    return;
  }

  markPropositionUsed(currentTargetProposition);
  detectiveMailboxMessages.push(message);
  recordLocationActivity(
    currentLocation,
    "Ett anonymt meddelande skickades till detektivchatten.",
  );
  activePlayer.canPostMailboxChat = false;
  showPropositionResult(
    "Meddelandet har skickats anonymt till detektivchatten.",
    false,
    "",
    closePropositionResult,
  );
}

mailboxChatCompose.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-chat-action]");
  if (!actionButton) return;

  if (actionButton.dataset.chatAction === "suspect") {
    const target = gamePlayers.find(
      (player) => player.id === chatSuspectPlayer.value,
    );
    if (!activePlayer || !target || target.id === activePlayer.id) {
      propositionMessageFeedback.textContent = "Välj en spelare att misstänka.";
      propositionMessageFeedback.hidden = false;
      chatSuspectPlayer.focus();
      return;
    }
    sendMailboxChatMessage(`Jag misstänker ${target.name}.`);
    return;
  }

  if (actionButton.dataset.chatAction === "share-clue") {
    const clues = activePlayer ? activePlayer.clothingClues : [];
    if (!clues.length) {
      propositionMessageFeedback.textContent = "Du har ingen ledtråd att dela.";
      propositionMessageFeedback.hidden = false;
      return;
    }
    const clue = clues[Math.floor(Math.random() * clues.length)];
    sendMailboxChatMessage(`Jag vet: ${clue.text}`);
  }
});

propositionMessageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (targetMode === "mailbox-chat") {
    propositionMessageFeedback.textContent =
      "Välj om du vill skicka en misstanke eller dela en ledtråd.";
    propositionMessageFeedback.hidden = false;
    return;
  }

  const message = propositionMessageInput.value.trim();
  if (!message) {
    propositionMessageFeedback.textContent = "Skriv ett meddelande först.";
    propositionMessageFeedback.hidden = false;
    propositionMessageInput.focus();
    return;
  }

  if (!activePlayer || activePlayer.role !== "detective" || impostorNextVisitMessage) {
    propositionMessageFeedback.textContent = "Du kan inte skicka meddelandet just nu.";
    propositionMessageFeedback.hidden = false;
    return;
  }

  impostorNextVisitMessage = message;
  showPropositionResult(
    "Meddelandet är klart. Nästa gång Impostorn besöker en plats försvinner alla förslag.",
    false,
    "",
    closePropositionResult,
  );
});
propositionMessageInput.addEventListener("input", () => {
  propositionMessageFeedback.hidden = true;
  propositionMessageFeedback.textContent = "";
});
function markPropositionUsed(proposition) {
  currentPropositionSelectedAt = Date.now();
  usedPropositionIds.add(proposition.id);
  previouslyUsedPropositions.add(propositionHistoryKey(activePlayer, currentLocation, proposition));
  if (currentVisitRecord && currentVisitRecord.playerId === activePlayer.id) {
    currentVisitRecord.propositions.push(
      proposition.titleForLocation
        ? proposition.titleForLocation(currentLocation)
        : proposition.title,
    );
  }
  usedPropositionsThisVisit += 1;
  hasUsedProposition = usedPropositionsThisVisit >= propositionsAllowedThisVisit;
  showPropositionsButton.hidden = hasUsedProposition;
}

function rollbackImpostorRoute(player) {
  const progress = impostorProgressByPlayerId.get(player.id);
  if (!progress) return;

  for (let index = 0; index < 2 && progress.visitOrder.length; index += 1) {
    const locationCode = progress.visitOrder.pop();
    progress.visitedLocations.delete(locationCode);
  }
  progress.returnedToTownSquare = false;
  progress.returnToTownSquareNotified = false;
}

function confirmFakeDeath() {
  if (
    !pendingFakeDeath ||
    !activePlayer ||
    activePlayer.id !== pendingFakeDeath.playerId ||
    activePlayer.role !== "impostor" ||
    !currentLocation ||
    currentLocation.code !== pendingFakeDeath.locationCode ||
    gameEnded
  ) {
    fakeDeathDialog.close();
    pendingFakeDeath = null;
    showPropositionResult(
      "Spelets plats eller aktiva spelare ändrades. Förslaget genomfördes inte.",
      false,
      "Förslaget kunde inte genomföras",
    );
    return;
  }

  const proposition = pendingFakeDeath.proposition;
  markPropositionUsed(proposition);
  rollbackImpostorRoute(activePlayer);
  currentVisitBlocked = true;
  currentVisitEffectsResolved = true;
  currentVisitPoisonLocationCode = "";
  const cause = Math.random() < 0.5 ? "förgiftningen" : "en fälla";
  const message = `Läs upp för de andra: ${activePlayer.name} har dött av ${cause}. Flytta spelpjäsen till Torget.`;
  pendingFakeDeath = null;
  fakeDeathDialog.close();
  showPropositionResult(
    message,
    true,
    "Läs upp för de andra",
    restoreActivePlayerPanel,
    false,
    cause === "förgiftningen" ? "poison" : "trap",
  );
}

confirmFakeDeathButton.addEventListener("click", confirmFakeDeath);
cancelFakeDeathButton.addEventListener("click", () => {
  pendingFakeDeath = null;
  fakeDeathDialog.close();
  const choice = propositionList.querySelector('[data-proposition-id="fake-death"]');
  if (choice) choice.focus();
});
fakeDeathDialog.addEventListener("cancel", () => {
  pendingFakeDeath = null;
});

propositionList.addEventListener("click", (event) => {
  const choiceButton = event.target.closest("[data-proposition-id]");
  if (!choiceButton) return;

  const proposition = getEligiblePropositions(activePlayer, currentLocation).find(
    (item) => item.id === choiceButton.dataset.propositionId,
  );
  if (!proposition || usedPropositionIds.has(proposition.id)) return;

  if (proposition.confirmBeforeResolve) {
    pendingFakeDeath = {
      playerId: activePlayer.id,
      locationCode: currentLocation.code,
      proposition,
    };
    fakeDeathDialog.showModal();
    confirmFakeDeathButton.focus();
    return;
  }

  if (proposition.targetRequired && proposition.targetType === "mailbox-chat") {
    showTargetChoices(proposition);
    return;
  }

  markPropositionUsed(proposition);
  if (proposition.isChance) {
    showChanceSuspense(proposition);
    return;
  }

  if (proposition.targetRequired) {
    showTargetChoices(proposition);
    return;
  }

  const result = proposition.resolve
    ? proposition.resolve(activePlayer, currentLocation)
    : proposition.announcement(activePlayer, currentLocation);
  if (proposition.silent) {
    restoreActivePlayerPanel();
    return;
  }
  showResolvedProposition(proposition, result);
});
propositionTargetList.addEventListener("click", (event) => {
  const clueButton = event.target.closest("[data-clue-id]");
  if (clueButton) {
    if (
      !activePlayer ||
      activePlayer.role !== "detective" ||
      !currentLocation ||
      !currentTargetProposition ||
      currentTargetProposition.targetType !== "clue-gift" ||
      pendingCluePresents.has(currentLocation.code) ||
      pendingCursedPresents.has(currentLocation.code)
    ) {
      return;
    }

    const clue = activePlayer.clothingClues.find(
      (clue) => clue.id === clueButton.dataset.clueId,
    );
    if (!clue) return;
    pendingCluePresents.set(currentLocation.code, {
      giverId: activePlayer.id,
      clue: { ...clue },
    });
    recordLocationActivity(currentLocation, "En ledtrådspresent lämnades.");
    showPropositionResult(
      `Du lämnade en ledtrådspresent vid ${formatLocationName(currentLocation)}. Nästa spelare som besöker platsen får den. Ledtråden finns kvar i din samling.`,
      false,
      "Ledtrådspresent lämnad",
      closePropositionResult,
      false,
      "gift",
    );
    return;
  }

  const locationButton = event.target.closest("[data-location-code]");
  if (locationButton) {
    const targetLocation = checkpointLocations.find(
      (location) => location.code === locationButton.dataset.locationCode,
    );
    if (
      !targetLocation ||
      !currentTargetProposition ||
      !currentTargetProposition.resolve ||
      (currentTargetProposition.targetType === "location" &&
        !isHouseLocation(targetLocation)) ||
      (currentTargetProposition.targetType === "any-location" &&
        activePoisonBottles.has(targetLocation.code)) ||
      (currentTargetProposition.targetType === "gift-location" &&
        (targetLocation.code === currentLocation.code ||
          pendingCluePresents.has(targetLocation.code) ||
          pendingCursedPresents.has(targetLocation.code)))
    ) {
      return;
    }

    const result = currentTargetProposition.resolve(
      activePlayer,
      currentLocation,
      targetLocation,
    );
    showResolvedProposition(currentTargetProposition, result);
    return;
  }

  const targetButton = event.target.closest("[data-player-id]");
  if (!targetButton) return;

  const targetPlayer = gamePlayers.find((player) => player.id === targetButton.dataset.playerId);
  if (!targetPlayer || targetPlayer.id === activePlayer.id) return;

  if (currentTargetProposition && currentTargetProposition.resolve) {
    const result = currentTargetProposition.resolve(
      activePlayer,
      currentLocation,
      targetPlayer,
    );
    showResolvedProposition(currentTargetProposition, result);
    return;
  }

  showPropositionResult(
    `${activePlayer.name} byter plats med ${targetPlayer.name}. Flytta era spelpjäser till varandras platser.`,
    true,
    "",
    closePropositionResult,
  );
});
cancelTargetChoiceButton.addEventListener("click", () => {
  if (targetMode === "mailbox-chat") {
    resetPropositionView(true);
    showPropositionChoices();
    const messageChoice = propositionList.querySelector(
      '[data-proposition-id="mailbox-chat-message"]',
    );
    if (messageChoice) messageChoice.focus();
    return;
  }
});
resultDialogCloseButton.addEventListener("click", () => {
  if (!resultDialog.open) return;
  if (resultRequiresReadAloud) {
    isPlayerRoleVisible = false;
    returnToPlayerSelectionAfterReadAloud = true;
  }
  resultDialog.close();
});
addClueToCollectionButton.addEventListener("click", () => {
  if (
    !pendingClueToCollect ||
    !activePlayer ||
    activePlayer.id !== pendingClueToCollect.playerId ||
    activePlayer.role !== "detective"
  ) {
    return;
  }

  addClothingClue(activePlayer, pendingClueToCollect.clue);
  pendingClueToCollect = null;
  resultDialog.close();
});
resultGiftOpenButton.addEventListener("click", openResultGift);
resultDialog.addEventListener("cancel", (event) => {
  if (
    pendingAccusation ||
    pendingClueToCollect ||
    resultGiftRequiresOpening ||
    resultRequiresReadAloud ||
    isChanceRevealPending
  ) {
    event.preventDefault();
  }
});
resultDialog.addEventListener("close", () => {
  const onClose = resultDialogCloseAction;
  resultDialogCloseAction = null;
  if (resultGiftOpenTimer !== null) {
    window.clearTimeout(resultGiftOpenTimer);
    resultGiftOpenTimer = null;
  }
  if (chanceRevealTimer !== null) {
    window.clearTimeout(chanceRevealTimer);
    chanceRevealTimer = null;
  }
  isChanceRevealPending = false;
  pendingChancePropositionId = "";
  pendingOutfitRevealPlayerId = "";
  resultGiftRequiresOpening = false;
  resultRequiresReadAloud = false;
  pendingResultTitle = "";
  pendingClueToCollect = null;
  addClueToCollectionButton.hidden = true;
  outfitReveal.replaceChildren();
  outfitReveal.hidden = true;
  resultGift.hidden = true;
  resultDialogContent.hidden = true;
  resultDialogContent.classList.remove("is-revealing");
  resultDialogContent.classList.remove("is-suspense");
  resultGiftOpenButton.classList.remove("is-opening");
  resultGiftOpenButton.disabled = false;
  resultGiftOpenButton.setAttribute("aria-expanded", "false");
  resultDialog.setAttribute("aria-describedby", "result-gift-copy");
  propositionResult.textContent = "";
  propositionResult.classList.remove("proposition-result-private");
  resultDialogTitle.textContent = "";
  resultDialogTitle.hidden = true;
  resultEffectArt.hidden = true;
  resultEffectArt.replaceChildren();
  delete resultDialog.dataset.customEffectIcon;
  resultDialogCloseButton.textContent = "Stäng";
  resultDialogCloseButton.disabled = false;
  resultDialogCloseButton.classList.remove("result-read-aloud-button");
  delete resultDialog.dataset.effect;
  isRunningResultCloseAction = true;
  try {
    if (onClose) onClose();
  } finally {
    isRunningResultCloseAction = false;
  }

  if (returnToPlayerSelectionAfterReadAloud) {
    if (gameEnded) {
      returnToPlayerSelectionAfterReadAloud = false;
    } else if (!resultDialog.open && !locationGiftDialog.open) {
      returnToPlayerSelectionAfterReadAloud = false;
      isPlayerRoleVisible = false;
      prepareLocationPlayerSelection();
      showLocationVisitComplete();
    }
  }
  scheduleGameStateSave();
});
locationSwitcher.addEventListener("click", (event) => {
  const homeNavigationButton = event.target.closest("[data-home]");
  if (homeNavigationButton) {
    showHome();
    return;
  }

  const locationButton = event.target.closest("[data-location-code]");
  if (locationButton) {
    showLocation(locationButton.dataset.locationCode);
  }
});

refreshPlayerRows();

const isLocalPreview =
  window.location.protocol === "file:" ||
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";
locationSwitcher.hidden = !isLocalPreview;
locationSwitcher.querySelectorAll("button[data-location-code]").forEach((button) => {
  const location = checkpointLocations.find(
    (candidate) => candidate.code === button.dataset.locationCode,
  );
  if (location && isHouseLocation(location)) {
    button.prepend(createLocationIcon(location, "location-switcher-icon"));
    button.classList.add("location-switcher-house");
  }
});

document.addEventListener("click", scheduleGameStateSave);
document.addEventListener("submit", scheduleGameStateSave);
window.addEventListener("pagehide", saveGameState);

const initialLocationCode = new URLSearchParams(window.location.search).get("location");
const savedGame = readSavedGame();
if (savedGame) {
  try {
    restoreSavedGameState(
      savedGame,
      savedGame.state.currentLocationCode,
      savedGame.state.activePlayerId,
    );
    restorePlayerSetup(savedGame);
    restoreSavedGameInterface(savedGame, initialLocationCode);
    scheduleGameStateSave();
  } catch (error) {
    console.error("Could not initialize the saved game.", error);
    try {
      window.localStorage.removeItem(SAVED_GAME_KEY);
      lastSavedGameSnapshot = "";
    } catch (removeError) {
      console.error("Could not clear the saved game after restore failed.", removeError);
    }
    gamePlayers = [];
    activePlayer = null;
    pendingAccusation = null;
    pendingFakeDeath = null;
    showScreen(setupScreen);
    if (initialLocationCode) showLocation(initialLocationCode, false);
    showSaveStateWarning(
      "Spelet kunde inte återställas och har tagits bort. Starta ett nytt spel.",
    );
  }
} else if (initialLocationCode) {
  showLocation(initialLocationCode, false);
} else if (isLocalPreview) {
  homeButton.setAttribute("aria-current", "page");
}
