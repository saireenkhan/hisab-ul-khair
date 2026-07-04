'use client';
import { useRouter } from 'next/navigation';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const router = useRouter();

  const moneyFlowData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Income',
        data: [100000, 200000, 150000, 250000, 180000, 300000, 220000, 280000, 320000, 350000, 370000, 400000],
        backgroundColor: '#00858E',
        borderRadius: 4,
        barPercentage: 0.6,
      },
      {
        label: 'Expense',
        data: [50000, 100000, 80000, 120000, 90000, 150000, 110000, 140000, 160000, 180000, 200000, 220000],
        backgroundColor: '#10a345',
        borderRadius: 4,
        barPercentage: 0.6,
      },
    ],
  };

  return (
    <div className="dashboard-wrapper">
      <Sidebar />
      <div className="dashboard-main">
        <Header />
        <main className="dashboard-content">
          {/* Welcome Section */}
          <div className="welcome-section">
            <p className="welcome-text">Welcome back,</p>
            <h1 className="welcome-name">Nathanirl Poole</h1>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <StatCard title="Total Donations" amount="RS: 55,000" trend="30%" up color="#10a345" path="M0 45 L 20 35 L 40 42 L 60 20 L 80 35 L 100 45 L 120 25" />
            <StatCard title="Monthly Income" amount="RS: 10,000" trend="30%" up={false} color="#EF4444" path="M0 40 L 25 20 L 45 45 L 65 25 L 85 35 L 105 50 L 120 35" />
            <StatCard title="Expenses Summary" amount="RS: 20,000" trend="30%" up color="#10a345" path="M0 45 L 20 35 L 40 42 L 60 20 L 80 35 L 100 45 L 120 25" />
          </div>

          {/* Lower Content Grid */}
          <div className="content-grid">
            {/* Left Column */}
            <div className="left-column">
              {/* Money Flow */}
              <div className="container">
                <div className="section-header">
                  <h3>Money Flow</h3>
                  <div className="legend">
                    <span><span className="legend-dot income" /> Income</span>
                    <span><span className="legend-dot expense" /> Expense</span>
                  </div>
                </div>
                <div className="chart-wrapper">
                  <Bar data={moneyFlowData} options={chartOptions} />
                </div>
              </div>

              {/* Task Manager */}
              <div className="container">
                <h3 className="section-title">Task Manager</h3>
                <div className="table-wrapper">
                  <table className="task-table">
                    <thead>
                      <tr>
                        <th>Total Voters</th>
                        <th>Participation Rate</th>
                        <th>Live Voting Status</th>
                        <th>Masjid Rating</th>
                        <th>Complain</th>
                      </tr>
                    </thead>
                    <tbody>
                      <TaskRow name="Required website design" status="Urgent" sColor="#EF4444" sBg="#FEE2E2" />
                      <TaskRow name="Masjid feedback app" status="Medium" sColor="#4F46E5" sBg="#E0E7FF" />
                      <TaskRow name="Volunteer coordination" status="Low" sColor="#6B7280" sBg="#F3F4F6" />
                      <TaskRow name="Donation portal fix" status="In Progress" sColor="#10a345" sBg="#DCFCE7" />
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="right-column">
              <div className="container">
                <h3>Payments</h3>
                <div className="mock-donut">
                  <div className="donut-text">
                    <span>30,000</span><br />
                    <span>Total Payment</span>
                  </div>
                </div>
                <div className="payment-info">
                  <div><span className="dot income" /> Pending: 22,500</div>
                  <div><span className="dot expense" /> Due: 7,500</div>
                </div>
              </div>

              <div className="container">
                <h3>Overview</h3>
                <div className="overview-wrapper">
                  <div className="mock-radial" />
                  <div className="overview-items">
                    <OverviewItem label="Active" value="22,500" dotColor="#00858E" />
                    <OverviewItem label="Upcoming" value="22,500" dotColor="#10a345" />
                    <OverviewItem label="Close Vote" value="22,500" dotColor="#1E293B" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </main>
      </div>

      <style jsx>{`
        .dashboard-wrapper {
          display: flex;
          min-height: 100vh;
          background-color: #F8FAFC;
        }

        .dashboard-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
        }

        .dashboard-content {
          padding: 30px;
          flex: 1;
        }

        .welcome-section { margin-bottom: 30px; }
        .welcome-text { color: #10a345; font-weight: 500; margin: 0; }
        .welcome-name { font-size: 32px; font-weight: 700; color: #1E293B; margin: 4px 0 0 0; }

        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
          margin-bottom: 30px;
        }

        /* Lower Content Grid */
        .content-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
          align-items: start;
        }

        .left-column, .right-column {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .container {
          background-color: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05);
          border: 1px solid #F1F5F9;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .legend { display: flex; gap: 15px; font-size: 12px; font-weight: 600; }
        .legend-dot.income { color: #00858E; margin-right: 5px; }
        .legend-dot.expense { color: #10a345; margin-right: 5px; }

        .chart-wrapper { height: 280px; }

        .section-title { margin-bottom: 20px; font-size: 18px; font-weight: 700; }

        /* Task Table */
        .table-wrapper { overflow-x: auto; border-radius: 8px; border: 1px solid #F1F5F9; }
        .task-table { width: 100%; border-collapse: collapse; min-width: 600px; }
        .task-table th { background: #10a345; color: white; padding: 15px; text-align: left; font-size: 12px; font-weight: 600; }
        .task-table td { padding: 15px; font-size: 13px; color: #64748B; }

        .badge { padding: 6px 12px; border-radius: 20px; font-size: 11px; font-weight: 600; display: inline-block; }

        /* Payments & Overview */
        .mock-donut {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          border: 15px solid #10a345;
          border-left-color: #00858E;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .donut-text { text-align: center; font-weight: 800; color: #1E293B; font-size: 12px; }
        .payment-info { display: flex; justify-content: space-between; font-size: 12px; border-top: 1px solid #F1F5F9; padding-top: 15px; }
        .dot.income { color: #00858E; margin-right: 4px; }
        .dot.expense { color: #10a345; margin-right: 4px; }

        .overview-wrapper { display: flex; flex-direction: column; align-items: center; gap: 25px; }
        .mock-radial { width: 130px; height: 130px; border-radius: 50%; background: conic-gradient(#00858E 0% 40%, #10a345 40% 70%, #1E293B 70% 100%); mask-image: radial-gradient(circle, transparent 40%, black 41%); -webkit-mask-image: radial-gradient(circle, transparent 40%, black 41%); }
        .overview-items { display: flex; flex-direction: column; gap: 15px; width: 100%; }

        /* Responsive */
        @media (max-width: 1024px) {
          .content-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 767px) {
          .dashboard-content { padding: 15px; }
          .stats-grid { grid-template-columns: 1fr; gap: 15px; }
          .container { padding: 16px; }
          .chart-wrapper { height: 200px; }
          .mock-donut { width: 120px; height: 120px; border-width: 12px; }
          .mock-radial { width: 100px; height: 100px; }
        }
      `}</style>
    </div>
  );
}

