import type { VirtualDirectory, VirtualNode } from "@/domain/terminal/types";

function NodeView({ name, node, depth }: Readonly<{ name: string; node: VirtualNode; depth: number }>) {
  if (node.type === "file") {
    return <div style={{ paddingLeft: depth * 12 }}>□ {name}</div>;
  }

  return (
    <div>
      <div style={{ paddingLeft: depth * 12 }}>◇ {name}</div>
      {Object.entries(node.children).map(([childName, childNode]) => (
        <NodeView key={childName} name={childName} node={childNode} depth={depth + 1} />
      ))}
    </div>
  );
}

export function FileTree({ root }: Readonly<{ root: VirtualDirectory }>) {
  return (
    <div className="max-h-80 overflow-auto font-mono text-xs leading-6 text-cyan-100">
      <NodeView name="/" node={root} depth={0} />
    </div>
  );
}
