import React, { useState } from "react";
import {
  Box,
  Button,
  IconButton,
  TextField,
  Typography,
  Stack
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

function UrlForm({ onShortened }) {
  const [urls, setUrls] = useState([{ longUrl: "", customCode: "" }]);

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };


  const addRow = () => {
    if (urls.length < 5) {
      setUrls([...urls, { longUrl: "", customCode: "" }]);
    }
  };

  const removeRow = (index) => {
    setUrls(urls.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/urls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: urls }),
      });
      const data = await res.json();
      if (res.ok) {
        onShortened(data.items);
        setUrls([{ longUrl: "", customCode: "" }]); 
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        {urls.map((url, index) => (
          <Stack direction="row" spacing={2} key={index}>
            <TextField
              fullWidth
              label="Enter Long URL"
              variant="outlined"
              value={url.longUrl}
              onChange={(e) => handleChange(index, "longUrl", e.target.value)}
              required
            />
            <TextField
              label="Custom Code (optional)"
              variant="outlined"
              value={url.customCode}
              onChange={(e) =>
                handleChange(index, "customCode", e.target.value)
              }
            />
            {index > 0 && (
              <IconButton
                color="error"
                onClick={() => removeRow(index)}
              >
                <DeleteIcon />
              </IconButton>
            )}
          </Stack>
        ))}

        <Box>
          {urls.length < 5 && (
            <Button
              startIcon={<AddIcon />}
              onClick={addRow}
              variant="outlined"
              sx={{ mr: 2 }}
            >
              Add URL
            </Button>
          )}
          <Button type="submit" variant="contained">
            Shorten
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}

export default UrlForm;
