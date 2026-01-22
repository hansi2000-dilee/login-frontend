
import Layout from '../components/Layout';

const Dashboard = () => {
    return (
        <Layout>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Dashboard</h1>
            
            <div style={{ marginTop: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Welcome Back</h2>
                <p style={{ color: 'var(--text-muted)' }}>You are now logged in.</p>
            </div>
        </Layout>
    );
};

export default Dashboard;
