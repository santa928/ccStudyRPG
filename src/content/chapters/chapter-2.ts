import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter2Pack = createChapterPack({
  id: "chapter-2",
  order: 2,
  title: "黒画面マーケット",
  districtName: "黒画面マーケット",
  summary: "ターミナルで読み、移動し、結果から次の判断をする。",
  requiredChapterId: "chapter-1",
  sceneCount: 7,
  terminalCount: 6,
  quizCount: 20,
  battleCount: 1,
  rewards: ["reward-terminal-gloves"],
  enemyIds: ["enemy-path-mimic"],
  terminalLessons: [
    { filePath: "README.md", learningTopicKeys: ["pwd-location", "ls-inventory"] },
    { filePath: "src/app.ts", learningTopicKeys: ["cat-content", "share-output-safely"] },
    { filePath: "package.json", learningTopicKeys: ["observe-before-edit"] },
    { filePath: "docs/notes.md", learningTopicKeys: ["cd-location"] },
    { filePath: "logs/build.log", learningTopicKeys: ["read-errors"] },
    { filePath: "TODO.md", learningTopicKeys: ["command-and-expectation"] }
  ],
  learningTopics: [
    {
      key: "pwd-location",
      title: "`pwd`で現在地を確認する",
      explanation:
        "`pwd`はシェルで現在の作業ディレクトリを表示する読み取りコマンドです。Claude Code固有のサブコマンドではありませんが、Claude Codeが使うターミナルでも、どのプロジェクトやサブディレクトリを基準に相対パスを解釈しているか確認するために役立ちます。開始場所を誤ると、同じ`src/app.ts`という名前でも別のファイルを読んだり、意図しない設定へ作用したりします。作業開始時、`cd`の後、エラーでパスが疑わしいときに現在地を観測し、リポジトリとの関係を説明できるようにします。",
      keyPoints: [
        "`pwd`は現在の作業ディレクトリを変更せず表示する",
        "相対パスを使う前にリポジトリとの位置関係を確かめる"
      ],
      workplaceExample:
        "同名サービスが並ぶ社内モノレポで調査を始める際、`pwd`の結果が対象サービス直下かリポジトリルートかを確認します。その結果をClaude Codeへ伝え、相対パスの読み違いを防ぎます。",
      misconception:
        "`pwd`はClaude Code専用のコマンドであり、実行すれば正しいリポジトリへ自動移動して作業対象も設定してくれる、という理解は誤りです。",
      sourceRefLabel: "How Claude Code works"
    },
    {
      key: "ls-inventory",
      title: "`ls`で次に読む対象を探す",
      explanation:
        "`ls`はシェルで指定した場所のファイルやディレクトリを一覧するコマンドです。最初から深いパスを推測せず、現在地の構成を見て、README、設定、ソース、テストなど次に読む候補を選びます。Claude Codeへコードベースの概要や関連ファイル探索を頼むときも、広い構造から特定の領域へ段階的に絞ると理解しやすくなります。一覧に名前がないから存在しないと即断せず、隠しファイル、権限、指定場所、表示オプションも必要に応じて確認します。",
      keyPoints: [
        "`ls`の一覧から次に読むファイルや移動先を選ぶ",
        "隠し項目・権限・現在地を考慮して結果を解釈する"
      ],
      workplaceExample:
        "初めて触る社内サービスでは、ルートの一覧から`README.md`、`package.json`、`src`、`tests`を見つけます。Claude Codeにはこの構成を起点に、認証に関係するファイルを段階的に探すよう依頼します。",
      misconception:
        "`ls`の既定表示に出なかったファイルは必ず存在せず、現在地や隠しファイルを確認せずに削除済みと判断してよい、という理解は危険です。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "cat-content",
      title: "`cat`で前提を読む",
      explanation:
        "`cat ファイル名`はファイル内容を標準出力へ表示するシェルコマンドです。READMEや小さな設定、ソースの前提を変更前に読む用途で使えます。Claude Codeはファイル読取ツールも持つため、必ず`cat`を使う必要はありませんが、人間が同じ内容を観測して依頼へ添える練習になります。巨大ファイルやバイナリを無条件に表示すると必要な情報が埋もれるので、対象の種類と大きさを考え、必要なら範囲指定や検索を選びます。読むことと編集することを区別し、内容を確認してから変更方針を決めます。",
      keyPoints: [
        "`cat`は指定ファイルの内容を標準出力へ表示する",
        "大きさと種類を確認し必要な範囲だけを読む手段も選ぶ"
      ],
      workplaceExample:
        "社内アプリの起動方法を調べるとき、小さな`README.md`と`package.json`を読み、実行すべきスクリプトと前提バージョンを確認します。推測したコマンドを先に実行せず、記載内容を依頼の根拠にします。",
      misconception:
        "`cat`はどんなファイルにも安全で、巨大ログ、バイナリ、秘密情報を含む設定も内容を確認せず全文表示して会話へ貼ってよい、という考えは危険です。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "share-output-safely",
      title: "重要ログを残し秘密を除く",
      explanation:
        "端末出力を再現可能な証拠にするには、実行ディレクトリ、実行コマンド、終了コード、最初の原因行を一組で残します。その上でトークン、パスワード、顧客情報など診断に不要な機密だけを伏せます。第1章で扱った共有ルールの判断に加え、この章では別の担当者が同じ場所とコマンドで失敗を再現できる記録へ整えることが目的です。後続の派生エラーを大量に貼るより、最初の原因と必要な前後関係を優先します。",
      keyPoints: [
        "実行場所・コマンド・終了コード・最初の原因行を残す",
        "再現に不要な秘密情報と派生エラーだけを取り除く"
      ],
      workplaceExample:
        "ビルド失敗では、`/repo/web`で`npm run build`を実行し終了コード1、最初の型エラーは`src/app.ts:42`だったと記録します。環境変数値と社内トークンは伏せ、同僚が同じ条件で再現できる範囲を共有します。",
      misconception:
        "Claude Codeへ渡すログは診断目的なので、アクセストークンや個人情報が含まれていても編集せず全文を共有する方が正確で安全だという考えは誤りです。",
      sourceRefLabel: "Claude Code security"
    },
    {
      key: "observe-before-edit",
      title: "読み取りから始める",
      explanation:
        "模型端末では、`pwd`で実行場所、`ls`で候補、`cat`でファイル本文を順に観測し、その出力から次に読む対象を決めます。ここで学ぶのは抽象的に「調査を先にする」だけではなく、各コマンドの結果をつないで対象ファイルと前提を特定する手順です。編集へ進む前に、観測した現在地、読んだ内容、維持する条件、実行する検証を短く記録します。出力に対象がなければ推測で作らず、現在地や一覧へ戻って確認します。",
      keyPoints: [
        "内容・関連実装・テスト・Git差分を変更前に確認する",
        "維持条件と検証方法を決めてから編集へ進む"
      ],
      workplaceExample:
        "社内の模型リポジトリで`pwd`が`/training`、`ls`に`package.json`があり、`cat package.json`で既存build scriptを確認できたら、その出力を根拠に実行候補と検証方法をメモしてから編集判断へ進みます。",
      misconception:
        "変更依頼を受けたら最初にファイルを書き換え、問題が起きた後で元の内容や利用者の未コミット差分を調べれば十分だという進め方は危険です。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "cd-location",
      title: "移動後も現在地を説明する",
      explanation:
        "`cd`はシェルの現在の作業ディレクトリを変更します。Claude Code固有のCLIサブコマンドではなく、移動した後の相対パスや実行対象へ影響するシェル操作です。`cd src`のように移動すると、同じ`cat app.ts`でも参照する場所が変わります。移動先が存在するディレクトリかを確認し、必要なら`pwd`と`ls`で新しい現在地と内容を観測します。Claude Codeへ結果を共有するときも、コマンドだけでなくどのディレクトリで実行したかを添え、再現可能な作業記録にします。",
      keyPoints: [
        "`cd`の後は相対パスの基準が変わることを理解する",
        "移動先と現在地を確認して実行場所を記録へ残す"
      ],
      workplaceExample:
        "モノレポの`apps/web`へ移動してテストを実行した場合、依頼には`apps/web`で実行したこととコマンドを残します。別サービスのルートで同じコマンドを再実行する誤りを防ぎます。",
      misconception:
        "`cd`で一度移動すればClaude Codeの全セッションと別ターミナルも同じ場所へ永久に移動し、現在地を再確認する必要はないという理解は誤りです。",
      sourceRefLabel: "How Claude Code works"
    },
    {
      key: "read-errors",
      title: "コマンド・対象・理由でエラーを読む",
      explanation:
        "エラー出力は失敗の報告だけでなく、次に調べる場所を示す観測結果です。まず実行したコマンド、処理対象、失敗理由、終了位置を分けて読みます。例えば「file not found」なら、ファイルを作る前に現在地、入力したパス、一覧を確認します。Claude Codeへデバッグを頼む場合も、症状だけでなく実行コマンド、期待結果、実際のエラーを渡すと再現しやすくなります。赤い文字をすべて同じ原因とみなさず、最初の原因と後続の派生エラーを区別して調査します。",
      keyPoints: [
        "実行コマンド・対象・失敗理由を分けて読み取る",
        "最初の原因と後続して発生した派生エラーを区別する"
      ],
      workplaceExample:
        "社内CIで型チェックが失敗したら、ジョブ名、実行コマンド、最初に失敗したファイルと行、期待した型を確認します。後続の大量エラーを先に直さず、最初の原因をローカルで再現します。",
      misconception:
        "エラー出力はすべて同じ重要度なので、最後の赤い行だけをClaude Codeへ渡せば、実行場所やコマンドがなくても根本原因を必ず特定できるという考えは誤りです。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "command-and-expectation",
      title: "実行コマンドと期待結果を残す",
      explanation:
        "端末出力の意味は、何を実行し何を期待していたかによって変わります。成功して何も表示しないコマンドもあれば、情報を表示して終了するコマンドもあるため、出力だけでは異常か判断できません。作業記録には実行ディレクトリ、コマンド、期待した状態、実際の終了結果を残します。Claude Codeへ説明を求めるときも、この組み合わせを渡せば、再現手順を組み立て、適切な検証を選べます。再試行する前に条件を記録し、同じ失敗を意味なく繰り返さないことが重要です。",
      keyPoints: [
        "実行場所・コマンド・期待結果・実結果を一緒に残す",
        "再試行前に条件を記録し同じ失敗の反復を避ける"
      ],
      workplaceExample:
        "社内アプリのテストでは、リポジトリルートで`npm run test`を実行し、全件成功を期待したが特定ケースが終了コード1で失敗した、と記録します。Claude Codeはその情報から対象テストを再現します。",
      misconception:
        "コマンド出力さえ貼れば、どの場所で何を期待して実行したかをClaude Codeが自動推定できるため、実行コマンドや目的を残す必要はないという考えは誤りです。",
      sourceRefLabel: "Claude Code common workflows"
    }
  ],
  sourceRefs: [
    {
      label: "How Claude Code works",
      url: "https://code.claude.com/docs/en/how-claude-code-works",
      usedFor: "Claude Codeがターミナルと実行環境を使う仕組み"
    },
    {
      label: "Claude Code common workflows",
      url: "https://code.claude.com/docs/en/common-workflows",
      usedFor: "コードベース探索、テスト、エラー調査の進め方"
    },
    {
      label: "Claude Code best practices",
      url: "https://code.claude.com/docs/en/best-practices",
      usedFor: "変更前の調査と検証条件"
    },
    {
      label: "Claude Code security",
      url: "https://code.claude.com/docs/en/security",
      usedFor: "端末出力に含まれる機密情報の安全な扱い"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "pwd-location",
      prompt: "`pwd` を使う目的はどれですか？",
      correct: "現在の作業ディレクトリを確認する",
      distractors: ["ファイルを削除する", "Gitへcommitする", "環境変数を暗号化する"],
      explanation: "現在地を確認すると、相対パスで何を見ているか判断しやすくなります。",
      category: "terminal",
      difficulty: 1
    },
    {
      learningTopicKey: "ls-inventory",
      prompt: "`ls` の読み取り結果から判断できることはどれですか？",
      correct: "その場所にあるファイルやディレクトリ",
      distractors: ["本番DBのパスワード", "APIの請求額", "ブラウザのCookie全文"],
      explanation: "一覧を見て、次に読むべきファイルや移動先を決めます。",
      category: "terminal",
      difficulty: 1
    },
    {
      learningTopicKey: "cat-content",
      prompt: "`cat README.md` のような操作で主に行うことはどれですか？",
      correct: "ファイル内容を読む",
      distractors: ["ファイルを移動する", "依存をインストールする", "ブランチを削除する"],
      explanation: "まず読むことで、プロジェクトの前提や操作方法を確認できます。",
      category: "terminal",
      difficulty: 1
    },
    {
      learningTopicKey: "share-output-safely",
      prompt: "別の担当者が端末エラーを再現するために残す情報はどれですか？",
      correct: "実行場所、コマンド、終了コード、最初の原因行",
      distractors: ["最後の赤い行だけ", "秘密情報を含むログ全文", "成功したという要約だけ"],
      explanation:
        "再現には実行ディレクトリ、コマンド、終了コード、最初の原因行を対応させ、診断に不要な秘密情報を除く必要があります。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "observe-before-edit",
      prompt:
        "`pwd`は`/training`、`ls`は`README.md package.json`、`cat README.md`は「起動方法はpackage.jsonのscriptsを確認」と表示しました。次に行う読み取り操作はどれですか？",
      correct: "`cat package.json` で scripts を確認する",
      distractors: ["未確認のファイルを全置換する", "`rm README.md` で案内を消す", "出力を無視して本番反映する"],
      explanation:
        "現在地、一覧、README本文の証拠が次の対象をpackage.jsonだと示しています。出力から候補を選び、内容を読んでから実行や編集を判断します。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "cd-location",
      prompt: "`cd` を使うときに確認したいことはどれですか？",
      correct: "移動先がディレクトリで、今どこにいるか説明できること",
      distractors: ["移動先がファイルでも構わない", "現在地は気にしない", "移動すればGit履歴が消える"],
      explanation: "`cd` は作業場所を変えます。現在地を把握できないと、相対パスで違うファイルを読んだり操作したりします。",
      category: "terminal",
      difficulty: 1
    },
    {
      learningTopicKey: "read-errors",
      prompt: "エラー出力を見たときの良い読み方はどれですか？",
      correct: "どのコマンドが、どの対象で、なぜ失敗したかを見る",
      distractors: ["赤い文字を全部無視する", "同じ失敗を何度も繰り返す", "成功したことにして進む"],
      explanation: "エラーは次の調査対象を教える情報です。コマンド名、対象パス、失敗理由を分けて読むと原因を絞れます。",
      category: "terminal",
      difficulty: 2
    },
    {
      learningTopicKey: "command-and-expectation",
      prompt: "Claude Codeに端末出力を説明してもらう前に人間が残すとよい情報はどれですか？",
      correct: "実行したコマンドと期待していた結果",
      distractors: ["無関係なファイル全文", "秘密鍵", "失敗を隠した要約"],
      explanation: "同じ出力でも、何を期待して実行したかで意味が変わります。目的と実行コマンドを添えるとAIも原因を追いやすくなります。",
      category: "workflow",
      difficulty: 2
    }
  ]
});
