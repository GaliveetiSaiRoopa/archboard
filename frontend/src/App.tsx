import {
  addEdge, Background, Controls, MarkerType, ReactFlow, ReactFlowProvider,
  useEdgesState, useNodesState, useReactFlow,
  type Connection, type Edge, type Node,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './App.css';
import { useCallback, useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import { CATALOG, edgeLabel, findDef, type ArchEdgeData } from './Catalog';
import ArchNode from './ArchNode';
import PropertiesPanel from './PropertiesPanel';
import EdgeProperties from './EdgeProperties';
import { emptyBrief, type DesignBrief } from './Brief';
import BriefPanel from './BriefPanel';
import { api, ConflictError, type BoardContent, type BoardSummary } from './api';

const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];
const nodeTypes = { arch: ArchNode };

function Board() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [brief, setBrief] = useState<DesignBrief>(emptyBrief);
  const [rightTab, setRightTab] = useState<'inspect' | 'brief'>('inspect');
  const [boardId, setBoardId] = useState<string | null>(null);   // null = not saved yet
  const [title, setTitle] = useState('Untitled board');
 const [version, setVersion] = useState(0);
 const [boards, setBoards] = useState<BoardSummary[]>([]);
 const [status, setStatus] = useState('');
  const { screenToFlowPosition } = useReactFlow();                // fix 3
  const selectedNode = nodes.find((n) => n.selected);
  const selectedEdge = edges.find((e) => e.selected);
  const onConnect = useCallback(
    (connection: Connection) => {
      const data: ArchEdgeData = {protocol :'REST', mode: 'sync',description : '', notes:''}
      setEdges((eds) => addEdge({...connection, data, label : edgeLabel(data)}, eds))

    },
    [setEdges],
  );

  const toContent = (): BoardContent => ({
  nodes: nodes.map(({ id, type, position, data }) => ({ id, type, position, data })),
  edges: edges.map(({ id, source, target, sourceHandle, targetHandle, data, label, animated }) =>
    ({ id, source, target, sourceHandle, targetHandle, data, label, animated })),
  brief,
});

  const updateBrief = (key: keyof DesignBrief, value: string) =>
  setBrief((b) => ({ ...b, [key]: value }));

  const refreshList = useCallback(() => {
  api.list().then(setBoards).catch((e) => setStatus(e.message));
}, []);

useEffect(() => { refreshList(); }, [refreshList]);   // load the list once at start

const openBoard = async (id: string) => {
  try {
    const b = await api.get(id);
    setBoardId(b.id);
    setTitle(b.name);
    setVersion(b.version);
    setNodes(b.content.nodes ?? []);
    setEdges(b.content.edges ?? []);
    setBrief(b.content.brief ?? emptyBrief);    // older boards have no brief yet
    setStatus('Loaded');
  } catch (e) {
    setStatus((e as Error).message);
  }
};

const newBoard = () => {
  setBoardId(null);
  setTitle('Untitled board');
  setVersion(0);
  setNodes([]);
  setEdges([]);
  setBrief(emptyBrief);
  setStatus('');
};

const save = async () => {
  setStatus('Saving…');
  try {
    const saved = boardId
      ? await api.update(boardId, title, toContent(), version)   // existing → PUT with version
      : await api.create(title, toContent());                    // new → POST
    setBoardId(saved.id);
    setVersion(saved.version);      // ← remember the NEW version for the next save
    setStatus('Saved');
    refreshList();
  } catch (e) {
    if (e instanceof ConflictError) {
      const reload = confirm(
        'Someone else saved this board after you opened it.\n\nLoad their version? Your unsaved changes will be lost.',
      );
      if (reload && boardId) openBoard(boardId);
      else setStatus('Not saved: version conflict');
    } else {
      setStatus((e as Error).message);
    }
  }
};

  // fix 1: dragover only allows the drop
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

 const onDrop = useCallback((event: React.DragEvent) => {
  event.preventDefault();

  const raw = event.dataTransfer.getData('application/archboard');
  if (!raw) return;
  const { kind, tech } = JSON.parse(raw);

  const def = findDef(kind);
  if (!def) return;
  const props = Object.fromEntries(def.fields.map((f) => [f.key, f.default]));

  const newNode: Node = {
    id: crypto.randomUUID(),
    type:'arch', 
    position: screenToFlowPosition({ x: event.clientX, y: event.clientY }),
    data: { kind, label: def.label, tech, props, notes: '' },
  };

  setNodes((nds) => nds.concat(newNode));
}, [screenToFlowPosition, setNodes]);

  return (
    <div className='app'>
     <header className="toolbar">
      <select
        value={boardId ?? ''}
        onChange={(e) => (e.target.value ? openBoard(e.target.value) : newBoard())}
      >
        <option value="">+ New board</option>
        {boards.map((b) => (
          <option key={b.id} value={b.id}>{b.name}</option>
        ))}
      </select>

      <input className="title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={save}>Save</button>
     {boardId && <span className="status">
       {status}{boardId && ` · v${version}`}
      </span>}
    </header>
    <div className="layout">
      <Sidebar />
      <div className="canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDragOver={onDragOver}
          onDrop={onDrop}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={{ markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep', labelBgPadding: [6, 3],
  labelBgBorderRadius: 4,
  labelStyle: { fontSize: 11 }, }}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
     <div className="right-panel">
  <div className="tabs">
    <button className={rightTab === 'inspect' ? 'active' : ''} onClick={() => setRightTab('inspect')}>
      Inspect
    </button>
    <button className={rightTab === 'brief' ? 'active' : ''} onClick={() => setRightTab('brief')}>
      Design brief
    </button>
  </div>

  {rightTab === 'brief'
    ? <BriefPanel brief={brief} onChange={updateBrief} />
    : selectedEdge && !selectedNode
      ? <EdgeProperties edge={selectedEdge} />
      : <PropertiesPanel node={selectedNode} />}
</div>
    </div>
    </div>
    
  );
}

// fix 4: the provider wraps Board
export default function App() {
  return (
    <ReactFlowProvider>
      <Board />
    </ReactFlowProvider>
  );
}