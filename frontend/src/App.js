import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Priority from "./pages/Priority";

import { AppBar, Toolbar, Button, Typography, Container } from "@mui/material";

function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Notification System
          </Typography>

          <Button color="inherit" component={Link} to="/">
            All
          </Button>

          <Button color="inherit" component={Link} to="/priority">
            Priority
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ marginTop: 3 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/priority" element={<Priority />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;