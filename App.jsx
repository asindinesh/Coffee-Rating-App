
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [votingId, setVotingId] = useState(null);
  const [error, setError] = useState("");

  const API_URL = "http://127.0.0.1:5000";

  // Fetch coffee items from Flask backend
  const fetchCoffees = async () => {
    try {
      const response = await fetch(`${API_URL}/api/coffees`);

      if (!response.ok) {
        throw new Error("Failed to load coffees");
      }

      const data = await response.json();
      setCoffees(data);
      setError("");
    } catch (err) {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Load coffees when application starts
  useEffect(() => {
    fetchCoffees();
  }, []);

  // Handle voting
  const handleVote = async (coffeeId) => {
    try {
      setVotingId(coffeeId);
      setError("");

      const response = await fetch(
        `${API_URL}/api/vote/${coffeeId}`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Voting failed");
      }

      // Update the displayed vote count
      setCoffees((previousCoffees) =>
        previousCoffees.map((coffee) =>
          coffee.id === coffeeId
            ? { ...coffee, votes: data.votes }
            : coffee
        )
      );
    } catch (err) {
      setError(err.message || "Unable to submit vote");
    } finally {
      setVotingId(null);
    }
  };

  const totalVotes = coffees.reduce(
    (total, coffee) => total + coffee.votes,
    0
  );
  const sortedCoffees = [...coffees].sort(
  (a, b) => b.votes - a.votes
);

const topCoffee = sortedCoffees[0];

  if (loading) {
    return <div className="loading">Loading coffee menu...</div>;
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">☕ CoffeeVote</div>
        <p>Discover. Vote. Enjoy.</p>
      </header>

      <main className="container">
        <section className="hero">
          <span className="tag">YOUR OPINION MATTERS</span>
          <h1>What's Your Favorite Coffee?</h1>
          <p>
            Vote for your favorite coffee and help it become
            the community's number one choice!
          </p>

          <div className="total-votes">
            🗳️ Total Votes: <strong>{totalVotes}</strong>
          </div>
        </section>

        {error && <div className="error">{error}</div>}

        <section className="coffee-grid">
        {sortedCoffees.map((coffee, index) => (
            <div className="coffee-card" key={coffee.id}>
              <div className="coffee-icon">☕</div>

              <h2>{coffee.name}</h2>
              {index === 0 && coffee.votes > 0 && (
  <span className="popular-badge">
    🏆 Most Popular
  </span>
)}

              <div className="vote-count">
                <span>{coffee.votes}</span>
                <p>Total Votes</p>
              </div>

              <button
                className="vote-button"
                onClick={() => handleVote(coffee.id)}
                disabled={votingId !== null}
              >
                {votingId === coffee.id
                  ? "Voting..."
                  : "❤️ Vote Now"}
              </button>
            </div>
          ))}
        </section>

        <footer>
          <p>Made with ❤️ and ☕ | CoffeeVote Application</p>
        </footer>
      </main>
    </div>
  );
}

export default App;

