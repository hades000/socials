import type { ComponentStyleConfig } from "@chakra-ui/theme";

export const Button: ComponentStyleConfig = {
  baseStyle: {
    borderRadius: "full",
    fontSize: "md",
    fontWeight: 700,
    letterSpacing: "0.02em",
    _focus: {
      boxShadow: "none",
    },
  },
  sizes: {
    sm: {
      fontSize: "xs",
      h: "32px",
      px: 4,
    },
    md: {
      fontSize: "md",
      h: "36px",
      px: 5,
    },
    lg: {
      fontSize: "lg",
      h: "44px",
      px: 6,
    },
  },
  variants: {
    solid: {
      color: "black",
      bg: "white",
      _hover: {
        bg: "gray.200",
        _disabled: {
          bg: "gray.400",
        },
      },
      _active: {
        bg: "gray.300",
      },
      _dark: {
        color: "black",
        bg: "white",
        _hover: {
          bg: "gray.200",
        },
        _active: {
          bg: "gray.300",
        },
      },
    },
    outline: {
      color: "text.primary",
      border: "1px solid",
      borderColor: "border.default",
      bg: "transparent",
      _hover: {
        bg: "surface.cardHover",
      },
    },
    ghost: {
      color: "text.secondary",
      _hover: {
        bg: "surface.cardHover",
      },
    },
    danger: {
      color: "white",
      bg: "status.danger",
      _hover: {
        opacity: 0.9,
      },
    },
    oauth: {
      height: "40px",
      border: "1px solid",
      borderColor: "border.default",
      bg: "surface.input",
      _hover: {
        bg: "surface.cardHover",
      },
    },
  },
};
