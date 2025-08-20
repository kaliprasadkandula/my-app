import React, { useState } from 'react';

// Pre-defined users with credentials
const predefinedUsers = {
  'sadminuser': { id: 'super1', email: 'super@admin.com', name: 'Super Admin User', role: 'super-admin', username: 'sadminuser' },
  'adminuser': { id: 'admin1', email: 'admin@company.com', name: 'Admin User', role: 'user', username: 'adminuser' },
  'user': { id: 'user1', email: 'user@company.com', name: 'Regular User', role: 'user', username: 'user' }
};

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '20px' },
  header: { backgroundColor: '#1976d2', color: 'white', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  card: { backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '8px', padding: '20px', margin: '20px 0', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  button: { backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', margin: '5px' },
  buttonSecondary: { backgroundColor: '#fff', color: '#1976d2', border: '2px solid #1976d2', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', margin: '5px' },
  input: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', margin: '10px 0' },
  chip: { display: 'inline-block', padding: '4px 12px', backgroundColor: '#e3f2fd', color: '#1976d2', borderRadius: '16px', fontSize: '12px', margin: '5px' },
  adminChip: { display: 'inline-block', padding: '4px 12px', backgroundColor: '#1976d2', color: 'white', borderRadius: '16px', fontSize: '12px', margin: '5px' },
  pendingChip: { display: 'inline-block', padding: '4px 12px', backgroundColor: '#ff9800', color: 'white', borderRadius: '16px', fontSize: '12px', margin: '5px' },
  approvedChip: { display: 'inline-block', padding: '4px 12px', backgroundColor: '#4caf50', color: 'white', borderRadius: '16px', fontSize: '12px', margin: '5px' },
  rejectedChip: { display: 'inline-block', padding: '4px 12px', backgroundColor: '#f44336', color: 'white', borderRadius: '16px', fontSize: '12px', margin: '5px' },
  modal: { position: 'fixed' as const, top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  modalContent: { backgroundColor: 'white', padding: '30px', borderRadius: '8px', minWidth: '400px' },
  orgBox: { backgroundColor: '#f5f5f5', padding: '15px', margin: '10px 0', borderRadius: '8px' },
  requestItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', border: '1px solid #eee', margin: '5px 0', borderRadius: '4px' },
  approveBtn: { backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', margin: '0 5px' },
  rejectBtn: { backgroundColor: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', margin: '0 5px' },
  loginForm: { maxWidth: '400px', margin: '100px auto', padding: '30px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  credentialsBox: { backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', margin: '20px 0', fontSize: '14px' }
};

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [userOrgRoles, setUserOrgRoles] = useState([]);
  const [showCreateOrgDialog, setShowCreateOrgDialog] = useState(false);
  const [showJoinOrgDialog, setShowJoinOrgDialog] = useState(false);
  const [orgName, setOrgName] = useState('');
  const [joinOrgId, setJoinOrgId] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const login = () => {
    if (predefinedUsers[username] && password === username) {
      setCurrentUser(predefinedUsers[username]);
      setUsername('');
      setPassword('');
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Check the demo credentials below.');
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const createOrgRequest = () => {
    if (!orgName.trim()) return;
    
    const newRequest = {
      id: 'req' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      orgName: orgName,
      type: 'create_org',
      status: 'pending',
      requestedAt: new Date().toLocaleString()
    };
    
    setRequests([...requests, newRequest]);
    setShowCreateOrgDialog(false);
    setOrgName('');
  };

  const joinOrgRequest = () => {
    if (!joinOrgId.trim()) return;
    
    const org = organizations.find(o => o.id === joinOrgId);
    if (!org) {
      alert('Organization not found');
      return;
    }

    const newRequest = {
      id: 'req' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      orgId: joinOrgId,
      orgName: org.name,
      type: 'join_org',
      status: 'pending',
      requestedAt: new Date().toLocaleString()
    };
    
    setRequests([...requests, newRequest]);
    setShowJoinOrgDialog(false);
    setJoinOrgId('');
  };

  const approveCreateOrg = (requestId) => {
    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    // Create organization
    const newOrg = {
      id: 'org' + Date.now(),
      name: request.orgName,
      createdBy: request.userId,
      status: 'active',
      createdAt: new Date().toLocaleString()
    };

    // Add user as admin of the org
    const newUserOrgRole = {
      userId: request.userId,
      orgId: newOrg.id,
      role: 'admin',
      assignedAt: new Date().toLocaleString()
    };

    setOrganizations([...organizations, newOrg]);
    setUserOrgRoles([...userOrgRoles, newUserOrgRole]);
    setRequests(requests.map(r => r.id === requestId ? { ...r, status: 'approved', approvedAt: new Date().toLocaleString() } : r));
  };

  const approveJoinOrg = (requestId) => {
    const request = requests.find(r => r.id === requestId);
    if (!request) return;

    const newUserOrgRole = {
      userId: request.userId,
      orgId: request.orgId,
      role: 'user',
      assignedAt: new Date().toLocaleString()
    };

    setUserOrgRoles([...userOrgRoles, newUserOrgRole]);
    setRequests(requests.map(r => r.id === requestId ? { ...r, status: 'approved', approvedAt: new Date().toLocaleString() } : r));
  };

  const rejectRequest = (requestId) => {
    setRequests(requests.map(r => r.id === requestId ? { ...r, status: 'rejected', rejectedAt: new Date().toLocaleString() } : r));
  };

  const getUserOrganizations = () => {
    if (!currentUser) return [];
    return userOrgRoles
      .filter(role => role.userId === currentUser.id)
      .map(role => ({
        ...organizations.find(org => org.id === role.orgId),
        userRole: role.role
      }))
      .filter(org => org.id);
  };

  const getUserRequests = () => {
    if (!currentUser) return [];
    return requests.filter(r => r.userId === currentUser.id);
  };

  const getStatusChip = (status) => {
    switch(status) {
      case 'pending': return <span style={styles.pendingChip}>⏳ Pending</span>;
      case 'approved': return <span style={styles.approvedChip}>✅ Approved</span>;
      case 'rejected': return <span style={styles.rejectedChip}>❌ Rejected</span>;
      default: return <span style={styles.chip}>{status}</span>;
    }
  };

  // Login Screen
  if (!currentUser) {
    return (
      <div style={styles.container}>
        <div style={styles.loginForm}>
          <h1 style={{textAlign: 'center', marginBottom: '30px'}}>🚀 Multi-Tenant SaaS POC</h1>
          
          <div style={styles.credentialsBox}>
            <h4>Demo Credentials:</h4>
            <div><strong>Super Admin:</strong> sadminuser / sadminuser</div>
            <div><strong>Admin User:</strong> adminuser / adminuser</div>
            <div><strong>Regular User:</strong> user / user</div>
          </div>

          {loginError && (
            <div style={{color: '#f44336', marginBottom: '15px', padding: '10px', backgroundColor: '#ffebee', borderRadius: '4px'}}>
              {loginError}
            </div>
          )}

          <input
            style={styles.input}
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && login()}
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && login()}
          />
          <button 
            style={{...styles.button, width: '100%', marginTop: '20px'}}
            onClick={login}
          >
            🔐 Login
          </button>
        </div>
      </div>
    );
  }

  // Super Admin Dashboard
  if (currentUser.role === 'super-admin') {
    const pendingCreateRequests = requests.filter(r => r.type === 'create_org' && r.status === 'pending');
    const allRequests = requests.filter(r => r.type === 'create_org');
    
    return (
      <div>
        <div style={styles.header}>
          <h2>⚡ Super Admin Dashboard</h2>
          <div>
            <span>{currentUser.name} | </span>
            <button style={{...styles.button, backgroundColor: 'transparent', border: '1px solid white'}} onClick={logout}>
              Logout
            </button>
          </div>
        </div>
        
        <div style={styles.container}>
          <div style={styles.card}>
            <h3>📋 Pending Organization Creation Requests</h3>
            {pendingCreateRequests.length === 0 ? (
              <p style={{color: '#666', fontStyle: 'italic'}}>No pending requests</p>
            ) : (
              pendingCreateRequests.map((request) => (
                <div key={request.id} style={styles.requestItem}>
                  <div>
                    <strong>Organization: {request.orgName}</strong><br />
                    <small>Requested by: {request.userName} ({request.userId})</small><br />
                    <small>Requested at: {request.requestedAt}</small>
                  </div>
                  <div>
                    <button 
                      style={styles.approveBtn}
                      onClick={() => approveCreateOrg(request.id)}
                    >
                      ✅ Approve
                    </button>
                    <button 
                      style={styles.rejectBtn}
                      onClick={() => rejectRequest(request.id)}
                    >
                      ❌ Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={styles.card}>
            <h3>📊 All Organization Requests History</h3>
            {allRequests.length === 0 ? (
              <p style={{color: '#666', fontStyle: 'italic'}}>No requests yet</p>
            ) : (
              allRequests.map((request) => (
                <div key={request.id} style={styles.requestItem}>
                  <div>
                    <strong>{request.orgName}</strong> - {request.userName}<br />
                    <small>{request.requestedAt}</small>
                  </div>
                  <div>
                    {getStatusChip(request.status)}
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={styles.card}>
            <h3>🏢 Active Organizations</h3>
            {organizations.length === 0 ? (
              <p style={{color: '#666', fontStyle: 'italic'}}>No organizations created yet</p>
            ) : (
              organizations.map((org) => (
                <div key={org.id} style={styles.orgBox}>
                  <strong>{org.name}</strong> (ID: {org.id})<br />
                  <small>Created: {org.createdAt}</small>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // Regular User Dashboard
  const userOrgs = getUserOrganizations();
  const userRequests = getUserRequests();
  const isAdmin = userOrgs.some(org => org.userRole === 'admin');
  const pendingJoinRequests = requests.filter(r => 
    r.type === 'join_org' && 
    r.status === 'pending' && 
    userOrgs.some(org => org.id === r.orgId && org.userRole === 'admin')
  );

  return (
    <div>
      <div style={styles.header}>
        <h2>🏢 User Dashboard</h2>
        <div>
          <span>{currentUser.name} | </span>
          <button style={{...styles.button, backgroundColor: 'transparent', border: '1px solid white'}} onClick={logout}>
            Logout
          </button>
        </div>
      </div>
      
      <div style={styles.container}>
        {/* My Requests Status */}
        <div style={styles.card}>
          <h3>📨 My Requests Status</h3>
          {userRequests.length === 0 ? (
            <p style={{color: '#666', fontStyle: 'italic'}}>No requests submitted yet</p>
          ) : (
            userRequests.map((request) => (
              <div key={request.id} style={styles.requestItem}>
                <div>
                  <strong>
                    {request.type === 'create_org' ? `Create Org: ${request.orgName}` : `Join Org: ${request.orgName}`}
                  </strong><br />
                  <small>Requested: {request.requestedAt}</small>
                  {request.approvedAt && <><br /><small>Approved: {request.approvedAt}</small></>}
                  {request.rejectedAt && <><br /><small>Rejected: {request.rejectedAt}</small></>}
                </div>
                <div>
                  {getStatusChip(request.status)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* User Organizations */}
        {userOrgs.length > 0 && (
          <div style={styles.card}>
            <h3>🏛️ Your Organizations</h3>
            {userOrgs.map((org) => (
              <div key={org.id} style={styles.orgBox}>
                <h4>
                  {org.userRole === 'admin' ? 
                    `🎯 Welcome to admin page of ${org.name}` : 
                    `👋 Welcome to user page of ${org.name}`
                  }
                </h4>
                <span style={org.userRole === 'admin' ? styles.adminChip : styles.chip}>
                  {org.userRole === 'admin' ? '👑 Admin' : '👤 User'}
                </span>
                <br />
                <small>Organization ID: {org.id}</small>
              </div>
            ))}
          </div>
        )}

        {/* Admin Panel for Join Requests */}
        {isAdmin && (
          <div style={styles.card}>
            <h3>👑 Admin Panel - Join Requests</h3>
            {pendingJoinRequests.length === 0 ? (
              <p style={{color: '#666', fontStyle: 'italic'}}>No pending join requests</p>
            ) : (
              pendingJoinRequests.map((request) => (
                <div key={request.id} style={styles.requestItem}>
                  <div>
                    <strong>{request.userName} wants to join: {request.orgName}</strong><br />
                    <small>User ID: {request.userId}</small><br />
                    <small>Requested: {request.requestedAt}</small>
                  </div>
                  <div>
                    <button 
                      style={styles.approveBtn}
                      onClick={() => approveJoinOrg(request.id)}
                    >
                      ✅ Approve
                    </button>
                    <button 
                      style={styles.rejectBtn}
                      onClick={() => rejectRequest(request.id)}
                    >
                      ❌ Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div style={styles.card}>
          <h3>⚡ Actions</h3>
          <button 
            style={styles.button}
            onClick={() => setShowCreateOrgDialog(true)}
          >
            🏗️ Create Organization
          </button>
          <button 
            style={styles.buttonSecondary}
            onClick={() => setShowJoinOrgDialog(true)}
          >
            🤝 Join Organization
          </button>
        </div>

        {/* Show available orgs for joining */}
        {organizations.length > 0 && (
          <div style={styles.card}>
            <h3>📖 Available Organizations to Join</h3>
            {organizations.map(org => (
              <div key={org.id} style={{padding: '10px', border: '1px solid #eee', margin: '5px 0', borderRadius: '4px'}}>
                <strong>{org.name}</strong> - ID: <code>{org.id}</code><br />
                <small>Created: {org.createdAt}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Org Dialog */}
      {showCreateOrgDialog && (
        <div style={styles.modal} onClick={() => setShowCreateOrgDialog(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3>🏗️ Create Organization</h3>
            <p>This will send a request to Super Admin for approval</p>
            <input
              style={styles.input}
              placeholder="Organization Name"
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
            />
            <div style={{textAlign: 'right', marginTop: '20px'}}>
              <button 
                style={styles.buttonSecondary}
                onClick={() => setShowCreateOrgDialog(false)}
              >
                Cancel
              </button>
              <button 
                style={styles.button}
                onClick={createOrgRequest}
              >
                Request Creation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Join Org Dialog */}
      {showJoinOrgDialog && (
        <div style={styles.modal} onClick={() => setShowJoinOrgDialog(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3>🤝 Join Organization</h3>
            <p>Copy the Organization ID from the "Available Organizations" section below</p>
            <input
              style={styles.input}
              placeholder="Organization ID (e.g., org1234567890)"
              value={joinOrgId}
              onChange={(e) => setJoinOrgId(e.target.value)}
            />
            <div style={{textAlign: 'right', marginTop: '20px'}}>
              <button 
                style={styles.buttonSecondary}
                onClick={() => setShowJoinOrgDialog(false)}
              >
                Cancel
              </button>
              <button 
                style={styles.button}
                onClick={joinOrgRequest}
              >
                Request to Join
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;