import { Flex, Icon } from "@chakra-ui/react";
import { useRouter } from "next/router";
import React from "react";
import { BsArrowUpRightCircle, BsChatDots } from "react-icons/bs";
import { GrAdd } from "react-icons/gr";
import { IoNotificationsOutline } from "react-icons/io5";

const Icons: React.FC = () => {
  const router = useRouter();

  return (
    <Flex align="center" gap={1}>
      <Flex display={{ base: "none", md: "flex" }} align="center" gap={1}>
        <Flex
          p="6px"
          cursor="pointer"
          borderRadius="md"
          _hover={{ bg: "surface.cardHover" }}
          transition="all 0.15s"
        >
          <Icon
            as={BsArrowUpRightCircle}
            fontSize={18}
            color="text.secondary"
          />
        </Flex>
      </Flex>
      <Flex
        p="6px"
        cursor="pointer"
        borderRadius="md"
        _hover={{ bg: "surface.cardHover" }}
        onClick={() => router.push("/chat")}
        transition="all 0.15s"
      >
        <Icon as={BsChatDots} fontSize={18} color="text.secondary" />
      </Flex>
      <Flex
        p="6px"
        cursor="pointer"
        borderRadius="md"
        _hover={{ bg: "surface.cardHover" }}
        transition="all 0.15s"
      >
        <Icon
          as={IoNotificationsOutline}
          fontSize={18}
          color="text.secondary"
        />
      </Flex>
      <Flex
        display={{ base: "none", md: "flex" }}
        p="6px"
        cursor="pointer"
        borderRadius="md"
        _hover={{ bg: "surface.cardHover" }}
        transition="all 0.15s"
      >
        <Icon as={GrAdd} fontSize={18} color="text.secondary" />
      </Flex>
    </Flex>
  );
};
export default Icons;
