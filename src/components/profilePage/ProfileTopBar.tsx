import { Flex, Icon, Text } from "@chakra-ui/react";
import { useState } from "react";
import { BsCalendar4Week } from "react-icons/bs";
import { FaHotjar } from "react-icons/fa";
import { GoGraph } from "react-icons/go";
import { MdVerified } from "react-icons/md";

const filters = [
  { icon: MdVerified, label: "New" },
  { icon: FaHotjar, label: "Hot" },
  { icon: GoGraph, label: "Top" },
  { icon: BsCalendar4Week, label: "This Week" },
];

function ProfileTopBar() {
  const [active, setActive] = useState(0);

  return (
    <Flex
      justify="start"
      align="center"
      bg="surface.card"
      height="48px"
      borderRadius="lg"
      border="1px solid"
      borderColor="border.default"
      px={2}
      mb={4}
      gap={1}
    >
      {filters.map((filter, i) => (
        <Flex
          key={filter.label}
          px={3}
          py={1.5}
          cursor="pointer"
          alignItems="center"
          gap={2}
          borderRadius="full"
          fontSize="sm"
          fontWeight={active === i ? 600 : 400}
          color={active === i ? "text.primary" : "text.secondary"}
          bg={active === i ? "surface.cardHover" : "transparent"}
          _hover={{ bg: "surface.cardHover" }}
          transition="all 0.15s"
          onClick={() => setActive(i)}
          display={{ base: i < 2 ? "flex" : "none", md: "flex" }}
        >
          <Icon as={filter.icon} fontSize={16} />
          <Text>{filter.label}</Text>
        </Flex>
      ))}
    </Flex>
  );
}

export default ProfileTopBar;
