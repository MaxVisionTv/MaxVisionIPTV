// Steps for getting your own streaming apps running on each kind of device.
// "icon" names come from components/Icon.jsx.
// Each step: title (short, shown in the list and as the heading), lead (one sentence), points (what to do).

// Device pictures shown on the cards. To change one, replace its file in public/images/devices.
import smartTv from "@/public/images/devices/smart-tv.png";
import firestick from "@/public/images/devices/firestick.png";
import androidTv from "@/public/images/devices/android-tv.png";
import androidPhone from "@/public/images/devices/android-phone.png";
import androidTablet from "@/public/images/devices/android-tablet.png";
import iphone from "@/public/images/devices/iphone.png";
import ipad from "@/public/images/devices/ipad.png";
// A step can carry a picture ("image"); without one the page shows the device icon instead.
import wifiPhoto from "@/public/images/install-wifi.png";

const signIn = (extra) => ({
  title: "Sign In & Start Watching",
  lead: "Open each app and sign in with your own account.",
  points: [
    "Open the app you just installed.",
    "Choose Sign In.",
    extra || "Scan the code with your phone, or type your email and password.",
    "Pick your profile and press play.",
  ],
});

const phoneSteps = (storeName, getWord, tvName) => [
  {
    title: `Open the ${storeName}`,
    lead: `Find the ${storeName} icon on your device.`,
    points: [`Unlock your device and tap the ${storeName} icon.`, "Tap the search bar at the top.", "Sign in to the store if it asks you to."],
  },
  {
    title: "Install Your Streaming App",
    lead: "Search for the app you already use.",
    points: ["Type the app name, such as Netflix, Prime Video or YouTube.", `Tap ${getWord} next to the right app.`, "Wait for it to finish, then tap Open."],
  },
  {
    title: "Sign In",
    lead: "Use your own account.",
    points: ["Open the app.", "Tap Sign In.", "Enter your email and password.", "Choose your profile."],
  },
  {
    title: "Watch on Your TV",
    lead: `Send what you are watching to ${tvName}.`,
    points: ["Make sure your device and TV are on the same Wi-Fi.", "Start a show in the app.", "Tap the cast or AirPlay icon.", "Choose your TV from the list."],
  },
];

export const installDevices = [
  {
    id: "smart-tv",
    photo: smartTv,
    label: "Smart TV",
    icon: "monitor",
    summary: "Stream 25K+ channels and movies directly on your Smart TV.",
    steps: [
      {
        title: "Connect to Wi-Fi",
        image: wifiPhoto,
        imageAlt: "TV Settings screen with the Network menu open and a Wi-Fi network selected",
        lead: "Open Settings, then Network, and connect your TV to your home Wi-Fi.",
        points: ["Press the Home button on your remote.", "Go to Settings, then Network.", "Select your Wi-Fi network.", "Enter the password and connect."],
      },
      {
        title: "Open the App Store",
        lead: "Every Smart TV has its own store for apps.",
        points: ["Press the Home button on your remote.", "On Samsung, open Apps. On LG, open the LG Content Store.", "On Sony or other Google TVs, open the Google Play Store.", "Select the search icon."],
      },
      {
        title: "Install Streaming Apps",
        lead: "Search for the apps you already use and install them.",
        points: ["Type the app name, such as Netflix, Prime Video or YouTube.", "Select the app from the results.", "Choose Install or Download.", "Wait for it to finish, then select Open."],
      },
      signIn(),
    ],
    tip: "An older TV may not have every app. If one is missing, a Fire TV Stick or Google TV device adds it.",
  },
  {
    id: "firestick",
    photo: firestick,
    label: "Firestick",
    icon: "stick",
    summary: "Plug in your Firestick and start watching in minutes.",
    steps: [
      {
        title: "Plug In & Power Up",
        lead: "Put the stick in an HDMI port and power it from the wall.",
        points: ["Plug the stick into a free HDMI port on your TV.", "Connect the power cable to the wall adapter, not the TV's USB port.", "Switch your TV to that HDMI input.", "Press Home on the remote if it does not pair by itself."],
      },
      {
        title: "Connect & Sign In",
        lead: "Choose your Wi-Fi and sign in with your Amazon account.",
        points: ["Pick your language.", "Select your Wi-Fi network and enter the password.", "Sign in with your Amazon account.", "Accept the setup prompts."],
      },
      {
        title: "Install Your Apps",
        lead: "Find your apps from the home screen.",
        points: ["From the home screen, choose Find, then Search.", "Type the app name.", "Select Get or Download.", "Wait for it to finish, then select Open."],
      },
      signIn(),
    ],
    tip: "Install apps only from the Amazon Appstore. Never turn on Apps from Unknown Sources because someone asked you to.",
  },
  {
    id: "android-tv",
    photo: androidTv,
    label: "Android TV",
    icon: "tv",
    summary: "Watch live TV and VOD on any Android TV or Google TV.",
    steps: [
      {
        title: "Open the Play Store",
        lead: "Find the Google Play Store on your home screen.",
        points: ["Press Home on your remote.", "Open the Apps row.", "Select Google Play Store.", "Select the search icon."],
      },
      {
        title: "Search & Install",
        lead: "Search for your streaming apps and install them.",
        points: ["Type the app name, such as Netflix, Prime Video or YouTube.", "Select the right app.", "Choose Install.", "Wait for it to finish, then select Open."],
      },
      {
        title: "Sign In With Google",
        lead: "Use the Google account on the device.",
        points: ["Open Settings, then Accounts.", "Add or check your Google account.", "Or scan the code with the Google Home app on your phone.", "Return to the home screen."],
      },
      signIn(),
    ],
    tip: "Use the Google Home app on your phone to pass Wi-Fi and account details to the TV in seconds.",
  },
  {
    id: "android-phone",
    photo: androidPhone,
    label: "Android Phone",
    icon: "mobile",
    summary: "Stream on your Android phone anywhere, anytime.",
    steps: phoneSteps("Play Store", "Install", "your TV or Chromecast"),
    tip: "Your phone and TV need to be on the same Wi-Fi network for casting to work.",
  },
  {
    id: "android-tablet",
    photo: androidTablet,
    label: "Android Tablet",
    icon: "tablet",
    summary: "Enjoy channels and movies on a bigger screen on the go.",
    steps: phoneSteps("Play Store", "Install", "your TV or Chromecast"),
    tip: "Your tablet and TV need to be on the same Wi-Fi network for casting to work.",
  },
  {
    id: "iphone",
    photo: iphone,
    label: "iPhone",
    icon: "mobile",
    summary: "Watch live TV and movies on your iPhone with one tap.",
    steps: phoneSteps("App Store", "Get", "your Apple TV or compatible TV"),
    tip: "Your iPhone and TV need to be on the same Wi-Fi network for AirPlay to find the TV.",
  },
  {
    id: "ipad",
    photo: ipad,
    label: "iPad",
    icon: "tablet",
    summary: "Stream all your content on your iPad's big display.",
    steps: phoneSteps("App Store", "Get", "your Apple TV or compatible TV"),
    tip: "Your iPad and TV need to be on the same Wi-Fi network for AirPlay to find the TV.",
  },
];
