## Project 2 Concurrent Notes RFC by Stephi Lyou

### 1. Modified System Diagram

![System Diagram](IMG_7132.jpg)

### 2. gRPC vs. GraphQL vs. REST Tradeoffs

A company would prefer to use gRPC for internal service-to-service calls because it utilizes a binary Protobuf format that is more compact and faster to serialize than JSON. GraphQL is a better choice for the user interface because it allows users to select which exact fields are needed in a single request which reduces over-fetching and under-fetching. It also allows fetching multiple data sources in one query. Finally, REST would be the best in the case of third-party integration because it is universally compatible with any HTTP client without needing a Protobuf schema or GraphQL client library. 

### 3. Race Conditions

When a user edits the same note twice, the NoteService enqueues a NoteSummaryEvent with both Event A and Event B where the timestamp for B is greater than A. Both events are pushed to the Redis list. The worker processes the event with the gRPC call to be completed faster for Event B than for Event A. For both events, the worker loads the event, updates the EventLog, and sends the summary to the WebSocket. On the frontend, when event B is processing, the skeleton will appear on the UI. Once it is completed, it will show the summary on the UI. Since event A is completed after event B, it does not update the UI because it has an older timestamp than the existing completed event. So, the UI continues to show Event B's summary and never overwrites it with the stale summary from Event A.  

### 4. Sequence Diagram

![System Diagram](IMG_BDC90A63F857-1.jpeg)

