import type { QuizDefinition } from './types'
import { JUKEN_SPORTS } from './juken-sports'

// 第2弾（コンビニ・外食）・第3弾（食中毒・食品衛生）はここに追加する
export const QUIZZES: QuizDefinition[] = [JUKEN_SPORTS]

export function getQuiz(slug: string): QuizDefinition | undefined {
  return QUIZZES.find((q) => q.slug === slug)
}
