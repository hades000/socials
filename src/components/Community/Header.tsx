import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";
import { Community } from "../../atoms/CommunitiesAtom";
import useCommunityData from "../../hooks/useCommunityData";

type HeaderProps = {
  communityData: Community;
};

const Header: React.FC<HeaderProps> = ({ communityData }) => {
  const { communityStateValue, onJoinOrCommunity, loading } =
    useCommunityData();
  const isJoined = !!communityStateValue.mySnippets.find(
    (item) => item.communityId === communityData.id,
  );

  return (
    <Flex
      direction="column"
      width="100%"
      height={{ base: "120px", md: "146px" }}
    >
      <Box height="50%" bg="surface.cardHover" />
      <Flex
        justifyContent="center"
        bg="surface.card"
        height="50%"
        borderBottom="1px solid"
        borderColor="border.default"
      >
        <Flex width="95%" maxWidth="960px">
          {communityStateValue.currentCommunity?.imageURL ? (
            <Image
              borderRadius="full"
              boxSize="66px"
              src={communityStateValue.currentCommunity.imageURL}
              alt={`${communityData.id} community`}
              position="relative"
              top={-3}
              border="4px solid"
              borderColor="surface.card"
              bg="surface.card"
            />
          ) : (
            <Box
              boxSize="66px"
              borderRadius="full"
              position="relative"
              top={-3}
              bg="white"
              border="4px solid"
              borderColor="surface.card"
              display="flex"
              alignItems="center"
              justifyContent="center"
              color="black"
              fontFamily="heading"
              fontWeight={800}
              fontSize="xl"
            >
              {communityData.id.charAt(0).toUpperCase()}
            </Box>
          )}
          <Flex padding="10px 16px" align="center">
            <Flex direction="column" mr={6}>
              <Text
                fontWeight={800}
                fontSize="lg"
                fontFamily="heading"
                color="text.primary"
              >
                {communityData.id}
              </Text>
              <Text fontWeight={600} fontSize="xs" color="text.secondary">
                a/{communityData.id}
              </Text>
            </Flex>
            <Button
              variant={isJoined ? "outline" : "solid"}
              size="sm"
              isLoading={loading}
              onClick={() => {
                onJoinOrCommunity(communityData, isJoined);
              }}
            >
              {isJoined ? "Joined" : "Join"}
            </Button>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};
export default Header;
