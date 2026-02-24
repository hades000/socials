import { Button, Flex, Input, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useSetRecoilState } from "recoil";

import { authModelState } from "../../../atoms/authModalAtom";
import { useAuth } from "../../../lib/auth/useAuth";
import { AUTH_ERRORS } from "../../../lib/auth/provider";
import { userRepo } from "../../../lib/db/provider";

const SignUp: React.FC = () => {
  const setAuthModelState = useSetRecoilState(authModelState);
  const [signUpForm, setSignUpForm] = useState({
    email: "",
    password: "",
    conformPassword: "",
  });
  const [formError, setFormError] = useState("");

  const { signUpWithEmail, user, loading, error: authError } = useAuth();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formError) setFormError("");

    if (signUpForm.password !== signUpForm.conformPassword) {
      setFormError("Password Do Not Match");
      return;
    }

    signUpWithEmail(signUpForm.email, signUpForm.password);
  };

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSignUpForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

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

  return (
    <form onSubmit={onSubmit}>
      <Input
        required
        name="email"
        placeholder="Email"
        type="email"
        mb={2}
        onChange={onChange}
        {...inputStyles}
      />
      <Input
        required
        name="password"
        placeholder="Password"
        type="password"
        mb={2}
        onChange={onChange}
        {...inputStyles}
      />
      <Input
        required
        name="conformPassword"
        placeholder="Confirm Password"
        type="password"
        mb={2}
        onChange={onChange}
        {...inputStyles}
      />
      {(formError || authError) && (
        <Text textAlign="center" color="status.danger" fontSize="xs">
          {formError ||
            AUTH_ERRORS[authError?.message as keyof typeof AUTH_ERRORS]}
        </Text>
      )}
      <Button
        width="100%"
        height="36px"
        mt={2}
        mb={2}
        type="submit"
        isLoading={loading}
      >
        Sign Up
      </Button>
      <Flex fontSize="xs" justifyContent="center">
        <Text mr={1} color="text.secondary">
          Already a member?
        </Text>
        <Text
          color="text.link"
          fontWeight={700}
          cursor="pointer"
          _hover={{ textDecoration: "underline" }}
          onClick={() =>
            setAuthModelState((prev) => ({
              ...prev,
              view: "login",
            }))
          }
        >
          Log In
        </Text>
      </Flex>
    </form>
  );
};
export default SignUp;
