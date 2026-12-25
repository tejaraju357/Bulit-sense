"use client";

import React from "react";

export function EstimatorSection() {
  const [area, setArea] = React.useState(20000);
  const [rate, setRate] = React.useState(95);
  const baseCost = area * rate;
  const formatMoney = (amount: number) =>
    amount >= 1e7
      ? `₹${(amount / 1e7).toFixed(1)} Cr`
      : `₹${(amount / 1e5).toFixed(1)} L`;
  const timelineWeeks = Math.max(3, Math.min(16, Math.round(area / 6000) + 2));
  const sliderProgress = ((area - 2000) / (100000 - 2000)) * 100;

  return (
    <>
      <section className="section-block pad" id="estimate">
        <div className="mono-tag">EARLY COST ESTIMATE</div>
        <h2>Understand the scale of your next repair.</h2>
        <p
          style={
            {
              color: "var(--mute)",
              maxWidth: "68ch",
              margin: "12px 0 28px",
              fontSize: "16px",
            } as React.CSSProperties
          }
        >
          Explore an indicative cost range using the existing standard rate
          assumptions. A firm quote follows the site audit.
        </p>

        <div className="estimator-container-card">
          {/* Tabs matching Screenshot */}
          <div className="estimator-tabs-bar" role="tablist" id="estTabs">
            {[
              { label: "Waterproofing", rate: 95 },
              { label: "Painting", rate: 30 },
              { label: "Plumbing", rate: 160 },
              { label: "Solar", rate: 620 },
            ].map((service) => (
              <button
                key={service.label}
                className="estimator-tab-btn"
                aria-selected={rate === service.rate}
                data-rate={service.rate}
                type="button"
                onClick={() => setRate(service.rate)}
              >
                {service.label}
              </button>
            ))}
          </div>

          {/* Area Row matching Screenshot */}
          <div className="estimator-input-row">
            <div>
              <span
                className="mono-tag"
                style={{ marginBottom: "0" } as React.CSSProperties}
              >
                AREA
              </span>
              <strong className="estimator-area-val" id="estAreaDisplay">
                {area.toLocaleString("en-IN")}
              </strong>
              <span className="estimator-rate-note" id="estRateNote">
                sq ft · ₹{rate} per sq ft
              </span>
            </div>
            <div>
              <input
                type="range"
                className="lime-slider"
                id="estAreaSlider"
                min="2000"
                max="100000"
                step="1000"
                value={area}
                onChange={(event) => setArea(Number(event.target.value))}
                aria-label="Area in square feet"
                aria-valuemin={2000}
                aria-valuemax={100000}
                aria-valuenow={area}
                style={
                  { "--progress": `${sliderProgress}%` } as React.CSSProperties
                }
              />
            </div>
          </div>

          {/* Results Grid matching Screenshot */}
          <div className="estimator-results-grid">
            <div>
              <span
                className="mono-tag"
                style={{ marginBottom: "0" } as React.CSSProperties}
              >
                INDICATIVE RANGE
              </span>
              <strong className="estimator-res-number" id="estRangeDisplay">
                {formatMoney(baseCost * 0.85)} – {formatMoney(baseCost * 1.15)}
              </strong>
            </div>
            <div>
              <span
                className="mono-tag"
                style={{ marginBottom: "0" } as React.CSSProperties}
              >
                TIMELINE / WARRANTY
              </span>
              <strong className="estimator-res-number" id="estTimelineDisplay">
                {timelineWeeks} wk
              </strong>
              <span
                style={
                  {
                    fontSize: "14px",
                    color: "var(--mute)",
                    display: "block",
                    marginTop: "4px",
                  } as React.CSSProperties
                }
              >
                5-year warranty claim
              </span>
            </div>
          </div>

          {/* Actions Bar matching Screenshot */}
          <div className="estimator-actions-bar">
            <p className="estimator-disclaimer-note">
              Indicative only. Standard rate assumptions are verified during the
              building audit.
            </p>
            <div className="estimator-btn-group">
              <button type="button" className="btn-lime" id="btnViewReport">
                VIEW REPORT ↗
              </button>
              <button
                type="button"
                className="btn-outline"
                id="btnEstBookAudit"
              >
                BOOK A BUILDING AUDIT
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PROJECT RECORD SECTION ==================== */}
    </>
  );
}
