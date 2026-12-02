import { useState } from 'react';
import ClinicCard from '../components/ClinicCard';
import { clinics } from '../data/clinicData';

function Clinics() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    branch: clinics[0].name,
    concern: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;
    setSubmitted(true);
    setFormData({
      fullName: '',
      email: '',
      branch: clinics[0].name,
      concern: '',
    });
  };

  return (
    <div>
      <section className="hero-cream border-bottom py-5">
        <div className="container py-2">
          <p className="text-uppercase small text-muted mb-2">— Visit Us</p>
          <h1 className="display-5 fw-normal text-dark hero-serif mb-2">
            Our Clinics
          </h1>
          <p className="text-muted mb-0 col-lg-7">
            Experience physician-led dermatological care at our Ortigas and BGC
            branches.
          </p>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container">
          <div className="row g-4">
            {clinics.map((clinic) => (
              <div className="col-12 col-lg-6" key={clinic.id}>
                <ClinicCard clinic={clinic} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 hero-cream border-top">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="text-center mb-4">
                <p className="text-uppercase small text-muted mb-2">
                  — Appointments
                </p>
                <h2 className="h2 fw-normal text-dark hero-serif mb-2">
                  Request a Consultation
                </h2>
                <p className="small text-muted mb-0">
                  Leave your details and our clinic coordinator will reach out
                  to confirm your schedule.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="bg-white border p-4 p-md-5"
              >
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label small text-uppercase text-muted">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      className="form-control form-control-sm rounded-0 py-2"
                      placeholder="Juan Dela Cruz"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small text-uppercase text-muted">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-sm rounded-0 py-2"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label small text-uppercase text-muted">
                      Preferred Branch
                    </label>
                    <select
                      name="branch"
                      className="form-select form-select-sm rounded-0 py-2"
                      value={formData.branch}
                      onChange={handleChange}
                    >
                      {clinics.map((clinic) => (
                        <option key={clinic.id} value={clinic.name}>
                          {clinic.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label small text-uppercase text-muted">
                      Treatment or Skin Concern (Optional)
                    </label>
                    <textarea
                      name="concern"
                      rows="3"
                      className="form-control form-control-sm rounded-0"
                      placeholder="Tell us what treatment you're interested in..."
                      value={formData.concern}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-12 pt-2">
                    <button
                      type="submit"
                      className="btn btn-dark w-100 rounded-0 text-uppercase small py-3"
                    >
                      Send Consultation Request
                    </button>
                  </div>
                </div>

                {submitted && (
                  <p className="small text-success text-center mt-3 mb-0">
                    Thank you! Your consultation request has been received.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Clinics;