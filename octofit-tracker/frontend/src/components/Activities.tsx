import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = { type: string; minutes: number; points: number };

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ activities: Activity[] }>('/api/activities')
      .then((data) => setActivities(data.activities))
      .catch((failure: Error) => setError(failure.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CapabilityCard title="Activities" description="Track student activity minutes and points." loading />;
  if (error) return <CapabilityCard title="Activities" description="Track student activity minutes and points." error={error} />;
  if (!activities.length) return <CapabilityCard title="Activities" description="Track student activity minutes and points." emptyText="No activities recorded." />;
  return (
    <section className="card">
      <div className="card-body">
        <h2 className="h4">Activities</h2>
        <ul>{activities.map((activity, index) => <li key={index}>{activity.type} - {activity.minutes} minutes ({activity.points} points)</li>)}</ul>
      </div>
    </section>
  );
}
