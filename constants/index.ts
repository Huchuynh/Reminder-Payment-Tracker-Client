export const navItems = [
  {
    name: "Dashboard",
    icon: "/assets/icons/dashboard.svg",
    url: "/",
  },
  {
    name: "My Services",
    icon: "/assets/icons/documents.svg",
    url: "/my-services",
  },
  // {
  //   name: "Images",
  //   icon: "/assets/icons/images.svg",
  //   url: "/images",
  // },
  // {
  //   name: "Media",
  //   icon: "/assets/icons/video.svg",
  //   url: "/media",
  // },
  {
    name: "Notifications",
    icon: "/assets/icons/others.svg",
    url: "/notifications",
  },
];

export const enum DropdownAction {
  EDIT = "edit",
  DETAILS = "details",
  HISTORY = "history",
  RENEW = "renew",
  UNSUBSCRIBE = "unsubscribe",
  MARK_AS_PAID = "markAsPaid",
}

export const actionsDropdownItems = [
  {
    label: "Edit",
    icon: "/assets/icons/edit.svg",
    value: DropdownAction.EDIT,
  },
  {
    label: "Details",
    icon: "/assets/icons/info.svg",
    value: DropdownAction.DETAILS,
  },
  {
    label: "History",
    icon: "/assets/icons/info.svg",
    value: DropdownAction.HISTORY,
  },
  {
    label: "Renew",
    icon: "/assets/icons/share.svg",
    value: DropdownAction.RENEW,
  },
  {
    label: "Mark as Paid",
    icon: "/assets/icons/download.svg",
    value: DropdownAction.MARK_AS_PAID,
  },
  {
    label: "Unsubscribe",
    icon: "/assets/icons/delete.svg",
    value: DropdownAction.UNSUBSCRIBE,
  },
];

export const sortTypes = [
  {
    label: "Newest",
    value: "created_at-desc",
  },
  {
    label: "Oldest",
    value: "created_at-asc",
  },
];

export const avatarPlaceholderUrl =
  "https://img.freepik.com/free-psd/3d-illustration-person-with-sunglasses_23-2149436188.jpg";

export const servicePlaceholderUrl = "/assets/icons/admin/service.svg";

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export const adminSideBarLinks = [
  {
    img: "/assets/icons/admin/home.svg",
    route: "/admin",
    text: "Dashboard",
  },
  {
    img: "/assets/icons/admin/users.svg",
    route: "/admin/accounts",
    text: "Accounts",
  },
  {
    img: "/assets/icons/admin/bookmark.svg",
    route: "/admin/services",
    text: "Services",
  },
  // {
  //   img: "/assets/icons/admin/bookmark.svg",
  //   route: "/admin/book-requests",
  //   text: "Borrow Requests",
  // },
  // {
  //   img: "/assets/icons/admin/user.svg",
  //   route: "/admin/account-requests",
  //   text: "Account Requests",
  // },
];

export const USER_ROLE = {
  ADMIN: "admin",
  USER: "user",
};

export const serviceStatus = [
  {
    value: 'active',
    className: "bg-green-100 text-green-800",
  },
  {
    value: 'expired',
    className: "bg-red-700 text-white",
  },
  {
    value: 'canceled',
    className: "bg-light-100 text-light-800",
  },
  {
    value: 'expiring',
    className: "bg-yellow-100 text-yellow-800",
  },
  {
    value: 'paid',
    className: "bg-blue-700 text-white",
  }
]

export const accountStatus = [
  {
    value: 'active',
    className: "bg-green-100 text-green-800",
  },
  {
    value: 'inactive',
    className: "bg-red-700 text-white",
  }
]

export const lastActiveOptions = [
  { label: "Over 7 days ago", value: "7" },
  { label: "Over 1 month ago", value: "30" },
  { label: "Over 3 months ago", value: "90" },
  { label: "Over 6 months ago", value: "180" },
]

export const enum dateRangesMode {
  FILTER = "filter",
  FORM = "form",
}

export const enum HTTP_METHODS {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
  PATCH = "PATCH",
}

export const enum ServiceProviderTypeId {
  YOUTUBE = 9,
  NETFLIX = 10,
}

export const PRESETS: Preset[] = [
  { name: "last7", label: "Last 7 days" },
  { name: "last14", label: "Last 14 days" },
  { name: "last30", label: "Last 30 days" },
  { name: "thisWeek", label: "This Week" },
  { name: "lastWeek", label: "Last Week" },
  { name: "thisMonth", label: "This Month" },
  { name: "lastMonth", label: "Last Month" },
];

export const reminder_channels = [
  { label: "Email", value: "email" },
  { label: "Notification", value: "notification" },
];
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};