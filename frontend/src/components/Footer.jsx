export default function Footer() {
  return (
    <footer className="footer text-center">
      <div className="container">
        <p className="mb-0">
          © {new Date().getFullYear()} <strong>Student Record Manager</strong> — Built with React, Node.js, Express & MongoDB
        </p>
      </div>
    </footer>
  );
}
