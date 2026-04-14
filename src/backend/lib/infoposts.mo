import Types "../types/infoposts";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Int "mo:core/Int";

module {
  public func createInfoPost(
    posts : List.List<Types.InfoPost>,
    nextId : Nat,
    title : Text,
    content : Text,
    source : Text,
    authorPrincipal : Common.UserId,
  ) : Types.InfoPost {
    let post : Types.InfoPost = {
      id = nextId;
      title;
      content;
      source;
      var status = #pending;
      var aiTrustScore = 70;
      var upvotes = 0;
      var downvotes = 0;
      authorPrincipal;
      timestamp = Time.now();
    };
    posts.add(post);
    post;
  };

  public func voteInfoPost(
    posts : List.List<Types.InfoPost>,
    postId : Common.InfoPostId,
    isUpvote : Bool,
  ) {
    posts.mapInPlace(func(p : Types.InfoPost) : Types.InfoPost {
      if (p.id == postId) {
        if (isUpvote) {
          p.upvotes := p.upvotes + 1;
        } else {
          p.downvotes := p.downvotes + 1;
        };
        // recalculate trust score: base 50, +upvotes*5, -downvotes*5, clamped 0-100
        let total = p.upvotes + p.downvotes;
        if (total > 0) {
          let raw : Int = 50 + (p.upvotes.toInt() - p.downvotes.toInt()) * 5;
          let clamped : Nat = if (raw < 0) 0 else if (raw > 100) 100 else raw.toNat();
          p.aiTrustScore := clamped;
        };
      };
      p
    });
  };

  public func updateInfoPostStatus(
    posts : List.List<Types.InfoPost>,
    postId : Common.InfoPostId,
    status : Types.InfoPostStatus,
  ) {
    posts.mapInPlace(func(p : Types.InfoPost) : Types.InfoPost {
      if (p.id == postId) { p.status := status };
      p
    });
  };

  public func listInfoPosts(posts : List.List<Types.InfoPost>) : [Types.InfoPostPublic] {
    let arr = posts.toArray().map(toPublic);
    arr.sort(func(a : Types.InfoPostPublic, b : Types.InfoPostPublic) : {#less; #equal; #greater} {
      Int.compare(b.timestamp, a.timestamp)
    });
  };

  public func toPublic(self : Types.InfoPost) : Types.InfoPostPublic {
    {
      id = self.id;
      title = self.title;
      content = self.content;
      source = self.source;
      status = self.status;
      aiTrustScore = self.aiTrustScore;
      upvotes = self.upvotes;
      downvotes = self.downvotes;
      authorPrincipal = self.authorPrincipal;
      timestamp = self.timestamp;
    };
  };
};
