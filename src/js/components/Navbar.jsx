
function Navbar () {
    return (
        <nav className="pt-0 navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid bg-dark p-2">
                <a className="text-light navbar-brand" href="#">Start Bootstrap</a>
                <button className="bg-light navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse flex-row-reverse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                        <a className="text-light nav-link active" aria-current="page" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                        <a className="text-light nav-link" href="#">About</a>
                        </li>
                        <li className="nav-item">
                        <a className="text-light nav-link" href="#">Services</a>
                        </li>
                        <li className="nav-item">
                        <a className="text-light nav-link" href="#">Contact</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar