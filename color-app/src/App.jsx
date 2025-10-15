import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, Typography, Grid, Button, Box } from "@mui/material";

// Child component: shows the selected color
const Child = ({ color }) => {
  return (
    <Box sx={{ marginBottom: "20px", padding: "10px", border: `2px solid ${color}`, borderRadius: "8px" }}>
      <Typography variant="h6">
        The selected color is <span style={{ color }}>{color}</span>
      </Typography>
      <Box
        sx={{
          width: "100px",
          height: "50px",
          backgroundColor: color,
          marginTop: "10px",
          borderRadius: "4px",
          border: "1px solid #000",
        }}
      />
    </Box>
  );
};

// Parent component: manages color state and data fetch
const Parent = () => {
  const [color, setColor] = useState("blue");
  const [items, setItems] = useState([]);
  const colors = ["blue", "red", "green", "yellow", "purple", "orange", "pink", "cyan"];

  // Fetch items from backend
  useEffect(() => {
    axios
      .get("http://localhost:5173/items") // replace with your backend URL
      .then((response) => setItems(response.data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <Box sx={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Color Palette App
      </Typography>

      <Child color={color} />

      <Typography variant="h6">Choose a color:</Typography>
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", marginBottom: "20px" }}>
        {colors.map((c) => (
          <Button
            key={c}
            variant="contained"
            onClick={() => setColor(c)}
            sx={{ backgroundColor: c, color: "#fff", minWidth: "60px" }}
          >
            {c}
          </Button>
        ))}
      </Box>

      <Typography variant="h5" gutterBottom>
        Fetched Items:
      </Typography>
      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2">{item.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const App = () => {
  return <Parent />;
};

export default App;
