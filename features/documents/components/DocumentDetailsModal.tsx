'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material'
import { Document } from '@/entities/documents/model/Document'
import axios from 'axios'

interface DocumentDetailsModalProps {
  open: boolean
  document: Document | null
  onClose: () => void
}

export function DocumentDetailsModal({ open, document, onClose }: DocumentDetailsModalProps) {
  const [analyzing, setAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)

  const handleAnalyze = async () => {
    if (!document) return

    setAnalyzing(true)
    setAnalysisComplete(false)

    try {
      await axios.post('/api/analyze', { documentId: document.id })
      await new Promise(resolve => setTimeout(resolve, 1500))
      setAnalysisComplete(true)
    } finally {
      setAnalyzing(false)
    }
  }

  const handleClose = () => {
    setAnalysisComplete(false)
    onClose()
  }

  if (!document) return null

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Подробности документа</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              Название файла
            </Typography>
            <Typography variant="body1">{document.file_name}</Typography>
          </Box>
          
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              Версия
            </Typography>
            <Typography variant="body1">{document.version}</Typography>
          </Box>
          
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              Размер
            </Typography>
            <Typography variant="body1">{document.size}</Typography>
          </Box>
          
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              Дата загрузки
            </Typography>
            <Typography variant="body1">{document.upload_date}</Typography>
          </Box>
          
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              ID документа
            </Typography>
            <Typography variant="body1">{document.id}</Typography>
          </Box>
          
          {document.userId && (
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                ID пользователя
              </Typography>
              <Typography variant="body1">{document.userId}</Typography>
            </Box>
          )}
          
          {document.body && (
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                Содержание
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {document.body}
              </Typography>
            </Box>
          )}

          {analysisComplete && (
            <Alert severity="success" sx={{ mt: 2 }}>
              Анализ выполнен
            </Alert>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Закрыть</Button>
        <Button
          onClick={handleAnalyze}
          variant="contained"
          disabled={analyzing || analysisComplete}
          startIcon={analyzing ? <CircularProgress size={20} /> : null}
        >
          {analyzing ? 'Анализ...' : 'Проанализировать'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

