const Dashboard = () => {
    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Dashboard Overview</h1>
            </div>

            <div className="dashboard-grid">
                <div className="card stats-card">
                    <h3>Total Users</h3>
                    <div className="stats-value">...</div>
                </div>
                <div className="card stats-card">
                    <h3>Total Products</h3>
                    <div className="stats-value">...</div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
