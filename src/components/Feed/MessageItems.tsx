import { Box, Flex, Image, Stack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import moment from "moment";
import React, { useEffect, useState } from "react";

import { decrypt } from "../../lib/crypto";
import { MessageBody } from "./Messages";

type Props = {
  message: MessageBody;
  userId: string;
};

function MessageItems({ message, userId }: Props) {
  const [decryptedData, setDecryptedData] = useState({
    senderName: "",
    senderEmail: "",
    messageBody: "",
    senderImageUrl: "",
  });

  useEffect(() => {
    const arr = [
      message.senderName,
      message.senderEmail,
      message.messageBody,
      message.senderImageUrl,
    ];
    const arrName = [
      "senderName",
      "senderEmail",
      "messageBody",
      "senderImageUrl",
    ];

    try {
      for (let index = 0; index < arr.length; index++) {
        if (arr[index]) {
          const data = decrypt(arr[index]!);

          setDecryptedData((prev) => ({
            ...prev,
            [arrName[index]]: data,
          }));
        } else return;
      }
    } catch (error) {
      console.log(error);
    }
  }, [message]);

  const isSender = message.senderId === userId;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <Stack
        direction="row"
        p={3}
        spacing={3}
        _hover={{ bg: "surface.cardHover" }}
        justify={isSender ? "flex-end" : "flex-start"}
        wordBreak="break-word"
        transition="background 0.15s"
      >
        {message.senderId && (
          <>
            {!isSender && (
              <Flex align="flex-end" flexShrink={0}>
                {decryptedData.senderImageUrl ? (
                  <Image
                    src={decryptedData.senderImageUrl}
                    height="32px"
                    width="32px"
                    rounded="full"
                    objectFit="cover"
                  />
                ) : (
                  <Flex
                    width="32px"
                    height="32px"
                    rounded="full"
                    bg="white"
                    align="center"
                    justify="center"
                  >
                    <Text fontSize="sm" fontWeight={700} color="black">
                      {decryptedData.senderName?.charAt(0).toUpperCase()}
                    </Text>
                  </Flex>
                )}
              </Flex>
            )}
            <Stack spacing={1} maxWidth="70%">
              <Stack
                direction="row"
                align="center"
                spacing={2}
                justify={isSender ? "flex-end" : "flex-start"}
              >
                {!isSender && (
                  <Text fontWeight={600} fontSize="xs" color="text.primary">
                    {decryptedData.senderName}
                  </Text>
                )}
                <Text fontSize="xs" color="text.tertiary">
                  {moment(new Date(message.sendedAt?.seconds * 1000)).fromNow()}
                </Text>
              </Stack>
              <Flex justify={isSender ? "flex-end" : "flex-start"}>
                <Box
                  bg={isSender ? "white" : "surface.cardHover"}
                  color={isSender ? "black" : "text.primary"}
                  px={3}
                  py={2}
                  borderRadius={
                    isSender ? "16px 16px 4px 16px" : "16px 16px 16px 4px"
                  }
                  fontSize="sm"
                >
                  <Text fontWeight={400}>{decryptedData.messageBody}</Text>
                </Box>
              </Flex>
            </Stack>
          </>
        )}
      </Stack>
    </motion.div>
  );
}

export default MessageItems;
