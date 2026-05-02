import { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    Container,
    Chip,
} from "@mui/material";

function Priority() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPriority();
    }, []);

    const fetchPriority = async () => {
        try {
            const res = await fetch(
                "http://localhost:3001/notifications?limit=10&page=1"
            );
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

    const getChipColor = (type) => {
        if (type === "Placement") return "success";
        if (type === "Result") return "warning";
        return "primary";
    };

    return (
        <Container maxWidth="md">
            <Typography variant="h4" gutterBottom color="error">
                Priority Notifications
            </Typography>

            {loading && <Typography>Loading...</Typography>}

            {!loading && notifications.length === 0 && (
                <Typography>No priority notifications</Typography>
            )}

            {!loading &&
                notifications.map((n) => (
                    <Card
                        key={n.ID}
                        sx={{
                            marginBottom: 2,
                            borderLeft: "6px solid red",
                            backgroundColor: "#fff5f5",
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
        </Container>
    );
}

export default Priority;