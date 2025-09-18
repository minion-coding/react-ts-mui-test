import { Grid, Stack, styled, Theme, Typography } from '@mui/material'

export const BlogStack = styled(Stack)(({ theme }: { theme: Theme }) => ({
  flexDirection: 'column',
  alignItems: 'center',
  gap: '24px'
}))

export const BlogGrid = styled(Grid)({
  my: { xs: 3, md: 6.125 },
  columnGap: 3,
  overflowX: 'scroll',
  maxWidth: '1440px',
  width: '100%',
  gap: '50px',
  '&::-webkit-scrollbar': {
    display: 'none'
  }
})

export const CenteredTypography = styled(Typography)(({ theme }) => ({
  textAlign: 'center'
}))
