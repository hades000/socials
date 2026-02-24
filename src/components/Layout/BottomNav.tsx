import { Flex, Icon, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";
import React from "react";
import {
  IoHomeOutline,
  IoHome,
  IoSearchOutline,
  IoSearch,
  IoAddCircle,
  IoChatbubblesOutline,
  IoChatbubbles,
  IoPersonOutline,
  IoPerson,
} from "react-icons/io5";
import { useSetRecoilState } from "recoil";
import { authModelState } from "../../atoms/authModalAtom";
import { useAuth } from "../../lib/auth/useAuth";

const BottomNav: React.FC = () => {
  const router = useRouter();
  const { user } = useAuth();
  const setAuthModalState = useSetRecoilState(authModelState);
  const currentPath = router.asPath;

  const handleAuthRequired = (href: string) => {
    if (!user) {
      setAuthModalState({ open: true, view: "login" });
      return;
    }
    router.push(href);
  };

  const items = [
    {
      href: "/",
      icon: IoHomeOutline,
      activeIcon: IoHome,
      label: "Home",
    },
    {
      href: "/_search",
      icon: IoSearchOutline,
      activeIcon: IoSearch,
      label: "Search",
    },
    {
      href: "/_create",
      icon: IoAddCircle,
      activeIcon: IoAddCircle,
      label: "Create",
      isBrand: true,
    },
    {
      href: "/chat",
      icon: IoChatbubblesOutline,
      activeIcon: IoChatbubbles,
      label: "Chat",
      authRequired: true,
    },
    {
      href: "/_profile",
      icon: IoPersonOutline,
      activeIcon: IoPerson,
      label: "Profile",
      authRequired: true,
    },
  ];

  return (
    <Flex
      display={{ base: "flex", md: "none" }}
      position="fixed"
      bottom={0}
      left={0}
      right={0}
      bg="surface.nav"
      borderTop="1px solid"
      borderColor="border.default"
      h="56px"
      pb="env(safe-area-inset-bottom)"
      zIndex={1000}
      align="center"
      justify="space-around"
    >
      {items.map((item) => {
        const isActive =
          item.href === "/"
            ? currentPath === "/"
            : currentPath.startsWith(item.href);

        return (
          <Flex
            key={item.href}
            direction="column"
            align="center"
            justify="center"
            flex={1}
            h="100%"
            cursor="pointer"
            transition="all 0.15s"
            onClick={() => {
              if (item.href === "/_search") {
                return;
              }
              if (item.href === "/_profile") {
                if (!user) {
                  setAuthModalState({ open: true, view: "login" });
                  return;
                }
                router.push(`/profile/${user.uid}`);
                return;
              }
              if (item.href === "/_create") {
                if (!user) {
                  setAuthModalState({ open: true, view: "login" });
                  return;
                }
                router.push("/");
                return;
              }
              if (item.authRequired) {
                handleAuthRequired(item.href);
              } else {
                router.push(item.href);
              }
            }}
          >
            <Icon
              as={isActive ? item.activeIcon : item.icon}
              fontSize={item.isBrand ? "28px" : "22px"}
              color={isActive ? "white" : "text.secondary"}
            />
            <Text
              fontSize="2xs"
              color={isActive ? "white" : "text.secondary"}
              fontWeight={isActive ? 600 : 400}
              mt="2px"
            >
              {item.label}
            </Text>
          </Flex>
        );
      })}
    </Flex>
  );
};

export default BottomNav;
