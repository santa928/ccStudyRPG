import type { Reward } from "@/domain/course/types";

export const rewards: readonly Reward[] = [
  {
    id: "reward-neon-pass",
    name: "ネオン通行証",
    kind: "badge",
    description: "端末都市へ入る最初の証。",
    iconId: "icon-neon-pass"
  },
  {
    id: "reward-token-lantern",
    name: "トークン灯",
    kind: "equipment",
    description: "言葉の粒度を照らすランタン。",
    iconId: "icon-token-lantern"
  },
  {
    id: "reward-terminal-gloves",
    name: "黒画面グローブ",
    kind: "equipment",
    description: "端末操作への恐怖を減らす手袋。",
    iconId: "icon-terminal-gloves"
  },
  {
    id: "reward-git-rail-key",
    name: "Git線路鍵",
    kind: "equipment",
    description: "戻せる作業の道を開く鍵。",
    iconId: "icon-git-key"
  },
  {
    id: "reward-code-inspector",
    name: "調査庁バッジ",
    kind: "badge",
    description: "変更前に調べる習慣の証。",
    iconId: "icon-inspector"
  },
  {
    id: "reward-memory-quill",
    name: "記憶羽根ペン",
    kind: "equipment",
    description: "良い指示を残すためのペン。",
    iconId: "icon-memory-quill"
  },
  {
    id: "reward-firewall-charm",
    name: "防壁護符",
    kind: "equipment",
    description: "危険な許可を見抜く護符。",
    iconId: "icon-firewall-charm"
  },
  {
    id: "reward-automata-core",
    name: "分身炉心",
    kind: "equipment",
    description: "作業分解を助ける小さな炉心。",
    iconId: "icon-automata-core"
  },
  {
    id: "reward-mcp-anchor",
    name: "MCP錨章",
    kind: "badge",
    description: "外部世界と安全につながる証。",
    iconId: "icon-mcp-anchor"
  },
  {
    id: "reward-neon-operator",
    name: "ネオン操作士",
    kind: "title",
    description: "端末都市を一周した学習者の称号。",
    iconId: "icon-neon-operator"
  }
];
