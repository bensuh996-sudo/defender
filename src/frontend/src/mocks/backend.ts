import type { backendInterface } from "../backend";
import {
  AlertSeverity,
  AlertStatus,
  AlertType,
  AnomalyPattern,
  ChannelType,
  FlagSeverity,
  FlagStatus,
  InfoPostStatus,
  OfferType,
  ReputationTier,
  ResourceStatus,
  ResourceType,
  ResponseType,
  Variant_exhausted_available_limited,
  Variant_pending_approved_rejected,
  Variant_resolved_investigating_open,
} from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const samplePrincipal1 = Principal.fromText("aaaaa-aa");
const samplePrincipal2 = Principal.fromText("2vxsx-fae");

export const mockBackend: backendInterface = {
  createAidPoint: async (aidType, quantity, lat, lng, contactInfo) => ({
    id: BigInt(10),
    lat,
    lng,
    status: Variant_exhausted_available_limited.available,
    contactInfo,
    createdBy: samplePrincipal1,
    aidType,
    timestamp: BigInt(Date.now()),
    quantity,
  }),

  createAlert: async (title, description, alertType, severity, location, source) => ({
    id: BigInt(10),
    status: AlertStatus.active,
    alertType,
    title,
    source,
    createdBy: samplePrincipal1,
    description,
    timestamp: BigInt(Date.now()),
    severity,
    location,
  }),

  createChannel: async (name, description, channelType) => ({
    id: BigInt(10),
    channelType,
    name,
    createdAt: BigInt(Date.now()),
    createdBy: samplePrincipal1,
    description,
  }),

  createInfoPost: async (title, content, source) => ({
    id: BigInt(10),
    upvotes: BigInt(0),
    status: InfoPostStatus.pending,
    aiTrustScore: BigInt(50),
    title,
    content,
    source,
    timestamp: BigInt(Date.now()),
    downvotes: BigInt(0),
    authorPrincipal: samplePrincipal1,
  }),

  createResource: async (resourceType, quantity, location, description, offerType) => ({
    id: BigInt(10),
    status: ResourceStatus.open,
    offerType,
    description,
    posterReputation: BigInt(100),
    resourceType,
    timestamp: BigInt(Date.now()),
    quantity,
    posterPrincipal: samplePrincipal1,
    location,
  }),

  getAlert: async (alertId) => ({
    id: alertId,
    status: AlertStatus.active,
    alertType: AlertType.threat,
    title: "Zagrożenie w rejonie wschodnim",
    source: "Wywiad wojskowy",
    createdBy: samplePrincipal1,
    description: "Odnotowano aktywność wojskową na wschód od miasta. Zachować ostrożność.",
    timestamp: BigInt(Date.now() - 3600000),
    severity: AlertSeverity.critical,
    location: "Rejon Wschodni, 52.23N 21.01E",
  }),

  getMessages: async (channelId, offset, limit) => [
    {
      id: BigInt(1),
      isModerated: false,
      content: "Potwierdzono dostawę wody do sektora 3. Punkt dystrybucji przy ul. Krzyżackiej.",
      channelId,
      timestamp: BigInt(Date.now() - 1800000),
      senderId: samplePrincipal1,
    },
    {
      id: BigInt(2),
      isModerated: false,
      content: "Uwaga! Droga nr 17 zablokowana. Proszę korzystać z objazdów.",
      channelId,
      timestamp: BigInt(Date.now() - 900000),
      senderId: samplePrincipal2,
    },
  ],

  getMyProfile: async () => ({
    principal: samplePrincipal1,
    reputationScore: BigInt(250),
    username: "Komendant_Alfa",
    createdAt: BigInt(Date.now() - 86400000 * 7),
    tier: ReputationTier.silver,
    contributionCount: BigInt(42),
  }),

  getUserProfile: async (principal) => ({
    principal,
    reputationScore: BigInt(100),
    username: "Agent_Delta",
    createdAt: BigInt(Date.now() - 86400000 * 3),
    tier: ReputationTier.bronze,
    contributionCount: BigInt(12),
  }),

  listAidPoints: async () => [
    {
      id: BigInt(0),
      lat: 52.2297,
      lng: 21.0122,
      status: Variant_exhausted_available_limited.available,
      contactInfo: "Tel: +48 600 100 200",
      createdBy: samplePrincipal1,
      aidType: ResourceType.food,
      timestamp: BigInt(Date.now() - 7200000),
      quantity: "500 porcji dziennie",
    },
    {
      id: BigInt(1),
      lat: 52.2450,
      lng: 20.9897,
      status: Variant_exhausted_available_limited.available,
      contactInfo: "Tel: +48 600 100 201",
      createdBy: samplePrincipal1,
      aidType: ResourceType.food,
      timestamp: BigInt(Date.now() - 7200000),
      quantity: "300 porcji dziennie",
    },
    {
      id: BigInt(2),
      lat: 52.2180,
      lng: 21.0300,
      status: Variant_exhausted_available_limited.limited,
      contactInfo: "Tel: +48 600 100 202",
      createdBy: samplePrincipal2,
      aidType: ResourceType.water,
      timestamp: BigInt(Date.now() - 3600000),
      quantity: "2000 litrów dziennie",
    },
    {
      id: BigInt(3),
      lat: 52.2350,
      lng: 21.0050,
      status: Variant_exhausted_available_limited.available,
      contactInfo: "Tel: +48 600 100 203",
      createdBy: samplePrincipal2,
      aidType: ResourceType.shelter,
      timestamp: BigInt(Date.now() - 3600000),
      quantity: "Pojemność: 150 osób",
    },
  ],

  listAlerts: async () => [
    {
      id: BigInt(0),
      status: AlertStatus.active,
      alertType: AlertType.threat,
      title: "Zagrożenie w rejonie wschodnim",
      source: "Wywiad wojskowy",
      createdBy: samplePrincipal1,
      description: "Odnotowano aktywność wojskową na wschód od miasta. Zachować ostrożność.",
      timestamp: BigInt(Date.now() - 3600000),
      severity: AlertSeverity.critical,
      location: "Rejon Wschodni, 52.23N 21.01E",
    },
    {
      id: BigInt(1),
      status: AlertStatus.active,
      alertType: AlertType.water,
      title: "Przerwa w dostawie wody",
      source: "Zarząd Infrastruktury",
      createdBy: samplePrincipal1,
      description: "Wodociągi uszkodzone w strefie A. Dystrybucja wody pitnej przy punktach pomocy.",
      timestamp: BigInt(Date.now() - 7200000),
      severity: AlertSeverity.high,
      location: "Strefa A, Centrum",
    },
    {
      id: BigInt(2),
      status: AlertStatus.active,
      alertType: AlertType.food,
      title: "Niedobory żywnościowe - sektor 3",
      source: "Agencja Zarządzania Kryzysowego",
      createdBy: samplePrincipal2,
      description: "Magazyny żywnościowe na wyczerpaniu. Potrzebne dostawy w ciągu 48h.",
      timestamp: BigInt(Date.now() - 10800000),
      severity: AlertSeverity.high,
      location: "Sektor 3, Dzielnica Północna",
    },
  ],

  listChannels: async () => [
    {
      id: BigInt(0),
      channelType: ChannelType.public_,
      name: "Ogólny / General",
      createdAt: BigInt(Date.now() - 86400000),
      createdBy: samplePrincipal1,
      description: "Ogólna komunikacja kryzysowa",
    },
    {
      id: BigInt(1),
      channelType: ChannelType.public_,
      name: "Logistyka / Logistics",
      createdAt: BigInt(Date.now() - 86400000),
      createdBy: samplePrincipal1,
      description: "Koordynacja dostaw i transportu",
    },
    {
      id: BigInt(2),
      channelType: ChannelType.public_,
      name: "Wsparcie Medyczne / Medical Support",
      createdAt: BigInt(Date.now() - 86400000),
      createdBy: samplePrincipal1,
      description: "Pomoc medyczna i pierwsza pomoc",
    },
  ],

  listInfoPosts: async () => [
    {
      id: BigInt(0),
      upvotes: BigInt(47),
      status: InfoPostStatus.verified,
      aiTrustScore: BigInt(95),
      title: "Oficjalny komunikat rządowy o stanie gotowości",
      content:
        "Rząd ogłosił stan podwyższonej gotowości w 5 województwach wschodnich. Zalecana ewakuacja stref przygranicznych.",
      source: "Rządowe Centrum Bezpieczeństwa",
      timestamp: BigInt(Date.now() - 5400000),
      downvotes: BigInt(2),
      authorPrincipal: samplePrincipal1,
    },
    {
      id: BigInt(1),
      upvotes: BigInt(12),
      status: InfoPostStatus.pending,
      aiTrustScore: BigInt(40),
      title: "Niepotwierdzony raport o ruchu wojsk",
      content:
        "Niezweryfikowane doniesienia o przemieszczaniu się kolumn wojskowych w kierunku zachodnim.",
      source: "Źródło anonimowe",
      timestamp: BigInt(Date.now() - 9000000),
      downvotes: BigInt(8),
      authorPrincipal: samplePrincipal2,
    },
  ],

  listResources: async (resourceType, offerType) => [
    {
      id: BigInt(0),
      status: ResourceStatus.open,
      offerType: OfferType.offer,
      description: "Oferuję zapasy żywnościowe dla 50 rodzin",
      posterReputation: BigInt(250),
      resourceType: ResourceType.food,
      timestamp: BigInt(Date.now() - 3600000),
      quantity: "200 kg mąki, 100 konserw",
      posterPrincipal: samplePrincipal1,
      location: "Magazyn Centralny, ul. Prosta 1",
    },
    {
      id: BigInt(1),
      status: ResourceStatus.open,
      offerType: OfferType.request,
      description: "Pilnie potrzebna woda pitna dla mieszkańców",
      posterReputation: BigInt(50),
      resourceType: ResourceType.water,
      timestamp: BigInt(Date.now() - 1800000),
      quantity: "500 litrów wody pitnej",
      posterPrincipal: samplePrincipal2,
      location: "Osiedle Słoneczne, Blok 12",
    },
  ],

  moderateMessage: async (_messageId) => undefined,
  registerOrUpdateProfile: async (username) => ({
    principal: samplePrincipal1,
    reputationScore: BigInt(0),
    username,
    createdAt: BigInt(Date.now()),
    tier: ReputationTier.bronze,
    contributionCount: BigInt(0),
  }),
  resolveAlert: async (_alertId) => undefined,
  sendMessage: async (channelId, content) => ({
    id: BigInt(99),
    isModerated: false,
    content,
    channelId,
    timestamp: BigInt(Date.now()),
    senderId: samplePrincipal1,
  }),
  updateAidPointStatus: async (_aidPointId, _status) => undefined,
  updateInfoPostStatus: async (_postId, _status) => undefined,
  updateResourceStatus: async (_resourceId, _status) => undefined,
  voteInfoPost: async (_postId, _isUpvote) => undefined,

  respondToResource: async (resourceId, responseType, message) => ({
    id: BigInt(1),
    resourceId,
    isRead: false,
    message,
    timestamp: BigInt(Date.now() * 1_000_000),
    responseType,
    responderId: samplePrincipal2,
  }),

  listResourceResponses: async (_resourceId) => [
    {
      id: BigInt(1),
      resourceId: BigInt(0),
      isRead: false,
      message: "Mogę dostarczyć część zapasów jutro rano.",
      timestamp: BigInt((Date.now() - 1800000) * 1_000_000),
      responseType: ResponseType.canHelp,
      responderId: samplePrincipal2,
    },
  ],

  getMyResourceNotifications: async () => [
    {
      id: BigInt(1),
      resourceId: BigInt(0),
      isRead: false,
      message: "Zainteresowany, proszę o kontakt.",
      timestamp: BigInt((Date.now() - 600000) * 1_000_000),
      responseType: ResponseType.interested,
      responderId: samplePrincipal2,
    },
  ],

  getUnreadNotificationCount: async () => BigInt(1),

  markNotificationRead: async (_responseId) => undefined,

  getMyThreads: async () => [
    {
      lastMessage: "Mogę pomóc — kiedy najlepiej się skontaktować?",
      otherUser: samplePrincipal2,
      unreadCount: BigInt(2),
      lastTimestamp: BigInt((Date.now() - 300000) * 1_000_000),
    },
  ],

  getDirectThreadMessages: async (_otherUser) => [
    {
      id: BigInt(1),
      content: "Widziałem Twoje zgłoszenie zasobu. Mogę pomóc jutro rano.",
      recipient: samplePrincipal1,
      isRead: true,
      sender: samplePrincipal2,
      timestamp: BigInt((Date.now() - 600000) * 1_000_000),
    },
    {
      id: BigInt(2),
      content: "Mogę pomóc — kiedy najlepiej się skontaktować?",
      recipient: samplePrincipal1,
      isRead: false,
      sender: samplePrincipal2,
      timestamp: BigInt((Date.now() - 300000) * 1_000_000),
    },
  ],

  sendDirectMessage: async (recipient, content) => ({
    id: BigInt(99),
    content,
    recipient,
    isRead: false,
    sender: samplePrincipal1,
    timestamp: BigInt(Date.now() * 1_000_000),
  }),

  markDirectMessageRead: async (_messageId) => undefined,

  getUnreadDirectMessageCount: async () => BigInt(2),

  // ── Reputation & Flagging ──────────────────────────────────────────────────
  isNewAccount: async () => false,

  getMyReputationLog: async () => [
    {
      id: BigInt(1),
      timestamp: BigInt((Date.now() - 86400000 * 5) * 1_000_000),
      amount: BigInt(15),
      reason: "Zgłoszenie zasobu potwierdzone przez 3 użytkowników",
      actorPrincipal: undefined,
    },
    {
      id: BigInt(2),
      timestamp: BigInt((Date.now() - 86400000 * 3) * 1_000_000),
      amount: BigInt(10),
      reason: "Informacja oceniona jako wiarygodna przez AI",
      actorPrincipal: undefined,
    },
    {
      id: BigInt(3),
      timestamp: BigInt((Date.now() - 86400000) * 1_000_000),
      amount: BigInt(-30),
      reason: "Flaga od innego użytkownika — sprawdzanie",
      actorPrincipal: samplePrincipal2,
    },
  ],

  getMyFlags: async () => [
    {
      id: BigInt(1),
      status: FlagStatus.pending,
      reporterId: samplePrincipal2,
      timestamp: BigInt((Date.now() - 86400000) * 1_000_000),
      severity: FlagSeverity.low,
      targetId: samplePrincipal1,
      reason: "Podejrzana aktywność — wielokrotne zgłoszenia z tego samego regionu",
    },
  ],

  getMyFlagsGiven: async () => [],

  getFlagsAgainst: async (_userId) => [],

  getPublicProfile: async (userId) => ({
    principal: userId,
    reputationScore: BigInt(150),
    username: "Agent_Delta",
    flagsReceived: BigInt(1),
    tier: ReputationTier.silver,
    contributionCount: BigInt(12),
    isVerified: false,
    isNewAccount: false,
    accountAgeInDays: BigInt(14),
  }),

  flagUser: async (_targetId, _reason, _severity) => BigInt(1),

  resolveFlag: async (_flagId, _confirmed) => undefined,

  // ── Stage 2: Endorsements ────────────────────────────────────────────────
  getMyEndorsements: async () => [],

  getMyEndorsementsGiven: async () => [],

  getEndorsementRequests: async () => [],

  endorseUser: async (_targetId, _message) => "ok",

  // ── Stage 2: VERIFIED applications ──────────────────────────────────────
  requestVerified: async () => "ok",

  getPendingVerifiedApplications: async () => [
    {
      id: BigInt(1),
      status: Variant_pending_approved_rejected.pending,
      appliedAt: BigInt((Date.now() - 3600000) * 1_000_000),
      applicantId: samplePrincipal2,
      endorsementsCount: BigInt(1),
    },
  ],

  approveVerified: async (_applicantId) => "ok",

  rejectVerified: async (_applicantId, _reason) => "ok",

  // ── Stage 2: Anomaly detection ───────────────────────────────────────────
  getAnomalyReports: async () => [
    {
      id: BigInt(1),
      status: Variant_resolved_investigating_open.open,
      affectedPrincipals: [samplePrincipal1, samplePrincipal2],
      patternType: AnomalyPattern.massSubmission,
      detectedAt: BigInt((Date.now() - 1800000) * 1_000_000),
      details:
        "Wykryto 12 zgłoszeń z tego samego IP w ciągu 5 minut.",
      severity: AlertSeverity.low,
    },
  ],

  analyzeActivityPatterns: async () => "ok",

  resolveAnomalyReport: async (_reportId, _resolution) => "ok",
};
