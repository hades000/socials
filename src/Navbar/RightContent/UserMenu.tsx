import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Box,
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  Switch,
  Text,
  useColorMode,
} from "@chakra-ui/react";
import React from "react";
import { CgProfile } from "react-icons/cg";
import { MdOutlineLogin } from "react-icons/md";
import { VscAccount } from "react-icons/vsc";

import { useRouter } from "next/router";
import { IoSparkles } from "react-icons/io5";
import { useSetRecoilState } from "recoil";
import { authModelState } from "../../atoms/authModalAtom";
import { useAuth } from "../../lib/auth/useAuth";

type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
};

type UserMenuProps = {
  user?: AuthUser | null;
};

const UserMenu: React.FC<UserMenuProps> = ({ user }) => {
  const router = useRouter();
  const setAuthModalState = useSetRecoilState(authModelState);
  const { colorMode, toggleColorMode } = useColorMode();
  const { signOut: logout } = useAuth();

  const handelNavigatePage = () => {
    if (user) {
      router.push({
        pathname: `/profile/${user?.uid}`,
        query: {
          uid: user?.uid.toString(),
        },
      });
    }
  };

  return (
    <Menu>
      <MenuButton
        cursor="pointer"
        padding="0px 6px"
        borderRadius="lg"
        _hover={{ bg: "surface.cardHover" }}
        transition="all 0.15s"
      >
        <Flex align="center" gap={1}>
          {user ? (
            <>
              <Box
                boxSize="28px"
                borderRadius="full"
                bg="white"
                display="flex"
                alignItems="center"
                justifyContent="center"
                color="black"
                fontFamily="heading"
                fontWeight={800}
                fontSize="xs"
              >
                {user?.displayName?.charAt(0).toUpperCase() ||
                  user?.email?.charAt(0).toUpperCase() ||
                  "A"}
              </Box>
              <Flex
                display={{ base: "none", lg: "flex" }}
                flexDirection="column"
                fontSize="xs"
                alignItems="flex-start"
                ml={1}
                mr={4}
              >
                <Text fontWeight={700} color="text.primary">
                  {user?.displayName || user?.email?.split("@")[0]}
                </Text>
                <Flex alignItems="center">
                  <Icon
                    as={IoSparkles}
                    color="text.tertiary"
                    mr={1}
                    fontSize="10px"
                  />
                  <Text color="text.secondary" fontSize="2xs">
                    1 karma
                  </Text>
                </Flex>
              </Flex>
            </>
          ) : (
            <Icon fontSize={24} color="text.secondary" as={VscAccount} />
          )}
          <ChevronDownIcon color="text.secondary" />
        </Flex>
      </MenuButton>
      <MenuList
        mt={2}
        bg="surface.elevated"
        borderColor="border.default"
        borderRadius="lg"
        py={1}
      >
        <MenuItem
          fontSize="sm"
          fontWeight="600"
          closeOnSelect={false}
          _hover={{ bg: "surface.cardHover" }}
          bg="transparent"
        >
          <Flex gap={2} align="center">
            <Switch
              isChecked={colorMode === "dark"}
              onChange={toggleColorMode}
              size="sm"
            />
            <Text>Dark Mode</Text>
          </Flex>
        </MenuItem>
        {user ? (
          <>
            <MenuDivider borderColor="border.default" />
            <MenuItem
              fontSize="sm"
              fontWeight={600}
              _hover={{ bg: "surface.cardHover" }}
              bg="transparent"
              onClick={handelNavigatePage}
            >
              <Flex align="center">
                <Icon
                  fontSize={18}
                  mr={2}
                  as={CgProfile}
                  color="text.secondary"
                />
                Profile
              </Flex>
            </MenuItem>
            <MenuDivider borderColor="border.default" />
            <MenuItem
              fontSize="sm"
              fontWeight={600}
              _hover={{ bg: "surface.cardHover" }}
              bg="transparent"
              onClick={logout}
            >
              <Flex align="center">
                <Icon
                  fontSize={18}
                  mr={2}
                  as={MdOutlineLogin}
                  color="text.secondary"
                />
                Log Out
              </Flex>
            </MenuItem>
          </>
        ) : (
          <>
            <MenuItem
              fontSize="sm"
              fontWeight={600}
              _hover={{ bg: "surface.cardHover" }}
              bg="transparent"
              onClick={() => setAuthModalState({ open: true, view: "login" })}
            >
              <Flex align="center">
                <Icon
                  fontSize={18}
                  mr={2}
                  as={MdOutlineLogin}
                  color="text.secondary"
                />
                Log In / Sign Up
              </Flex>
            </MenuItem>
          </>
        )}
      </MenuList>
    </Menu>
  );
};
export default UserMenu;
