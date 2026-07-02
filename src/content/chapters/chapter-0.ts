import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter0Pack = createChapterPack({
  id: "chapter-0",
  order: 0,
  title: "端末都市ネオンゲート",
  districtName: "ネオンゲート",
  summary: "AIエージェントと安全な学習姿勢を知る入口。",
  sceneCount: 6,
  terminalCount: 4,
  quizCount: 18,
  battleCount: 1,
  rewards: ["reward-neon-pass"],
  enemyIds: ["enemy-cache-wisp"],
  terminalLessons: [
    { filePath: "README.md", learningTopicKeys: ["agent-role", "human-review"] },
    { filePath: "SAFETY.md", learningTopicKeys: ["preflight-safety", "safe-simulation"] },
    { filePath: "GOALS.md", learningTopicKeys: ["request-contract", "model-terminal"] },
    { filePath: "CHECK.md", learningTopicKeys: ["read-only-observation", "read-the-evidence"] }
  ],
  learningTopics: [
    {
      key: "agent-role",
      title: "会話回答と作業エージェントの違い",
      explanation:
        "Claude Codeは質問へ文章で答えるだけのチャットではありません。起動したプロジェクトのファイルを読み、検索し、編集し、シェルコマンドやテストを実行して、その結果を次の判断材料にする作業エージェントです。依頼を受けると、文脈を集め、行動し、結果を検証するループを繰り返します。便利さの裏側で実際の作業環境へ作用できるため、利用者は回答文だけでなく、読んだ対象、実行した操作、生成された差分まで確認する必要があります。",
      keyPoints: [
        "文章生成だけでなくファイルとツールを使って作業する",
        "文脈収集・行動・検証のループへ人間も参加する"
      ],
      workplaceExample:
        "社内リポジトリで障害修正を頼むと、Claude Codeは関連コードとGit差分を調べ、修正し、テストを実行できます。担当者は会話の結論だけでなく、対象ファイル、実行コマンド、テスト結果をレビューしてから採用します。",
      misconception:
        "Web版AIと同じ感覚で相談文だけを読み、裏で行われたファイル編集やコマンド実行を確認しなくても安全だと考えるのは危険です。",
      sourceRefLabel: "Claude Code overview"
    },
    {
      key: "preflight-safety",
      title: "実行前に目的と影響を確認する",
      explanation:
        "Claude Codeへ操作を任せる前に、何を達成したいか、どの範囲を触ってよいか、失敗すると何へ影響するかを確認します。特に削除、依存更新、外部サービス操作、本番に近い設定変更は、実行後の確認だけでは元へ戻せない場合があります。先に対象ファイル、許可するコマンド、禁止事項、検証方法を共有すると、エージェントが不要な範囲へ広がるのを防げます。安全性は警告を読むだけでなく、依頼の入口で作業境界を設計することから始まります。",
      keyPoints: [
        "目的・対象・副作用・確認方法を実行前にそろえる",
        "危険度が高い操作ほど許可範囲を具体的に狭める"
      ],
      workplaceExample:
        "社内パッケージの更新では、対象を一つの依存へ限定し、ロックファイル変更は許可する一方、データベース移行と本番デプロイは禁止します。完了条件としてテストと差分一覧を指定し、実行前に影響を合意します。",
      misconception:
        "チェックポイントで戻せる可能性があるから、削除や本番操作も目的と影響を確認せず先に実行してよい、という判断は安全手順を逆転させます。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "safe-simulation",
      title: "模型端末で安全に失敗する",
      explanation:
        "このゲームの模型端末は、Claude Codeそのものや会社の実端末ではなく、学習用に用意した仮想ファイル環境です。実際のClaude Codeは起動した環境のプロジェクト、ターミナル、Git状態へアクセスし、許可されたツールで操作します。だから本物を使う前に、模型端末でコマンドの入力、出力、失敗理由、次の確認を練習します。安全に失敗できる場所で観測と判断の型を身につけることが目的であり、模型で成功した操作が実環境でも無条件に安全だという保証ではありません。",
      keyPoints: [
        "模型端末は実PCから隔離された学習専用の仮想環境",
        "失敗結果を読み次の確認を選ぶ手順そのものを練習する"
      ],
      workplaceExample:
        "新人研修では架空のREADMEやログだけを置いた模型端末で、存在しないファイルを読んだ際のエラーを確認します。その後、社内リポジトリでは権限と作業場所を改めて確認し、同じ観測手順だけを持ち込みます。",
      misconception:
        "模型端末で問題なく動いたコマンドなら、会社の実端末や本番サーバーでも確認なしに同じ結果になると考えるのは危険です。",
      sourceRefLabel: "How Claude Code works"
    },
    {
      key: "request-contract",
      title: "ゴール・制約・確認方法を渡す",
      explanation:
        "良い依頼は作業名だけでなく、達成したいゴール、対象範囲、守る制約、完了を判定する確認方法を一つの契約として渡します。Claude Codeは具体的な文脈や参照先が多いほど意図を合わせやすく、実行可能なテストやビルドがあれば自分で結果を読みながら修正できます。逆に「いい感じに直して」だけでは、何を変えずに残すかも、いつ終えるかも判断できません。依頼者が実装手順を細かく決める必要はありませんが、成功条件と境界は明示します。",
      keyPoints: [
        "ゴール・対象・制約・完了条件を一続きで伝える",
        "テストや差分など合否を読める確認手段を渡す"
      ],
      workplaceExample:
        "社内画面の不具合修正なら、対象をログイン画面に限定し、既存API契約は変更しない、未ログイン時の再現テストを追加する、型チェックと対象テストが通ることを完了条件として依頼します。",
      misconception:
        "Claude Codeがコードベースを読めるなら、ゴールや変更禁止範囲、検証条件を伝えなくても利用者の意図まで自動で推測できると考えるのは誤りです。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "human-review",
      title: "採用判断は人間が行う",
      explanation:
        "Claude Codeは調査、編集、テスト、Git操作まで進められますが、出力が業務要件や会社の責任分界に適合するかを最終決定するのは人間です。テスト成功は重要な証拠でも、仕様漏れ、権限過多、情報漏えい、意図しない差分まで自動的に否定するものではありません。利用者は変更理由、差分、実行結果、残った懸念を確認し、採用、修正、却下を判断します。エージェントの自律性はレビューを不要にする機能ではなく、レビュー可能な作業証拠を速く作るために使います。",
      keyPoints: [
        "テスト成功と業務上の採用判断は同じではない",
        "差分・証拠・残リスクを人間が確認して決定する"
      ],
      workplaceExample:
        "Claude Codeが認証処理を修正して全テストを通しても、担当者は権限境界、監査ログ、既存利用者への影響を差分で確認します。セキュリティ担当の承認が必要なら、AIの完了報告だけでマージしません。",
      misconception:
        "自動テストが通りClaude Codeが完了と報告した変更は、人間のレビューや社内承認を省いてそのまま本番へ採用できると考えるのは危険です。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "read-only-observation",
      title: "読み取りコマンドで現在地を知る",
      explanation:
        "作業開始時は、変更する前に現在地、ファイル一覧、設定、Git状態などを読み取って、実際の状況を観測します。Claude Codeのエージェントループも、まず文脈を集めてから行動し、結果を検証する流れです。`pwd`、`ls`、`cat`のような読み取り中心の操作は、対象を壊さず次に読む場所を決める助けになります。ただしログや設定の表示には秘密情報が含まれる場合があるため、読み取りなら常に無害なのではなく、出力の共有範囲まで含めて安全を判断します。",
      keyPoints: [
        "変更前に現在地・構成・状態を観測して前提をそろえる",
        "読み取り結果にも秘密情報がないか確認して扱う"
      ],
      workplaceExample:
        "問い合わせ対応で社内リポジトリを開いたら、まず作業ディレクトリ、対象モジュールの一覧、README、Git差分を確認します。未コミット変更を見つけた場合は上書きせず、所有者へ確認してから調査範囲を決めます。",
      misconception:
        "読み取りコマンドはファイルを書き換えないので、表示された認証情報や個人情報をそのままAIやチャットへ貼っても問題ない、という理解は誤りです。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "model-terminal",
      title: "模型端末は実環境ではない",
      explanation:
        "模型端末に表示されるファイル、権限、コマンド結果は、この教材のために作られた固定のシミュレーションです。実際のClaude Codeはローカル、クラウド、Remote Controlなど実行環境によってコードが動く場所が異なり、アクセスできるプロジェクトやターミナルも変わります。したがって模型端末の表示を会社PCの状態だと解釈せず、実務へ移るたびに現在地、対象リポジトリ、権限、Git状態を確認します。模型が教えるのは特定の環境情報ではなく、観測してから判断する共通手順です。",
      keyPoints: [
        "教材内のファイルと結果は固定されたシミュレーション",
        "実務では実行場所・権限・Git状態を毎回確認する"
      ],
      workplaceExample:
        "模型端末では`README.md`が必ず存在しても、社内のモノレポでは開始場所やガイド名が異なります。実務ではClaude Codeを起動したディレクトリと読み込まれた指示を確認し、教材のパスを決め打ちしません。",
      misconception:
        "ゲーム内の模型端末が会社のClaude Code環境を再現しており、同じファイル構成、権限、コマンド結果が必ず得られると考えるのは誤りです。",
      sourceRefLabel: "How Claude Code works"
    },
    {
      key: "read-the-evidence",
      title: "AIと人間が同じ観測結果を読む",
      explanation:
        "Claude Codeは各ツールの結果を受け取り、その情報を次の判断へ使います。人間も同じコマンド出力、差分、テスト結果を読めると、AIの説明が実際の証拠と一致するか確認できます。重要なのは出力をすべて暗記することではなく、実行したコマンド、成功か失敗か、対象、主要な理由を区別することです。完了報告だけを信じるのではなく、テスト出力やスクリーンショットなど再確認可能な証拠を求めれば、利用者もエージェントの検証ループへ参加できます。",
      keyPoints: [
        "コマンド・対象・成否・理由を観測結果から分けて読む",
        "完了の主張ではなく再確認できる証拠を共有する"
      ],
      workplaceExample:
        "Claude Codeが型エラーを直したと報告したら、担当者は実行された型チェック名、終了コード、残った警告、変更差分を同じ画面で確認します。失敗していれば要約だけでなく該当行を読み、次の調査を相談します。",
      misconception:
        "AIがコマンド出力を読んで説明してくれるため、人間は元の出力や差分を確認せず、成功という要約だけを採用すればよいと考えるのは危険です。",
      sourceRefLabel: "Claude Code overview"
    }
  ],
  sourceRefs: [
    {
      label: "Claude Code overview",
      url: "https://code.claude.com/docs/en/overview",
      usedFor: "Claude Codeの位置づけ、作業能力、検証結果の共有"
    },
    {
      label: "How Claude Code works",
      url: "https://code.claude.com/docs/en/how-claude-code-works",
      usedFor: "エージェントループ、ツール、実行環境の違い"
    },
    {
      label: "Claude Code best practices",
      url: "https://code.claude.com/docs/en/best-practices",
      usedFor: "具体的な依頼、検証、人間によるレビュー"
    },
    {
      label: "Claude Code common workflows",
      url: "https://code.claude.com/docs/en/common-workflows",
      usedFor: "変更前の調査と読み取り中心の観測"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "agent-role",
      prompt: "Claude CodeのようなエージェントがWeb版AIと大きく違う点はどれですか？",
      correct: "ファイルやコマンド結果を見ながら作業できる",
      distractors: ["会話だけで完結する", "必ずAPIキーなしで本物のPCを操作する", "Gitを使えない"],
      explanation: "エージェントはコードベースやツールの結果を見て作業します。その分、権限判断と確認が重要です。",
      category: "concept",
      difficulty: 1
    },
    {
      learningTopicKey: "preflight-safety",
      prompt: "安全な学習で最初に守るべき姿勢はどれですか？",
      correct: "実行前に目的と影響を確認する",
      distractors: ["速ければ確認を省く", "失敗したら履歴を消す", "ログは読まずに再試行する"],
      explanation: "Claude Code利用では、依頼内容、実行範囲、結果確認をセットで考えることが基本です。",
      category: "workflow",
      difficulty: 1
    },
    {
      learningTopicKey: "safe-simulation",
      prompt: "模型端末の演習が役立つ理由はどれですか？",
      correct: "失敗しても実ファイルを壊さず操作の意味を学べる",
      distractors: ["本番環境の秘密情報を使える", "権限確認が不要になる", "コマンドの意味を覚えなくてよい"],
      explanation: "安全なシミュレーションで、読む、確認する、判断する手順を先に身につけます。",
      category: "terminal",
      difficulty: 1
    },
    {
      learningTopicKey: "request-contract",
      prompt: "Claude Codeに大きな依頼を出す前の良い準備はどれですか？",
      correct: "ゴール、制約、確認方法を短く伝える",
      distractors: ["全部おまかせだけを書く", "危険操作を常に許可する", "途中結果を見ない"],
      explanation:
        "ゴールは目指す完了状態、制約は変えてよい範囲と守る条件、確認方法はテストや差分で合否を判定する手段です。この3点を先に渡すと、依頼の終了条件と境界が明確になります。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "human-review",
      prompt: "AIエージェント利用で人間側に残る責任はどれですか？",
      correct: "変更と実行結果をレビューして採用判断する",
      distractors: ["すべての出力を無条件に採用する", "秘密情報を常に貼る", "検証をAIだけに任せる"],
      explanation: "AIは作業を助けますが、最終判断、権限付与、レビューは利用者側の重要な役割です。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "read-only-observation",
      prompt: "初学者がまず覚えるとよい確認コマンドの役割はどれですか？",
      correct: "現在地やファイルの中身を把握する",
      distractors: ["本番データを削除する", "認証情報を表示する", "ネットワークを常に開放する"],
      explanation: "`pwd`、`ls`、`cat` のような読み取り中心の操作は、作業前の状況把握に向いています。",
      category: "terminal",
      difficulty: 1
    },
    {
      learningTopicKey: "model-terminal",
      prompt: "このゲーム内の模型端末とは何を指しますか？",
      correct: "実PCではなく、練習用に用意した安全な仮想ファイル環境",
      distractors: ["会社の本番サーバー", "秘密情報が入った実端末", "外部APIへ自由に接続する端末"],
      explanation: "模型端末は、コマンドの意味と出力の読み方を安全に練習するための仮想環境です。",
      category: "terminal",
      difficulty: 1
    },
    {
      learningTopicKey: "read-the-evidence",
      prompt: "Claude Code学習で模型端末を先に使う理由はどれですか？",
      correct: "AIへ渡す観測結果を自分でも読めるようにするため",
      distractors: ["AIに任せれば出力を読む必要がないため", "本番操作を先に試すため", "権限確認を省略するため"],
      explanation: "Claude Codeはコマンド出力を材料に作業します。人間も出力の意味を読めると、AIの提案を安全に採用できます。",
      category: "workflow",
      difficulty: 1
    }
  ]
});
