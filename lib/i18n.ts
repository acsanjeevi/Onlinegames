export const messages = {
  en: {
    title: "VortexGames - Get Pulled Into the Game",
    description: "12 Addictive Games, 6 Languages, Infinite Entertainment",
    getStarted: "Get Started",
    exploreGames: "Explore Games",
    games: "Games",
    leaderboard: "Leaderboard",
    settings: "Settings",
  },
  ta: {
    title: "வோர்டெக்ஸ் கேம்ஸ் - விளையாட்டில் இழுக்கப்பட்ட",
    description: "12 சேர்க்கக் கூடிய கேம்ஸ்,  6 மொழிகள், முடிவற்ற பொழுதுபோக்கு",
    getStarted: "தொடங்கவும்",
    exploreGames: "கேம்களை ஆராயவும்",
    games: "விளையாட்டுகள்",
    leaderboard: "லீடர்போர்ட்",
    settings: "அமைப்புகள்",
  },
  hi: {
    title: "वॉर्टेक्स गेम्स - गेम में खींचा गया",
    description: "12 नशीली गेम्स, 6 भाषाएं, अनंत मनोरंजन",
    getStarted: "शुरू करें",
    exploreGames: "गेम्स एक्सप्लोर करें",
    games: "खेल",
    leaderboard: "लीडरबोर्ड",
    settings: "सेटिंग्स",
  },
  kn: {
    title: "ವರ್ಟೆಕ್ಸ್ ಗೇಮ್ಸ್ - ಗೇಮ್ನಲ್ಲಿ ಎಳೆಯಲ್ಪಟ್ಟ",
    description: "12 ವ್ಯಸನಕಾರಕ ಗೇಮ್ಸ್, 6 ಭಾಷೆಗಳು, ಅನಂತ ವಿನೋದನ",
    getStarted: "ಪ್ರಾರಂಭಿಸಿ",
    exploreGames: "ಗೇಮ್ಸ್ ಅನ್ವೇಷಿಸಿ",
    games: "ಗೇಮ್ಸ್",
    leaderboard: "ಲೀಡರ್ಬೋರ್ಡ್",
    settings: "ಸೆಟ್ಟಿಂಗ್ಗಳು",
  },
  ml: {
    title: "വോർടെക്സ് ഗെയിമ്സ് - ഗെയിമിലേക്ക് വലിച്ചിട്ട്",
    description: "12 ഗുണമെനിയായ ഗെയിമുകൾ, 6 ഭാഷകൾ, അനന്ത വിനോദം",
    getStarted: "ആരംഭിക്കുക",
    exploreGames: "ഗെയിമുകൾ പരിശോധിക്കുക",
    games: "ഗെയിമുകൾ",
    leaderboard: "ലീഡർബോർഡ്",
    settings: "സെറ്റിംഗുകൾ",
  },
  te: {
    title: "వర్టెక్స్ గేమ్‌స్ - గేమ్‌లోకి లాగబడింది",
    description: "12 వ్యసనపరమైన గేమ్‌లు, 6 భాషలు, అనంత వినోదం",
    getStarted: "ప్రారంభించండి",
    exploreGames: "గేమ్‌లను అన్వేషించండి",
    games: "గేమ్‌లు",
    leaderboard: "లీడర్‌బోర్డ్",
    settings: "సెట్టింగ్‌లు",
  },
};

export function getMessage(locale: string, key: keyof typeof messages.en) {
  const loc = locale as keyof typeof messages;
  return messages[loc]?.[key] || messages.en[key];
}
