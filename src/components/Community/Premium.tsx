import { Button, Flex, Icon, Stack, Text } from "@chakra-ui/react";
import React from "react";
import { GiCheckedShield } from "react-icons/gi";

const Premium: React.FC = () => {
  return (
    <Flex
      direction="column"
      bg="surface.card"
      borderRadius="lg"
      p="12px"
      border="1px solid"
      borderColor="border.default"
    >
      <Flex mb={2}>
        <Icon as={GiCheckedShield} fontSize={26} color="white" mt={2} />
        <Stack spacing={1} fontSize="sm" pl={2}>
          <Text fontWeight={600} color="text.primary">
            Arvillium Pro
          </Text>
          <Text color="text.secondary" fontSize="xs">
            The best Arvillium experience
          </Text>
        </Stack>
      </Flex>
      <Button size="sm">Try Now</Button>
    </Flex>
  );
};
export default Premium;
