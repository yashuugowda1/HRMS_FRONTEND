import { useState, useEffect } from 'react'
import './index.css'

// Icons
const Icons = {
    Users: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    ),
    Calendar: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">

            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    ),
    DollarSign: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
    ),
    Plus: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
    ),
    Briefcase: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
    ),
    Clock: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
    ),
    BarChart: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="20" x2="12" y2="10" />
            <line x1="18" y1="20" x2="18" y2="4" />
            <line x1="6" y1="20" x2="6" y2="16" />
        </svg>
    ),
    Folder: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
    ),
    Settings: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
    ),
    User: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </svg>
    )
}

// API Base URL
const API_URL = 'http://localhost:8080/api'

// App Component
function App() {
    const [activeTab, setActiveTab] = useState('dashboard')
    const [employees, setEmployees] = useState([])
    const [leaves, setLeaves] = useState([])
    const [payslips, setPayslips] = useState([])
    const [meetings, setMeetings] = useState([])
    const [efforts, setEfforts] = useState([])
    const [projectUpdates, setProjectUpdates] = useState([])
    const [orgUnits, setOrgUnits] = useState([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(null)
    const [formData, setFormData] = useState({})
    const [selectedEmployee, setSelectedEmployee] = useState(null)
    const [isEditingProfile, setIsEditingProfile] = useState(false)

    // Fetch all data from backend
    useEffect(() => {
        fetchAllData()
    }, [])

    const fetchAllData = async () => {
        setLoading(true)
        try {
            const [empRes, leaveRes, payslipRes, meetingRes, effortRes, projectRes, orgUnitRes] = await Promise.allSettled([
                fetch(`${API_URL}/employees`),
                fetch(`${API_URL}/leaves`),
                fetch(`${API_URL}/payslips`),
                fetch(`${API_URL}/meetings`),
                fetch(`${API_URL}/efforts`),
                fetch(`${API_URL}/project-updates`),
                fetch(`${API_URL}/org-units`)
            ])

            if (empRes.status === 'fulfilled') {
                const data = await empRes.value.json()
                setEmployees(Array.isArray(data) ? data : [])
            }
            if (leaveRes.status === 'fulfilled') {
                const data = await leaveRes.value.json()
                setLeaves(Array.isArray(data) ? data : [])
            }
            if (payslipRes.status === 'fulfilled') {
                const data = await payslipRes.value.json()
                setPayslips(Array.isArray(data) ? data : [])
            }
            if (meetingRes.status === 'fulfilled') {
                const data = await meetingRes.value.json()
                setMeetings(Array.isArray(data) ? data : [])
            }
            if (effortRes.status === 'fulfilled') {
                const data = await effortRes.value.json()
                setEfforts(Array.isArray(data) ? data : [])
            }
            if (projectRes.status === 'fulfilled') {
                const data = await projectRes.value.json()
                setProjectUpdates(Array.isArray(data) ? data : [])
            }
            if (orgUnitRes.status === 'fulfilled') {
                const data = await orgUnitRes.value.json()
                setOrgUnits(Array.isArray(data) ? data : [])
            }
        } catch (err) {
            console.log('Using demo data')
        }
        setLoading(false)
    }

    // Demo data when API is not available
    useEffect(() => {
        if (!loading && employees.length === 0) {
            setEmployees([
                { employeeId: 1, name: 'John Doe', email: 'john@company.com', phone: '9876543210', role: 'Software Engineer', dateOfJoining: '2023-01-15', employmentStatus: 'Active' },
                { employeeId: 2, name: 'Jane Smith', email: 'jane@company.com', phone: '9876543211', role: 'Product Manager', dateOfJoining: '2022-06-01', employmentStatus: 'Active' },
                { employeeId: 3, name: 'Mike Johnson', email: 'mike@company.com', phone: '9876543212', role: 'Designer', dateOfJoining: '2023-03-20', employmentStatus: 'On Leave' },
                { employeeId: 4, name: 'Sarah Wilson', email: 'sarah@company.com', phone: '9876543213', role: 'QA Engineer', dateOfJoining: '2022-11-10', employmentStatus: 'Active' },
                { employeeId: 5, name: 'Tom Brown', email: 'tom@company.com', phone: '9876543214', role: 'DevOps Engineer', dateOfJoining: '2023-07-01', employmentStatus: 'Active' },
            ])
            setLeaves([
                { leaveId: 1, employee: { name: 'John Doe' }, leaveType: 'Casual Leave', startDate: '2024-02-15', endDate: '2024-02-16', reason: 'Family function', status: 'Pending', appliedDate: '2024-02-10' },
                { leaveId: 2, employee: { name: 'Jane Smith' }, leaveType: 'Sick Leave', startDate: '2024-02-12', endDate: '2024-02-12', reason: 'Medical appointment', status: 'Approved', appliedDate: '2024-02-11' },
                { leaveId: 3, employee: { name: 'Mike Johnson' }, leaveType: 'Annual Leave', startDate: '2024-02-20', endDate: '2024-02-24', reason: 'Vacation', status: 'Pending', appliedDate: '2024-02-08' },
            ])
            setPayslips([
                { payslipId: 1, employee: { name: 'John Doe' }, month: 'January 2024', basicSalary: 50000, deductions: 5000, netSalary: 45000, generatedDate: '2024-02-01' },
                { payslipId: 2, employee: { name: 'Jane Smith' }, month: 'January 2024', basicSalary: 65000, deductions: 8000, netSalary: 57000, generatedDate: '2024-02-01' },
            ])
            setMeetings([
                { meetingId: 1, meetingTitle: 'Sprint Planning', meetingDate: '2024-02-12', startTime: '10:00', endTime: '11:00', meetingLink: 'https://meet.google.com/abc' },
                { meetingId: 2, meetingTitle: 'Team Standup', meetingDate: '2024-02-12', startTime: '09:30', endTime: '10:00', meetingLink: 'https://meet.google.com/def' },
                { meetingId: 3, meetingTitle: 'Product Review', meetingDate: '2024-02-13', startTime: '14:00', endTime: '15:00', meetingLink: 'https://meet.google.com/ghi' },
            ])
            setEfforts([
                { effortId: 1, employee: { name: 'John Doe' }, workDate: '2024-02-11', hoursWorked: 8, taskDescription: 'Bug fixes in login module' },
                { effortId: 2, employee: { name: 'Jane Smith' }, workDate: '2024-02-11', hoursWorked: 7, taskDescription: 'User story documentation' },
                { effortId: 3, employee: { name: 'Mike Johnson' }, workDate: '2024-02-11', hoursWorked: 6, taskDescription: 'UI design for dashboard' },
            ])
            setProjectUpdates([
                { updateId: 1, employee: { name: 'John Doe' }, updateDate: '2024-02-11', workMode: 'Office', statusMessage: 'Completed login feature', progressPercentage: 100 },
                { updateId: 2, employee: { name: 'Jane Smith' }, updateDate: '2024-02-11', workMode: 'Remote', statusMessage: 'Working on user stories', progressPercentage: 75 },
            ])
            setOrgUnits([
                { orgUnitId: 1, deptId: 1, deptName: 'Engineering', unitType: 'DEPARTMENT', description: 'Software Development Team', status: 'Active' },
                { orgUnitId: 2, deptId: 2, deptName: 'Product', unitType: 'DEPARTMENT', description: 'Product Management Team', status: 'Active' },
                { orgUnitId: 3, deptId: 3, deptName: 'HRMS Project', unitType: 'PROJECT', description: 'HR Management System', status: 'Active' },
            ])
        }
    }, [loading, employees.length])

    const handleApproveLeave = (id) => {
        setLeaves(leaves.map(l => l.leaveId === id ? { ...l, status: 'Approved' } : l))
    }

    const handleRejectLeave = (id) => {
        setLeaves(leaves.map(l => l.leaveId === id ? { ...l, status: 'Rejected' } : l))
    }

    const handleDelete = (type, id) => {
        if (confirm('Are you sure you want to delete this record?')) {
            switch (type) {
                case 'employee': setEmployees(employees.filter(e => e.employeeId !== id)); break
                case 'leave': setLeaves(leaves.filter(l => l.leaveId !== id)); break
                case 'payslip': setPayslips(payslips.filter(p => p.payslipId !== id)); break
                case 'meeting': setMeetings(meetings.filter(m => m.meetingId !== id)); break
                case 'effort': setEfforts(efforts.filter(e => e.effortId !== id)); break
                case 'project': setProjectUpdates(projectUpdates.filter(p => p.updateId !== id)); break
                case 'orgunit': setOrgUnits(orgUnits.filter(o => o.orgUnitId !== id)); break
            }
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const newItem = { ...formData, [`${activeTab.slice(0, -1)}Id`]: Date.now() }

        switch (activeTab) {
            case 'employees': setEmployees([...employees, { ...newItem, employmentStatus: 'Active' }]); break
            case 'leaves': setLeaves([...leaves, { ...newItem, status: 'Pending', appliedDate: new Date().toISOString().split('T')[0] }]); break
            case 'payslips': setPayslips([...payslips, newItem]); break
            case 'meetings': setMeetings([...meetings, newItem]); break
            case 'efforts': setEfforts([...efforts, newItem]); break
            case 'projects': setProjectUpdates([...projectUpdates, newItem]); break
            case 'orgunits': setOrgUnits([...orgUnits, newItem]); break
        }
        setShowModal(null)
        setFormData({})
    }

    const tabs = [
        { id: 'dashboard', label: 'Dashboard', icon: Icons.BarChart },
        { id: 'employees', label: 'Employees', icon: Icons.Users },
        { id: 'leaves', label: 'Leaves', icon: Icons.Calendar },
        { id: 'payslips', label: 'Payslips', icon: Icons.DollarSign },
        { id: 'meetings', label: 'Meetings', icon: Icons.Folder },
        { id: 'efforts', label: 'Efforts', icon: Icons.Clock },
        { id: 'projects', label: 'Projects', icon: Icons.Briefcase },
        { id: 'orgunits', label: 'Org Units', icon: Icons.Settings },
        { id: 'profile', label: 'Profile', icon: Icons.User },
    ]

    return (
        <div className="app">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="sidebar-logo">HRMS</div>
                    <div className="sidebar-subtitle">Management System</div>
                </div>
                <nav>
                    <ul className="sidebar-nav">
                        {tabs.map(tab => (
                            <li key={tab.id}>
                                <a
                                    href="#"
                                    className={activeTab === tab.id ? 'active' : ''}
                                    onClick={(e) => { e.preventDefault(); setActiveTab(tab.id) }}
                                >
                                    <span className="icon">{tab.icon()}</span>
                                    {tab.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                {/* Dashboard */}
                {activeTab === 'dashboard' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Dashboard</h1>
                            <p className="page-subtitle">Overview of your HRMS data</p>
                        </div>

                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-label">Total Employees</div>
                                <div className="stat-value">{employees.length}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-label">Pending Leaves</div>
                                <div className="stat-value">{leaves.filter(l => l.status === 'Pending').length}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-label">Total Payslips</div>
                                <div className="stat-value">{payslips.length}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-label">Upcoming Meetings</div>
                                <div className="stat-value">{meetings.length}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-label">Active Projects</div>
                                <div className="stat-value">{orgUnits.filter(o => o.unitType === 'PROJECT').length}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-label">Departments</div>
                                <div className="stat-value">{orgUnits.filter(o => o.unitType === 'DEPARTMENT').length}</div>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div className="card">
                                <div className="card-header">
                                    <h3 className="card-title">Recent Employees</h3>
                                    <button className="btn btn-primary btn-sm" onClick={() => setActiveTab('employees')}>View All</button>
                                </div>
                                <div className="table-container">
                                    <table className="table">
                                        <thead><tr><th>Name</th><th>Role</th><th>Status</th></tr></thead>
                                        <tbody>
                                            {employees.slice(0, 5).map(emp => (
                                                <tr key={emp.employeeId}>
                                                    <td>{emp.name}</td>
                                                    <td>{emp.role}</td>
                                                    <td><span className={`badge ${emp.employmentStatus === 'Active' ? 'badge-success' : 'badge-warning'}`}>{emp.employmentStatus}</span></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="card">
                                <div className="card-header">
                                    <h3 className="card-title">Pending Leave Requests</h3>
                                    <button className="btn btn-primary btn-sm" onClick={() => setActiveTab('leaves')}>View All</button>
                                </div>
                                <div className="table-container">
                                    <table className="table">
                                        <thead><tr><th>Employee</th><th>Type</th><th>Days</th></tr></thead>
                                        <tbody>
                                            {leaves.filter(l => l.status === 'Pending').slice(0, 5).map(leave => (
                                                <tr key={leave.leaveId}>
                                                    <td>{leave.employee?.name}</td>
                                                    <td>{leave.leaveType}</td>
                                                    <td>{Math.ceil((new Date(leave.endDate) - new Date(leave.startDate)) / (1000 * 60 * 60 * 24)) + 1}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {/* Employees */}
                {activeTab === 'employees' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Employees</h1>
                            <p className="page-subtitle">Manage all employees</p>
                        </div>
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">All Employees ({employees.length})</h3>
                                <button className="btn btn-primary" onClick={() => setShowModal('employee')}>
                                    <Icons.Plus /> Add Employee
                                </button>
                            </div>
                            <div className="table-container">
                                <table className="table">
                                    <thead>
                                        <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Joining</th><th>Status</th><th>Actions</th></tr>
                                    </thead>
                                    <tbody>
                                        {employees.map(emp => (
                                            <tr key={emp.employeeId}>
                                                <td>EMP{emp.employeeId}</td>
                                                <td>{emp.name}</td>
                                                <td>{emp.email}</td>
                                                <td>{emp.phone}</td>
                                                <td>{emp.role}</td>
                                                <td>{emp.dateOfJoining}</td>
                                                <td><span className={`badge ${emp.employmentStatus === 'Active' ? 'badge-success' : 'badge-warning'}`}>{emp.employmentStatus}</span></td>
                                                <td><button className="action-btn action-btn-delete" onClick={() => handleDelete('employee', emp.employeeId)}>Delete</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

                {/* Leaves */}
                {activeTab === 'leaves' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Leave Management</h1>
                            <p className="page-subtitle">Track and manage employee leave requests</p>
                        </div>
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">All Leave Requests ({leaves.length})</h3>
                                <button className="btn btn-primary" onClick={() => setShowModal('leave')}>
                                    <Icons.Plus /> Apply Leave
                                </button>
                            </div>
                            <div className="table-container">
                                <table className="table">
                                    <thead><tr><th>Employee</th><th>Type</th><th>Dates</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {leaves.map(leave => (
                                            <tr key={leave.leaveId}>
                                                <td>{leave.employee?.name}</td>
                                                <td>{leave.leaveType}</td>
                                                <td>{leave.startDate} to {leave.endDate}</td>
                                                <td>{leave.reason}</td>
                                                <td><span className={`badge ${leave.status === 'Approved' ? 'badge-success' : leave.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}`}>{leave.status}</span></td>
                                                <td>
                                                    {leave.status === 'Pending' && (
                                                        <div className="actions">
                                                            <button className="action-btn action-btn-view" onClick={() => handleApproveLeave(leave.leaveId)}>Approve</button>
                                                            <button className="action-btn action-btn-delete" onClick={() => handleRejectLeave(leave.leaveId)}>Reject</button>
                                                        </div>
                                                    )}
                                                    <button className="action-btn action-btn-delete" onClick={() => handleDelete('leave', leave.leaveId)}>Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

                {/* Payslips */}
                {activeTab === 'payslips' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Payslips</h1>
                            <p className="page-subtitle">Manage employee salary slips</p>
                        </div>
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">All Payslips ({payslips.length})</h3>
                                <button className="btn btn-primary" onClick={() => setShowModal('payslip')}>
                                    <Icons.Plus /> Generate Payslip
                                </button>
                            </div>
                            <div className="table-container">
                                <table className="table">
                                    <thead><tr><th>Employee</th><th>Month</th><th>Basic</th><th>Deductions</th><th>Net Salary</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {payslips.map(p => (
                                            <tr key={p.payslipId}>
                                                <td>{p.employee?.name}</td>
                                                <td>{p.month}</td>
                                                <td>₹{p.basicSalary?.toLocaleString()}</td>
                                                <td>₹{p.deductions?.toLocaleString()}</td>
                                                <td><strong>₹{p.netSalary?.toLocaleString()}</strong></td>
                                                <td><button className="action-btn action-btn-delete" onClick={() => handleDelete('payslip', p.payslipId)}>Delete</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

                {/* Meetings */}
                {activeTab === 'meetings' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Meetings</h1>
                            <p className="page-subtitle">Schedule and manage meetings</p>
                        </div>
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">All Meetings ({meetings.length})</h3>
                                <button className="btn btn-primary" onClick={() => setShowModal('meeting')}>
                                    <Icons.Plus /> Schedule Meeting
                                </button>
                            </div>
                            <div className="table-container">
                                <table className="table">
                                    <thead><tr><th>Title</th><th>Date</th><th>Time</th><th>Meeting Link</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {meetings.map(m => (
                                            <tr key={m.meetingId}>
                                                <td>{m.meetingTitle}</td>
                                                <td>{m.meetingDate}</td>
                                                <td>{m.startTime} - {m.endTime}</td>
                                                <td><a href={m.meetingLink} target="_blank" rel="noreferrer" style={{ color: '#2563eb' }}>Join Link</a></td>
                                                <td><button className="action-btn action-btn-delete" onClick={() => handleDelete('meeting', m.meetingId)}>Delete</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

                {/* Efforts */}
                {activeTab === 'efforts' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Efforts Tracking</h1>
                            <p className="page-subtitle">Track employee work hours and tasks</p>
                        </div>
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">All Effort Records ({efforts.length})</h3>
                                <button className="btn btn-primary" onClick={() => setShowModal('effort')}>
                                    <Icons.Plus /> Log Effort
                                </button>
                            </div>
                            <div className="table-container">
                                <table className="table">
                                    <thead><tr><th>Employee</th><th>Date</th><th>Hours</th><th>Task Description</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {efforts.map(e => (
                                            <tr key={e.effortId}>
                                                <td>{e.employee?.name}</td>
                                                <td>{e.workDate}</td>
                                                <td>{e.hoursWorked} hrs</td>
                                                <td>{e.taskDescription}</td>
                                                <td><button className="action-btn action-btn-delete" onClick={() => handleDelete('effort', e.effortId)}>Delete</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

                {/* Projects */}
                {activeTab === 'projects' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Project Updates</h1>
                            <p className="page-subtitle">Track project progress and status</p>
                        </div>
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">All Project Updates ({projectUpdates.length})</h3>
                                <button className="btn btn-primary" onClick={() => setShowModal('project')}>
                                    <Icons.Plus /> Add Update
                                </button>
                            </div>
                            <div className="table-container">
                                <table className="table">
                                    <thead><tr><th>Employee</th><th>Date</th><th>Work Mode</th><th>Status</th><th>Progress</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {projectUpdates.map(p => (
                                            <tr key={p.updateId}>
                                                <td>{p.employee?.name}</td>
                                                <td>{p.updateDate}</td>
                                                <td>{p.workMode}</td>
                                                <td>{p.statusMessage}</td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        <div style={{ width: '100px', height: '8px', background: '#e2e8f0', borderRadius: '4px' }}>
                                                            <div style={{ width: `${p.progressPercentage}%`, height: '100%', background: '#2563eb', borderRadius: '4px' }}></div>
                                                        </div>
                                                        <span>{p.progressPercentage}%</span>
                                                    </div>
                                                </td>
                                                <td><button className="action-btn action-btn-delete" onClick={() => handleDelete('project', p.updateId)}>Delete</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

                {/* Org Units */}
                {activeTab === 'orgunits' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Organization Units</h1>
                            <p className="page-subtitle">Manage departments and projects</p>
                        </div>
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">All Org Units ({orgUnits.length})</h3>
                                <button className="btn btn-primary" onClick={() => setShowModal('orgunit')}>
                                    <Icons.Plus /> Add Org Unit
                                </button>
                            </div>
                            <div className="table-container">
                                <table className="table">
                                    <thead><tr><th>Dept ID</th><th>Name</th><th>Type</th><th>Description</th><th>Status</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {orgUnits.map(o => (
                                            <tr key={o.orgUnitId}>
                                                <td>{o.deptId}</td>
                                                <td>{o.deptName}</td>
                                                <td><span className="badge badge-info">{o.unitType}</span></td>
                                                <td>{o.description}</td>
                                                <td><span className="badge badge-success">{o.status}</span></td>
                                                <td><button className="action-btn action-btn-delete" onClick={() => handleDelete('orgunit', o.orgUnitId)}>Delete</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}

                {/* Profile */}
                {activeTab === 'profile' && (
                    <>
                        <div className="page-header">
                            <h1 className="page-title">Profile Management</h1>
                            <p className="page-subtitle">View and manage employee profiles</p>
                        </div>

                        {/* HR View - Select Employee */}
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">Select Employee to Manage Profile</h3>
                            </div>
                            <div className="form-group">
                                <select
                                    className="form-input"
                                    value={selectedEmployee?.employeeId || ''}
                                    onChange={(e) => {
                                        const emp = employees.find(emp => emp.employeeId === parseInt(e.target.value))
                                        setSelectedEmployee(emp)
                                        setIsEditingProfile(true)
                                    }}
                                >
                                    <option value="">-- Select Employee --</option>
                                    {employees.map(emp => (
                                        <option key={emp.employeeId} value={emp.employeeId}>{emp.name} ({emp.role})</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Employee Profile Display/Edit */}
                        {selectedEmployee && (
                            <div className="card">
                                <div className="card-header">
                                    <h3 className="card-title">Employee Profile: {selectedEmployee.name}</h3>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setIsEditingProfile(!isEditingProfile)}
                                    >
                                        {isEditingProfile ? 'Cancel Editing' : 'Edit Profile'}
                                    </button>
                                </div>

                                {isEditingProfile ? (
                                    <form onSubmit={(e) => {
                                        e.preventDefault()
                                        setEmployees(employees.map(emp =>
                                            emp.employeeId === selectedEmployee.employeeId
                                                ? { ...selectedEmployee, ...formData }
                                                : emp
                                        ))
                                        setSelectedEmployee({ ...selectedEmployee, ...formData })
                                        setIsEditingProfile(false)
                                        alert('Profile updated successfully!')
                                    }}>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Full Name</label>
                                                <input
                                                    type="text"
                                                    className="form-input"
                                                    value={formData.name || selectedEmployee.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Email</label>
                                                <input
                                                    type="email"
                                                    className="form-input"
                                                    value={formData.email || selectedEmployee.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Phone</label>
                                                <input
                                                    type="tel"
                                                    className="form-input"
                                                    value={formData.phone || selectedEmployee.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Role</label>
                                                <input
                                                    type="text"
                                                    className="form-input"
                                                    value={formData.role || selectedEmployee.role}
                                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Date of Joining</label>
                                                <input
                                                    type="date"
                                                    className="form-input"
                                                    value={formData.dateOfJoining || selectedEmployee.dateOfJoining}
                                                    onChange={(e) => setFormData({ ...formData, dateOfJoining: e.target.value })}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Employment Status</label>
                                                <select
                                                    className="form-input"
                                                    value={formData.employmentStatus || selectedEmployee.employmentStatus}
                                                    onChange={(e) => setFormData({ ...formData, employmentStatus: e.target.value })}
                                                >
                                                    <option value="Active">Active</option>
                                                    <option value="On Leave">On Leave</option>
                                                    <option value="Inactive">Inactive</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div style={{ marginTop: '20px' }}>
                                            <button type="submit" className="btn btn-primary">Save Changes</button>
                                        </div>
                                    </form>
                                ) : (
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                        <div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Full Name</label>
                                                <p style={{ marginTop: '4px', fontSize: '1rem' }}>{selectedEmployee.name}</p>
                                            </div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Email</label>
                                                <p style={{ marginTop: '4px', fontSize: '1rem' }}>{selectedEmployee.email}</p>
                                            </div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Phone</label>
                                                <p style={{ marginTop: '4px', fontSize: '1rem' }}>{selectedEmployee.phone}</p>
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Role</label>
                                                <p style={{ marginTop: '4px', fontSize: '1rem' }}>{selectedEmployee.role}</p>
                                            </div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Date of Joining</label>
                                                <p style={{ marginTop: '4px', fontSize: '1rem' }}>{selectedEmployee.dateOfJoining}</p>
                                            </div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Employment Status</label>
                                                <p style={{ marginTop: '4px' }}><span className={`badge ${selectedEmployee.employmentStatus === 'Active' ? 'badge-success' : 'badge-warning'}`}>{selectedEmployee.employmentStatus}</span></p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Employee View (Demo - shows first employee as current user) */}
                        {!selectedEmployee && (
                            <div className="card">
                                <div className="card-header">
                                    <h3 className="card-title">Your Profile</h3>
                                </div>
                                <div style={{ textAlign: 'center', padding: '40px' }}>
                                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#2563eb', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 20px' }}>
                                        {employees[0]?.name?.charAt(0) || 'U'}
                                    </div>
                                    <h3 style={{ marginBottom: '8px' }}>{employees[0]?.name || 'User Name'}</h3>
                                    <p style={{ color: '#64748b', marginBottom: '20px' }}>{employees[0]?.role || 'Employee Role'}</p>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', textAlign: 'left', marginTop: '30px' }}>
                                        <div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Email</label>
                                                <p style={{ marginTop: '4px' }}>{employees[0]?.email || 'user@company.com'}</p>
                                            </div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Phone</label>
                                                <p style={{ marginTop: '4px' }}>{employees[0]?.phone || 'Not provided'}</p>
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Date of Joining</label>
                                                <p style={{ marginTop: '4px' }}>{employees[0]?.dateOfJoining || 'Not provided'}</p>
                                            </div>
                                            <div style={{ marginBottom: '16px' }}>
                                                <label style={{ fontWeight: '600', color: '#64748b', fontSize: '0.85rem' }}>Employee ID</label>
                                                <p style={{ marginTop: '4px' }}>EMP{employees[0]?.employeeId || '000'}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ marginTop: '30px', padding: '20px', background: '#f8fafc', borderRadius: '8px' }}>
                                        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                                            <strong>Note:</strong> Contact HR to update your profile details.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </main>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">
                                {showModal === 'employee' && 'Add New Employee'}
                                {showModal === 'leave' && 'Apply for Leave'}
                                {showModal === 'payslip' && 'Generate Payslip'}
                                {showModal === 'meeting' && 'Schedule Meeting'}
                                {showModal === 'effort' && 'Log Effort'}
                                {showModal === 'project' && 'Add Project Update'}
                                {showModal === 'orgunit' && 'Add Organization Unit'}
                            </h3>
                            <button className="modal-close" onClick={() => setShowModal(null)}>&times;</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                {showModal === 'employee' && (
                                    <>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Full Name</label>
                                                <input type="text" className="form-input" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Email</label>
                                                <input type="email" className="form-input" value={formData.email || ''} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Phone</label>
                                                <input type="tel" className="form-input" value={formData.phone || ''} onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Role</label>
                                                <input type="text" className="form-input" value={formData.role || ''} onChange={e => setFormData({ ...formData, role: e.target.value })} placeholder="e.g., Software Engineer" required />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Date of Joining</label>
                                            <input type="date" className="form-input" value={formData.dateOfJoining || ''} onChange={e => setFormData({ ...formData, dateOfJoining: e.target.value })} />
                                        </div>
                                    </>
                                )}
                                {showModal === 'leave' && (
                                    <>
                                        <div className="form-group">
                                            <label className="form-label">Leave Type</label>
                                            <select className="form-input" value={formData.leaveType || ''} onChange={e => setFormData({ ...formData, leaveType: e.target.value })} required>
                                                <option value="">Select Type</option>
                                                <option value="Casual Leave">Casual Leave</option>
                                                <option value="Sick Leave">Sick Leave</option>
                                                <option value="Annual Leave">Annual Leave</option>
                                                <option value="Emergency Leave">Emergency Leave</option>
                                            </select>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Start Date</label>
                                                <input type="date" className="form-input" value={formData.startDate || ''} onChange={e => setFormData({ ...formData, startDate: e.target.value })} required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">End Date</label>
                                                <input type="date" className="form-input" value={formData.endDate || ''} onChange={e => setFormData({ ...formData, endDate: e.target.value })} required />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Reason</label>
                                            <textarea className="form-input" rows="3" value={formData.reason || ''} onChange={e => setFormData({ ...formData, reason: e.target.value })} required />
                                        </div>
                                    </>
                                )}
                                {showModal === 'payslip' && (
                                    <>
                                        <div className="form-group">
                                            <label className="form-label">Employee</label>
                                            <select className="form-input" value={formData.employeeId || ''} onChange={e => setFormData({ ...formData, employeeId: e.target.value })} required>
                                                <option value="">Select Employee</option>
                                                {employees.map(e => <option key={e.employeeId} value={e.employeeId}>{e.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Month</label>
                                            <input type="text" className="form-input" value={formData.month || ''} onChange={e => setFormData({ ...formData, month: e.target.value })} placeholder="e.g., February 2024" required />
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Basic Salary</label>
                                                <input type="number" className="form-input" value={formData.basicSalary || ''} onChange={e => setFormData({ ...formData, basicSalary: parseFloat(e.target.value) })} required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Deductions</label>
                                                <input type="number" className="form-input" value={formData.deductions || ''} onChange={e => setFormData({ ...formData, deductions: parseFloat(e.target.value) })} required />
                                            </div>
                                        </div>
                                    </>
                                )}
                                {showModal === 'meeting' && (
                                    <>
                                        <div className="form-group">
                                            <label className="form-label">Meeting Title</label>
                                            <input type="text" className="form-input" value={formData.meetingTitle || ''} onChange={e => setFormData({ ...formData, meetingTitle: e.target.value })} required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Date</label>
                                            <input type="date" className="form-input" value={formData.meetingDate || ''} onChange={e => setFormData({ ...formData, meetingDate: e.target.value })} required />
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Start Time</label>
                                                <input type="time" className="form-input" value={formData.startTime || ''} onChange={e => setFormData({ ...formData, startTime: e.target.value })} required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">End Time</label>
                                                <input type="time" className="form-input" value={formData.endTime || ''} onChange={e => setFormData({ ...formData, endTime: e.target.value })} required />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Meeting Link</label>
                                            <input type="url" className="form-input" value={formData.meetingLink || ''} onChange={e => setFormData({ ...formData, meetingLink: e.target.value })} />
                                        </div>
                                    </>
                                )}
                                {showModal === 'effort' && (
                                    <>
                                        <div className="form-group">
                                            <label className="form-label">Employee</label>
                                            <select className="form-input" value={formData.employeeId || ''} onChange={e => setFormData({ ...formData, employeeId: e.target.value })} required>
                                                <option value="">Select Employee</option>
                                                {employees.map(e => <option key={e.employeeId} value={e.employeeId}>{e.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Date</label>
                                                <input type="date" className="form-input" value={formData.workDate || ''} onChange={e => setFormData({ ...formData, workDate: e.target.value })} required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Hours Worked</label>
                                                <input type="number" className="form-input" value={formData.hoursWorked || ''} onChange={e => setFormData({ ...formData, hoursWorked: parseInt(e.target.value) })} required />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Task Description</label>
                                            <textarea className="form-input" rows="3" value={formData.taskDescription || ''} onChange={e => setFormData({ ...formData, taskDescription: e.target.value })} required />
                                        </div>
                                    </>
                                )}
                                {showModal === 'project' && (
                                    <>
                                        <div className="form-group">
                                            <label className="form-label">Employee</label>
                                            <select className="form-input" value={formData.employeeId || ''} onChange={e => setFormData({ ...formData, employeeId: e.target.value })} required>
                                                <option value="">Select Employee</option>
                                                {employees.map(e => <option key={e.employeeId} value={e.employeeId}>{e.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Date</label>
                                                <input type="date" className="form-input" value={formData.updateDate || ''} onChange={e => setFormData({ ...formData, updateDate: e.target.value })} required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Work Mode</label>
                                                <select className="form-input" value={formData.workMode || ''} onChange={e => setFormData({ ...formData, workMode: e.target.value })} required>
                                                    <option value="">Select Mode</option>
                                                    <option value="Office">Office</option>
                                                    <option value="Remote">Remote</option>
                                                    <option value="Hybrid">Hybrid</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Status Message</label>
                                            <input type="text" className="form-input" value={formData.statusMessage || ''} onChange={e => setFormData({ ...formData, statusMessage: e.target.value })} required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Progress: {formData.progressPercentage || 0}%</label>
                                            <input type="range" className="form-input" min="0" max="100" value={formData.progressPercentage || 0} onChange={e => setFormData({ ...formData, progressPercentage: parseInt(e.target.value) })} />
                                        </div>
                                    </>
                                )}
                                {showModal === 'orgunit' && (
                                    <>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Department ID</label>
                                                <input type="number" className="form-input" value={formData.deptId || ''} onChange={e => setFormData({ ...formData, deptId: parseInt(e.target.value) })} required />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Department Name</label>
                                                <input type="text" className="form-input" value={formData.deptName || ''} onChange={e => setFormData({ ...formData, deptName: e.target.value })} required />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Type</label>
                                            <select className="form-input" value={formData.unitType || ''} onChange={e => setFormData({ ...formData, unitType: e.target.value })} required>
                                                <option value="">Select Type</option>
                                                <option value="DEPARTMENT">Department</option>
                                                <option value="PROJECT">Project</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Description</label>
                                            <textarea className="form-input" rows="3" value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                                        </div>
                                    </>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(null)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default App
