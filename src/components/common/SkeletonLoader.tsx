import { Skeleton, Stack } from "@chakra-ui/react";
import React from "react";

type Props = {
  count: number;
  height: string;
  width?: string;
};

function SkeletonLoader({ count, height, width }: Props) {
  return (
    <Stack spacing={3}>
      {[...Array(count)].map((_, i) => (
        <Skeleton
          key={i}
          height={height}
          width={width ? { base: "full", md: width } : "full"}
          borderRadius="lg"
          startColor="surface.cardHover"
          endColor="border.default"
        />
      ))}
    </Stack>
  );
}

export default SkeletonLoader;
