import { Flex, Image, useColorMode, useColorModeValue } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useAuth } from "../lib/auth/useAuth";
import { userRepo } from "../lib/db/provider";
import { defaultMenuItem } from "../atoms/directoryMenuAtom";
import useDirectory from "../hooks/useDirectory";
import Directory from "./Directory/Directory";
import RightContent from "./RightContent/RightContent";
import SearchInput from "./SearchInput";
import { redditProfileImage } from "./store";

interface RedditUserDocument {
  userId?: string;
  userName: string;
  userEmail?: string;
  userImage: string;
  redditImage: string;
  timestamp: { seconds: number; nanoseconds?: number };
}

const Navbar: React.FC = () => {
  const { user } = useAuth();
  const [redditUserImage, setRedditUserImage] = useState("");
  const [userCreates, setUserCreate] = useState<boolean>(false);
  const { onSelectMenuItem } = useDirectory();
  const { colorMode } = useColorMode();
  const bg = useColorModeValue("white", "blackAlpha.800");

  const getUserData = async () => {
    if (user) {
      try {
        const existingUser = await userRepo.getRedditUser(user.uid);
        if (existingUser) {
          setUserCreate(false);
        } else {
          setUserCreate(true);
        }
      } catch (error) {
        console.log(error);
      }
    } else return;
  };

  const userCreate = async (session: any) => {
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
      userCreate(user);
    } else return;
  }, [user, userCreates]);

  return (
    <Flex
      bg={bg}
      height="44px"
      padding="6px 12px"
      justify={{ md: "space-between" }}
    >
      <Flex
        align="center"
        width={{ base: "40px", md: "auto" }}
        mr={{ base: 0, md: 2 }}
        cursor="pointer"
        onClick={() => onSelectMenuItem(defaultMenuItem)}
      >
        <Image src="/images/redditFace.svg" height="30px" />
        <Image
          src={
            colorMode === "light"
              ? "/images/redditText.svg"
              : "/images/Reddit-Word-Dark.svg"
          }
          height="46px"
          display={{ base: "none", md: "unset" }}
        />
      </Flex>
      {user && <Directory />}
      <SearchInput
        user={user && { ...user, emailVerified: user.emailVerified ?? false }}
      />
      <RightContent
        user={user && { ...user, emailVerified: user.emailVerified ?? false }}
      />
    </Flex>
  );
};
export default Navbar;