/* --- Components --- */

const StatCard = ({ title, amount, trend, up, color, path }) => (
  <div style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #F1F5F9', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
      <span style={{ fontSize: '14px', color: '#64748B', fontWeight: '500' }}>{title}</span>
      <span style={{ fontSize: '12px', color: '#1E293B', fontWeight: 'bold' }}>Jan 24, 2022</span>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
      <div>
        <p style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 8px 0', color: '#1E293B' }}>{amount}</p>
        <p style={{ fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', margin: 0, color }}>
          <span style={{ backgroundColor: up ? '#DCFCE7' : '#FEE2E2', padding: '4px', borderRadius: '4px', fontSize: '10px' }}>{up ? '📈' : '📉'}</span> {trend} than last week
        </p>
      </div>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <svg width="120" height="50" style={{ overflow: 'visible' }}>
          <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="25" r="4" fill="white" stroke={color} strokeWidth="2" />
        </svg>
      </div>
    </div>
  </div>
);

const TaskRow = ({ name, status, sColor, sBg }) => (
  <tr>
    <td style={{ padding: '15px', fontSize: '13px', color: '#64748B' }}>{name}</td>
    <td style={{ padding: '15px' }}><span style={{ backgroundColor: sBg, color: sColor, padding: '6px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' }}>{status}</span></td>
    <td style={{ padding: '15px', fontSize: '13px', color: '#64748B' }}>15/09/2024</td>
    <td style={{ padding: '15px', fontSize: '13px', color: '#64748B' }}>15/09/2024</td>
    <td style={{ padding: '15px' }}><span style={{ backgroundColor: '#DCFCE7', color: '#10a345', padding: '6px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' }}>Pending</span></td>
  </tr>
);

const OverviewItem = ({ label, value, dotColor }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ fontSize: '14px', color: '#64748B' }}><span style={{ color: dotColor, marginRight: '8px' }}>●</span>{label}</span>
    <span style={{ fontWeight: '700', color: '#1E293B' }}>{value}</span>
  </div>
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { grid: { color: '#F1F5F9', borderDash: [5, 5] }, ticks: { color: '#64748B', font: { size: 11 } } },
    x: { grid: { display: false }, ticks: { color: '#64748B', font: { size: 11 } } }
  }
};