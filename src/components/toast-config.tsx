import { BaseToast, ErrorToast, type ToastConfig } from 'react-native-toast-message';

import { Colors } from '@/constants/theme';

const sharedStyle = {
  borderRadius: 10,
  height: 'auto' as const,
  minHeight: 60,
  paddingVertical: 10,
};

const text1Style = { fontSize: 14, fontWeight: '700' as const, color: Colors.text };
const text2Style = { fontSize: 13, color: Colors.textSecondary };

export const toastConfig: ToastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{ ...sharedStyle, borderLeftColor: Colors.accent }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={text1Style}
      text2Style={text2Style}
      text2NumberOfLines={2}
    />
  ),
  error: (props) => (
    <ErrorToast
      {...props}
      style={{ ...sharedStyle, borderLeftColor: Colors.danger }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={text1Style}
      text2Style={text2Style}
      text2NumberOfLines={2}
    />
  ),
};
