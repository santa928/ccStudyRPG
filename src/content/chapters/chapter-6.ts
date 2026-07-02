import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter6Pack = createChapterPack({
  id: "chapter-6",
  order: 6,
  title: "権限神殿ファイアウォール",
  districtName: "権限神殿",
  summary: "権限、設定、セキュリティ、データ利用の境界を学ぶ。",
  requiredChapterId: "chapter-5",
  sceneCount: 7,
  terminalCount: 5,
  quizCount: 20,
  battleCount: 1,
  rewards: ["reward-firewall-charm"],
  enemyIds: ["enemy-permission-gate"],
  terminalLessons: [
    {
      filePath: "permissions.md",
      learningTopicKeys: ["permission-decision", "permission-prompt"]
    },
    {
      filePath: "settings.json",
      learningTopicKeys: ["managed-settings", "change-audit"]
    },
    {
      filePath: "SECURITY.md",
      learningTopicKeys: ["secrets-minimum", "team-data-rules"]
    },
    {
      filePath: "data-usage.md",
      learningTopicKeys: ["data-handling"]
    },
    {
      filePath: "audit.log",
      learningTopicKeys: ["security-review"]
    }
  ],
  sourceRefs: [
    {
      label: "Claude Code permissions",
      url: "https://code.claude.com/docs/en/permissions",
      usedFor: "許可ルール、確認ダイアログ、権限判断"
    },
    {
      label: "Claude Code permission modes",
      url: "https://code.claude.com/docs/en/permission-modes",
      usedFor: "権限モードごとの動作と適用場面"
    },
    {
      label: "Claude Code security",
      url: "https://code.claude.com/docs/en/security",
      usedFor: "機密情報、監査、チーム運用の安全性"
    },
    {
      label: "Claude Code settings",
      url: "https://code.claude.com/docs/en/settings",
      usedFor: "設定スコープ、managed settings、変更検証"
    },
    {
      label: "Claude Code data usage",
      url: "https://code.claude.com/docs/en/data-usage",
      usedFor: "データフロー、保持期間、テレメトリの確認"
    }
  ],
  learningTopics: [
    {
      key: "permission-decision",
      title: "目的・対象・影響で許可を判断する",
      explanation:
        "Claude Codeの許可確認は、作業を止める邪魔な画面ではなく、人間が実行境界を確認するための判断点です。まず、何を達成する操作なのか、どのファイル・コマンド・外部サービスが対象なのか、成功時と失敗時に何が変わるのかを読みます。読み取り、シェル実行、ファイル変更では影響が異なり、同じコマンド名でも引数によって対象範囲が変わります。目的に対して権限が広すぎる場合は、対象を狭めた代替手順を依頼し、必要性を説明できる操作だけを許可します。急いでいることやAIが提案したことは、承認の根拠にはなりません。",
      keyPoints: [
        "目的、操作対象、成功時と失敗時の影響を承認前に確認する",
        "必要性を説明できない広い権限は、対象を狭めて再提案してもらう"
      ],
      workplaceExample:
        "障害調査で本番ログの取得コマンドが提示されたら、読み取りだけか、対象環境と期間は限定されているか、認証情報が出力されないかを担当者と確認し、必要な範囲へ絞ってから実行します。",
      misconception:
        "許可ダイアログが出た操作はClaude Code側で安全確認済みだと思い、内容を読まず承認するのは危険です。許可を求めること自体は、その操作が業務上妥当だという保証ではありません。",
      sourceRefLabel: "Claude Code permissions"
    },
    {
      key: "managed-settings",
      title: "チームの安全基準を設定で揃える",
      explanation:
        "個人ごとの口頭ルールだけでは、許可範囲や利用できる連携が端末ごとにずれます。Claude Codeの設定にはユーザー、プロジェクト、ローカル、組織管理などのスコープがあり、managed settingsは組織の基準を利用者側から上書きできない形で配布できます。どの設定を中央管理し、どこをプロジェクトや個人へ委ねるかを分けることで、安全基準と開発効率を両立できます。ただし設定を置くだけで運用が完成するわけではなく、適用元を確認し、テスト端末で妥当性を検証し、例外申請や変更手順までチームで共有する必要があります。",
      keyPoints: [
        "設定スコープと優先順位を理解し、組織基準と個人設定を分ける",
        "管理設定は配布前に検証し、適用元と例外手順をチームへ共有する"
      ],
      workplaceExample:
        "情報システム部が危険な権限モードを禁止し、承認済みMCPサーバーだけを許可する基準をmanaged settingsで配布します。開発チームはテスト端末で設定元と実際の拒否動作を確認してから全社展開します。",
      misconception:
        "共通のsettings.jsonをリポジトリへ置けば、全員が必ず同じ安全状態になるとは限りません。より高い優先度の管理設定や他スコープのdeny、端末への配布漏れを確認しない運用は危険です。",
      sourceRefLabel: "Claude Code settings"
    },
    {
      key: "secrets-minimum",
      title: "秘密情報を入力・保存しない",
      explanation:
        "APIキー、アクセストークン、顧客データ、秘密鍵などは、Claude Codeを使う場合も通常の情報管理ルールから除外されません。まず秘密情報そのものを会話へ貼らず、コードやログに含まれていない最小限の再現例へ置き換えます。認証が必要なら、承認済みの資格情報ストアや環境側の仕組みを使い、値をソース、プロンプト、作業メモへ残さない設計にします。Claude Codeが資格情報を安全に保管する機能を持つ場面でも、入力可能な情報の社内区分や利用サービスの契約条件は別途守る必要があります。誤って露出した場合は削除だけで済ませず、失効と再発行まで行います。",
      keyPoints: [
        "秘密値を会話やリポジトリへ貼らず、マスクした最小再現例を使う",
        "露出時は履歴削除だけに頼らず、資格情報を失効して再発行する"
      ],
      workplaceExample:
        "外部APIの認証エラーを調べる際、実トークンを貼る代わりにヘッダー名、HTTP状態、マスク済みログだけを渡します。実行環境では会社承認済みのシークレット管理から値を注入し、生成物にも残らないことを確認します。",
      misconception:
        "非公開リポジトリや一時的な会話なら秘密情報を貼っても問題ない、という判断は危険です。履歴、ログ、バックアップ、レビュー画面など複数の経路に値が残る可能性があります。",
      sourceRefLabel: "Claude Code security"
    },
    {
      key: "data-handling",
      title: "送信・保存・利用条件を確認する",
      explanation:
        "業務データをClaude Codeで扱う前に、どの提供形態とアカウント種別を使い、入力やセッションがどこへ送信され、どの期間保持され、何の目的に利用されるかを確認します。保持期間やモデル改善への利用条件は、個人向け、商用、API、外部クラウド経由などで同一とは限りません。また、ローカル端末にセッション記録が保存されることや、任意フィードバックを送る際に追加情報が含まれ得ることも運用条件へ入れます。公式説明と会社の契約・情報区分を照合し、扱えないデータは匿名化するか、承認された別環境へ切り替えます。曖昧な場合は入力する前に管理部門へ確認します。",
      keyPoints: [
        "アカウント種別ごとの送信先、保持期間、利用目的を入力前に確認する",
        "ローカル保存や任意フィードバックも含め、社内の情報区分と照合する"
      ],
      workplaceExample:
        "顧客問い合わせの調査では、利用中のEnterprise契約と組織設定、ローカルセッションの保存期間を確認します。顧客名や本文は匿名化し、原文が必要なら承認された環境と担当者の許可をそろえてから扱います。",
      misconception:
        "ローカルで起動したCLIだから入力は端末外へ出ない、または商用契約ならどんな情報も無条件に入力できる、という思い込みは危険です。提供経路と契約条件を個別に確認する必要があります。",
      sourceRefLabel: "Claude Code data usage"
    },
    {
      key: "security-review",
      title: "権限・監査・ルールを見直す",
      explanation:
        "安全設定は導入時に一度決めて終わりではありません。リポジトリの機密度、利用するツール、メンバー、外部連携が変われば、以前は妥当だった許可が過剰になることがあります。定期レビューでは、現在の許可ルールを一覧し、不要なallow、意図しない設定変更、監査記録、利用状況、教育内容を確認します。クラウド環境の監査ログとローカル作業の記録は対象や取得条件が異なるため、「ログがあるはず」で済ませず、実際に必要な証跡を取得できるか試します。問題が見つかったら、権限縮小、ルール更新、担当者への周知、再検証までを一つの改善として扱います。",
      keyPoints: [
        "環境や利用者の変化に合わせ、不要な許可と設定変更を定期確認する",
        "必要な監査証跡を実際に取得できるか試し、改善後も再検証する"
      ],
      workplaceExample:
        "四半期レビューで `/permissions` と管理設定の変更履歴を確認し、終了した移行案件向けの書き込み許可を削除します。監査担当がサンプル操作を追跡できることも確認し、見つかった不足を運用手順へ反映します。",
      misconception:
        "導入時にセキュリティ部門が承認した設定なら、その後も安全だとみなすのは危険です。組織、ツール、対象データの変化によって、同じ設定のリスクは変わります。",
      sourceRefLabel: "Claude Code security"
    },
    {
      key: "permission-prompt",
      title: "何がどこへ作用するか読む",
      explanation:
        "許可プロンプトでは、ボタンを選ぶ前にツール名、操作内容、引数、対象パスや接続先、今回だけか継続ルールになるかを読みます。Claude Codeには複数のpermission modeがあり、モードによって編集の自動承認、未許可操作の拒否、読み取り中心の探索など挙動が変わります。モード名だけで安全性を推測せず、現在の環境で何が自動化され、何が確認対象に残るかを理解することが重要です。広い承認やプロンプト回避が必要な場合でも、コンテナやVMなど影響を閉じ込めた環境か、明示的なask・denyが残るかを確認し、本番端末で安易に使いません。",
      keyPoints: [
        "ツール、引数、対象、承認の有効期間を許可画面で読み分ける",
        "permission mode名ではなく、現在の環境での実際の承認挙動を確認する"
      ],
      workplaceExample:
        "依存更新でシェル実行が求められたら、コマンド全文、作業ディレクトリ、レジストリ接続、lockfile以外の変更有無を読みます。継続承認は避け、隔離した開発コンテナ内で今回だけ許可して差分を確認します。",
      misconception:
        "acceptEditsやautoという名称から、すべての操作が安全に自動処理されると考えるのは危険です。各モードの対象範囲と例外、研究プレビューの性質、隔離条件を確認せず使ってはいけません。",
      sourceRefLabel: "Claude Code permission modes"
    },
    {
      key: "team-data-rules",
      title: "入力可否と確認手順を合意する",
      explanation:
        "チーム利用では、各自の感覚で入力可否を決めると、同じデータでも扱いがばらつきます。公開情報、社内限定、顧客情報、認証情報などの区分ごとに、Claude Codeへ入力できるか、匿名化が必要か、誰の承認が必要かを明文化します。さらに、誤入力時の連絡先、セッション削除、資格情報失効、インシデント記録までを決めておくと、事故時に個人判断で隠すことを防げます。規則は抽象的な「機密情報は禁止」だけで終わらせず、ログ、スクリーンショット、テストデータ、MCP経由の参照など具体例で判断練習を行い、サービスのデータ条件が変わった際に更新します。",
      keyPoints: [
        "情報区分ごとに入力可否、匿名化、承認者を具体例付きで定める",
        "誤入力時の連絡、削除、失効、記録までチーム手順として合意する"
      ],
      workplaceExample:
        "開発部は、公開済み仕様は入力可、社内設計は承認済み商用環境のみ、顧客データは匿名化必須、認証情報は全面禁止と定めます。週次の事例共有で迷った入力を見直し、ルール表を更新します。",
      misconception:
        "各メンバーが常識的に判断すれば十分で、細かなルールは生産性を下げるだけだという考えは危険です。曖昧さは入力範囲の拡大と事故報告の遅れにつながります。",
      sourceRefLabel: "Claude Code security"
    },
    {
      key: "change-audit",
      title: "設定理由・範囲・結果を残す",
      explanation:
        "設定変更はJSON差分だけを残しても、なぜ必要だったか、誰やどの環境へ作用するか、期待した効果が得られたかを後から判断できません。変更記録には、解決したい問題、対象スコープ、追加・削除した権限、想定リスク、検証方法、結果、戻し方を含めます。Claude Codeの設定は複数スコープから読み込まれ、一部は実行中に再読込されるため、編集したファイルだけでなく実際に有効な設定元と動作を確認します。組織配布するmanaged settingsはテスト端末で検証し、警告や無効項目を見落とさず、レビュー承認後に段階展開します。",
      keyPoints: [
        "変更理由、対象スコープ、リスク、検証結果、復旧方法を一緒に残す",
        "編集したJSONだけでなく、有効な設定元と実際の動作を確認する"
      ],
      workplaceExample:
        "新しいMCPサーバーを許可する変更では、対象チーム、必要なツール、読み書き権限、テスト結果、無効化手順をPRへ記載します。検証端末の `/status` と利用ログを確認してから段階的に配布します。",
      misconception:
        "Gitに設定差分が残るので、別途理由や検証結果は不要だと考えるのは危険です。差分だけでは意図した適用範囲や実環境での成否、緊急時の戻し方を再現できません。",
      sourceRefLabel: "Claude Code settings"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "permission-decision",
      prompt: "危険なコマンド許可を求められたときの良い対応はどれですか？",
      correct: "目的、対象、影響を確認して必要な場合だけ許可する",
      distractors: ["常に許可する", "何も読まず拒否だけする", "秘密情報を渡して確認する"],
      explanation: "権限は作業を進める力ですが、対象と影響を理解してから判断します。",
      category: "safety",
      difficulty: 1
    },
    {
      learningTopicKey: "managed-settings",
      prompt: "チームで設定を管理する利点はどれですか？",
      correct: "安全基準や許可範囲を揃えやすい",
      distractors: ["レビューをなくせる", "全員の秘密鍵を共有できる", "ログを見なくてよい"],
      explanation: "組織やプロジェクトの設定で、運用ルールを共有しやすくなります。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "secrets-minimum",
      prompt: "秘密情報を扱うときの基本はどれですか？",
      correct: "貼り付けや保存を避け、必要最小限の範囲で扱う",
      distractors: ["会話に全文を貼る", "公開リポジトリへcommitする", "ログに残す"],
      explanation: "認証情報や個人情報は、AI利用でも通常のセキュリティ原則に従います。",
      category: "safety",
      difficulty: 1
    },
    {
      learningTopicKey: "data-handling",
      prompt: "データ利用の説明を読むべき理由はどれですか？",
      correct: "送信・保存・テレメトリの扱いを理解するため",
      distractors: ["料金を必ず無料にするため", "全権限を自動許可するため", "Gitを不要にするため"],
      explanation: "業務利用では、データがどこへ送られ、どう扱われるかの理解が重要です。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "security-review",
      prompt: "セキュリティ運用で定期的に確認したいものはどれですか？",
      correct: "権限設定、監査ログ、チームの利用ルール",
      distractors: ["装飾テーマだけ", "個人の趣味", "未確認の外部拡張"],
      explanation: "運用ルールは一度作って終わりではなく、利用状況に合わせて見直します。",
      category: "safety",
      difficulty: 3
    },
    {
      learningTopicKey: "permission-prompt",
      prompt: "許可ダイアログで最初に見るべき情報はどれですか？",
      correct: "何が、どの対象に、どの権限で実行されるか",
      distractors: ["ボタンの色だけ", "早く終わるかだけ", "AIが提案したかだけ"],
      explanation: "許可は責任ある判断です。対象と影響が分からないまま承認すると、不要な変更や情報漏えいにつながります。",
      category: "safety",
      difficulty: 1
    },
    {
      learningTopicKey: "team-data-rules",
      prompt: "業務データを扱う前にチームで決めたいことはどれですか？",
      correct: "入力してよい情報、禁止情報、確認手順",
      distractors: ["全員が自由に貼ること", "ログを残さないこと", "権限を共有すること"],
      explanation: "AI利用でも通常の情報管理は必要です。扱えるデータと確認手順を決めることで、便利さと安全性を両立できます。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "change-audit",
      prompt: "セキュリティ設定を変更した後に残すべきものはどれですか？",
      correct: "変更理由、影響範囲、確認結果",
      distractors: ["理由なしの設定差分", "秘密情報の控え", "未確認の許可一覧"],
      explanation: "後から見直せる記録があると、設定変更が意図通りか、過剰な権限を与えていないか判断できます。",
      category: "safety",
      difficulty: 2
    }
  ]
});
