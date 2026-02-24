import { Flex, Icon, Stack, Text } from "@chakra-ui/react";
import { IoChatbubblesOutline } from "react-icons/io5";

type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
};

type Props = {
  user?: AuthUser;
};

function NoConversationSelected({ user }: Props) {
  return (
    <Flex height="100%" justify="center" align="center">
      <Stack spacing={4} align="center">
        <Icon as={IoChatbubblesOutline} fontSize={64} color="text.tertiary" />
        <Text fontSize="lg" fontWeight={600} color="text.primary">
          {user ? "Select a Conversation" : "You Need To Login"}
        </Text>
        <Text fontSize="sm" color="text.tertiary">
          {user
            ? "Choose a community chat from the sidebar"
            : "Log in to access community chats"}
        </Text>
      </Stack>
    </Flex>
  );
}

export default NoConversationSelected;
