// ExportImport.js
// Export and Import pipeline functionality

import { useStore } from './store';
import { useRef } from 'react';

export const ExportImportButtons = () => {
    const fileInputRef = useRef(null);
    const { nodes, edges, setNodes, setEdges } = useStore((state) => ({
        nodes: state.nodes,
        edges: state.edges,
        setNodes: state.setNodes,
        setEdges: state.setEdges,
    }));

    const handleExport = () => {
        const pipeline = {
            version: '1.0',
            exportedAt: new Date().toISOString(),
            nodes,
            edges,
        };

        const blob = new Blob([JSON.stringify(pipeline, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pipeline-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImport = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const pipeline = JSON.parse(e.target.result);
                if (pipeline.nodes && pipeline.edges) {
                    setNodes(pipeline.nodes);
                    setEdges(pipeline.edges);
                } else {
                    alert('Invalid pipeline file format');
                }
            } catch (err) {
                alert('Error parsing pipeline file: ' + err.message);
            }
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset input
    };

    return (
        <div className="export-import-buttons">
            <button className="action-button" onClick={handleExport} title="Export Pipeline">
                📥 Export
            </button>
            <button className="action-button" onClick={() => fileInputRef.current?.click()} title="Import Pipeline">
                📤 Import
            </button>
            <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                style={{ display: 'none' }}
            />
        </div>
    );
};
