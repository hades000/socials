import { Alert, AlertIcon, Flex, Icon, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { BiPoll } from "react-icons/bi";
import { BsLink45Deg, BsMic } from "react-icons/bs";
import { IoDocumentText, IoImageOutline } from "react-icons/io5";

import { Post } from "../../atoms/PostAtom";
import { encrypt } from "../../lib/crypto";
import { postRepo } from "../../lib/db/provider";
import { storageProvider } from "../../lib/storage/provider";
import useSelectFile from "../../hooks/useSelectFile";
import ImageUpload from "./postsForm/ImageUpload";
import TextInput from "./postsForm/TextInput";
//@ts-ignore
import TabItem from "./TabItem";

type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
};

type NewPostFormProps = {
  user: AuthUser;
  communityImageURL?: string;
};

const formTabs = [
  {
    title: "Post",
    icon: IoDocumentText,
  },
  {
    title: "Images & Video",
    icon: IoImageOutline,
  },
  {
    title: "Link",
    icon: BsLink45Deg,
  },
  {
    title: "Poll",
    icon: BiPoll,
  },
  {
    title: "Talk",
    icon: BsMic,
  },
];

export type TabItem = {
  title: string;
  icon: typeof Icon.arguments;
};

const NewPostForm: React.FC<NewPostFormProps> = ({
  user,
  communityImageURL,
}) => {
  const router = useRouter();
  const [selectedTab, setSelectTab] = useState(formTabs[0].title);
  const [textInput, setTextInput] = useState({
    title: "",
    body: "",
  });
  const [encryptedData, setEncryptedData] = useState({
    title: "",
    body: "",
  });
  const { selectedFile, setSelectedFile, onSelectedFile } = useSelectFile();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleCreatePost = async () => {
    const { communityId } = router.query;

    const splitName = user.email!.split("@")[0];
    const dataName = encrypt(splitName);

    const newPost: Omit<Post, "id" | "createdAt"> = {
      communityId: communityId as string,
      creatorId: user.uid,
      communityImageURL: communityImageURL || "",
      creatorDisplayName: dataName,
      title: encryptedData.title,
      body: encryptedData.body,
      numberOfComments: 0,
      voteStatus: 0,
    };

    setLoading(true);
    try {
      const created = await postRepo.create(newPost);

      if (selectedFile) {
        const downloadURL = await storageProvider.upload(
          `posts/${created.id}/image`,
          selectedFile,
        );
        const encryptDownloadURL = encrypt(downloadURL);
        await postRepo.update(created.id!, { imageURL: encryptDownloadURL });
      }
      router.back();
    } catch (error: any) {
      console.log(error.message);
      setError(true);
    }
    setLoading(false);
  };

  const encryptData = (name: string, value: string) => {
    try {
      const data = encrypt(value);

      setEncryptedData((prev) => ({
        ...prev,
        [name]: data,
      }));
    } catch (error) {
      console.log(error);
    }
  };

  const onTextChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const {
      target: { name, value },
    } = event;
    encryptData(name, value);
    setTextInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Flex
      direction="column"
      bg="surface.card"
      borderRadius="lg"
      border="1px solid"
      borderColor="border.default"
      mt={2}
      overflow="hidden"
    >
      <Flex width="100%">
        {formTabs.map((item) => (
          <TabItem
            key={item.title}
            item={item}
            selected={item.title === selectedTab}
            setSelectTab={setSelectTab}
          />
        ))}
      </Flex>
      <Flex p={4}>
        {selectedTab === "Post" && (
          <TextInput
            textInputs={textInput}
            onChange={onTextChange}
            handleCreatePost={handleCreatePost}
            loading={loading}
          />
        )}
        {selectedTab === "Images & Video" && (
          <ImageUpload
            selectedFile={selectedFile}
            onSelectedImage={onSelectedFile}
            setSelectTab={setSelectTab}
            setSelectedFile={setSelectedFile}
          />
        )}
      </Flex>
      {error && (
        <Alert status="error" bg="status.danger" color="white">
          <AlertIcon color="white" />
          <Text mr={2}>Error Creating Post</Text>
        </Alert>
      )}
    </Flex>
  );
};
export default NewPostForm;
