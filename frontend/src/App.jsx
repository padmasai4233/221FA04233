import React, { useState } from "react";
import {
  Container,
  Typography,
  Paper,
  List,
  ListItem,
  Link,
  Divider
} from "@mui/material";
import UrlForm from "./components/UrlForm";

function App() {
  const [shortUrls, setShortUrls] = useState([]);

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          URL Shortener
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          This will expire in 30 minutes.
        </Typography>
        <UrlForm onShortened={setShortUrls} />

        {shortUrls.length > 0 && (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="h6">Shortened URLs</Typography>
            <List>
              {shortUrls.map((item, i) => (
                <ListItem key={i}>
                  <Link
                    href={item.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    underline="hover"
                  >
                    {item.shortUrl}
                  </Link>
                </ListItem>
              ))}
            </List>
            <Typography color="error" variant="body2">
              These links expire in 30 minutes.
            </Typography>
          </>
        )}
      </Paper>
    </Container>
  );
}

export default App;
