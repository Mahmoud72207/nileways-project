
import "./AuthLayout.css";

function AuthLayout({ children }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        {children}
      </section>
    </main>
  );
}

export default AuthLayout;
