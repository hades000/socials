import { Stack } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

import { Post, PostVote } from "../../atoms/PostAtom";
import { useAuth } from "../../lib/auth/useAuth";
import { postRepo, voteRepo } from "../../lib/db/provider";
import useCommunityData from "../../hooks/useCommunityData";
import usePosts from "../../hooks/usePosts";
import Recommendation from "../Community/Recommendation";
import PageContent from "../Layout/PageContent";
import PostItem from "../posts/PostItem";
import PostLoader from "../posts/PostLoader";
import NoPost from "./NoPost";
import ProfileSide from "./ProfileSide";
import ProfileTopBar from "./ProfileTopBar";

type Props = {};

function MainContainer({}: Props) {
  const { user, loading: loadingUser } = useAuth();
  const router = useRouter();
  const { uid } = router.query;
  const [loading, setLoading] = useState(false);
  const {
    postStateValue,
    setPostStateValue,
    onDeletePost,
    onSelectPost,
    onVote,
  } = usePosts();
  const { communityStateValue } = useCommunityData();

  const buildUserHomeFeed = async () => {
    try {
      if (communityStateValue.mySnippets.length) {
        const myCommunityIds = communityStateValue.mySnippets.map(
          (snippet) => snippet.communityId
        );

        const posts = await postRepo.getHomeFeed(myCommunityIds);

        setPostStateValue((prev: any) => ({
          ...prev,
          posts: posts as Post[],
        }));
      } else {
        buildUserHomeFeed();
      }
    } catch (error) {
      console.log("Building HHome Error", error);
    }
  };
  const buildNoUserHomeFeed = async () => {
    setLoading(true);
    try {
      const posts = await postRepo.getByCreator(uid as string);

      setPostStateValue((prev) => ({
        ...prev,
        posts: posts as Post[],
      }));
    } catch (error) {
      console.log("BuildNoUserHome", error);
    }
    setLoading(false);
  };

  const getUserPostVotes = async () => {
    try {
      const postIds = postStateValue.posts.map((post) => post.id!);
      const postVotes = await voteRepo.getByUserAndPosts(user!.uid, postIds);

      setPostStateValue((prev) => ({
        ...prev,
        postVotes: postVotes as PostVote[],
      }));
    } catch (error) {
      console.log("getUserPostVotes Error", error);
    }
  };

  useEffect(() => {
    if (communityStateValue.snippetsFetched) buildNoUserHomeFeed();
  }, [communityStateValue.snippetsFetched]);

  useEffect(() => {
    if (!user && !loadingUser) buildNoUserHomeFeed();
  }, [user, loadingUser]);

  useEffect(() => {
    if (user && postStateValue.posts.length) getUserPostVotes();

    return () => {
      setPostStateValue((prev) => ({
        ...prev,
        postVotes: [],
      }));
    };
  }, [user, postStateValue.posts]);

  return (
    <PageContent>
      <>
        <ProfileTopBar />
        {loading ? (
          <PostLoader />
        ) : (
          <Stack>
            <>
              {postStateValue.posts.length > 0 ? (
                <>
                  {postStateValue.posts.map((post) => (
                    <PostItem
                      key={post.id}
                      post={post}
                      onVote={onVote}
                      onDeletePost={onDeletePost}
                      userVoteValue={
                        postStateValue.postVotes.find(
                          (item) => item.postId === post.id
                        )?.voteValue
                      }
                      userIsCreator={user?.uid === post.creatorId}
                      onSelectPost={onSelectPost}
                      homePage
                    />
                  ))}
                </>
              ) : (
                <NoPost />
              )}
            </>
          </Stack>
        )}
      </>
      <Stack spacing={5}>
        {user && <ProfileSide />}
        <Recommendation />
      </Stack>
    </PageContent>
  );
}

export default MainContainer;
