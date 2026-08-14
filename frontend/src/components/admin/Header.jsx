export default function Header({ nav, setMenuStatus }) {
  return (
    <>
      <header className="shadow-sm p-3 mb-3 d-flex align-items-center bg-secondary-subtle w-100">
        <button
          className="btn btn-outline-dark me-3"
          onClick={() => setMenuStatus((prev) => !prev)}
        >
          ☰
        </button>

        <div>
          <h3 className="mb-1">{nav.headerH1}</h3>

          <small className="text-secondary">{nav.headerP}</small>
        </div>
      </header>
    </>
  );
}
