'use client';

import { useRouter } from 'next/navigation';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';

export default function DonationRecord() {
  const router = useRouter();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F8FAFC' }}>
      <Sidebar />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Header />

        <main style={{ padding: '20px', flex: 1 }}>
            <h2
              style={{
                marginTop: 0,
                marginBottom: '16px',
                fontSize: '1.3rem',
                fontWeight: '600',
                color: '#1E293B',
              }}
            >
              Donation Record
            </h2>

            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.8rem', // smaller text so it fits
                tableLayout: 'auto',
              }}
            >
              <thead>
                <tr style={{ backgroundColor: '#229e4f', color: '#ffffff', textAlign: 'left' ,
                 padding: '10px 5px'
                }}>
                  {[
                    'Date',
                    'Donor Name',
                    'Donation Type',
                    'Payment Method',
                    'Reference/Receipt No.',
                    'Amount (PKR)',
                    'Category',
                    'Remarks',
                  ].map((heading) => (
                    <th
                      key={heading}
                      style={{
                        padding: '15px 10px', // reduced padding
                        fontWeight: '600',
                        borderBottom: '1px solid #E2E8F0',
                        whiteSpace: 'nowrap', // 🚀 prevents wrapping
                      }}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {[
                  ['14-Oct-2025', 'Ahmed Khan', 'Cash', 'Hand Payment', '0001', '5,000', 'Zakat', 'Received by Ali'],
                  ['16-Oct-2025', 'Sara Malik', 'Online', 'Bank Transfer', 'TXN-9823', '10,000', 'Masjid Construction', 'Sent via HBL App'],
                  ['20-Oct-2025', 'Bilal Ahmed', 'Cheque', 'Cheque No. 223', 'CH-2223', '20,000', 'Sadqa', 'Cleared on 16'],
                  ['14-Oct-2025', 'Ahmed Khan', 'Cash', 'Hand Payment', '0001', '5,000', 'Masjid Fund', 'Received by Ali'],
                  ['20-Oct-2025', 'Bilal Ahmed', 'Cheque', 'Cheque No. 223', 'CH-2223', '20,000', 'Fira', 'Cleared on 16'],
                  ['16-Oct-2025', 'Sara Malik', 'Online', 'Bank Transfer', 'TXN-9823', '10,000', 'Jummaah Donation', 'Sent via HBL App'],
                ].map((row, i) => (
                  <tr
                    key={i}
                    style={{
                      borderBottom: '1px solid #E2E8F0',
                      backgroundColor: i % 2 === 1 ? '#F8FAFC' : 'white',
                    }}
                  >
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        style={{
                          padding: '15px 10px',
                          color: '#334155',
                          whiteSpace: 'nowrap', // 🚀 prevents wrapping
                          fontWeight: j === 1 || j === 5 ? '500' : '400',
                          textAlign: j === 5 ? 'right' : 'left',
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
        </main>
      </div>
    </div>
  );
}