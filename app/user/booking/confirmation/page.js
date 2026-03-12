'use client'

import { Paper, Typography, Button } from "@mui/material"
import { useRouter } from "next/navigation"

export default function BookingConfirmation(){

  const router = useRouter()

  return(

    <Paper sx={{p:4}}>

      <Typography variant="h4" mb={2}>
        Booking Confirmed!
      </Typography>

      <Typography mb={3}>
        Thank you for your reservation. Check your email for confirmation details.
      </Typography>

      <Button
        variant="contained"
        onClick={()=>router.push("/")}
      >
        Back to Home
      </Button>

    </Paper>

  )
}
