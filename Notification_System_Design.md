# Notification System Design

## 1. Objective
The goal is to fetch notifications from the API and return the top 10 highest priority unread notifications.

---

## 2. Priority Rules

Notifications are prioritized based on:

1. **Type Priority**
   - Placement (Highest priority)
   - Result
   - Event (Lowest priority)

2. **Recency**
   - Newer notifications are given higher priority than older ones.

---

## 3. Approach

1. Fetch notifications from the external API using a Bearer token.
2. Extract the notification list from the response.
3. Assign weights to each notification type:
   - Placement → 3
   - Result → 2
   - Event → 1
4. Sort notifications based on:
   - Type weight (descending)
   - Timestamp (descending)
5. Select the top 10 notifications after sorting.

---

## 4. Sorting Logic

Sorting is done using:
- Primary key → Type weight
- Secondary key → Timestamp

This ensures:
- Higher priority types appear first
- Newer notifications appear before older ones within the same type

---

## 5. Optimization (Scalability)

For large-scale systems, sorting the entire list may not be efficient.

An optimized approach:
- Use a **Min Heap (priority queue)** of size 10
- Insert notifications while maintaining only the top 10
- Time complexity reduces to: **O(n log 10)** ≈ O(n)

---

## 6. Logging Middleware

A custom logging middleware is used to:
- Log request method, URL, status code, and response time
- Ensure traceability of API calls
- Meet the requirement of not using built-in loggers

---

## 7. Conclusion

The system efficiently retrieves and prioritizes notifications using:
- Clear priority rules
- Sorting logic
- Scalable design considerations

This ensures accurate and fast delivery of the top 10 important notifications.