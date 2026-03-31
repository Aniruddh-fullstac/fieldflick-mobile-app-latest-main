// src/hooks/usePushNotifications.ts
import { useCustomModal } from '@/hooks/useCustomModal';
import { canUseReactNativeFirebase } from '@/utils/canUseReactNativeFirebase';
import messaging from '@react-native-firebase/messaging';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

export function usePushNotifications() {
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const { showAlert, showModal, ModalComponent } = useCustomModal();

  useEffect(() => {
    if (!canUseReactNativeFirebase()) {
      return;
    }
    // 1) Request permissions on iOS
    async function requestPermission() {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
      if (!enabled) {
        showAlert(
          'Notifications blocked',
          'Please enable notifications in settings to receive updates.'
        );
      }
    }
    if (Platform.OS === 'ios') requestPermission();

    // 2) Get & save the FCM token
    messaging()
      .getToken()
      .then(token => setFcmToken(token));

    // 3) Listen for token refresh
    const unsubscribeToken = messaging().onTokenRefresh(token => {
      setFcmToken(token);
    });

    // 4) Foreground message handler
    const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
      showModal(
        'info',
        remoteMessage.notification?.title ?? 'New notification',
        remoteMessage.notification?.body ?? ''
      );
    });

    // 5) Background / quit‐state handlers
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Message handled in the background:', remoteMessage);
    });

    messaging()
      .onNotificationOpenedApp(remoteMessage => {
        console.log('Opened from background state:', remoteMessage.notification);
      });

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log('Opened from quit state:', remoteMessage.notification);
        }
      });

    return () => {
      unsubscribeToken();
      unsubscribeOnMessage();
    };
  }, [showAlert, showModal]);

  return { fcmToken, ModalComponent };
}