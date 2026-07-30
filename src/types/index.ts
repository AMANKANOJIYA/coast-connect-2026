export interface Challenge {
  number: string;
  name: string;
  detail: string;
  tracks: string;
}

export interface TrackFocus {
  text: string;
}

export interface Track {
  letter: string;
  title: string;
  moderator: string;
  description: string;
  focusAreas: TrackFocus[];
  color: string;
}

export interface Session {
  time: string;
  track: string;
  trackBadge?: string;
  title: string;
  realChallenge?: string;
  description: string;
  speakers: string;
}

export interface DaySchedule {
  day: number;
  title: string;
  subtitle: string;
  sessions: Session[];
}

export interface Partner {
  name: string;
  shortName: string;
  representative: string;
  email?: string;
  confirmed: boolean;
  color: string;
  logoUrl?: string;
  photoUrl?: string;
}

export interface Speaker {
  name: string;
  designation: string;
  organization: string;
  organizationLogo?: string;
  track: string;
  email?: string;
  photoUrl?: string;
  visible: boolean;
}

export interface Stakeholder {
  group: string;
  icon: string;
  headline: string;
  points: string[];
}

export interface Coordinator {
  name: string;
  title: string;
  email: string;
  phone?: string;
  initials: string;
  photoUrl?: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface Outcome {
  text: string;
  icon: string;
}
