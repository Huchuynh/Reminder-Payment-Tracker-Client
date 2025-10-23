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
    name: "Settings",
    icon: "/assets/icons/others.svg",
    url: "/setttings",
  },
];

export const actionsDropdownItems = [
  {
    label: "Rename",
    icon: "/assets/icons/edit.svg",
    value: "rename",
  },
  {
    label: "Details",
    icon: "/assets/icons/info.svg",
    value: "details",
  },
  {
    label: "Share",
    icon: "/assets/icons/share.svg",
    value: "share",
  },
  {
    label: "Download",
    icon: "/assets/icons/download.svg",
    value: "download",
  },
  {
    label: "Delete",
    icon: "/assets/icons/delete.svg",
    value: "delete",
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

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export const adminSideBarLinks = [
  {
    img: "/assets/icons/admin/home.svg",
    route: "/admin",
    text: "Dashboard",
  },
  {
    img: "/assets/icons/admin/users.svg",
    route: "/admin/users",
    text: "Users",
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
    className: "bg-red text-red-800",
  },
  {
    value: 'canceled',
    className: "bg-light-100 text-light-800",
  },
  {
    value: 'expiring',
    className: "bg-dark-100 text-dark-800",
  },
]