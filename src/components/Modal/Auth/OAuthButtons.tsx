import { Button, Flex, Image, Text } from "@chakra-ui/react";
import React, { useEffect } from "react";
import { useAuth } from "../../../lib/auth/useAuth";
import { userRepo } from "../../../lib/db/provider";

const OAuthButtons: React.FC = () => {
  const { signInWithGoogle, user, loading, error } = useAuth();

  useEffect(() => {
    if (user) {
      userRepo.create({
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || "",
        photoURL: user.photoURL || "",
        emailVerified: user.emailVerified,
      });
    }
  }, [user]);

  return (
    <Flex direction="column" width="100%" mb={4}>
      <Button
        variant="oauth"
        mb={2}
        isLoading={loading}
        onClick={() => signInWithGoogle()}
        height="40px"
        borderRadius="lg"
        border="1px solid"
        borderColor="border.default"
        bg="surface.card"
        _hover={{ bg: "surface.cardHover" }}
        fontSize="sm"
        fontWeight={500}
      >
        <Image src="/images/googlelogo.png" height="20px" mr={3} />
        Continue with Google
      </Button>
      {error && (
        <Text textAlign="center" color="status.danger" fontSize="xs" mt={1}>
          {error.message}
        </Text>
      )}
    </Flex>
  );
};
export default OAuthButtons;
