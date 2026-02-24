import { SearchIcon } from "@chakra-ui/icons";
import React from "react";
import { Flex, Input, InputGroup, InputLeftElement } from "@chakra-ui/react";

type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
};

type SearchInputProps = {
  user?: AuthUser | null;
};

const SearchInput: React.FC<SearchInputProps> = ({ user }) => {
  return (
    <Flex flexGrow={1} maxWidth={user ? "auto" : "600px"} mr={2} align="center">
      <InputGroup>
        <InputLeftElement pointerEvents="none">
          <SearchIcon color="text.tertiary" mb={1} />
        </InputLeftElement>
        <Input
          type="tel"
          placeholder="Search Arvillium"
          fontSize="sm"
          bg="surface.input"
          borderRadius="full"
          border="1px solid"
          borderColor="border.default"
          h="36px"
          _placeholder={{ color: "text.tertiary" }}
          _hover={{
            borderColor: "text.secondary",
          }}
          _focus={{
            outline: "none",
            border: "1px solid",
            borderColor: "border.focus",
            bg: "surface.card",
          }}
        />
      </InputGroup>
    </Flex>
  );
};
export default SearchInput;
