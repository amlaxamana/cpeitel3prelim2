import { useState } from 'react';
import { skillList } from './data';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import "./App.css";

export default function Gallery() {
  const [index, setIndex] = useState(0);

  const hasNext = index < skillList.length - 1;

  function handleNextClick() {
    if (hasNext) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  function handleBackClick() {
    if (index === 0) {
      setIndex(skillList.length - 1);
    } else {
      setIndex(index - 1);
    }
  }

  let skill = skillList[index];

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, mb: 5 }}>
      <Card variant="outlined" sx={{ width: 550, padding: 2, borderRadius: 2, boxShadow: 1 }}>

        <CardContent sx={{ pb: 0 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#333' }}>
            10 Things that Require Zero Talent
          </Typography>
          <Typography variant="body2" color="text.secondary">
            by Aaron M. Laxamana
          </Typography>
        </CardContent>

        <CardMedia
          component="img"
          height="300"
          sx={{ objectFit: "contain", my: 2, backgroundColor: '#f9f9f9' }}
          image={skill.url}
          alt={skill.alt}
        />

        <CardContent>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1.5 }}>
            {skill.thing}
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.6, fontSize: '1.1rem' }}>
            {skill.detail}
          </Typography>
        </CardContent>

        <CardActions sx={{ pl: 2, pb: 2 }}>
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              disableElevation
              onClick={handleBackClick}
              sx={{
                textTransform: 'uppercase',
                fontWeight: 'bold',
                minWidth: '100px',
                bgcolor: '#1976d2'
              }}
            >
              Back
            </Button>
            <Button
              variant="contained"
              disableElevation
              onClick={handleNextClick}
              sx={{
                textTransform: 'uppercase',
                fontWeight: 'bold',
                minWidth: '100px',
                bgcolor: '#1976d2'
              }}
            >
              Next
            </Button>
          </Stack>
        </CardActions>
      </Card>
    </Box>
  );
}