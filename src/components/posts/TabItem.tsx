import { Flex, Icon, Text } from "@chakra-ui/react";
import React from "react";
//@ts-ignore
import { TabItem } from "./NewPostForm";

type TabItemProps = {
  item: TabItem;
  selected: boolean;
  setSelectTab: (value: string) => void;
};

const TabItem: React.FC<TabItemProps> = ({ item, selected, setSelectTab }) => {
  return (
    <Flex
      justify="center"
      align="center"
      flexGrow={1}
      p="14px 0px"
      cursor="pointer"
      _hover={{ bg: "surface.cardHover" }}
      color={selected ? "text.primary" : "text.tertiary"}
      borderWidth={selected ? "0px 1px 2px 0px" : "0px 1px 1px 0px"}
      borderBottomColor={selected ? "white" : "border.default"}
      borderRightColor="border.default"
      fontWeight={selected ? 600 : 400}
      onClick={() => setSelectTab(item.title)}
      transition="all 0.15s"
    >
      <Flex align="center" height="20px" mr={2}>
        <Icon as={item.icon} />
      </Flex>
      <Text fontSize="xs">{item.title}</Text>
    </Flex>
  );
};
export default TabItem;
