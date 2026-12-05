export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2';
export type LessonMode = 'teacher-student' | 'pair';
export type AppView = 'world' | 'collection' | 'passport' | 'finale';

export type FactCategory = 'history' | 'christmas' | 'unusual' | 'food';

export type FactInteractionType =
  | 'true-false'
  | 'guess-city'
  | 'choose-answer'
  | 'what-surprised'
  | 'fact-or-myth'
  | 'complete-info'
  | 'would-you-visit'
  | 'compare-traditions'
  | 'tell-partner'
  | 'what-would-you-do'
  | 'mini-roleplay'
  | 'heritage-match';

export type FactMotif =
  | 'eiffel'
  | 'louvre'
  | 'notre-dame'
  | 'champs-lights'
  | 'lafayette'
  | 'french-dessert'
  | 'market'
  | 'palace'
  | 'cathedral'
  | 'kaffeehaus'
  | 'krampus-legend'
  | 'austrian-cookies'
  | 'lapland-village'
  | 'arctic-circle'
  | 'aurora'
  | 'reindeer'
  | 'sauna'
  | 'finnish-food'
  | 'tokyo-tower'
  | 'shibuya'
  | 'japanese-lights'
  | 'kfc-cake'
  | 'new-year'
  | 'opera-house'
  | 'harbour-bridge'
  | 'bondi-summer'
  | 'aussie-feast'
  | 'redeemer'
  | 'sugarloaf'
  | 'lagoa-tree'
  | 'brazil-feast'
  | 'rockefeller'
  | 'central-park'
  | 'times-square'
  | 'statue-liberty'
  | 'broadway';

export interface FactVocabWord {
  word: string;
  translationUa: string;
}

export interface FactLevelAdaptation {
  englishFact: string;
  vocab: FactVocabWord[];
  discussionQuestion: string;
}

export interface FactInteractionData {
  type: FactInteractionType;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  feedbackText: string;
}

export interface CityFactItem {
  id: string;
  cityId: string;
  category: FactCategory;
  motif: FactMotif;
  title: string;
  isLegendOrSeasonalNote?: string;
  ukrainianExplanation: string;
  byLevel: Record<CefrLevel, FactLevelAdaptation>;
  interaction: FactInteractionData;
}

export interface MysteryFactItem {
  id: string;
  cityId: string;
  motif: FactMotif;
  riddleQuestion: string;
  hint: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  revealExplanation: string;
  revealedFactByLevel: Record<CefrLevel, string>;
}

export interface CitySpeakingConnection {
  title: string;
  tasks: string[];
  byLevel: Record<CefrLevel, string>;
}

export interface CityDiscoveryData {
  cityId: string;
  galleryTitle: string;
  gallerySubtitle: string;
  badgeTitle: string;
  facts: CityFactItem[];
  mysteries: MysteryFactItem[];
  speakingConnection: CitySpeakingConnection;
}

export interface AvatarAppearance {
  skinTone: string;
  hairColor: string;
  outfitColor: string;
  accentColor: string;
  accessory: 'scarf' | 'beret' | 'headphones' | 'santa-hat' | 'glasses' | 'apron' | 'beanie' | 'sunhat';
}

export interface RoleCardProfile {
  characterName: string;
  roleTitle: { ts: string; pair: string };
  appearance: AvatarAppearance;
  situation: string;
  personalGoal: string;
  knows: string[];
  mustDiscover: string[];
  secretObjective: string;
  possibleDifficulty: string;
  roleVocabulary: string[];
}

export interface DialogueRoundLevelContent {
  instruction: string;
  promptsA: string[];
  promptsB: string[];
  ukrainianHint?: string;
  tip: string;
}

export interface DialogueRoundData {
  roundNumber: 1 | 2 | 3 | 4;
  title: string;
  objective: string;
  byLevel: Record<CefrLevel, DialogueRoundLevelContent>;
}

