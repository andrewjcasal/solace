export default function LoadingSpinner({ message }: { message: string }) {
  return (
    <main
      style={{
        margin: "24px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "400px",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            border: "4px solid #f3f4f6",
            borderTop: "4px solid #3b82f6",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            animation: "spin 1s linear infinite",
            margin: "0 auto",
          }}
        />
        <style>
          {`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
        </style>
        <p style={{ marginTop: "16px", color: "#6b7280" }}>Loading {message}...</p>
      </div>
    </main>
  );
}
