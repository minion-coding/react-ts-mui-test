import * as React from "react";
import Button from "@mui/material/Button";
import Theme from "@mui/material";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import { Metamask, Solflare, Phantom, More } from "@/assets/WalletIcons";

interface ConnectWalletProps {
  open: boolean;
  setOpen: () => void;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

const WalletButton = styled(Button)(({ theme }) => ({
  borderRadius: "100px",
  background: "#141414",
  border: "1px solid #313131",
  width: "100%",
  height: "56px",
  "&:hover": {
    background: "#2D2D2D",
    borderColor: "#5F5F5F",
  },
}));

export default function ConnectWallet({ open, setOpen }: ConnectWalletProps) {
  return (
    <>
      <BootstrapDialog
        onClose={setOpen}
        aria-labelledby="customized-dialog-title"
        open={open}>
        <DialogTitle
          component="div"
          sx={{ m: 0, p: 2 }}
          id="customized-dialog-title">
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
            }}>
            Connect to your <br /> Solana Wallet
          </Typography>
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={setOpen}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}>
          <CloseIcon />
        </IconButton>
        <DialogContent
          dividers
          sx={{
            display: "flex",
            flexDirection: "column",
            minWidth: "335px",
            maxWidth: "400px",
          }}>
          <WalletButton size="large" startIcon={<Metamask size={24} />}>
            <Typography variant="button">Metamask</Typography>
          </WalletButton>
          <WalletButton size="large" startIcon={<Phantom size={24} />}>
            <Typography variant="button">Phanthom</Typography>
          </WalletButton>
          <WalletButton size="large" startIcon={<Solflare size={24} />}>
            <Typography variant="button">Solflare</Typography>
          </WalletButton>
          <WalletButton size="large" startIcon={<More size={24} />}>
            <Typography variant="button">More...</Typography>
          </WalletButton>
        </DialogContent>
      </BootstrapDialog>
    </>
  );
}
