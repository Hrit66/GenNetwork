import { useEffect, useState } from "react";

function App() {
    const [nodes, setNodes] = useState([]);
    const [newRegion, setNewRegion] = useState('');
    const [newStatus, setNewStatus] = useState(true);
    
    // NEW STATE: Tracks which node ID is currently being modified (null means no active edit)
    const [editingNodeId, setEditingNodeId] = useState(null);

    // 1. Read: Initial Radar Sweep
    useEffect(() => {
        fetch('http://localhost:8080/api/nodes')
            .then(response => response.json())
            .then(data => setNodes(data)); 
    }, []);

    // 2. Delete: The Kill Switch
    const terminateNode = (id) => {
        fetch(`http://localhost:8080/api/nodes/${id}`, {
            method: 'DELETE',
        })
        .then(() => {
            setNodes(nodes.filter(node => node.id !== id));
            // Security Protocol: If you delete a node while editing it, cancel edit mode
            if (editingNodeId === id) cancelEdit();
        })
        .catch(error => console.error("Termination failed:", error));
    };

    // 3. Edit Trigger: Loads an existing node's data back into the input boxes
    const startEdit = (node) => {
        setEditingNodeId(node.id);
        setNewRegion(node.regionName);
        setNewStatus(node.isHealthy);
    };

    // Helper Protocol: Clears out form memory and drops out of edit mode
    const cancelEdit = () => {
        setEditingNodeId(null);
        setNewRegion('');
        setNewStatus(true);
    };

    // 4. Submit Handler: Unified pipeline routing to either a POST or PUT strike
   const handleFormSubmit = (event) => {
    event.preventDefault();

    // FIXED: Added the specific ID into the payload
    const payload = {
        id: editingNodeId, 
        regionName: newRegion,
        isHealthy: newStatus
    };

    if (editingNodeId) {
        // EXECUTE PUT STRIKE
        fetch(`http://localhost:8080/api/nodes/${editingNodeId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(response => {
            // THE ARMOR: If Spring Boot rejects it, stop immediately.
            if (!response.ok) throw new Error("Vault rejected the override.");
            return response.json();
        })
        .then(updatedNode => {
            setNodes(nodes.map(node => node.id === editingNodeId ? updatedNode : node));
            cancelEdit(); 
        })
        .catch(error => console.error("Transmission failed:", error));
        
    } else {
        // EXECUTE POST STRIKE
        fetch('http://localhost:8080/api/nodes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(response => {
            if (!response.ok) throw new Error("Vault rejected the deployment.");
            return response.json();
        })
        .then(savedNode => {
            setNodes([...nodes, savedNode]); 
            setNewRegion(''); 
        })
        .catch(error => console.error("Transmission failed:", error));
    }
};

    return (
        <div style={{ padding: '20px', fontFamily: 'monospace', backgroundColor: '#0a0a0a', color: '#00ff00', minHeight: '100vh' }}>
            <h1>Global Algorithmic Network: Active Nodes</h1>
            
            {/* THE COMMAND CONSOLE (Morphs automatically based on editingNodeId state) */}
            <form onSubmit={handleFormSubmit} style={{ marginBottom: '30px', padding: '15px', border: editingNodeId ? '1px solid #ffaa00' : '1px solid #555' }}>
                <h3>{editingNodeId ? "⚠️ Modify Node Configuration" : "Deploy New Node"}</h3>
                
                <input 
                    type="text" 
                    placeholder="Enter Region (e.g. eu-west-2)" 
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    style={{ marginRight: '10px', padding: '5px' }}
                    required
                />

                <select 
                    value={newStatus} 
                    onChange={(e) => setNewStatus(e.target.value === 'true')}
                    style={{ marginRight: '10px', padding: '5px' }}
                >
                    <option value="true">Healthy</option>
                    <option value="false">Offline</option>
                </select>

                <button type="submit" style={{ padding: '6px 15px', cursor: 'pointer', backgroundColor: editingNodeId ? '#ffaa00' : '#e1e1e1', color: '#000' }}>
                    {editingNodeId ? "Save Override" : "Initialize Launch"}
                </button>

                {editingNodeId && (
                    <button type="button" onClick={cancelEdit} style={{ marginLeft: '10px', padding: '6px 15px', cursor: 'pointer' }}>
                        Cancel
                    </button>
                )}
            </form>

            {/* THE RADAR LIST */}
            {nodes.map(node => (
                <div key={node.id} style={{ border: '1px solid #333', margin: '10px 0', padding: '15px' }}>
                    <p><strong>System ID:</strong> {node.id}</p>
                    <p><strong>Region:</strong> {node.regionName}</p>
                    <p><strong>Status:</strong> {node.isHealthy ? "🟢 ONLINE" : "🔴 OFFLINE"}</p>
                    
                    {/* EDIT MECHANISM */}
                    <button 
                        onClick={() => startEdit(node)} 
                        style={{ marginTop: '10px', marginRight: '10px', padding: '5px 10px', backgroundColor: '#005f73', color: 'white', border: 'none', cursor: 'pointer' }}
                    >
                        Edit Configuration
                    </button>

                    {/* KILL SWITCH */}
                    <button 
                        onClick={() => terminateNode(node.id)} 
                        style={{ marginTop: '10px', padding: '5px 10px', backgroundColor: '#8b0000', color: 'white', border: 'none', cursor: 'pointer' }}
                    >
                        Terminate Node
                    </button>
                </div>
            ))}
        </div>
    );
}

export default App;