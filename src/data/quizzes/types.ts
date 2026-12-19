// 「管理栄養士・食の常識 1分クイズ」シリーズの共通型。
// 新テーマ追加は quizzes/<slug>.ts を作り、quizzes/index.ts の QUIZZES に1行足すだけでよい。
export interface QuizLearnLink {
  text: string
  href: string
}

export interface QuizQuestion {
  /** 設問見出し（例: 直前のエネルギー補給） */
  topic: string
  question: string
  choices: string[]
  /** choices 内の正解位置（0始まり） */
  answerIndex: number
  explanation: string
  learnLink: QuizLearnLink
}

export interface QuizRank {
  /** この正答数以上〜max以下でヒット */
  min: number
  max: number
  name: string
  comment: string
}

export interface QuizRelatedLink {
  label: string
  note: string
  href: string
}

export interface QuizDefinition {
  slug: string
  /** GA4 event_label に使う識別子 */
  gaLabel: string
  title: string
  /** 結果カード・コピー文面に使う短い名称 */
  shortTitle: string
  /** 結果カード用の改行位置（各要素は途中で折り返さない） */
  cardTitleParts: string[]
  lead: string
  eyebrow: string
  seo: {
    title: string
    description: string
    ogImage: string
    keywords: string
  }
  share: {
    lineUrl: string
    copyUrl: string
    /** {total} {score} を置換する */
    copyTemplate: string
  }
  questions: QuizQuestion[]
  ranks: QuizRank[]
  relatedLinks: QuizRelatedLink[]
  /** 一覧ページ用カード説明 */
  cardSummary: string
}

export function validateQuiz(quiz: QuizDefinition): QuizDefinition {
  const total = quiz.questions.length
  quiz.questions.forEach((q, i) => {
    if (q.choices.length < 2 || q.choices.length > 6) {
      throw new Error(`quiz ${quiz.slug}: Q${i + 1} の choices は2〜6件にしてください`)
    }
    if (q.answerIndex < 0 || q.answerIndex >= q.choices.length) {
      throw new Error(`quiz ${quiz.slug}: Q${i + 1} の answerIndex が範囲外です`)
    }
  })
  for (let s = 0; s <= total; s++) {
    const hits = quiz.ranks.filter((r) => s >= r.min && s <= r.max).length
    if (hits !== 1) {
      throw new Error(`quiz ${quiz.slug}: 正答数 ${s} に対応するランクが ${hits} 件です（ちょうど1件にしてください）`)
    }
  }
  return quiz
}
