import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type ResponseId = bigint;
export interface ThreadSummary {
    lastMessage: string;
    otherUser: UserId;
    unreadCount: bigint;
    lastTimestamp: Timestamp;
}
export interface ResourcePublic {
    id: ResourceId;
    status: ResourceStatus;
    offerType: OfferType;
    description: string;
    posterReputation: bigint;
    resourceType: ResourceType;
    timestamp: Timestamp;
    quantity: string;
    posterPrincipal: UserId;
    location: string;
}
export type AidPointId = bigint;
export interface AidPointPublic {
    id: AidPointId;
    lat: number;
    lng: number;
    status: Variant_exhausted_available_limited;
    contactInfo: string;
    createdBy: UserId;
    aidType: ResourceType;
    timestamp: Timestamp;
    quantity: string;
}
export interface EndorsementPublic {
    id: bigint;
    endorserTier: ReputationTier;
    timestamp: Timestamp;
    endorseeId: UserId;
    endorserId: UserId;
}
export interface PublicUserProfile {
    principal: UserId;
    reputationScore: bigint;
    username: string;
    flagsReceived: bigint;
    tier: ReputationTier;
    contributionCount: bigint;
    isVerified: boolean;
    isNewAccount: boolean;
    accountAgeInDays: bigint;
}
export type DirectMessageId = bigint;
export type InfoPostId = bigint;
export interface AnomalyReportPublic {
    id: bigint;
    status: Variant_resolved_investigating_open;
    affectedPrincipals: Array<UserId>;
    patternType: AnomalyPattern;
    detectedAt: Timestamp;
    resolution?: string;
    details: string;
    severity: AnomalySeverity;
}
export interface DirectMessagePublic {
    id: DirectMessageId;
    content: string;
    recipient: UserId;
    isRead: boolean;
    sender: UserId;
    timestamp: Timestamp;
}
export interface AlertPublic {
    id: AlertId;
    status: AlertStatus;
    alertType: AlertType;
    title: string;
    source: string;
    createdBy: UserId;
    description: string;
    timestamp: Timestamp;
    severity: AlertSeverity;
    location: string;
}
export interface MessagePublic {
    id: MessageId;
    isModerated: boolean;
    content: string;
    channelId: ChannelId;
    timestamp: Timestamp;
    senderId: UserId;
}
export type ChannelId = bigint;
export type AlertId = bigint;
export interface UserFlagPublic {
    id: bigint;
    status: FlagStatus;
    reporterId: UserId;
    timestamp: Timestamp;
    severity: FlagSeverity;
    targetId: UserId;
    reason: string;
}
export interface Channel {
    id: ChannelId;
    channelType: ChannelType;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    description: string;
}
export interface ResourceResponsePublic {
    id: ResponseId;
    resourceId: ResourceId;
    isRead: boolean;
    message: string;
    timestamp: Timestamp;
    responseType: ResponseType;
    responderId: UserId;
}
export interface ReputationEntry {
    id: bigint;
    timestamp: Timestamp;
    actorPrincipal?: UserId;
    amount: bigint;
    reason: string;
}
export interface UserProfilePublic {
    principal: UserId;
    reputationScore: bigint;
    username: string;
    createdAt: Timestamp;
    tier: ReputationTier;
    contributionCount: bigint;
}
export type UserId = Principal;
export interface InfoPostPublic {
    id: InfoPostId;
    upvotes: bigint;
    status: InfoPostStatus;
    aiTrustScore: bigint;
    title: string;
    content: string;
    source: string;
    timestamp: Timestamp;
    downvotes: bigint;
    authorPrincipal: UserId;
}
export type MessageId = bigint;
export interface VerifiedApplicationPublic {
    id: bigint;
    status: Variant_pending_approved_rejected;
    appliedAt: Timestamp;
    applicantId: UserId;
    rejectionReason?: string;
    reviewedAt?: Timestamp;
    endorsementsCount: bigint;
}
export type ResourceId = bigint;
export enum AlertSeverity {
    low = "low",
    high = "high",
    critical = "critical",
    medium = "medium"
}
export enum AlertStatus {
    resolved = "resolved",
    active = "active"
}
export enum AlertType {
    food = "food",
    info = "info",
    threat = "threat",
    shelter = "shelter",
    water = "water",
    medical = "medical"
}
export enum AnomalyPattern {
    coordinatedAttack = "coordinatedAttack",
    simultaneousActivation = "simultaneousActivation",
    massSubmission = "massSubmission",
    identicalContent = "identicalContent"
}
export enum ChannelType {
    public_ = "public",
    restricted = "restricted"
}
export enum FlagSeverity {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum FlagStatus {
    pending = "pending",
    overturned = "overturned",
    confirmed = "confirmed"
}
export enum InfoPostStatus {
    verified = "verified",
    disputed = "disputed",
    pending = "pending"
}
export enum OfferType {
    offer = "offer",
    request = "request"
}
export enum ReputationTier {
    verified = "verified",
    bronze = "bronze",
    gold = "gold",
    silver = "silver"
}
export enum ResourceStatus {
    fulfilled = "fulfilled",
    open = "open",
    inProgress = "inProgress"
}
export enum ResourceType {
    food = "food",
    shelter = "shelter",
    water = "water"
}
export enum ResponseType {
    requesting = "requesting",
    canHelp = "canHelp",
    offering = "offering",
    interested = "interested"
}
export enum Variant_exhausted_available_limited {
    exhausted = "exhausted",
    available = "available",
    limited = "limited"
}
export enum Variant_pending_approved_rejected {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum Variant_resolved_investigating_open {
    resolved = "resolved",
    investigating = "investigating",
    open = "open"
}
export interface backendInterface {
    analyzeActivityPatterns(): Promise<string>;
    approveVerified(applicantId: UserId): Promise<string>;
    createAidPoint(aidType: ResourceType, quantity: string, lat: number, lng: number, contactInfo: string): Promise<AidPointPublic>;
    createAlert(title: string, description: string, alertType: AlertType, severity: AlertSeverity, location: string, source: string): Promise<AlertPublic>;
    createChannel(name: string, description: string, channelType: ChannelType): Promise<Channel>;
    createInfoPost(title: string, content: string, source: string): Promise<InfoPostPublic>;
    createResource(resourceType: ResourceType, quantity: string, location: string, description: string, offerType: OfferType): Promise<ResourcePublic>;
    endorseUser(targetId: UserId, message: string): Promise<string>;
    flagUser(targetId: UserId, reason: string, severity: FlagSeverity): Promise<bigint>;
    getAlert(alertId: AlertId): Promise<AlertPublic | null>;
    getAnomalyReports(): Promise<Array<AnomalyReportPublic>>;
    getDirectThreadMessages(otherUser: UserId): Promise<Array<DirectMessagePublic>>;
    getEndorsementRequests(): Promise<Array<EndorsementPublic>>;
    getFlagsAgainst(userId: UserId): Promise<Array<UserFlagPublic>>;
    getMessages(channelId: ChannelId, offset: bigint, limit: bigint): Promise<Array<MessagePublic>>;
    getMyEndorsements(): Promise<Array<EndorsementPublic>>;
    getMyEndorsementsGiven(): Promise<Array<EndorsementPublic>>;
    getMyFlags(): Promise<Array<UserFlagPublic>>;
    getMyFlagsGiven(): Promise<Array<UserFlagPublic>>;
    getMyProfile(): Promise<UserProfilePublic | null>;
    getMyReputationLog(): Promise<Array<ReputationEntry>>;
    getMyResourceNotifications(): Promise<Array<ResourceResponsePublic>>;
    getMyThreads(): Promise<Array<ThreadSummary>>;
    getPendingVerifiedApplications(): Promise<Array<VerifiedApplicationPublic>>;
    getPublicProfile(userId: UserId): Promise<PublicUserProfile | null>;
    getUnreadDirectMessageCount(): Promise<bigint>;
    getUnreadNotificationCount(): Promise<bigint>;
    getUserProfile(principal: UserId): Promise<UserProfilePublic | null>;
    isNewAccount(): Promise<boolean>;
    listAidPoints(): Promise<Array<AidPointPublic>>;
    listAlerts(): Promise<Array<AlertPublic>>;
    listChannels(): Promise<Array<Channel>>;
    listInfoPosts(): Promise<Array<InfoPostPublic>>;
    listResourceResponses(resourceId: ResourceId): Promise<Array<ResourceResponsePublic>>;
    listResources(resourceType: ResourceType | null, offerType: OfferType | null): Promise<Array<ResourcePublic>>;
    markDirectMessageRead(messageId: DirectMessageId): Promise<void>;
    markNotificationRead(responseId: ResponseId): Promise<void>;
    moderateMessage(messageId: MessageId): Promise<void>;
    registerOrUpdateProfile(username: string): Promise<UserProfilePublic>;
    rejectVerified(applicantId: UserId, reason: string): Promise<string>;
    requestVerified(): Promise<string>;
    resolveAlert(alertId: AlertId): Promise<void>;
    resolveAnomalyReport(reportId: bigint, resolution: string): Promise<string>;
    resolveFlag(flagId: bigint, confirmed: boolean): Promise<void>;
    respondToResource(resourceId: ResourceId, responseType: ResponseType, message: string): Promise<ResourceResponsePublic>;
    sendDirectMessage(recipient: UserId, content: string): Promise<DirectMessagePublic>;
    sendMessage(channelId: ChannelId, content: string): Promise<MessagePublic>;
    updateAidPointStatus(aidPointId: AidPointId, status: Variant_exhausted_available_limited): Promise<void>;
    updateInfoPostStatus(postId: InfoPostId, status: InfoPostStatus): Promise<void>;
    updateResourceStatus(resourceId: ResourceId, status: ResourceStatus): Promise<void>;
    voteInfoPost(postId: InfoPostId, isUpvote: boolean): Promise<void>;
}
