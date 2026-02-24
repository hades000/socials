import {
  Box,
  Button,
  Divider,
  Flex,
  Icon,
  Image,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";
import moment from "moment";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { RiCakeLine } from "react-icons/ri";
import { useSetRecoilState } from "recoil";

import { Community, CommunityState } from "../../atoms/CommunitiesAtom";
import { useAuth } from "../../lib/auth/useAuth";
import { communityRepo } from "../../lib/db/provider";
import { storageProvider } from "../../lib/storage/provider";
import useSelectFile from "../../hooks/useSelectFile";

type AboutProps = {
  communityData: Community;
};

const About: React.FC<AboutProps> = ({ communityData }) => {
  const { user } = useAuth();
  const selectedFieldRef = useRef<HTMLInputElement>(null);
  const { selectedFile, setSelectedFile, onSelectedFile } = useSelectFile();
  const [uploadingImage, setUploadingImage] = useState(false);
  const setCommunityStateValue = useSetRecoilState(CommunityState);

  const onUploadingImage = async () => {
    if (!selectedFile) return;
    setUploadingImage(true);

    try {
      const downLodeUrl = await storageProvider.upload(
        `communities/${communityData.id}/image`,
        selectedFile,
      );
      await communityRepo.updateImage(communityData.id, downLodeUrl);

      setCommunityStateValue((prev) => ({
        ...prev,
        currentCommunity: {
          ...prev.currentCommunity,
          imageUrl: downLodeUrl,
        } as Community,
      }));
    } catch (error) {
      console.log("onUploader Image", error);
    }
    setUploadingImage(false);
  };

  return (
    <Box position="sticky" top="14px">
      <Flex
        justify="space-between"
        align="center"
        bg="surface.cardHover"
        color="text.primary"
        p={3}
        borderRadius="lg lg 0 0"
        border="1px solid"
        borderColor="border.default"
        borderBottom="none"
      >
        <Text fontSize="sm" fontWeight={700}>
          About Community
        </Text>
        <Icon
          as={HiOutlineDotsHorizontal}
          cursor="pointer"
          color="text.secondary"
        />
      </Flex>
      <Flex
        direction="column"
        p={3}
        bg="surface.card"
        borderRadius="0 0 lg lg"
        border="1px solid"
        borderColor="border.default"
        borderTop="none"
      >
        <Stack>
          <Flex width="100%" p={2} fontSize="sm" fontWeight={700}>
            <Flex direction="column" flexGrow={1}>
              <Text color="text.primary">
                {communityData.numberOfMembers.toLocaleString()}
              </Text>
              <Text color="text.secondary" fontWeight={400} fontSize="xs">
                Members
              </Text>
            </Flex>
            <Flex direction="column" flexGrow={1}>
              <Text color="text.primary">1</Text>
              <Text color="text.secondary" fontWeight={400} fontSize="xs">
                Online
              </Text>
            </Flex>
          </Flex>
          <Divider borderColor="border.default" />

          <Flex
            align="center"
            width="100%"
            p={1}
            fontWeight={500}
            fontSize="sm"
            color="text.secondary"
          >
            <Icon as={RiCakeLine} fontSize={18} mr={2} />
            {communityData.createdAt && (
              <Text>
                Created{" "}
                {moment(
                  new Date(communityData.createdAt?.seconds * 1000),
                ).format("MMM DD, YYYY")}
              </Text>
            )}
          </Flex>
          <Link href={`/r/${communityData.id}/submit`}>
            <Button mt={3} size="sm" width="100%">
              Create Post
            </Button>
          </Link>
          {user?.uid === communityData.creatorId && (
            <>
              <Divider borderColor="border.default" />
              <Stack spacing={1} fontSize="sm">
                <Text fontWeight={600} color="text.primary">
                  Admin
                </Text>
                <Flex align="center" justify="space-between">
                  <Text
                    color="text.link"
                    cursor="pointer"
                    _hover={{ textDecoration: "underline" }}
                    onClick={() => selectedFieldRef.current?.click()}
                  >
                    Change Image
                  </Text>
                  {communityData.imageURL || selectedFile ? (
                    <Image
                      src={selectedFile || communityData.imageURL}
                      borderRadius="full"
                      boxSize="40px"
                      alt="community image"
                    />
                  ) : (
                    <Box
                      boxSize="40px"
                      borderRadius="full"
                      bg="white"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      color="black"
                      fontFamily="heading"
                      fontWeight={800}
                      fontSize="lg"
                      mr={2}
                    >
                      {communityData.id?.charAt(0).toUpperCase()}
                    </Box>
                  )}
                </Flex>
                {selectedFile &&
                  (uploadingImage ? (
                    <Spinner />
                  ) : (
                    <Text
                      cursor="pointer"
                      onClick={onUploadingImage}
                      color="text.link"
                    >
                      Save Changes
                    </Text>
                  ))}
                <input
                  id="file-upload"
                  type="file"
                  accept="image/x-png,image/gif,image/jpeg"
                  hidden
                  ref={selectedFieldRef}
                  onChange={onSelectedFile}
                />
              </Stack>
            </>
          )}
        </Stack>
      </Flex>
    </Box>
  );
};
export default About;
