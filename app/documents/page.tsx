'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material'
import { Visibility } from '@mui/icons-material'
import { Navigation } from '@/shared/components/Navigation'
import { DocumentDetailsModal } from '@/features/documents/components/DocumentDetailsModal'
import { Document, Post,transformPostToDocument } from '@/entities/documents/model/Document'
import axios from 'axios'

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const fetchDocuments = useCallback(async() => {
    try {
      setLoading(true)
      const response = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts')
      const posts = response.data.slice(0, 10)
      const transformedDocuments = posts.map((post, index) =>
        transformPostToDocument(post, index)
      )
      setDocuments(transformedDocuments)
      setError(null)
    } catch (err) {
      setError('Не удалось загрузить документы')
      console.error('Error fetching documents:', err)
    } finally {
      setLoading(false)
    }
  }, [])


  const handleViewDetails = useCallback((document: Document) => {
    setSelectedDocument(document)
    setModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setModalOpen(false)
    setSelectedDocument(null)
  }, [])

  useEffect(() => {
    fetchDocuments().catch(()=>({}))
    console.log('fetch')
  }, [fetchDocuments])

  return (
    <>
      <Navigation />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Документы
        </Typography>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {!loading && !error && (
          <TableContainer component={Paper} sx={{ mt: 3 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Название файла</strong></TableCell>
                  <TableCell><strong>Версия</strong></TableCell>
                  <TableCell><strong>Размер</strong></TableCell>
                  <TableCell><strong>Дата загрузки</strong></TableCell>
                  <TableCell align="center"><strong>Действия</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {documents.map((document) => (
                  <TableRow key={document.id} hover>
                    <TableCell>{document.file_name}</TableCell>
                    <TableCell>{document.version}</TableCell>
                    <TableCell>{document.size}</TableCell>
                    <TableCell>{document.upload_date}</TableCell>
                    <TableCell align="center">
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => handleViewDetails(document)}
                      >
                        Подробнее
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>

      <DocumentDetailsModal
        open={modalOpen}
        document={selectedDocument}
        onClose={handleCloseModal}
      />
    </>
  )
}
