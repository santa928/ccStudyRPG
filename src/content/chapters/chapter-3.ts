import { createChapterPack } from "@/content/chapters/chapterPackFactory";

export const chapter3Pack = createChapterPack({
  id: "chapter-3",
  order: 3,
  title: "Git樹海線路",
  districtName: "Git樹海線路",
  summary: "差分、ブランチ、コミットで戻せる作業の道を作る。",
  requiredChapterId: "chapter-2",
  sceneCount: 7,
  terminalCount: 5,
  quizCount: 20,
  battleCount: 1,
  rewards: ["reward-git-rail-key"],
  enemyIds: ["enemy-branch-serpent"],
  terminalLessons: [
    { filePath: "README.md", learningTopicKeys: ["status-before-work", "branch-scope"] },
    { filePath: "src/feature.ts", learningTopicKeys: ["diff-scope", "diff-timing"] },
    { filePath: "tests/feature.test.ts", learningTopicKeys: ["protect-existing-work", "commit-checklist"] },
    { filePath: "CHANGELOG.md", learningTopicKeys: ["commit-message"] },
    { filePath: "PR.md", learningTopicKeys: ["pr-evidence"] }
  ],
  learningTopics: [
    {
      key: "status-before-work",
      title: "作業前の未コミット変更を知る",
      explanation:
        "Claude Codeへ変更を頼む前に、まずリポジトリの現在地を観測します。`git status` では現在のブランチ、追跡済みファイルの変更、ステージ済みの変更、未追跡ファイルを確認できます。これは単なる準備ではなく、今回の依頼より前から存在した作業を識別するための境界線です。結果をClaude Codeと共有し、残す変更と今回触れてよい範囲を明示すれば、既存作業を誤って上書きしたり、無関係な差分をコミットへ混ぜたりする危険を減らせます。",
      keyPoints: ["依頼前の変更と今回の変更を区別する", "ブランチと未追跡ファイルも含めて確認する"],
      workplaceExample:
        "障害対応の修正を依頼する前に、担当者が `git status` の結果を確認し、別案件の未コミットな設定変更は保持するようClaude Codeへ伝えます。レビュー時にも開始前の状態を添え、今回増えた差分だけかを照合します。",
      misconception:
        "`git status` はコミット直前だけ見ればよい、またはClaude Codeが既存変更を自動判別して必ず保護すると考えるのは危険です。開始前の基準がなければ、変更の所有者を後から確定できません。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "diff-scope",
      title: "意図した差分だけか確認する",
      explanation:
        "`git diff` は、Claude Codeが編集した内容を人間の依頼と照合するための一次資料です。ファイル名だけでなく、追加・削除された行とその周辺文脈を読み、要件に必要な変更、不要な整形、意図しない設定変更、秘密情報の混入がないかを確かめます。Claude Codeに差分の要約を頼むことはできますが、その要約だけで採否を決めず、実際の差分をレビューします。確認範囲を対象ファイルやステージ済みに絞ると、大きな作業でも判断しやすくなります。",
      keyPoints: ["要約ではなく実際の差分を採否の根拠にする", "要件外の整形や設定変更も見落とさない"],
      workplaceExample:
        "決済画面の文言修正後、担当者は `git diff -- src/feature.ts` を開き、対象文言以外に条件分岐が変わっていないかをコードレビューします。Claude Codeの説明と差分が一致しなければ、コミット前に理由を質問して修正します。",
      misconception:
        "テストが通れば差分レビューは不要だと考えるのは危険です。テスト対象外の設定、文言、ログ、秘密情報や、要件外の変更はテスト成功だけでは検出できません。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "commit-message",
      title: "履歴へ変更意図を残す",
      explanation:
        "コミットはファイルの保存操作ではなく、後から調査、レビュー、取り消しを行うための意味ある履歴単位です。メッセージには変更内容を短く並べるだけでなく、なぜその変更が必要だったかが分かる要約を残します。一つのコミットへ無関係な目的を詰め込まず、差分とメッセージが同じ意図を表すようにします。Claude Codeに候補を作らせる場合も、人間が実際の差分を確認して表現を直し、組織の規約や言語へ合わせてから採用します。",
      keyPoints: ["コミットの差分とメッセージの目的を一致させる", "何をしたかに加えて変更理由も残す"],
      workplaceExample:
        "リリースノート生成の不具合を直した後、担当者はCHANGELOGと実装差分をレビューし、「生成順を修正」だけでなく「同日項目の順序を安定化する」のように意図が追える日本語コミット文へ整えます。",
      misconception:
        "コミットメッセージは後で誰も読まないため、`fix` や日付だけで十分だと考えるのは危険です。障害調査や変更の取り消しでは、履歴から目的を判断できないことが大きな負担になります。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "pr-evidence",
      title: "差分・テスト・残リスクを伝える",
      explanation:
        "PR説明は、レビュー担当者が変更の目的と安全性を短時間で判断するための入口です。変更した機能、主要な差分、実行した検証と結果、実行できなかった確認、既知の残リスクを分けて記載します。Claude Codeは差分から説明案を作れますが、公式手順でも生成内容を送信前にレビューし、潜在的なリスクを確認することが勧められています。成功したテスト名や再現手順など、第三者が追試できる証拠を添えることで、単なる「対応済み」という主張を検証可能な報告へ変えられます。",
      keyPoints: ["変更内容と検証結果を第三者が追える形で示す", "未確認事項と残リスクを成功報告から分ける"],
      workplaceExample:
        "認証処理のPRでは、担当者が変更ファイル、再現した不具合、実行した認証テスト、未実施の実機確認をPR.mdへ記載します。レビュー担当者はClaude Code生成文と実差分を照合し、リスク欄が空なら追加を求めます。",
      misconception:
        "CIが成功したという一文だけでレビューに十分だと考えるのは危険です。CIが何を検証したか、対象外の環境や手動確認が何かを示さなければ、安全性の判断材料になりません。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "branch-scope",
      title: "目的ごとに変更を分ける",
      explanation:
        "ブランチや作業単位を目的ごとに分けると、Claude Codeへ渡す文脈、差分レビュー、テスト、取り消しの範囲を小さくできます。ブランチを作っただけで安全になるわけではなく、その中でも一つの依頼に無関係な修正を混ぜず、開始時の状態と完了条件を明示することが重要です。並行作業ではworktreeのような分離手段も利用できますが、共有ブランチや未コミット変更の所有関係を確認し、競合した場合に勝手に他者の変更を戻さない運用と組み合わせます。",
      keyPoints: ["一つの作業単位へ一つの明確な目的を置く", "並行作業では編集範囲と所有者も分離する"],
      workplaceExample:
        "README更新と本番API修正の依頼が同時に来ても、担当者は別ブランチまたは別作業単位へ分けます。コードレビューでは各PRが単独で検証・取り消しできるかを確認し、無関係な差分があれば分割します。",
      misconception:
        "ブランチを分ければ競合もレビューも不要になると考えるのは誤りです。同じファイルや依存関係を並行変更すれば競合し、目的の違う差分を一つのブランチへ入れれば判断は難しくなります。",
      sourceRefLabel: "Claude Code common workflows"
    },
    {
      key: "diff-timing",
      title: "コミット前に差分を見る",
      explanation:
        "差分確認は作業の最後に一度だけ行う儀式ではありません。Claude Codeが計画外の方向へ進んでいないかを早く見つけるため、意味のある変更単位ごとに確認し、少なくともコミット、PR作成、次の大きな依頼へ進む前には必ず見ます。途中で確認すれば、誤った前提のまま大量の編集を重ねる前に軌道修正できます。最終確認ではステージ済みと未ステージの両方を区別し、コミットへ入る差分がレビュー済みの内容と一致するかまで確かめます。",
      keyPoints: ["大きな次工程へ進む前に差分を確認する", "ステージ済みと未ステージを分けて読む"],
      workplaceExample:
        "機能追加を三段階で進める際、担当者は各段階でClaude Codeの差分をレビューします。最終的に `git diff --cached` も確認し、レビュー済みの `src/feature.ts` だけがコミット対象であることを確かめます。",
      misconception:
        "最後にまとめて差分を見れば効率的だと考えるのは危険です。前提違いが早期に起きていた場合、後続の編集もすべて誤った方向へ積み上がり、確認と修正の負担が増えます。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "protect-existing-work",
      title: "他者の未コミット変更を守る",
      explanation:
        "Claude Codeは現在の作業ツリーにあるファイルを読んで編集できますが、各変更が誰のものかを自動では保証できません。未知の差分を見つけたら、勝手に削除、復元、上書きせず、依頼との関係を調べます。必要なら所有者へ確認し、触れてよいファイルを限定します。並行セッションではworktreeなどでチェックアウト自体を分離すると衝突を減らせます。それでも共有する外部資源や後の統合は残るため、差分の由来と検証結果を明確にして引き継ぐことが必要です。",
      keyPoints: ["未知の差分を勝手に復元または削除しない", "並行作業は編集範囲とチェックアウトを分離する"],
      workplaceExample:
        "テスト修正中に担当外の `tests/feature.test.ts` 変更を見つけたら、担当者はClaude Codeへその差分を保持するよう明示します。コードレビューでは自分の追加行だけを確認し、既存差分を含めていないことを所有者と照合します。",
      misconception:
        "Git管理下なら誤って戻しても必ず復元できると考えるのは危険です。未コミットや未追跡の変更は履歴に存在せず、強制的な復元や削除で回収不能になる可能性があります。",
      sourceRefLabel: "Claude Code best practices"
    },
    {
      key: "commit-checklist",
      title: "status・diff・test・対象を揃える",
      explanation:
        "コミット直前には、現在地を示す `status`、実際の変更を示す `diff`、変更に対応するテスト結果、コミットへ含める対象の四つを一つの判断材料として揃えます。どれか一つだけでは、意図しないファイルの混入、未検証の変更、ステージ漏れを見逃します。Claude Codeへ確認作業を依頼しても、表示されたコマンド結果と実差分を人間が確認し、失敗や未実施を成功扱いしないことが重要です。これらをPR説明にも再利用すれば、実装からレビューまで証拠がつながります。",
      keyPoints: ["状態・差分・検証・対象を同じ時点で確認する", "失敗と未実施を成功結果へ混ぜない"],
      workplaceExample:
        "担当者はコミット前レビューで `git status`、`git diff --cached`、関連テストの終了コード、対象ファイル一覧を読み上げます。レビュー担当者はテスト変更と実装変更が同じ目的かを確認してから承認します。",
      misconception:
        "テストが通ったため全変更をまとめてコミットしてよいと考えるのは危険です。テストと無関係なファイルや未レビューの設定がステージされていても、テスト成功はコミット対象の妥当性を保証しません。",
      sourceRefLabel: "Claude Code common workflows"
    }
  ],
  sourceRefs: [
    {
      label: "Claude Code common workflows",
      url: "https://code.claude.com/docs/en/common-workflows",
      usedFor: "変更前確認、差分確認、テスト、PR作成"
    },
    {
      label: "Claude Code best practices",
      url: "https://code.claude.com/docs/en/best-practices",
      usedFor: "検証可能な進め方、差分確認、並行作業の分離"
    }
  ],
  quizSeeds: [
    {
      learningTopicKey: "status-before-work",
      prompt: "変更前に `git status` を見る理由はどれですか？",
      correct: "既存の未コミット変更を把握する",
      distractors: ["依存を更新する", "全ファイルを削除する", "秘密鍵を生成する"],
      explanation: "他人や過去の変更を巻き戻さないため、作業開始前に状態を見ます。",
      category: "git",
      difficulty: 1
    },
    {
      learningTopicKey: "diff-scope",
      prompt: "差分確認で主に見たいものはどれですか？",
      correct: "意図した変更だけが入っているか",
      distractors: ["関係ない装飾だけ", "ログイン情報の保存先", "CPU温度"],
      explanation: "差分レビューは、余計な変更や漏れを見つけるための基本です。",
      category: "git",
      difficulty: 1
    },
    {
      learningTopicKey: "commit-message",
      prompt: "コミットメッセージに含めるとよい情報はどれですか？",
      correct: "何を変えたかが分かる短い要約",
      distractors: ["空文字", "秘密情報", "無関係な日記"],
      explanation: "後から履歴を追えるよう、変更の意図が伝わるメッセージにします。",
      category: "git",
      difficulty: 2
    },
    {
      learningTopicKey: "pr-evidence",
      prompt: "Claude CodeにPR説明を作らせる前に確認することはどれですか？",
      correct: "差分、テスト結果、残リスク",
      distractors: ["SNSの反応", "個人用パスワード", "未読メール数"],
      explanation: "PR説明はレビューの入口なので、変更範囲と検証結果を正確に伝えます。",
      category: "workflow",
      difficulty: 2
    },
    {
      learningTopicKey: "branch-scope",
      prompt: "作業ブランチを分ける利点はどれですか？",
      correct: "目的ごとの変更を管理しやすい",
      distractors: ["レビューが不要になる", "テストが自動で成功する", "競合が絶対に起きない"],
      explanation: "ブランチは変更の単位を整理する道具です。レビューや検証は別途必要です。",
      category: "git",
      difficulty: 2
    },
    {
      learningTopicKey: "diff-timing",
      prompt: "`git diff` を見るタイミングとして良いものはどれですか？",
      correct: "変更後、コミットや依頼継続の前",
      distractors: ["本番反映後だけ", "差分が多いほど見ない", "秘密情報を追加した後だけ"],
      explanation: "差分を見ると、Claude Codeが触った範囲と自分の意図が合っているか確認できます。",
      category: "git",
      difficulty: 1
    },
    {
      learningTopicKey: "protect-existing-work",
      prompt: "未コミット変更がある状態でClaude Codeへ頼むときの注意はどれですか？",
      correct: "その変更が自分のものか、残すべきかを先に伝える",
      distractors: ["勝手に戻してよいと常に伝える", "存在を隠す", "全部削除してから相談する"],
      explanation: "未コミット変更には、ユーザーや他者の作業が含まれることがあります。扱いを明示すると巻き戻し事故を防げます。",
      category: "git",
      difficulty: 2
    },
    {
      learningTopicKey: "commit-checklist",
      prompt: "コミット前の良い確認セットはどれですか？",
      correct: "status、diff、関連テスト、コミット対象",
      distractors: ["タイトルだけ", "未読の全ログ", "関係ない設定ファイル"],
      explanation: "コミットは作業の記録です。何を入れるか、なぜ安全と言えるかを確認してから記録します。",
      category: "git",
      difficulty: 2
    }
  ]
});
