import { Button, Flex, Input, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { useSetRecoilState } from "recoil";

import { authModelState } from "../../../atoms/authModalAtom";
import { useAuth } from "../../../lib/auth/useAuth";
import { AUTH_ERRORS } from "../../../lib/auth/provider";

type LoginProps = {};

const Login: React.FC<LoginProps> = () => {
  const setAuthModelState = useSetRecoilState(authModelState);
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const { signInWithEmail, loading, error } = useAuth();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    signInWithEmail(loginForm.email, loginForm.password);
  };

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLoginForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <form onSubmit={onSubmit}>
      <Input
        required
        name="email"
        placeholder="Email"
        type="email"
        mb={2}
        onChange={onChange}
        fontSize="sm"
        borderRadius="lg"
        border="1px solid"
        borderColor="border.default"
        _placeholder={{ color: "text.tertiary" }}
        _hover={{
          borderColor: "text.secondary",
        }}
        _focus={{
          outline: "none",
          bg: "surface.card",
          border: "1px solid",
          borderColor: "border.focus",
        }}
        bg="surface.input"
      />
      <Input
        required
        name="password"
        placeholder="Password"
        type="password"
        mb={2}
        onChange={onChange}
        fontSize="sm"
        borderRadius="lg"
        border="1px solid"
        borderColor="border.default"
        _placeholder={{ color: "text.tertiary" }}
        _hover={{
          borderColor: "text.secondary",
        }}
        _focus={{
          outline: "none",
          bg: "surface.card",
          border: "1px solid",
          borderColor: "border.focus",
        }}
        bg="surface.input"
      />
      <Text textAlign="center" color="status.danger" fontSize="xs">
        {AUTH_ERRORS[error?.message as keyof typeof AUTH_ERRORS]}
      </Text>
      <Button
        width="100%"
        height="36px"
        mt={2}
        mb={2}
        type="submit"
        isLoading={loading}
      >
        Log In
      </Button>
      <Flex justifyContent="center" mb={2}>
        <Text fontSize="xs" mr={1} color="text.secondary">
          Forgot your password?
        </Text>
        <Text
          fontSize="xs"
          color="text.link"
          cursor="pointer"
          fontWeight={600}
          _hover={{ textDecoration: "underline" }}
          onClick={() =>
            setAuthModelState((prev) => ({
              ...prev,
              view: "resetPassword",
            }))
          }
        >
          Reset
        </Text>
      </Flex>
      <Flex fontSize="xs" justifyContent="center">
        <Text mr={1} color="text.secondary">
          New Here?
        </Text>
        <Text
          color="text.link"
          fontWeight={700}
          cursor="pointer"
          _hover={{ textDecoration: "underline" }}
          onClick={() =>
            setAuthModelState((prev) => ({
              ...prev,
              view: "signup",
            }))
          }
        >
          Sign Up
        </Text>
      </Flex>
    </form>
  );
};
export default Login;
