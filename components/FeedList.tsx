import { colors } from "@/constants";
import { FlatList, StyleSheet } from "react-native";
import FeedItem from "./FeedItem";

const dummyData = [
  {
    id: 1,
    userId: 1,
    title: "임시 제목입니다.",
    description:
      "임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.",
    createdAt: "2025-10-09",
    author: { id: 1, nickname: "닉네임", imageUri: "" },
    imageUris: [],
    likes: [],
    hasVote: false,
    voteCount: 1,
    commentCount: 1,
    viewCount: 1,
  },
  {
    id: 2,
    userId: 2,
    title: "임시 제목입니다.",
    description:
      "임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.",
    createdAt: "2025-10-10",
    author: { id: 2, nickname: "닉네임", imageUri: "" },
    imageUris: [],
    likes: [],
    hasVote: false,
    voteCount: 2,
    commentCount: 2,
    viewCount: 2,
  },
  {
    id: 3,
    userId: 3,
    title: "임시 제목입니다.",
    description:
      "임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.",
    createdAt: "2025-10-11",
    author: { id: 3, nickname: "닉네임", imageUri: "" },
    imageUris: [],
    likes: [],
    hasVote: false,
    voteCount: 3,
    commentCount: 3,
    viewCount: 3,
  },
  {
    id: 4,
    userId: 4,
    title: "임시 제목입니다.",
    description:
      "임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.",
    createdAt: "2025-10-11",
    author: { id: 4, nickname: "닉네임", imageUri: "" },
    imageUris: [],
    likes: [],
    hasVote: false,
    voteCount: 4,
    commentCount: 4,
    viewCount: 4,
  },
  {
    id: 5,
    userId: 5,
    title: "임시 제목입니다.",
    description:
      "임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.",
    createdAt: "2025-10-11",
    author: { id: 5, nickname: "닉네임", imageUri: "" },
    imageUris: [],
    likes: [],
    hasVote: false,
    voteCount: 5,
    commentCount: 5,
    viewCount: 5,
  },
  {
    id: 6,
    userId: 6,
    title: "임시 제목입니다.",
    description:
      "임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.임시 설명입니다.",
    createdAt: "2025-10-11",
    author: { id: 6, nickname: "닉네임", imageUri: "" },
    imageUris: [],
    likes: [],
    hasVote: false,
    voteCount: 6,
    commentCount: 6,
    viewCount: 6,
  },
];

export default function FeedList() {
  return (
    <FlatList
      data={dummyData}
      renderItem={({ item }) => <FeedItem post={item} />}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.contentContainer}
    />
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: 12,
    backgroundColor: colors.GREY_200,
    gap: 12,
  },
});
