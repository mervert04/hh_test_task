import { useState, useEffect, useRef } from 'react'
import { Message } from '../../entities/chat/model/Message'

export function useWebSocket() {
  const [messages, setMessages] = useState<Message[]>([])
  const [connected, setConnected] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const messageIdRef = useRef(0)

  useEffect(() => {
    const websocket = new WebSocket('wss://echo.websocket.org')

    websocket.onopen = () => {
      setConnected(true)
      wsRef.current = websocket
    }

    websocket.onmessage = (event) => {
      if (event.data === 'echo.websocket.events subscribed') {
        return
      }

      const newMessage: Message = {
        id: messageIdRef.current++,
        text: event.data,
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, newMessage])
    }

    websocket.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    websocket.onclose = () => {
      setConnected(false)
      wsRef.current = null
    }

    return () => {
      websocket.close()
    }
  }, [])

  const sendMessage = (text: string) => {
    if (!text.trim() || !wsRef.current || !connected) return

    const userMessage: Message = {
      id: messageIdRef.current++,
      text,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    wsRef.current.send(text)
  }

  return {
    messages,
    connected,
    sendMessage,
  }
}

