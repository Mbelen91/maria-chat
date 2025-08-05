import { useState } from 'react'

function App() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMessage = { sender: 'usuario', text: input }
    setMessages((prev) => [...prev, newMessage])
    setInput('')

    // Simulación de respuesta de Mar.ia
    const respuesta = {
      sender: 'mar.ia',
      text: '👩‍⚕️ Estoy pensando... pronto me conectaré con Dialogflow.'
    }
    setMessages((prev) => [...prev, respuesta])
  }

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white shadow-md rounded-lg p-6">
      <h1 className="text-2xl font-bold text-center mb-4">Mar.ia 💬</h1>
      <div className="h-80 overflow-y-auto border p-4 mb-4 rounded">
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-2 ${msg.sender === 'usuario' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block px-3 py-2 rounded ${msg.sender === 'usuario' ? 'bg-blue-100' : 'bg-green-100'}`}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe a Mar.ia..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Enviar
        </button>
      </form>
    </div>
  )
}

export default App