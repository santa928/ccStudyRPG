import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter5Pack = createChapterPack({
  id: "chapter-5",
  order: 5,
  title: "記憶アーカイブ塔",
  districtName: "記憶アーカイブ塔",
  summary: "CLAUDE.mdやメモリで、繰り返し使う指示を整理する。",
  requiredChapterId: "chapter-4",
  sceneCount: 6,
  terminalCount: 4,
  quizCount: 18,
  battleCount: 1,
  rewards: ["reward-memory-quill"],
  enemyIds: ["enemy-memory-owl"],
  terminalLessons: [
    { filePath: "CLAUDE.md", learningTopicKeys: ["project-instructions", "durable-only"] },
    {
      filePath: ".claude/settings.json",
      learningTopicKeys: ["instruction-conflicts", "instruction-overload"]
    },
    { filePath: "docs/rules.md", learningTopicKeys: ["scope-separation", "instruction-scope"] },
    {
      filePath: "auto-memory/MEMORY.md",
      learningTopicKeys: ["promote-decisions", "team-shareability"]
    }
  ],
  learningTopics: [
    {
      key: "project-instructions",
      title: "CLAUDE.mdへ継続ルールを書く",
      explanation:
        "`CLAUDE.md` は、Claude Codeがセッション開始時に読む持続的な指示ファイルです。ビルドやテストのコマンド、命名規則、重要な設計判断など、別の担当者や次回の作業でも必要になるプロジェクト固有情報を簡潔に書きます。公式資料では、同じ説明を繰り返す場合や、コードレビューでClaudeが知るべき前提を指摘された場合が追加の目安です。指示は強制設定ではなく文脈として扱われるため、曖昧な願望ではなく、対象と行動が分かる具体的な文にします。",
      keyPoints: ["毎回必要なプロジェクト固有情報だけを残す", "対象と期待行動が分かる具体的な指示にする"],
      workplaceExample:
        "チームが毎回説明しているDocker内テスト手順を、プロジェクトルートの `CLAUDE.md` へ追加します。レビューではコマンドが現行CIと一致し、全担当者に必要な内容だけかを確認します。",
      misconception:
        "`CLAUDE.md` に書けばClaude Codeが必ず機械的に従うと考えるのは危険です。内容はコンテキストとして渡されるため、絶対に阻止すべき操作には権限設定やhookなど別の仕組みが必要です。",
      sourceRefLabel: "Claude Code memory"
    },
    {
      key: "instruction-conflicts",
      title: "古い指示との矛盾を除く",
      explanation:
        "新しい指示を足す前に、ルート、親ディレクトリ、サブディレクトリ、ユーザー領域、`.claude/rules/` にある既存指示を確認します。Claude Codeは複数の指示を文脈へ連結するため、矛盾した規則があるとどちらを採用するか不安定になります。古くなったルールは残したまま例外を重ねず、削除または更新し、なぜ変更したかをレビューできる差分にします。`.claude/settings.json` は権限、hook、環境変数などの設定であり、文章の開発規約とは役割が違う点も区別します。",
      keyPoints: ["追加前に全スコープの既存指示を確認する", "古い規則へ例外を重ねず更新または削除する"],
      workplaceExample:
        "テストコマンドをnpmからpnpmへ変える際、担当者はルートと配下の指示、`.claude/settings.json` のhookを確認します。レビューでは旧npm指示が残っていないか、hookの実行内容も同時に照合します。",
      misconception:
        "より新しい指示を下へ追記すれば、古い指示は常に無視されると考えるのは危険です。複数ファイルは単純な上書き設定ではなく、矛盾した文脈として同時に読まれる場合があります。",
      sourceRefLabel: "Claude Code memory"
    },
    {
      key: "scope-separation",
      title: "個人・プロジェクト・組織を分ける",
      explanation:
        "Claude Codeの指示や設定はファイル単位で適用範囲が異なります。個人の全プロジェクトへ使う指示と設定は `~/.claude/CLAUDE.md` と `~/.claude/settings.json`、チーム共有は `./CLAUDE.md` とGitへcommitした `.claude/rules/` や `.claude/settings.json`、そのプロジェクトだけの個人設定は `.claude/settings.local.json` に分けます。組織全体の統制はmanaged policyで配布し、`.claude/` 配下を一括して共有物だと判断しません。",
      keyPoints: ["誰とどのプロジェクトへ効かせるかで配置を選ぶ", "個人設定とチーム必須ルールを混在させない"],
      workplaceExample:
        "個人の表示設定は `~/.claude/`、チームのテスト手順はリポジトリ、全社の禁止操作は管理ポリシーへ分けます。レビューでは変更ファイルの場所と想定利用者が一致するかを確認します。",
      misconception:
        "最も強く効かせたい指示はすべてグローバルへ置けばよいと考えるのは危険です。無関係なリポジトリにも適用され、別チームの規約や技術スタックと衝突します。",
      sourceRefLabel: "Claude directory"
    },
    {
      key: "promote-decisions",
      title: "繰り返す決定を指示へ移す",
      explanation:
        "会話の中で何度も訂正する判断は、次回も必要かを見極めて持続層へ移します。人間がClaudeの行動を導く共有規則なら `CLAUDE.md`、Claudeが作業中に得たビルド手順やデバッグ知見ならauto memoryが適しています。auto memoryの索引は実際には `~/.claude/projects/<project>/memory/MEMORY.md` に置かれるGit管理外の機械ローカル情報で、リポジトリ直下の共有ファイルではありません。会話全文ではなく、再利用可能な事実、適用条件、確認方法へ整理します。",
      keyPoints: ["規則はCLAUDE.md、発見した知見はauto memoryへ分ける", "会話全文ではなく再利用条件と確認方法を残す"],
      workplaceExample:
        "毎回判明するローカルRedisの起動条件はauto memoryの知見として整理し、全員必須のテスト順は `CLAUDE.md` へ昇格します。レビューではどちらが規則か発見かを確認します。",
      misconception:
        "会話で一度伝えた重要事項は次のセッションでも自動的に残る、または何でも `MEMORY.md` へ書けばよいと考えるのは危険です。新しいセッションは新しい文脈で始まり、保存先ごとに用途と読込上限が違います。",
      sourceRefLabel: "Claude Code memory"
    },
    {
      key: "instruction-scope",
      title: "変更後に適用範囲を説明する",
      explanation:
        "指示や設定を変更した報告では、文面だけでなく、どの場所に置き、誰のどのセッションで読み込まれ、共有されるかを説明します。プロジェクトルート、サブディレクトリ、ユーザー領域では読込範囲が異なり、`.claude/settings.local.json` のように個人用でGit管理しないものもあります。`/memory` を使えば現在読み込まれた指示ファイルを確認できます。適用範囲と確認方法を示すことで、「書いたが対象セッションには読まれていない」という設定事故を発見できます。",
      keyPoints: ["配置・対象者・読込タイミングを変更報告へ含める", "実際に読み込まれた指示を確認する方法も示す"],
      workplaceExample:
        "`docs/rules.md` を `CLAUDE.md` からimportした変更では、担当者がプロジェクト全員へ効くことを説明します。レビューではimport経路と `/memory` の表示を確認し、単なる文書追加で終わっていないかを見ます。",
      misconception:
        "リポジトリ内へファイルを置けばClaude Codeが自動で全て読むと考えるのは危険です。決められたファイル名、階層、importや遅延読込の規則に合わなければ、指示として読み込まれません。",
      sourceRefLabel: "Claude directory"
    },
    {
      key: "durable-only",
      title: "一時情報を永続指示へ混ぜない",
      explanation:
        "毎セッション読み込まれる `CLAUDE.md` には、長期間有効で、広い作業に必要な事実だけを残します。一回限りの障害ログ、作業中の仮説、期限付きの担当メモ、長い手順書を混ぜると、文脈を消費し、重要な指示の遵守率を下げます。特定パスだけの規則はpath-scoped rule、複数手順の作業はskill、今回だけの情報は会話やissueへ分けます。公式資料も簡潔で具体的な指示を勧め、肥大化した場合は対象を絞るか不要部分を削るよう示しています。",
      keyPoints: ["全セッションで必要な長期的事実だけを書く", "一時情報や限定手順は適した別の置き場へ分ける"],
      workplaceExample:
        "今日だけの障害ログを `CLAUDE.md` へ貼らずissueへ残し、恒久的な再現コマンドだけを採用します。レビューでは各追記に有効期限と対象範囲を問い、不要なら別文書へ移します。",
      misconception:
        "情報は多いほどClaude Codeが正確になると考えるのは危険です。無関係な一時情報や長い説明は文脈を圧迫し、矛盾や重要指示の埋没を引き起こします。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "instruction-overload",
      title: "指示の増やしすぎを整理する",
      explanation:
        "指示が増えたときは、重複、矛盾、古い前提、適用範囲を定期的に棚卸しします。同じ内容を複数ファイルへコピーすると、一方だけ更新されて不一致になります。共通の短い原則は一か所へ集め、限定的な内容はpath-scoped ruleやskillへ移します。`.claude/settings.json` に設定すべき権限やhookと、`CLAUDE.md` に書く行動指針も分離します。整理後は `/memory` や設定の参照関係で実際の読込を確認し、削った規則が別の仕組みで必要十分に担保されるか検証します。",
      keyPoints: ["重複・矛盾・期限切れを定期的に削減する", "指示・設定・手順を役割に応じて分離する"],
      workplaceExample:
        "複数の指示ファイルに重複したlint手順を一か所へ統合し、強制実行はsettingsのhookへ分けます。レビューでは削除元の参照残りと、統合後に期待するコマンドが動くかを確認します。",
      misconception:
        "既存指示を削ると知識が失われるため、追加だけ続ける方が安全だと考えるのは危険です。古い指示と新しい指示が同時に読まれ、Claude Codeの判断が不安定になります。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "team-shareability",
      title: "個人環境前提を共有指示へ入れない",
      explanation:
        "チーム共有の指示は、他のメンバーやCI環境でも再現できる内容にします。個人ホームの絶対パス、個人だけが入れたツール、秘密情報、ローカル固有のポートを前提にすると、他者のClaude Codeでは実行できません。auto memoryの `MEMORY.md` は同じリポジトリのworktree間では共有されますが、機械ローカルであり、別端末やクラウド環境には共有されません。チーム全員へ必要な規則はGit管理するプロジェクト指示へ移し、個人差がある値は設定例や環境変数として明示します。",
      keyPoints: ["共有指示は別端末でも再現可能な前提にする", "機械ローカルなmemoryをチーム配布手段にしない"],
      workplaceExample:
        "auto memoryに残った個人の `/Users/name/...` パスをチーム規則へコピーせず、リポジトリ相対パスと環境変数へ置き換えます。レビューでは別OSの担当者が実行可能かを確認します。",
      misconception:
        "同じGitリポジトリならauto memoryの `MEMORY.md` も全メンバーへ共有されると考えるのは誤りです。公式仕様では機械ローカルで、別マシンやクラウド環境には渡りません。",
      sourceRefLabel: "Claude directory"
    }
  ],
  sourceRefs: [
    {
      label: "Claude Code memory",
      url: "https://code.claude.com/docs/en/memory",
      usedFor: "CLAUDE.md、メモリ、プロジェクト指示の考え方"
    },
    {
      label: "Claude directory",
      url: "https://code.claude.com/docs/en/claude-directory",
      usedFor: "プロジェクト・個人・組織の設定ファイルと適用範囲"
    },
    {
      label: "Claude Code best practices",
      url: "https://code.claude.com/docs/en/best-practices",
      usedFor: "簡潔で具体的な指示、文脈管理、指示過多の回避"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "project-instructions",
      prompt: "CLAUDE.mdに向いている内容はどれですか？",
      correct: "プロジェクトで繰り返し守る開発ルール",
      distractors: ["一回だけ使う秘密鍵", "巨大なログ全文", "無関係な雑談"],
      explanation: "継続的な指示やプロジェクト固有ルールは、毎回貼るより指示ファイルに整理できます。",
      category: "workflow",
      difficulty: 1
    },
    {
      learningTopicKey: "instruction-conflicts",
      prompt: "メモリや指示を増やすときの注意はどれですか？",
      correct: "古い指示と矛盾しないか確認する",
      distractors: ["何でも無限に追加する", "秘密情報を保存する", "読めない量にする"],
      explanation: "指示は増やすほど衝突しやすくなるため、現在も有効かを見直します。",
      category: "safety",
      difficulty: 2
    },
    {
      learningTopicKey: "scope-separation",
      prompt: "個人ルールとプロジェクトルールを分ける理由はどれですか？",
      correct: "共有すべき範囲が違うから",
      distractors: ["同じ場所に必ず書くため", "Gitを不要にするため", "レビューを避けるため"],
      explanation: "チームに共有するルールと個人だけの好みは、適用範囲を分けると混乱しにくくなります。",
      category: "concept",
      difficulty: 2
    },
    {
      learningTopicKey: "promote-decisions",
      prompt: "長い会話から指示へ移すべき内容はどれですか？",
      correct: "今後も繰り返し守る決定事項",
      distractors: ["一時的な失敗ログだけ", "間違っていた古い仮説", "公開できない認証情報"],
      explanation: "再利用価値がある決定だけを残すと、次回以降の作業品質が安定します。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "instruction-scope",
      prompt: "指示ファイルを変更した後の良い確認はどれですか？",
      correct: "どの範囲に効く指示か説明できること",
      distractors: ["反映先を曖昧にする", "関係ない設定も変える", "レビュー対象から外す"],
      explanation: "指示の適用範囲を理解しておくと、意図しないプロジェクトへ影響しにくくなります。",
      category: "workflow",
      difficulty: 3
    },
    {
      learningTopicKey: "durable-only",
      prompt: "CLAUDE.mdへ書く前に確認したいことはどれですか？",
      correct: "その指示が今後も繰り返し必要か",
      distractors: ["一回だけの感想か", "秘密情報を含めるか", "古い指示と矛盾してもよいか"],
      explanation: "指示ファイルは毎回読まれる可能性があります。短期のメモではなく、継続的に効かせたいルールだけを残します。",
      category: "workflow",
      difficulty: 1
    },
    {
      learningTopicKey: "instruction-overload",
      prompt: "指示が増えすぎたときに起きやすい問題はどれですか？",
      correct: "矛盾や優先順位不明で判断がぶれる",
      distractors: ["常に精度が上がる", "文脈が必ず短くなる", "レビューが不要になる"],
      explanation: "指示は品質を上げますが、増やしすぎると衝突します。削る、まとめる、適用範囲を分ける判断が必要です。",
      category: "concept",
      difficulty: 2
    },
    {
      learningTopicKey: "team-shareability",
      prompt: "チームで共有する指示として避けたいものはどれですか？",
      correct: "個人だけの好みやローカル環境前提",
      distractors: ["テスト実行方法", "レビュー方針", "プロジェクト固有の制約"],
      explanation: "共有指示はチーム全員に影響します。個人環境の都合は別の場所に分けると、他の人の作業を壊しにくくなります。",
      category: "safety",
      difficulty: 2
    }
  ]
});
