import { getToken, onMessage } from "firebase/messaging";
import { messaging } from "./firebase";

const vapidKey =
  "BOOapCTGqAUf9ZO2zoCzxoJvISCPiiERbgM5Ua5aDVEbpRWCr0foyPUeqI1Gd-zmGkka9QTnUObwP-xnbhRkiPc";

export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      console.log("Notification Permission Granted");

      const token = await getToken(messaging, {
        vapidKey,
      });

      console.log("FCM Token:", token);

      return token;
    } else {
      console.log("Permission Denied");
    }
  } catch (error) {
    console.log("Error:", error);
  }
};

export const listenForegroundNotification = () => {
  onMessage(messaging, (payload) => {
    console.log("Foreground Notification:", payload);

    alert(`${payload.notification.title} : ${payload.notification.body}`);
  });
};