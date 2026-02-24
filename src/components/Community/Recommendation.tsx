import {
  Box,
  Button,
  Flex,
  Image,
  Skeleton,
  SkeletonCircle,
  Stack,
  Text,
} from "@chakra-ui/react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

import { Community } from "../../atoms/CommunitiesAtom";
import { communityRepo } from "../../lib/db/provider";
import useCommunityData from "../../hooks/useCommunityData";

const Recommendation: React.FC = () => {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [isViewAll, setIsViewAll] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const { communityStateValue, onJoinOrCommunity } = useCommunityData();

  const getCommunityRecommendation = async () => {
    setLoading(true);
    try {
      const allCommunities = await communityRepo.getTopCommunities();

      if (isViewAll) {
        setCommunities(allCommunities as Community[]);
      } else {
        setCommunities((allCommunities as Community[]).slice(0, 5));
      }
    } catch (error) {
      console.log("getCommunityRecommendation", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getCommunityRecommendation();
  }, [isViewAll]);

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
        color="white"
        p="12px"
        bg="surface.cardHover"
        height="50px"
        fontWeight={700}
        fontSize="sm"
      >
        <Text color="text.primary">Top Communities</Text>
      </Flex>
      <Flex direction="column">
        {loading ? (
          <Stack mt={2} p={3} spacing={3}>
            <Flex justify="space-between" align="center">
              <SkeletonCircle size="8" />
              <Skeleton height="10px" width="70%" />
            </Flex>
            <Flex justify="space-between" align="center">
              <SkeletonCircle size="8" />
              <Skeleton height="10px" width="70%" />
            </Flex>
            <Flex justify="space-between" align="center">
              <SkeletonCircle size="8" />
              <Skeleton height="10px" width="70%" />
            </Flex>
          </Stack>
        ) : (
          <>
            {communities.map((item, index) => {
              const isJoined = !!communityStateValue.mySnippets.find(
                (snippet) => snippet.communityId === item.id,
              );
              return (
                <Link key={item.id} href={`/r/${item.id}`}>
                  <Flex
                    position="relative"
                    align="center"
                    fontSize="sm"
                    borderBottom="1px solid"
                    borderColor="border.default"
                    p="10px 12px"
                    fontWeight={600}
                    _hover={{ bg: "surface.cardHover" }}
                    transition="all 0.15s"
                  >
                    <Flex width="80%" align="center">
                      <Flex width="15%">
                        <Text mr={2} color="text.tertiary" fontSize="xs">
                          {index + 1}
                        </Text>
                      </Flex>
                      <Flex align="center" width="80%">
                        {item.imageURL ? (
                          <Image
                            borderRadius="full"
                            boxSize="24px"
                            src={item.imageURL}
                            alt={item.id}
                            mr={2}
                          />
                        ) : (
                          <Box
                            boxSize="24px"
                            borderRadius="full"
                            bg="white"
                            mr={2}
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            color="black"
                            fontSize="xs"
                            fontWeight={700}
                            flexShrink={0}
                          >
                            {item.id.charAt(0).toUpperCase()}
                          </Box>
                        )}
                        <Text
                          noOfLines={1}
                          color="text.primary"
                        >{`a/${item.id}`}</Text>
                      </Flex>
                    </Flex>
                    <Box position="absolute" right="10px">
                      <Button
                        size="sm"
                        variant={isJoined ? "outline" : "solid"}
                      >
                        {isJoined ? "Joined" : "Join"}
                      </Button>
                    </Box>
                  </Flex>
                </Link>
              );
            })}
            <Box p="10px 12px">
              <Button
                size="sm"
                variant="outline"
                width="100%"
                onClick={() =>
                  isViewAll ? setIsViewAll(false) : setIsViewAll(true)
                }
              >
                {isViewAll ? "Show Less" : "View All"}
              </Button>
            </Box>
          </>
        )}
      </Flex>
    </Flex>
  );
};
export default Recommendation;
