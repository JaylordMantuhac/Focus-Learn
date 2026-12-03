import { supabase } from "./supabase";

function mapUser(row) {
  return {
    userID: row.user_id,
    username: row.username,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
    onboardingStage: row.onboarding_stage,
    age: row.age,
    avatar: row.avatar,
    dyslexia: row.dyslexia,
  };
}

function mapCourse(row) {
  return {
    courseId: row.course_id,
    courseName: row.course_name,
    description: row.description,
    lessonCount: row.lesson_count,
  };
}

function mapModule(row) {
  return {
    moduleID: row.module_id,
    courseID: row.course_id,
    creatorID: row.creator_id,
    title: row.title,
    description: row.description,
    sequenceOrder: row.sequence_order,
  };
}

function mapProfile(row) {
  return {
    profileID: row.profile_id,
    userID: row.user_id,
    fontFamily: row.font_family,
    fontSize: row.font_size,
    colorTheme: row.color_theme,
    focusModeDefault: row.focus_mode_default,
    ttsSpeed: row.tts_speed,
    lineSpacing: row.line_spacing,
    letterSpacing: row.letter_spacing,
  };
}

function mapPage(row) {
  return {
    pageId: row.page_id,
    courseID: row.course_id,
    moduleID: row.module_id,
    heading: row.heading,
    bodyText: row.body_text,
    example: row.example,
    sequenceOrder: row.sequence_order,
  };
}

async function readTable(table, mapRow) {
  const { data, error } = await supabase.from(table).select("*");
  if (error) throw error;
  return (data || []).map(mapRow);
}

export async function loadSupabaseData() {
  if (!supabase) return null;

  const [users, courses, modules, accessibilityProfiles, contentPages] = await Promise.all([
    readTable("users", mapUser),
    readTable("courses", mapCourse),
    readTable("modules", mapModule),
    readTable("user_accessibility", mapProfile),
    readTable("content_pages", mapPage),
  ]);

  if (!users.length || !courses.length || !modules.length || !contentPages.length) {
    throw new Error("Supabase tables are reachable but do not contain the required seed data.");
  }

  return { users, courses, modules, accessibilityProfiles, contentPages };
}

export async function saveAccessibilityProfile(profile) {
  if (!supabase) return profile;

  const payload = {
    user_id: profile.userID,
    font_family: profile.fontFamily,
    font_size: Number(profile.fontSize),
    color_theme: profile.colorTheme,
    focus_mode_default: Boolean(profile.focusModeDefault),
    tts_speed: Number(profile.ttsSpeed),
    line_spacing: Number(profile.lineSpacing),
    letter_spacing: Number(profile.letterSpacing),
  };

  const { data, error } = await supabase
    .from("user_accessibility")
    .upsert(payload, { onConflict: "user_id" })
    .select()
    .single();

  if (error) throw error;
  return mapProfile(data);
}
