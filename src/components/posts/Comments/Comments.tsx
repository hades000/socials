import {
  Box,
  Flex,
  SkeletonCircle,
  SkeletonText,
  Stack,
  Text,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useSetRecoilState } from "recoil";

import { Post, postState } from "../../../atoms/PostAtom";
import { encrypt } from "../../../lib/crypto";
import { commentRepo } from "../../../lib/db/provider";
import { userRepo } from "../../../lib/db/provider";
import CommentInput from "./CommentInput";
import CommentItem, { Comment } from "./CommentItem";

interface RedditUserDocument {
  userId?: string;
  userName: string;
  userEmail?: string;
  userImage: string;
  redditImage: string;
  timestamp: { seconds: number; nanoseconds?: number };
}

type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
};

type CommentsProps = {
  user: AuthUser;
  selectedPost: Post | null;
  communityId: string;
};

const Comments: React.FC<CommentsProps> = ({
  user,
  selectedPost,
  communityId,
}) => {
  const [commentText, setCommentText] = useState("");
  const [encryptedData, setEncryptedData] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingDeleteId, setLoadingDeleteId] = useState("");
  const [fetchLoading, setFetchLoading] = useState(true);
  const [createLoading, setCreateLoading] = useState(false);
  const [redditUser, setRedditUser] = useState<RedditUserDocument>();
  const setPostState = useSetRecoilState(postState);

  const fetchRedditUser = async (userId: any) => {
    if (!userId) return;

    try {
      const user = await userRepo.getRedditUser(userId);
      if (user) {
        setRedditUser(user as RedditUserDocument);
      }
    } catch (error: any) {
      console.log(error.message);
    }
  };

  const onCreateComments = async () => {
    try {
      setCreateLoading(true);

      const splitName = user.email!.split("@")[0];
      const dataName = encrypt(splitName);

      const newComment: Omit<Comment, "id" | "createdAt"> = {
        creatorId: user.uid,
        creatorDisplayText: dataName,
        creatorPhotoURL: redditUser?.redditImage!,
        communityId,
        postId: selectedPost?.id!,
        postTitle: selectedPost?.title!,
        text: encryptedData,
      };

      const created = await commentRepo.create(newComment, selectedPost?.id!);

      setCommentText("");
      setComments((prev) => [created as Comment, ...prev]);
      setPostState((prev) => ({
        ...prev,
        selectedPost: {
          ...prev.selectedPost,
          numberOfComments: prev.selectedPost?.numberOfComments! + 1,
        } as Post,
      }));
    } catch (error) {
      console.log("comment error", error);
    }
    setCreateLoading(false);
  };

  const onDeleteComment = async (comment: Comment) => {
    setLoadingDeleteId(comment.id!);
    try {
      await commentRepo.delete(comment.id!, selectedPost?.id!);

      setPostState((prev) => ({
        ...prev,
        selectedPost: {
          ...prev.selectedPost,
          numberOfComments: prev.selectedPost?.numberOfComments! - 1,
        } as Post,
      }));

      setComments((prev) => prev.filter((item) => item.id !== comment.id));
    } catch (error) {
      console.log("CommentDelete Error", error);
    }
    setLoadingDeleteId("");
  };

  const getPostComments = async () => {
    try {
      const comments = await commentRepo.getByPost(selectedPost?.id!);

      setComments(comments as Comment[]);
    } catch (error) {
      console.log("GetPostComments Error", error);
    }
    setFetchLoading(false);
  };

  useEffect(() => {
    if (!selectedPost) return;
    getPostComments();
  }, [selectedPost]);

  useEffect(() => {
    try {
      const data = encrypt(commentText);
      setEncryptedData(data);
    } catch (error) {
      console.log(error);
    }
  }, [commentText]);

  useEffect(() => {
    fetchRedditUser(user?.uid);
  }, [user]);

  return (
    <Box
      bg="surface.card"
      borderRadius="0 0 lg lg"
      p={2}
      border="1px solid"
      borderColor="border.default"
      borderTop="none"
    >
      <Flex direction="column" pl={10} pr={4} mb={6} fontSize="sm" width="100%">
        {!fetchLoading && (
          <CommentInput
            commentText={commentText}
            setCommentText={setCommentText}
            user={user}
            createLoading={createLoading}
            onCreateComments={onCreateComments}
          />
        )}
      </Flex>
      <Stack spacing={6} p={2}>
        {fetchLoading ? (
          <>
            {[0, 1, 2].map((item) => (
              <Box key={item} padding="6" bg="surface.card">
                <SkeletonCircle size="10" />
                <SkeletonText mt="4" noOfLines={2} spacing="4" />
              </Box>
            ))}
          </>
        ) : (
          <>
            {comments.length === 0 ? (
              <Flex
                direction="column"
                justify="center"
                align="center"
                borderTop="1px solid"
                borderColor="border.subtle"
                p={20}
              >
                <Text fontWeight={700} color="text.tertiary">
                  No Comments Yet
                </Text>
              </Flex>
            ) : (
              <>
                {comments.map((comment) => (
                  <CommentItem
                    key={comment.id}
                    comment={comment}
                    onDeleteComment={onDeleteComment}
                    isLoading={loadingDeleteId === comment.id!}
                    userId={user?.uid}
                  />
                ))}
              </>
            )}
          </>
        )}
      </Stack>
    </Box>
  );
};
export default Comments;
