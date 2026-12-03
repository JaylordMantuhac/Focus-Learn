import { useMemo, useState } from "react";

const defaultProfile = {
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

function AccessibilityProfile({ profile = defaultProfile, onProfileChange = () => {}, users = [] }) {
  const [savedMessage, setSavedMessage] = useState("");

  const user = useMemo(
    () => users.find((item) => item.userID === profile.userID),
    [profile.userID, users],
  );

  const update = (field, value) => onProfileChange({ ...profile, [field]: value });

  const saveProfile = (event) => {
    event.preventDefault();
    setSavedMessage("Accessibility preferences saved");
    window.setTimeout(() => setSavedMessage(""), 2500);
  };

  return (
    <section className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#26562e]">Accessibility_Profile</p>
          <h1 className="mt-2 text-3xl font-bold">Make FocusLearn work for you</h1>
          <p className="mt-2 max-w-2xl text-lg text-[#243324]/70">
            Adjust reading, sound, and focus preferences. These settings are saved on this device.
          </p>
        </div>

        <form onSubmit={saveProfile} className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#243324]/15 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Reading</h2>
            <label className="mt-5 block text-base font-medium" htmlFor="profile-font">Font family</label>
            <select id="profile-font" value={profile.fontFamily} onChange={(event) => update("fontFamily", event.target.value)} className="mt-2 w-full rounded-xl border border-[#243324]/20 bg-[#fffdf5] px-3 py-2 text-lg">
              <option>OpenDyslexic</option>
              <option>Fredoka</option>
              <option>Arial</option>
              <option>Georgia</option>
            </select>

            <label className="mt-5 block text-base font-medium" htmlFor="profile-size">Text size: {profile.fontSize}px</label>
            <input id="profile-size" type="range" min="14" max="26" step="1" value={profile.fontSize} onChange={(event) => update("fontSize", Number(event.target.value))} className="mt-3 w-full accent-[#26562e]" />

            <label className="mt-5 block text-base font-medium" htmlFor="profile-spacing">Line spacing: {profile.lineSpacing}</label>
            <input id="profile-spacing" type="range" min="1" max="2" step="0.25" value={profile.lineSpacing} onChange={(event) => update("lineSpacing", Number(event.target.value))} className="mt-3 w-full accent-[#26562e]" />
          </div>

          <div className="rounded-2xl border border-[#243324]/15 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Focus and sound</h2>
            <label className="mt-5 block text-base font-medium" htmlFor="profile-theme">Color theme</label>
            <select id="profile-theme" value={profile.colorTheme} onChange={(event) => update("colorTheme", event.target.value)} className="mt-2 w-full rounded-xl border border-[#243324]/20 bg-[#fffdf5] px-3 py-2 text-lg">
              <option value="light">Light</option>
              <option value="warm">Warm</option>
              <option value="high-contrast">High contrast</option>
              <option value="dark">Dark</option>
            </select>

            <label className="mt-5 flex items-center gap-3 text-lg" htmlFor="profile-focus">
              <input id="profile-focus" type="checkbox" checked={profile.focusModeDefault} onChange={(event) => update("focusModeDefault", event.target.checked)} className="h-5 w-5 accent-[#26562e]" />
              Start lessons in Focus Mode
            </label>

            <label className="mt-5 block text-base font-medium" htmlFor="profile-tts">Read-aloud speed: {profile.ttsSpeed}x</label>
            <input id="profile-tts" type="range" min="0.5" max="2" step="0.05" value={profile.ttsSpeed} onChange={(event) => update("ttsSpeed", Number(event.target.value))} className="mt-3 w-full accent-[#26562e]" />

            <button type="submit" className="mt-7 rounded-xl bg-[#26562e] px-5 py-3 text-lg font-semibold text-white hover:bg-[#1e4725]">Save preferences</button>
            {savedMessage && <p role="status" className="mt-3 text-[#26562e]">{savedMessage}</p>}
          </div>
        </form>

        <div className="mt-5 rounded-2xl border border-[#243324]/15 bg-[#eef6e9] p-5 text-lg">
          Profile {profile.profileID} is linked to <strong>{user?.username || "your account"}</strong>.
        </div>
      </div>
    </section>
  );
}

export default AccessibilityProfile;
