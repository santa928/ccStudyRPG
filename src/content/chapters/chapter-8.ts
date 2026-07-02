import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter8Pack = createChapterPack({
  id: "chapter-8",
  order: 8,
  title: "MCP港湾と最終デプロイ門",
  districtName: "MCP港湾",
  summary: "外部ツール連携と総合判断で、業務利用の入口を固める。",
  requiredChapterId: "chapter-7",
  sceneCount: 8,
  terminalCount: 6,
  quizCount: 24,
  battleCount: 2,
  rewards: ["reward-mcp-anchor", "reward-neon-operator"],
  enemyIds: ["enemy-mcp-kraken", "enemy-permission-gate"],
  terminalLessons: [
    {
      filePath: "mcp.json",
      learningTopicKeys: ["mcp-role", "team-access"]
    },
    {
      filePath: "jira-task.md",
      learningTopicKeys: ["external-context"]
    },
    {
      filePath: "db-query.md",
      learningTopicKeys: ["mcp-trust", "external-data-boundary"]
    },
    {
      filePath: "monitoring.md",
      learningTopicKeys: ["balanced-adoption"]
    },
    {
      filePath: "final-check.md",
      learningTopicKeys: ["release-evidence"]
    },
    {
      filePath: "release.md",
      learningTopicKeys: ["human-release-decision"]
    }
  ],
  sourceRefs: [
    {
      label: "Claude Code MCP",
      url: "https://code.claude.com/docs/en/mcp",
      usedFor: "MCP接続、スコープ、承認、チーム共有"
    },
    {
      label: "Claude Code MCP quickstart",
      url: "https://code.claude.com/docs/en/mcp-quickstart",
      usedFor: "外部ツール接続の導入と動作確認"
    },
    {
      label: "Claude Code common workflows",
      url: "https://code.claude.com/docs/en/common-workflows",
      usedFor: "変更整理、テスト、PR作成前の確認"
    },
    {
      label: "Claude Code security",
      url: "https://code.claude.com/docs/en/security",
      usedFor: "外部データの機密性と権限境界"
    },
    {
      label: "Claude Code best practices",
      url: "https://code.claude.com/docs/en/best-practices",
      usedFor: "検証基準、証拠、人間による採用判断"
    }
  ],
  learningTopics: [
    {
      key: "mcp-role",
      title: "MCPで外部ツールへ接続する",
      explanation:
        "MCPはClaude Codeを外部サービス、データソース、開発ツールへ接続し、それらが提供する操作をツールとして利用できるようにする仕組みです。接続しただけで目的が決まるのではなく、Claude Codeがどのツール名と入力形式を使い、何を読み書きできるかをサーバーごとに確認します。設定にはローカル、プロジェクト、ユーザーなどのスコープがあり、保存場所と共有範囲が異なります。まず小さな読み取り用途から導入し、接続一覧、認証方法、実際の応答を確認してから業務フローへ組み込みます。MCPは判断やレビューを不要にするものではなく、外部操作を会話の文脈から呼び出す接続層です。",
      keyPoints: [
        "MCPは外部サービスの機能をClaude Codeのツールとして接続する仕組み",
        "設定スコープ、認証、提供ツール、読み書き範囲を接続ごとに確認する"
      ],
      workplaceExample:
        "障害対応チームが監視サービスのMCPサーバーをローカルスコープで試し、アラート一覧の読み取りだけを確認します。ツール入力と返却データを記録し、書き込み操作がないことを確認してから共有案をレビューします。",
      misconception:
        "MCPを追加すれば、Claude Codeが外部システムを理解して安全に使いこなすと考えるのは危険です。接続先が公開するツールと権限、データ内容は利用者側で確認する必要があります。",
      sourceRefLabel: "Claude Code MCP"
    },
    {
      key: "mcp-trust",
      title: "提供元と必要権限を確認する",
      explanation:
        "MCPサーバーは外部システムへの入口になるため、インストール前に提供元、配布経路、更新方法、実行コード、通信先を確認します。次に、目的に必要なツールだけが公開されているか、読み取りで足りるのに書き込み権限を要求していないか、資格情報をどこへ保存するかを点検します。Claude Codeはプロジェクトスコープの `.mcp.json` にあるサーバー利用前に承認を求めますが、その確認はサーバー自体の安全性を保証する審査ではありません。検証環境と低権限アカウントで動作を試し、ログと失敗時の挙動を確認し、不要になった接続と資格情報を削除します。",
      keyPoints: [
        "提供元、配布経路、実行コード、通信先、更新方法を導入前に確認する",
        "読み取りで足りる用途へ書き込み権限を与えず、低権限で試す"
      ],
      workplaceExample:
        "社内DB用MCPを導入する際、リポジトリと保守担当を確認し、SELECT専用ユーザーを発行します。検証DBで実行SQLと監査ログを確認し、本番の更新権限や管理者資格情報は接続設定へ渡しません。",
      misconception:
        "Claude CodeがプロジェクトMCPの利用前に承認を求めるので、承認画面に出たサーバーは信頼済みだと考えるのは危険です。承認は利用者の判断点であり、提供元審査の代わりではありません。",
      sourceRefLabel: "Claude Code MCP"
    },
    {
      key: "external-context",
      title: "Jiraや監視情報を文脈へ入れる",
      explanation:
        "MCPで課題管理や監視などの外部情報を参照すると、チケット本文、担当、直近のアラートを手作業で貼り直さず、現在の作業文脈へ取り込めます。導入時は公式quickstartの流れに沿って接続を追加し、一覧表示と小さな問い合わせで動作を確かめます。ただし、接続先にJiraという名称があることだけで安全性やデータ品質が決まるわけではありません。取得対象のプロジェクト、期間、フィールドを必要最小限にし、古いチケットや別環境のアラートを現在の事実と混同しないよう、出典と取得時刻を結果へ残します。機密情報を含む外部データは社内規則に従います。",
      keyPoints: [
        "外部情報は必要なプロジェクト、期間、フィールドへ絞って取得する",
        "取得元と時刻を残し、古い課題や別環境の情報を現在事実と混同しない"
      ],
      workplaceExample:
        "リリース障害の調査で、対象サービスの直近一時間のアラートと関連チケットだけを取得します。回答には監視環境、取得時刻、チケット番号を含め、担当者が元データを確認できる状態にします。",
      misconception:
        "MCPから取得した情報は手入力より正確で常に最新だと考えるのは危険です。接続先の検索条件、権限、キャッシュ、更新時刻によって欠落や古い結果が含まれる可能性があります。",
      sourceRefLabel: "Claude Code MCP quickstart"
    },
    {
      key: "release-evidence",
      title: "差分・テスト・リスク・復旧を揃える",
      explanation:
        "リリース前に必要なのは「Claude Codeが完了と言った」という主張ではなく、人間が採否を判断できる証拠です。変更ファイルと意図を差分で整理し、要件に対応するテストを実行し、成功件数と失敗の有無を記録します。さらに、権限、データ移行、互換性、監視への影響など残るリスクを列挙し、問題発生時にどの版へどう戻すかを用意します。Claude Codeには変更要約、テスト追加、テスト実行、PR文面作成を段階的に頼めますが、出力をそのまま採用せず、実際のコマンド結果とリポジトリの状態を照合します。未実行の確認は成功扱いにせず明示します。",
      keyPoints: [
        "変更差分と要件、実行したテスト、その結果を追跡できる形で揃える",
        "残リスクと復旧手順を明示し、未実行の確認を成功扱いにしない"
      ],
      workplaceExample:
        "決済APIのリリースPRに、変更理由、対象ファイル、単体・統合テストの実行結果、監視項目、互換性リスク、直前版へ戻す手順を記載します。レビュアーはログと差分を照合して承認します。",
      misconception:
        "テストがすべて通った、またはPR説明をClaude Codeが生成したので安全に公開できるという考えは危険です。テスト対象外の運用リスクと、実際に復旧できる手順の確認が残ります。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "balanced-adoption",
      title: "効果と安全運用を同時に見る",
      explanation:
        "Claude Codeの業務導入は、生成速度だけで評価すると、レビュー負荷、手戻り、権限事故、誤った変更の修正時間を見落とします。対象業務を限定し、作業時間、一次成功率、レビュー修正量、テスト結果、インシデント、利用者の理解度を継続的に測ります。同時に、明確な依頼、検証基準、差分レビュー、権限制御、ログ、教育を運用へ組み込みます。効果が高い作業は標準化し、誤りが多い作業は入力資料やSkill、テストを改善するか、人間中心の手順へ戻します。導入の目的はAIへ判断を移すことではなく、人間が証拠を確認しながら安全に成果を増やすことです。",
      keyPoints: [
        "速度だけでなく、修正量、検証結果、事故、理解度を継続測定する",
        "効果が低い用途は手順を改善し、必要なら人間中心の運用へ戻す"
      ],
      workplaceExample:
        "三か月の試行で、テスト作成と調査に用途を限定し、所要時間、レビュー指摘、再実行回数、権限警告を記録します。月次で結果を比較し、効果の高い手順だけをSkillとチーム規約へ反映します。",
      misconception:
        "利用回数や生成コード量が増えれば導入成功だと判断するのは危険です。検証されない変更やレビュー負荷が増えている場合、見かけの速度が全体の生産性と安全性を下げています。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "external-data-boundary",
      title: "読み書き権限と機密性を確認する",
      explanation:
        "外部DBやAPIをMCP経由で扱う前に、接続アカウントが参照できるデータ、実行できる更新、対象環境、ネットワーク経路を一覧します。調査用途なら読み取り専用資格情報を使い、テーブル、行、期間を必要最小限へ制限します。取得結果に個人情報や認証情報が含まれる場合は、Claude Codeへ渡すこと自体が社内規則と契約上許されるか確認し、マスクや集計で代替します。書き込みが必要な場合は、検証環境、dry-run、件数上限、トランザクション、承認、監査ログ、復旧方法をそろえます。自然言語の「確認だけ」という依頼は、技術的な権限制限の代わりになりません。",
      keyPoints: [
        "接続アカウントの対象環境、参照範囲、更新操作を技術的に制限する",
        "取得データの機密性を確認し、必要ならマスクや集計へ置き換える"
      ],
      workplaceExample:
        "顧客利用状況を調べるMCPには、分析用レプリカの集計ビューだけを読めるアカウントを設定します。氏名やメールを返さず、部署別件数だけを取得し、クエリと実行者を監査ログへ残します。",
      misconception:
        "プロンプトに「読み取りだけ」と書けば、書き込み可能な資格情報を渡しても安全だという考えは危険です。誤解やツール入力ミスを防ぐには、接続先の権限そのものを制限する必要があります。",
      sourceRefLabel: "Claude Code security"
    },
    {
      key: "team-access",
      title: "誰が何へアクセスするか合意する",
      explanation:
        "MCP設定をチーム共有するときは、設定ファイルを配るだけでなく、利用者、接続先、提供ツール、資格情報の発行元、承認者を合意します。プロジェクトスコープの設定は `.mcp.json` として共有できますが、各メンバーの資格情報や利用承認をリポジトリへ保存してよいわけではありません。個人、プロジェクト、組織のどのスコープで管理するかを用途に合わせ、退職・異動・案件終了時のアクセス削除も手順化します。Claude Codeの承認履歴と外部サービス側のアクセス制御を別物として扱い、定期的に接続一覧と実利用を棚卸しし、使われていないサーバーと権限を削除します。",
      keyPoints: [
        "利用者、接続先、提供ツール、資格情報発行元、承認者を明確にする",
        "共有設定と個人資格情報を分け、異動や終了時の権限削除を手順化する"
      ],
      workplaceExample:
        "プロジェクトの課題管理MCPは `.mcp.json` で共有し、各メンバーはSSOで個別認証します。参加者台帳とサービス側ロールを月次確認し、案件離任日に接続権限を削除します。",
      misconception:
        "プロジェクト設定をGitで共有すれば、チーム全員へ同じ管理者権限を与えるのが簡単で正しいという考えは危険です。共有すべき接続定義と、個人ごとの最小権限は分ける必要があります。",
      sourceRefLabel: "Claude Code MCP"
    },
    {
      key: "human-release-decision",
      title: "検証と残リスクから採用判断する",
      explanation:
        "最終的なリリース判断は、Claude Codeの自信や完了メッセージではなく、要件、差分、テスト、レビュー、監視準備、残リスクを人間が確認して行います。Claude Codeへ明確な検証基準を与え、実行したコマンドと結果、スクリーンショット、参照箇所などの証拠を示させると、主張だけより短時間で確認できます。さらに、実装担当とは別の観点で結果を反証するレビューを入れ、見落としを減らします。期限が迫っていても、未解決リスクの所有者、影響、緩和策、公開後の停止条件を明記し、受容できない場合は延期します。AIは判断材料を整えますが、責任主体にはなりません。",
      keyPoints: [
        "要件、差分、テスト、レビュー、監視、残リスクの証拠から判断する",
        "未解決リスクの所有者と停止条件を明示し、受容不能なら延期する"
      ],
      workplaceExample:
        "リリース会議で、担当者がCI結果、差分、セキュリティレビュー、監視ダッシュボード、復旧演習の結果を提示します。残る性能リスクの閾値と停止担当を決め、責任者が公開可否を判断します。",
      misconception:
        "Claude Codeが検証を実行して完了報告を出したので、人間は結果を読み直さなくてよいという考えは危険です。誤った検証範囲や未報告の前提を見抜き、業務リスクを受容する責任は人間にあります。",
      sourceRefLabel: "Claude Code best practices"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "mcp-role",
      prompt: "MCPの主な役割はどれですか？",
      correct: "Claude Codeを外部ツールやデータソースへ接続する",
      distractors: ["Git履歴を必ず削除する", "ブラウザゲームを3D化する", "全権限を自動承認する"],
      explanation: "MCPは外部ツールやAPIへ接続する標準的な仕組みとして使われます。",
      category: "mcp",
      difficulty: 1
    },
    {
      learningTopicKey: "mcp-trust",
      prompt: "MCPサーバーを追加するときの安全な考え方はどれですか？",
      correct: "信頼できる提供元か、必要な権限かを確認する",
      distractors: ["見つけたものを全部入れる", "権限を読まず承認する", "秘密情報を公開設定に置く"],
      explanation: "外部接続は便利ですが、信頼境界と権限の確認が必要です。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "external-context",
      prompt: "Jiraや監視ツール連携が役立つ場面はどれですか？",
      correct: "課題や運用データを手作業で貼らずに参照したいとき",
      distractors: ["レビューを省略したいとき", "権限管理を無効化したいとき", "全データを常に公開したいとき"],
      explanation: "MCPは外部情報を作業文脈に取り込む助けになりますが、アクセス範囲を確認します。",
      category: "mcp",
      difficulty: 2
    },
    {
      learningTopicKey: "release-evidence",
      prompt: "最終デプロイ前にClaude Codeへ頼むとよい確認はどれですか？",
      correct: "差分、テスト結果、リスク、ロールバック観点の整理",
      distractors: ["未検証のまま公開", "失敗ログの削除", "権限確認の省略"],
      explanation: "公開前は、変更内容と検証結果を整理し、人間が最終判断できる状態にします。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "balanced-adoption",
      prompt: "業務利用の総合判断で大切なことはどれですか？",
      correct: "便利さ、検証、安全性、チームルールを同時に見る",
      distractors: ["速さだけで決める", "AI出力を無条件採用する", "権限設定を見ない"],
      explanation: "Claude Codeは強力なため、業務では効果と安全運用をセットで評価します。",
      category: "safety",
      difficulty: 3
    },
    {
      learningTopicKey: "external-data-boundary",
      prompt: "外部DBやAPIへ接続する前に確認すべきことはどれですか？",
      correct: "読み取り/書き込み権限と扱うデータの機密性",
      distractors: ["色テーマ", "問題文の長さだけ", "ゲームの称号"],
      explanation: "外部接続では、何が読めて何が変更できるかを把握してから使います。",
      category: "mcp",
      difficulty: 3
    },
    {
      learningTopicKey: "team-access",
      prompt: "MCP連携をチームで使う前に必要な確認はどれですか？",
      correct: "誰がどのツールへアクセスできるかを合意する",
      distractors: ["全員に管理者権限を配る", "権限表を見ない", "接続元を記録しない"],
      explanation: "MCPは外部ツールを強く結びます。アクセス範囲を明確にしないと、不要な情報参照や操作につながります。",
      category: "mcp",
      difficulty: 2
    },
    {
      learningTopicKey: "human-release-decision",
      prompt: "最終章で人間が最後に判断すべきことはどれですか？",
      correct: "検証結果と残リスクを見て採用するか決める",
      distractors: ["AIが勝手に決める", "未確認でも公開する", "失敗ログを消して進む"],
      explanation: "Claude Codeは作業を助けますが、業務での採用判断は人間の責任です。検証とリスクを見て判断します。",
      category: "workflow",
      difficulty: 3
    }
  ]
});
