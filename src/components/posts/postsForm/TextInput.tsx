import { Button, Flex, Input, Stack, Textarea } from "@chakra-ui/react";
import React from "react";

type TextInputProps = {
  textInputs: {
    title: string;
    body: string;
  };
  onChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  handleCreatePost: () => void;
  loading: boolean;
};

const TextInput: React.FC<TextInputProps> = ({
  textInputs,
  onChange,
  handleCreatePost,
  loading,
}) => {
  return (
    <Stack spacing={3} width="100%">
      <Input
        name="title"
        value={textInputs.title}
        onChange={onChange}
        fontSize="sm"
        borderRadius="lg"
        placeholder="Title"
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
      <Textarea
        name="body"
        fontSize="sm"
        value={textInputs.body}
        onChange={onChange}
        borderRadius="lg"
        height="100px"
        placeholder="Text (optional)"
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
      <Flex justify="flex-end">
        <Button
          size="sm"
          padding="0px 30px"
          disabled={!textInputs.title}
          isLoading={loading}
          onClick={handleCreatePost}
        >
          Post
        </Button>
      </Flex>
    </Stack>
  );
};
export default TextInput;
