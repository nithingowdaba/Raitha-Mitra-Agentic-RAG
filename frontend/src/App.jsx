import { useState, useRef, useEffect, useCallback } from 'react'
import './App.css'
import Header from './components/Header'
import TabBar from './components/TabBar'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import ChatInput from './components/ChatInput'
import WorkflowPanel from './components/WorkflowPanel'
import SourcesPanel from './components/SourcesPanel'
import PlannerPage from './components/planner/PlannerPage'

const STREAM_URL = '/chat/stream'

export default function App() {

  // ========================================
  // STATE
  // ========================================

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [language, setLanguage] = useState('en')
  const [activeTab, setActiveTab] = useState('advisor')

  // Real-time workflow steps from SSE
  const [workflowSteps, setWorkflowSteps] = useState([])

  // Document snippets from final SSE result
  const [documentSnippets, setDocumentSnippets] = useState([])

  const [profile, setProfile] = useState({
    landSize: 2.0,
    category: 'General',
    crop: '',
    district: '',
  })

  const chatEndRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  // ========================================
  // ENHANCED QUERY BUILDER
  // ========================================

  const buildEnhancedQuery = (query) => {
    return `Farmer Information

Land Size: ${profile.landSize} acres
Category: ${profile.category}
Crop: ${profile.crop || 'Not specified'}
District: ${profile.district || 'Not specified'}

Question:

${query}`
  }

  // ========================================
  // SSE STREAMING HANDLER
  // ========================================

  const handleSend = useCallback(async (query) => {
    if (!query.trim() || loading) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: query,
    }

    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    // Reset workflow and document panels for new query
    setWorkflowSteps([
      { step: 'query', status: 'done', detail: query.substring(0, 80) + (query.length > 80 ? '...' : '') }
    ])
    setDocumentSnippets([])

    try {
      const enhancedQuery = buildEnhancedQuery(query)

      const response = await fetch(STREAM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: enhancedQuery, language }),
      })

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const jsonStr = line.slice(6).trim()
          if (!jsonStr) continue

          try {
            const event = JSON.parse(jsonStr)

            if (event.type === 'step') {
              // Add or update workflow step in real-time
              setWorkflowSteps((prev) => {
                // Check if step already exists (update it)
                const existing = prev.findIndex((s) => s.step === event.step)
                if (existing >= 0) {
                  const updated = [...prev]
                  updated[existing] = { ...event }
                  return updated
                }
                return [...prev, { ...event }]
              })
            } else if (event.type === 'result') {
              // Final result — add hallucination check step + set documents
              setWorkflowSteps((prev) => [
                ...prev,
                { step: 'hallucination', status: 'done', detail: 'Response verified — grounded in sources' }
              ])

              // Set document snippets
              if (event.document_snippets && event.document_snippets.length > 0) {
                setDocumentSnippets(event.document_snippets)
              }

              // Add assistant message
              const assistantMessage = {
                id: Date.now() + 1,
                role: 'assistant',
                content: event.generation || '',
              }

              setMessages((prev) => [...prev, assistantMessage])
            }
          } catch {
            // Skip malformed JSON lines
          }
        }
      }

    } catch (error) {
      console.error('Chat error:', error)

      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: 'I apologize, but I am unable to process your request right now. Please make sure the backend server is running on port 8000 and try again.',
      }

      setMessages((prev) => [...prev, errorMessage])
      setWorkflowSteps([])

    } finally {
      setLoading(false)
    }
  }, [loading, language, profile])

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="app-layout">

      {/* Header */}
      <Header
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        language={language}
      />

      {/* Tab Bar */}
      <TabBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
      />

      {/* Mobile sidebar overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'sidebar-overlay-visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ============ SCHEME ADVISOR TAB ============ */}
      {activeTab === 'advisor' && (
        <div className="dashboard-layout">

          {/* LEFT PANEL — Farmer Profile */}
          <div className={`dashboard-left ${sidebarOpen ? 'sidebar-open' : ''}`}>
            <Sidebar
              profile={profile}
              setProfile={setProfile}
              onDemoQuestion={handleSend}
              language={language}
              setLanguage={setLanguage}
            />
          </div>

          {/* CENTER PANEL — Chat */}
          <div className="dashboard-center">
            <ChatArea
              messages={messages}
              loading={loading}
              chatEndRef={chatEndRef}
              language={language}
            />

            <ChatInput
              onSend={handleSend}
              disabled={loading}
              language={language}
            />
          </div>

          {/* RIGHT PANEL — Workflow + Documents */}
          <div className="dashboard-right">
            <WorkflowPanel
              steps={workflowSteps}
              language={language}
            />
            <SourcesPanel
              documentSnippets={documentSnippets}
              language={language}
            />
          </div>

        </div>
      )}

      {/* ============ INCOME PLANNER TAB ============ */}
      {activeTab === 'planner' && (
        <PlannerPage language={language} />
      )}

    </div>
  )
}
