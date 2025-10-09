import { colors } from "@/constants";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CustomButton from "./CustomButton";

interface FixedBottomCTAProps {
  label: string;
  onPress: () => void;
}

export default function FixedBottomCTA({
  label,
  onPress,
}: FixedBottomCTAProps) {
  const inset = useSafeAreaInsets();
  return (
    /* 안드로이드의 경우 inset.bottom이 0이기 때문에 0이라면 12가 되도록 설정 */
    <View style={[styles.fixed, { paddingBottom: inset.bottom || 12 }]}>
      <CustomButton label={label} onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  fixed: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.GREY_300,
    paddingTop: 12,
    paddingHorizontal: 16,
  },
});
