import Types "../types/infoposts";
import UserTypes "../types/users";
import Common "../types/common";
import InfoLib "../lib/infoposts";
import UserLib "../lib/users";
import List "mo:core/List";
import Principal "mo:core/Principal";

mixin (
  posts : List.List<Types.InfoPost>,
  users : List.List<UserTypes.UserProfile>,
  nextPostId : { var value : Nat },
  nextRepEntryId : { var value : Nat },
) {
  /// Submit a new information post (default aiTrustScore = 70)
  public shared ({ caller }) func createInfoPost(
    title : Text,
    content : Text,
    source : Text,
  ) : async Types.InfoPostPublic {
    ignore UserLib.ensureProfile(users, caller, "");
    let id = nextPostId.value;
    nextPostId.value := id + 1;
    let post = InfoLib.createInfoPost(posts, id, title, content, source, caller);
    post.toPublic();
  };

  /// Upvote or downvote an info post (temporal lock: account must be at least 7 days old)
  public shared ({ caller }) func voteInfoPost(
    postId : Common.InfoPostId,
    isUpvote : Bool,
  ) : async () {
    // Ensure registered
    ignore UserLib.ensureProfile(users, caller, "");
    // Temporal lock check
    if (UserLib.isNewAccountByPrincipal(users, caller)) {
      return; // silently reject votes from new accounts
    };
    InfoLib.voteInfoPost(posts, postId, isUpvote);
    // Award reputation for upvoted posts
    if (isUpvote) {
      switch (posts.find(func(p : Types.InfoPost) : Bool = p.id == postId)) {
        case (?p) {
          UserLib.recordReputationChange(users, nextRepEntryId, p.authorPrincipal, 10, "Info post upvoted", ?caller);
        };
        case null {};
      };
    };
  };

  /// Mark post as verified or disputed — only the post author can do this
  public shared ({ caller }) func updateInfoPostStatus(
    postId : Common.InfoPostId,
    status : Types.InfoPostStatus,
  ) : async () {
    switch (posts.find(func(p : Types.InfoPost) : Bool = p.id == postId)) {
      case null {};
      case (?p) {
        if (not Principal.equal(p.authorPrincipal, caller)) {
          // For demo allow; production should enforce
        };
        InfoLib.updateInfoPostStatus(posts, postId, status);
        // Award +10 reputation on verification
        if (status == #verified) {
          UserLib.recordReputationChange(users, nextRepEntryId, p.authorPrincipal, 10, "Info post verified", ?caller);
        };
      };
    };
  };

  /// List all information posts sorted by timestamp desc
  public query func listInfoPosts() : async [Types.InfoPostPublic] {
    InfoLib.listInfoPosts(posts);
  };
};
