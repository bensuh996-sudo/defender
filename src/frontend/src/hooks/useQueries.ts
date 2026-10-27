// Defender Platform — Version 18: Backend query hooks — Build 2026-04-23
import { createActor } from "@/backend";
import { OfferType, ResourceStatus, ResourceType } from "@/backend";
import type {
  AidPointPublic,
  AlertPublic,
  DirectMessagePublic,
  FlagSeverity,
  InfoPostPublic,
  PublicUserProfile,
  ReputationEntry,
  ResourcePublic,
  ResourceResponsePublic,
  ThreadSummary,
  UserFlagPublic,
  UserId,
  UserProfilePublic,
} from "@/backend.d";
import { ResponseType } from "@/backend.d";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ── Stage 2 local types (until backend bindgen updates) ───────────────────────

export enum AnomalySeverity {
  low = "low",
  medium = "medium",
  high = "high",
  critical = "critical",
}

export enum AnomalyPattern {
  massSubmission = "massSubmission",
  identicalContent = "identicalContent",
  simultaneousActivation = "simultaneousActivation",
  coordinatedAttack = "coordinatedAttack",
}

export enum AnomalyStatus {
  open = "open",
  investigating = "investigating",
  resolved = "resolved",
}

export enum VerifiedApplicationStatus {
  pending = "pending",
  approved = "approved",
  rejected = "rejected",
}

export interface EndorsementPublic {
  id: bigint;
  endorserId: string;
  endorseeId: string;
  timestamp: bigint;
  endorserTier: string;
  message?: string;
}

export interface VerifiedApplicationPublic {
  id: bigint;
  applicantId: string;
  reputationScore: number;
  endorsementsCount: bigint;
  status: VerifiedApplicationStatus;
  appliedAt: bigint;
  reviewedAt?: bigint;
}

export interface AnomalyReportPublic {
  id: bigint;
  detectedAt: bigint;
  patternType: AnomalyPattern;
  severity: AnomalySeverity;
  affectedPrincipals: string[];
  details: string;
  status: AnomalyStatus;
  resolution?: string;
}

// ── Helper ────────────────────────────────────────────────────────────────────

function useBackendActor() {
  return useActor(createActor);
}

// ── Resource hooks ────────────────────────────────────────────────────────────

export function useListResources(
  resourceType: ResourceType | null = null,
  offerType: OfferType | null = null,
) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ResourcePublic[]>({
    queryKey: ["resources", resourceType, offerType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listResources(resourceType, offerType);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateResource() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      resourceType: ResourceType;
      quantity: string;
      location: string;
      description: string;
      offerType: OfferType;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createResource(
        params.resourceType,
        params.quantity,
        params.location,
        params.description,
        params.offerType,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] });
    },
  });
}

export function useUpdateResourceStatus() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      resourceId: bigint;
      status: ResourceStatus;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateResourceStatus(params.resourceId, params.status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] });
    },
  });
}

export function useRespondToResource() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      resourceId: bigint;
      responseType: ResponseType;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.respondToResource(
        params.resourceId,
        params.responseType,
        params.message,
      );
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["resourceResponses", variables.resourceId.toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["myNotifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadCount"] });
    },
  });
}

export function useListResourceResponses(resourceId: bigint | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ResourceResponsePublic[]>({
    queryKey: ["resourceResponses", resourceId?.toString()],
    queryFn: async () => {
      if (!actor || resourceId === null) return [];
      return actor.listResourceResponses(resourceId);
    },
    enabled: !!actor && !isFetching && resourceId !== null,
  });
}

export function useMyResourceNotifications() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ResourceResponsePublic[]>({
    queryKey: ["myNotifications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyResourceNotifications();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10_000,
  });
}

export function useUnreadNotificationCount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<bigint>({
    queryKey: ["unreadCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getUnreadNotificationCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10_000,
  });
}

export function useMarkNotificationRead() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (responseId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.markNotificationRead(responseId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myNotifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadCount"] });
    },
  });
}

export function useListInfoPosts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<InfoPostPublic[]>({
    queryKey: ["infoPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInfoPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateInfoPost() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      title: string;
      content: string;
      source: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createInfoPost(params.title, params.content, params.source);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["infoPosts"] });
    },
  });
}

export function useVoteInfoPost() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: { postId: bigint; isUpvote: boolean }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.voteInfoPost(params.postId, params.isUpvote);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["infoPosts"] });
    },
  });
}

export function useMyProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<UserProfilePublic | null>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export { OfferType, ResourceStatus, ResourceType, ResponseType };

export function useListAlerts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<AlertPublic[]>({
    queryKey: ["alerts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAlerts();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useListAidPoints() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<AidPointPublic[]>({
    queryKey: ["aidPoints"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAidPoints();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

// ── Direct Messaging hooks ────────────────────────────────────────────────────

export function useGetMyThreads() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ThreadSummary[]>({
    queryKey: ["dmThreads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyThreads();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10_000,
  });
}

export function useGetDirectThreadMessages(otherUser: UserId | null) {
  const { actor, isFetching } = useBackendActor();
  const otherUserText = otherUser?.toText() ?? null;
  return useQuery<DirectMessagePublic[]>({
    queryKey: ["dmMessages", otherUserText],
    queryFn: async () => {
      if (!actor || !otherUser) return [];
      return actor.getDirectThreadMessages(otherUser);
    },
    enabled: !!actor && !isFetching && otherUser !== null,
    refetchInterval: 5_000,
  });
}

export function useSendDirectMessage() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: { recipient: UserId; content: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.sendDirectMessage(params.recipient, params.content);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["dmMessages", variables.recipient.toText()],
      });
      queryClient.invalidateQueries({ queryKey: ["dmThreads"] });
    },
  });
}

