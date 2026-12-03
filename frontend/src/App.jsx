import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Dashboard from "./component/Dashboard";
import Sidebar from "./component/Sidebar";
import LessonReader from "./component/LessonReader";
import sampleContentPages from "./data/sampleContentPages";
import CourseList from "./component/CourseList";
import sampleCourses from "./data/sampleCourses";
import AccessibilityProfile from "./component/AccessibilityProfile";
import ModuleList from "./component/ModuleList";
import sampleAccessibilityProfiles from "./data/sampleAccessibilityProfiles";
import sampleModules from "./data/sampleModules";
import sampleUsers from "./data/sampleUsers";
import Login from "./component/Login";
import { loadSupabaseData, saveAccessibilityProfile } from "./lib/appData";
import { isSupabaseConfigured } from "./lib/supabase";

const defaultAccessibilityProfile = {
  profileID: 1,
  userID: 1,
  fontFamily: "OpenDyslexic",
  fontSize: 18,
  colorTheme: "warm",
  focusModeDefault: true,
  ttsSpeed: 1,
  lineSpacing: 1.5,
  letterSpacing: 0.05,
};

function profileStorageKey(userID) {
  return `accessibilityProfile:${userID}`;
}

function loadAccessibilityProfile(userID, profiles = sampleAccessibilityProfiles) {
  const saved = localStorage.getItem(profileStorageKey(userID));
  if (saved) {
    try {
      return { ...defaultAccessibilityProfile, ...JSON.parse(saved), userID };
    } catch {
      // Use the sample profile when browser storage contains invalid JSON.
    }
  }
  const sample = profiles.find((item) => item.userID === userID);
  return { ...defaultAccessibilityProfile, ...(sample || {}), userID };
}

function App() {
  const location = useLocation();
  const [appData, setAppData] = useState({
    users: sampleUsers,
    courses: sampleCourses,
    modules: sampleModules,
    accessibilityProfiles: sampleAccessibilityProfiles,
    contentPages: sampleContentPages,
  });
  const [dataMessage, setDataMessage] = useState(
    isSupabaseConfigured ? "Loading Supabase data..." : "Using local sample data",
  );
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("focuslearnSession");
    return saved ? JSON.parse(saved) : null;
  });
  const [accessibilityProfile, setAccessibilityProfile] = useState(() => (
    currentUser ? loadAccessibilityProfile(currentUser.userID) : defaultAccessibilityProfile
  ));

  useEffect(() => {
    let mounted = true;

    if (!isSupabaseConfigured) return undefined;

    loadSupabaseData()
      .then((databaseData) => {
        if (!mounted || !databaseData) return;
        setAppData(databaseData);
        setDataMessage("Connected to Supabase");
        if (currentUser) {
          setAccessibilityProfile(
            loadAccessibilityProfile(currentUser.userID, databaseData.accessibilityProfiles),
          );
        }
      })
      .catch((error) => {
        console.error("Supabase data load failed:", error);
        if (mounted) setDataMessage("Supabase unavailable; using local sample data");
      });

    return () => {
      mounted = false;
    };
  }, [currentUser]);

  const handleLogin = (user) => {
    localStorage.setItem("focuslearnSession", JSON.stringify(user));
    setCurrentUser(user);
    setAccessibilityProfile(loadAccessibilityProfile(user.userID, appData.accessibilityProfiles));
  };

  const handleLogout = () => {
    localStorage.removeItem("focuslearnSession");
    setCurrentUser(null);
  };

  const handleProfileChange = (nextProfile) => {
    const profile = { ...nextProfile, userID: currentUser.userID };
    setAccessibilityProfile(profile);
    localStorage.setItem(profileStorageKey(currentUser.userID), JSON.stringify(profile));

    if (isSupabaseConfigured) {
      saveAccessibilityProfile(profile).catch((error) => {
        console.error("Supabase accessibility profile save failed:", error);
      });
    }
  };

  const fontScale = (Number(accessibilityProfile.fontSize) || 16) / 16;
  const appStyle = {
    "--fl-font-family": accessibilityProfile.fontFamily,
    "--fl-font-scale": fontScale,
    "--fl-line-spacing": accessibilityProfile.lineSpacing,
    "--fl-letter-spacing": `${accessibilityProfile.letterSpacing}em`,
  };

  if (!currentUser) return <Login users={appData.users} onLogin={handleLogin} />;

  return (
    <div className="focuslearn-app md:flex" data-theme={accessibilityProfile.colorTheme} style={appStyle}>
      <Sidebar user={currentUser} onLogout={handleLogout} />
      <main className="flex-1">
        <p className="sr-only" role="status">{dataMessage}</p>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard courses={appData.courses} pages={appData.contentPages} />} />
          <Route path="/courses" element={<CourseList courses={appData.courses} />} />
          <Route path="/modules" element={<ModuleList modules={appData.modules} courses={appData.courses} users={appData.users} />} />
          <Route path="/lesson" element={<LessonReader key={`${location.pathname}${location.search}`} pages={appData.contentPages} courses={appData.courses} profile={accessibilityProfile} />} />
          <Route path="/accessibility-profile" element={<AccessibilityProfile profile={accessibilityProfile} onProfileChange={handleProfileChange} users={appData.users} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
