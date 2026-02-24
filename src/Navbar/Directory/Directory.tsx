import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Flex,
  Icon,
  Image,
  Menu,
  MenuButton,
  MenuList,
  Text,
} from "@chakra-ui/react";
import React from "react";

import useDirectory from "../../hooks/useDirectory";
import Communities from "./Communities";

const Directory: React.FC = () => {
  const { directoryState, toggleMenuOpen } = useDirectory();

  return (
    <Menu isOpen={directoryState.isOpen}>
      <MenuButton
        cursor="pointer"
        padding="0px 6px"
        borderRadius="lg"
        mr={2}
        ml={{ base: 0, md: 2 }}
        _hover={{ bg: "surface.cardHover" }}
        onClick={toggleMenuOpen}
        transition="all 0.15s"
      >
        <Flex
          align="center"
          justify="space-between"
          width={{ base: "auto", lg: "200px" }}
        >
          <Flex align="center">
            {directoryState.selectedMenuItem.imageURL ? (
              <Image
                src={directoryState.selectedMenuItem.imageURL}
                borderRadius="full"
                boxSize="24px"
                mr={2}
              />
            ) : (
              <Icon
                fontSize={24}
                mr={{ base: 1, md: 2 }}
                as={directoryState.selectedMenuItem.icon}
                color={
                  directoryState.selectedMenuItem.iconColor === "black"
                    ? "text.primary"
                    : directoryState.selectedMenuItem.iconColor
                }
              />
            )}

            <Flex display={{ base: "none", lg: "flex" }}>
              <Text fontWeight={600} fontSize="sm" color="text.primary">
                {directoryState.selectedMenuItem.displayText}
              </Text>
            </Flex>
          </Flex>
          <ChevronDownIcon color="text.secondary" />
        </Flex>
      </MenuButton>
      <MenuList
        bg="surface.elevated"
        border="1px solid"
        borderColor="border.default"
        borderRadius="lg"
        py={2}
      >
        <Communities />
      </MenuList>
    </Menu>
  );
};
export default Directory;
