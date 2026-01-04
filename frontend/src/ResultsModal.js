// ResultsModal.js
// Custom modal for displaying pipeline analysis results

import { useEffect } from 'react';

export const ResultsModal = ({ isOpen, onClose, data }) => {
    // Close on escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            return () => document.removeEventListener('keydown', handleEscape);
        }
    }, [isOpen, onClose]);

    if (!isOpen || !data) return null;

    const { num_nodes, num_edges, is_dag } = data;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>🔍 Pipeline Analysis</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                <div className="modal-body">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">📊</div>
                            <div className="stat-value">{num_nodes}</div>
                            <div className="stat-label">Nodes</div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">🔗</div>
                            <div className="stat-value">{num_edges}</div>
                            <div className="stat-label">Connections</div>
                        </div>

                        <div className="stat-card wide">
                            <div className="stat-icon">{is_dag ? '✅' : '⚠️'}</div>
                            <div className="stat-value">{is_dag ? 'Valid DAG' : 'Has Cycles'}</div>
                            <div className="stat-label">
                                {is_dag
                                    ? 'Pipeline is a valid Directed Acyclic Graph'
                                    : 'Pipeline contains cycles - may cause infinite loops'}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="modal-button primary" onClick={onClose}>
                        Got it!
                    </button>
                </div>
            </div>
        </div>
    );
};
