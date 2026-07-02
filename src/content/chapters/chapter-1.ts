import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter1Pack = createChapterPack({
  id: "chapter-1",
  order: 1,
  title: "トークン灯台区",
  districtName: "灯台区",
  summary: "文脈の渡し方と依頼の粒度を学ぶ区画。",
  requiredChapterId: "chapter-0",
  sceneCount: 6,
  terminalCount: 4,
  quizCount: 18,
  battleCount: 1,
  rewards: ["reward-token-lantern"],
  enemyIds: ["enemy-token-mist"],
  terminalLessons: [
    { filePath: "REQUEST.md", learningTopicKeys: ["staged-work", "request-context"] },
    { filePath: "CONTEXT.md", learningTopicKeys: ["context-budget", "debug-evidence"] },
    { filePath: "PLAN.md", learningTopicKeys: ["behavior-tests", "context-recovery"] },
    { filePath: "REVIEW.md", learningTopicKeys: ["investigate-first", "safe-log-sharing"] }
  ],
  learningTopics: [
    {
      key: "staged-work",
      title: "調査・計画・実装・検証を分ける",
      explanation:
        "複雑な依頼は、現状を調べる、変更方針を計画する、実装する、結果を検証する段階へ分けます。公式ベストプラクティスも、間違った問題を解かないために調査と計画を実装から分離する流れを示しています。段階を分けると、調査で見つかった制約を計画へ反映し、計画を人間が確認してからディスクへ変更を加えられます。小さく明確な修正まで過剰に分割する必要はありませんが、複数ファイルや未知の領域を扱うときは、各段階の成果を確かめて進みます。",
      keyPoints: [
        "未知の範囲では調査と計画を実装より先に置く",
        "各段階の証拠を確認してから次の行動へ進む"
      ],
      workplaceExample:
        "社内の認証方式を変更するとき、最初の依頼は現行フローと影響範囲の調査だけにします。次に変更ファイルと移行方針を計画としてレビューし、承認後に実装し、最後に対象テストと回帰テストを実行します。",
      misconception:
        "調査、計画、実装、検証を一度に依頼した方が常に速く、人間が途中成果を確認するとClaude Codeの自律性を損なうという考えは誤りです。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "request-context",
      title: "目的・対象・制約・完了条件",
      explanation:
        "第0章のゴール・制約・確認方法を土台に、実務の依頼では再現する症状、具体的なファイル、参考にする既存パターン、採用してはいけない手段まで示します。例えば不具合名だけでなく発生条件と期待結果を渡し、似た実装の場所を参照させると、Claude Codeが推測だけで別方式を増やすのを防げます。一方で実装手順を固定しすぎず、業務上の境界と避ける手段を明示した上で、調査した根拠から実装案を選ばせます。",
      keyPoints: [
        "症状・具体的なファイル・既存パターンを参照可能にする",
        "避ける手段と成功条件を示し実装案の選択余地を残す"
      ],
      workplaceExample:
        "「ログイン失敗を直す」ではなく、セッション期限後に再ログインできない症状、`src/auth`周辺、API契約を変えない制約、失敗を再現するテストと既存認証テストの成功を完了条件として伝えます。",
      misconception:
        "対象リポジトリをClaude Codeが読めるなら、依頼者が目的や変更禁止範囲を説明しなくても、会社の暗黙ルールと期待結果を自動的に理解できるという考えは誤りです。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "context-budget",
      title: "必要な情報だけを文脈へ入れる",
      explanation:
        "コンテキストウィンドウには会話、読んだファイル、コマンド出力、指示、読み込まれた設定などが入り、作業を続けるほど使用量が増えます。無関係な巨大ログやファイルを大量に渡すと、重要な制約や直近の判断が埋もれ、回答品質が下がる原因になります。必要な情報を隠すのではなく、まず症状と対象を絞り、関連箇所を段階的に読ませます。`/context`で実際の内訳を確認できるため、感覚だけで削るのではなく、何が文脈を占めているかを観測して整理します。",
      keyPoints: [
        "会話・ファイル・出力はすべて有限の文脈を消費する",
        "対象を絞り必要になった情報を段階的に追加する"
      ],
      workplaceExample:
        "CI障害を相談するとき、全ジョブの数万行ログを貼らず、失敗したジョブ名、実行コマンド、最初の原因行と前後の必要部分を渡します。追加調査が必要なら、関連設定や詳細ログを次の段階で読ませます。",
      misconception:
        "コンテキスト上限が大きいモデルなら無関係なログやファイルを無制限に入れても判断精度は変わらず、情報を絞る必要はないという理解は誤りです。",
      sourceRefLabel: "Claude Code context window"
    },
    {
      key: "debug-evidence",
      title: "再現手順・期待結果・実エラー",
      explanation:
        "デバッグ依頼では「動かない」という感想ではなく、どの状態から何を実行すると再現し、本来どうなるべきで、実際に何が起きたかを証拠として渡します。Claude Codeはエラーメッセージや症状から関連コードをたどれますが、再現条件が曖昧だと別の経路を修正する可能性があります。最小の再現手順、期待結果、実際の出力、直近の変更をそろえると、最初に失敗を再現して根本原因を確認できます。機密を除きつつ、原因行を消して要約しすぎないことも重要です。",
      keyPoints: [
        "再現手順・期待結果・実際の結果を区別して渡す",
        "修正前に同じ失敗を再現して原因の経路を確認する"
      ],
      workplaceExample:
        "社内APIの障害なら、テスト環境、リクエスト条件、期待する200応答、実際の500応答と最初のスタックトレース、発生し始めた変更を共有します。Claude Codeにはまず再現テスト作成を依頼します。",
      misconception:
        "エラー全文はノイズなので「たぶん認証の問題」と結論だけ渡し、再現手順や実際のエラー行を省く方がClaude Codeは正しく原因を推測できるという考えは危険です。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "behavior-tests",
      title: "振る舞いと失敗条件を伝える",
      explanation:
        "テストを依頼するときは、増やす本数ではなく、利用者から見た振る舞い、入力、期待結果、失敗してほしい境界を伝えます。公式ワークフローでも、既存テストの様式を調べ、意味のあるケース、エラー条件、境界値を追加し、実際に実行して確認する流れが示されています。テストは実装詳細を固定するためではなく、変更後も守る契約を記録するものです。正常系だけでなく、未認証、空入力、上限直前など、壊れたときに業務へ影響する条件を優先します。",
      keyPoints: [
        "テスト本数ではなく守る振る舞いと境界を指定する",
        "既存様式に合わせ実行結果まで検証して完了とする"
      ],
      workplaceExample:
        "通知機能なら「テストを増やす」ではなく、通知許可済みなら一度送信され、拒否済みなら送信処理を呼ばず、宛先が空なら明示エラーになることを依頼します。既存のテスト規約に合わせて実行させます。",
      misconception:
        "カバレッジ率やテスト件数が増えれば、どの振る舞いを検証しているか確認しなくても仕様漏れや危険な境界条件まで自動的に防げるという考えは誤りです。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "context-recovery",
      title: "目的・決定・残作業を再整理する",
      explanation:
        "長いセッションでは古いツール出力が整理され、必要に応じて会話が圧縮されます。初期の細かな指示が失われる可能性もあるため、作業が長引いたら現在の目的、確定した決定、変更済み範囲、未解決事項、次の検証を短く再整理します。永続的に守る規約は会話だけへ置かず、プロジェクトの指示ファイルへ記録します。再開時に過去の全ログを貼り直すのではなく、現在の判断に必要な状態と証拠を中心にまとめれば、文脈を回復しながら余計な情報を増やしません。",
      keyPoints: [
        "長い作業では目的・決定・残作業を短く更新する",
        "永続ルールは会話履歴ではなく指示ファイルへ置く"
      ],
      workplaceExample:
        "数日にまたがる改修では、セッション再開時に採用済み設計、変更した3ファイル、未解決の移行テスト、次に実行するコマンドをまとめます。会社の禁止操作はプロジェクト指示へ残し、要約消失に備えます。",
      misconception:
        "Claude Codeがセッションを保存し自動圧縮するため、初回に書いた細かな制約は長い作業の最後まで必ず同じ粒度で保持され、再確認は不要だという理解は誤りです。",
      sourceRefLabel: "Claude Code context window"
    },
    {
      key: "investigate-first",
      title: "最初に現状と影響範囲を調べる",
      explanation:
        "実装へ入る前に、対象ファイルから呼び出し元、共有型、既存テスト、規約、未コミット差分へたどり、変更の影響範囲を調べます。Claude Codeに単一ファイルだけを見せるのではなく、実際の呼び出し関係と依存関係を根拠に調査させると、共有APIの破壊や利用者の変更上書きを避けやすくなります。影響が当初の想定より広いと分かったら、実装を急がず対象、必要なレビュー担当、検証範囲を更新します。",
      keyPoints: [
        "関連コード・テスト・規約・差分を変更前に調べる",
        "推測ではなく見つかった依存関係で計画を更新する"
      ],
      workplaceExample:
        "検索画面の修正前に、表示コンポーネントだけでなく検索API、共有型、既存E2E、同じUIパターン、作業ツリーを確認します。共有型へ影響すると分かれば、勝手に変更せず計画とレビュー範囲を広げます。",
      misconception:
        "依頼者が対象ファイル名を一つ挙げたなら、そのファイルだけを読んですぐ編集する方が正しく、呼び出し元や既存テストを調べるのは無駄だという考えは危険です。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "safe-log-sharing",
      title: "ログを絞り秘密情報を除く",
      explanation:
        "ログはデバッグの重要な証拠ですが、認証トークン、個人情報、社内URL、顧客データなどが混ざる可能性があります。共有前に秘密情報を伏せ、失敗したコマンド、原因行、必要な前後関係へ範囲を絞ります。ただし都合の悪いエラー行まで削ると、Claude Codeが原因を判断できません。安全な共有は「全部貼る」と「結論だけにする」の中間で、再現と診断に必要な情報を残しながら、無関係な機密と巨大出力を除く作業です。会社のデータ取扱規則も優先します。",
      keyPoints: [
        "認証情報・個人情報・社内機密を共有前に除去する",
        "診断に必要なコマンド・原因行・前後関係は残す"
      ],
      workplaceExample:
        "CIログを渡す前にアクセストークンと顧客IDを置換し、失敗ジョブのコマンド、最初のエラー、関連する数十行だけを残します。元ログは承認された社内保管先に置き、外部へ無制限に送信しません。",
      misconception:
        "Claude Codeが会社のリポジトリ内で動いているなら、ログに含まれる秘密鍵や顧客情報を選別せず会話へ貼っても、必ず社内だけに閉じるという考えは危険です。",
      sourceRefLabel: "Claude Code best practices"
    }
  ],
  sourceRefs: [
    {
      label: "Claude Code common workflows",
      url: "https://code.claude.com/docs/en/common-workflows",
      usedFor: "段階的な作業、デバッグ証拠、テスト依頼"
    },
    {
      label: "Claude Code best practices",
      url: "https://code.claude.com/docs/en/best-practices",
      usedFor: "具体的な文脈、事前調査、安全な情報共有"
    },
    {
      label: "Claude Code context window",
      url: "https://code.claude.com/docs/en/context-window",
      usedFor: "文脈の構成、使用量確認、長い作業の再整理"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "staged-work",
      prompt: "大きな作業をClaude Codeへ依頼するときの良い進め方はどれですか？",
      correct: "調査、計画、実装、検証を分けて依頼する",
      distractors: ["全部を一文で丸投げする", "失敗ログを隠す", "途中の確認をしない"],
      explanation: "複雑な作業は段階を分けると、誤解や不要な変更を減らせます。",
      category: "workflow",
      difficulty: 1
    },
    {
      learningTopicKey: "request-context",
      prompt: "不具合の症状をClaude Codeへ具体的に伝える組み合わせはどれですか？",
      correct: "再現する症状、具体的なファイル、既存パターン、避ける手段",
      distractors: ["関係ない雑談と秘密鍵", "曖昧な感想だけ", "実装方法を根拠なく一つに固定する"],
      explanation:
        "基本契約に加えて症状、具体的な対象、既存パターン、避ける手段を渡すと、現場の文脈へ合う調査と実装を選びやすくなります。",
      category: "concept",
      difficulty: 1
    },
    {
      learningTopicKey: "context-budget",
      prompt: "トークンを無駄にしにくい依頼はどれですか？",
      correct: "必要なログや差分だけを示して質問する",
      distractors: ["巨大な無関係ファイルを全部貼る", "同じ依頼を何度も繰り返す", "結論を読まずに再依頼する"],
      explanation: "必要な情報を絞ると、文脈を使い切りにくく、判断もしやすくなります。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "debug-evidence",
      prompt: "デバッグ依頼で有効な材料はどれですか？",
      correct: "再現手順、期待結果、実際のエラー",
      distractors: ["うまくいかない、だけ", "無関係な画像", "成功時の記録だけ"],
      explanation: "共通ワークフローでは、再現可能な情報と観測結果を渡すと調査が速くなります。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "behavior-tests",
      prompt: "Claude Codeにテストを書かせるときの良い指示はどれですか？",
      correct: "対象の振る舞いと失敗してほしいケースを伝える",
      distractors: ["何でもよいから増やす", "テスト名だけ任せて中身を見ない", "失敗を無視する"],
      explanation: "期待する振る舞いを明示すると、テストが仕様の記録として機能します。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "context-recovery",
      prompt: "長い会話で文脈が散らかったときの良い対処はどれですか？",
      correct: "現在の目的、決定事項、残作業を要約して再開する",
      distractors: ["古い指示を全部混ぜる", "矛盾を放置する", "完了条件を消す"],
      explanation: "要約によって、次の判断に必要な情報へ文脈を整理できます。",
      category: "concept",
      difficulty: 3
    },
    {
      learningTopicKey: "investigate-first",
      prompt: "対象ファイルが一つ示された修正で、実装前に調べるべき影響範囲はどれですか？",
      correct: "呼び出し元、共有型、既存テスト、未コミット差分",
      distractors: ["対象ファイルの先頭行だけ", "本番反映手順だけ", "新しいライブラリの人気だけ"],
      explanation:
        "対象から呼び出し関係と共有契約へたどり、テストと既存差分まで確認すると、変更が波及する範囲を根拠付きで計画できます。",
      category: "workflow",
      difficulty: 1
    },
    {
      learningTopicKey: "safe-log-sharing",
      prompt: "Claude Codeへログを渡すときに避けたいことはどれですか？",
      correct: "秘密情報や無関係な巨大ログをそのまま貼る",
      distractors: ["エラー行を含める", "実行したコマンドを添える", "期待結果を書く"],
      explanation: "ログは重要ですが、必要範囲へ絞り、認証情報や個人情報を混ぜないことが安全な依頼につながります。",
      category: "safety",
      difficulty: 2
    }
  ]
});
