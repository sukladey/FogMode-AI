import { useState } from 'react'
import './App.css'

const API_URL = 'http://127.0.0.1:8000'

function App() {
  const [form, setForm] = useState({
    firstTrain: '',
    connectingTrain: '',
    connection_gap_min: 45,
    transfer_time_min: 10,
    arrival_delay_min: 12,
    uncertainty_min: 3,
  })

  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const updateField = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const analyzeConnection = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch(`${API_URL}/api/v1/connections/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          connection_gap_min: Number(form.connection_gap_min),
          transfer_time_min: Number(form.transfer_time_min),
          arrival_delay_min: Number(form.arrival_delay_min),
          uncertainty_min: Number(form.uncertainty_min),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail?.[0]?.msg || data.detail || 'Analysis failed.')
      }

      setResult(data)
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to FogMode AI backend. Check that the FastAPI server is running.'
          : String(err.message)
      )
    } finally {
      setLoading(false)
    }
  }

  const riskClass = result?.risk_level?.toLowerCase() || ''

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">F</div>
          <div>
            <h1>FogMode<span> AI</span></h1>
            <p>RAILWAY INTELLIGENCE</p>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="side-nav">
          <a className="nav-item active" href="#dashboard">
            <span>▦</span> Overview
          </a>
          <a className="nav-item" href="#planner">
            <span>⇄</span> Connection planner
          </a>
          <a className="nav-item" href="#analysis">
            <span>◉</span> Risk analysis
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="status-indicator">
            <span className="status-dot"></span>
            <div>
              <strong>System interface</strong>
              <small>API-connected mode</small>
            </div>
          </div>
          <p className="sidebar-version">FOGMODE AI · VERSION 1.0.0</p>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / Overview</div>
            <h2>Connection intelligence</h2>
          </div>
          <div className="topbar-right">
            <span className="environment-tag">DEMO ENVIRONMENT</span>
            <div className="avatar">SD</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <div className="eyebrow">SMART RAILWAY CONNECTION PROTECTION</div>
            <h2>Stay ahead of <span>the delay.</span></h2>
            <p>
              Evaluate your train connections, understand delay exposure,
              and make better transfer decisions.
            </p>
          </div>
          <div className="welcome-symbol" aria-hidden="true">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="symbol-core">F</div>
          </div>
        </section>

        <section className="metric-grid">
          <article className="metric-card">
            <div className="metric-top">
              <span>PLANNING MODE</span>
              <span className="metric-icon">↗</span>
            </div>
            <strong>Manual input</strong>
            <p>Enter your journey details</p>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span>RISK ENGINE</span>
              <span className="metric-icon">◈</span>
            </div>
            <strong>Rule-based</strong>
            <p>Connection risk calculation</p>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span>API STATUS</span>
              <span className="metric-icon">⌁</span>
            </div>
            <strong className="online-text">Connected*</strong>
            <p>*Verified by successful API tests</p>
          </article>
        </section>

        <div className="section-heading" id="planner">
          <div>
            <span className="eyebrow">JOURNEY CONFIGURATION</span>
            <h2>Connection planner</h2>
            <p>Provide the scheduled transfer and delay information.</p>
          </div>
          <span className="step-label">01 / PLAN</span>
        </div>

        <div className="workspace-grid">
          <form className="planner-card" onSubmit={analyzeConnection}>
            <div className="card-heading">
              <div className="card-heading-icon">⇄</div>
              <div>
                <h3>Your train journey</h3>
                <p>Enter both train services and connection details.</p>
              </div>
            </div>

            <div className="form-section-title">
              <span className="number">01</span>
              FIRST TRAIN
            </div>

            <div className="field-group">
              <label htmlFor="firstTrain">First train name / number</label>
              <input
                id="firstTrain"
                name="firstTrain"
                value={form.firstTrain}
                onChange={updateField}
                placeholder="e.g. Rajdhani Express / 12301"
              />
            </div>

            <div className="form-section-title second-title">
              <span className="number">02</span>
              CONNECTING TRAIN
            </div>

            <div className="field-group">
              <label htmlFor="connectingTrain">Connecting train name / number</label>
              <input
                id="connectingTrain"
                name="connectingTrain"
                value={form.connectingTrain}
                onChange={updateField}
                placeholder="e.g. Shatabdi Express / 12002"
              />
            </div>

            <div className="form-section-title second-title">
              <span className="number">03</span>
              CONNECTION CONDITIONS
            </div>

            <div className="input-grid">
              <div className="field-group">
                <label htmlFor="connection_gap_min">Scheduled gap (minutes)</label>
                <input
                  id="connection_gap_min"
                  name="connection_gap_min"
                  type="number"
                  min="1"
                  max="600"
                  required
                  value={form.connection_gap_min}
                  onChange={updateField}
                />
              </div>

              <div className="field-group">
                <label htmlFor="transfer_time_min">Transfer time (minutes)</label>
                <input
                  id="transfer_time_min"
                  name="transfer_time_min"
                  type="number"
                  min="0"
                  max="300"
                  required
                  value={form.transfer_time_min}
                  onChange={updateField}
                />
              </div>

              <div className="field-group">
                <label htmlFor="arrival_delay_min">Expected delay (minutes)</label>
                <input
                  id="arrival_delay_min"
                  name="arrival_delay_min"
                  type="number"
                  min="0"
                  max="1440"
                  required
                  value={form.arrival_delay_min}
                  onChange={updateField}
                />
              </div>

              <div className="field-group">
                <label htmlFor="uncertainty_min">Fog / uncertainty buffer</label>
                <input
                  id="uncertainty_min"
                  name="uncertainty_min"
                  type="number"
                  min="0"
                  max="300"
                  required
                  value={form.uncertainty_min}
                  onChange={updateField}
                />
              </div>
            </div>

            <div className="form-note">
              <span>ⓘ</span>
              These are manually supplied planning values. Live railway and
              weather feeds are not connected yet.
            </div>

            <button className="analyze-button" type="submit" disabled={loading}>
              {loading ? 'Analyzing connection...' : 'Analyze connection'}
              <span>→</span>
            </button>
          </form>

          <section className="result-column" id="analysis">
            <div className="result-card">
              <div className="result-card-header">
                <div>
                  <span className="eyebrow">INTELLIGENCE OUTPUT</span>
                  <h3>Connection assessment</h3>
                </div>
                <span className="live-label">
                  <span className="status-dot"></span> API
                </span>
              </div>

              {!result && !error && (
                <div className="empty-result">
                  <div className="empty-icon">◎</div>
                  <h3>Awaiting journey data</h3>
                  <p>
                    Complete the connection planner and run the risk
                    analysis to see your assessment here.
                  </p>
                  <div className="empty-line"></div>
                  <small>RESULTS WILL APPEAR AFTER ANALYSIS</small>
                </div>
              )}

              {loading && (
                <div className="loading-state">
                  <div className="loader"></div>
                  <strong>Analyzing your connection</strong>
                  <p>Sending journey data to the FogMode AI engine...</p>
                </div>
              )}

              {error && !loading && (
                <div className="error-state">
                  <div className="error-icon">!</div>
                  <h3>Analysis unavailable</h3>
                  <p>{error}</p>
                </div>
              )}

              {result && !loading && (
                <div className="analysis-result">
                  <div className={`risk-banner ${riskClass}`}>
                    <div>
                      <span>CONNECTION RISK LEVEL</span>
                      <strong>{result.risk_level}</strong>
                    </div>
                    <div className="risk-score">
                      <strong>{result.risk_score}</strong>
                      <small>/ 100</small>
                    </div>
                  </div>

                  <div className="score-track">
                    <div
                      className={`score-fill ${riskClass}`}
                      style={{ width: `${result.risk_score}%` }}
                    ></div>
                  </div>

                  <div className="result-stats">
                    <div>
                      <span>Available transfer</span>
                      <strong>{result.available_transfer_time_min} min</strong>
                    </div>
                    <div>
                      <span>Remaining time</span>
                      <strong>{result.remaining_time_min} min</strong>
                    </div>
                  </div>

                  <div className="recommendation">
                    <span className="recommendation-icon">✦</span>
                    <div>
                      <strong>Recommended action</strong>
                      <p>{result.recommendation}</p>
                    </div>
                  </div>

                  <div className="calculation-note">
                    Calculation: {result.calculation_type.replaceAll('_', ' ')}.
                    Risk score is a heuristic, not a probability.
                  </div>
                </div>
              )}
            </div>

            <div className="journey-summary">
              <span className="eyebrow">JOURNEY SUMMARY</span>
              <div className="journey-stop">
                <span className="stop-marker"></span>
                <div>
                  <small>FIRST TRAIN</small>
                  <strong>{form.firstTrain || 'First train not specified'}</strong>
                </div>
              </div>
              <div className="journey-connector"></div>
              <div className="journey-stop">
                <span className="stop-marker destination"></span>
                <div>
                  <small>CONNECTING TRAIN</small>
                  <strong>{form.connectingTrain || 'Connecting train not specified'}</strong>
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer className="footer">
          <span>FOGMODE AI © 2026</span>
          <span>SMARTER CONNECTIONS. BETTER JOURNEYS.</span>
        </footer>
      </main>
    </div>
  )
}

export default App
