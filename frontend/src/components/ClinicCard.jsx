function ClinicCard({ clinic }) {
  return (
    <div className="card h-100 rounded-0 border">
      <div className="ratio ratio-16x9 bg-light border-bottom">
        {clinic.mapEmbedUrl ? (
          <iframe
            src={clinic.mapEmbedUrl}
            title={clinic.name}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-100 h-100 border-0"
            allowFullScreen
          />
        ) : (
          <div className="d-flex flex-column justify-content-center align-items-center text-muted p-4 text-center">
            <span className="text-uppercase small fw-semibold mb-1">
              Map Embed Ready
            </span>
            <span className="small">
              Paste the Google Maps iframe src in clinicsData.js
            </span>
          </div>
        )}
      </div>

      <div className="card-body d-flex flex-column p-4">
        <p className="small text-uppercase text-gold fw-semibold mb-2">
          {clinic.badge}
        </p>
        <h2 className="h4 fw-normal text-dark hero-serif mb-3">
          {clinic.name}
        </h2>

        <div className="small text-muted mb-3">
          {clinic.addressLines.map((line, index) => (
            <div key={index}>{line}</div>
          ))}
        </div>

        <div className="mt-auto pt-3 border-top small">
          <div className="mb-1">
            <span className="text-uppercase text-muted me-2">Hours:</span>
            <span className="text-dark">{clinic.hours}</span>
          </div>
          <div>
            <span className="text-uppercase text-muted me-2">Contact:</span>
            <span className="text-dark">{clinic.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClinicCard;