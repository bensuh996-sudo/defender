import { createActor } from "@/backend";
import { OfferType, ResourceStatus, ResourceType } from "@/backend";
import type {
  AidPointPublic,
  AlertPublic,
  DirectMessagePublic,
  InfoPostPublic,
  ResourcePublic,
  ResourceResponsePublic,
  ThreadSummary,
  UserId,
  UserProfilePublic,
} from "@/backend.d";
import { ResponseType } from "@/backend.d";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createActor);
}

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
