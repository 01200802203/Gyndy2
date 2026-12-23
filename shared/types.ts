export type UserRole = 'teacher' | 'student';
export type UserStatus = 'active' | 'pending' | 'suspended';
export type TrackType = 'general' | 'azhar' | 'baccalaureate';
export type StageType = 'primary' | 'preparatory' | 'secondary';
export type QuestionType = 'mcq' | 'true_false' | 'short_answer' | 'essay';
export type ExamStatus = 'draft' | 'published' | 'archived';
export type ShowResultsMode = 'immediate' | 'after_close' | 'teacher_review';
export type AttemptStatus = 'in_progress' | 'submitted' | 'graded' | 'expired';

export interface GradeItem {
  id: string;
  track: TrackType;
  stage: StageType;
  level_order: number;
  name_ar: string;
  stage_ar: string;
  track_ar: string;
  branch_ar: string | null;
}

export interface UserProfile {
  id: string;
  full_name: string;
  identifier: string;
  email: string | null;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  grade_id: string | null;
  grade_name_ar?: string | null;
  track_ar?: string | null;
  stage_ar?: string | null;
  teacher_notes?: string;
  created_at: string;
  last_login_at: string | null;
  has_bound_device?: boolean;
  bound_device_label?: string | null;
  bound_device_created_at?: string | null;
}

export interface BootstrapStatus {
  teacher_exists: boolean;
  setup_code_required: boolean;
  has_bound_biometric: boolean;
  bound_device_label: string | null;
  rp_id: string;
  rp_name: string;
  grades: GradeItem[];
}

export interface QuestionOption {
  id: string;
  text: string;
}

export interface QuestionRecord {
  id: string;
  exam_id: string;
  order_index: number;
  question_type: QuestionType;
  prompt: string;
  options: QuestionOption[];
  correct_answer?: string;
  explanation?: string;
  image_key: string | null;
  image_url: string | null;
  points: number;
  auto_grade: boolean;
}

export interface ExamRecord {
  id: string;
  teacher_id: string;
  title: string;
  description: string;
  subject: string;
  duration_minutes: number;
  pass_percent: number;
  max_attempts: number;
  shuffle_questions: boolean;
  shuffle_options: boolean;
  show_results_mode: ShowResultsMode;
  allow_review: boolean;
  status: ExamStatus;
  opens_at: string | null;
  closes_at: string | null;
  grade_ids: string[];
  grades?: GradeItem[];
  question_count?: number;
  total_points?: number;
  attempt_count?: number;
  pending_grading_count?: number;
  created_at: string;
  updated_at: string;
}

export interface StudentExamSummary extends ExamRecord {
  attempts_used: number;
  attempts_remaining: number;
  in_progress_attempt_id: string | null;
  latest_attempt_id: string | null;
  latest_attempt_status: AttemptStatus | null;
  best_percentage: number | null;
  is_open_now: boolean;
  availability_note: string | null;
}

export interface AttemptAnswerItem {
  question_id: string;
  answer_value: string;
  is_correct: boolean | null;
  points_awarded: number | null;
  teacher_comment: string;
}

export interface AttemptDetail {
  id: string;
  exam_id: string;
  exam_title: string;
  exam_subject: string;
  duration_minutes: number;
  pass_percent: number;
  allow_review: boolean;
  show_results_mode: ShowResultsMode;
  student_id: string;
  student_name?: string;
  student_identifier?: string;
  grade_name_ar?: string | null;
  attempt_number: number;
  status: AttemptStatus;
  started_at: string;
  expires_at: string;
  submitted_at: string | null;
  graded_at: string | null;
  score_earned: number;
  score_total: number;
  percentage: number;
  passed: boolean | null;
  needs_manual_grading: boolean;
  teacher_feedback: string;
  results_visible: boolean;
  questions: Array<QuestionRecord & { answer?: AttemptAnswerItem | null }>;
}

export interface PasswordResetRequestItem {
  id: string;
  student_id: string;
  student_name: string;
  student_identifier: string;
  grade_name_ar: string | null;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  requested_at: string;
  resolved_at: string | null;
  resolution_note: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  grade_id: string | null;
  grade_name_ar: string | null;
  created_at: string;
}

export interface AuditLogItem {
  id: string;
  actor_id: string | null;
  actor_name?: string | null;
  actor_role: string | null;
  event_type: string;
  summary_ar: string;
  created_at: string;
}

export interface TeacherOverview {
  students_total: number;
  students_active: number;
  students_suspended: number;
  exams_total: number;
  exams_published: number;
  attempts_total: number;
  attempts_pending_grading: number;
  password_requests_pending: number;
  has_bound_biometric: boolean;
  bound_device_label: string | null;
  bound_device_created_at: string | null;
  recent_attempts: Array<{
    id: string;
    exam_title: string;
    student_name: string;
    grade_name_ar: string | null;
    status: AttemptStatus;
    score_earned: number;
    score_total: number;
    percentage: number;
    needs_manual_grading: boolean;
    submitted_at: string | null;
    started_at: string;
  }>;
  grade_distribution: Array<{
    grade_id: string;
    grade_name_ar: string;
    track_ar: string;
    student_count: number;
  }>;
}
