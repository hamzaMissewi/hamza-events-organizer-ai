import React from "react";
import { useConvexQuery } from "../../../hooks/use-convex-query";
import { api } from "../../../convex/_generated/api";

function Page() {
  const params = useParams();
  const router = useRouter();
  const { user } = useUser();
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [isEventPast, setIsEventPast] = useState(false);

  // Fetch event details
  const { data: events, isLoading } = useConvexQuery(api.events);

  return (
    <div>
      {events.map((event) => (
        <div>{event.title}</div>
      ))}
    </div>
  );
}

export default Page;
