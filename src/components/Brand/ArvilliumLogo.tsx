import { Flex, Text } from "@chakra-ui/react";
import React from "react";

type ArvilliumLogoProps = {
  showText?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeMap = {
  sm: { icon: 28, fontSize: "lg" as const, gap: 2 },
  md: { icon: 32, fontSize: "xl" as const, gap: 2 },
  lg: { icon: 48, fontSize: "2xl" as const, gap: 3 },
};

const ArvilliumLogo: React.FC<ArvilliumLogoProps> = ({
  showText = true,
  size = "md",
}) => {
  const { icon, fontSize, gap } = sizeMap[size];

  return (
    <Flex align="center" gap={gap} cursor="pointer" userSelect="none">
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="64" height="64" rx="16" fill="#FFFFFF" />
        <path d="M32 14L48 50H38L34.5 42H29.5L26 50H16L32 14Z" fill="#000000" />
        <path d="M32 24L37 36H27L32 24Z" fill="#FFFFFF" />
      </svg>
      {showText && (
        <Text
          fontFamily="heading"
          fontWeight={700}
          fontSize={fontSize}
          color="text.primary"
          lineHeight={1}
          display={{ base: "none", md: "block" }}
        >
          Arvillium
        </Text>
      )}
    </Flex>
  );
};

export default ArvilliumLogo;
