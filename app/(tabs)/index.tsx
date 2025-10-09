import FeedItem from "@/components/FeedItem";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <FeedItem
        post={{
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
        }}
      />
    </SafeAreaView>
  );
}
