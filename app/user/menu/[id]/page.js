'use client'

import { useEffect, useState } from "react"
import { Paper, Typography, Button, Box } from "@mui/material"
import { useParams, useRouter } from "next/navigation"

export default function RoomDetails(){

  const { id } = useParams()
  const router = useRouter()

  const [room,setRoom] = useState(null)

  const fetchRoom = async ()=>{
    // API call will go here
    // const result = await viewRoomAPI(id)
    // if(result.status === 200){
    //   setRoom(result.data.room)
    // }
  }

  useEffect(()=>{
    fetchRoom()
  },[])

  if(!room){
    return <Typography>Loading...</Typography>
  }

  return(

    <Paper sx={{p:4}}>

      <Typography variant="h4" mb={2}>
        Room Details
      </Typography>

      <Typography mb={3}>
        Room ID: {id}
      </Typography>

      <Button
        variant="contained"
        onClick={()=>router.push("/booking")}
      >
        Book Now
      </Button>

    </Paper>

  )
}
