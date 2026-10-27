import { useLanguage } from "@/contexts/LanguageContext";

const translations = {
  // Navigation
  nav_dashboard: { pl: "Dashboard", en: "Dashboard" },
  nav_messaging: { pl: "Wiadomości", en: "Messaging" },
  nav_resources: { pl: "Zasoby", en: "Resources" },
  nav_info: { pl: "Informacje", en: "Information" },
  nav_profile: { pl: "Profil", en: "Profile" },
  nav_settings: { pl: "Ustawienia", en: "Settings" },

  // Auth
  login_title: { pl: "DEFENDER", en: "DEFENDER" },
  login_subtitle: {
    pl: "Platforma Zarządzania Kryzysowego",
    en: "Crisis Management Platform",
  },
  login_tagline: {
    pl: "Szyfrowana komunikacja. Koordynacja zasobów. Weryfikowane informacje.",
    en: "Encrypted communication. Resource coordination. Verified information.",
  },
  login_button: {
    pl: "Zaloguj przez Internet Identity",
    en: "Login with Internet Identity",
  },
  login_secure: {
    pl: "Bezpieczne, anonimowe logowanie przez ICP",
    en: "Secure, anonymous login via ICP",
  },
  logout: { pl: "Wyloguj", en: "Logout" },

  // Status
  status_critical: { pl: "KRYTYCZNY", en: "CRITICAL" },
  status_alert: { pl: "ALERT", en: "ALERT" },
  status_stable: { pl: "STABILNY", en: "STABLE" },
  status_label: { pl: "Status", en: "Status" },

  // Dashboard
  dashboard_title: { pl: "Centrum Dowodzenia", en: "Command Center" },
  active_alerts: { pl: "Aktywne Alerty", en: "Active Alerts" },
  resource_status: { pl: "Status Zasobów", en: "Resource Status" },
  verified_reports: { pl: "Zweryfikowane Raporty", en: "Verified Reports" },
  live_map: { pl: "Mapa na Żywo", en: "Live Map" },
  severity: { pl: "Priorytet", en: "Severity" },
  location: { pl: "Lokalizacja", en: "Location" },
  timestamp: { pl: "Czas", en: "Timestamp" },
  view_details: { pl: "Szczegóły", en: "Details" },

  // Resources
  food_supplies: { pl: "Zapasy Żywności", en: "Food Supplies" },
  water_reserves: { pl: "Rezerwy Wody", en: "Water Reserves" },
  shelter_capacity: { pl: "Pojemność Schronień", en: "Shelter Capacity" },
  medical_units: { pl: "Jednostki Medyczne", en: "Medical Units" },
  availability: { pl: "Dostępność", en: "Availability" },
  request_resource: { pl: "Zapotrzebowanie", en: "Request Resource" },
  offer_resource: { pl: "Oferuj Zasób", en: "Offer Resource" },

  // Messaging
  messages_title: { pl: "Zaszyfrowane Wiadomości", en: "Encrypted Messages" },
  send_message: { pl: "Wyślij wiadomość", en: "Send message" },
  new_channel: { pl: "Nowy Kanał", en: "New Channel" },
  message_placeholder: {
    pl: "Wpisz zaszyfrowaną wiadomość...",
    en: "Type encrypted message...",
  },
  channel_general: { pl: "Ogólny", en: "General" },
  channel_emergency: { pl: "Awaryjny", en: "Emergency" },
  channel_logistics: { pl: "Logistyka", en: "Logistics" },
  encrypted_badge: { pl: "E2E Szyfrowanie", en: "E2E Encrypted" },

  // Info
  info_title: { pl: "Tablica Informacyjna", en: "Information Board" },
  verified_label: { pl: "ZWERYFIKOWANE", en: "VERIFIED" },
  unverified_label: { pl: "NIEZWERYFIKOWANE", en: "UNVERIFIED" },
  source: { pl: "Źródło", en: "Source" },
  report_disinformation: {
    pl: "Zgłoś dezinformację",
    en: "Report disinformation",
  },
  ai_verified: { pl: "Zweryfikowane przez AI", en: "AI Verified" },

  // Profile
  profile_title: { pl: "Profil Użytkownika", en: "User Profile" },
  reputation_score: { pl: "Punkty Reputacji", en: "Reputation Score" },
  tier_label: { pl: "Poziom Zaufania", en: "Trust Level" },
  contributions: { pl: "Kontrybucje", en: "Contributions" },
  joined: { pl: "Dołączył", en: "Joined" },

  // Resources extended
  tab_requests: { pl: "Zapotrzebowania", en: "Requests" },
  tab_offers: { pl: "Oferty", en: "Offers" },
  res_type_food: { pl: "Żywność", en: "Food" },
  res_type_water: { pl: "Woda", en: "Water" },
  res_type_shelter: { pl: "Schronienie", en: "Shelter" },
  res_type_all: { pl: "Wszystkie Typy", en: "All Types" },
  create_resource: { pl: "Dodaj Zasób", en: "Add Resource" },
  quantity: { pl: "Ilość", en: "Quantity" },
  current_location: { pl: "Aktualna Lokalizacja", en: "Current Location" },
  offer_type_label: { pl: "Typ Wpisu", en: "Entry Type" },
  status_open: { pl: "OTWARTE", en: "OPEN" },
  status_in_progress: { pl: "W TOKU", en: "IN PROGRESS" },
  status_fulfilled: { pl: "ZREALIZOWANE", en: "FULFILLED" },
  mark_fulfilled: { pl: "Oznacz jako Zrealizowane", en: "Mark as Fulfilled" },
  reputation_bronze: { pl: "Brąz", en: "Bronze" },
  reputation_silver: { pl: "Srebro", en: "Silver" },
  reputation_gold: { pl: "Złoto", en: "Gold" },
  poster: { pl: "Zgłaszający", en: "Poster" },
  no_resources: { pl: "Brak zasobów", en: "No resources" },
  create_first_resource: {
    pl: "Dodaj pierwsze zapotrzebowanie lub ofertę",
    en: "Add the first request or offer",
  },
  submit: { pl: "Zatwierdź", en: "Submit" },

  // Info extended
  create_post: { pl: "Dodaj Post", en: "Create Post" },
  post_title: { pl: "Tytuł", en: "Title" },
  post_content: { pl: "Treść", en: "Content" },
  post_source: { pl: "Źródło / Identyfikator", en: "Source / Identifier" },
  status_pending: { pl: "OCZEKUJĄCE", en: "PENDING" },
  status_verified: { pl: "ZWERYFIKOWANE", en: "VERIFIED" },
  status_disputed: { pl: "KWESTIONOWANE", en: "DISPUTED" },
  ai_trust_score: { pl: "Wskaźnik AI", en: "AI Trust Score" },
  upvote: { pl: "Potwierdź", en: "Upvote" },
  downvote: { pl: "Zakwestionuj", en: "Downvote" },
  no_posts: { pl: "Brak postów", en: "No posts" },
  create_first_post: {
    pl: "Bądź pierwszym — dodaj zweryfikowaną informację",
    en: "Be the first — add a verified information post",
  },
  full_content: { pl: "Pełna treść", en: "Full content" },
  close_modal: { pl: "Zamknij", en: "Close" },

  // Profile extended
  stats_contributions: { pl: "Kontrybucje", en: "Contributions" },
  stats_resources: { pl: "Zasoby Zrealizowane", en: "Resources Fulfilled" },
  stats_info_posts: { pl: "Posty Informacyjne", en: "Info Posts" },
  tier_bronze: { pl: "Brązowy", en: "Bronze" },
  tier_silver: { pl: "Srebrny", en: "Silver" },
  tier_gold: { pl: "Złoty", en: "Gold" },
  next_tier: { pl: "Następny poziom", en: "Next tier" },
  principal_id: { pl: "Identyfikator", en: "Principal ID" },

  // Common
  loading: { pl: "Ładowanie...", en: "Loading..." },
  error: { pl: "Błąd", en: "Error" },
  save: { pl: "Zapisz", en: "Save" },
  cancel: { pl: "Anuluj", en: "Cancel" },
  confirm: { pl: "Potwierdź", en: "Confirm" },
  back: { pl: "Wstecz", en: "Back" },
  close: { pl: "Zamknij", en: "Close" },
  search: { pl: "Szukaj", en: "Search" },
  filter: { pl: "Filtruj", en: "Filter" },
  all: { pl: "Wszystkie", en: "All" },
  unit: { pl: "Jednostka", en: "Unit" },
  zone: { pl: "Strefa", en: "Zone" },
  report: { pl: "Raport", en: "Report" },
  type: { pl: "Typ", en: "Type" },
  description: { pl: "Opis", en: "Description" },

  // Footer
  footer_version: { pl: "Wersja 12.0.0", en: "Version 12.0.0" },
  footer_emergency: { pl: "Zasoby awaryjne", en: "Emergency resources" },
  footer_built: { pl: "Zbudowano z Caffeine.ai", en: "Built with Caffeine.ai" },

  // Civil Defence
  nav_civil_defence: { pl: "Obrona Cywilna", en: "Civil Defence" },
  civil_defence_title: { pl: "OBRONA CYWILNA", en: "CIVIL DEFENCE" },
  civil_defence_subtitle: {
    pl: "Procedury i zasady postępowania w sytuacjach kryzysowych",
    en: "Procedures and guidelines for crisis situations",
  },
  civil_defence_warning: {
    pl: "W razie rzeczywistego zagrożenia stosuj się do oficjalnych komunikatów władz",
    en: "In case of real emergency, follow official government communications",
  },
  civil_defence_download: {
    pl: "Pobierz oficjalny poradnik BBN",
    en: "Download official BBN guide",
  },
} as const;

export type TranslationKey = keyof typeof translations;

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: TranslationKey): string => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[language];
  };

  return { t, language };
}
