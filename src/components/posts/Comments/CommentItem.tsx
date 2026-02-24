import {
  Avatar,
  Box,
  Flex,
  Icon,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";
import moment from "moment";
import React, { useEffect, useState } from "react";
import {
  IoArrowDownCircleOutline,
  IoArrowUpCircleOutline,
} from "react-icons/io5";
import { decrypt } from "../../../lib/crypto";

export type Comment = {
  id?: string;
  creatorId: string;
  creatorDisplayText: string;
  creatorPhotoURL: string;
  communityId: string;
  postId: string;
  postTitle: string;
  text: string;
  createdAt: { seconds: number; nanoseconds?: number };
};

type CommentItemProps = {
  comment: Comment;
  onDeleteComment: (comment: Comment) => void;
  isLoading: boolean;
  userId?: string;
};

const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  onDeleteComment,
  isLoading,
  userId,
}) => {
  const [decryptedData, setDecryptedData] = useState({
    text: "",
    creatorDisplayText: "",
  });

  useEffect(() => {
    const arr = [comment.text, comment.creatorDisplayText];
    const arrName = ["text", "creatorDisplayText"];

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
  }, [comment]);

  return (
    <Flex>
      <Box mr={3}>
        <Avatar
          src={comment.creatorPhotoURL}
          size="sm"
          name={decryptedData.creatorDisplayText}
          bg="white"
          color="black"
        />
      </Box>
      <Stack spacing={1} flex={1}>
        <Flex align="center" gap={2} fontSize="xs" color="text.secondary">
          <Text fontWeight={600} color="text.primary">
            {decryptedData.creatorDisplayText}
          </Text>
          <Text color="text.tertiary">
            {moment(new Date(comment.createdAt?.seconds * 1000)).fromNow()}
          </Text>
          {isLoading && <Spinner size="sm" />}
        </Flex>
        <Text fontSize="sm" color="text.primary">
          {decryptedData.text}
        </Text>
        <Flex align="center" gap={3} color="text.tertiary" fontSize="sm">
          <Icon
            as={IoArrowUpCircleOutline}
            cursor="pointer"
            _hover={{ color: "vote.up" }}
            transition="color 0.15s"
          />
          <Icon
            as={IoArrowDownCircleOutline}
            cursor="pointer"
            _hover={{ color: "vote.down" }}
            transition="color 0.15s"
          />
          {userId === comment.creatorId && (
            <>
              <Text
                fontSize="xs"
                cursor="pointer"
                _hover={{ color: "text.primary" }}
                transition="color 0.15s"
              >
                Edit
              </Text>
              <Text
                fontSize="xs"
                cursor="pointer"
                _hover={{ color: "status.danger" }}
                onClick={() => onDeleteComment(comment)}
                transition="color 0.15s"
              >
                Delete
              </Text>
            </>
          )}
        </Flex>
      </Stack>
    </Flex>
  );
};
export default CommentItem;