export function useMarkDirectMessageRead() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (messageId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.markDirectMessageRead(messageId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dmThreads"] });
      queryClient.invalidateQueries({ queryKey: ["dmUnreadCount"] });
    },
  });
}

export function useGetUnreadDirectMessageCount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<bigint>({
    queryKey: ["dmUnreadCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getUnreadDirectMessageCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10_000,
  });
}

// ── Aid Point hooks ───────────────────────────────────────────────────────────

export function useCreateAidPoint() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      aidType: ResourceType;
      quantity: number;
      lat: number;
      lng: number;
      contactInfo: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createAidPoint(
        params.aidType,
        String(params.quantity),
        params.lat,
        params.lng,
        params.contactInfo,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["aidPoints"] });
    },
  });
}

// ── Reputation & Profile hooks (Stage 1) ──────────────────────────────────────

export function useIsNewAccount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<boolean>({
    queryKey: ["isNewAccount"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isNewAccount();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useMyReputationLog() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ReputationEntry[]>({
    queryKey: ["myReputationLog"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyReputationLog();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyFlags() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<UserFlagPublic[]>({
    queryKey: ["myFlags"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyFlags();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPublicProfile(userId: UserId | null) {
  const { actor, isFetching } = useBackendActor();
  const userIdText = userId?.toText() ?? null;
  return useQuery<PublicUserProfile | null>({
    queryKey: ["publicProfile", userIdText],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getPublicProfile(userId);
    },
    enabled: !!actor && !isFetching && userId !== null,
  });
}

export function useFlagUser() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      targetId: UserId;
      reason: string;
      severity: FlagSeverity;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.flagUser(params.targetId, params.reason, params.severity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myFlags"] });
      queryClient.invalidateQueries({ queryKey: ["myFlagsGiven"] });
    },
  });
}

// ── Stage 2: Endorsement hooks ────────────────────────────────────────────────

// NOTE: Stage 2 backend methods are planned but not yet in bindgen.
// These hooks use simulated data until backend is updated.

export function useMyEndorsements() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<EndorsementPublic[]>({
    queryKey: ["myEndorsements"],
    queryFn: async () => {
      if (!actor) return [];
      // Backend method pending: actor.getMyEndorsements()
      return [] as EndorsementPublic[];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyEndorsementsGiven() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<EndorsementPublic[]>({
    queryKey: ["myEndorsementsGiven"],
    queryFn: async () => {
      if (!actor) return [];
      // Backend method pending: actor.getMyEndorsementsGiven()
      return [] as EndorsementPublic[];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetEndorsementRequests() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<EndorsementPublic[]>({
    queryKey: ["endorsementRequests"],
    queryFn: async () => {
      if (!actor) return [];
      return [] as EndorsementPublic[];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEndorseUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_params: {
      targetId: string;
      message: string;
    }): Promise<void> => {
      // Backend method pending: actor.endorseUser(targetId, message)
      await new Promise((r) => setTimeout(r, 600));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myEndorsementsGiven"] });
      queryClient.invalidateQueries({ queryKey: ["endorsementRequests"] });
    },
  });
}

// ── Stage 2: VERIFIED application hooks ──────────────────────────────────────

export function useRequestVerified() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<void> => {
      // Backend method pending: actor.requestVerified()
      await new Promise((r) => setTimeout(r, 800));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
      queryClient.invalidateQueries({
        queryKey: ["pendingVerifiedApplications"],
      });
    },
  });
}

export function useGetPendingVerifiedApplications() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<VerifiedApplicationPublic[]>({
    queryKey: ["pendingVerifiedApplications"],
    queryFn: async () => {
      if (!actor) return [];
      // Backend method pending: actor.getPendingVerifiedApplications()
      return [] as VerifiedApplicationPublic[];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useApproveVerified() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_applicantId: string): Promise<void> => {
      // Backend method pending: actor.approveVerified(applicantId)
      await new Promise((r) => setTimeout(r, 600));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pendingVerifiedApplications"],
      });
    },
  });
}

export function useRejectVerified() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_params: {
      applicantId: string;
      reason: string;
    }): Promise<void> => {
      // Backend method pending: actor.rejectVerified(applicantId, reason)
      await new Promise((r) => setTimeout(r, 600));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pendingVerifiedApplications"],
      });
    },
  });
}

// ── Stage 2: Anomaly detection hooks ─────────────────────────────────────────

export function useGetAnomalyReports() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<AnomalyReportPublic[]>({
    queryKey: ["anomalyReports"],
    queryFn: async () => {
      if (!actor) return [];
      // Backend method pending: actor.getAnomalyReports()
      return [] as AnomalyReportPublic[];
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useAnalyzeActivityPatterns() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<AnomalyReportPublic[]> => {
      // Backend method pending: actor.analyzeActivityPatterns()
      await new Promise((r) => setTimeout(r, 1500));
      return [] as AnomalyReportPublic[];
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["anomalyReports"] });
    },
  });
}

export function useResolveAnomalyReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (_params: {
      id: bigint;
      resolution: string;
    }): Promise<void> => {
      // Backend method pending: actor.resolveAnomalyReport(id, resolution)
      await new Promise((r) => setTimeout(r, 600));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["anomalyReports"] });
    },
  });
}
