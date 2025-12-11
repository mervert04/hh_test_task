'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Container,
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  List,
  ListItem,
  Avatar,
  Chip,
} from '@mui/material'
import { Send, Person, SmartToy } from '@mui/icons-material'
import { Navigation } from '@/shared/components/Navigation'
import { useWebSocket } from '@/shared/hooks/useWebSocket'

export default function ChatPage() {
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { messages, connected, sendMessage } = useWebSocket()

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!inputValue.trim()) return
    sendMessage(inputValue)
    setInputValue('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      <Navigation />
      <Container maxWidth="md" sx={{ mt: 4, mb: 4, height: 'calc(100vh - 200px)' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Чат с ассистентом
        </Typography>

        <Paper
          elevation={3}
          sx={{
            height: '600px',
            display: 'flex',
            flexDirection: 'column',
            mt: 3,
          }}
        >
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              p: 2,
              backgroundColor: '#f5f5f5',
            }}
          >
            <List>
              {messages.length === 0 && (
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100%',
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Начните общение с ассистентом...
                  </Typography>
                </Box>
              )}
              {messages.map((message) => (
                <ListItem
                  key={message.id}
                  sx={{
                    display: 'flex',
                    justifyContent: message.isUser ? 'flex-end' : 'flex-start',
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: message.isUser ? 'row-reverse' : 'row',
                      alignItems: 'flex-start',
                      gap: 1,
                      maxWidth: '70%',
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: message.isUser ? 'primary.main' : 'secondary.main',
                      }}
                    >
                      {message.isUser ? <Person /> : <SmartToy />}
                    </Avatar>
                    <Chip
                      label={message.text}
                      color={message.isUser ? 'primary' : 'default'}
                      sx={{
                        maxWidth: '100%',
                        '& .MuiChip-label': {
                          whiteSpace: 'normal',
                          wordBreak: 'break-word',
                        },
                      }}
                    />
                  </Box>
                </ListItem>
              ))}
              <div ref={messagesEndRef} />
            </List>
          </Box>

          <Box
            sx={{
              p: 2,
              borderTop: 1,
              borderColor: 'divider',
              display: 'flex',
              gap: 1,
            }}
          >
            <TextField
              fullWidth
              placeholder={connected ? 'Введите сообщение...' : 'Подключение...'}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={!connected}
              variant="outlined"
              size="small"
            />
            <Button
              variant="contained"
              onClick={handleSend}
              disabled={!connected || !inputValue.trim()}
              startIcon={<Send />}
            >
              Отправить
            </Button>
          </Box>

          <Box sx={{ px: 2, pb: 1 }}>
            <Typography
              variant="caption"
              color={connected ? 'success.main' : 'error.main'}
            >
              {connected ? '✓ Подключено' : '✗ Отключено'}
            </Typography>
          </Box>
        </Paper>
      </Container>
    </>
  )
}
