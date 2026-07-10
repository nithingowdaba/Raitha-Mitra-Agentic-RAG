import { t } from '../i18n/translations'

const STEP_CONFIG = {
  query: { icon: '📩', nameKey: 'workflow.queryReceived' },
  routing: { icon: '🔀', nameKey: 'workflow.routing' },
  retrieval: { icon: '📚', nameKey: 'workflow.retrieval' },
  grading: { icon: '✅', nameKey: 'workflow.grading' },
  websearch: { icon: '🌐', nameKey: 'workflow.websearch' },
  hallucination: { icon: '🛡️', nameKey: 'workflow.hallucination' },
  generation: { icon: '✨', nameKey: 'workflow.generation' },
}

const STEP_MODELS = {
  routing: 'Groq Llama 3.3 70B',
  retrieval: 'all-MiniLM-L6-v2 → ChromaDB',
  grading: 'Groq Llama 3.3 70B',
  websearch: 'Tavily API',
  hallucination: 'Groq Llama 3.3 70B',
  generation: 'Gemini 2.5 Flash',
}

function getStepDetail(step, language) {
  const s = step.step
  const detail = step.detail || ''
  const status = step.status

  if (s === 'routing') {
    if (status === 'running') return t('workflow.analyzingQuery', language)
    if (step.decision === 'vectorstore') return '→ ' + t('workflow.routedToVector', language)
    if (step.decision === 'websearch') return '→ ' + t('workflow.routedToWeb', language)
    return detail
  }

  if (s === 'retrieval') {
    const count = step.count || 0
    return `${count} ${t('workflow.retrievedDocs', language)}`
  }

  if (s === 'grading') {
    // Parse detail like "3 relevant, 1 filtered"
    return detail || t('workflow.gradingDocs', language)
  }

  if (s === 'websearch') {
    const count = step.count || 0
    return `${count} ${t('workflow.webResults', language)}`
  }

  if (s === 'hallucination') {
    return '✓ ' + t('workflow.hallucinationPassed', language)
  }

  if (s === 'generation') {
    if (status === 'running') return t('workflow.generating', language)
    return '✓ ' + t('workflow.generated', language)
  }

  if (s === 'query') {
    return detail
  }

  return detail
}

export default function WorkflowPanel({ steps, language }) {

  if (!steps || steps.length === 0) {
    return (
      <div className="right-panel-section">
        <div className="right-panel-title">
          <span>🔬</span> {t('workflow.title', language)}
        </div>
        <div className="right-panel-empty">
          <span className="right-panel-empty-icon">⚙️</span>
          {t('workflow.idle', language)}
        </div>
      </div>
    )
  }

  return (
    <div className="right-panel-section">
      <div className="right-panel-title">
        <span>🔬</span> {t('workflow.title', language)}
      </div>
      <div className="workflow-timeline">
        {steps.map((step, i) => {
          const config = STEP_CONFIG[step.step] || { icon: '⚙️', nameKey: step.step }
          const model = STEP_MODELS[step.step]
          const isDone = step.status === 'done'
          const isRunning = step.status === 'running'

          return (
            <div
              key={i}
              className={`workflow-step ${isDone ? 'workflow-step-done' : ''} ${isRunning ? 'workflow-step-running' : ''}`}
            >
              <div className="workflow-step-indicator">
                {config.icon}
              </div>
              <div className="workflow-step-info">
                <div className="workflow-step-header">
                  <span className="workflow-step-name">
                    {t(config.nameKey, language)}
                  </span>
                  <span className={`workflow-step-badge ${isDone ? 'workflow-step-badge-done' : 'workflow-step-badge-running'}`}>
                    {isDone ? '✓ Done' : '● Active'}
                  </span>
                </div>
                <div className="workflow-step-detail">
                  {getStepDetail(step, language)}
                </div>
                {model && (
                  <div className="workflow-step-model">
                    {model}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
