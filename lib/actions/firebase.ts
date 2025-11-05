import { firebaseConfig } from "@/constants";
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import toast from "react-hot-toast";


// Initialize Firebase
let messaging: ReturnType<typeof getMessaging>;

if (typeof window !== "undefined" && "navigator" in window) {
    const app = initializeApp(firebaseConfig);
    messaging = getMessaging(app);
}

export const onMessageListener = () =>
    new Promise((resolve) => {
        onMessage(messaging, (payload) => {
            resolve(payload);
        });
    });

const getFcmToken = async () => {
    try {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") return;

        const registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js");
        if (!registration) return;

        const fcmToken = await getToken(messaging, {
            vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
            serviceWorkerRegistration: registration,
        });

        return fcmToken;
    } catch (error) {
        console.error(error);
        toast.error("Failed to get FCM token.");
    }
}

export { messaging, getToken, onMessage, getFcmToken };