export interface PlotTwistData {
  id: string;
  title: string;
  eventText: string;
  taskA: string;
  taskB: string;
}

export interface LevelVocabularyBank {
  essentialWords: string[];
  usefulExpressions: string[];
  travelPhrases: string[];
  topicVocab: string[];
  challengeExpressions: string[];
}

export interface GrammarMissionData {
  primaryTarget: string;
  secondaryTarget?: string;
  explanation: string;
  structures: string[];
  examples: string[];
  speakingTask: string;
}

export type FollowUpType =
  | 'Personal Experience'
  | 'Preferences'
  | 'Reasons'
  | 'Comparisons'
  | 'Hypothetical'
  | 'Opinions'
  | 'Recommendations'
  | 'Past Experiences'
  | 'Future Plans';

export interface FollowUpQuestionItem {
  id: string;
  type: FollowUpType;
  byLevel: Record<CefrLevel, string>;
}

export interface FinalChallengeData {
  title: string;
  objective: string;
  requiredVocabNote: string;
  requiredGrammar: string;
  minIdeas: number;
  suggestedTime: string;
  byLevel: Record<CefrLevel, string>;
}

export interface TeacherGuideData {
  lessonObjective: string;
  targetVocabulary: string;
  grammarFocus: string;
  expectedOutcome: string;
  suggestedTiming: string;
  commonMistakes: string[];
  extensionActivity: string;
  easierAdaptation: string;
  challengingAdaptation: string;
  assessmentFocus: string;
}

export interface MissionData {
  id: string;
  cityId: string;
  title: string;
  subtitle: string;
  locationSetting: string;
  storyBriefing: string;
  communicativeGoal: string;
  roleA: RoleCardProfile;
  roleB: RoleCardProfile;
  rounds: [DialogueRoundData, DialogueRoundData, DialogueRoundData, DialogueRoundData];
  plotTwists: PlotTwistData[];
  vocabByLevel: Record<CefrLevel, LevelVocabularyBank>;
  grammarMission: GrammarMissionData;
  followUpQuestions: FollowUpQuestionItem[];
  finalChallenge: FinalChallengeData;
  teacherGuide: TeacherGuideData;
}

export interface HiddenItemData {
  id: string;
  name: string;
  emoji: string;
  spot: string;
}

export interface MagicRelicData {
  id: string;
  name: string;
  emoji: string;
  power: string;
}

export interface CityTheme {
  bannerBg: string;
  cardBorder: string;
  accentText: string;
  accentBg: string;
  badgeBg: string;
}

export interface CityData {
  id: string;
  name: string;
  country: string;
  emoji: string;
  themeBadge: string;
  theme: CityTheme;
  stampTitle: string;
  stampMotto: string;
  magicRelic: MagicRelicData | null;
  festiveTradition: string;
  illustrationSvg: string;
  hiddenItems: HiddenItemData[];
  missions: MissionData[];
}

export interface AssessmentScores {
  fluency: number;
  vocabulary: number;
  grammar: number;
  pronunciation: number;
  interaction: number;
  taskAchievement: number;
}

export interface MissionAssessment {
  mode: 'self' | 'teacher';
  scores: AssessmentScores;
  strengths: string;
  areasToImprove: string;
  nextPractice: string;
  updatedAt: string;
}

export interface AppState {
  level: CefrLevel;
  lessonMode: LessonMode;
  selectedCityId: string;
  selectedMissionId: string;
  teacherMode: boolean;
  soundMuted: boolean;
  completedMissions: string[];
  missionPoints: Record<string, number>;
  foundHiddenItems: string[];
  collectedRelics: string[];
  unlockedStamps: string[];
  notes: Record<string, string>;
  vocabChecked: Record<string, string[]>;
  roundsCompleted: Record<string, number[]>;
  assessments: Record<string, MissionAssessment>;
  discoveredFacts: string[];
  solvedMysteries: string[];
  factAnswers: Record<string, string>;
  finaleCompleted: boolean;
}
