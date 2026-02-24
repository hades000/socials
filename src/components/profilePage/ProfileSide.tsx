import { Button, Flex, Icon, Image, Stack, Text } from "@chakra-ui/react";
import moment from "moment";
import { useEffect, useState } from "react";
import { FaUserCheck } from "react-icons/fa";
import { GiCakeSlice, GiCheckedShield } from "react-icons/gi";
import { IoRocketSharp, IoShirtOutline } from "react-icons/io5";
import { MdVerified } from "react-icons/md";
import { useSetRecoilState } from "recoil";

import { authModelState } from "../../atoms/authModalAtom";
import { useAuth } from "../../lib/auth/useAuth";
import { userRepo } from "../../lib/db/provider";
import useDirectory from "../../hooks/useDirectory";

interface RedditUserDocument {
  userId?: string;
  userName: string;
  userEmail?: string;
  userImage: string;
  redditImage: string;
  timestamp: { seconds: number; nanoseconds?: number };
}

function ProfileSide() {
  const { user } = useAuth();
  const [redditUser, setRedditUser] = useState<RedditUserDocument>();
  const { toggleMenuOpen } = useDirectory();
  const setAuthModelState = useSetRecoilState(authModelState);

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

  const onClick = () => {
    if (!user) {
      setAuthModelState({ open: true, view: "login" });
      return;
    }

    toggleMenuOpen();
  };

  useEffect(() => {
    fetchRedditUser(user?.uid);
  }, [user]);

  const displayName = user?.displayName || user?.email?.split("@")[0];

  return (
    <Flex
      direction="column"
      bg="surface.card"
      borderRadius="lg"
      border="1px solid"
      borderColor="border.default"
      overflow="hidden"
    >
      <Flex
        align="flex-end"
        justify="center"
        height="120px"
        bg="surface.cardHover"
        position="relative"
      />
      <Flex justify="center" mt="-40px" position="relative" zIndex={1}>
        {redditUser?.redditImage ? (
          <Image
            src={redditUser?.redditImage}
            rounded="full"
            height="80px"
            width="80px"
            border="4px solid"
            borderColor="surface.card"
            objectFit="cover"
          />
        ) : (
          <Flex
            width="80px"
            height="80px"
            rounded="full"
            bg="white"
            align="center"
            justify="center"
            border="4px solid"
            borderColor="surface.card"
          >
            <Text fontSize="2xl" fontWeight={700} color="black">
              {displayName?.charAt(0).toUpperCase()}
            </Text>
          </Flex>
        )}
      </Flex>

      <Flex align="center" justify="center" mt={2} gap={2}>
        <Text fontWeight={700} fontSize="lg" color="text.primary">
          {displayName}
        </Text>
        <Icon as={GiCheckedShield} fontSize={18} color="text.secondary" />
      </Flex>
      <Text fontSize="xs" textAlign="center" color="text.tertiary" mb={3}>
        a/{user?.email}
      </Text>

      <Button
        mx={6}
        mb={3}
        size="sm"
        variant="outline"
        borderRadius="full"
        leftIcon={<Icon as={IoShirtOutline} />}
      >
        Style Your Avatar
      </Button>

      <Flex
        justify="center"
        gap={10}
        py={4}
        borderTop="1px solid"
        borderColor="border.default"
        mx={4}
      >
        <Stack spacing={0.5}>
          <Text fontWeight={600} fontSize="sm" color="text.primary">
            Karma
          </Text>
          <Flex align="center" gap={1} fontSize="xs" color="text.secondary">
            <Icon as={MdVerified} />
            27,465
          </Flex>
        </Stack>
        <Stack spacing={0.5}>
          <Text fontWeight={600} fontSize="sm" color="text.primary">
            Followers
          </Text>
          <Flex align="center" gap={1} fontSize="xs" color="text.secondary">
            <Icon as={FaUserCheck} />
            180
          </Flex>
        </Stack>
        <Stack spacing={0.5}>
          <Text fontWeight={600} fontSize="sm" color="text.primary">
            Cake Day
          </Text>
          {redditUser?.timestamp && (
            <Flex align="center" gap={1} fontSize="xs" color="text.secondary">
              <Icon as={GiCakeSlice} />
              {moment(new Date(redditUser?.timestamp?.seconds * 1000)).format(
                "MMM Do, YYYY",
              )}
            </Flex>
          )}
        </Stack>
      </Flex>

      <Flex
        px={6}
        py={3}
        gap={2}
        align="center"
        borderTop="1px solid"
        borderColor="border.default"
      >
        <Icon as={IoRocketSharp} color="text.tertiary" />
        <Text fontSize="xs" color="text.tertiary">
          Received the Rocket Like Award and more in the past 30 days
        </Text>
      </Flex>

      <Flex px={6} pb={4} pt={2}>
        <Button width="100%" size="sm" borderRadius="full" onClick={onClick}>
          New Post
        </Button>
      </Flex>
    </Flex>
  );
}

export default ProfileSide;
