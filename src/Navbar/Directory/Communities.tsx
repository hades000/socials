import { Box, Flex, Icon, MenuItem, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { GrAdd } from "react-icons/gr";
import { useRecoilValue } from "recoil";

import { CommunityState } from "../../atoms/CommunitiesAtom";
import CreateCommunityModel from "../../components/Modal/CreateCommunity/CreateCommunityModel";
import MenuListItem from "./MenuListItem";
import { IoEarthSharp } from "react-icons/io5";

const Communities: React.FC = () => {
  const [open, setOpen] = useState(false);
  const mySnippets = useRecoilValue(CommunityState).mySnippets;

  return (
    <>
      <CreateCommunityModel open={open} handleClose={() => setOpen(false)} />

      <Box mt={2} mb={3}>
        <Text
          pl={3}
          mb={1}
          fontSize="xs"
          fontWeight={600}
          color="text.tertiary"
          textTransform="uppercase"
          letterSpacing="0.05em"
        >
          Moderating
        </Text>
        {mySnippets
          .filter((item) => item.isModerator)
          .map((snippet) => (
            <MenuListItem
              key={snippet.communityId}
              icon={IoEarthSharp}
              displayText={`a/${snippet.communityId}`}
              link={`/r/${snippet.communityId}`}
              iconColor="text.secondary"
              imageURL={snippet.imageURL}
            />
          ))}
      </Box>

      <Box
        mt={2}
        mb={3}
        borderTop="1px solid"
        borderColor="border.default"
        pt={2}
      >
        <Text
          pl={3}
          mb={1}
          fontSize="xs"
          fontWeight={600}
          color="text.tertiary"
          textTransform="uppercase"
          letterSpacing="0.05em"
        >
          My Communities
        </Text>
        <MenuItem
          width="100%"
          fontSize="sm"
          _hover={{ bg: "surface.cardHover" }}
          onClick={() => {
            setOpen(true);
          }}
        >
          <Flex align="center">
            <Icon as={GrAdd} mr={2} fontSize={14} />
            Create Community
          </Flex>
        </MenuItem>
        {mySnippets.map((snippet) => (
          <MenuListItem
            key={snippet.communityId}
            icon={IoEarthSharp}
            displayText={`a/${snippet.communityId}`}
            link={`/r/${snippet.communityId}`}
            iconColor="text.secondary"
            imageURL={snippet.imageURL}
          />
        ))}
      </Box>
    </>
  );
};
export default Communities;
