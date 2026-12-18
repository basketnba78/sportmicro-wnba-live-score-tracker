import { useEffect, useState } from 'react';
import { SportmicroClient } from '../lib/sportmicroClient';

const HomePage = () => {
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState(null);
  const client = new SportmicroClient(process.env.NEXT_PUBLIC_SPORTMICRO_API_KEY);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const data = await client.getMatches();
        setMatches(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchMatches();
  }, []);

  if (error) return <div>Error: {error}</div>;
  if (!matches.length) return <div>Loading...</div>;

  return (
    <div>
      <h1>WNBA Live Score Tracker</h1>
      <ul>
        {matches.map((match: any) => (
          <li key={match.id}>{match.home_team} vs {match.away_team}</li>
        ))}
      </ul>
    </div>
  );
};

export default HomePage;
