import { Button, Flex, Icon, Input, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { useSetRecoilState } from "recoil";
import { authModelState } from "../../../atoms/authModalAtom";
import { useAuth } from "../../../lib/auth/useAuth";
import { BsDot } from "react-icons/bs";

const inputStyles = {
  fontSize: "sm",
  borderRadius: "lg",
  border: "1px solid",
  borderColor: "border.default",
  bg: "surface.input",
  _placeholder: { color: "text.tertiary" },
  _hover: { borderColor: "text.secondary" },
  _focus: {
    outline: "none",
    bg: "surface.card",
    border: "1px solid",
    borderColor: "border.focus",
  },
};

const ResetPassword: React.FC = () => {
  const setAuthModalState = useSetRecoilState(authModelState);
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const { sendPasswordResetEmail, loading: sending, error } = useAuth();

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    await sendPasswordResetEmail(email);
    setSuccess(true);
  };

  return (
    <Flex direction="column" alignItems="center" width="100%">
      <Text fontWeight={700} mb={2} fontSize="md" color="text.primary">
        Reset your password
      </Text>
      {success ? (
        <Text mb={4} fontSize="sm" color="text.secondary">
          Check your email :)
        </Text>
      ) : (
        <>
          <Text fontSize="xs" textAlign="center" mb={3} color="text.secondary">
            Enter the email associated with your account and we will send you a
            reset link
          </Text>
          <form onSubmit={onSubmit} style={{ width: "100%" }}>
            <Input
              required
              name="email"
              placeholder="Email"
              type="email"
              mb={2}
              onChange={(event) => setEmail(event.target.value)}
              {...inputStyles}
            />
            {error && (
              <Text textAlign="center" fontSize="xs" color="status.danger">
                {error.message}
              </Text>
            )}
            <Button
              width="100%"
              height="36px"
              mb={2}
              mt={2}
              type="submit"
              isLoading={sending}
            >
              Reset Password
            </Button>
          </form>
        </>
      )}
      <Flex
        alignItems="center"
        fontSize="xs"
        fontWeight={700}
        cursor="pointer"
        mt={2}
      >
        <Text
          color="text.link"
          _hover={{ textDecoration: "underline" }}
          onClick={() =>
            setAuthModalState((prev) => ({
              ...prev,
              view: "login",
            }))
          }
        >
          LOG IN
        </Text>
        <Icon as={BsDot} color="text.tertiary" />
        <Text
          color="text.link"
          _hover={{ textDecoration: "underline" }}
          onClick={() =>
            setAuthModalState((prev) => ({
              ...prev,
              view: "signup",
            }))
          }
        >
          SIGN UP
        </Text>
      </Flex>
    </Flex>
  );
};
export default ResetPassword;
