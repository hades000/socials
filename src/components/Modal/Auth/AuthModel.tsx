import {
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";
import React, { useEffect } from "react";
import { useRecoilState } from "recoil";
import { authModelState } from "../../../atoms/authModalAtom";
import { useAuth } from "../../../lib/auth/useAuth";
import AuthInput from "./AuthInput";
import OAuthButtons from "./OAuthButtons";
import ResetPassword from "./ResetPassword";

const AuthModel: React.FC = () => {
  const [modelState, setModelState] = useRecoilState(authModelState);
  const { user } = useAuth();

  const handleClose = () => {
    setModelState((prev) => ({
      ...prev,
      open: false,
    }));
  };

  useEffect(() => {
    if (user) handleClose();
  }, [user]);

  return (
    <>
      <Modal isOpen={modelState.open} onClose={handleClose}>
        <ModalOverlay bg="blackAlpha.700" />
        <ModalContent
          bg="surface.elevated"
          borderColor="border.default"
          borderWidth="1px"
          borderRadius="xl"
        >
          <ModalHeader textAlign="center" fontFamily="heading" fontWeight={700}>
            {modelState.view === "login" && "Log In"}
            {modelState.view === "signup" && "Sign Up"}
            {modelState.view === "resetPassword" && "Reset Password"}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            pb={6}
          >
            <Flex
              direction="column"
              align="center"
              justify="center"
              width="70%"
            >
              {modelState.view === "login" || modelState.view === "signup" ? (
                <>
                  <OAuthButtons />
                  <Text
                    color="text.tertiary"
                    fontWeight={600}
                    fontSize="xs"
                    my={2}
                  >
                    OR
                  </Text>
                  <AuthInput />
                </>
              ) : (
                <ResetPassword />
              )}
            </Flex>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};
export default AuthModel;
