import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter4Pack = createChapterPack({
  id: "chapter-4",
  order: 4,
  title: "コード調査庁",
  districtName: "コード調査庁",
  summary: "既存コードを読み、影響範囲を調べてから変更する。",
  requiredChapterId: "chapter-3",
  sceneCount: 6,
  terminalCount: 5,
  quizCount: 18,
  battleCount: 1,
  rewards: ["reward-code-inspector"],
  enemyIds: ["enemy-diff-phantom"],
  terminalLessons: [
    { filePath: "src/app.ts", learningTopicKeys: ["refactor-contract", "split-large-change"] },
    { filePath: "src/domain/model.ts", learningTopicKeys: ["impact-range"] },
    { filePath: "tests/app.test.ts", learningTopicKeys: ["preserve-tests"] },
    { filePath: "docs/architecture.md", learningTopicKeys: ["plan-before-change", "structured-findings"] },
    { filePath: "README.md", learningTopicKeys: ["explore-first", "entry-points"] }
  ],
  learningTopics: [
    {
      key: "explore-first",
      title: "未知のコードは構造から調べる",
      explanation:
        "初めて触るコードベースでは、すぐ編集させるより、まず全体像をClaude Codeへ説明させます。ルートのREADME、設定、主要ディレクトリ、データモデル、テスト構成を広く調べ、次に目的の機能へ質問を絞ります。公式のcommon workflowsも、概要を得てから特定コンポーネントや実行フローへ掘り下げる順序を示しています。調査結果には根拠ファイルを添えさせ、人間が実装と照合します。構造を理解してから変更すれば、似た名前の別機能や生成物を誤って編集する危険を減らせます。",
      keyPoints: ["全体像を得てから対象機能へ質問を絞る", "構造の説明には根拠ファイルを添える"],
      workplaceExample:
        "新任担当者が請求機能を直す前に、Claude CodeへREADMEとディレクトリ構成を調査させます。コードレビュー担当者は報告された入口ファイルと実際のimportを開き、変更対象の選定根拠が正しいかを確認します。",
      misconception:
        "目的の単語を含む最初のファイルが修正箇所だと決めるのは危険です。同名のテスト用実装、旧コード、生成ファイルである可能性があり、実行経路を追わないと判断できません。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "impact-range",
      title: "呼び出し元・依存・テストを見る",
      explanation:
        "変更対象のファイルを見つけた後は、定義だけでなく利用側を調べます。参照検索、import、型、データの生成元と消費先、関連テストを追い、変更がどこへ伝播するかを整理します。Claude Codeへ具体的なクラス名や関数名を示し、実行フローと境界条件を説明させると調査を絞れます。ただし、検索結果がゼロでも動的参照や設定経由の利用が残る場合があります。確認済みと未確認を分け、影響範囲を断定しすぎないことが安全な変更計画につながります。",
      keyPoints: ["定義元だけでなく利用側とデータ経路を追う", "確認済み範囲と未確認の可能性を分ける"],
      workplaceExample:
        "`src/domain/model.ts` の型変更前に参照元とテストを一覧化します。コードレビュー担当者は各呼び出し元の差分、API境界、関連テストを開き、調査表にある影響先が実装へ反映されたか確認します。",
      misconception:
        "TypeScriptの型チェックが通れば影響範囲をすべて確認できたと考えるのは危険です。実行時データ、設定ファイル、外部連携、文字列での参照やテスト不足は型検査だけでは保証されません。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "refactor-contract",
      title: "振る舞いを保つ条件を決める",
      explanation:
        "リファクタリングでは、内部構造を改善しながら利用者から見える振る舞いを維持する条件を先に定義します。入力と出力、エラー、公開API、性能上の上限、互換性、既存テストを契約として列挙し、仕様変更は同じ差分へ混ぜません。公式のcommon workflowsも、同じ振る舞いを維持しつつ小さく検証可能な単位で進めるよう示しています。Claude Codeへ変更を頼む際は、守る条件と実行する検証を具体的に渡し、変更後に差分とテスト結果の両方で契約が保たれたか判断します。",
      keyPoints: ["外部から観測できる振る舞いを先に列挙する", "仕様変更と内部整理を同じ差分へ混ぜない"],
      workplaceExample:
        "`src/app.ts` の分岐整理では、既存レスポンスとエラーコードを契約として記録します。コードレビュー担当者は公開関数の差分と回帰テストを突き合わせ、戻り値や例外の変更が紛れていないか確認します。",
      misconception:
        "コードが短くなり既存テストが通れば、振る舞いは完全に同じだと考えるのは危険です。未テストのエラー、順序、性能、ログなど、利用者が依存する契約が変わる可能性があります。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "plan-before-change",
      title: "調査結果から変更計画を作る",
      explanation:
        "調査と実装の間に計画を置くと、理解不足のまま大量編集へ進むのを防げます。計画には変更対象、触れない範囲、作業順序、各段階の検証、失敗時の戻し方を含めます。Claude Codeのbest practicesでは、探索、計画、実装を分離し、編集前に方針を確認することが推奨されています。計画は固定された儀式ではなく、調査で得た根拠と不明点を反映した判断資料です。新しい事実が見つかったら、黙って範囲を広げず、計画と受け入れ条件を更新します。",
      keyPoints: ["調査の根拠から変更対象と順序を導く", "新事実が出たら実装前に計画を更新する"],
      workplaceExample:
        "アーキテクチャ変更前に `docs/architecture.md` へ対象モジュールと検証順をまとめます。コードレビュー担当者は計画と実差分を並べ、計画外ファイルの変更理由と各段階のテスト証拠を確認します。",
      misconception:
        "計画は作業開始の許可を得るための形式文書で、実装中は見直さなくてよいと考えるのは危険です。前提が変わったのに古い計画へ従えば、目的外の変更や検証漏れが生じます。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "preserve-tests",
      title: "既存テストを仕様として読む",
      explanation:
        "既存テストは単なる合否判定ではなく、入力、期待値、境界条件、過去に防いだ不具合を示す実行可能な仕様です。変更前に関連テストを読み、可能なら基準状態で実行して、もともとの失敗と今回の回帰を区別します。失敗したテストをすぐ書き換えたり削除したりせず、実装が契約を壊したのか、仕様変更に伴う期待値更新なのかを判断します。Claude Codeへテスト追加を頼む場合も、既存のスタイルへ合わせ、望む振る舞いと境界条件を具体的に示します。",
      keyPoints: ["変更前にテストの意図と基準結果を確認する", "失敗時は実装と期待値のどちらが誤りか判断する"],
      workplaceExample:
        "`tests/app.test.ts` が失敗した際、担当者は期待値を即変更せず過去の仕様を調べます。コードレビュー担当者はテスト差分と要件を照合し、実装都合で安全網を弱めていないか、境界値が残るかを確認します。",
      misconception:
        "実装を変えた後にテストが失敗したら、テストも新しい出力へ合わせればよいと考えるのは危険です。それでは意図しない回帰まで正しい仕様として固定してしまいます。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "entry-points",
      title: "README・設定・入口・テストを探す",
      explanation:
        "コードベースの入口は実装ファイル一つとは限りません。READMEの起動方法、package設定やビルド設定、ルーターやCLIの起点、主要なテストを組み合わせて、利用者の操作がどの処理へ届くかを追います。入口ごとに環境や実行経路が異なる場合、片方だけ直して別経路を壊す可能性があります。Claude Codeへファイル間の関係や実行フローを説明させ、具体的なパスを根拠として残します。分からない部分は推測で埋めず、未確認として次の調査項目にします。",
      keyPoints: ["文書・設定・実装・テストを一つの経路として読む", "複数の実行入口がないか確認する"],
      workplaceExample:
        "WebとCLIを持つ社内ツールで、担当者はREADMEから両方の入口を追います。コードレビュー担当者は変更された関数が各入口から呼ばれること、設定差分、両経路のテストが揃うことを確認します。",
      misconception:
        "`main` や `app` という名前のファイルだけ見れば入口が分かると考えるのは危険です。フレームワーク設定、スクリプト、ルーター、ジョブなど別の起動経路が存在する場合があります。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "structured-findings",
      title: "発見・根拠・影響を分けて要約する",
      explanation:
        "調査結果は、見つけた事実、その根拠となるファイルや行、変更した場合の影響、まだ確認できていない点を分けて整理します。結論だけの要約では、人間が正しさを追跡できず、Claude Codeの推測を事実として採用しやすくなります。具体的なパス、参照関係、実行したコマンドを添えると、レビュー担当者が必要な箇所だけ再確認できます。また、事実と提案を分ければ、現状理解への合意と実装方針の選択を別々に判断できます。",
      keyPoints: ["事実・根拠・影響・未確認点を分けて書く", "現状の発見と変更提案を混同しない"],
      workplaceExample:
        "調査報告を `docs/architecture.md` にまとめ、各発見へファイルパスを付けます。コードレビュー担当者は重要な根拠を実ファイルで再確認し、推測には未確認ラベルがあるか、影響説明が差分と一致するかを見ます。",
      misconception:
        "Claude Codeが自信を持って説明した内容は根拠を省略してよいと考えるのは危険です。もっともらしい推測や古い構造の読み違いを、人間が検証できなくなります。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "split-large-change",
      title: "調査・実装・検証を分離する",
      explanation:
        "大きな変更は、調査、計画、実装、検証を区切り、さらに実装を独立して確認できる小さな単位へ分けます。各段階で成果物と終了条件を決めると、Claude Codeの文脈に無関係な情報が増えにくく、誤りを早く見つけられます。複数ファイルへ並行して広げる場合は所有範囲を分け、統合時に全体テストを行います。分割は速度のためだけでなく、どの変更が不具合を生んだかを特定し、必要な部分だけ戻せるようにするための設計です。",
      keyPoints: ["各段階に確認可能な成果物と終了条件を置く", "独立変更を小さくし統合時に全体を検証する"],
      workplaceExample:
        "`src/app.ts` の大規模整理を調査、型整理、分岐整理、回帰確認へ分けます。コードレビュー担当者は各差分が単一目的か、前段のテストが通ったか、最終統合で全体検証したかを順に確認します。",
      misconception:
        "一度に全ファイルを変更した方がClaude Codeへ説明する回数が減り効率的だと考えるのは危険です。失敗原因、仕様変更、不要差分が混ざり、レビューと安全な取り消しが難しくなります。",
      sourceRefLabel: "Claude Code best practices"
    }
  ],
  sourceRefs: [
    {
      label: "Claude Code common workflows",
      url: "https://code.claude.com/docs/en/common-workflows",
      usedFor: "新しいコードベース理解、調査、リファクタ、テストの依頼"
    },
    {
      label: "Claude Code best practices",
      url: "https://code.claude.com/docs/en/best-practices",
      usedFor: "探索・計画・実装の分離、検証可能な作業、調査結果の整理"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "explore-first",
      prompt: "未知のコードベースで最初にClaude Codeへ頼むとよいことはどれですか？",
      correct: "構成と主要ファイルの役割を調べてもらう",
      distractors: ["全ファイルを即削除する", "本番へ即デプロイする", "レビューなしで置換する"],
      explanation: "理解してから変更することで、影響範囲の見落としを減らせます。",
      category: "workflow",
      difficulty: 1
    },
    {
      learningTopicKey: "impact-range",
      prompt: "影響範囲調査で確認したいものはどれですか？",
      correct: "呼び出し元、テスト、関連する型",
      distractors: ["壁紙の色だけ", "無関係な外部ニュース", "個人の予定表"],
      explanation: "変更対象の周辺を調べると、壊しやすい箇所を事前に把握できます。",
      category: "concept",
      difficulty: 2
    },
    {
      learningTopicKey: "refactor-contract",
      prompt: "リファクタ依頼で守るべき条件はどれですか？",
      correct: "外部の振る舞いを変えないことを明示する",
      distractors: ["仕様変更も混ぜる", "テストを消す", "差分を見ない"],
      explanation: "整理と仕様変更を分けると、レビューしやすく安全です。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "plan-before-change",
      prompt: "コード調査後に実装へ移る前の良い確認はどれですか？",
      correct: "変更案と検証方法を短く確認する",
      distractors: ["調査結果を捨てる", "未確認のまま大規模変更する", "失敗ログを隠す"],
      explanation: "計画と検証方法を合意してから変更すると、目的外の差分を減らせます。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "preserve-tests",
      prompt: "テストが既にある場合の良い扱いはどれですか？",
      correct: "変更前後で実行し、失敗の意味を読む",
      distractors: ["必ず削除する", "通らなくても無視する", "名前だけ変更する"],
      explanation: "既存テストは振る舞いの安全網です。失敗は原因を確認して扱います。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "entry-points",
      prompt: "コードを読むときに先に探すとよいものはどれですか？",
      correct: "入口、主要な型、データの流れ",
      distractors: ["装飾コメントだけ", "無関係な画像", "個人設定ファイルだけ"],
      explanation: "入口とデータの流れを押さえると、どの変更がどこへ影響するかを推測しやすくなります。",
      category: "concept",
      difficulty: 1
    },
    {
      learningTopicKey: "structured-findings",
      prompt: "Claude Codeへ調査結果を要約してもらうときの良い指定はどれですか？",
      correct: "根拠ファイルと未確認点も一緒に出してもらう",
      distractors: ["結論だけで根拠不要にする", "未確認を断定させる", "関係ない推測を増やす"],
      explanation: "根拠と未確認点が分かれば、人間がレビューしやすく、次の調査も安全に絞れます。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "split-large-change",
      prompt: "大きな変更を始める前に分けたいものはどれですか？",
      correct: "仕様変更、リファクタ、テスト追加",
      distractors: ["原因調査と本番反映", "秘密情報とログ", "失敗と成功の記録"],
      explanation: "変更の種類を分けると、レビューで意図と副作用を見分けやすくなります。",
      category: "workflow",
      difficulty: 2
    }
  ]
});
