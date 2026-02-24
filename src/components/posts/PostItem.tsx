import {
  Alert,
  AlertIcon,
  Box,
  Flex,
  Icon,
  Image,
  Skeleton,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";
import moment from "moment";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { BsChat, BsDot } from "react-icons/bs";
import {
  IoArrowDownCircleOutline,
  IoArrowDownCircleSharp,
  IoArrowRedoOutline,
  IoArrowUpCircleOutline,
  IoArrowUpCircleSharp,
  IoBookmarkOutline,
} from "react-icons/io5";

import { Post } from "../../atoms/PostAtom";
import { decrypt } from "../../lib/crypto";

type PostItemProps = {
  post: Post;
  userIsCreator: boolean;
  userVoteValue?: number;
  onVote: (
    event: React.MouseEvent<Element, MouseEvent>,
    post: Post,
    vote: number,
    communityId: string,
  ) => void;
  onDeletePost: (post: Post) => Promise<boolean>;
  onSelectPost?: (post: Post) => void;
  homePage?: boolean;
};

const PostItem: React.FC<PostItemProps> = ({
  post,
  userIsCreator,
  userVoteValue,
  onVote,
  onDeletePost,
  onSelectPost,
  homePage,
}) => {
  const [loadingImage, setLoadingImage] = useState(true);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [error, setError] = useState(false);
  const [decryptedData, setDecryptedData] = useState({
    title: "",
    body: "",
    creatorDisplayName: "",
    imageURL: "",
  });
  const singlePostPage = !onSelectPost;
  const router = useRouter();

  const handleDelete = async (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    event.stopPropagation();
    setLoadingDelete(true);
    try {
      const success = await onDeletePost(post);

      if (!success) {
        throw new Error("Failed to Delete Post");
      }

      console.log("Post was Successfully Deleted");

      if (singlePostPage) {
        router.push(`/r/${post.communityId}`);
      }
    } catch (error: any) {
      setError(error.message);
    }
    setLoadingDelete(false);
  };

  useEffect(() => {
    const arr = [];
    const arrName: string[] = [];

    if (post.body) {
      arr.push(post.title, post.body, post.creatorDisplayName, post.imageURL);
      arrName.push("title", "body", "creatorDisplayName", "imageURL");
    } else {
      arr.push(post.title, post.creatorDisplayName, post.imageURL);
      arrName.push("title", "creatorDisplayName", "imageURL");
    }

    try {
      for (let index = 0; index < arr.length; index++) {
        if (arr[index]) {
          const data = decrypt(arr[index]!);

          setDecryptedData((prev) => ({
            ...prev,
            [arrName[index]]: data,
          }));
        } else return;
      }
    } catch (error) {
      console.log(error);
    }
  }, [post]);

  return (
    <Flex
      bg="surface.card"
      border="1px solid"
      borderColor={singlePostPage ? "transparent" : "border.default"}
      borderRadius={singlePostPage ? "lg lg 0 0" : "lg"}
      _hover={{
        borderColor: singlePostPage ? "transparent" : "text.secondary",
      }}
      cursor={singlePostPage ? "unset" : "pointer"}
      onClick={() => onSelectPost && onSelectPost(post)}
      transition="border-color 0.15s"
      overflow="hidden"
    >
      {/* Vote column */}
      <Flex
        direction="column"
        align="center"
        bg={singlePostPage ? "transparent" : "surface.input"}
        p={2}
        width="40px"
        borderRadius={singlePostPage ? "0" : "lg 0 0 lg"}
        gap="2px"
      >
        <Icon
          as={
            userVoteValue === 1 ? IoArrowUpCircleSharp : IoArrowUpCircleOutline
          }
          color={userVoteValue === 1 ? "vote.up" : "text.tertiary"}
          fontSize={20}
          onClick={(event) => onVote(event, post, 1, post.communityId)}
          cursor="pointer"
          _hover={{ color: "vote.up" }}
          transition="color 0.15s"
        />
        <Text
          fontSize="xs"
          fontWeight={700}
          color={
            userVoteValue === 1
              ? "vote.up"
              : userVoteValue === -1
                ? "vote.down"
                : "text.secondary"
          }
        >
          {post.voteStatus}
        </Text>
        <Icon
          as={
            userVoteValue === -1
              ? IoArrowDownCircleSharp
              : IoArrowDownCircleOutline
          }
          color={userVoteValue === -1 ? "vote.down" : "text.tertiary"}
          fontSize={20}
          onClick={(event) => onVote(event, post, -1, post.communityId)}
          cursor="pointer"
          _hover={{ color: "vote.down" }}
          transition="color 0.15s"
        />
      </Flex>

      {/* Post content */}
      <Flex direction="column" width="100%">
        {error && (
          <Alert
            status="error"
            bg="status.danger"
            color="white"
            borderRadius={0}
          >
            <AlertIcon color="white" />
            <Text mr={2}>{error}</Text>
          </Alert>
        )}
        <Stack spacing={1} p="10px 12px">
          {/* Meta line */}
          <Flex
            align="center"
            gap={1}
            fontSize="xs"
            color="text.secondary"
            flexWrap="wrap"
          >
            {homePage && (
              <>
                {post.communityImageURL ? (
                  <Image
                    src={post.communityImageURL}
                    borderRadius="full"
                    boxSize="18px"
                    mr={1}
                  />
                ) : (
                  <Box
                    boxSize="18px"
                    borderRadius="full"
                    bg="white"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    color="black"
                    fontSize="8px"
                    fontWeight={800}
                    fontFamily="heading"
                    mr={1}
                  >
                    {post.communityId?.charAt(0).toUpperCase()}
                  </Box>
                )}
                <Link href={`r/${post.communityId}`}>
                  <Text
                    fontWeight={700}
                    color="text.primary"
                    _hover={{ textDecoration: "underline" }}
                    onClick={(event) => event.stopPropagation}
                  >{`a/${post.communityId}`}</Text>
                </Link>
                <Icon as={BsDot} color="text.tertiary" fontSize={8} />
              </>
            )}
            <Text color="text.tertiary">
              Posted by u/{decryptedData.creatorDisplayName}{" "}
              {moment(new Date(post.createdAt?.seconds * 1000)).fromNow()}
            </Text>
          </Flex>

          {/* Title */}
          <Text
            fontSize="md"
            fontWeight={600}
            color="text.primary"
            lineHeight="1.3"
          >
            {decryptedData.title}
          </Text>

          {/* Body */}
          {decryptedData.body && (
            <Text fontSize="sm" color="text.secondary" lineHeight="1.5">
              {decryptedData.body}
            </Text>
          )}

          {/* Image */}
          {post.imageURL && (
            <Flex justify="center" align="center" pt={2}>
              {loadingImage && (
                <Skeleton height="200px" width="100%" borderRadius="md" />
              )}
              <Image
                src={decryptedData.imageURL}
                maxHeight="460px"
                alt="Post Image"
                display={loadingImage ? "none" : "unset"}
                onLoad={() => setLoadingImage(false)}
                borderRadius="md"
              />
            </Flex>
          )}
        </Stack>

        {/* Action bar */}
        <Flex ml={1} mb={1} color="text.tertiary" fontWeight={600} gap={1}>
          <Flex
            align="center"
            p="6px 10px"
            borderRadius="full"
            _hover={{ bg: "surface.cardHover" }}
            cursor="pointer"
            transition="all 0.15s"
            gap={1}
          >
            <Icon as={BsChat} fontSize="14px" />
            <Text fontSize="xs">{post.numberOfComments}</Text>
          </Flex>
          <Flex
            align="center"
            p="6px 10px"
            borderRadius="full"
            _hover={{ bg: "surface.cardHover" }}
            cursor="pointer"
            transition="all 0.15s"
            gap={1}
          >
            <Icon as={IoArrowRedoOutline} fontSize="14px" />
            <Text fontSize="xs">Share</Text>
          </Flex>
          <Flex
            align="center"
            p="6px 10px"
            borderRadius="full"
            _hover={{ bg: "surface.cardHover" }}
            cursor="pointer"
            transition="all 0.15s"
            gap={1}
          >
            <Icon as={IoBookmarkOutline} fontSize="14px" />
            <Text fontSize="xs">Save</Text>
          </Flex>
          {userIsCreator && (
            <Flex
              align="center"
              p="6px 10px"
              borderRadius="full"
              _hover={{ bg: "surface.cardHover", color: "status.danger" }}
              cursor="pointer"
              onClick={handleDelete}
              transition="all 0.15s"
              gap={1}
            >
              {loadingDelete ? (
                <Spinner size="sm" />
              ) : (
                <>
                  <Icon as={AiOutlineDelete} fontSize="14px" />
                  <Text fontSize="xs">Delete</Text>
                </>
              )}
            </Flex>
          )}
        </Flex>
      </Flex>
    </Flex>
  );
};
export default PostItem;
