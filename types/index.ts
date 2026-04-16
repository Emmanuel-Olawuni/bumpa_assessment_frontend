interface AchievementDetail {
  name: string;
  description: string;
  icon: string;
  unlocked_at: string;
}

interface BadgeDetail {
  name: string;
  icon: string;
  color: string;
  required_achievements?: number;
}

interface AchievementData {
  unlocked_achievements: string[];
  next_available_achievements: string[];
  current_badge: string;
  next_badge: string;
  remaining_to_unlock_next_badge: number;
  unlocked_achievements_details: AchievementDetail[];
  current_badge_details: BadgeDetail | null;
  next_badge_details: BadgeDetail | null;
  total_achievements: number;
  total_unlocked: number;
}

interface ApiResponse {
  data: AchievementData;
  user: {
    id: number;
    name: string;
    email: string;
  };
}
