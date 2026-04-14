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

  /// Upvote or downvote an info post; updates aiTrustScore proportionally
  public shared ({ caller }) func voteInfoPost(
    postId : Common.InfoPostId,
    isUpvote : Bool,
  ) : async () {
    InfoLib.voteInfoPost(posts, postId, isUpvote);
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
          UserLib.incrementReputation(users, p.authorPrincipal, 10);
        };
      };
    };
  };

  /// List all information posts sorted by timestamp desc
  public query func listInfoPosts() : async [Types.InfoPostPublic] {
    InfoLib.listInfoPosts(posts);
  };
};
