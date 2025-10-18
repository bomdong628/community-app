import { Controller, useFormContext, useWatch } from "react-hook-form";
import InputField from "./InputField";

export default function PasswordConfirmInput() {
  const { control } = useFormContext();
  const password = useWatch({ control, name: "password" });
  return (
    <Controller
      name="passwordConfirm"
      control={control}
      rules={{
        validate: (data: string) => {
          if (password !== data) {
            return "비밀번호가 일치하지 않습니다.";
          }
        },
      }}
      render={({ field: { onChange, value, ref }, fieldState: { error } }) => (
        <InputField
          ref={ref}
          label="비밀번호확인"
          placeholder="비밀번호를 입력해주세요."
          secureTextEntry
          textContentType="oneTimeCode"
          value={value}
          onChangeText={onChange}
          error={error?.message}
        />
      )}
    />
  );
}
