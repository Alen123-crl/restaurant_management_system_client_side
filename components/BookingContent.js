'use client'

import { Box, Typography, TextField, Button, MenuItem, Select, FormControl } from "@mui/material"
import { useState, useEffect } from "react"
import { bookingApi } from "../services/allApi"
import { useRouter } from "next/navigation"

export default function BookingContent(){

  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '',
    date: '',
    slot: ''
  })
  const [loading, setLoading] = useState(false)
  const [availableSlots, setAvailableSlots] = useState([])
  const [slotMessage, setSlotMessage] = useState('')
  const [config, setConfig] = useState(null)
  const [remainingSeats, setRemainingSeats] = useState(null)

  // Fetch restaurant config on mount
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await bookingApi.getConfig()
        setConfig(response)
      } catch (error) {
        console.error('Failed to fetch config:', error)
      }
    }
    fetchConfig()
  }, [])

  // Fetch available slots when date changes
  useEffect(() => {
    const fetchSlots = async () => {
      if (formData.date) {
        try {
          setSlotMessage('Loading slots...')
          console.log('Fetching slots for date:', formData.date, 'with guests: 1')
          
          // Always fetch with guests=1 to show all slots with any availability
          // The actual seat validation will happen on form submission
          const response = await bookingApi.getAvailableSlots(formData.date, 1)
          
          console.log('Slots API response:', response)
          
          if (response.message) {
            // No slots available at all (restaurant closed or fully booked)
            console.log('No slots available:', response.message)
            setAvailableSlots([])
            setSlotMessage(response.message)
            setFormData(prev => ({ ...prev, slot: '' }))
          } else if (response.slots) {
            console.log('Available slots:', response.slots)
            setAvailableSlots(response.slots)
            setSlotMessage('')
            setFormData(prev => ({ ...prev, slot: '' }))
          }
        } catch (error) {
          console.error('Failed to fetch slots:', error)
          setAvailableSlots([])
          setSlotMessage('Failed to load slots')
        }
      } else {
        setAvailableSlots([])
        setSlotMessage('')
      }
    }
    fetchSlots()
  }, [formData.date])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    
    // If slot is selected, fetch remaining seats info
    if (name === 'slot' && value && formData.date) {
      fetchRemainingSeats(formData.date, value)
    }
  }
  
  const fetchRemainingSeats = async (date, slot) => {
    try {
      const reservations = await bookingApi.getReservations(date, slot)
      console.log('Reservations for this slot:', reservations)
      
      if (reservations && reservations.length > 0 && reservations[0].remainingSeats !== undefined) {
        setRemainingSeats(reservations[0].remainingSeats)
        console.log('Remaining seats:', reservations[0].remainingSeats)
      } else {
        setRemainingSeats(config?.totalSeats || null)
      }
    } catch (error) {
      console.error('Failed to fetch remaining seats:', error)
      setRemainingSeats(null)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.name || !formData.phone || !formData.email || !formData.guests || !formData.date || !formData.slot) {
      alert('Please fill in all fields')
      return
    }

    if (config && Number(formData.guests) > config.totalSeats) {
      alert(`Maximum capacity is ${config.totalSeats} guests`)
      return
    }

    setLoading(true)
    
    // Convert guests to number before sending
    const bookingData = {
      ...formData,
      guests: Number(formData.guests)
    }
    
    console.log('Submitting booking data:', bookingData)
    
    try {
      const response = await bookingApi.createReservation(bookingData)
      console.log('Reservation created:', response)
      
      // Navigate to confirmation page
      router.push(`/user/booking/confirmation?id=${response._id}`)
    } catch (error) {
      console.error('Failed to create reservation:', error)
      console.log('Error response:', error.response)
      console.log('Error data:', error.response?.data)
      
      // Extract error message from backend response
      let errorMessage = 'Failed to create reservation. Please try again.'
      
      if (error.response && error.response.data && error.response.data.message) {
        errorMessage = error.response.data.message
      } else if (error.message) {
        errorMessage = error.message
      }
      
      console.log('Displaying error message:', errorMessage)
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return(
    <Box
      sx={{
        width: { xs: "100%", md: "50%" },
        height: { xs: "auto", md: "100%" },
        display: "flex",
        flexDirection: "column",
        gap: { xs: "16px", md: "16px" }
      }}
    >
      {/* Main Content Box */}
      <Box
        sx={{
          flex: 1,
          border: "1px solid rgba(239, 231, 210, 0.15)",
          borderRadius: "16px",
          p: { xs: "40px 24px", md: "80px 96px" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: { xs: "48px", md: "80px" }
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            width: "100%",
            maxWidth: "736px"
          }}
        >
          {/* Title with Decorative Lines */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: { xs: "12px", md: "16px" },
              width: "100%"
            }}
          >
            {/* Left Decoration */}
            <Box sx={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <Box
                sx={{
                  width: "8px",
                  height: "8px",
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  transform: "rotate(-45deg)"
                }}
              />
              <Box
                sx={{
                  width: { xs: "30px", md: "50px" },
                  height: "1px",
                  background: "rgba(239, 231, 210, 0.15)"
                }}
              />
            </Box>

            {/* Title */}
            <Typography
              sx={{
                fontFamily: "'Forum', serif",
                fontSize: { xs: "32px", md: "40px" },
                lineHeight: "120%",
                letterSpacing: "1px",
                textTransform: "uppercase",
                color: "#EFE7D2",
                whiteSpace: "nowrap"
              }}
            >
              RESERVATION
            </Typography>

            {/* Right Decoration */}
            <Box sx={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <Box
                sx={{
                  width: { xs: "30px", md: "50px" },
                  height: "1px",
                  background: "rgba(239, 231, 210, 0.15)"
                }}
              />
              <Box
                sx={{
                  width: "8px",
                  height: "8px",
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  transform: "rotate(-45deg)"
                }}
              />
            </Box>
          </Box>

          {/* Description */}
          <Typography
            sx={{
              fontFamily: "'Satoshi', sans-serif",
              fontSize: { xs: "16px", md: "18px" },
              lineHeight: "150%",
              textAlign: "center",
              color: "#EFE7D2",
              maxWidth: "500px"
            }}
          >
            Secure your spot at Qitchen, where exceptional sushi and a remarkable dining experience await.
          </Typography>
        </Box>

        {/* Form Section */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            width: "100%",
            maxWidth: { xs: "100%", md: "600px" }
          }}
        >
          {/* Name Input */}
          <TextField
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                height: "61px",
                background: "rgba(24, 24, 24, 0.5)",
                border: "1px solid rgba(239, 231, 210, 0.15)",
                borderRadius: "10px",
                fontFamily: "'Satoshi', sans-serif",
                fontSize: "16px",
                color: "#EFE7D2",
                '& fieldset': {
                  border: 'none'
                },
                '&:hover': {
                  background: "rgba(24, 24, 24, 0.7)"
                },
                '&.Mui-focused': {
                  background: "rgba(24, 24, 24, 0.7)",
                  border: "1px solid rgba(239, 231, 210, 0.3)"
                }
              },
              '& .MuiOutlinedInput-input': {
                padding: "16px 24px",
                '&::placeholder': {
                  color: "#EFE7D2",
                  opacity: 1
                }
              }
            }}
          />

          {/* Phone Number Input */}
          <TextField
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                height: "61px",
                background: "rgba(24, 24, 24, 0.5)",
                border: "1px solid rgba(239, 231, 210, 0.15)",
                borderRadius: "10px",
                fontFamily: "'Satoshi', sans-serif",
                fontSize: "16px",
                color: "#EFE7D2",
                '& fieldset': {
                  border: 'none'
                },
                '&:hover': {
                  background: "rgba(24, 24, 24, 0.7)"
                },
                '&.Mui-focused': {
                  background: "rgba(24, 24, 24, 0.7)",
                  border: "1px solid rgba(239, 231, 210, 0.3)"
                }
              },
              '& .MuiOutlinedInput-input': {
                padding: "16px 24px",
                '&::placeholder': {
                  color: "#EFE7D2",
                  opacity: 1
                }
              }
            }}
          />

          {/* Email Input */}
          <TextField
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                height: "61px",
                background: "rgba(24, 24, 24, 0.5)",
                border: "1px solid rgba(239, 231, 210, 0.15)",
                borderRadius: "10px",
                fontFamily: "'Satoshi', sans-serif",
                fontSize: "16px",
                color: "#EFE7D2",
                '& fieldset': {
                  border: 'none'
                },
                '&:hover': {
                  background: "rgba(24, 24, 24, 0.7)"
                },
                '&.Mui-focused': {
                  background: "rgba(24, 24, 24, 0.7)",
                  border: "1px solid rgba(239, 231, 210, 0.3)"
                }
              },
              '& .MuiOutlinedInput-input': {
                padding: "16px 24px",
                '&::placeholder': {
                  color: "#EFE7D2",
                  opacity: 1
                }
              }
            }}
          />

          {/* Guests, Date, Slot Row */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: "16px"
            }}
          >
            {/* Guests */}
            <TextField
              name="guests"
              type="number"
              placeholder="Guests"
              value={formData.guests}
              onChange={handleChange}
              inputProps={{ min: 1, max: config?.totalSeats || 100 }}
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  height: "61px",
                  background: "rgba(24, 24, 24, 0.5)",
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  borderRadius: "10px",
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: "16px",
                  color: "#EFE7D2",
                  '& fieldset': {
                    border: 'none'
                  },
                  '&:hover': {
                    background: "rgba(24, 24, 24, 0.7)"
                  },
                  '&.Mui-focused': {
                    background: "rgba(24, 24, 24, 0.7)",
                    border: "1px solid rgba(239, 231, 210, 0.3)"
                  }
                },
                '& .MuiOutlinedInput-input': {
                  padding: "16px 24px",
                  '&::placeholder': {
                    color: "#EFE7D2",
                    opacity: 1
                  }
                }
              }}
            />

            {/* Date */}
            <TextField
              name="date"
              type="date"
              placeholder="Date"
              value={formData.date}
              onChange={handleChange}
              inputProps={{ min: new Date().toISOString().split('T')[0] }}
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  height: "61px",
                  background: "rgba(24, 24, 24, 0.5)",
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  borderRadius: "10px",
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: "16px",
                  color: "#EFE7D2",
                  '& fieldset': {
                    border: 'none'
                  },
                  '&:hover': {
                    background: "rgba(24, 24, 24, 0.7)"
                  },
                  '&.Mui-focused': {
                    background: "rgba(24, 24, 24, 0.7)",
                    border: "1px solid rgba(239, 231, 210, 0.3)"
                  }
                },
                '& .MuiOutlinedInput-input': {
                  padding: "16px 24px",
                  '&::placeholder': {
                    color: "#EFE7D2",
                    opacity: 1
                  }
                }
              }}
            />

            {/* Slot Dropdown */}
            <FormControl
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  height: "61px",
                  background: "rgba(24, 24, 24, 0.5)",
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  borderRadius: "10px",
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: "16px",
                  color: "#EFE7D2",
                  '& fieldset': {
                    border: 'none'
                  },
                  '&:hover': {
                    background: "rgba(24, 24, 24, 0.7)"
                  },
                  '&.Mui-focused': {
                    background: "rgba(24, 24, 24, 0.7)",
                    border: "1px solid rgba(239, 231, 210, 0.3)"
                  }
                },
                '& .MuiSelect-select': {
                  padding: "16px 24px"
                }
              }}
            >
              <Select
                name="slot"
                value={formData.slot}
                onChange={handleChange}
                displayEmpty
                disabled={!formData.date || availableSlots.length === 0}
                sx={{
                  color: "#EFE7D2",
                  '& .MuiSvgIcon-root': {
                    color: "#EFE7D2"
                  }
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      bgcolor: "#181818",
                      border: "1px solid rgba(239, 231, 210, 0.15)",
                      '& .MuiMenuItem-root': {
                        color: "#EFE7D2",
                        fontFamily: "'Satoshi', sans-serif",
                        '&:hover': {
                          bgcolor: "rgba(239, 231, 210, 0.1)"
                        },
                        '&.Mui-selected': {
                          bgcolor: "rgba(239, 231, 210, 0.2)",
                          '&:hover': {
                            bgcolor: "rgba(239, 231, 210, 0.3)"
                          }
                        }
                      }
                    }
                  }
                }}
              >
                <MenuItem value="" disabled>
                  {slotMessage || 'Select Time Slot'}
                </MenuItem>
                {availableSlots.map((slot) => (
                  <MenuItem key={slot} value={slot}>
                    {slot}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Remaining Seats Info */}
          {remainingSeats !== null && formData.slot && (
            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: "14px",
                color: remainingSeats > 5 ? "#4CAF50" : remainingSeats > 0 ? "#FFA726" : "#F44336",
                textAlign: "center",
                mt: 1
              }}
            >
              {remainingSeats} seats remaining for this time slot
            </Typography>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            disabled={loading}
            sx={{
              height: "48px",
              background: "#EFE7D2",
              borderRadius: "8px",
              fontFamily: "'Satoshi', sans-serif",
              fontSize: "12px",
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "#0A0B0A",
              fontWeight: 400,
              '&:hover': {
                background: "#E5DCC2"
              },
              '&:disabled': {
                background: "rgba(239, 231, 210, 0.5)",
                color: "rgba(10, 11, 10, 0.5)"
              }
            }}
          >
            {loading ? 'RESERVING...' : 'RESERVE'}
          </Button>
        </Box>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          border: "1px solid rgba(239, 231, 210, 0.15)",
          borderRadius: "16px",
          p: { xs: "16px 20px", md: "20px 24px" },
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: { xs: "12px", md: "16px" },
          flexWrap: "wrap"
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Satoshi', sans-serif",
            fontSize: { xs: "12px", md: "14px" },
            lineHeight: "150%",
            color: "#EFE7D2"
          }}
        >
          By Pawel Gola
        </Typography>

        <Box
          sx={{
            width: "8px",
            height: "8px",
            border: "1px solid rgba(239, 231, 210, 0.15)",
            transform: "rotate(-45deg)"
          }}
        />

        <Typography
          sx={{
            fontFamily: "'Satoshi', sans-serif",
            fontSize: { xs: "12px", md: "14px" },
            lineHeight: "150%",
            color: "#EFE7D2"
          }}
        >
          Licensing
        </Typography>

        <Box
          sx={{
            width: "8px",
            height: "8px",
            border: "1px solid rgba(239, 231, 210, 0.15)",
            transform: "rotate(-45deg)"
          }}
        />

        <Typography
          sx={{
            fontFamily: "'Satoshi', sans-serif",
            fontSize: { xs: "12px", md: "14px" },
            lineHeight: "150%",
            color: "#EFE7D2"
          }}
        >
          Styleguide
        </Typography>
      </Box>
    </Box>
  )
}
