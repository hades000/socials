import {
  Box,
  Divider,
  Flex,
  Icon,
  Image,
  Text,
  useColorMode,
} from "@chakra-ui/react";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import {
  IoHomeOutline,
  IoHome,
  IoChatbubblesOutline,
  IoChatbubbles,
  IoMoonOutline,
  IoSunnyOutline,
} from "react-icons/io5";
import { useRecoilValue } from "recoil";
import { CommunityState } from "../../atoms/CommunitiesAtom";

type NavItemProps = {
  href: string;
  icon: React.ElementType;
  activeIcon: React.ElementType;
  label: string;
  isActive: boolean;
  collapsed: boolean;
};

const NavItem: React.FC<NavItemProps> = ({
  href,
  icon,
  activeIcon,
  label,
  isActive,
  collapsed,
}) => (
  <Link href={href}>
    <Flex
      align="center"
      gap={3}
      px={3}
      py="10px"
      borderRadius="lg"
      cursor="pointer"
      bg={isActive ? "surface.cardHover" : "transparent"}
      color={isActive ? "text.primary" : "text.secondary"}
      fontWeight={isActive ? 600 : 400}
      _hover={{ bg: "surface.cardHover", color: "text.primary" }}
      transition="all 0.15s"
      title={collapsed ? label : undefined}
    >
      <Icon as={isActive ? activeIcon : icon} fontSize="20px" flexShrink={0} />
      {!collapsed && (
        <Text fontSize="sm" noOfLines={1}>
          {label}
        </Text>
      )}
    </Flex>
  </Link>
);

type LeftSidebarProps = {
  collapsed?: boolean;
};

const LeftSidebar: React.FC<LeftSidebarProps> = ({ collapsed = false }) => {
  const router = useRouter();
  const communityStateValue = useRecoilValue(CommunityState);
  const { colorMode, toggleColorMode } = useColorMode();
  const currentPath = router.asPath;

  const navItems = [
    {
      href: "/",
      icon: IoHomeOutline,
      activeIcon: IoHome,
      label: "Home",
    },
    {
      href: "/chat",
      icon: IoChatbubblesOutline,
      activeIcon: IoChatbubbles,
      label: "Chat",
    },
  ];

  return (
    <Flex
      direction="column"
      h="calc(100vh - 48px)"
      bg="surface.sidebar"
      borderRight="1px solid"
      borderColor="border.default"
      py={3}
      px={collapsed ? 2 : 3}
      position="sticky"
      top="48px"
      overflowY="auto"
      overflowX="hidden"
    >
      <Flex direction="column" gap={1}>
        {navItems.map((item) => (
          <NavItem
            key={item.href}
            {...item}
            isActive={currentPath === item.href}
            collapsed={collapsed}
          />
        ))}
      </Flex>

      <Divider my={3} borderColor="border.default" />

      {!collapsed && (
        <Text
          fontSize="2xs"
          fontWeight={600}
          color="text.tertiary"
          textTransform="uppercase"
          letterSpacing="wider"
          px={3}
          mb={2}
        >
          Communities
        </Text>
      )}

      <Flex direction="column" gap={1} flex={1}>
        {communityStateValue.mySnippets.map((snippet) => (
          <Link key={snippet.communityId} href={`/r/${snippet.communityId}`}>
            <Flex
              align="center"
              gap={3}
              px={3}
              py="8px"
              borderRadius="lg"
              cursor="pointer"
              _hover={{ bg: "surface.cardHover" }}
              transition="all 0.15s"
              title={collapsed ? `a/${snippet.communityId}` : undefined}
            >
              {snippet.imageURL ? (
                <Image
                  src={snippet.imageURL}
                  alt={snippet.communityId}
                  boxSize="20px"
                  borderRadius="full"
                  flexShrink={0}
                />
              ) : (
                <Box
                  boxSize="20px"
                  borderRadius="full"
                  bg="white"
                  flexShrink={0}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  color="black"
                  fontSize="8px"
                  fontWeight={800}
                >
                  {snippet.communityId?.charAt(0).toUpperCase()}
                </Box>
              )}
              {!collapsed && (
                <Text fontSize="sm" noOfLines={1} color="text.secondary">
                  a/{snippet.communityId}
                </Text>
              )}
            </Flex>
          </Link>
        ))}
      </Flex>

      <Divider my={3} borderColor="border.default" />

      <Flex
        align="center"
        gap={3}
        px={3}
        py="10px"
        borderRadius="lg"
        cursor="pointer"
        _hover={{ bg: "surface.cardHover" }}
        onClick={toggleColorMode}
        transition="all 0.15s"
        title={collapsed ? "Toggle theme" : undefined}
      >
        <Icon
          as={colorMode === "light" ? IoMoonOutline : IoSunnyOutline}
          fontSize="20px"
          flexShrink={0}
          color="text.secondary"
        />
        {!collapsed && (
          <Text fontSize="sm" color="text.secondary">
            {colorMode === "light" ? "Dark Mode" : "Light Mode"}
          </Text>
        )}
      </Flex>
    </Flex>
  );
};

export default LeftSidebar;
