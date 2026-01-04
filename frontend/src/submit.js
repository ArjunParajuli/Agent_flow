// submit.js
// Submit button component with custom modal

import { useState } from 'react';
import { useStore } from './store';
import { ResultsModal } from './ResultsModal';

export const SubmitButton = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalData, setModalData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const { nodes, edges } = useStore((state) => ({
        nodes: state.nodes,
        edges: state.edges,
    }));

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            setModalData(data);
            setIsModalOpen(true);
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert(`❌ Error: ${error.message}\n\nMake sure the backend is running on port 8000.`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                className="submit-button"
                onClick={handleSubmit}
                disabled={isLoading}
            >
                {isLoading ? '⏳ Analyzing...' : '🚀 Submit Pipeline'}
            </button>

            <ResultsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                data={modalData}
            />
        </>
    );
};
