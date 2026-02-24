import { Flex, Textarea, Button, Text } from "@chakra-ui/react";
import React from "react";
import AuthButtons from "../../../Navbar/RightContent/AuthButtons";

type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
};

type CommentInputProps = {
  commentText: string;
  setCommentText: (value: string) => void;
  user: AuthUser;
  createLoading: boolean;
  onCreateComments: (commentText: string) => void;
};

const CommentInput: React.FC<CommentInputProps> = ({
  commentText,
  setCommentText,
  user,
  createLoading,
  onCreateComments,
}) => {
  return (
    <Flex direction="column" position="relative">
      {user ? (
        <>
          <Text mb={1} fontSize="xs" color="text.secondary">
            Comment as{" "}
            <Text as="span" color="text.primary" fontWeight={600}>
              {user?.email?.split("@")[0]}
            </Text>
          </Text>
          <Textarea
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            placeholder="What are your thoughts?"
            fontSize="sm"
            borderRadius="lg"
            minHeight="160px"
            pb={10}
            border="1px solid"
            borderColor="border.default"
            bg="surface.input"
            _placeholder={{ color: "text.tertiary" }}
            _focus={{
              outline: "none",
              bg: "surface.card",
              border: "1px solid",
              borderColor: "border.focus",
            }}
          />
          <Flex
            position="absolute"
            left="1px"
            right={0.1}
            bottom="1px"
            justify="flex-end"
            bg="surface.input"
            p="6px 8px"
            borderRadius="0 0 lg lg"
          >
            <Button
              size="sm"
              disabled={!commentText.length}
              isLoading={createLoading}
              onClick={() => onCreateComments(commentText)}
            >
              Comment
            </Button>
          </Flex>
        </>
      ) : (
        <Flex
          align="center"
          justify="space-between"
          borderRadius="lg"
          border="1px solid"
          borderColor="border.default"
          p={4}
        >
          <Text fontWeight={600} fontSize="sm">
            Log in or sign up to leave a comment
          </Text>
          <AuthButtons />
        </Flex>
      )}
    </Flex>
  );
};
export default CommentInput;
