import type { ReactNode } from 'react';
import { Dimensions, View } from 'react-native';

import { WEB_MAX_WIDTH } from '@/screens/fieldflix/webDesign';

/**
 * Mirrors web `App.tsx`: centered column, `max-w-[402px]`, outer letterbox black.
 */
export function WebShell({
  children,
  backgroundColor = '#020617',
}: {
  children: ReactNode;
  backgroundColor?: string;
}) {
  const w = Dimensions.get('window').width;
  const shellW = Math.min(w, WEB_MAX_WIDTH);

  return (
    <View style={{ flex: 1, backgroundColor: '#000000', alignItems: 'center' }}>
      <View style={{ width: shellW, flex: 1, backgroundColor, overflow: 'hidden' }}>{children}</View>
    </View>
  );
}

export function useShellWidth(): number {
  const w = Dimensions.get('window').width;
  return Math.min(w, WEB_MAX_WIDTH);
}
