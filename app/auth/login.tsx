import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";
import { colors } from "@/constants";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LoginScreen() {
  const inset = useSafeAreaInsets();
  return (
    <>
      <View style={styles.container}>
        <InputField label="이메일" placeholder="이메일을 입력해주세요." />
        <InputField label="비밀번호" placeholder="비밀번호를 입력해주세요." />
      </View>
      {/* 안드로이드의 경우 inset.bottom이 0이기 때문에 0이라면 12가 되도록 설정 */}
      <View style={[styles.fixed, { paddingBottom: inset.bottom || 12 }]}>
        <CustomButton label="로그인하기" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16,
    gap: 16,
  },
  fixed: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.GREY_300,
    paddingTop: 12,
    paddingHorizontal: 16,
  },
  input: {
    marginBottom: 16,
  },
});
