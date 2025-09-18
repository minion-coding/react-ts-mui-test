import { TextField } from '@mui/material'
import { styled } from '@mui/material/styles'

export const StyledTextField = styled(TextField)({
  width: '214px',
  '& .MuiInputBase-input': {
    fontSize: '18px'
  },
  '& .MuiInputLabel-root': {
    fontSize: '16px'
  }
})
