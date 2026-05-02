const weightMap = {
    Placement: 3,
    Result: 2,
    Event: 1
};

async function getTopNotifications() {
    try {
        const res = await fetch('http://20.207.122.201/evaluation-service/notifications', {
            headers: {
                Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwMTk4MkBzcm1pc3QuZWR1LmluIiwiZXhwIjoxNzc3NzA3ODg5LCJpYXQiOjE3Nzc3MDY5ODksImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1YjA2YWVkYi05YzVhLTRkMTUtYjkxYy0zYWRjZTU4NjdhNjYiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwcmF0aGFtIG5pZ2FtIiwic3ViIjoiMjc3NDdhMDItYTdkZi00Mzk0LTkzYjMtOTUyYWU2NDU3MTBkIn0sImVtYWlsIjoicDE5ODJAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJwcmF0aGFtIG5pZ2FtIiwicm9sbE5vIjoicmEyMzExMDU2MDMwMDM1IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiMjc3NDdhMDItYTdkZi00Mzk0LTkzYjMtOTUyYWU2NDU3MTBkIiwiY2xpZW50U2VjcmV0IjoicW5TRHhRUVZiZHJkdHhLQiJ9.QOadb4aqoHpSQlW3XYPwZ_23QFHVheLMDn0OwBcEz_g`
            }
        });

        const data = await res.json();

        if (res.status !== 200) {
            throw new Error("API Error: " + JSON.stringify(data));
        }

        const notifications = Array.isArray(data)
            ? data
            : data.notifications;

        if (!Array.isArray(notifications)) {
            throw new Error("Invalid data format");
        }

        return notifications
            .sort((a, b) => {
                if (weightMap[b.Type] !== weightMap[a.Type]) {
                    return weightMap[b.Type] - weightMap[a.Type];
                }
                return new Date(b.Timestamp) - new Date(a.Timestamp);
            })
            .slice(0, 10);

    } catch (error) {
        console.error("LOGIC ERROR:", error.message);
        throw error;
    }
}

module.exports = { getTopNotifications };