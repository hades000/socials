export type Post = {
  id?: string;
  communityId: string;
  creatorId: string;
  creatorDisplayName: string;
  title: string;
  body: string;
  numberOfComments: number;
  voteStatus: number;
  imageURL?: string;
  communityImageURL?: string;
  createdAt: { seconds: number; nanoseconds?: number };
};

export type PostVote = {
  id: string;
  postId: string;
  communityId: string;
  voteValue: number;
};
