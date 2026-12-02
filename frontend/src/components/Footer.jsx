import { footerAddresses, footerCopyright } from '../data/footerData';

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4 pb-5 justify-content-between">

          <div className="col-12 col-md-6 col-lg-5">
            <h6 className="text-uppercase small fw-semibold text-gold mb-3">
              Visit Us
            </h6>
            {footerAddresses.map((branch) => (
              <div className="d-flex gap-2 mb-3" key={branch.id}>
                <span className="text-gold small">◎</span>
                <div className="small text-light text-opacity-75">
                  {branch.lines.map((line, index) => (
                    <div key={index}>{line}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="col-12 col-md-6 col-lg-5">
            <h6 className="text-uppercase small fw-semibold text-gold mb-3">
              Weekly Newsletter
            </h6>
            <div>
              <div className="mb-2">
                <input
                  type="text"
                  className="form-control form-control-sm rounded-0 bg-secondary bg-opacity-25 border-0 text-white footer-input py-2"
                  placeholder="Name"
                />
              </div>
              <div className="mb-2">
                <input
                  type="email"
                  className="form-control form-control-sm rounded-0 bg-secondary bg-opacity-25 border-0 text-white footer-input py-2"
                  placeholder="Your Email"
                />
              </div>
              <button
                type="button"
                className="btn btn-gold w-100 rounded-0 text-uppercase small fw-semibold py-2"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-3 border-top border-gold">
          <p className="small text-light text-opacity-75 mb-0 text-uppercase">
            {footerCopyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;