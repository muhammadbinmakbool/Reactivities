import { useEffect, useState } from "react";
import { Typography, List, ListItemText, ListItem } from "@mui/material";
import axios from "axios";
function App() {
  const [activities, setActivities] = useState<Activity[]>([]);
  useEffect(() => {
    axios.get<Activity[]>("https://localhost:5001/api/activities")
      .then((data) => setActivities(data.data));
  }, []);
  return (
    <>
      <Typography variant="h2">Reactivities</Typography>
      <List>
        {activities.map((activity) => (
          <ListItem key={activity.id}>
            <ListItemText>{activity.title}</ListItemText>
          </ListItem>
        ))}
      </List>
    </>
  );
}

export default App;
