import { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    Container,
    Select,
    MenuItem,
    FormControl,
    Chip,
    Button,
} from "@mui/material";

function Home() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("All");
    const [viewed, setViewed] = useState([]);
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                let url = `http://localhost:3001/notifications?limit=5&page=${page}`;

                if (filter !== "All") {
                    url += `&notification_type=${filter}`;
                }

                const res = await fetch(url);
                if (!res.ok) throw new Error("API failed");

                const data = await res.json();

                const notificationsData = Array.isArray(data)
                    ? data
                    : data.notifications || [];

                setNotifications(notificationsData);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [page, filter]);

    const markAsViewed = (id) => {
        setViewed((prev) => [...prev, id]);
    };

    const getChipColor = (type) => {
        if (type === "Placement") return "success";
        if (type === "Result") return "warning";
        return "primary";
    };

    return (
        <Container maxWidth="md">
            <Typography variant="h4" gutterBottom>
                All Notifications
            </Typography>

            {/* FILTER */}
            <FormControl sx={{ marginBottom: 2, minWidth: 200 }}>
                <Select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <MenuItem value="All">All</MenuItem>
                    <MenuItem value="Placement">Placement</MenuItem>
                    <MenuItem value="Result">Result</MenuItem>
                    <MenuItem value="Event">Event</MenuItem>
                </Select>
            </FormControl>

            {loading && <Typography>Loading...</Typography>}

            {!loading && notifications.length === 0 && (
                <Typography>No notifications found</Typography>
            )}

            {!loading &&
                notifications.map((n) => (
                    <Card
                        key={n.ID}
                        onClick={() => markAsViewed(n.ID)}
                        sx={{
                            marginBottom: 2,
                            borderLeft: "6px solid #1976d2",
                            opacity: viewed.includes(n.ID) ? 0.5 : 1,
                            cursor: "pointer",
                        }}
                    >
                        <CardContent>
                            <Chip
                                label={n.Type}
                                color={getChipColor(n.Type)}
                                sx={{ marginBottom: 1 }}
                            />

                            <Typography>{n.Message}</Typography>

                            <Typography variant="body2" color="text.secondary">
                                {n.Timestamp}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}

            {/* PAGINATION */}
            <div style={{ marginTop: "20px" }}>
                <Button
                    variant="contained"
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    sx={{ marginRight: 2 }}
                >
                    Prev
                </Button>

                <Button variant="contained" onClick={() => setPage((p) => p + 1)}>
                    Next
                </Button>
            </div>
        </Container>
    );
}

export default Home;