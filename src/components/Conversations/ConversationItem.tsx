import { Box, Flex, Icon, Image, Stack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import moment from "moment";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BsFillChatDotsFill } from "react-icons/bs";
import { ImUsers } from "react-icons/im";

import { Community } from "../../atoms/CommunitiesAtom";
import { decrypt } from "../../lib/crypto";
import { communityRepo, messageRepo } from "../../lib/db/provider";
import { MessageBody } from "../Feed/Messages";

type Props = {
  user: Community;
};

function ConversationItem({ user }: Props) {
  const [userCommunities, SetUserCommunities] = useState<Community>();
  const [decryptMessage, setDecryptedMessage] = useState("");
  const [lastSeenMessages, setLastSeenMessages] = useState<MessageBody[]>([]);
  const router = useRouter();
  const {
    query: { userInCommunities },
  } = router;

  const getChatUser = async (userId: any) => {
    if (userId) {
      try {
        const community = await communityRepo.getById(userId);
        if (community) {
          SetUserCommunities(community as Community);
        }
      } catch (error: any) {
        console.log(error.message);
      }
    } else return;
  };

  useEffect(() => {
    if (!userCommunities?.id) return;
    const unsubscribe = messageRepo.subscribe(
      userCommunities.id,
      (messages) => {
        setLastSeenMessages(messages as any[]);
      },
    );
    return () => unsubscribe();
  }, [userCommunities?.id]);

  useEffect(() => {
    getChatUser(user.id);
  }, [user]);

  useEffect(() => {
    try {
      if (lastSeenMessages.length > 0) {
        const data = decrypt(lastSeenMessages[0].messageBody);
        setDecryptedMessage(data);
      }
    } catch (error: any) {
      console.log(error.message);
    }
  }, [userCommunities?.id, lastSeenMessages]);

  const isActive = userInCommunities === userCommunities?.id;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <Stack
        direction="row"
        align="center"
        justify="space-between"
        p={3}
        cursor="pointer"
        borderRadius="lg"
        bg={isActive ? "surface.cardHover" : "transparent"}
        _hover={{ bg: "surface.cardHover" }}
        onClick={() =>
          router.push({
            query: {
              userInCommunities: userCommunities?.id,
              member: userCommunities?.numberOfMembers,
            },
          })
        }
        position="relative"
        transition="background 0.15s"
      >
        {userCommunities?.imageURL ? (
          <Flex position="relative" flexShrink={0}>
            <Image
              borderRadius="full"
              boxSize="40px"
              src={userCommunities?.imageURL}
              mr={2}
              objectFit="cover"
            />
            <Icon
              as={BsFillChatDotsFill}
              position="absolute"
              bottom={-1}
              right={1}
              fontSize={12}
              color="text.tertiary"
            />
          </Flex>
        ) : (
          <Flex position="relative" flexShrink={0}>
            <Flex
              boxSize="40px"
              borderRadius="full"
              bg="white"
              align="center"
              justify="center"
              mr={2}
            >
              <Text fontWeight={700} fontSize="md" color="black">
                {userCommunities?.id?.charAt(0).toUpperCase()}
              </Text>
            </Flex>
            <Icon
              as={BsFillChatDotsFill}
              position="absolute"
              bottom={-1}
              right={1}
              fontSize={12}
              color="text.tertiary"
            />
          </Flex>
        )}

        <Flex justify="space-between" width="80%" height="100%">
          <Flex direction="column" width="70%" height="100%" gap={0.5}>
            <Text
              fontWeight={600}
              fontSize="sm"
              color="text.primary"
              whiteSpace="nowrap"
              overflow="hidden"
              textOverflow="ellipsis"
            >
              a/{userCommunities?.id}
            </Text>

            <Flex align="center" gap={1.5}>
              <Icon as={ImUsers} fontSize={12} color="text.tertiary" />
              <Text
                color="text.secondary"
                whiteSpace="nowrap"
                overflow="hidden"
                textOverflow="ellipsis"
                fontSize="xs"
              >
                {decryptMessage ? decryptMessage : "No messages yet..."}
              </Text>
            </Flex>
          </Flex>
          <Text
            color="text.tertiary"
            position="absolute"
            right={3}
            top={3}
            textAlign="right"
            fontSize="xs"
          >
            {moment(
              new Date((userCommunities?.createdAt?.seconds as any) * 1000),
            ).fromNow()}
          </Text>
        </Flex>
      </Stack>
    </motion.div>
  );
}

export default ConversationItem;
