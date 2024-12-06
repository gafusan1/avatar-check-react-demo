import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Check a profile picture</h1>
      <p>A single-purpose page: check a profile picture and see where it appears.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Respect people's privacy; use it to protect yourself.</small></p>
    </main>
  );
}
