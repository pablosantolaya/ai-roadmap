import { useStore } from './store/useStore';
import { Header } from './components/Header';
import { RoadmapGraph } from './components/RoadmapGraph';
import { SidePanel } from './components/SidePanel';

export default function App() {
  const { selectedNode } = useStore();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <Header />
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
        <RoadmapGraph />
        {selectedNode && <SidePanel node={selectedNode} />}
      </div>
    </div>
  );
}
