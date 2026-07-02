import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter7Pack = createChapterPack({
  id: "chapter-7",
  order: 7,
  title: "分身工房オートマタ",
  districtName: "分身工房",
  summary: "Subagents、Skills、Hooksで作業を分け、手順を再利用する。",
  requiredChapterId: "chapter-6",
  sceneCount: 6,
  terminalCount: 4,
  quizCount: 18,
  battleCount: 1,
  rewards: ["reward-automata-core"],
  enemyIds: ["enemy-hook-clock"],
  terminalLessons: [
    {
      filePath: "agents/reviewer.md",
      learningTopicKeys: ["subagent-fit", "delegation-contract"]
    },
    {
      filePath: "skills/checklist.md",
      learningTopicKeys: ["skill-fit", "instruction-or-skill", "verified-skills"]
    },
    {
      filePath: "hooks/config.json",
      learningTopicKeys: ["hook-side-effects", "hook-verification"]
    },
    {
      filePath: "workflow.md",
      learningTopicKeys: ["agent-write-scope"]
    }
  ],
  sourceRefs: [
    {
      label: "Claude Code subagents",
      url: "https://code.claude.com/docs/en/sub-agents",
      usedFor: "独立した文脈、委譲契約、書き込み範囲"
    },
    {
      label: "Claude Code skills",
      url: "https://code.claude.com/docs/en/skills",
      usedFor: "繰り返す手順と知識をSkillへ分離する方法"
    },
    {
      label: "Claude Code hooks",
      url: "https://code.claude.com/docs/en/hooks-guide",
      usedFor: "イベント駆動の自動処理、入出力、失敗確認"
    },
    {
      label: "Claude Code features",
      url: "https://code.claude.com/docs/en/features-overview",
      usedFor: "CLAUDE.md、Skills、Subagents、Hooksの使い分け"
    }
  ],
  learningTopics: [
    {
      key: "subagent-fit",
      title: "独立調査やレビューを分離する",
      explanation:
        "Subagentは、主会話とは別の文脈で独立して調査や作業を進め、結果を要約して返す仕組みです。大量の検索結果を読む調査、観点を固定したコードレビュー、特定領域の分析など、途中経過を主会話へ残す必要が薄い仕事に向きます。一方、親が直ちに判断すべき設計決定や、細かな往復が必要な曖昧な作業まで分離すると、前提の伝達と統合に余計なコストがかかります。任せる前に、仕事が独立して完結できるか、結果をどの形式で返せるか、親の文脈を節約する価値があるかを確認し、委譲後も最終判断は親側で行います。",
      keyPoints: [
        "大量調査や独立レビューなど、主会話へ途中経過を残さない仕事を任せる",
        "設計判断や頻繁な確認が必要な仕事は、親側に残すか分割を見直す"
      ],
      workplaceExample:
        "認証機能の変更前に、Subagentへ既存テストと過去の脆弱性対策だけを調査させ、ファイル参照付きの要約を返してもらいます。親はその証拠を設計判断へ使い、実装範囲と優先順位を決めます。",
      misconception:
        "Subagentを増やせば、依存関係の強い仕事も自動的に速くなるという考えは危険です。情報共有や統合が必要な仕事を無理に分離すると、矛盾した判断と重複作業が増えます。",
      sourceRefLabel: "Claude Code subagents"
    },
    {
      key: "skill-fit",
      title: "再利用する手順をSkillにする",
      explanation:
        "Skillは、必要な場面で読み込める説明、チェックリスト、複数手順のワークフローをまとめる仕組みです。同じ依頼文を何度も貼る、毎回同じ確認項目を忘れる、CLAUDE.mdの一節が事実ではなく長い手順になっている場合はSkill化を検討します。良いSkillは、いつ使うか、必要な入力、実行順、成功条件、失敗時の扱いが明確で、参照資料や検証スクリプトを必要に応じて同梱します。一度だけの判断や特定案件の結論を無理に一般化せず、繰り返し発生し、検証可能で、別の担当者でも同じ品質を再現できる手順だけを残します。",
      keyPoints: [
        "繰り返す説明、チェックリスト、複数手順を呼び出し可能なSkillへまとめる",
        "利用条件、入力、成功条件、失敗時対応を明示し、再現可能にする"
      ],
      workplaceExample:
        "毎回手作業で行うリリース前確認を、差分確認、テスト、セキュリティ確認、復旧手順の順に実行するSkillへまとめます。チームの検証コマンドと期待結果も添え、案件ごとの差分だけを入力にします。",
      misconception:
        "長い文章なら何でもSkillへ移せばよい、または一度成功した会話をそのまま保存すればよい、という考えは危険です。利用条件と検証がない手順は、別案件で誤作動します。",
      sourceRefLabel: "Claude Code skills"
    },
    {
      key: "hook-side-effects",
      title: "Hookの発火条件と副作用を知る",
      explanation:
        "Hookは、Claude Codeの特定イベントに応じて外部コマンドや処理を自動実行します。自動化は便利ですが、どのイベント、matcher、ツール入力で発火するかを誤ると、意図しない回数の実行、通知の大量送信、ファイル変更、外部API呼び出しが起こります。複数のHookが同じイベントに一致する場合は各処理が走り、あるHookのdenyが別のHookの副作用を止めるとは限りません。導入前に入力JSON、標準出力・標準エラー、終了コード、タイムアウト、権限を確認し、処理を冪等にし、失敗しても元の作業状態を壊さない設計へします。",
      keyPoints: [
        "イベント、matcher、入力データ、終了コードから実際の発火条件を読む",
        "複数Hookの同時実行を想定し、副作用を限定して冪等に設計する"
      ],
      workplaceExample:
        "編集後にlintを行うHookでは、対象拡張子をmatcherで限定し、変更ファイルだけを検査します。同じイベントに通知Hookもあることを確認し、lint失敗時もファイルを書き換えず、原因をstderrへ表示します。",
      misconception:
        "PreToolUseのdenyを返すHookが一つあれば、同じイベントに登録された他のHookの処理も止まると思うのは危険です。副作用を持つ各Hookを独立に安全設計する必要があります。",
      sourceRefLabel: "Claude Code hooks"
    },
    {
      key: "agent-write-scope",
      title: "同じファイルの同時編集を避ける",
      explanation:
        "複数のSubagentへ書き込みを任せる場合、担当範囲が重なると、一方の変更が他方の前提を壊し、競合解消時に正しい意図を失いやすくなります。並列化する前に、章、モジュール、生成物など明確な所有境界を決め、共有ファイルを編集する担当は一人に絞ります。読み取り専用の調査担当と実装担当を分ける方法も有効です。どうしても同じ領域へ触れる必要がある場合は、順序を直列化し、先行変更を統合してから次の担当を開始します。完了時には変更ファイル、前提、検証結果を返し、親が差分と競合の有無を確認して統合します。",
      keyPoints: [
        "並列作業前に所有ファイルを分離し、共有ファイルの編集担当を一人にする",
        "境界を分けられない変更は直列化し、統合後の状態から次を開始する"
      ],
      workplaceExample:
        "教材改訂を三人へ分ける際、章ファイルを0〜2、3〜5、6〜8で所有させ、共通factoryは親だけが編集します。各担当は指定外のファイルを変更せず、件数と検証結果を報告します。",
      misconception:
        "Gitが競合を表示してくれるので、同じファイルを複数Agentへ任せても安全だという考えは危険です。テキスト競合がなくても、前提や配列順、識別子が論理的に衝突することがあります。",
      sourceRefLabel: "Claude Code subagents"
    },
    {
      key: "instruction-or-skill",
      title: "常時事実と必要時手順を分ける",
      explanation:
        "CLAUDE.mdはプロジェクト規約やビルドコマンドなど、Claude Codeが毎回知る必要のある持続的な文脈に向きます。SkillはAPI資料、リリース手順、レビュー観点など、特定の作業でだけ必要な知識やワークフローに向きます。すべてをCLAUDE.mdへ入れると毎回の文脈を消費し、重要な規約が長い参考資料へ埋もれます。逆に、常に守る禁止事項を呼び出し任せのSkillだけへ置くと、必要な場面で読み込まれない可能性があります。「毎回知る事実か」「条件に応じて実行する手順か」で分け、強制が必要な安全境界は権限設定やHookも併用します。",
      keyPoints: [
        "毎回必要な規約と事実はCLAUDE.md、必要時の手順と資料はSkillへ置く",
        "強制すべき安全境界は文章指示だけに頼らず、権限やHookで補強する"
      ],
      workplaceExample:
        "リポジトリの「pnpmを使う」「テスト後にcommitする」はCLAUDE.mdへ置き、月次リリースの長いチェックリストはSkillへ移します。秘密ファイルの編集禁止は権限設定でも拒否します。",
      misconception:
        "Skillに書けば常に適用される、またはCLAUDE.mdへ長い資料を全部入れるほどClaude Codeが賢くなる、という考えは危険です。読み込み時点と文脈コストが異なります。",
      sourceRefLabel: "Claude Code features"
    },
    {
      key: "delegation-contract",
      title: "担当範囲・成果物・戻し方を決める",
      explanation:
        "Subagentへ依頼するときは、目的だけでなく、調べる範囲、編集可能なファイル、禁止事項、期待する成果物、実行する検証、完了報告の形式を契約として渡します。親とSubagentは別の文脈で動くため、「適宜」「いい感じに」といった省略は、親が当然だと思う前提を共有しません。入力資料や参照すべき公式情報も指定し、不明点が出た場合に止まる条件と、自分で判断してよい範囲を分けます。戻り値には結論だけでなく、根拠となるファイル位置、コマンド結果、残懸念を含め、親が再調査せず採否を判断できる状態にします。",
      keyPoints: [
        "目的、所有範囲、禁止事項、成果物、検証方法を依頼時に明示する",
        "完了報告へ根拠、変更範囲、検証結果、残懸念を含めてもらう"
      ],
      workplaceExample:
        "レビュー担当へ「認証モジュールは読取のみ、脆弱性とテスト不足を重大度順に、ファイル行番号付きで報告し、修正はしない」と依頼します。親は報告の証拠を確認して実装タスクへ分けます。",
      misconception:
        "高性能なSubagentなら、短い目的だけで親の暗黙の期待まで推測できるという考えは危険です。曖昧な委譲は範囲外編集、重複作業、検証漏れを生みます。",
      sourceRefLabel: "Claude Code subagents"
    },
    {
      key: "verified-skills",
      title: "未検証の一回限り手順を残さない",
      explanation:
        "Skillは繰り返し利用されるため、誤ったコマンドや古い前提を保存すると、将来の複数作業へ同じ失敗を広げます。作成前に手順を実際の対象環境で試し、入力の前提、生成ファイル、副作用、成功時の証拠、失敗時の復旧を確認します。公式仕様やプロジェクト規約へ依存する箇所は出典を示し、バージョン変化で見直す条件も残します。一度だけの案件判断は作業記録へ置き、複数回再利用する価値が確認できてからSkillへ昇格します。更新時も正常系だけでなく、入力不足やコマンド失敗のケースを試し、利用者に誤った完了を報告しないか検証します。",
      keyPoints: [
        "保存前に実環境で正常系と失敗系を試し、副作用と復旧方法を確認する",
        "一回限りの案件判断は記録に留め、再利用価値を確認してからSkill化する"
      ],
      workplaceExample:
        "DB移行確認Skillを作る前に、検証用環境でdry-run、差分出力、失敗時終了コード、ロールバック表示を試します。利用するCLIの公式URLと対象バージョンを明記し、結果を別担当が再現します。",
      misconception:
        "一度の会話で成功した手順はそのまま汎用Skillとして安全に使える、という考えは危険です。偶然の環境状態や未記載の権限に依存し、別案件では破壊的に失敗する可能性があります。",
      sourceRefLabel: "Claude Code skills"
    },
    {
      key: "hook-verification",
      title: "想定イベントと失敗時表示を試す",
      explanation:
        "Hookを追加したら、設定ファイルの構文だけでなく、狙ったイベントで発火し、対象外イベントでは発火せず、失敗が利用者へ理解できる形で表示されることを確認します。Hookはイベント固有のJSONを標準入力で受け取り、標準出力・標準エラーと終了コードでClaude Codeへ結果を返すため、欠落フィールドや予想外の入力もテストします。通知、外部API、ファイル更新などの副作用はテスト用宛先へ向け、重複実行時にも安全かを確認します。タイムアウトや実行ファイル不在を意図的に起こし、元の操作を許可・拒否・継続のどれにするかが設計どおりか記録します。",
      keyPoints: [
        "対象イベントでの発火、対象外での非発火、入力JSONの境界を試す",
        "失敗、タイムアウト、重複実行時の表示と元操作への影響を確認する"
      ],
      workplaceExample:
        "Stop時にテストを実行するHookなら、成功、テスト失敗、タイムアウト、テストコマンド不在を検証します。失敗時はstderrへ具体的な原因を出し、完了扱いにしないことをチームで確認します。",
      misconception:
        "Hook設定が読み込まれ、正常系を一度通過すれば導入完了だと考えるのは危険です。発火漏れや失敗の握りつぶしは、自動化が動いたという誤った安心を生みます。",
      sourceRefLabel: "Claude Code hooks"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "subagent-fit",
      prompt: "Subagentに向く仕事はどれですか？",
      correct: "独立した調査やレビューなど、主会話を汚しやすい仕事",
      distractors: ["今すぐ親が判断すべき作業", "同じファイルを同時編集する作業", "目的が未定の作業"],
      explanation: "Subagentは独立した文脈で作業し、要約を返せるため、調査やレビューに向きます。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "skill-fit",
      prompt: "Skill化に向く内容はどれですか？",
      correct: "何度も使う手順やチェックリスト",
      distractors: ["一度だけの雑談", "秘密鍵", "未検証の思いつき"],
      explanation: "Skillsは必要なときだけ読み込む手順として、長い定型作業を再利用しやすくします。",
      category: "workflow",
      difficulty: 1
    },
    {
      learningTopicKey: "hook-side-effects",
      prompt: "Hooks利用で注意することはどれですか？",
      correct: "自動実行されるタイミングと副作用を理解する",
      distractors: ["何でも無条件に実行する", "失敗を見ない", "権限設定を隠す"],
      explanation: "Hooksは便利ですが、イベント駆動で動くため、何がいつ動くかを明確にします。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "agent-write-scope",
      prompt: "複数agent運用で避けたいことはどれですか？",
      correct: "同じファイルを無調整に同時編集させる",
      distractors: ["担当範囲を分ける", "結果を統合前に確認する", "レビュー用途に使う"],
      explanation: "書き込み範囲が重なると競合しやすいため、担当範囲を分けます。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "instruction-or-skill",
      prompt: "SkillsとCLAUDE.mdを分ける観点はどれですか？",
      correct: "常時必要な事実か、必要時に使う手順か",
      distractors: ["長いほど常に読む", "短いほど隠す", "全部同じ場所に置く"],
      explanation: "常時ルールは指示ファイル、必要時の手順はSkillにすると文脈を節約できます。",
      category: "concept",
      difficulty: 3
    },
    {
      learningTopicKey: "delegation-contract",
      prompt: "Subagentへ任せる前に決めるべきことはどれですか？",
      correct: "担当範囲、成果物、戻し方",
      distractors: ["目的なしに起動する", "同じ作業を親も同時に行う", "結果を読まない"],
      explanation: "Subagentは便利ですが、範囲が曖昧だと重複や競合が起きます。期待する出力を先に決めます。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "verified-skills",
      prompt: "Skillを作るときに避けたい内容はどれですか？",
      correct: "未検証の手順や一回限りの判断",
      distractors: ["再利用するチェックリスト", "安全確認の手順", "検証コマンドの流れ"],
      explanation: "Skillは再利用されるため、曖昧な思いつきを入れると将来の作業に悪影響を残します。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "hook-verification",
      prompt: "Hooksを導入した後に必ず確認したいことはどれですか？",
      correct: "想定イベントでだけ動き、失敗時の扱いが分かること",
      distractors: ["常に黙って成功扱いにすること", "全コマンドを無条件に止めること", "ログを一切残さないこと"],
      explanation: "Hooksは自動化なので、いつ動くか、失敗時にどう見えるかを確認しないと原因不明の挙動になります。",
      category: "workflow",
      difficulty: 3
    }
  ]
});
