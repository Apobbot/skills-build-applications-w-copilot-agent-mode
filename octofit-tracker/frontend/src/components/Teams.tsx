import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = { name: string; mascot?: string; members?: string[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => setTeams(data.teams))
      .catch((failure: Error) => setError(failure.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CapabilityCard title="Teams" description="Manage teams and members." loading />;
  if (error) return <CapabilityCard title="Teams" description="Manage teams and members." error={error} />;
  if (!teams.length) return <CapabilityCard title="Teams" description="Manage teams and members." emptyText="No teams found." />;
  return <section className="card"><div className="card-body"><h2 className="h4">Teams</h2><ul>{teams.map((team, index) => <li key={index}>{team.name}{team.mascot ? ` - ${team.mascot}` : ''}</li>)}</ul></div></section>;
}
