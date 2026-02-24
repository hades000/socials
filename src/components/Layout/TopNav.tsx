import { Flex } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "../../lib/auth/useAuth";
import { userRepo } from "../../lib/db/provider";
import { defaultMenuItem } from "../../atoms/directoryMenuAtom";
import useDirectory from "../../hooks/useDirectory";
import RightContent from "../../Navbar/RightContent/RightContent";
import SearchInput from "../../Navbar/SearchInput";
import ArvilliumLogo from "../Brand/ArvilliumLogo";
import { redditProfileImage } from "../../Navbar/store";

const TopNav: React.FC = () => {
  const { user } = useAuth();
  const [userCreates, setUserCreate] = useState(false);
  const [redditUserImage, setRedditUserImage] = useState("");
  const { onSelectMenuItem } = useDirectory();

  const getUserData = async () => {
    if (!user) return;
    try {
      const existingUser = await userRepo.getRedditUser(user.uid);
      setUserCreate(!existingUser);
    } catch (error) {
      console.log(error);
    }
  };

  const createUser = async () => {
    await userRepo.createRedditUser(user?.uid || "", {
      userId: user?.uid || "",
      userName: user?.displayName || "",
      userEmail: user?.email || "",
      userImage: user?.photoURL || "",
      redditImage: redditUserImage,
      timestamp: { seconds: Math.floor(Date.now() / 1000) },
    } as any);
  };

  useEffect(() => {
    getUserData();
    setRedditUserImage(
      redditProfileImage[Math.floor(Math.random() * redditProfileImage.length)],
    );
    if (userCreates) {
      createUser();
    }
  }, [user, userCreates]);

  return (
    <Flex
      bg="surface.nav"
      h="48px"
      px={4}
      align="center"
      borderBottom="1px solid"
      borderColor="border.default"
      position="sticky"
      top={0}
      zIndex={1000}
      gap={4}
    >
      <Flex
        align="center"
        flexShrink={0}
        cursor="pointer"
        onClick={() => onSelectMenuItem(defaultMenuItem)}
      >
        <Link href="/">
          <ArvilliumLogo size="sm" />
        </Link>
      </Flex>

      <Flex flex={1} maxW="600px" mx="auto">
        <SearchInput
          user={user && { ...user, emailVerified: user.emailVerified ?? false }}
        />
      </Flex>

      <RightContent
        user={user && { ...user, emailVerified: user.emailVerified ?? false }}
      />
    </Flex>
  );
};

export default TopNav;
