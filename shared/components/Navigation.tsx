'use client'

import { usePathname, useRouter } from 'next/navigation'
import { AppBar, Toolbar, Button, Box, Typography } from '@mui/material'
import { Description, Chat } from '@mui/icons-material'

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Eco Documents & Chat
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            color="inherit"
            startIcon={<Description />}
            onClick={() => router.push('/documents')}
            variant={pathname === '/documents' ? 'outlined' : 'text'}
          >
            Документы
          </Button>
          <Button
            color="inherit"
            startIcon={<Chat />}
            onClick={() => router.push('/chat')}
            variant={pathname === '/chat' ? 'outlined' : 'text'}
          >
            Чат
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

