'use client';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#F0FDF4', // Very light mint/green background
      backgroundImage: `
        url('/mandala-left.png'), 
        url('/mandala-right.png'), 
        url('/mosque-silhouette.png')
      `,
      backgroundPosition: 'top left, top right, bottom center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: '300px, 300px, contain',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '20px'
    }}>
      
      <div style={{
        width: '100%',
        maxWidth: '450px',
        textAlign: 'center',
        zIndex: 1
      }}>
        {/* Header Section */}
        <h1 style={{
          fontSize: '42px',
          fontWeight: '700',
          color: '#374151',
          fontFamily: 'serif', // Match the serif style in "Welcome Back"
          marginBottom: '10px'
        }}>
          Welcome Back
        </h1>
        <p style={{
          fontSize: '14px',
          color: '#6B7280',
          marginBottom: '40px',
          lineHeight: '1.5'
        }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
        </p>

        {/* Google Login Button */}
        <button
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#FFFFFF',
            color: '#111827',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            marginBottom: '25px'
          }}
        >
          <img 
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
            alt="Google" 
            style={{ marginRight: '12px', width: '20px' }} 
          />
          Login with Google
        </button>

        {/* Divider */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '25px'
        }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#E5E7EB' }}></div>
          <span style={{ padding: '0 15px', fontSize: '12px', color: '#9CA3AF', fontWeight: '500' }}>
            OR LOGIN WITH EMAIL
          </span>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#E5E7EB' }}></div>
        </div>

        {/* Form Fields */}
        <input
          type="email"
          placeholder="Enter your Email"
          style={{
            width: '100%',
            padding: '16px',
            marginBottom: '15px',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            backgroundColor: '#FFFFFF',
            boxSizing: 'border-box'
          }}
        />

        <input
          type="password"
          placeholder="Enter your Password"
          style={{
            width: '100%',
            padding: '16px',
            marginBottom: '15px',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            backgroundColor: '#FFFFFF',
            boxSizing: 'border-box'
          }}
        />

        {/* Options */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <label style={{ fontSize: '13px', color: '#111827', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input type="checkbox" style={{ accentColor: '#10B981' }} /> Keep Me Logged In
          </label>
          <a href="#" style={{ fontSize: '13px', color: '#059669', fontWeight: '500', textDecoration: 'none' }}>
            Forgot Password?
          </a>
        </div>

        {/* Main Login Button */}
        <button
          onClick={() => router.push("/dashboard")}
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: '#10A345', // The vibrant green from the image
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 4px 6px -1px rgba(16, 163, 69, 0.2)'
          }}
        >
          Log in
        </button>

        {/* Footer Link */}
        <div style={{
          textAlign: 'center',
          marginTop: '40px',
          fontSize: '14px',
          color: '#374151',
          borderTop: '1px solid #E5E7EB',
          paddingTop: '20px'
        }}>
          Don't have an account yet? <a href="/signup" style={{ color: '#10B981', fontWeight: '700', textDecoration: 'none' }}>Sign Up</a>
        </div>
      </div>
    </div>
  );
}