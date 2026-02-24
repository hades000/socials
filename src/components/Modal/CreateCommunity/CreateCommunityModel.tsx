import {
  Box,
  Button,
  Checkbox,
  Flex,
  Icon,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { BsFillEyeFill, BsFillPersonFill } from "react-icons/bs";
import { HiLockClosed } from "react-icons/hi";

import { useAuth } from "../../../lib/auth/useAuth";
import { communityRepo } from "../../../lib/db/provider";
import useDirectory from "../../../hooks/useDirectory";

type CreateCommunityModelProps = {
  open: boolean;
  handleClose: () => void;
};

const CreateCommunityModel: React.FC<CreateCommunityModelProps> = ({
  open,
  handleClose,
}) => {
  const { user } = useAuth();
  const [CommunitiesName, setCommunities] = useState("");
  const [charsRemaining, setCharsRemaining] = useState(21);
  const [communityType, setCommunityType] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toggleMenuOpen } = useDirectory();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value.length > 21) return;

    setCommunities(event.target.value);
    setCharsRemaining(21 - event.target.value.length);
  };

  const onCommunityTypeChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setCommunityType(event.target.name);
  };

  const handleCreateCommunity = async () => {
    if (error) setError("");

    const format = /[ `!@#$%^&*()+\-=\[\]{};':"\\|,.<>\/?~]/;

    if (format.test(CommunitiesName) || CommunitiesName.length < 3) {
      return setError(
        "Community names must be between 3–21 characters, and can only contain letters, numbers, or underscores.",
      );
    }

    setLoading(true);

    try {
      await communityRepo.create(
        {
          id: CommunitiesName,
          creatorId: user?.uid!,
          numberOfMembers: 1,
          privacyType:
            (communityType as "public" | "restricted" | "private") || "public",
        },
        user?.uid!,
        user?.email || "",
      );

      handleClose();
      toggleMenuOpen();
      setCommunityType("");
      setCommunities("");
      router.push(`r/${CommunitiesName}`);
    } catch (error: any) {
      console.log("HandleCreateCommunity Error", error);
      setError(error.message);
    }

    setLoading(false);
  };

  return (
    <>
      <Modal isOpen={open} onClose={handleClose} size="lg">
        <ModalOverlay bg="blackAlpha.700" />
        <ModalContent
          bg="surface.elevated"
          border="1px solid"
          borderColor="border.default"
          borderRadius="xl"
        >
          <ModalHeader
            display="flex"
            flexDirection="column"
            fontSize="md"
            fontWeight={700}
            p={4}
          >
            Create a Community
          </ModalHeader>

          <Box px={4}>
            <ModalCloseButton />
            <ModalBody display="flex" flexDirection="column" p="0">
              <Text fontWeight={600} fontSize="sm" color="text.primary">
                Name
              </Text>
              <Text fontSize="xs" color="text.tertiary" mb={2}>
                Community names including capitalization cannot be changed
              </Text>
              <Text
                position="relative"
                top="28px"
                left="10px"
                width="20px"
                color="text.tertiary"
                fontSize="sm"
              >
                r/
              </Text>
              <Input
                position="relative"
                value={CommunitiesName}
                size="sm"
                pl="22px"
                onChange={handleChange}
                borderRadius="lg"
                border="1px solid"
                borderColor="border.default"
                bg="surface.input"
                _focus={{
                  outline: "none",
                  borderColor: "border.focus",
                  bg: "surface.card",
                }}
              />
              <Text
                fontSize="xs"
                mt={1}
                color={charsRemaining === 0 ? "status.danger" : "text.tertiary"}
              >
                {charsRemaining} Characters Remaining
              </Text>
              {error && (
                <Text fontSize="xs" color="status.danger" mt={1}>
                  {error}
                </Text>
              )}
              <Box mt={4} mb={4}>
                <Text
                  fontWeight={600}
                  fontSize="sm"
                  color="text.primary"
                  mb={2}
                >
                  Community Type
                </Text>
                <Stack spacing={3}>
                  <Checkbox
                    name="public"
                    isChecked={communityType === "public"}
                    onChange={onCommunityTypeChange}
                    colorScheme="gray"
                  >
                    <Flex align="center">
                      <Icon
                        as={BsFillPersonFill}
                        color="text.secondary"
                        mr={2}
                      />
                      <Text fontSize="sm" mr={1} fontWeight={500}>
                        Public
                      </Text>
                      <Text fontSize="xs" color="text.tertiary">
                        Anyone can view, post and comment
                      </Text>
                    </Flex>
                  </Checkbox>
                  <Checkbox
                    name="restricted"
                    isChecked={communityType === "restricted"}
                    onChange={onCommunityTypeChange}
                    colorScheme="gray"
                  >
                    <Flex align="center">
                      <Icon as={BsFillEyeFill} color="text.secondary" mr={2} />
                      <Text fontSize="sm" mr={1} fontWeight={500}>
                        Restricted
                      </Text>
                      <Text fontSize="xs" color="text.tertiary">
                        Anyone can view, only approved users can post
                      </Text>
                    </Flex>
                  </Checkbox>
                  <Checkbox
                    name="private"
                    isChecked={communityType === "private"}
                    onChange={onCommunityTypeChange}
                    colorScheme="gray"
                  >
                    <Flex align="center">
                      <Icon as={HiLockClosed} color="text.secondary" mr={2} />
                      <Text fontSize="sm" mr={1} fontWeight={500}>
                        Private
                      </Text>
                      <Text fontSize="xs" color="text.tertiary">
                        Only approved users can view and post
                      </Text>
                    </Flex>
                  </Checkbox>
                </Stack>
              </Box>
            </ModalBody>
          </Box>

          <ModalFooter
            bg="surface.card"
            borderTop="1px solid"
            borderColor="border.default"
            borderRadius="0 0 xl xl"
          >
            <Button
              variant="outline"
              size="sm"
              mr={3}
              onClick={handleClose}
              borderRadius="full"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleCreateCommunity}
              isLoading={loading}
              borderRadius="full"
            >
              Create Community
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
export default CreateCommunityModel;
